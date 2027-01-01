/* The first page: the well, and how far down the reader has come. */
(function () {
  'use strict';
  var cv = document.getElementById('well'), cap = document.getElementById('ringcap');
  if (cv && window.WELL) {
    var narrow = matchMedia('(max-width: 900px)').matches, $ = function (s) { return cap.querySelector(s); };
    var w = WELL.make(cv, { z: 0, auto: true, speed: .1, cx: narrow ? .5 : .765, cy: .5, rim: .49, left: narrow ? null : .44, onring: function (r) { $('b').textContent = r.n; $('small').textContent = r.y; $('p').textContent = r.s; } }); window.THEWELL = w;
    var pb = $('[data-a=play]'); function label() { pb.textContent = w.playing() ? 'Pause' : 'Fall'; }
    cap.addEventListener('click', function (e) { var a = e.target.dataset.a; if (!a) return; if (a === 'play') w.play(!w.playing()); else { w.play(false); w.step(a === 'in' ? 1 : -1); } label(); }); if (V.still) w.play(false); label();
    var down = null; cv.addEventListener('pointerdown', function (e) { down = [e.clientX, e.clientY, w.get()]; cv.setPointerCapture(e.pointerId); }); cv.addEventListener('pointermove', function (e) { if (!down) return; var d = Math.abs(e.clientX - down[0]) > Math.abs(e.clientY - down[1]) || e.pointerType === 'mouse' ? (down[0] - e.clientX) + (down[1] - e.clientY) : 0; if (Math.abs(d) > 4) { w.play(false); label(); w.set(down[2] + d / 220); } }); ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { down = null; }); });
  }
  var el = document.getElementById('deep'); if (!el) return;
  var NS = 'http://www.w3.org/2000/svg', svg = el.querySelector('svg'), t = el.querySelector('.deep-t'), data = JSON.parse(document.getElementById('deepData').textContent), K = window.KIT, read = {};
  data.forEach(function (p, i) { var a = document.createElementNS(NS, 'a'), c = document.createElementNS(NS, 'circle'); a.setAttribute('href', K.base + p.u + '.html'); a.setAttribute('class', 'l-' + p.l); a.setAttribute('aria-label', p.n + '. ' + p.t); c.setAttribute('r', (18.6 - i) * 5.3); a.appendChild(c); svg.appendChild(a); function on() { say(p); } a.addEventListener('pointerenter', on); a.addEventListener('focus', on); p.a = a; });
  svg.addEventListener('pointerleave', function () { say(null); });
  function say(p) { var n = K.all.filter(function (u) { return read[u]; }).length, next = data.filter(function (q) { return !read[q.u]; })[0]; data.forEach(function (q) { q.a.classList.toggle('hot', q === p); });
    t.innerHTML = p ? '<span class="n">Ring ' + p.n + ' of 18' + (read[p.u] ? ', read' : '') + '</span><b>' + p.t + '</b><p>' + p.s + '</p>' : '<b>' + (n ? n === 18 ? 'You have reached the bottom' : n + ' of 18 rings read' : 'Eighteen rings down') + '</b><p>' + (n ? 'The coloured rings are behind you.' : 'Each ring is a chapter. It takes its colour when you have read it. Your browser remembers, nobody else does.') + '</p><p>' + (next ? '<a href="' + K.base + next.u + '.html">' + (n ? 'Go on with ' : 'Begin with ') + '“' + next.t + '”</a>' : 'The next ring is not written yet. <a href="' + K.base + '/16_not_yet.html">Perhaps by you</a>.') + '</p>'; }
  document.addEventListener('rsi:read', function (e) { read = e.detail.r; data.forEach(function (p) { p.a.classList.toggle('done', !!read[p.u]); }); say(null); }); try { read = JSON.parse(localStorage.getItem('rsi-read') || '{}') || {}; } catch (e) {} data.forEach(function (p) { p.a.classList.toggle('done', !!read[p.u]); }); say(null);
})();
