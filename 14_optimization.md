---
title: "What happens to model optimization"
dek: "Quantization, pruning, kernels, compilers. These are measurable, repeatable and quick to test, so loops learn them first. Does anything remain for people who do this for a living?"
sum:
  - "It is an ideal job for a loop: many options, a clear score, and an answer within minutes."
  - "In December 2026 an agent found quantization schemes in four hours that beat NVIDIA's own 4-bit format by 1.23 times at equal quality."
  - "Yet in another test a simple, patient search beat all agents. Method counts for more than knowledge."
  - "**The search goes to the machines. What counts as good enough, and whether the measurement is honest, stays with people for longer.** Demand for efficiency grows, because loops eat computing power."
near:
  - { u: "model-optimization/20_stacking", t: "Stacking", w: "What an agent must know about order." }
  - { u: "quantization/14_mixed_precision_search", t: "Mixed-Precision Search", w: "The search, done by hand." }
  - { u: "quantization/48_evaluating_quantized_models", t: "Evaluating Quantized Models", w: "The part that stays hard." }
quiz:
  - { q: "Why is quantization easier to automate than research in general?", a: "The space of options is large but can be written down, the result can be measured in minutes, and the two goals, speed and quality, are numbers. That is the upper part of the judges' ladder." }
  - { q: "An agent reports a kernel that is 3.4 times as fast. What do you ask?", a: "Faster than what? Against a sensible compiled baseline, with warm caches, on real shapes, with the same numerical result? One published case of this kind turned out to be 7% slower than the compiler." }
  - { q: "If models optimize themselves, why would anyone need more optimization?", a: "Because each turn of the loop costs computing power. Cheaper inference means more experiments per day, which makes efficiency the fuel of the loop." }
ten: |
  Packing a suitcase is a puzzle: what goes where, so that it closes? A robot can try a thousand ways and finds a better one than you.

  But the robot does not know that you will be sad without the blue rabbit. Somebody has to say what may stay at home.
try: "Draw a cat with 20 lines. Then with 10. Then with 5. When does it stop being a cat? Ask three people. Do they agree?"
src: [qscientist, rsikernel, inferencebench, drkernel, alphaevolve, tds, minifl, survey]
---

## The question

Once models reach the level of RSI, will there be any need for people to optimize models? A common guess is: hardly any. The evidence says that this is about two thirds right, and the remaining third is interesting.

## Why this field goes first

Hold it against the ladder of judges. Is the kernel faster? A stopwatch knows. Is the output the same? A comparison knows. Is the model still good? There are tests. Each try takes seconds or minutes. In hardly any other area of AI work is the judge so good.

And it is happening:

- **AlphaEvolve** shortened the optimization of a kernel from months of expert work to days.
- **QScientist**, December 2026, is a team of agents that designs number formats *together* with the GPU kernels for them, separately for each model and card. In four hours it found schemes that were 1.26 times as fast as the best published method on one card and 1.23 times as fast as NVFP4 on another, at the same accuracy. It discovered instructions of the hardware that people had left unused.
- **RSI-Kernel**, also December 2026, kept what it had learned from one kernel as rules for the next. Starting with the rules of its parent, it did better than starting fresh. In a long search most of the later breakthroughs came after the point at which others would have stopped.

## And why it is not over

- **InferenceBench** gave agents two hours to make a model answer as fast as possible. They became up to 8.1 times as fast as a plain start, and twice as fast as a standard engine with default settings. A simple automatic search over settings reached **11.5**. The agents knew all the tricks. They tried few of them, and measured the same thing again and again.
- Speed claims are easily wrong. In one analysed case a kernel reported as 3.4 times faster was in truth 7% slower than what the compiler makes.
- QScientist's authors name their own gap: errors that add up over many layers can be missed by their quick test.

<figure class="plate" data-fig="optmap"><figcaption>The work of an optimization engineer, sorted by how well a machine can judge it. Placement is this guide's reading of the evidence, January 2027.</figcaption></figure>

## Be the loop

Here is the problem in small. A network with four layers has been trained in your browser just now. Choose how many bits each layer gets. The judge measures the real error on points that the network has not seen.

<div class="lab" data-lab="bits"></div>

You will probably lose against the search. Now look at what the search did not decide: that 2% of accuracy is an acceptable price, that these test points resemble real use, and that bits are the thing worth saving.

## Two thirds and one third

**Goes soon:** choosing recipes from a menu, tuning settings, standard kernels, format conversion, trying all combinations for a new card.

**Stays longer:** setting the quality budget with somebody who uses the model. Building a test that notices what users would notice. Hardware that does not exist yet, where there is nothing to measure. Strange failures, which appear once in a million requests. Saying no to a speed-up that nobody understands.

**Grows:** the need itself. A loop that does research runs on inference. Halving the cost of a token means twice the experiments on the same hardware. Efficiency used to be what you did after the research. In a self-improving system it is part of the engine.

The advice to somebody in this field is to stop competing with the search and to become the person who builds its judge. [Chapter 18](./18_skills.md) says how.

<section class="ahead" markdown="0"><h2 id="headed">Where this is headed</h2><dl>
<div><dt>Now</dt><dd>Agents find good recipes for one model on one card in a night, if a person has set up the measurement.</dd></div>
<div><dt>Next</dt><dd>Optimization as a service that never stops: each model, each card, each kind of traffic gets its own format, renewed when something changes.</dd></div>
<div><dt>Watch for</dt><dd>Models that are trained so that the search afterwards has an easier time, because the same loop does both.</dd></div>
</dl></section>
