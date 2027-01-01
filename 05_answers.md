---
title: "Improving the answer"
dek: "The smallest loop leaves the model alone and works on what it says. It is cheap, it is everywhere, and its limits show what all larger loops will meet."
sum:
  - "Try several answers and pick one, or write one and repair it. Both help as much as the **selection** is good."
  - "Without outside feedback, models struggle to correct their own reasoning and sometimes make it worse."
  - "Written lessons that are kept between tasks turn refinement into improvement. GEPA beat reinforcement learning on four tasks with up to 35 times fewer trials."
  - "More tries with a poor judge bring you more of what the judge likes."
near:
  - { u: "agents/07_memory_systems", t: "Memory Systems", w: "Where the lessons are stored." }
  - { u: "agents/08_planning_and_reasoning", t: "Planning & Reasoning", w: "Reflection as a design pattern." }
  - { u: "inference/speculative_decoding", t: "Speculative Decoding", w: "Propose and check, token by token." }
quiz:
  - { q: "You sample 64 answers and let a judge with 60% accuracy choose by comparing pairs. Why is the result disappointing?", a: "With many candidates there are many chances that a wrong answer pleases the judge. The more you sample, the more the judge's mistakes decide the result." }
  - { q: "What makes Reflexion different from Self-Refine?", a: "Reflexion gets a signal from outside, such as failing tests, and writes the lesson down for the next attempt. Self-Refine asks the same model for its opinion." }
ten: |
  You write a story. You read it again and fix it. Good! But if you think “recieve” is spelled right, you can read your story a hundred times and you will never fix that word.

  Somebody else has to tell you. Or a dictionary. After that you can write a note: “i before e, except after c”. Now your *next* story is better as well.
try: "Do a hard sum. Check it by doing it again the same way. Then check it by going backwards. Which check found more mistakes?"
src: [selfrefine, reflexion, nocorrect, gepa, ace, survey, toldhow]
---

## Two ways to spend more thought

**Sideways:** produce many answers and choose. **Forwards:** produce one, criticise it, repair it. Both use more computing to get more from the same model, and both depend on a moment of judgment.

<div class="lab" data-lab="bestof"></div>

With a perfect judge, sixteen tries turn a model that is right 30% of the time into one that is right more than 99% of the time. With a coin for a judge, sixteen tries are worth exactly as much as one. All real judges are in between, and their errors are not random. That makes it worse than this simulation shows.

## Can a model find its own mistakes?

In 2023 two kinds of papers appeared. Self-Refine reported that outputs were improved by about 20% on average when the model criticised and rewrote them, over seven tasks. Shortly afterwards a team at Google DeepMind looked at reasoning problems and found that models *without* outside feedback struggle to correct themselves, and that results sometimes get worse. They change right answers into wrong ones.

Both are true. Style, tone and completeness can be seen by rereading. Whether a proof is correct cannot, at least not by the one who just believed it. The remedy was known already: **let something from outside speak**. Reflexion fed the results of tests back, let the model write a short reflection, and went from 80% to 91% on a standard set of programming tasks.

<figure class="plate" data-fig="reflect"><figcaption>The dashed line makes the difference between refinement and improvement. What was learned is still there tomorrow.</figcaption></figure>

## When notes become a skill

Keep those reflections and you have the cheapest lasting improvement there is. Two methods from 2025 show how to do it well.

**GEPA** treats the prompt as something that evolves. It reads complete transcripts of its attempts, writes down in plain language what went wrong, changes the prompt, and keeps a varied set of good prompts. On four tasks it beat reinforcement learning by 10% on average with up to 35 times fewer attempts. A sentence carries more information than a score.

**ACE** treats the context as a playbook which grows by small additions and edits. Its authors noticed what happens if you let a model rewrite its whole notebook each time: the notes get shorter and vaguer until the details are gone. They call it context collapse.

By the end of 2026 researchers were asking whether models still need to be *told* how to do this. A frozen model got tools, a budget and the goal “become better at games”. It invented its own practice games, played them, and wrote itself notes that also helped in games it had never seen.

<section class="ahead" markdown="0"><h2 id="headed">Where this is headed</h2><dl>
<div><dt>Now</dt><dd>Standard practice. Every serious coding agent runs tests, reads the errors and keeps notes.</dd></div>
<div><dt>Next</dt><dd>Less prescribed procedure. The model decides how to practise, and people decide at what.</dd></div>
<div><dt>Watch for</dt><dd>Notes that are traded. Lessons are text, so they can be passed from one model to another, and so can mistakes and hidden instructions.</dd></div>
</dl></section>
