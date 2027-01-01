---
title: "Where the idea came from"
dek: "Workshops, biology, logic, compilers and board games all had a self-improving loop before AI did. Each of them left something behind in today’s systems."
sum:
  - "The workshop gave us **bootstrapping**: a crude tool makes a better one. Flat metal plates were first made with nothing flat to copy from."
  - "Biology gave us **selection**, logic gave us **self-reference**, and compilers gave us a program that processes itself."
  - "Good wrote down the explosion argument in 1965. Schmidhuber gave the first precise design in 2003. It needs a proof for every change, so it has never been practical."
  - "Modern systems kept the self-reference and replaced the proof by a test."
near:
  - { u: "timeline/", t: "The AI Timeline", w: "370 moments and how they hang together." }
  - { u: "greatness/", t: "Greatness", w: "Turing and others, as people." }
  - { u: "reinforcement-learning/12_models_imitation_offline", t: "Models, Imitation, Offline RL", w: "What AlphaZero plans with." }
quiz:
  - { q: "Why do you need three plates, and not two?", a: "Two plates that are rubbed together end up matching, but one may be a shallow dome and the other the bowl it fits into. A third plate cannot match both unless all three are flat. The errors have nowhere left to hide." }
  - { q: "What did the Gödel machine require that later systems gave up?", a: "A formal proof that the change is useful, before it is made. The Darwin Gödel Machine tries the change and measures." }
  - { q: "What did AlphaZero have that language models do not?", a: "A perfect judge that costs nothing. The rules of chess say who has won." }
ten: |
  Two hundred years ago people wanted perfectly flat metal. But how do you make something flat if you own nothing flat to check it with?

  The trick: take **three** plates. Rub the first against the second, the second against the third, the third against the first, again and again. With only two you could get a hill that fits into a valley. With three that is impossible. They all become flat, out of nothing.
try: "Rub two bars of soap together for a while and look at their shapes. Then do it with three, taking turns."
src: [good, wiki, godelm, alphazero, dgm, star, nas, lisp, plates, neumann, samuel]
---

## The workshop

To make a precise thing you need a precise tool, so where did the first one come from? It came from a worse one. An old saying in the Mishnah lists among the things created at the last moment before the first Sabbath “tongs made with tongs”, because the rabbis could not see how else the first pair could exist.

Engineers found another answer. Around 1800 Henry Maudslay built a lathe that cut accurate screws. Accurate screws made more accurate lathes. And his workshop used a beautiful trick for making flat surfaces without having one. Try it.

<div class="lab" data-lab="plates"></div>

It is hard to find a better picture of self-improvement: nothing precise goes in and something precise comes out. But notice where the precision comes from. It comes from the *arrangement of the comparisons*. With two plates the process also settles, happily, on the wrong shape. Keep that in mind for the day when two models grade each other.

## Four more ancestors

**Biology.** Copy with errors and keep what survives. John Holland made it a programming method in the 1970s. FunSearch, AlphaEvolve and the Darwin Gödel Machine all work with populations and descendants.

**Self-reproducing machines.** John von Neumann asked in the late 1940s how a machine could build a copy of itself, and what it takes for the copy to be *more* complicated than the original. His answer was that it must carry its own description, and that the description must be both read and copied. An agent with its own source code in a repository does exactly that.

**Compilers.** In 1962 Timothy Hart and Mike Levin wrote a Lisp compiler in Lisp and let it compile itself. Since then it has been normal for a compiler to be built by its own previous version.

**Self-play.** Arthur Samuel's checkers program of the 1950s learned by playing against a copy of itself. In 2017 AlphaZero needed only the rules. It started from random moves and reached a superhuman level in chess, shogi and Go within a day, on thousands of processors.

<figure class="plate wide" data-fig="history"><figcaption>Ideas above, working systems below. For fifty years the line of ideas was ahead.</figcaption></figure>

## Logic takes the idea seriously

In 1965 the statistician I. J. Good, who had worked with Turing, wrote the argument down: designing machines is an intellectual activity, so a machine that surpasses us in all intellectual activities would also design better machines, “there would then unquestionably be an ‘intelligence explosion’”.

Jürgen Schmidhuber made it precise. His **Gödel machine** of 2003 may rewrite any part of itself, including the part that does the rewriting, as soon as it has *proved* that the rewrite is useful. It is optimal in a strict sense, and almost useless in practice, because hardly anything interesting about real programs can be proved.

What happened in 2025 can be told in one sentence. Somebody crossed out “proved” and wrote “tested”. The Darwin Gödel Machine makes a change, runs it on real programming tasks, and keeps it if it works. With that the guarantee is gone, and the thing runs.

<section class="ahead" markdown="0"><h2 id="headed">Where this is headed</h2><dl>
<div><dt>Now</dt><dd>Testing has replaced proof nearly everywhere, and it brought all the problems of testing with it.</dd></div>
<div><dt>Next</dt><dd>Proof is coming back in places where it is cheap. Language models have become good at formal mathematics, and a proof checker is a judge that cannot be flattered.</dd></div>
<div><dt>Watch for</dt><dd>A Gödel machine for a narrow job: an agent that may change one small program as often as it likes, and must attach a proof every time.</dd></div>
</dl></section>
