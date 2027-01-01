"""A tiny transformer that teaches itself longer addition from its own answers.

The recipe follows Lee et al., "Self-Improving Transformers Overcome Easy-to-Hard and Length
Generalization Challenges" (2502.01612): train on short sums, let the model answer slightly longer
ones, train on those answers, repeat. What is added here is the comparison: the same learner, the
same rounds, and four different judges that decide which of its own answers it may learn from.

  nobody      keeps every answer
  confidence  keeps the half the model itself is surest about
  partial     a test that looks at three digits only: the first two and the last
  exact       a checker that does the sum

usage: python3 lab/self_teach.py JUDGE SEED      (JUDGE "base" only trains the shared starting pupil)
       writes lab/results/teach_JUDGE_SEED.json
"""
import json, math, pathlib, sys, tempfile, time
import torch, torch.nn as nn, torch.nn.functional as F

judge, seed = sys.argv[1], int(sys.argv[2])
torch.manual_seed(seed); torch.set_num_threads(1)
BASE, ROUNDS, TEST = 6, 9, 200          # starts with 1 to 6 digits; each round adds one
CH = {c: i for i, c in enumerate("0123456789+=.")}; PAD = CH["."]; EQ = CH["="]; PLUS = CH["+"]


def sums(n, d, g):
    """n sums of two d-digit numbers, digits written lowest first: a, b and the true answer with d+1 digits."""
    a, b = torch.randint(0, 10, (n, d), generator=g), torch.randint(0, 10, (n, d), generator=g)
    c, carry = torch.zeros(n, d + 1, dtype=torch.long), torch.zeros(n, dtype=torch.long)
    for i in range(d): s = a[:, i] + b[:, i] + carry; c[:, i], carry = s % 10, s // 10
    c[:, d] = carry
    return a, b, c


def line(a, b, c): n = len(a); return torch.cat([a, torch.full((n, 1), PLUS), b, torch.full((n, 1), EQ), c, torch.full((n, 1), PAD)], 1)


class Block(nn.Module):
    def __init__(s, d, h):
        super().__init__(); s.h = h; s.n1, s.n2 = nn.LayerNorm(d), nn.LayerNorm(d); s.q = nn.Linear(d, 3 * d); s.o = nn.Linear(d, d); s.f = nn.Sequential(nn.Linear(d, 4 * d), nn.GELU(), nn.Linear(4 * d, d))

    def forward(s, x):
        B, T, D = x.shape; q, k, v = s.q(s.n1(x)).view(B, T, 3, s.h, D // s.h).permute(2, 0, 3, 1, 4)
        x = x + s.o(F.scaled_dot_product_attention(q, k, v, is_causal=True).transpose(1, 2).reshape(B, T, D)); return x + s.f(s.n2(x))


class Net(nn.Module):                     # no position numbers at all, as in the paper: they would not stretch to new lengths
    def __init__(s, d=96, h=4, n=3): super().__init__(); s.e = nn.Embedding(13, d); s.b = nn.ModuleList(Block(d, h) for _ in range(n)); s.n = nn.LayerNorm(d); s.o = nn.Linear(d, 13)

    def forward(s, x):
        x = s.e(x)
        for b in s.b: x = b(x)
        return s.o(s.n(x))


@torch.no_grad()
def answer(net, a, b):
    """greedy answers and how sure the model was of them (sum of log-probabilities)"""
    n, d = a.shape; x = torch.cat([a, torch.full((n, 1), PLUS), b, torch.full((n, 1), EQ)], 1); sure = torch.zeros(n); out = []
    for _ in range(d + 1): p, k = F.log_softmax(net(x)[:, -1, :10], -1).max(-1); sure += p; out.append(k); x = torch.cat([x, k[:, None]], 1)
    return torch.stack(out, 1), sure


def train(net, opt, pool, steps, lr, g):
    """pool: {digits: lines}. Each step takes one length, longer lengths a little more often."""
    ds = sorted(pool); w = torch.tensor([1.0 + .5 * d for d in ds])
    for t in range(steps):
        for q in opt.param_groups: q["lr"] = lr * min(1, (t + 1) / 50) * (.1 + .9 * .5 * (1 + math.cos(math.pi * t / steps)))
        d = ds[torch.multinomial(w, 1, generator=g)]; L = pool[d]; x = L[torch.randint(0, len(L), (128,), generator=g)]
        loss = F.cross_entropy(net(x[:, :-1])[:, 2 * d + 1:].reshape(-1, 13), x[:, 2 * d + 2:].reshape(-1)); opt.zero_grad(); loss.backward(); nn.utils.clip_grad_norm_(net.parameters(), 1.); opt.step()


def keep(a, b, guess, sure, true):
    if judge == "nobody": return torch.ones(len(a), dtype=torch.bool)
    if judge == "confidence": return sure >= sure.median()
    if judge == "partial": return (guess[:, :2] == true[:, :2]).all(1) & (guess[:, -1] == true[:, -1])
    return (guess == true).all(1)


g = torch.Generator().manual_seed(1000 + seed); gt = torch.Generator().manual_seed(7)
test = {d: sums(TEST, d, gt) for d in range(1, BASE + ROUNDS + 3)}
net = Net(); opt = torch.optim.AdamW(net.parameters(), lr=1e-3, weight_decay=.01); t0 = time.time()
pool = {d: line(*sums(60000 if d > 2 else 10 ** (2 * d), d, g)) for d in range(1, BASE + 1)}
start = pathlib.Path(tempfile.gettempdir()) / f"self_teach_base_{seed}.pt"     # the four judges get the same pupil
if start.exists(): net.load_state_dict(torch.load(start))
else: train(net, opt, pool, 7000, 2e-3, g); torch.save(net.state_dict(), start)
opt = torch.optim.AdamW(net.parameters(), lr=1e-3, weight_decay=.01); g.manual_seed(2000 + seed)
if judge == "base": sys.exit(print("base", seed, "trained"))
score = lambda: [round((answer(net, a, b)[0] == c).all(1).float().mean().item(), 4) for a, b, c in test.values()]
log = {"judge": judge, "seed": seed, "params": sum(p.numel() for p in net.parameters()), "base": BASE, "digits": list(test), "acc": [score()], "kept": [], "pure": []}
print(judge, seed, 0, log["acc"][-1], round(time.time() - t0), flush=True)
for r in range(1, ROUNDS + 1):
    d = BASE + r; a, b, c = sums(3000, d, g); guess, sure = answer(net, a, b); k = keep(a, b, guess, sure, c)
    log["kept"].append(round(k.float().mean().item(), 4)); log["pure"].append(round((guess[k] == c[k]).all(1).float().mean().item(), 4) if k.any() else None)
    if k.sum() >= 50: pool[d] = line(a[k], b[k], guess[k])
    train(net, opt, pool, 400, 7e-4, g); log["acc"].append(score())
    print(judge, seed, r, d, "kept", log["kept"][-1], "pure", log["pure"][-1], log["acc"][-1][BASE:], round(time.time() - t0), flush=True)
    pathlib.Path(__file__).with_name("results").joinpath(f"teach_{judge}_{seed}.json").write_text(json.dumps(log))
