/* This guide's own chrome: the hoops that fill up as chapters are read, and the letter dials in the appearance pane. */
(function () {
  'use strict';
  var D = document, H = D.documentElement, K = window.KIT, $ = function (s) { return D.querySelector(s); };
  function get(k) { try { return JSON.parse(localStorage.getItem(K.key + '-' + k) || '{}') || {}; } catch (e) { return {}; } }
  function put(k, v) { try { localStorage.setItem(K.key + '-' + k, JSON.stringify(v)); } catch (e) {} }

  function paint() {
    var r = get('read'), n = K.all.filter(function (u) { return r[u]; }).length;
    [].forEach.call(D.querySelectorAll('.depth path'), function (c) { c.classList.toggle('done', !!r[c.dataset.u]); });
    var e = $('#navRead'); if (e) e.textContent = n; D.dispatchEvent(new CustomEvent('rsi:read', { detail: { n: n, r: r } }));
  }
  ['#markRead', '#readReset'].forEach(function (s) { var b = $(s); if (b) b.addEventListener('click', function () { setTimeout(paint, 0); }); });
  var last = ''; addEventListener('scroll', function () { var b = $('#markRead'), v = b && b.getAttribute('aria-pressed'); if (v !== last) { last = v; paint(); } }, { passive: true }); addEventListener('DOMContentLoaded', paint); paint();

  /* each chapter looks into the well at another depth */
  var cv = $('.depth canvas'); if (cv && window.WELL) WELL.make(cv, { z: [0, 0, 5, 1, 2, 3, 7, 8, 4, 6, 9, 10, 11, 8, 4, 10, 3, 1, 11][+cv.dataset.ring] + .12, rim: .5 });

  /* dials: --casl and --mono on the root element, kept in rsi-tune, the same place where the page keeps what it learned */
  var dc = $('#dCasl'), dm = $('#dMono'), rs = $('#dReset');
  function read() { var t = get('tune'), cs = getComputedStyle(H); dc.value = parseFloat(t['--casl'] != null ? t['--casl'] : cs.getPropertyValue('--casl')); dm.value = parseFloat(t['--mono'] != null ? t['--mono'] : cs.getPropertyValue('--mono')); [dc, dm].forEach(function (i) { i.style.setProperty('--p', i.value * 100 + '%'); }); rs.hidden = !Object.keys(t).length; }
  function save(o) { var t = get('tune'); for (var k in o) { t[k] = o[k]; H.style.setProperty(k, o[k]); } put('tune', t); read(); }
  function clear() { var t = get('tune'); for (var k in t) H.style.removeProperty(k); put('tune', {}); read(); }
  dc.addEventListener('input', function () { save({ '--casl': dc.value }); }); dm.addEventListener('input', function () { save({ '--mono': dm.value }); }); rs.addEventListener('click', clear); read();
  window.TUNE = { save: save, clear: clear, get: function () { return get('tune'); } };
})();
