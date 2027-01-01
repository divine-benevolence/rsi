/* The Big Picture: scrolling is falling. Between two cards the depth goes smoothly from one ring to the next and rests a little at each. */
(function () {
  'use strict';
  var el = document.getElementById('dive'); if (!el || !window.WELL) return;
  var cards = [].slice.call(el.querySelectorAll('section')), narrow = function () { return innerWidth < 800; }, w = null;
  function build() { w = WELL.make(el.querySelector('canvas'), { z: -.35, cx: narrow() ? .5 : .62, cy: narrow() ? .4 : .5, cover: true }); }
  function rest(t) { t = Math.max(0, Math.min(1, (t - .18) / .64)); return t * t * (3 - 2 * t); }
  function at() {
    var mid = innerHeight * .5, c = cards.map(function (s) { var r = s.getBoundingClientRect(); return r.top + r.height / 2; }), i = 0; while (i < c.length - 1 && c[i + 1] < mid) i++;
    var a = +cards[i].dataset.z, b = cards[i + 1] ? +cards[i + 1].dataset.z : a, t = cards[i + 1] ? Math.max(0, (mid - c[i]) / (c[i + 1] - c[i])) : 0; return a + (b - a) * rest(t);
  }
  build(); function go() { var z = at(); w.set(z); } addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); go();
})();
