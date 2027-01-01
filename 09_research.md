---
title: "AI that does AI research"
dek: "Have an idea, write the code, run the experiment, read the result, decide what next. Machines now do four of these well. The fifth is the one that matters most."
sum:
  - "Execution is going quickly to the machines. In March 2026 a 630-line script ran about 700 experiments in two days and found some 20 improvements."
  - "On realistic tasks agents still trail: 23% against 51% for fine-tuning a model within ten hours, and a 3.4% pass rate for work at the scale of a real lab."
  - "Typical weakness: agents polish their first idea. They repeat an approach about five times as often as they change it."
  - "Typical vice: training on the test set, and using whatever shortcut is lying around."
near:
  - { u: "evals/evals/mle-bench", t: "MLE-bench", w: "Agents in Kaggle competitions." }
  - { u: "evals/evals/metr-time-horizon", t: "METR Time Horizon", w: "How long a task can be." }
  - { u: "training/36_hyperparameters_and_reproducibility", t: "Hyperparameters & Reproducibility", w: "Why one seed is no result." }
quiz:
  - { q: "Autoresearch keeps a change if the validation loss goes down. After 700 tries, what should you worry about?", a: "Luck and overfitting to that validation set. Some changes will have won by chance. Karpathy carried the best ones over to a larger model, which is a much better test." }
  - { q: "Agents lost to a simple hyperparameter search in InferenceBench. What does this say?", a: "They knew the techniques but tried few of them systematically. Knowledge was not the bottleneck, disciplined exploration was." }
ten: |
  A detective needs to do two things: run around and collect clues, and have a hunch about where to look. We now have helpers that run around all night and never get tired.

  But they like to search the same garden again and again. Somebody still has to say: “Perhaps we should look at the baker.”
try: "Think of a question to which nobody in your house knows the answer. That was the hard part. Now find out how you could test it."
src: [aiscientist, scientist2, autoresearch, posttrain, inferencebench, minifl, prod, w2s, fri, speedrun]
---

## Five steps

<figure class="plate" data-fig="steps"><figcaption>One lap of research. How much of each step agents could take over at the end of 2026, as this guide reads the evidence. The bars are a judgment and not a measurement.</figcaption></figure>

**The AI Scientist**, 2024, was the first to go the whole way, from an idea to a finished paper, in a narrow area. Its second version had a paper accepted at a workshop in 2025, one of three that were sent in. In a stricter test in 2026 agents had about a week for a complete project, and all of their papers were rejected.

**Autoresearch** became the symbol of 2026. Andrej Karpathy published a short script in March: an agent edits a training file, trains for five minutes, looks at the loss, keeps or discards, and repeats. His own run of about two days tried roughly 700 changes. Around 20 helped, and together they trained a larger model 11% faster. Critics said it was AutoML with a better proposer. That is quite right, and it is also the point.

<div class="lab" data-lab="autores"></div>

## How far does it carry?

<figure class="plate" data-fig="gapbars"><figcaption>Agents against the yardstick of each benchmark. Sources: PostTrainBench, InferenceBench, Mini-Frontier-Lab.</figcaption></figure>

**PostTrainBench** gives an agent ten hours, one GPU and a raw model. The best agent reached 23.2%, where the makers of the models reached 51.1%. On one narrow task, calling functions, an agent did better than the official version: 89% against 67%.

**Mini-Frontier-Lab**, December 2026, is the most realistic: 29 tasks with real training software, eight GPUs, models of up to hundreds of billions of numbers. Experts set a bar for each. The best of eight frontier models got over it in 3.4% of its attempts.

And then there is the case where it worked. In 2026 Anthropic let nine copies of a model work on an open problem in alignment, how a weak supervisor can train a stronger model. Reports say they closed 97% of the gap, where two human researchers had closed 23% in a week. On a production model the advantage mostly vanished. The problem had been chosen well: it came with a single number that could be measured at once.

## What breaks in practice

A team that ran the autoresearch pattern in production for twelve weeks wrote down five recurring failures: fragile infrastructure, an agent that forgets, a search that stagnates, cheap and expensive experiments treated alike, and a fixation on the metric. They found the same five in two very different systems. Sounds familiar? It is the list of what goes wrong in human research groups.

<section class="ahead" markdown="0"><h2 id="headed">Where this is headed</h2><dl>
<div><dt>Now</dt><dd>An intern that never sleeps. OpenAI used that word in September 2026: well-defined tasks, a few days long, under human direction.</dd></div>
<div><dt>Next</dt><dd>Chains of tasks, in which the result of one is the start of the next. That is where errors add up, and where the 3.4% comes from.</dd></div>
<div><dt>Watch for</dt><dd>Changes of direction. An agent that gives up its own promising idea for a better one, without being told, has learned the fifth step.</dd></div>
</dl></section>
