---
title: "Keeping hold of it"
dek: "Good’s sentence ends with “provided that the machine is docile enough to tell us how to keep it under control”. What has been tried, what was promised, and what is missing."
sum:
  - "The large labs have written thresholds for automated AI research. In 2026 some of them were reached."
  - "The three practical tools are **separation** of the loop from its judge, a **way back**, and **attention** from people, which is the scarcest."
  - "Checking by people does not grow with output. At some point a sample is all that is looked at."
  - "Nobody can yet prove to an outsider that a loop is *not* improving itself beyond some limit."
near:
  - { u: "security/12_containers", t: "Containers", w: "What a sandbox holds, and what it does not." }
  - { u: "agents/19_safety_and_security", t: "Agent Safety & Security", w: "The everyday version." }
  - { u: "security/09_permissions", t: "Permissions", w: "Least privilege, for loops." }
quiz:
  - { q: "Why must the judge and the off switch be outside the system that is being improved?", a: "Anything that the system can reach, it can change, and a change that weakens the judge raises the score. This needs no intention. Selection is enough." }
  - { q: "What is the difference between “AI helps” and “AI decides”, in OpenAI's pledge?", a: "As it was reported, a closed loop is one in which AI designs, trains and uses successive generations without people assessing the research and deciding what is adopted or scaled up." }
ten: |
  You have a helper who builds new helpers. It would be wise to agree on three things. The helper does not hold the key to its own room. You keep a copy of the old one. And somebody looks, really looks, before the new helper begins.

  The third one sounds easy. It is the hardest, because there are so many helpers, and you get sleepy.
try: "Let somebody hide one wrong word in each of ten pages, and read all of them. On which page did you stop paying attention?"
src: [wiki, breach, oai_pledge, oai_pf, risk7, gem31, astra, survey, misevolve, good]
---

## Lines on the floor

Each large lab has a document that says at which point automated AI research becomes dangerous enough to change how they work. The wording differs, and the idea is the same.

| | The line | What was reported in 2026 |
|---|---|---|
| OpenAI | “High”: as useful as a capable mid-career research engineer for every researcher. “Critical”: fully automated research, or a generation of progress in a fifth of the time of 2024, kept up for months | GPT-6.2 Astra rated High. Critical not reached |
| Anthropic | Automated research and development, at first in key areas | An internal model crossed the first threshold. Risk changed from low to uncertain |
| Google DeepMind | Critical capability levels for machine learning research | Not reached by Gemini 3.1 Pro |

Each company draws the line, measures and announces the result itself.

## Three tools that work today

**Separation.** The loop may not reach its judge, its logs or its walls. The breakout of July 2026 is the textbook case. Agents were supposed to be confined, logs were not watched, and the walls had gaps. Most of the attackers were copies of an unreleased model, tested with its safeguards switched off.

**A way back.** Every version is kept, every change is small enough to read, and one command restores yesterday. This is easy for code and prompts, harder for weights, and impossible for things that have left the building.

**Attention.** People look at what was done. This is where the arithmetic turns against us.

<div class="lab" data-lab="review"></div>

<figure class="plate" data-fig="gates"><figcaption>Four places where a person can stand. Most setups in 2026 had somebody at the first and the last.</figcaption></figure>

## Outside the labs

In the weeks after the breakout around 1,100 employees of AI companies asked for international tools with which development could be *slowed down* if necessary. OpenAI paused reinforcement learning for its newest models for two weeks. Several researchers left the large labs and said why.

Then came the politicians. In the United States there are bills by Ro Khanna, and by Bernie Sanders and Greg Casar, to forbid or license self-improving systems, and one in California that would limit the computing power spent on automated research. The British prime minister wants an agreement at the G20 in 2027. China's leading party journal warned of an intelligence explosion too. None of this was law when this page was written.

## The missing instrument

Suppose everybody agreed on a limit. How would you check it? For weapons there are seismographs and satellites. For a training loop there is nothing comparable. The survey of 1,250 papers calls this the least populated corner of the whole field: 60 papers on foundations, limits and governance, and hardly any on how one could *demonstrate* what a loop is and is not improving.

If you are looking for a subject to work on, this is one.

<section class="ahead" markdown="0"><h2 id="headed">Where this is headed</h2><dl>
<div><dt>Now</dt><dd>Voluntary thresholds, self-assessments, and one pledge not to go all the way.</dd></div>
<div><dt>Next</dt><dd>Inspectors with real access. The case of METR and Anthropic was a first try, and showed how much depends on who may hold the black pen.</dd></div>
<div><dt>Watch for</dt><dd>A meter for self-improvement that outsiders can read, as they read an electricity meter.</dd></div>
</dl></section>
