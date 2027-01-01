/* The figures, one for each chapter. Drawn with the helpers in viz.js and more.js. */
(function () {
  'use strict';
  var V = window.V, M = Math, R = V.rect, T = V.t, L = V.line, P = V.path, O = V.dot, A = V.arrow, rr = V.rr;
  function put(id, f) { V.fig(id, function (box) { box.appendChild(f(box)); }); }
  function box(x, y, w, h, t, c, s) { return [R(x, y, w, h, c || 'bx', { rx: 7 }), T(x + w / 2, y + h / 2 + (s ? -2 : 5), t, 'm b'), s ? T(x + w / 2, y + h / 2 + 15, s, 'm sm dim') : null]; }
  function curve(x1, y1, x2, y2, b, c) { var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, n = M.hypot(dx, dy), cx = mx - dy / n * b, cy = my + dx / n * b, a = M.atan2(y2 - cy, x2 - cx), s = 8; return V.g(0, 0, [P('M' + x1 + ' ' + y1 + 'Q' + cx + ' ' + cy + ' ' + x2 + ' ' + y2, c || 'sa'), P('M' + x2 + ' ' + y2 + 'L' + (x2 - s * M.cos(a - .45)) + ' ' + (y2 - s * M.sin(a - .45)) + 'L' + (x2 - s * M.cos(a + .45)) + ' ' + (y2 - s * M.sin(a + .45)) + 'Z', 'fa')]); }

  put('nested', function () {
    var g = [], W = 860; [['Refinement', 'the answer gets better', 2], ['Improvement', 'the system gets better', 1], ['Recursive', 'the improver gets better', 0]].forEach(function (q, k) {
      var x = k * 292; g.push(T(x, 20, q[0], 'lg')); g.push(T(x, 40, q[1], 'sm dim'));
      g.push(R(x, 58, 264, 230, k === 2 ? 'ta' : 'sk', { rx: 12 }), T(x + 16, 82, 'improver', 'b'), R(x + 22, 98, 220, 170, k === 1 ? 'ta' : 'bx', { rx: 10 }), T(x + 38, 122, 'system', 'b'), R(x + 46, 140, 172, 104, k === 0 ? 'ta' : 'sk', { rx: 9 }), T(x + 132, 198, 'answer', 'm b'));
      var to = [[x + 200, 226], [x + 226, 254], [x + 246, 276]][k]; g.push(curve([x + 150, x + 190, x + 200][k], [226, 118, 78][k], [x + 200, x + 232, x + 252][k], [190, 190, 190][k], [34, -40, -36][k])); });
    return V.svg(W, 296, g);
  });

  put('loop', function () {
    return V.flow({ w: 860, h: 300, n: { g: [20, 20, 150, 62, 'Goal', 'set from outside', 't5'], b: [20, 222, 150, 62, 'Budget', 'set from outside', 't5'], p: [250, 120, 160, 66, 'Propose', 'what could change?', 't1'], j: [490, 120, 160, 66, 'Judge', 'is it better?', 'ta'], k: [700, 120, 150, 66, 'Keep', 'or throw away', 't2'] },
      e: [['p', 'j', ''], ['j', 'k', 'yes']], x: [P('M775 186V252H330V190', 'ln'), P('M330 186l-5 9h10z', 'hd2'), T(552, 244, 'the next proposal starts from here', 'm sm dim'), P('M170 51H570V116', 'ln dash'), P('M570 120l-5-9h10z', 'hd2'), T(330, 42, 'tells the judge what “better” means', 'm sm dim'), P('M170 238H290V190', 'ln dash'), P('M290 186l-5 9h10z', 'hd2')] });
  });

  put('history', function () {
    var W = 900, x = V.lin(1940, 2028, 30, 880), g = [L(20, 150, 890, 150, 'ax')], up = [[1948, 'von Neumann', 'machines that copy', 30], [1965, 'Good', 'the last invention', 30], [1975, 'Holland', 'bred programs', 84], [1987, 'Schmidhuber', 'learning to learn', 30], [2003, 'Gödel machine', 'change after proof', 84]], dn = [[1952, 'Samuel’s checkers', 'self-play', 254], [1962, 'Lisp compiler', 'compiles itself', 200], [2017, 'AlphaZero', '', 200], [2022, 'STaR', '', 226], [2023, 'FunSearch', '', 252], [2025, 'DGM, AlphaEvolve', '', 278], [2026, 'AIDE²', '', 304]];
    for (var y = 1940; y <= 2020; y += 10) { g.push(L(x(y), 146, x(y), 154, 'ax')); g.push(T(x(y), 168, y, 'm xs dim')); }
    up.forEach(function (q) { g.push(L(x(q[0]), q[3] + 22, x(q[0]), 144, 'gr', { style: 'stroke:var(--c1)' }), O(x(q[0]), 150, 5, 'f1'), T(x(q[0]) + 6, q[3], q[0] + '  ' + q[1], 'b'), T(x(q[0]) + 6, q[3] + 17, q[2], 'sm dim')); });
    dn.forEach(function (q) { var late = q[0] > 2000; g.push(L(x(q[0]), 156, x(q[0]), q[3] - 4, 'gr', { style: 'stroke:var(--acc)' }), O(x(q[0]), 150, 5, 'fa'), T(x(q[0]) + (late ? -8 : 6), q[3] + 4, late ? q[1] + '  ' + q[0] : q[0] + '  ' + q[1], 'b' + (late ? ' e' : '')), T(x(q[0]) + 6, q[3] + 21, late ? '' : q[2], 'sm dim')); });
    return V.svg(W, 314, g);
  });

  put('stack', function () {
    var rows = [['The answer', 'seconds'], ['Prompt and memory', 'minutes'], ['The code around the model', 'hours'], ['Training data', 'days'], ['Weights', 'weeks'], ['Algorithms', 'for ever, once found'], ['Kernels and systems', 'until new hardware'], ['Architecture', 'one generation'], ['Chips', 'years']], g = [];
    rows.forEach(function (q, i) { var w = 300 + i * 32, x = 380 - w / 2; g.push(R(x, 6 + i * 36, w, 31, '', { rx: 5, style: 'fill:color-mix(in oklab,var(--c2) ' + (12 + i * 9) + '%,var(--surface));stroke:var(--c2)' })); g.push(T(380, 26 + i * 36, q[0], 'm b', { style: i > 5 ? 'fill:var(--bg)' : '' })); g.push(T(680, 26 + i * 36, q[1], 'sm dim')); });
    g.push(A(60, 20, 60, 318, 'sa'), T(30, 168, 'slower, and reaches further', 'm sm', { transform: 'rotate(-90 30 168)' })); return V.svg(860, 334, g);
  });

  put('reflect', function () {
    return V.flow({ w: 860, h: 250, n: { q: [10, 40, 120, 60, 'Task'], t: [190, 40, 140, 60, 'Try', 'write an answer', 't1'], e: [400, 40, 150, 60, 'Outside world', 'tests, tools, facts', 'ta'], r: [620, 40, 170, 60, 'Reflect', 'what went wrong?', 't2'], n: [620, 170, 170, 60, 'Notes', 'kept for next time', 't4'] },
      e: [['q', 't'], ['t', 'e'], ['e', 'r'], ['r', 'n']], x: [P('M705 40V12H260V36', 'ln'), P('M260 40l-5-9h10z', 'hd2'), T(480, 28, 'again, same task', 'm sm dim'), P('M620 200H260V104', 'sa dash'), P('M260 100l-5 9h10z', 'fa'), T(440, 190, 'every later task', 'm sm b')] });
  });

  put('star', function () {
    return V.flow({ w: 860, h: 230, n: { q: [10, 60, 130, 62, 'Questions', 'many, no solutions'], m: [200, 60, 140, 62, 'Model', 'writes solutions', 't1'], c: [410, 60, 160, 62, 'Check', 'right answer?', 'ta'], d: [650, 60, 180, 62, 'Textbook', 'only what passed', 't2'] },
      e: [['q', 'm'], ['m', 'c'], ['c', 'd', 'yes']], x: [P('M740 122V190H270V126', 'sa'), P('M270 122l-5 9h10z', 'fa'), T(505, 182, 'train on it, and begin again', 'm sm b'), P('M490 122V150', 'ln dash'), T(500, 152, 'no: thrown away', 'sm dim')] });
  });

  function pairs(rows, o) {
    var W = 860, lw = 210, x = V.lin(0, 100, lw, W - 60), g = []; [0, 20, 40, 60, 80, 100].forEach(function (v) { g.push(L(x(v), 6, x(v), 18 + rows.length * 50, 'gr'), T(x(v), 36 + rows.length * 50, v + '%', 'm sm dim')); });
    rows.forEach(function (q, i) { var y = 34 + i * 50; g.push(T(lw - 16, y, q[0], 'e b'), T(lw - 16, y + 16, q[1], 'e xs dim')); g.push(L(x(q[2]), y, x(q[3]), y, '', { style: 'stroke:var(--acc);stroke-width:5;opacity:.35' }), O(x(q[2]), y, 7, '', { style: 'fill:var(--surface);stroke:var(--ink-3);stroke-width:3' }), O(x(q[3]), y, 8, 'fa')); g.push(T(x(q[2]), y - 13, q[4] || q[2], 'm sm dim'), T(x(q[3]), y - 13, q[5] || q[3], 'm sm b')); });
    g.push(O(lw + 6, 58 + rows.length * 50, 5, '', { style: 'fill:var(--surface);stroke:var(--ink-3);stroke-width:3' }), T(lw + 18, 62 + rows.length * 50, o.a, 'sm'), O(lw + 200, 58 + rows.length * 50, 6, 'fa'), T(lw + 212, 62 + rows.length * 50, o.b, 'sm')); return V.svg(W, 72 + rows.length * 50, g);
  }
  put('selfbars', function () { return pairs([['Darwin Gödel Machine', 'SWE-bench, selection', 20, 50], ['Darwin Gödel Machine', 'Polyglot', 14.2, 30.7], ['SICA', 'SWE-bench Verified, selection', 17, 53], ['Elite', 'SWE-bench Pro', 60, 85.6], ['AIDE², its own grade', '0.703 to 0.778', 70.3, 77.8]], { a: 'first version', b: 'after editing itself' }); });
  put('gapbars', function () { return pairs([['Fine-tune a model', 'PostTrainBench, ten hours', 23.2, 51.1], ['One skill: call functions', 'same test, best case', 89, 67], ['Tune a server', 'speed, best search = 100', 70, 100], ['Work of a real lab', 'Mini-Frontier-Lab', 3.4, 100]], { a: 'best agent', b: 'the yardstick' }); });

  put('evolve', function () {
    var b = { style: 'stroke-width:3.4' }; return V.flow({ w: 860, h: 270, n: { s: [10, 30, 150, 62, 'Problem', 'by people'], d: [10, 170, 150, 62, 'First program', 'by people'], db: [240, 100, 150, 66, 'Database', 'programs and scores', 't2'], m: [470, 100, 150, 66, 'Gemini', 'proposes a change', 't1'], e: [700, 100, 150, 66, 'Checker', 'run and measure', 'ta'] },
      e: [['d', 'db'], ['db', 'm', ''], ['m', 'e', '']], x: [R(10, 30, 150, 62, 'no', { rx: 5, style: 'stroke:var(--ink);stroke-width:3' }), R(10, 170, 150, 62, 'no', { rx: 5, style: 'stroke:var(--ink);stroke-width:3' }), R(700, 100, 150, 66, 'no', { rx: 5, style: 'stroke:var(--ink);stroke-width:3' }), P('M775 100V40H315V96', 'ln'), P('M315 100l-5-9h10z', 'hd2'), T(545, 32, 'what scored well goes back', 'm sm dim'), P('M160 50H200V16H740V96', 'ln dash'), T(430, 82, 'good examples', 'm sm dim')] });
  });

  put('steps', function () {
    var s = [['Have an idea', .45, 'many, often similar'], ['Write the code', .92, 'mostly solved'], ['Run it', .9, 'day and night'], ['Read the result', .65, 'too optimistic'], ['Decide what next', .22, 'sticks to the first idea']], g = []; s.forEach(function (q, i) { var x = 10 + i * 172; g.push(R(x, 20, 148, 150, 'sk', { rx: 8 })); g.push(R(x, 20 + 150 * (1 - q[1]), 148, 150 * q[1], '', { rx: 8, style: 'fill:color-mix(in oklab,var(--c2) ' + M.round(25 + q[1] * 55) + '%,var(--surface))' })); g.push(T(x + 74, 194, q[0], 'm b'), T(x + 74, 212, q[2], 'm sm dim')); if (i) g.push(A(x - 20, 95, x - 4, 95)); });
    g.push(P('M772 222V244H84V224', 'sa'), P('M84 218l-5 9h10z', 'fa')); return V.svg(860, 252, g);
  });

  put('al4', function () { return V.plot({ w: 800, h: 290, x: [1.5, 11.5], y: [0, 100], xt: [2, 5, 8, 11], xf: function (v) { return { 2: 'February', 5: 'May', 8: 'August', 11: 'November' }[M.round(v)] || ''; }, yt: [0, 25, 50, 75, 100], yf: function (v) { return V.fmt(v, 0) + '%'; }, hl: [[100, 'everything']], pr: 130, s: [{ n: 'AI drives', c: 2, dots: true, p: [[2, 1], [8, 26], [11, 51]] }, { n: 'nobody watches', c: 5, dots: true, lab: [9, -8], p: [[2, 0], [8, 0], [11, 0]] }] }); });

  put('rnum', function () { var s = [[.7, 1], [1, 4], [1.4, 5]].map(function (q) { return { n: 'R = ' + q[0], c: q[1], p: V.takeoff(q[0], .5, 0, 16).filter(function (p) { return p[1] <= 40; }) }; }); return V.plot({ w: 800, h: 320, x: [0, 16], y: [0, 40], xt: [0, 4, 8, 12, 16], yt: [0, 10, 20, 30, 40], xl: 'years', yl: 'progress, in steps of one year at today’s pace', s: s, pr: 110 }); });

  put('ladder', function () {
    var q = [['Proof', 'a checker that cannot be talked round', 'theorems, game rules, exact sums', 3], ['Tests', 'run it and see', 'code, kernels, simulations', 2], ['Another model', 'an opinion, and one that can be pleased', 'style, reviews, rewards', 4], ['Its own feeling', 'cheap, and mostly agrees with itself', 'confidence, self-criticism', 5]], g = [];
    q.forEach(function (r, i) { var y = 10 + i * 62, x = 40 + i * 26; g.push(R(x, y, 210, 46, 't' + r[3], { rx: 7 }), T(x + 105, y + 29, r[0], 'm lg')); g.push(T(x + 232, y + 20, r[1], ''), T(x + 232, y + 38, r[2], 'sm dim')); });
    g.push(A(18, 244, 18, 14, 'sa'), T(750, 30, 'goes far', 'b'), T(750, 216, 'goes in circles', 'b')); return V.svg(880, 258, g);
  });

  put('gates', function () {
    var s = ['Goal', 'Proposal', 'Result', 'Release'], n = ['what is better?', 'may we try this?', 'is it true?', 'may it go out?'], g = [L(20, 78, 840, 78, 'ln th2')]; s.forEach(function (q, i) { var x = 110 + i * 205, on = i === 0 || i === 3; g.push(R(x - 5, 32, 10, 92, '', { rx: 3, style: 'fill:' + (on ? 'var(--acc)' : 'var(--rule-2)') }), O(x, 22, 11, on ? 'fa' : 'sk'), T(x, 150, q, 'm lg'), T(x, 170, n[i], 'm sm dim'), T(x, 188, on ? 'usually a person' : i === 1 ? 'rarely a person' : 'a sample', 'm sm')); });
    return V.svg(860, 200, g);
  });

  function corners(id, o) { put(id, function () { var W = 860, H = 400, g = [R(60, 10, 770, 340, 'pn', { rx: 8 }), R(60, 10, 385, 170, '', { rx: 8, style: 'fill:color-mix(in oklab,var(--c5) 13%,transparent)' }), L(445, 10, 445, 350, 'gr'), L(60, 180, 830, 180, 'gr'), T(75, 372, o.x0, 'sm'), T(815, 372, o.x1, 'e sm'), T(445, 372, o.xm, 'm sm b'), T(42, 340, o.y0, 'sm', { transform: 'rotate(-90 42 340)' }), T(42, 20, o.y1, 'e sm', { transform: 'rotate(-90 42 20)' })]; o.p.forEach(function (q) { g.push(O(60 + q[1] * 770, 350 - q[2] * 340, 5, 'f' + (q[1] < .5 ? 5 : 2)), T(60 + q[1] * 770 + (q[3] ? -10 : 10), 350 - q[2] * 340 + 5, q[0], q[3] ? 'e' : '')); }); return V.svg(W, H - 16, g); }); }
  corners('optmap', { xm: 'who can tell whether it is good?', x0: 'a stopwatch', x1: 'only somebody who knows the use', y0: 'routine', y1: 'difficult', p: [['Convert formats', .05, .1], ['Tune settings', .08, .24], ['Choose a recipe from a menu', .16, .4], ['Write a standard kernel', .07, .62], ['Bits per layer', .2, .76], ['Kernel and format together', .1, .9], ['Explain a rare failure', .6, .87], ['Set the quality budget', .74, .6], ['Build the test that notices', .64, .73], ['Plan for a chip not yet made', .57, .955], ['Decline a speed-up', .8, .34], ['Ask users what hurts', .7, .17]] });
  corners('shift', { xm: 'how expensive is it to check the result?', x0: 'cheap', x1: 'expensive or impossible', y0: 'easy', y1: 'difficult', p: [['Prove a theorem formally', .06, .93], ['Speed up a program', .12, .78], ['Find a bug with a test', .09, .62], ['Translate a manual', .2, .36], ['Fill in tables', .05, .14], ['Choose a research question', .68, .92], ['Design a good test', .58, .74], ['Diagnose a strange patient', .67, .64], ['Run a team', .74, .44], ['Find out what somebody wants', .6, .3], ['Comfort somebody', .76, .13]] });

  put('horizon', function () { var p = [[2025.15, .83, 'Claude 3.7 Sonnet'], [2025.6, 2.3, 'GPT-5'], [2025.9, 4.8, 'Claude Opus 4.5'], [2026.5, 11.3, 'GPT-5.6 Sol'], [2026.88, 40, 'GPT-6 Astra']], W = 820, H = 350, x = V.lin(2025, 2027.7, 70, W - 40), y = V.log(.5, 400, H - 50, 16), g = V.axes({ x: 70, y: 16, w: W - 110, h: H - 66, sx: x, sy: y, xt: [2025, 2026, 2027], xf: String, yt: [1, 8, 40, 200], yf: function (v) { return { 1: '1 hour', 8: 'a day', 40: 'a week', 200: '200 h' }[v]; } });
    g.push(P(V.poly(rr(20, function (i) { var t = 2025.15 + i * .0915; return [x(t), y(.83 * M.pow(2, (t - 2025.15) / (1.73 / 5.59)))]; })), 's2')); var e = [2026.88, 40], f = [2027.5, 200]; g.push(L(x(e[0]), y(e[1]), x(f[0]), y(f[1]), 's5 dash'), O(x(f[0]), y(f[1]), 6, '', { style: 'fill:var(--surface);stroke:var(--c5);stroke-width:3' }), T(x(f[0]) - 12, y(f[1]) + 4, 'if it goes on', 'e sm'));
    p.forEach(function (q) { g.push(O(x(q[0]), y(q[1]), 6, 'f2'), T(x(q[0]) + 12, y(q[1]) + 14, q[2], 'sm b')); }); return V.svg(W, H, g); });

  put('plan', function () {
    var m = [['Month one', 'judge', ['collect 50 outputs', 'mark them by hand', 'compare with a friend', 'write a one-page rule'], 1], ['Month two', 'build a loop', ['rule becomes a test', 'proposer in front', 'run it overnight', 'seal ten outputs'], 2], ['Month three', 'break it', ['find the cheat', 'repair the judge', 'open the sealed ten', 'publish all of it'], 5]], g = []; m.forEach(function (q, i) { var x = i * 292; g.push(R(x, 4, 262, 206, 't' + q[3], { rx: 10 }), T(x + 18, 32, q[0], 'sm'), T(x + 18, 58, q[1], 'lg')); q[2].forEach(function (s, k) { g.push(O(x + 25, 86 + k * 30, 5, 'f' + q[3]), T(x + 42, 91 + k * 30, s)); }); if (i) g.push(A(x - 26, 106, x - 4, 106, 'sa')); }); return V.svg(848, 214, g);
  });
})();
