---
title: Recursive Self-Improvement
permalink: /
wide: true
bodyclass: is-home no-terms
scripts: [/assets/js/home.js, /assets/js/tune.js]
---
<section class="hero wide" aria-label="Recursive Self-Improvement">
<canvas id="well" role="img" aria-label="An endless well of rings. Each ring shows a tool that was used to make a better tool: stones, tongs, a lathe, a compiler, chips, and agents that edit their own code. The last ring contains the first again."></canvas>
<div class="hero-t">
<h1><span>The tool</span><span>that makes</span><span>the tool</span></h1>
<p>For two million years people have used tools to make better tools, and there was always a person in between. Recursive self-improvement is the question of what happens when there is not.</p>
<div class="go2"><a href="big_picture.html">Fall through the well</a><a class="q" href="01_what_it_is.html">Start with chapter 1</a></div>
</div>
<div class="ringcap" id="ringcap"><b>Stone</b><small>1.8 million years ago</small><p>One stone knocks flakes off another. The sharper stone cuts the next tool.</p><div><button type="button" data-a="out">Out</button><button type="button" data-a="in">In</button><button type="button" data-a="play">Pause</button></div></div>
</section>
<section class="band wide" id="tune">
<h2>This page can do it too</h2>
<p>Below is a badly set page. It proposes a change to itself, measures the result, and keeps what scores better. That is the whole idea, and it is really running. First let it work with a sensible judge. Then give it a foolish one.</p>
<div class="tuner" id="tuner"><noscript><p style="padding:1rem">This part needs JavaScript. The chapters read fine without it.</p></noscript></div>
</section>
<section class="band wide">
<h2>Where things stand on the first day of 2027</h2>
<p>People who say that AI improves itself and people who say that it does not are usually talking about different columns.</p>
<div class="state">
<section><h3>Done</h3><ul>
<li><a href="08_algorithms.html">An AI found a faster way to train AI.</a> AlphaEvolve sped up a kernel by 23% and Gemini’s training by 1%. <small>2025</small></li>
<li><a href="07_agents.html">Agents rewrote their own code</a> and went from 20% to 50% on a test of real bugs. <small>2025</small></li>
<li><a href="07_agents.html">An agent improved itself for eight days</a> and passed the version that people had built over two years. <small>September 2026</small></li>
</ul></section>
<section><h3>Under way</h3><ul>
<li><a href="10_labs.html">Half of one lab’s research</a> is driven by AI and supervised by people. None of it runs without them. <small>November 2026</small></li>
<li><a href="09_research.html">A bar set by experts</a> for building a model from nothing: the best agent clears it in 3.4% of its attempts. <small>December 2026</small></li>
<li><a href="13_control.html">One lab says it will not close the loop.</a> Another says its risk is now “uncertain”. <small>December 2026</small></li>
</ul></section>
<section><h3>Possible</h3><ul>
<li><a href="14_optimization.html">Compression that is made to order</a> for your model, on your card, overnight.</li>
<li><a href="15_headed.html">A full automated researcher.</a> OpenAI names March 2028 as its goal.</li>
<li><a href="12_judge.html">Judges that improve along with what they judge</a>, without agreeing with it about everything.</li>
</ul></section>
<section><h3>Hardly thought of</h3><ul>
<li><a href="16_not_yet.html#idea-1">A loop that must forget</a> as much as it learns.</li>
<li><a href="16_not_yet.html#idea-4">A lab notebook of failures</a> that all loops share.</li>
<li><a href="16_not_yet.html#idea-9">A loop that bids for its own electricity</a>, and has to win.</li>
</ul></section>
</div>
</section>
<section class="band wide">
<h2>How far down are you?</h2>
<div class="deep" id="deep"><svg viewBox="-102 -102 204 204" aria-label="Eighteen rings, one for each chapter"></svg><div class="deep-t"></div></div>
<script type="application/json" id="deepData">[{% assign first = true %}{% for g in site.data.nav %}{% for p in g.pages %}{% if p.n %}{% unless first %},{% endunless %}{% assign first = false %}{"n":{{ p.n }},"t":{{ p.title | jsonify }},"s":{{ p.tease | jsonify }},"u":{{ p.url | jsonify }},"l":{{ g.line }}}{% endif %}{% endfor %}{% endfor %}]</script>
</section>
{% include index.html %}

## What you can rely on

Everything that moves in this guide is computed while you watch. The numbers in chapter 6 come from a small transformer that was trained for it, and its code is in the [lab folder](https://github.com/divine-benevolence/rsi/tree/main/lab). Papers were read in full text wherever that was possible. News about the labs could often only be read in summaries, and the [last page](./sources.md) says which.

This field moves by the week. The edition is January 2027.

## Where to begin

If the word is new to you, read chapters 1 and 2 and then look at [the map of kinds](./04_kinds.md). If you **make models smaller and faster** for a living, go to [chapter 14](./14_optimization.md). If you want to know **what to learn now**, go to [chapter 18](./18_skills.md), and come back for the reasons.

What is left out because other guides explain it: [Agents](https://divine-benevolence.github.io/agents/) for building them, [Reinforcement Learning](https://divine-benevolence.github.io/reinforcement-learning/) for the training method underneath, [Model Optimization](https://divine-benevolence.github.io/model-optimization/) for the techniques that are now being automated, and [Evals](https://divine-benevolence.github.io/evals/) for how to measure anything at all.
