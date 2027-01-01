/* The well: twelve rings, each a tool that made better tools, drawn on a canvas and without an end.
   Ring i is a band between radius 1 and K. Ring i + 1 lies inside it, K times smaller, and after the last ring the first comes again.
   W.make(canvas, { z, auto, onring }) returns { set(z), get(), go(i), stop(), play() }. z is a depth: 3.5 is half way from ring 3 to ring 4. */
(function (root) {
  'use strict';
  var M = Math, TAU = M.PI * 2, K = 2.05;
  var C = { ink: '#12262B', bone: '#F6F1E4', flint: '#E9B44C', rust: '#C8452E', orchid: '#D6257A', rose: '#F7A8C4', lagoon: '#0C7C86', mist: '#BFE3DF', cobalt: '#2B46C8', sky: '#9CC3F5', leaf: '#3E8E4E', lime: '#CFE07A', plum: '#4A1D4F' };
  function rng(s) { var a = s >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = M.imul(a ^ a >>> 15, 1 | a); t = t + M.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* ---- small helpers; c is the 2d context, already scaled so that the ring's inner radius is 1 ---- */
  function around(c, n, r, f, off) { for (var i = 0; i < n; i++) { c.save(); c.rotate((i + (off || 0)) / n * TAU); c.translate(0, -r); f(i); c.restore(); } }
  function disc(c, x, y, r, col) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = col; c.fill(); }
  function hoop(c, r, w, col) { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.lineWidth = w; c.strokeStyle = col; c.stroke(); }
  function poly(c, p, col) { c.beginPath(); p.forEach(function (q, i) { c[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); c.closePath(); c.fillStyle = col; c.fill(); }
  function rr(c, x, y, w, h, r, col) { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = col; c.fill(); }

  /* ---- the twelve rings: year, name, one line, ground colour, drawing(c, px, t). px = pixels per unit, t = seconds ---- */
  var R = [
    { y: '1.8 million years ago', n: 'Stone', s: 'One stone knocks flakes off another. The sharper stone cuts the next tool.', g: C.flint, d: function (c, px) {
      around(c, 15, 1.53, function (i) { var k = 1 + .1 * M.sin(i * 2.3); c.scale(k, k); c.rotate(.12 * M.sin(i * 1.7));
        c.beginPath(); c.moveTo(0, -.4); c.bezierCurveTo(.1, -.22, .2, 0, .17, .16); c.bezierCurveTo(.13, .33, -.13, .33, -.17, .16); c.bezierCurveTo(-.2, 0, -.1, -.22, 0, -.4); c.fillStyle = C.ink; c.fill();
        if (px > 24) { poly(c, [[0, -.4], [.04, -.12], [-.03, .1], [-.13, -.05]], '#3B5257'); poly(c, [[.04, -.12], [.17, .02], [.1, .14], [-.03, .1]], '#587177'); poly(c, [[-.03, .1], [.1, .14], [.05, .27], [-.08, .25]], '#2A4046'); poly(c, [[-.13, -.05], [-.03, .1], [-.08, .25], [-.17, .14]], '#486067'); } });
      if (px > 30) { var r = rng(4); for (var i = 0; i < 46; i++) { var a = r() * TAU, q = 1.08 + r() * .1 + (r() > .5 ? .74 : 0); c.save(); c.rotate(a); c.translate(0, -q); c.rotate(r() * 6); poly(c, [[0, -.035], [.03, .02], [-.025, .02]], C.rust); c.restore(); } } } },
    { y: 'Bronze Age', n: 'Tongs', s: 'To forge tongs you need tongs. Somebody had to make the first pair some other way.', g: C.rust, d: function (c, px, t) {
      around(c, 12, 1.5, function (i) { var o = .16 + .07 * M.sin(t * 1.4 + i * 1.05); [1, -1].forEach(function (q) { c.save(); c.scale(q, 1); c.rotate(o); c.beginPath(); c.moveTo(-.03, .44); c.lineTo(.03, .44); c.lineTo(.035, 0); c.bezierCurveTo(.16, -.1, .14, -.24, -.02, -.36); c.lineTo(-.045, -.32); c.bezierCurveTo(.06, -.22, .07, -.12, -.03, 0); c.closePath(); c.fillStyle = q > 0 ? C.bone : C.rose; c.fill(); c.restore(); }); disc(c, 0, 0, .045, C.ink); disc(c, 0, -.33, .075, C.flint); }); hoop(c, 1.07, .03, C.ink); } },
    { y: 'About 1800', n: 'The screw lathe', s: 'Henry Maudslay’s lathe cut a truer screw. The truer screw went into the next lathe.', g: C.mist, d: function (c, px, t) {
      c.save(); c.rotate(t * .05); c.beginPath(); var n = 30; for (var i = 0; i < n; i++) { var a = i / n * TAU, b = TAU / n; [[0, 1.66], [.16, 1.88], [.44, 1.88], [.6, 1.66]].forEach(function (q) { var x = a + b * q[0]; c.lineTo(q[1] * M.cos(x), q[1] * M.sin(x)); }); } c.closePath(); c.fillStyle = C.lagoon; c.fill(); hoop(c, 1.56, .035, C.mist);
      around(c, 10, 1.34, function () { disc(c, 0, 0, .1, C.mist); disc(c, 0, 0, .045, C.ink); }); c.restore();
      if (px > 20) for (var k = 0; k < 4; k++) hoop(c, 1.04 + k * .045, .012, k % 2 ? C.ink : C.bone); } },
    { y: '1962', n: 'A compiler compiles itself', s: 'Hart and Levin’s Lisp compiler was written in Lisp. They fed it to itself.', g: C.plum, d: function (c, px) {
      [[1.17, 40, .2, C.orchid], [1.42, 36, .25, C.rose], [1.74, 32, .33, C.flint]].forEach(function (q, k) { around(c, q[1], q[0], function (i) { var h = q[2], e = i % 2 ? 1 : -1; c.translate(-e * h * .12, 0); c.beginPath(); c.moveTo(-e * h * .16, -h / 2); c.quadraticCurveTo(e * h * .36, 0, -e * h * .16, h / 2); c.lineWidth = h * .17; c.lineCap = 'round'; c.strokeStyle = q[3]; c.stroke(); }, k); }); } },
    { y: '1971 onwards', n: 'Chips that draw chips', s: 'Each processor ran the software that laid out the next one.', g: C.leaf, d: function (c, px) {
      var r = rng(11); c.lineCap = 'round'; c.lineJoin = 'round'; around(c, 48, 0, function (i) { var a = 1.14 + r() * .25, b = 1.5 + r() * .3, w = (r() > .5 ? 1 : -1) * .065; c.beginPath(); c.moveTo(0, -1); c.lineTo(0, -a); c.lineTo(w, -a - .08); c.lineTo(w, -b); c.lineWidth = .026; c.strokeStyle = i % 3 ? C.lime : C.bone; c.stroke(); disc(c, w, -b, .036, i % 3 ? C.lime : C.bone); });
      around(c, 24, 1.92, function () { rr(c, -.07, -.07, .14, .16, .02, C.ink); rr(c, -.035, .02, .07, .05, .01, C.flint); }); hoop(c, 1.04, .05, C.ink); } },
    { y: '1975', n: 'Selection, in software', s: 'John Holland breeds programs. Copy with errors, keep what works, repeat.', g: C.bone, d: function (c, px) {
      var r = rng(23); function at(a, q) { return [q * M.cos(a), q * M.sin(a)]; }
      function twig(a, b, q, l, w, d) { var e = q + l, p0 = at(a, q), m = at((a + b) / 2 + (b - a) * .25, q + l * .55), p1 = at(b, e), dead = d > 1 && r() < .3; c.beginPath(); c.moveTo(p0[0], p0[1]); c.quadraticCurveTo(m[0], m[1], p1[0], p1[1]); c.lineWidth = w; c.strokeStyle = dead ? '#CFC4AB' : C.leaf; c.stroke(); if (dead || d > 2) { disc(c, p1[0], p1[1], dead ? .016 : .036, dead ? '#CFC4AB' : r() > .5 ? C.orchid : C.rust); return; } var f = .15 / (d + 1.2) * (.8 + r() * .5); twig(b, b - f, e, l * .88, w * .72, d + 1); twig(b, b + f, e, l * .88, w * .72, d + 1); }
      c.lineCap = 'round'; for (var i = 0; i < 16; i++) twig(i / 16 * TAU, i / 16 * TAU + (r() - .5) * .1, 1, .26, .055, 0); } },
    { y: '2017', n: 'Playing against itself', s: 'AlphaGo Zero starts from random stones. Its only teacher is its own last version.', g: '#E3A857', d: function (c, px) {
      if (px > 14) { for (var k = 0; k < 6; k++) hoop(c, 1.1 + k * .172, .01, '#7A4E1B'); around(c, 40, 0, function () { c.beginPath(); c.moveTo(0, -1.02); c.lineTo(0, -2.03); c.lineWidth = .01; c.strokeStyle = '#7A4E1B'; c.stroke(); }); }
      var r = rng(8); for (var q = 0; q < 6; q++) for (var i = 0; i < 40; i++) { if (r() > .46) continue; var a = i / 40 * TAU, x = 1.1 + q * .172, b = M.sin(a * 3 + q * .9) + r() * .9 > .4, s = M.min(.083, x * .072); c.save(); c.rotate(a); disc(c, 0, -x + .012, s, 'rgba(70,40,10,.35)'); disc(c, 0, -x, s, b ? C.ink : C.bone); c.restore(); } } },
    { y: '2022', n: 'Learning from its own answers', s: 'STaR writes solutions, keeps those that come out right, and trains on them.', g: C.cobalt, d: function (c, px, t) {
      var L = [[1.15, 16], [1.5, 22], [1.86, 28]]; for (var k = 0; k < 2; k++) for (var i = 0; i < L[k][1]; i++) { var a = i / L[k][1] * TAU, p = [L[k][0] * M.cos(a), L[k][0] * M.sin(a)]; for (var j = -2; j <= 2; j++) { var m = M.round(a / TAU * L[k + 1][1]) + j, b = m / L[k + 1][1] * TAU, on = (i * 7 + j * 3 + k) % 5 === 0; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(L[k + 1][0] * M.cos(b), L[k + 1][0] * M.sin(b)); c.lineWidth = on ? .024 : .01; c.strokeStyle = on ? C.flint : 'rgba(156,195,245,.7)'; c.stroke(); } }
      L.forEach(function (l, k) { around(c, l[1], l[0], function (i) { var p = .5 + .5 * M.sin(t * 1.3 + i * 2.4 + k); disc(c, 0, 0, .062, C.sky); disc(c, 0, 0, .018 + .034 * p, k === 1 ? C.orchid : C.cobalt); }, .25); }); } },
    { y: '2025', n: 'Agents that edit themselves', s: 'The Darwin Gödel Machine rewrites its own code and keeps every version that still runs.', g: C.ink, d: function (c, px) {
      var r = rng(31); around(c, 11, 1.53, function (i) { c.rotate(.04 * M.sin(i * 3)); rr(c, -.36, -.36, .72, .72, .05, C.bone); rr(c, -.36, -.36, .72, .12, [.05, .05, 0, 0], C.lagoon); disc(c, -.29, -.3, .022, C.flint); disc(c, -.22, -.3, .022, C.rose); if (px > 12) for (var k = 0; k < 6; k++) { var q = r(), w = .18 + r() * .36, y = -.18 + k * .085; if (q < .24) rr(c, -.33, y - .02, .66, .072, .01, '#F9CAD9'); else if (q < .55) rr(c, -.33, y - .02, .66, .072, .01, '#CDEBB4'); rr(c, -.26 + (k % 3) * .05, y, w, .032, .01, q < .24 ? C.rust : q < .55 ? C.leaf : '#8FA3A6'); } }); } },
    { y: 'November 2026', n: 'Half of a laboratory', s: '542 lines of work at Anthropic, one dot each. In 51% of them the AI drives and people supervise.', g: C.rose, d: function (c, px) {
      var n = 542, rows = [1.12, 1.25, 1.38, 1.51, 1.64, 1.77, 1.91], tot = rows.reduce(function (a, b) { return a + b; }, 0), left = n, k = 0; rows.forEach(function (q, j) { var m = j === rows.length - 1 ? left : M.round(n * q / tot); left -= m; for (var i = 0; i < m; i++) { k++; var a = i / m * TAU - TAU / 4; if (px < 16 && i % 2) continue; disc(c, q * M.cos(a), q * M.sin(a), .038, i / m < .51 ? C.orchid : C.bone); } }); } },
    { y: 'Not yet', n: 'The closed loop', s: 'A system that designs, trains and judges its successor with nobody in between. This ring is empty.', g: '#F3F6F5', d: function (c, px, t) {
      c.setLineDash([.1, .085]); c.lineCap = 'butt'; [1.16, 1.53, 1.9].forEach(function (q, i) { c.save(); c.rotate((i % 2 ? -1 : 1) * t * .03); hoop(c, q, .022, i === 1 ? C.orchid : '#8A9CA0'); c.restore(); }); c.setLineDash([]); } },
    { y: 'Today', n: 'This page', s: 'It can tune itself too, a little. Scroll down and let it.', g: C.orchid, d: function (c, px) {
      if (px < 9) { hoop(c, 1.25, .05, C.bone); hoop(c, 1.6, .05, C.bone); return; } c.fillStyle = C.bone; c.textAlign = 'center'; c.textBaseline = 'middle';
      [[1.17, 'propose, test, keep, repeat, ', .2, 2], [1.45, 'the tool that makes the tool that makes ', .23, 2], [1.78, 'who decides what better means? ', .29, 3]].forEach(function (q) { var s = ''; for (var k = 0; k < q[3]; k++) s += q[1]; c.font = '700 ' + q[2] * 100 + 'px Recursive, sans-serif'; var n = s.length; for (var i = 0; i < n; i++) { c.save(); c.rotate(i / n * TAU); c.translate(0, -q[0]); c.scale(.01, .01); c.fillText(s[i], 0, 0); c.restore(); } }); } }
  ];

  function make(cv, o) {
    o = o || {}; var c = cv.getContext('2d'), z = o.z || 0, goal = null, N = R.length, last = 0, raf = 0, playing = !!o.auto, seen = true, t = 0, cur = -1, still = root.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function paint() {
      var w = cv.clientWidth, h = cv.clientHeight, dpr = M.min(2, root.devicePixelRatio || 1); if (!w) return; if (cv.width !== M.round(w * dpr) || cv.height !== M.round(h * dpr)) { cv.width = M.round(w * dpr); cv.height = M.round(h * dpr); }
      var cx = (o.cx == null ? .5 : o.cx) * w, cy = (o.cy == null ? .5 : o.cy) * h, rim = o.cover ? M.hypot(M.max(cx, w - cx), M.max(cy, h - cy)) : o.left != null ? M.min((o.cx - o.left) * w, h * .62) : (o.rim || .5) * M.min(w, h), fit = (o.cover ? .5 * M.min(w, h) : rim) / K;
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h); c.save(); c.translate(cx, cy); c.beginPath(); c.arc(0, 0, rim, 0, TAU); c.clip();
      /* fit = size of the inner radius of the ring in focus */
      var first = M.floor(z - M.log(rim / (fit)) / M.log(K)) - 1;
      for (var j = first; j < z + 9; j++) { var s = fit * M.pow(K, z - j); if (s * 1 > rim) continue; if (s * K < 1.2) break; var q = R[((j % N) + N) % N]; c.save(); c.rotate(((j % 2 ? 1 : -1) * .035 * t) + j * .7); c.scale(s, s); disc(c, 0, 0, K, q.g); q.d(c, s, still ? 0 : t); c.restore(); }
      c.restore(); var i = ((M.round(z) % N) + N) % N; if (i !== cur) { cur = i; if (o.onring) o.onring(R[i], i); }
    }
    function frame(ts) { raf = 0; var dt = M.min(.05, (ts - last) / 1000 || 0); last = ts; if (!still) t += dt; if (goal != null) { z += (goal - z) * (still ? 1 : M.min(1, dt * 4.5)); if (M.abs(goal - z) < .002) { z = goal; goal = null; } } else if (playing && !still) z += dt * (o.speed || .11); paint(); if (seen && (!still || goal != null)) raf = requestAnimationFrame(frame); }
    function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    if (root.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen) kick(); }).observe(cv); addEventListener('resize', kick); if (document.fonts && document.fonts.ready) document.fonts.ready.then(kick); kick();
    return { rings: R, get: function () { return z; }, set: function (v) { z = v; goal = null; kick(); }, ease: function (v) { goal = v; kick(); }, step: function (d) { goal = M.round((goal == null ? z : goal) + d); kick(); }, play: function (p) { playing = p; if (p) goal = null; kick(); }, playing: function () { return playing; } };
  }
  root.WELL = { rings: R, make: make, K: K, colours: C };
})(window);
