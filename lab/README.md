# The lab

One experiment, for [chapter 6](https://divine-benevolence.github.io/rsi/06_learning): a transformer with 338,221 numbers learns to add numbers of up to
six digits, and then teaches itself longer sums from its own answers. Four judges decide which answers it may learn from.

```bash
pip install torch
python3 self_teach.py base 0          # the starting pupil, shared by the four judges
python3 self_teach.py exact 0         # judge, seed: writes results/teach_exact_0.json
python3 ../tools/make_data.py         # averages over the seeds, for the page
```

Judges: `nobody`, `confidence`, `partial`, `exact`. Seeds 0, 1 and 2 were run with PyTorch 2.6 on one processor core each, about ten minutes per run.

In each result, `acc[round][digits - 1]` is the share of 200 fresh sums of that length that come out right, `kept` the share of the 3,000 self-made
answers that the judge let through, and `pure` the share of those that were really right (the pupil never learns this number).

The design follows Lee et al., [Self-Improving Transformers Overcome Easy-to-Hard and Length Generalization Challenges](https://huggingface.co/papers/2502.01612).
Their models are larger and are trained longer, and they get much further.
