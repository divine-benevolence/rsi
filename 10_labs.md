---
title: "Inside the labs"
dek: "What the makers of closed and open models say their models did for themselves, and how much of it can be checked."
sum:
  - "Every large lab reports that its models help to build the next ones. None reports that they do it alone."
  - "Anthropic rated 542 lines of its own work: about half had AI in the driver's seat by late November 2026, up from under 1% in February."
  - "Open labs describe the mechanism in papers that you can read. Closed labs publish larger numbers that you cannot verify."
  - "The best outside look so far, by METR, was published with much of the evidence blacked out."
near:
  - { u: "models/", t: "Models, in kit form", w: "Fifty-eight open models, taken apart." }
  - { u: "language-modelling/", t: "Language Modelling", w: "How they work." }
  - { u: "evals/aa_index", t: "The AA Index", w: "How they are compared." }
quiz:
  - { q: "“80% of our code is written by our model.” What does this tell you about the speed of research?", a: "Less than it seems. Code was only one of the bottlenecks. The company itself said that reviewing became the new one." }
  - { q: "3.1 agent-workdays for each human workday: is that a fourfold output?", a: "No. It counts activity. Nobody has shown that a day of an agent's work is worth a day of a person's work." }
  - { q: "Why are papers on open models worth more here than larger claims from closed ones?", a: "You can read how the loop was built, run the model yourself, and see whether the gain comes back." }
ten: |
  Ask children how much they helped with the cake. One says: “I did half!” Perhaps it is true. Perhaps they mean the half with the licking.

  Good questions are: Who saw it? What did you do exactly? And would there have been a cake without the grown-ups?
try: "Take one advertisement with a number in it. Find out what was counted, who counted it, and compared with what."
src: [al_levels, metr_anth, jones, risk7, oai_intern, oai_pledge, astra, alphaevolve, gem31, m27, r1, glm5, rsiprime, fri, recursive_co, wiki]
---

## The menu

Ten entries, closed ones first. Each says what the model is reported to have done *for AI development*, and who says so.

<div class="cards no-terms">
{%- for m in site.data.labs %}
<article class="mc l-{% if m.open %}3{% else %}1{% endif %}"><div class="mc-t"><b>{{ m.name }}</b><em>{{ m.date }}</em><span>{{ m.by }}, {% if m.open %}open weights{% else %}closed{% endif %}</span></div><dl><div><dt>What it did for AI development</dt><dd>{{ m.did }}</dd></div><div><dt>Who decides</dt><dd>{{ m.who }}</dd></div><div><dt>Can you check it?</dt><dd>{{ m.check }}</dd></div></dl></article>
{%- endfor %}
</div>

## Half a laboratory in nine months

<figure class="plate" data-fig="al4"><figcaption>Share of Anthropic's research and development in which AI drives and people supervise (level 4 of 5). The company's own rating of 542 lines of work, read through press summaries. Nothing has reached level 5.</figcaption></figure>

The curve is steep. The label deserves care. Level 4 says who is *driving*, and a passenger who can grab the wheel is still there. It is also a self-assessment. What does it do to speed?

- **METR**, an independent evaluator, spent some weeks inside the company. It estimated that benchmark scores of internal models grow about **1.9 times** as fast as before October 2025, with a range from 1.5 to 2.8, and guessed that AI accounts for about 80% of the acceleration. Anthropic had the right to black out passages and used it on most of what METR found most telling.
- **Outside the labs** the effect is smaller. In another METR survey technical workers estimated that AI makes them 1.4 to 2 times as productive. Anthropic's staff said 4 times.
- **People misjudge this.** In METR's controlled experiment of 2025 experienced developers believed AI had made them 20% faster. They had been 19% slower. That is old by now, and the follow-up gave no clear number, partly because developers would no longer work without AI.

## Reading a claim

<div class="lab" data-lab="claims"></div>

## Two doors

In December 2026 the two largest American labs took different positions within four days. On the 10th Anthropic said that its internal “Model 7” had crossed its threshold for automated research in key areas, earlier than expected, and changed its rating of that risk from “low” to “uncertain”. On the 14th OpenAI wrote: “We are not pursuing full recursive self-improvement.” It renamed the team that had RSI in its name. Automated experiments within limits set by people continue at both.

At the same time new companies are founded for exactly that purpose. Recursive Superintelligence came out of hiding in May 2026 with about $650 million and fewer than thirty people.

<section class="ahead" markdown="0"><h2 id="headed">Where this is headed</h2><dl>
<div><dt>Now</dt><dd>AI executes, people direct and review. The bottleneck has moved from writing to checking.</dd></div>
<div><dt>Next</dt><dd>OpenAI names March 2028 for a fully automated researcher. Jack Clark of Anthropic gives the whole loop a 60% chance by the end of 2028.</dd></div>
<div><dt>Watch for</dt><dd>The first line of work at level 5, and whether somebody from outside is allowed to look at it.</dd></div>
</dl></section>
