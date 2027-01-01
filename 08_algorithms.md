---
title: "Finding better algorithms"
dek: "Here self-improvement has its cleanest victories. The product is a short program, the judge is a stopwatch or a proof, and the result is useful for ever."
sum:
  - "Language model proposes, computer checks, a database remembers. FunSearch and AlphaEvolve are that, done carefully."
  - "AlphaEvolve sped up a kernel in Gemini's training by 23%, which cut the whole training by 1%. That is a real recursive loop, with a small gain per turn."
  - "It works where an answer is hard to find and easy to check."
  - "Engineers chose the problems, wrote the checkers and approved the results."
near:
  - { u: "quantization/41_quantized_kernels", t: "Quantized Kernels", w: "What such a kernel looks like." }
  - { u: "chips/31_chip_design_flow", t: "Chip Design Flow", w: "Where a rewritten circuit goes." }
  - { u: "code/38_numerical_and_performance", t: "Numerical & Performance", w: "Speeding code up by hand." }
quiz:
  - { q: "23% faster, and only 1% less training time. Where did the rest go?", a: "Nowhere. The kernel is only a small part of the training. Speeding up one part helps in proportion to the share of that part. This is Amdahl's law, and it returns in chapters 11 and 17." }
  - { q: "Why was the heuristic preferred to a neural network for Google's data centres?", a: "It is a few lines of readable code. People can understand it, debug it and predict it, which counts for a lot in a system that everything depends on." }
  - { q: "Why is a sorting network such a good exercise?", a: "Because checking is exact and finite. A network that sorts every possible row of zeros and ones sorts everything." }
ten: |
  Finding the key that opens a lock is hard. Checking whether a key fits is easy: put it in and turn.

  A computer is happy to try a million keys. So it is very good at puzzles of this kind: hard to find, easy to check. For puzzles such as “which birthday present is the nicest?” there is no lock, and it is stuck.
try: "Four cards, face down. You may only turn over two at a time and swap them if they are the wrong way round. In how few looks can you always sort them? (It is five.)"
src: [alphaevolve, funsearch, alphatensor, alphadev, automlzero, drkernel, survey]
---

## Hard to find, easy to check

<figure class="plate" data-fig="evolve"><figcaption>AlphaEvolve in one picture. People write the boxes with a heavy frame.</figcaption></figure>

AlphaEvolve, presented by Google DeepMind in 2025, keeps a population of programs. It picks some good ones, shows them to a Gemini model and asks for a change. The change is run and measured. What is good goes back into the population.

What it found, in the company's own account:

- a tiling rule that made a matrix kernel in Gemini's training **23% faster**, and the training as a whole **1%** shorter;
- a scheduling rule that recovers **0.7%** of the computing power in Google's data centres;
- a simplification of an arithmetic circuit in a TPU, which the chip's designers checked and accepted;
- a way to multiply two 4×4 matrices of complex numbers with **48** multiplications, one fewer than had been known since 1969.

The first item deserves a second look. An AI found a faster way to train the AI that it is based on. That is a recursive loop, and it really closed. It gave one percent. Nobody outside Google can check the production numbers, while the mathematics can be checked by everyone.

## Do it yourself

A **sorting network** is a fixed list of comparisons: look at two wires, and swap if they are in the wrong order. For six wires the best possible network has 12 comparisons, which is proven. Here evolution looks for one, in your browser. The judge is exact: it tries all 64 rows of zeros and ones.

<div class="lab" data-lab="network"></div>

In 2023 AlphaDev searched for something similar one level deeper, in machine instructions. It found shorter routines for sorting three to five numbers, which now live in a standard C++ library and are run an enormous number of times every day.

## What FunSearch taught

FunSearch, in December 2023, was the first system in which a language model found something new about an open mathematical problem, the cap set problem. Two details became standard. It searches for **programs that produce** the answer and not for the answer itself, because a short program is easier to improve and to read. And it runs several separate populations, called islands, so that one early success does not crowd out everything else.

## The edge of the map

This method covers problems with a score that can be computed quickly. It is a larger area than it seems: kernels, schedules, circuits, compression formats, parts of mathematics. It is also clearly bounded. “Is this research question interesting?” has no stopwatch.

<section class="ahead" markdown="0"><h2 id="headed">Where this is headed</h2><dl>
<div><dt>Now</dt><dd>Open copies of the method exist, Google sells it as a service, and in 2026 teams applied it to GPU kernels with gains from a few percent to several times, depending on how weak the starting point was.</dd></div>
<div><dt>Next</dt><dd>Every layer under a model, searched all the time: kernels, schedules, number formats, memory layout, for each chip and each model separately.</dd></div>
<div><dt>Watch for</dt><dd>The one percent becoming five. The gain per turn decides whether this loop is pleasant or explosive.</dd></div>
</dl></section>
