/* A very small neural network, trained in the page: 2 inputs, hidden layers, 1 output. Used by the labs of chapters 9 and 14. */
(function (root) {
  'use strict';
  var V = root.V, M = Math, N = V.net = {};
  /* two interleaved spirals with noise */
  N.data = function (n, seed, noise, turn) { var r = V.rng(seed), X = [], Y = []; for (var i = 0; i < n; i++) { var c = i % 2, t = .6 + 2.9 * r(), a = t * (turn || 1.55) + c * M.PI, e = noise == null ? .13 : noise; X.push([t / 3 * M.cos(a) + e * (r() + r() - 1), t / 3 * M.sin(a) + e * (r() + r() - 1)]); Y.push(c); } return { x: X, y: Y }; };
  N.init = function (sizes, seed, scale) { var r = V.rng(seed), L = []; for (var k = 0; k < sizes.length - 1; k++) { var a = sizes[k], b = sizes[k + 1], w = new Float64Array(a * b), s = scale * M.sqrt(2 / a); for (var i = 0; i < w.length; i++) w[i] = s * M.sqrt(-2 * M.log(r() + 1e-12)) * M.cos(6.283185 * r()); L.push({ a: a, b: b, w: w, c: new Float64Array(b) }); } return L; };
  N.fwd = function (L, x, keep) { var h = x, S = [x]; for (var k = 0; k < L.length; k++) { var l = L[k], o = new Float64Array(l.b), last = k === L.length - 1; for (var j = 0; j < l.b; j++) { var s = l.c[j]; for (var i = 0; i < l.a; i++) s += h[i] * l.w[i * l.b + j]; o[j] = last ? s : M.tanh(s); } h = o; if (keep) S.push(o); } return keep ? S : h[0]; };
  N.loss = function (L, D) { var s = 0, ok = 0; for (var i = 0; i < D.x.length; i++) { var z = N.fwd(L, D.x[i]), y = D.y[i]; s += M.log(1 + M.exp(y ? -M.max(-50, M.min(50, z)) : M.max(-50, M.min(50, z)))); ok += (z > 0) === !!y; } return { loss: s / D.x.length, acc: ok / D.x.length }; };
  N.train = function (L, D, o) {
    var r = V.rng(o.seed || 5), v = L.map(function (l) { return { w: new Float64Array(l.w.length), c: new Float64Array(l.b) }; }); for (var t = 0; t < o.steps; t++) {
      var G = L.map(function (l) { return { w: new Float64Array(l.w.length), c: new Float64Array(l.b) }; }), lr = o.lr * (o.decay ? 1 - t / o.steps : 1);
      for (var q = 0; q < o.batch; q++) { var n = M.floor(r() * D.x.length), S = N.fwd(L, D.x[n], true), z = S[L.length][0], d = [1 / (1 + M.exp(-M.max(-50, M.min(50, z)))) - D.y[n]]; for (var k = L.length - 1; k >= 0; k--) { var l = L[k], h = S[k], e = new Float64Array(l.a); for (var j = 0; j < l.b; j++) { G[k].c[j] += d[j]; for (var i = 0; i < l.a; i++) { G[k].w[i * l.b + j] += h[i] * d[j]; e[i] += l.w[i * l.b + j] * d[j]; } } if (k) for (i = 0; i < l.a; i++) e[i] *= 1 - h[i] * h[i]; d = e; } }
      L.forEach(function (l, k) { for (var i = 0; i < l.w.length; i++) { v[k].w[i] = o.mom * v[k].w[i] - lr * (G[k].w[i] / o.batch + (o.wd || 0) * l.w[i]); l.w[i] += v[k].w[i]; } for (i = 0; i < l.b; i++) { v[k].c[i] = o.mom * v[k].c[i] - lr * G[k].c[i] / o.batch; l.c[i] += v[k].c[i]; } }); } return L;
  };
  N.quant = function (L, bits) { return L.map(function (l, k) { var m = 0, q = M.pow(2, bits[k] - 1) - 1, w = new Float64Array(l.w.length); for (var i = 0; i < w.length; i++) m = M.max(m, M.abs(l.w[i])); var s = m / q; for (i = 0; i < w.length; i++) w[i] = M.max(-q, M.min(q, M.round(l.w[i] / s))) * s; return { a: l.a, b: l.b, w: w, c: l.c }; }); };
  N.size = function (L, bits) { return L.reduce(function (s, l, k) { return s + l.w.length * bits[k]; }, 0); };
})(window);
