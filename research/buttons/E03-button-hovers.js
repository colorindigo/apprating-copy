// E03: кнопки при наведении. Пять механик на выбор; на сайте стоит одна — MODE, пока владелец не выбрал другую на /edits/_buttons.html.
// Выключение возвращает разметку.
(function () {
  window.LMEdit = window.LMEdit || {};
  var MODE = 'star', MODES = ['star', 'rate', 'jump', 'lean', 'key'], KEY = 'ar-btn';
  try { if (MODES.indexOf(localStorage.getItem(KEY)) >= 0) MODE = localStorage.getItem(KEY); } catch (e) {}
  var IN = 'cubic-bezier(0.72, 0, 0, 1)', OUT = 'cubic-bezier(1, 0, 0.28, 1)';
  var built = [], active = false, timer = null, mo = null, menu = null, raf = 0, last = 0;
  var root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)');
  var STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>';
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

  // любой цвет CSS → [r, g, b, a] через холст
  var cx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  function rgba(c) {
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1);
    var d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255];
  }
  function lum(c) { var v = rgba(c); return (0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]) / 255; }
  function dark(b) {
    if (b.closest('.tone-dark, .ground-ink')) return true;
    for (var n = b.parentElement; n; n = n.parentElement) {
      var c = getComputedStyle(n).backgroundColor;
      if (rgba(c)[3] > 0.5) return lum(c) < 0.45;
    }
    return false;
  }
  function eligible(b) {
    if (b.closest('#lmEd')) return false;
    if (/hover:underline/.test(b.className)) return false;   // текстовые ссылки
    if (!b.offsetParent && !b.closest('body > header')) return false;
    return true;
  }
  function labelNode(b) {
    for (var i = 0; i < b.childNodes.length; i++) {
      var n = b.childNodes[i]; if (n.nodeType === 3 && n.nodeValue.trim()) return n;
    }
    return null;
  }
  function under(b) {   // фон под кнопкой
    for (var n = b.parentElement; n; n = n.parentElement) { var c = getComputedStyle(n).backgroundColor; if (rgba(c)[3] > 0.5) return c; }
    return '#fff';
  }
  function rl(c) { var v = rgba(c).slice(0, 3).map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }
  function ratio(a, b) { var x = rl(a), y = rl(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  // цвета кнопки в покое читаются с сайта; цвет наведения — первый из палитры, который виден и на фоне, и рядом с самой кнопкой
  function paint(it) {
    var b = it.b; b.classList.add('arB--read');
    var s = getComputedStyle(b), f = s.backgroundColor, l = s.color; b.classList.remove('arB--read');
    if (!it.on) it.fill = f;
    var g = under(b), p = getComputedStyle(root), navy = p.getPropertyValue('--color-navy-500').trim() || '#0D093A', violet = p.getPropertyValue('--color-violet-500').trim() || '#8C54E5';
    var hf = [navy, violet, '#fff'].filter(function (c) { return ratio(c, g) > 1.6 && ratio(c, it.fill) > 1.6; })[0] || navy;
    var set = { '--arF': it.fill, '--arHF': hf, '--arHL': hf === '#fff' ? navy : '#fff', '--arE': 'color-mix(in srgb, ' + it.fill + ' 58%, ' + navy + ')', '--arS': rl(l) > 0.5 ? l : violet };
    Object.keys(set).forEach(function (k) { b.style.setProperty(k, set[k]); });
  }

  // пятиконечная звезда с центром x, y; внутренний радиус — половина внешнего, как у звёзд сайта
  function star(x, y, r, rot) {
    var o = []; for (var i = 0; i < 10; i++) { var a = (-90 + 36 * i + (rot || 0)) * Math.PI / 180, q = i % 2 ? r / 2 : r; o.push((x + Math.cos(a) * q).toFixed(1) + 'px ' + (y + Math.sin(a) * q).toFixed(1) + 'px'); }
    return 'polygon(' + o.join(', ') + ')';
  }
  function at(it, e) {   // точка курсора внутри кнопки; с клавиатуры — середина
    var q = it.b.getBoundingClientRect(), k = e && e.clientX != null && e.type !== 'focus' && e.type !== 'blur';
    var x = k ? e.clientX - q.left : q.width / 2, y = k ? e.clientY - q.top : q.height / 2, m = q.height * 0.5;
    return { w: q.width, h: q.height, x: Math.max(m, Math.min(q.width - m, x)), y: q.height / 2 + Math.max(-1, Math.min(1, (y - q.height / 2) / m)) * q.height * 0.12 };
  }
  function play(it, frames, ms) {
    if (it.an) it.an.cancel();
    it.an = it.hot.animate(frames, { duration: still.matches ? 1 : ms, fill: 'forwards' });
  }
  function enter(it, e) {
    if (it.on) return; it.on = true; paint(it); it.b.classList.add('is-h');
    var p = at(it, e), now = it.an ? getComputedStyle(it.hot).clipPath : '', mid = it.an && it.an.playState === 'running';
    if (it.mode === 'star') {   // звезда выскакивает под курсором и раскрывается на всю кнопку
      var far = Math.hypot(Math.max(p.x, p.w - p.x), Math.max(p.y, p.h - p.y)), full = star(p.x, p.y, far * 2.2, 0);
      play(it, mid ? [{ clipPath: now, easing: IN }, { clipPath: full }]
        : [{ clipPath: star(p.x, p.y, 0.1, -72), easing: IN }, { clipPath: star(p.x, p.y, p.h * 0.52, 0), offset: 0.45, easing: IN }, { clipPath: full }], mid ? 400 : 750);
    }
    if (it.mode === 'lean') {
      it.box = { l: 0, t: 0 }; var q = it.b.getBoundingClientRect(); it.box = { cx: q.left + q.width / 2 - (it.x || 0), cy: q.top + q.height / 2 - (it.y || 0), w: q.width, h: q.height };
      play(it, [{ clipPath: mid ? now : 'circle(0px at ' + p.x + 'px ' + p.h * 1.3 + 'px)', easing: IN }, { clipPath: 'circle(' + Math.hypot(p.w, p.h * 1.4) + 'px at ' + p.x + 'px ' + p.h * 1.3 + 'px)' }], 550);
      move(it, e);
    }
  }
  function leave(it, e) {
    if (!it.on) return; it.on = false; it.b.classList.remove('is-h');
    var p = at(it, e);
    if (it.hot && it.an) {
      var now = getComputedStyle(it.hot).clipPath;
      if (it.mode === 'star') play(it, [{ clipPath: now, easing: OUT }, { clipPath: star(p.x, p.y, p.h * 0.52, 0), offset: 0.58, easing: OUT }, { clipPath: star(p.x, p.y, 0.1, 72) }], 620);
      else play(it, [{ clipPath: now, easing: OUT }, { clipPath: 'circle(0px at ' + p.x + 'px ' + p.h * 1.3 + 'px)' }], 450);
      it.an.onfinish = function () { if (!it.on && it.an) { it.an.cancel(); it.an = null; } };
    }
    it.tx = it.ty = 0; wake();
  }
  // магнит: кнопка тянется за курсором, надпись — чуть дальше; движение ведёт курсор, поэтому без кривой
  function move(it, e) {
    if (it.mode !== 'lean' || !it.on || !it.box || still.matches || !e || e.clientX == null) return;
    it.tx = Math.max(-1, Math.min(1, (e.clientX - it.box.cx) / (it.box.w / 2))) * 9; it.ty = Math.max(-1, Math.min(1, (e.clientY - it.box.cy) / (it.box.h / 2))) * 7; wake();
  }
  function wake() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function tick(now) {
    var q = 1 - Math.exp(-Math.min(64, now - last) / 85), busy = false; last = now;
    built.forEach(function (it) {
      if (it.mode !== 'lean') return;
      it.x = (it.x || 0) + ((it.tx || 0) - (it.x || 0)) * q; it.y = (it.y || 0) + ((it.ty || 0) - (it.y || 0)) * q;
      if (Math.abs((it.tx || 0) - it.x) + Math.abs((it.ty || 0) - it.y) < 0.05) { it.x = it.tx || 0; it.y = it.ty || 0; } else busy = true;
      it.b.style.setProperty('--mx', it.x.toFixed(2) + 'px'); it.b.style.setProperty('--my', it.y.toFixed(2) + 'px');
    });
    raf = busy ? requestAnimationFrame(tick) : 0;
  }

  function el(cls, html) { var s = document.createElement('span'); s.className = cls; s.setAttribute('aria-hidden', 'true'); if (html) s.innerHTML = html; return s; }
  function build(b) {
    if (b.dataset.arOrig != null || !eligible(b)) return;
    var t = labelNode(b); if (!t) return;
    var host = b.closest('[data-ar-btn]'), it = { b: b, mode: host ? host.dataset.arBtn : MODE }, text = t.nodeValue.trim(), svg = b.querySelector(':scope > svg');
    b.dataset.arOrig = b.innerHTML;
    var g = document.createElement('span'); g.className = 'arB__g'; g.textContent = text; b.replaceChild(g, t);
    if (svg) { var ar = el('arB__ar'); b.replaceChild(ar, svg); ar.appendChild(svg); }
    if (it.mode === 'star' || it.mode === 'lean') { it.hot = el('arB__hot'); it.hot.appendChild(g.cloneNode(true)); if (svg) it.hot.appendChild(ar.cloneNode(true)); b.appendChild(it.hot); }
    if (it.mode === 'rate') b.appendChild(el('arB__st', STAR + STAR + STAR + STAR + STAR));
    if (it.mode === 'jump') b.insertBefore(el('arB__disc', svg ? svg.outerHTML : ARROW), b.firstChild);
    b.insertBefore(el('arB__fill'), it.mode === 'jump' ? b.children[1] : b.firstChild);
    if (it.mode === 'key') b.insertBefore(el('arB__edge'), b.firstChild);
    b.classList.add('arB', 'arB--' + it.mode, 'arB--still');
    it.en = function (e) { enter(it, e); }; it.lv = function (e) { leave(it, e); }; it.mv = function (e) { move(it, e); };
    it.fo = function (e) { if (b.matches(':focus-visible')) enter(it, e); };
    b.addEventListener('pointerenter', it.en); b.addEventListener('pointerleave', it.lv); b.addEventListener('pointermove', it.mv);
    b.addEventListener('focus', it.fo); b.addEventListener('blur', it.lv);
    paint(it); b.offsetWidth; b.classList.remove('arB--still'); built.push(it);
  }
  function scan() {
    if (!active || root.dataset.lmPage !== 'home') return;
    document.querySelectorAll('a.btn, button.btn').forEach(build);
    built = built.filter(function (it) { return it.b.isConnected; });
  }
  function on() {
    if (root.dataset.lmPage !== 'home' || active) return;
    active = true; scan();
    timer = setInterval(scan, 1500);   // React может перерисовать кнопку — разметку возвращаем
    // шапка светлеет и темнеет при прокрутке — цвета кнопок шапки читаются заново
    mo = new MutationObserver(function () { built.forEach(function (it) { if (it.b.closest('body > header')) paint(it); }); });
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    menu = new MutationObserver(scan); menu.observe(document.body, { childList: true });   // баннер куки и окна дорисовываются позже
  }
  function off() {
    active = false; clearInterval(timer); if (mo) mo.disconnect(); if (menu) menu.disconnect();
    built.forEach(function (it) {
      var b = it.b; if (it.an) it.an.cancel();
      b.removeEventListener('pointerenter', it.en); b.removeEventListener('pointerleave', it.lv); b.removeEventListener('pointermove', it.mv);
      b.removeEventListener('focus', it.fo); b.removeEventListener('blur', it.lv);
      b.innerHTML = b.dataset.arOrig; delete b.dataset.arOrig;
      b.classList.remove('arB', 'arB--' + it.mode, 'is-h');
      ['--arF', '--arHF', '--arHL', '--arE', '--arS', '--mx', '--my'].forEach(function (p) { b.style.removeProperty(p); });
    });
    built = [];
  }
  // раньше оживления React нельзя: он сотрёт чужую разметку
  window.LMEdit.E03 = { on: function () { if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); }); else setTimeout(on, 300); }, off: off };
})();
