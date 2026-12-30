// E40: шаги Process — список с раскрытием. Какой шаг текущий, решает сайт по прокрутке (is-active); здесь — заполнение линии (--k у каждого шага), общая высота
// описаний (--h), щелчок и клавиатура: ставят прокрутку на начало выбранного шага. Выключение возвращает прежний вид.
(function () {
  window.LMEdit = window.LMEdit || {};
  var root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)');
  var SMOOTH = 80, START = 0.02, GO = 700;   // мс сглаживания; место внутри шага, куда ставит щелчок; мс доезда, если раздел ещё не закреплён
  var STEP = 6000, IDLE = 900, NEAR = 0.12;   // автоход: мс на шаг; мс тишины до старта; если до закрепления осталось меньше этой доли окна — докрутить
  var it = null, active = false, timer = null, raf = 0, last = 0, go = 0, wait = 0, auto = 0, autoY = 0;
  var GIVE = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'focusin', 'focusout', 'visibilitychange'];
  function bez(x1, y1, x2, y2) {
    function f(a, b, s) { return 3 * a * s * (1 - s) * (1 - s) + 3 * b * s * s * (1 - s) + s * s * s; }
    return function (t) { if (t <= 0) return 0; if (t >= 1) return 1; var lo = 0, hi = 1; for (var i = 0; i < 24; i++) { var m = (lo + hi) / 2; if (f(x1, x2, m) < t) lo = m; else hi = m; } return f(y1, y2, (lo + hi) / 2); };
  }
  var ENTER = bez(0.72, 0, 0, 1);
  function raw() { var r = it.outer.getBoundingClientRect(), s = r.height - innerHeight; return s > 0 ? -r.top / s : 0; }   // тот же счёт, что у сайта
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function draw(p) { it.p = p; it.steps.forEach(function (s, i) { s.style.setProperty('--k', clamp(p * it.steps.length - i).toFixed(4)); }); }
  function tick(now) {
    raf = 0; if (!it) return;
    var g = clamp(raw()), d = g - it.p, k = still.matches ? 1 : 1 - Math.exp(-Math.min(now - last, 64) / SMOOTH); last = now;
    if (Math.abs(d) < 0.0005) draw(g); else { draw(it.p + d * k); raf = requestAnimationFrame(tick); }
  }
  function wake() { if (it && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function size() {   // место под описание — по самому длинному из трёх
    if (!it) return; var h = 0;
    it.steps.forEach(function (s) { var b = s.querySelector('.ar-rail-step-body'); if (b) h = Math.max(h, b.scrollHeight); });
    if (h) it.text.style.setProperty('--h', h + 'px');
  }
  function glide(y, then) {
    var from = scrollY, t0 = performance.now(); cancelAnimationFrame(go);
    (function step(now) { var t = clamp((now - t0) / GO); autoY = from + (y - from) * ENTER(t); scrollTo({ top: autoY, behavior: 'instant' }); if (t < 1) go = requestAnimationFrame(step); else { go = 0; if (then) then(); } })(t0);
  }
  function open(i) {
    var p = raw(), r = it.outer.getBoundingClientRect(), y = Math.round(scrollY + r.top + (i + START) / it.steps.length * (r.height - innerHeight));
    cancelAnimationFrame(go); go = 0;
    if (still.matches || (p >= 0 && p <= 1)) return scrollTo({ top: y, behavior: 'instant' });   // раздел закреплён: страница на вид не двигается
    glide(y);
  }
  // Автоход: раздел закреплён, поэтому двигаем саму прокрутку — на вид страница стоит, а сайт сам переключает шаги и картинку. Дошёл до конца — стоит.
  function play() {
    wait = 0; if (!it || still.matches || document.hidden || innerWidth < 1024) return;
    var p = raw(), r = it.outer.getBoundingClientRect(), range = r.height - innerHeight, top = scrollY + r.top, end = top + range - 1;
    if (p < 0) { if (r.top < NEAR * innerHeight) glide(Math.ceil(top), play); return; }
    if (p >= 1 || scrollY >= end - 1 || it.text.querySelector(':focus-visible')) return;
    var speed = range / it.steps.length / STEP, before = performance.now(); autoY = scrollY;
    auto = requestAnimationFrame(function run(now) {
      if (Math.abs(scrollY - autoY) > 3) return hush();   // страницу увели в другое место (меню, якорь, поиск) — не возвращаем
      autoY = Math.min(end, autoY + speed * Math.min(Math.max(0, now - before), 64)); before = now; scrollTo({ top: autoY, behavior: 'instant' });
      auto = autoY < end ? requestAnimationFrame(run) : 0;
    });
  }
  function hush() { cancelAnimationFrame(auto); auto = 0; clearTimeout(wait); wait = setTimeout(play, IDLE); }   // человек что-то делает — уступаем и ждём тишины
  function scrolled() { wake(); if (!((auto || go) && Math.abs(scrollY - autoY) < 3)) hush(); }
  function stop() { cancelAnimationFrame(go); go = 0; hush(); }
  function pick(e) {
    var s = e.target.closest && e.target.closest('.ar-rail-step'), i = it ? it.steps.indexOf(s) : -1; if (i < 0) return;
    if (e.type === 'keydown') { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); }
    if (!s.classList.contains('is-active')) open(i);
  }
  function label() {   // сайт прячет закрытые шаги от читалки — теперь они видны, возвращаем
    it.steps.forEach(function (s) {
      var on = String(s.classList.contains('is-active'));
      if (s.getAttribute('aria-expanded') !== on) s.setAttribute('aria-expanded', on);
      if (s.hasAttribute('aria-hidden')) s.removeAttribute('aria-hidden');
    });
  }
  function drop() {
    if (!it) return; it.mo.disconnect(); it.text.removeEventListener('click', pick); it.text.removeEventListener('keydown', pick); it.text.style.removeProperty('--h');
    it.steps.forEach(function (s) { s.style.removeProperty('--k'); ['role', 'tabindex', 'aria-expanded'].forEach(function (a) { s.removeAttribute(a); }); s.setAttribute('aria-hidden', String(!s.classList.contains('is-active'))); });
    it = null;
  }
  function scan() {
    if (it && it.text.isConnected && it.steps[0].isConnected) return size();
    drop();
    var outer = document.querySelector('main .ar-rail-outer'), text = outer && outer.querySelector('.ar-rail-text'); if (!text) return;
    it = { outer: outer, text: text, steps: Array.from(text.querySelectorAll('.ar-rail-step')), p: 0 };
    it.steps.forEach(function (s) { s.setAttribute('role', 'button'); s.setAttribute('tabindex', '0'); });
    it.mo = new MutationObserver(label); it.steps.forEach(function (s) { it.mo.observe(s, { attributes: true, attributeFilter: ['class', 'aria-hidden'] }); });
    text.addEventListener('click', pick); text.addEventListener('keydown', pick);
    label(); size(); draw(clamp(raw()));
  }
  function resize() { size(); wake(); }
  function on() {
    if (active || root.dataset.lmPage !== 'home') return;
    active = true; scan(); timer = setInterval(scan, 1500);
    addEventListener('scroll', scrolled, { passive: true }); addEventListener('resize', resize);
    GIVE.forEach(function (n) { addEventListener(n, stop, { passive: true }); }); hush();
  }
  function off() {
    active = false; clearInterval(timer); cancelAnimationFrame(raf); raf = 0; stop(); clearTimeout(wait);
    removeEventListener('scroll', scrolled); removeEventListener('resize', resize); GIVE.forEach(function (n) { removeEventListener(n, stop); }); drop();
  }
  window.LMEdit.E40 = {
    on: function () { if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); }); else setTimeout(on, 300); },
    off: off
  };
})();
