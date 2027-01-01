#!/usr/bin/env python3
"""Write assets/js/data.js from lab/results: the means over all seeds of the self-teaching experiment. --check only compares."""
import json, pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
out, seeds = {}, None
for j in ("nobody", "confidence", "partial", "exact"):
    runs = [json.loads(p.read_text()) for p in sorted((root / "lab/results").glob(f"teach_{j}_*.json"))]
    runs = [r for r in runs if len(r["acc"]) == max(len(x["acc"]) for x in runs)]
    if not runs: continue
    mean = lambda f: round(sum(f) / len(f), 4)
    out[j] = {"acc": [[mean([r["acc"][t][d] for r in runs]) for d in range(len(runs[0]["digits"]))] for t in range(len(runs[0]["acc"]))],
              "kept": [mean([r["kept"][t] for r in runs]) for t in range(len(runs[0]["kept"]))],
              "pure": [mean([r["pure"][t] or 0 for r in runs]) for t in range(len(runs[0]["pure"]))]}
    out["base"], out["params"], out["seeds"] = runs[0]["base"], runs[0]["params"], min(out.get("seeds", 99), len(runs))
t = "/* Written by tools/make_data.py from lab/results. Do not edit. */\nwindow.V.TEACH = " + json.dumps(out) + ";\n"
f = root / "assets/js/data.js"
if "--check" in sys.argv: sys.exit(f.read_text() != t)
f.write_text(t); print({k: (v["acc"][-1] if isinstance(v, dict) else v) for k, v in out.items()})
