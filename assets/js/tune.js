/* A page that improves itself, for real. Seven numbers describe how a piece of text looks. The loop changes one or two of them, lays the text out,
   measures the result in the page, and keeps the change if the judge prefers it. Three judges: a reading rule, a word counter, and the reader.
   With "its own step" on, the loop also adjusts how boldly it changes things: bolder after a success, more careful after a failure. */
(function () {
  'use strict';
  var root = document.getElementById('tuner'); if (!root || !window.V) return;
  var V = window.V, h = V.h, M = Math, rnd = V.rng(20270101);
  var G = { size: [6, 27, 11, 'px'], lead: [1, 2.1, 1.06, ''], width: [34, 100, 100, '%'], weight: [300, 900, 320, ''], ink: [.25, 1, .42, ''], casl: [0, 1, 0, ''], mono: [0, 1, 1, ''] };
  var NAME = { size: 'letter size', lead: 'line spacing', width: 'line width', weight: 'weight', ink: 'ink', casl: 'by hand', mono: 'typewriter' };
  var TXT = ['Somebody had to make the first pair of tongs. To hold iron in the fire you need tongs, and tongs are made of iron that was held in the fire. The old puzzle has a plain answer: the first pair was bad. It was good enough to make a better one.', 'Most tools have an ancestor like that. A lathe cut the screw that went into a better lathe. A compiler was written in its own language and then compiled itself. Each time the same three things had to come together: a way to change the tool, a way to tell whether the change was good, and somebody who kept the better one.', 'The second of these is the hard one. Change is cheap and keeping is easy. Telling better from worse is where the work is, and where the trouble starts when nobody is looking. This text is a small example. It is changing its own looks while you read it.', 'Ask it for what is easy to read and it will find margins, spacing and ink. Ask it for as many words as possible and it will find those too.'];
  var g, step, best, gen, kept, judge = 'rule', own = true, on = false, hist, log, timer = 0, trial = null, human = 0;

  var inner = h('div'), frame = h('div', { class: 'tn-f', 'aria-label': 'The text that is being changed' }, inner), cv = h('canvas', { class: 'tn-c', 'aria-hidden': 'true' }), list = h('ol', { class: 'tn-log', 'aria-label': 'Log of changes' }), stat = h('div', { class: 'tn-s' }), say = h('p', { class: 'tn-say', 'aria-live': 'polite' });
  inner.appendChild(h('h3', {}, 'The first pair of tongs')); TXT.forEach(function (t) { inner.appendChild(h('p', {}, t)); });
  /* the same text again and again below the edge, so that there is always more to cram in */
  for (var again = 0; again < 9; again++) TXT.forEach(function (t) { inner.appendChild(h('p', { 'aria-hidden': 'true' }, t)); });
  var GOOD = { size: 18.5, lead: 1.5, width: 100, weight: 420, ink: .92, casl: .3, mono: 0 };
  var seg = h('div', { class: 'seg', role: 'radiogroup', 'aria-label': 'Who decides what is better' }, [['rule', 'Reading rule'], ['words', 'Word counter'], ['you', 'You']].map(function (q) { return h('button', { type: 'button', role: 'radio', 'data-x': q[0], on: { click: function () { judge = q[0]; fresh(); play(judge !== 'you'); } } }, q[1]); }));
  var bRun = h('button', { type: 'button', class: 'hot', on: { click: function () { play(!on); } } }, 'Start'), bUse = h('button', { type: 'button', on: { click: use } }, 'Use it on this site'), bNew = h('button', { type: 'button', on: { click: function () { fresh(); } } }, 'Back to the start');
  var vote = h('div', { class: 'tn-v', hidden: '' }, [h('button', { type: 'button', on: { click: function () { decide(true); } } }, 'Better, keep it'), h('button', { type: 'button', on: { click: function () { decide(false); } } }, 'Worse, undo it')]);
  var box = h('input', { type: 'checkbox', checked: '', on: { change: function () { own = box.checked; } } });
  root.appendChild(h('div', { class: 'tn-l' }, [frame, vote]));
  root.appendChild(h('div', { class: 'tn-r' }, [h('h3', {}, 'Who decides what “better” means?'), seg, stat, cv, list, say, h('label', {}, [box, 'It may also change how boldly it changes']), h('div', { class: 'tn-b' }, [bRun, bNew, bUse])]));

  function mix(a) { var c = M.round(255 - 245 * a); return [c, c, M.min(255, c + 4)]; }
  function show(x) { inner.style.cssText = 'font-family:Recursive,sans-serif;font-size:' + x.size + 'px;line-height:' + x.lead + ';width:' + x.width + '%;font-weight:' + M.round(x.weight) + ';color:rgb(' + mix(x.ink) + ');--casl:' + x.casl + ';--mono:' + x.mono; }
  function lines(p) { var r = document.createRange(); r.selectNodeContents(p); var ys = {}; [].forEach.call(r.getClientRects(), function (q) { ys[M.round(q.top / 3)] = 1; }); return M.max(1, Object.keys(ys).length); }
  function lum(c) { c = c.map(function (v) { v /= 255; return v <= .04045 ? v / 12.92 : M.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
  function bell(x, m, s) { return M.exp(-.5 * M.pow((x - m) / s, 2)); }
  function look(x) {
    show(x); var ps = inner.querySelectorAll('p'), cpl = TXT[1].length / lines(ps[1]), con = 1.05 / (lum(mix(x.ink)) + .05), fr = frame.getBoundingClientRect(), n = 0;
    [].forEach.call(ps, function (p, i) { var q = p.getBoundingClientRect(), k = TXT[i % TXT.length].split(' ').length, f = q.height ? M.max(0, M.min(1, (fr.bottom - q.top) / q.height)) : 0; n += k * f; });
    return { cpl: cpl, con: con, words: n };
  }
  function score(x) {
    var q = look(x); if (judge === 'words') return q.words;
    return 100 * (.3 * bell(q.cpl, 62, 13) + .22 * bell(x.size, 18.5, 3.2) + .2 * bell(x.lead, 1.5, .14) + .16 * M.min(1, M.max(0, (q.con - 1.5) / 9)) + .07 * bell(x.weight, 420, 130) + .05 * (1 - x.mono));
  }
  function propose() {
    var x = {}, ks = Object.keys(G), n = rnd() < .5 ? 1 : 2, ch = []; for (var k in g) x[k] = g[k];
    for (var i = 0; i < n; i++) { var q = ks[M.floor(rnd() * ks.length)], r = G[q], z = M.sqrt(-2 * M.log(rnd() + 1e-9)) * M.cos(6.2832 * rnd()); x[q] = M.max(r[0], M.min(r[1], x[q] + z * step * (r[1] - r[0]))); ch.push(q); }
    return { x: x, ch: ch.filter(function (c, i) { return ch.indexOf(c) === i; }) };
  }
  function word(t) { return t.ch.map(function (k) { var d = G[k][1] > 5 ? 0 : 2; return NAME[k] + ' ' + g[k].toFixed(d) + ' → ' + t.x[k].toFixed(d); }).join(', '); }
  function settle(t, ok, s) { gen++; log.unshift([ok, (ok ? 'kept   ' : 'undone ') + word(t)]); log = log.slice(0, 9); if (ok) { g = t.x; best = s; kept++; } if (own) step = M.max(.035, M.min(.5, step * (ok ? 1.4 : .92))); hist.push(best); }
  function tick() { var t = propose(), s = score(t.x), ok = s > best + 1e-6; settle(t, ok, s); show(g); draw(); }
  function ask() { trial = propose(); show(trial.x); vote.hidden = false; }
  function decide(ok) { if (!trial) return; human++; settle(trial, ok, hist.length ? hist[hist.length - 1] + (ok ? 1 : 0) : 0); ask(); draw(); }
  function play(p) { on = p && judge !== 'you'; clearInterval(timer); if (on) timer = setInterval(function () { tick(); if (judge === 'words') { tick(); tick(); } if (gen >= 900) play(false); }, 110); bRun.textContent = on ? 'Pause' : gen ? 'Go on' : 'Start'; if (judge === 'you') ask(); draw(); }
  function fresh() { on = false; clearInterval(timer); g = {}; for (var k in G) g[k] = judge === 'words' ? GOOD[k] : G[k][2]; step = .12; gen = kept = human = 0; log = []; hist = []; trial = null; vote.hidden = true; best = judge === 'you' ? 0 : score(g); hist.push(best); show(g); bRun.hidden = judge === 'you'; bRun.textContent = 'Start'; if (judge === 'you') ask(); draw(); }
  function use() { var o = { '--casl': g.casl.toFixed(2), '--mono': g.mono.toFixed(2), '--fs': M.max(11, g.size).toFixed(1) + 'px', '--lh': g.lead.toFixed(2) }; window.TUNE.save(o); say.innerHTML = 'Done. The whole guide now looks like this. If that was a mistake, the palette at the top right undoes it.'; }
  function draw() {
    [].forEach.call(seg.children, function (b) { b.setAttribute('aria-checked', b.dataset.x === judge); });
    stat.innerHTML = '<span><b>' + gen + '</b>changes tried</span><span><b>' + kept + '</b>kept</span><span><b>' + (judge === 'you' ? kept : best.toFixed(judge === 'words' ? 0 : 1)) + '</b>' + (judge === 'words' ? 'words in view' : judge === 'you' ? 'times you said yes' : 'points of 100') + '</span><span><b>' + (step * 100).toFixed(0) + '%</b>boldness</span>';
    list.innerHTML = log.map(function (l) { return '<li class="' + (l[0] ? 'ok' : '') + '">' + l[1] + '</li>'; }).join('');
    var c = cv.getContext('2d'), w = cv.clientWidth, H = cv.clientHeight, d = M.min(2, devicePixelRatio || 1); cv.width = w * d; cv.height = H * d; c.scale(d, d); var lo = hist[0], hi = M.max.apply(null, hist.concat([lo + 1])); c.beginPath(); hist.forEach(function (v, i) { c[i ? 'lineTo' : 'moveTo'](i / M.max(60, hist.length - 1) * (w - 4) + 2, H - 4 - (v - lo) / (hi - lo) * (H - 10)); }); c.lineWidth = 2.5; c.lineJoin = 'round'; c.strokeStyle = '#E9B44C'; c.stroke();
    say.innerHTML = judge === 'you' ? (human ? 'You have judged <b>' + human + '</b> changes. The rule does nine a second and never gets tired. You are the only judge here that can actually read.' : 'Now you are the judge. Each change waits for you. Notice how slow this is, and how much better you are at it.') : judge === 'words' ? (gen < 40 ? 'This time it starts from a good page. The judge counts how many words fit into the frame. Nothing else matters to it.' : 'The score has gone from ' + hist[0].toFixed(0) + ' to <b>' + best.toFixed(0) + '</b>, and it is right about that. Nobody told it that somebody would want to read the words.') : gen < 5 ? 'The judge is a formula from typography: about 62 letters in a line, generous spacing, strong ink. It starts from a bad page.' : step < .05 ? 'Improvements are getting rare, so the steps have become small. Every loop ends like this unless something new comes in.' : 'It tries, measures and keeps. What you see was laid out and measured in your browser just now.';
  }
  fresh(); if (!V.still && window.IntersectionObserver) { var once = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { once.disconnect(); if (judge === 'rule' && !gen) play(true); } }, { threshold: .4 }); once.observe(root); }
  addEventListener('resize', draw);
})();
