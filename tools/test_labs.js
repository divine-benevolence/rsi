// The labs say what the chapters say. Run: node tools/test_labs.js
const fs = require('fs'), path = require('path'), A = path.join(__dirname, '../assets/js/');
globalThis.window = globalThis; globalThis.addEventListener = () => {};
for (const f of ['viz', 'more', 'data', 'atlas', 'parts', 'net', 'figs', 'labs']) (0, eval)(fs.readFileSync(A + f + '.js', 'utf8'));
const C = V.calc; let bad = 0; const ok = (n, c, v) => { if (!c) bad++; console.log((c ? 'ok   ' : 'FAIL ') + n + (v == null ? '' : '  ' + v)); };
ok('ch5: 16 tries, 30%, perfect judge: over 99%', C.bestof(16, .3, 1, 20000, 5) > .99);
ok('ch5: a coin as judge changes nothing', Math.abs(C.bestof(16, .3, .5, 20000, 5) - .3) < .02);
const two = C.lap(2, 40, 12).map(C.rough), three = C.lap(3, 40, 12).map(C.rough);
ok('ch3: two plates stay crooked, three get flat', Math.min(...two) > .1 && Math.max(...three) < .001);
let found = 0; for (let s = 1; s <= 6; s++) { const e = C.evolveStart(s); while (e.n < 4e5 && e.best.v < 244) C.evolve(e, 2000); if (e.best.net.length === 12 && C.sorts(e.best.net) === 64) found++; }
ok('ch8: evolution finds 12 comparisons for six wires', found === 6, found + ' of 6');
const best = (m, b) => { let t = 0; for (let i = 0; i < 200; i++) t += Math.max(...C.grow(m, 500 + i, 80, b).map(a => a.s)); return t / 200; };
ok('ch7: the archive wins when a redesign hurts at first', best('archive', .3) > best('greedy', .3) + .03); ok('ch7: and is a waste when it does not', best('greedy', 0) > best('archive', 0));
const at = (r, w) => C.takeoff(r, .5, w, 12).slice(-1)[0][1];
ok('ch11: R orders the futures, a weak link of a tenth ends the explosion', at(.7, 0) < at(1, 0) && at(1, 0) < at(1.3, 0) && at(1.3, .1) < at(1.3, 0) * .6);
const g = C.goodhart(.8, true, 1500).map(q => q[2]); ok('ch12: the goal rises and then falls', Math.max(...g) > g[0] + 1 && g[7] < Math.max(...g) * .7);
ok('ch17: an infinitely fast machine gives less than three weeks in one', C.week(1e9, 1).out < 3, C.week(1e9, 1).out.toFixed(2));
const q = C.bitsearch(); ok('ch14: the bit search stays within two points', q.bits && q.bits.some(b => b < 6), q.bits + ' after ' + q.tried);
ok('atlas: 44 systems, unique symbols', PT.els.length === 44 && new Set(PT.els.map(e => e.s)).size === 44);
process.exit(bad ? 1 : 0);
