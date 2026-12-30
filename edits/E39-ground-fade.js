// E39: фон страницы темнеет на подходе к «How we get it done» и светлеет на выходе. Прокрутка → доля хода → цвет фона и две переменные
// трём разделам: --gT (какие тексты: 0 — тёмные, 1 — белые), --gP (доля хода), --gC (сам цвет). Выключение возвращает заливку раздела.
(function () {
  window.LMEdit = window.LMEdit || {};
  var root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)');
  var IN = 0.92, OUT = 0.95, LEN = 0.38, SMOOTH = 80;     // доли высоты окна; мс, как у заголовков (E10)
  var TURN = [0.44, 0.56];                                // на этом отрезке хода тексты меняют цвет
  var PATH = [[0, [255, 255, 255]], [0.3, [222, 208, 247]], [0.62, [104, 78, 178]], [1, [13, 9, 58]]];   // белый → лиловый → фиолетовый → тёмный фон (--ar-dark из css)
  var it = null, active = false, timer = null, raf = 0, last = 0;
  function dark() { var h = getComputedStyle(root).getPropertyValue('--ar-dark').trim(); if (/^#[0-9a-f]{6}$/i.test(h)) PATH[3][1] = [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function soft(v) { return v * v * (3 - 2 * v); }
  function color(p) {
    for (var i = 1; i < PATH.length; i++) if (p <= PATH[i][0]) {
      var a = PATH[i - 1], b = PATH[i], k = (p - a[0]) / (b[0] - a[0]);
      return 'rgb(' + a[1].map(function (v, j) { return Math.round(v + (b[1][j] - v) * k); }).join(',') + ')';
    }
  }
  function target() {
    var vh = innerHeight, r = it.how.getBoundingClientRect(), from = Math.min(IN * vh, it.what.offsetHeight);
    return Math.min(soft(clamp((from - r.top) / (LEN * vh))), 1 - soft(clamp((OUT * vh - r.bottom) / (LEN * vh))));
  }
  function draw(p) {
    if (p === it.p) return;
    it.p = p;
    var c = color(p), t = soft(clamp((p - TURN[0]) / (TURN[1] - TURN[0]))).toFixed(3);
    it.page.style.backgroundColor = c;
    it.all.forEach(function (s) { s.style.setProperty('--gT', t); });
    it.how.style.setProperty('--gP', p.toFixed(3)); it.how.style.setProperty('--gC', c);
  }
  function tick(now) {
    raf = 0; if (!it) return;
    var g = target(), d = g - it.p, k = still.matches ? 1 : 1 - Math.exp(-Math.min(now - last, 64) / SMOOTH); last = now;
    if (Math.abs(d) < 0.002) draw(g); else { draw(it.p + d * k); raf = requestAnimationFrame(tick); }
  }
  function wake() { if (it && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function scan() {
    if (it && it.how.isConnected && it.page.isConnected && it.how.hasAttribute('data-ar-ground')) return;
    var how = document.querySelector('main > .ar-rail-section'), page = how && how.closest('.theme-apprating');   // тот же класс есть у шапки
    var what = how && how.previousElementSibling, next = how && how.nextElementSibling; if (!how || !page || !what || !next) { it = null; return; }
    it = { how: how, what: what, page: page, all: [what, how, next], p: -1 };
    it.all.forEach(function (s) { s.setAttribute('data-ar-ground', ''); });
    root.classList.add('arGround'); draw(target());
  }
  function on() {
    if (active || root.dataset.lmPage !== 'home') return;
    dark(); active = true; scan(); timer = setInterval(scan, 1500);
    addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake);
  }
  function off() {
    active = false; clearInterval(timer); cancelAnimationFrame(raf); raf = 0;
    removeEventListener('scroll', wake); removeEventListener('resize', wake); root.classList.remove('arGround');
    if (!it) return;
    it.page.style.backgroundColor = ''; it.all.forEach(function (s) { s.removeAttribute('data-ar-ground'); ['--gT', '--gP', '--gC'].forEach(function (v) { s.style.removeProperty(v); }); });
    it = null;
  }
  window.LMEdit.E39 = {
    on: function () { if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); }); else setTimeout(on, 300); },
    off: off
  };
})();
