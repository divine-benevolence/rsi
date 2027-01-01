---
title: "Anatomy of a loop"
dek: "Every self-improving system is built from the same five parts. If you can find them, you can predict how it will fail."
sum:
  - "Five parts: something that **proposes**, something that **judges**, something that **keeps**, a **budget**, and a **goal** that was set from outside."
  - "The proposer may be bad. Selection repairs bad proposals. Nothing repairs a bad judge."
  - "Keeping only the best version is fast and gets stuck. Keeping an archive is slower and gets further."
  - "An improver that adjusts its own boldness is the smallest recursive loop there is, and it is sixty years old."
near:
  - { u: "reinforcement-learning/04_bandits_and_exploration", t: "Bandits & Exploration", w: "When to try and when to stay." }
  - { u: "math/part-h-math-for-ai/27-optimization-for-ml", t: "Optimization for ML", w: "Hills, valleys and steps." }
  - { u: "evals/anatomy", t: "Anatomy of an Eval", w: "The judge, taken apart." }
quiz:
  - { q: "Which part would you spend your money on first?", a: "The judge. A random proposer with a good judge still climbs. A brilliant proposer with a bad judge climbs the wrong hill, and quickly." }
  - { q: "Why keep versions that scored worse?", a: "They can be stepping stones. The Darwin Gödel Machine found that some of its best descendants came from ancestors that were not the leader at the time." }
  - { q: "What is the one-fifth rule?", a: "If more than one in five changes succeeds, your steps are too timid, so make them larger. If fewer succeed, make them smaller. It comes from evolution strategies in the 1960s and 70s." }
ten: |
  You are blindfolded on a hill and want to reach the top. Take a step. Is it higher? Stay. Is it lower? Go back. That works, and you need no map.

  Three things can go wrong. Your feet may lie to you about what is higher. You may reach a small bump and think it is the top. Or your steps are so big that you jump over it.
try: "Play it: one of you hides a coin, the other searches and hears only “warmer” or “colder”. Then play again with a helper who sometimes lies."
src: [survey, roadmap, dgm, hgm, rechenberg]
---

## The five parts

<figure class="plate" data-fig="loop"><figcaption>One turn of the loop. The goal and the budget come from outside, and so far they always have.</figcaption></figure>

| Part | Its question | In AlphaEvolve | In a self-editing agent | On this site's first page |
|---|---|---|---|---|
| Proposer | What could be different? | Gemini rewrites a program | The agent edits its own code | A random nudge to seven numbers |
| Judge | Is it better? | Run it, measure the time | Solve real bugs, run the tests | A formula about line length and ink |
| Keeper | What do we remember? | A database of programs | An archive of all versions | Only the best one |
| Budget | How often may we try? | Machine hours | About $22,000 for one run | 900 tries |
| Goal | Better at *what*? | Chosen by engineers | Chosen by the authors | Chosen by you |

Read the last row again. In each column somebody stands outside.

## Play with all five

This is a real search on a hilly line. The loop cannot see the hills. It only hears from the judge.

<div class="lab" data-lab="loop"></div>

Things worth trying. Make the judge noisy, and watch the loop keep changes that were only lucky. Make the steps small, and watch it settle on the first hill it meets. Then switch on the archive, which lets it return to older places and start again from there. Last, let it change its own step size. That final switch is a tiny piece of recursion, because the loop now improves how it searches.

## Why a bad proposer is good enough

Suppose only one change in a hundred helps, and the judge recognises it reliably. Then a hundred tries bring one step forward, and the work costs time but it succeeds. Evolution runs on proposals that are nearly all useless. That is why language models were such a jump for this kind of search: they make one good change in ten or twenty, where random editing of code makes practically none.

Now turn it around. Let the proposer be excellent, and let the judge be wrong in a *systematic* way, so that it prefers long answers, for example. Each turn makes the answers longer. The better the proposer, the faster it goes. We come back to this in [chapter 12](./12_judge.md).

## Judging the parent by its children

A subtle trap: the version that scores best today need not be the one whose descendants score best. Researchers at KAUST found only a weak link between an agent's test score and how good its later offspring became. Their Huxley-Gödel Machine therefore scores a version by its whole *clade*, which means by how its descendants did. It reached a higher score than its predecessor with 2.4 times less computing.

<section class="ahead" markdown="0"><h2 id="headed">Where this is headed</h2><dl>
<div><dt>Now</dt><dd>Proposers are strong and getting stronger every few months. Keepers are databases. Judges are mostly test suites that people wrote.</dd></div>
<div><dt>Next</dt><dd>More loops will change their own search policy, memory and judge, and not only their product.</dd></div>
<div><dt>Watch for</dt><dd>The goal row. A system that proposes its own goals, and has them accepted for good reasons, would be something new.</dd></div>
</dl></section>
