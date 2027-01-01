---
title: "Not built yet"
dek: "Twelve loops that do not exist as far as this guide could find, that could exist soon, and that somebody with one graphics card could begin."
sum:
  - "New ideas can be found by looking for **empty cells**: a part that can be rewritten, and a judge that nobody has tried on it."
  - "These twelve are this guide's own proposals. For each there is the nearest relative that was found, and a first experiment."
  - "Most of them are about the judge, about forgetting, or about people. That is where the field is thin."
  - "An idea without a first experiment is only a wish."
near:
  - { u: "quantization/34_cross_pollination", t: "Cross-Pollination", w: "Ideas from other fields, for quantization." }
  - { u: "security/", t: "Security", w: "Immune systems, for computers." }
  - { u: "software/15_code_review_and_collaboration", t: "Code Review", w: "The oldest working judge." }
quiz:
  - { q: "How can you see that an idea is really new?", a: "You cannot be sure. Search for the nearest relative and say what differs. If you find none, you have probably used the wrong word for it." }
  - { q: "What do ideas 5 and 9 have in common?", a: "Both treat something as used up that is usually treated as free: the honesty of a test, and the electricity for one more try." }
ten: |
  Inventors have a trick. They draw a table. On top: animal, house, shoe. At the side: flying, singing, growing. Then they look for the empty boxes. A growing shoe! Does it exist? Could it?

  This chapter does the same with machines that improve themselves.
try: "Draw the table. Fill in what exists. Choose the empty box that makes you laugh, and think about it seriously for five minutes."
src: [forget, crossaudit, survey, accumulate, holdout, qscientist, recurva, proofstop, redqueen, naturejudge, grader, evalbench, sahoo, minifl]
---

## Looking for gaps

Each tile in [the atlas](./atlas.md) has a place: what is rewritten, and who judges. Put them into a grid and the gaps appear. Press an empty cell.

<div class="lab" data-lab="gap"></div>

## Twelve proposals

Marked by how near they seem: **now** means with tools that exist, **soon** means one missing piece, **later** means two or more.

<div class="cards no-terms">
{%- for m in site.data.ideas %}
<article class="mc l-{% if m.when == 'now' %}2{% elsif m.when == 'soon' %}4{% else %}6{% endif %}" id="idea-{{ m.n }}"><div class="mc-t"><b>{{ m.n }}. {{ m.t }}</b><em>{{ m.when }}</em></div><dl><div><dt>The idea</dt><dd>{{ m.idea }}</dd></div><div><dt>Nearest relative</dt><dd>{{ m.near }}</dd></div><div><dt>First experiment</dt><dd>{{ m.first }}</dd></div></dl></article>
{%- endfor %}
</div>

## If you only try one

**Number 5**, the worn-out test. It is cheap, it is useful at once, and it applies to all the others. Any team that runs an automatic loop against a fixed test today has the problem and does not see it on any dashboard.

**Number 11** if you are patient. Biology made progress with fruit flies because everybody used the same small, fast animal. This field has no fruit fly.

<section class="ahead" markdown="0"><h2 id="headed">Where this is headed</h2><dl>
<div><dt>Now</dt><dd>Hundreds of papers put the same loop into new areas. Few change the loop itself.</dd></div>
<div><dt>Next</dt><dd>Agents that fill such tables themselves. Then the value of an idea lies even more in choosing it.</dd></div>
<div><dt>Watch for</dt><dd>One of these twelve under another name. If you find it, <a href="https://github.com/divine-benevolence/rsi/issues">say so on GitHub</a>, and it will be crossed off.</dd></div>
</dl></section>
