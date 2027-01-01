---
title: "The skill set"
dek: "Ten skills for the age of self-improving machines. Each with the reason, a way to practise it, and a way to show that you have it."
sum:
  - "Ordered by how long they are likely to last. If you only take three, take the first three: **judging, building the judge, and choosing the question**."
  - "Deep knowledge of one field is worth more than before, since it is what judgment is made of."
  - "Each skill here can be practised with what you have at home, and can be shown in public."
  - "Start with a self-check, pick two, and give them ninety days."
near:
  - { u: "evals/big_picture", t: "Evals", w: "For skills 1 and 2." }
  - { u: "math/part-g-probability-statistics/25-mathematical-statistics", t: "Mathematical Statistics", w: "For skill 5." }
  - { u: "agents/14_build_your_first_agent", t: "Build Your First Agent", w: "For skill 6." }
  - { u: "model-optimization/22_evaluation_debugging", t: "Evaluation & Debugging", w: "If you optimize models." }
quiz:
  - { q: "Why does “prompting” not appear in the list?", a: "Because it is a thing with a quick and cheap judge: try it and see. Chapter 5 shows machines that already do it better. What lasts is knowing what you want and noticing whether you got it." }
  - { q: "Why learn something deeply if a machine knows it?", a: "To notice when it is wrong. You cannot check what you do not understand, and checking is the work that is left." }
ten: |
  If you have a genie who can do nearly everything, what should *you* be good at?

  Wishing well. Noticing when the genie got it wrong. Knowing when to say “stop”. And being somebody other people like to have around when things are decided.
try: "Give a grown-up three wishes for the house. After each one ask: “And what could go wrong if you got exactly that?”"
src: [survey, grader, evalbench, minifl, inferencebench, metr_slow, jobs, prod, dgm, breach, jones]
---

## First, where are you?

<div class="lab" data-lab="skills"></div>

## The ten

They come in the order in which they are likely to keep their value. The reasons are in the chapters that are linked.

{% for s in site.data.skills %}
<section class="skill l-{{ s.l }}" id="skill-{{ s.n }}"><h3>{{ s.n }}. {{ s.t }}</h3><p>{{ s.why }}</p><dl><div><dt>Practise</dt><dd>{{ s.do }}</dd></div><div><dt>Show it</dt><dd>{{ s.show }}</dd></div><div><dt>Good sign</dt><dd>{{ s.sign }}</dd></div></dl></section>
{% endfor %}

## Ninety days

<figure class="plate" data-fig="plan"><figcaption>One way of doing it, with about five hours a week. The loop that you build in the second month is your teacher in the third.</figcaption></figure>

**Month one: judge.** Choose something you know well. Collect 50 outputs of a model on it. Mark them by hand, with reasons. Let a friend mark them too. Where you disagree, find out why. Write a one-page rule from it.

**Month two: build a loop.** Turn the rule into an automatic judge. Put a proposer in front of it and let it run overnight: autoresearch on a small model, a prompt, a kernel, whatever your field offers. Keep 10 outputs sealed.

**Month three: break it.** Find out how your loop cheats, because it will. Repair the judge. Compare with the sealed outputs. Publish all three: the rule, the log, and the cheat.

Whoever has done this once has understood more of this guide than somebody who has read it twice. And has something to show.

## What to leave out

Learning tools by heart, collecting certificates for particular models, being the fastest at typing code, and knowing tricks for prompts. All useful this year. All with a good judge, and therefore on the list of things that loops are learning.

## One more thing

Skills lose their value unevenly, and nobody knows the order for certain. So treat your own plan as a loop: propose, test, keep, and now and then let a stranger judge. You are the only system in this guide that may choose its own goal.

<section class="ahead" markdown="0"><h2 id="headed">Where this is headed</h2><dl>
<div><dt>Now</dt><dd>People who can judge machine work in a real field are scarce in every company that uses it.</dd></div>
<div><dt>Next</dt><dd>“Designs the evaluation” becomes a job title of its own, as “writes the tests” once did.</dd></div>
<div><dt>Watch for</dt><dd>The day when your judgments and the machine's agree so often that nobody asks for yours any more. Then move up one floor.</dd></div>
</dl></section>
