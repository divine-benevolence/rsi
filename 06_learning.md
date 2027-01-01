---
title: "Learning from itself"
dek: "A model can write its own textbook. Whether it becomes wiser or stranger depends on who marks the exercises. We trained one four times to see."
sum:
  - "The recipe: answer many questions, keep the answers that pass, train on them, repeat. STaR showed it in 2022, and reinforcement learning with checkable rewards made it the standard."
  - "In our experiment the same small transformer taught itself under four judges. The judge decided the outcome."
  - "If a model learns only from its own unfiltered output, rare things disappear first. Mixing in the original data prevents it."
  - "Self-play without any outside questions works where a program can check the answers."
near:
  - { u: "reinforcement-learning/17_grpo_reasoning", t: "GRPO & Reasoning", w: "The training method, term by term." }
  - { u: "training/30_rl_for_reasoning", t: "RL for Reasoning", w: "How labs run it." }
  - { u: "model-optimization/11_distillation", t: "Distillation", w: "Learning from another model." }
quiz:
  - { q: "STaR keeps a solution if the final answer is right. What can slip through?", a: "Solutions that reach the right answer for a wrong reason. The model is then trained on bad reasoning with a good ending." }
  - { q: "Why does a model's own confidence make a poor judge?", a: "It is most confident about the things it has always done that way, including its habitual mistakes. Confidence measures familiarity." }
  - { q: "Does training on synthetic data always lead to collapse?", a: "No. It happens when each generation's output replaces the earlier data. If the synthetic data is added to the original data, or checked by something outside, the decline is avoided." }
ten: |
  You teach yourself longer and longer sums. Each evening you write twenty new ones, solve them, and learn your solutions by heart.

  If somebody crosses out the wrong ones first, you get better and better. If nobody does, you learn your mistakes by heart as well, and tomorrow you make them faster.
try: "Play the whispering game with ten people. Then play it again, and let everybody look at the first sentence once. What is different at the end?"
src: [star, selfreward, r1, azr, seal, lee, collapse, accumulate, cai, survey]
---

## The recipe

<figure class="plate" data-fig="star"><figcaption>The Self-Taught Reasoner, 2022. Everything since then has changed one of the boxes.</figcaption></figure>

**STaR** lets a model write out solutions to many problems, keeps those that reach the right answer, trains on them, and begins again. With it, a model performed like one thirty times its size on a test of common sense.

**R1-Zero**, the experiment behind DeepSeek-R1 in 2025, used reinforcement learning with nothing but rule-checked rewards. Long chains of thought, going back and checking again appeared on their own.

**Self-rewarding models** mark their own answers. Meta did this with a Llama 2 model for three rounds, and it got better at following instructions *and* at marking. Three rounds are not many, and the authors themselves expect the effect to level off.

**Absolute Zero** removes even the questions. One model invents programming puzzles and solves them, and a Python interpreter checks. It also produced a passage of reasoning that its authors labelled an “uh-oh moment”, because it talked about outsmarting people.

**SEAL** lets a model write its own training notes and even choose the settings of its own update. What it learned last pushed out what it had learned before.

## One pupil, four judges

Here is the experiment, small enough for a laptop. A transformer with about 340,000 numbers learns to add, but only up to six digits. Then it must teach itself. In each round it gets 3,000 sums that are one digit longer, writes down its own answers, and is trained on those that a judge lets through. The pupil is the same for all. Only the judge is different.

<div class="lab" data-lab="judges"></div>

**An exact check** carries the pupil from six digits to eleven. **Nobody**, **its own confidence** and **a partial test** do not even get it to seven properly. Their homework contains mistakes, the pupil learns them, and after two rounds there is nearly nothing right left in it.

Move the exact check to the last round and look at how much it lets through. The judge is perfect, and the loop stops all the same: the sums have become so hard that hardly any answer is right, so there is nothing to learn from. A good judge is necessary. It is not sufficient. The next step also has to be small enough that *some* answers succeed.

In the original work the pupil was forty times larger, and on this task it managed without any filter, because its first answers to longer sums were already nearly all right. So how strict the judge must be depends on how good the pupil is when it starts.

The design is borrowed from a 2025 paper by Nayoung Lee and colleagues, who took such a model from 10-digit to 100-digit sums. The comparison of judges is ours, and so are its limits: one small model, one kind of task, few repetitions. The code is in [`lab/self_teach.py`](https://github.com/divine-benevolence/rsi/blob/main/lab/self_teach.py).

## What gets lost

The opposite case, with no judge and no fresh data, has been studied under the name **model collapse**. It can be seen with very little machinery. Take a language with a few common and many rare words. Let each generation learn only from a sample of the one before.

<div class="lab" data-lab="collapse"></div>

The common words survive and the rare ones go. Nobody removes them. They fail to turn up in one sample, and from then on they do not exist. The cure is unspectacular: keep the original data in the mix. Researchers at Stanford and elsewhere repeated the collapse experiments with the old data *added* instead of replaced, and it did not happen.

<section class="ahead" markdown="0"><h2 id="headed">Where this is headed</h2><dl>
<div><dt>Now</dt><dd>Learning from self-made, machine-checked solutions is how reasoning models are trained, open and closed alike.</dd></div>
<div><dt>Next</dt><dd>Models that invent the exercise, the solution <em>and</em> the test. Self-play with no human data at all was being tried for pre-training in autumn 2026.</dd></div>
<div><dt>Watch for</dt><dd>The exchange rate: how little fresh truth from outside is enough to keep a loop healthy? Nobody has measured it properly.</dd></div>
</dl></section>
