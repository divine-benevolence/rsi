---
title: "The kinds, and their trade-offs"
dek: "An AI system has about nine parts that can be rewritten. They differ in speed, in cost, in how long a change lasts, and in who can tell whether it was a good one."
sum:
  - "Sort the systems by **what is rewritten**. From the answer, which is gone in a second, to the chip, which stays for years."
  - "The shallow changes are quick, cheap and easy to undo. The deep ones are slow, expensive and reach everything above them."
  - "The judge matters more than the part. Loops with an exact judge have gone furthest, whatever they rewrite."
  - "If you are starting today, start with the prompt or the code around the model. They can be read, compared and rolled back."
near:
  - { u: "agents/05_context_engineering", t: "Context Engineering", w: "The cheapest part to rewrite." }
  - { u: "model-optimization/20_stacking", t: "Stacking", w: "How improvements combine, or do not." }
  - { u: "hardware/19_codesign", t: "Co-design", w: "When the model shapes the chip." }
quiz:
  - { q: "Why do most self-improving agents change their code and not their weights?", a: "Code can be read, tested in minutes, compared line by line and undone. A change of weights costs a training run and can damage skills that nobody thought of testing." }
  - { q: "Which loop has the longest delay, and why does that matter?", a: "Chips. One generation takes years, so this loop turns only a few times in a decade. A loop's power depends on gain per turn and on turns per year." }
  - { q: "Is a deeper change always better?", a: "No. It reaches further, for better and for worse. A kernel that is 1% faster helps every model. A training signal that is 1% wrong hurts every model." }
ten: |
  Say you want to get better at football. You can take the same shot again. You can write yourself a note: “look up first”. You can buy better shoes. You can train until your legs remember. Or you can design a better ball.

  The first takes a second and is soon forgotten. The last takes years, and then everybody plays better.
try: "Pick something you do every week. Write down one improvement that lasts a minute, one that lasts a year, and one that other people could use too."
src: [survey, roadmap, alphaevolve, star, gepa, dgm, alphachip, nas, collapse]
---

## Nine layers

<figure class="plate" data-fig="stack"><figcaption>Top: quick and forgotten. Bottom: slow, and it reaches everything above.</figcaption></figure>

<div class="wide-t" markdown="1">

| What is rewritten | One turn takes | Lasts | Undo | Typical judge | Main danger | Example |
|---|---|---|---|---|---|---|
| The answer | seconds | one task | not needed | the model itself, or tests | talks itself out of a right answer | Self-Refine |
| Prompt and memory | minutes | until edited | easy | task score | notes pile up and go stale | GEPA, ACE |
| The code around the model | hours | until edited | easy | real tasks | fits the test | Darwin Gödel Machine |
| Training data | days | one training run | retrain | filters, tests | the variety disappears | STaR |
| Weights | hours to weeks | the model's life | keep a copy | reward | forgets, drifts, cheats | R1-Zero |
| Algorithms | hours to days | for ever | trivial | exact check | few problems fit | AlphaTensor |
| Kernels and systems | hours | until new hardware | easy | a stopwatch | wrong in rare cases | AlphaEvolve |
| Architecture | days to months | one generation | hard | validation loss | wins small, loses large | Neural architecture search |
| Chips | months to years | years | impossible | simulation, then silicon | expensive mistakes | AlphaChip |

</div>

Every system that this guide mentions has a tile in [the atlas](./atlas.md), sorted by this table's first column and by who judges.

## Four trade-offs

**Speed against reach.** A prompt can be changed a hundred times before lunch, and the change helps one task. A kernel takes a week and helps every model that uses it.

**Openness against power.** Code and prompts can be read by a person. Weights cannot. The layers that hold the most are also the ones where you cannot see what was changed.

**Cheap judges against true judges.** You can ask the model whether its answer is good, for almost nothing. You can run a trial with users for a month. The first is fast and often wrong.

**Exploring against keeping.** A loop that only accepts improvements gets stuck. A loop that accepts anything wanders. Every design in this guide is some compromise between the two.

## Which one for you?

<div class="lab" data-lab="pick"></div>

## Loops inside loops

The real thing is not one loop. It is several, at different speeds, and each one turns inside the next. An agent refines an answer in seconds. Its notes change within a day. Its code changes within a week. Its model is replaced after three months, and trained on a chip that was designed three years ago. An improvement in a slow loop makes all the faster ones better. That is why a modest 1% in training time made headlines.

<section class="ahead" markdown="0"><h2 id="headed">Where this is headed</h2><dl>
<div><dt>Now</dt><dd>Each system rewrites one layer, sometimes two. In 2026 the favourite was the code around the model, usually called the harness.</dd></div>
<div><dt>Next</dt><dd>Changing harness and weights together, so that what was learned in the quick layer sinks into the slow one.</dd></div>
<div><dt>Watch for</dt><dd>The chip row getting faster. If design shrinks from years to months, the slowest loop of all speeds up.</dd></div>
</dl></section>
