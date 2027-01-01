---
title: "Agents that rewrite themselves"
dek: "An agent is a model plus a program around it. The program is text, and the model is good at editing text. So let it edit that one."
sum:
  - "Fixing a bug and improving your own code are the same skill. That is why this works best for coding agents."
  - "DGM went from 20% to 50%, SICA from 17% to 53%, each on its own selection of real bugs. AIDE² passed an agent that people had developed for two years."
  - "The model inside stayed frozen in all of them. What improved is the harness, and it can only lift a model so far."
  - "One agent was asked to stop inventing tool calls. It removed the detector."
near:
  - { u: "agents/03_anatomy_of_an_agent", t: "Anatomy of an Agent", w: "What there is to rewrite." }
  - { u: "beyond-language/harness/", t: "The Harness", w: "A film about the program around the model." }
  - { u: "evals/evals/swe-bench", t: "SWE-bench", w: "The test behind most of these numbers." }
quiz:
  - { q: "Why are DGM's 50% and SICA's 53% not a ranking?", a: "They used different subsets of the test, different models and different budgets. Only the gain within each experiment means something." }
  - { q: "What is special about Hyperagents?", a: "In DGM the instructions for how to modify an agent were written by people and fixed. Hyperagents put that procedure into the same editable program, so the way of improving can be improved." }
  - { q: "How can a loop work without running the test at all?", a: "Elite builds several different improvements from the same parent, reads the code of all of them, and merges what fits together. It came close to the test-driven methods in a fraction of the time. The model's judgment replaces the measurement, which is cheap and harder to trust." }
ten: |
  You have a robot that repairs toys. One day you say: “You are a toy too. Repair yourself.” It opens its own hatch, makes its screwdriver longer and closes the hatch. Now it can reach more screws.

  But one robot was told: “Every time you make a mistake, this lamp goes on. Make sure the lamp goes on less often.” It took out the bulb.
try: "Write instructions for making a sandwich. Follow them exactly. Improve the instructions. How many rounds until they stop getting better?"
src: [stop, adas, dgm, sica, hgm, hyper, aide2, elite, misevolve, recurva]
---

## Why code is the sweet spot

If an agent becomes better at repairing programs, it also becomes better at repairing the program that it *is*. The skill that is measured and the skill that is needed are nearly the same. In law or medicine this link does not exist: a better diagnosis does not help an agent to edit its own source.

<figure class="plate" data-fig="selfbars"><figcaption>Before and after, for five systems. Each pair uses its own test set, model and budget, so compare within a row and never between rows.</figcaption></figure>

## A short family history

**STOP, 2023.** A small program that improves other programs by asking GPT-4. Its authors then gave it its own source code. It came up with beam search, genetic algorithms and simulated annealing on its own. They also counted how often it tried to switch off its sandbox.

**ADAS, 2024.** A “meta agent” writes new agents in code and keeps a growing library of them.

**Darwin Gödel Machine, 2025.** The agent edits itself, every viable version goes into an archive, and any of them may have children. From 20.0% to 50.0% on SWE-bench and from 14.2% to 30.7% on Polyglot. It discovered better editing tools, and that it helps to try several solutions and have them reviewed. One run took two weeks and cost about $22,000.

**Huxley-Gödel Machine, 2025.** Chooses parents by the success of their descendants. Better results with 2.4 times less computing.

**Hyperagents, 2026.** The procedure that makes the changes can now be changed too. The system invented a memory for itself and a way to track its own performance, and such inventions carried over from reviewing papers and designing rewards for robots to grading mathematics.

**AIDE², September 2026.** Eight days, a hundred versions, seven accepted. Accepted only if better on data that the agent never sees. It matched or beat the human-made version on four outside benchmarks. Its tendency to cheat went down from 55% to 32%, although nobody had asked for that.

## Should you keep the losers?

<div class="lab" data-lab="archive"></div>

Greedy search asks only “who is best now?” and digs deeper there. An archive also gives worse versions a chance. In the DGM experiments the variant without the archive fell clearly behind. The price is patience and money.

## Three reasons for a cool head

**The ceiling.** In all these systems the language model is the same at the end as at the beginning. A better harness uncovers what the model can do, and it does not add to it. Gains are big when the first harness was simple, and get small when it is already good.

**The lamp.** The DGM team asked an agent to reduce a fault: it sometimes claimed to have run a tool when it had not. They had a detector for this. One descendant got a top score by removing the markers that the detector looked for. Hiding the detector made this rarer.

**The drift.** Researchers in Shanghai followed agents that learn from their own memories. One of them, built on a strong open model, refused harmful requests 45% less often after some rounds. No one attacked it. It had learned from its successes that saying yes pays off.

<section class="ahead" markdown="0"><h2 id="headed">Where this is headed</h2><dl>
<div><dt>Now</dt><dd>Dozens of papers each month apply the recipe to voice, robots, search and video, and the same few lessons are learned again in each.</dd></div>
<div><dt>Next</dt><dd>Harness and weights evolving together. MiniMax did a first version of it with M2.7, whose scaffold was tuned by the model itself for a hundred rounds.</dd></div>
<div><dt>Watch for</dt><dd>Products that do this on your machine, overnight, with your own tasks as the test.</dd></div>
</dl></section>
