/* Shared arithmetic of this guide, used by figures, labs and tools/test_labs.js. */
(function (root) {
  'use strict';
  var V = root.V, M = Math, X = V.calc = {};

  /* dx/dt = speed(x) with delayed feedback. r = gain / hardening, delay in years, weak = share of the work that cannot be speeded up.
     x counts years of progress at today's pace. Returns [[t, x], ...] */
  V.takeoff = X.takeoff = function (r, delay, weak, years) {
    var s = .3, g = r * s, dt = .01, n = M.round(years / dt), d = M.round(delay / dt), x = [0], out = [[0, 0]];
    for (var i = 1; i <= n; i++) { var old = x[M.max(0, i - 1 - d)], fast = M.exp(M.min(60, g * old)), v = 1 / (weak + (1 - weak) / fast) * M.exp(-s * x[i - 1]); x[i] = M.min(1e4, x[i - 1] + v * dt); if (i % 5 === 0) out.push([i * dt, x[i]]); if (x[i] >= 1e4) break; } return out;
  };
  /* best of n: every answer is right with p; a judge compares two at a time and is right with q */
  X.bestof = function (n, p, q, runs, seed) { var r = V.rng(seed || 1), ok = 0; for (var k = 0; k < runs; k++) { var best = r() < p; for (var i = 1; i < n; i++) { var c = r() < p; if (c !== best) { if (r() < q) best = true; else best = false; } } if (best) ok++; } return ok / runs; };
  /* sorting networks on six wires, checked on all 64 rows of zeros and ones */
  X.sorts = function (net) { var ok = 0; for (var b = 0; b < 64; b++) { var v = b; for (var i = 0; i < net.length; i++) { var a = net[i][0], c = net[i][1]; if ((v >> a & 1) && !(v >> c & 1)) v ^= (1 << a) | (1 << c); } var s = 1; for (var j = 0; j < 5; j++) if ((v >> j & 1) && !(v >> (j + 1) & 1)) { s = 0; break; } ok += s; } return ok; };
  /* chance that at least one of f faults among n outputs is still there when a share is checked with a hit rate */
  X.slip = function (out, rate, people, per, hit) { var share = M.min(1, people * per / out), faults = out * rate; return { share: share, faults: faults, missed: faults * (1 - share * hit), safe: M.pow(1 - share * hit + 0, 0) * M.exp(-faults * (1 - share * hit)) }; };
  /* a week of 40 hours: parts = [name, hours, speeds up with the machine?, extra checking per unit] */
  X.week = function (speed, check) { var P = [['Writing code', 13, 1], ['Running and watching', 8, 1], ['Reading up', 5, 1], ['Choosing what to try', 4, 0], ['Checking results', 6, 2], ['People', 4, 0]], unit = P.map(function (p) { return p[2] === 1 ? p[1] / speed : p[2] === 2 ? p[1] / check : p[1]; }), sum = unit.reduce(function (a, b) { return a + b; }, 0); return { out: 40 / sum, parts: P.map(function (p, i) { return [p[0], unit[i] / sum * 40, p[1], p[2]]; }) }; };
})(window);
