---
title: "What RSI is, and what it is not"
dek: "Three different things are called self-improvement. Only the third one is recursive, and most arguments come from mixing them up."
sum:
  - "**Refinement** makes an answer better. **Improvement** makes the system better. **Recursive** self-improvement makes the thing that does the improving better."
  - "The test is simple to say: put the new version in charge of finding the next one. Does it do that better than the old version did?"
  - "As of January 2027 there are many systems of the first two kinds. The third has been shown in small, bounded settings, and the most careful test of it so far ended in a draw."
  - "People close the loop everywhere that matters: they choose the goal, the judge and the moment to stop."
near:
  - { u: "agents/04_the_agent_loop", t: "The Agent Loop", w: "The small loop inside every agent." }
  - { u: "timeline/", t: "The AI Timeline", w: "What was built on what." }
  - { u: "training/38_beyond_supervised", t: "Beyond Supervised", w: "How a model can be its own teacher." }
quiz:
  - { q: "A model writes an essay, criticises it and writes it again, better. Is that RSI?", a: "No. It is refinement. Tomorrow the same model starts from the same place." }
  - { q: "A lab uses its model to write 80% of the code for the next model. Is that RSI?", a: "It is part of a recursive loop, because the product helps to make the next product. It is not a closed one: people decide what is worked on, what counts as success, and what is shipped. Many writers call this partial RSI." }
  - { q: "What would convince a sceptic?", a: "The ignition test: swap the improved agent into the role of the improver, give both the same budget, and see whether it finds more improvements than its parent. And do it often enough to rule out luck." }
ten: |
  Imagine you have a toy robot that builds sandcastles. If it builds a castle, looks at it and fixes a tower, the **castle** gets better. If it gives itself a better shovel, the **robot** gets better, and every castle after that is nicer.

  Now imagine it gets better at *making shovels*. The next shovel is better, and with that one it makes an even better one. That is the strange kind. Nobody has seen a robot do it for long without help.
try: "Sharpen a pencil. Then ask: what sharpened the sharpener? Keep asking until you reach a person."
src: [wiki, survey, roadmap, aide2, good, metr_anth, al_levels]
---

## Three things with one name

<figure class="plate" data-fig="nested"><figcaption>The same three boxes each time. What moves is the arrow that says what gets changed.</figcaption></figure>

**Refinement.** A model drafts, looks at the draft and writes a better one. The output improves and the model stays as it was. This is everyday practice, and [chapter 5](./05_answers.md) is about it.

**Self-improvement.** Something that lasts is changed: the weights, the prompt, the memory, the code around the model. The next task starts from a better place. Chapters [6](./06_learning.md) and [7](./07_agents.md) are about that.

**Recursive self-improvement.** The change makes the system better *at making changes*. Then the next change is better too, and so on. One research team puts it in a formula. Write X for the thing that is changed, and I for the improver, the mechanism that proposes, tests and keeps:

<div class="eq">X<sub>next</sub> = I ( X, feedback )<small>Ordinary improvement: X changes and I stays the same. In the recursive case, I is itself part of X.</small></div>

## A word without a fixed meaning

There is no agreed definition. Wikipedia describes RSI as a process in which an AI system “contributes to the development of more capable successor systems”, and adds that some people reserve the word for the case without human help. Both uses are common, so it pays to ask which one is meant. In this guide **partial RSI** means that AI does some of the work on its successor, and **closed-loop** or **full RSI** means that it does all of it, including the decisions.

A survey of 1,250 papers sorts the field with two questions, and they are good ones to keep in your pocket:

1. *What* is being improved: an answer, a policy, a judge, or the research process itself?
2. *Who* approves the change: a person each time, a person who audits, or nobody?

Nearly all published work has an automatic signal and a person looking over its shoulder. The cell with no person in it is almost empty.

## Six rungs

To say how far along something is, Epoch AI proposed a scale from 0, no AI involved, to 5, fully automated. Anthropic used it in 2026 to rate 542 separate lines of its own research and development. By late November about half of them had reached rung 4, where the AI drives and people supervise. None had reached rung 5. These are the company's own ratings, and [chapter 10](./10_labs.md) looks at them more closely.

<div class="lab" data-lab="isit"></div>

## The ignition test

How would you know that a system has crossed from the second kind to the third? In September 2026 the team behind the research agent AIDE tried it directly. Their system rewrote its own code for eight days and kept seven changes. Then they asked the real question: if the *improved* agent is put in charge of improving, does it find better changes than the human-built agent that had that job before?

The two ended at 0.780 and 0.782, with the human-built one a hair ahead. The authors call it inconclusive: each run is expensive and noisy, and they could not afford enough of them. So the best-documented attempt at ignition has produced an agent that is clearly better at its job, and not clearly better at improving itself.

> “Thus the first ultraintelligent machine is the last invention that man need ever make, provided that the machine is docile enough to tell us how to keep it under control.”
>
> I. J. Good, 1965

Most people quote the first half of that sentence. Chapters [12](./12_judge.md) and [13](./13_control.md) are about the second half.

<section class="ahead" markdown="0"><h2 id="headed">Where this is headed</h2><dl>
<div><dt>Now</dt><dd>“Self-improving” appears in hundreds of paper titles. Nearly all of them mean refinement or bounded improvement with a fixed improver.</dd></div>
<div><dt>Next</dt><dd>Infrastructure that separates the layers on purpose, so that a better worker and a better improver can be told apart. The first tools for this appeared in December 2026.</dd></div>
<div><dt>Watch for</dt><dd>An ignition test with enough repetitions to be believed, whichever way it comes out.</dd></div>
</dl></section>
