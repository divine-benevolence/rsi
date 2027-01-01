---
title: "The arithmetic of takeoff"
dek: "Will it explode or fizzle out? The question has the same form as that of an epidemic, and the answer hangs on one number that nobody has measured."
sum:
  - "Two forces compete. Each improvement makes the next one **easier to look for** and **harder to find**."
  - "Call their ratio R. Above 1, improvements multiply. Below 1, they fade. Speed is a separate matter: progress can be fast with R below 1."
  - "Delays and weak links slow everything. What cannot be speeded up ends up setting the pace."
  - "The newest economic model reaches very different futures from values that all look reasonable. Its authors say so themselves."
near:
  - { u: "training/25_scaling_laws_and_compute", t: "Scaling Laws & Compute", w: "How much each step costs." }
  - { u: "math/part-a-odes/01-first-order-odes", t: "First-order ODEs", w: "Growth, decay and blow-up." }
  - { u: "blog/derivatives-visualized/", t: "Derivatives, Visualized", w: "What a rate of a rate is." }
quiz:
  - { q: "Progress in a lab doubles in speed. Has R passed 1?", a: "You cannot tell. More money, more chips or better tools make progress faster without making it feed on itself. R asks whether an improvement produces more than one improvement of its own size." }
  - { q: "AI makes 90% of research infinitely fast. How much faster does the whole get?", a: "Ten times at most. The other 10% still takes as long as before. This is the weak link." }
  - { q: "Why does the delay matter so much?", a: "Interest is only paid when the new model is in use. If a generation takes six months, the loop turns twice a year, however clever each turn is." }
ten: |
  If every sick person infects two others, soon the whole town is in bed. If every sick person infects only half a person on average, it dies out. The same illness, the same town. One number decides.

  With inventions it is the same. Does each invention lead to more than one new invention? Or a little less than one? Nobody knows for AI. So clever people argue about it.
try: "Take 20 coins. Throw them. For each head add a new coin, and take each tail away. Do it ten times. Then play it again, and add two coins for each head."
src: [bloom, criticality, jones, whitfill, good, metr_q4, metr_simple, fri, aide2]
---

## Easier to look for, harder to find

Better AI does more research per day. That pushes the curve up. But the easy ideas are found first, so each further step takes more research than the last. That pulls it down. This second effect is well documented for human science, and economists call it “ideas getting harder to find”.

A paper from September 2026 borrows the language of epidemics and defines a **recursive reproduction number**:

<div class="eq">R = gain passed on to the next round ÷ how much harder the next round is<small>R above 1: a small improvement sets off larger ones. R below 1: it echoes and fades. The paper writes it as R<sub>AI</sub> = χa / σ.</small></div>

Two consequences are easy to miss. A system can pass R = 1 *before* anyone notices an acceleration. And very fast progress can take place with R well below 1, if enough money is pushed in from outside.

## Try it

<div class="lab" data-lab="takeoff"></div>

The model is a toy: one line of calculus with a delay and a weak link. It is good for seeing which knob does what, and it is no forecast. Set R to 1.3 and then raise the part that cannot be speeded up from nothing to a tenth. Explosions are fragile.

<figure class="plate" data-fig="rnum"><figcaption>The same start, three values of R. For the first few years nobody could tell them apart.</figcaption></figure>

## What is known about the knobs

**How much harder does it get?** Measured for chips, crops and medicine, where research productivity falls steadily. For AI software the estimates are wide.

**Can thinking replace computing power?** If researchers could do with fewer experiments by thinking better, software could race ahead on existing chips. If every idea needs a large training run, it cannot. Whitfill and Wu looked at data from four labs and got *opposite* answers from two sensible ways of setting up the calculation. The question is open in the strictest sense.

**What is the weakest link?** Ignition needs all links. If taste, or access to hardware, or trust in results improves slowly, that one sets the pace.

**How long is a turn?** Shorter with each year, but a training run still takes weeks and a chip takes years.

## The newest forecasts

Six economists, among them Charles and Benjamin Jones, published the most careful model so far in December 2026, as a working paper of Anthropic's institute. They take a capability index that stands at about 186 today and run through a large grid of assumptions. In **69% of the cases** it passes 300 by the end of 2028 if nobody slows down. That would be a jump like the one from GPT-2 to today. The 69% is a share of cases in a table and *not* a probability, as they point out.

METR's measurements fit a fast picture: the length of tasks that models can do was doubling about every 3.6 months in autumn 2026, with a range from 2 to 5. They add that they are losing the ability to measure it. Only 9% of their time estimates come from people who really did the task.

And the sceptics? When the Forecasting Research Institute asked around, 16 of 25 experts voiced doubts about the feedback itself, the word “recursive”.

<section class="ahead" markdown="0"><h2 id="headed">Where this is headed</h2><dl>
<div><dt>Now</dt><dd>Acceleration is measurable inside labs. Whether it feeds on itself is not known.</dd></div>
<div><dt>Next</dt><dd>Attempts to estimate R from real project data. It needs figures that so far only the labs have.</dd></div>
<div><dt>Watch for</dt><dd>Improvement that goes on when the budget does not grow. Money hides everything else.</dd></div>
</dl></section>
