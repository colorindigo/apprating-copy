// E03: кнопки при наведении — звезда из-под курсора раскрывается на всю кнопку, кнопка чуть подрастает.
// Выключение возвращает разметку.
(function () {
  window.LMEdit = window.LMEdit || {};
  // звезда видна с первого кадра: стартует не из нуля; медленное начало хода пропущено и на входе, и на уходе
  var T_IN = 500, T_OUT = 450, SKIP_IN = 50, SKIP_OUT = 130, START = 0.24;
  var IN = 'cubic-bezier(0.72, 0, 0, 1)', OUT = 'cubic-bezier(1, 0, 0.28, 1)';
  var built = [], active = false, timer = null, mo = null, menu = null;
  var root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)');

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
    var s = getComputedStyle(b), f = s.backgroundColor; b.classList.remove('arB--read');
    if (!it.on) it.fill = f;
    var g = under(b), p = getComputedStyle(root), navy = p.getPropertyValue('--color-navy-500').trim() || '#0D093A', violet = p.getPropertyValue('--color-violet-500').trim() || '#8C54E5';
    var hf = [navy, violet, '#fff'].filter(function (c) { return ratio(c, g) > 1.6 && ratio(c, it.fill) > 1.6; })[0] || navy;
    var set = { '--arF': it.fill, '--arHF': hf, '--arHL': hf === '#fff' ? navy : '#fff' };
    Object.keys(set).forEach(function (k) { b.style.setProperty(k, set[k]); });
  }

  // звезда радиуса 1 со скруглёнными углами: лучи и впадины — как у звезды раздела «How we get it done» (lucide star с обводкой 2,
  // round join): 0.14 и 0.1 радиуса; внутренний радиус — половина внешнего. Каждый угол — дуга из ARC точек
  var TIP = 0.14, DENT = 0.1, ARC = 7;
  var SHAPE = (function () {
    var v = [], o = []; for (var i = 0; i < 10; i++) { var a = (-90 + 36 * i) * Math.PI / 180, q = i % 2 ? 0.5 : 1; v.push([Math.cos(a) * q, Math.sin(a) * q]); }
    v.forEach(function (p, i) {
      var a = v[(i + 9) % 10], b = v[(i + 1) % 10], ta = Math.atan2(a[1] - p[1], a[0] - p[0]), tb = Math.atan2(b[1] - p[1], b[0] - p[0]);
      var d = tb - ta; d = Math.atan2(Math.sin(d), Math.cos(d));   // угол между сторонами, со знаком
      var r = i % 2 ? DENT : TIP, half = Math.abs(d) / 2, mid = ta + d / 2, c = [p[0] + Math.cos(mid) * r / Math.sin(half), p[1] + Math.sin(mid) * r / Math.sin(half)];
      var turn = Math.PI - Math.abs(d), from = mid + Math.PI + (d > 0 ? 1 : -1) * turn / 2, step = (d > 0 ? -1 : 1) * turn / (ARC - 1);
      for (var k = 0; k < ARC; k++) o.push([c[0] + Math.cos(from + step * k) * r, c[1] + Math.sin(from + step * k) * r]);
    });
    return o;
  })();
  function star(x, y, r) { return 'polygon(' + SHAPE.map(function (p) { return (x + p[0] * r).toFixed(2) + 'px ' + (y + p[1] * r).toFixed(2) + 'px'; }).join(', ') + ')'; }
  function at(it, e) {   // точка курсора в координатах кнопки без её роста; с клавиатуры — середина
    var q = it.b.getBoundingClientRect(), w = it.b.offsetWidth, h = it.b.offsetHeight, k = e && e.clientX != null && e.type !== 'focus' && e.type !== 'blur';
    var x = k ? (e.clientX - q.left) * w / q.width : w / 2, y = k ? (e.clientY - q.top) * h / q.height : h / 2, m = h / 2;
    x = Math.max(m, Math.min(w - m, x)); y = m + Math.max(-1, Math.min(1, (y - m) / m)) * h * 0.12;
    return { x: x, y: y, h: h, r: 2.02 * Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) };   // r — звезда закрывает всю кнопку
  }
  function play(it, from, to, ms, ease, skip) {
    if (it.an) it.an.cancel();
    it.an = it.hot.animate([{ clipPath: from, easing: ease }, { clipPath: to }], { duration: still.matches ? 1 : ms, delay: still.matches ? 0 : -(skip || 0), fill: 'forwards' });
  }
  // --arD — сдвиг надписи на место с новой стрелкой, --arP — путь стрелки за край кнопки
  function reach(it) {
    if (!it.ar) return; var gap = it.ar.offsetLeft - it.g.offsetLeft - it.g.offsetWidth, w = it.ar.offsetWidth;
    it.b.style.setProperty('--arG', gap + 'px'); it.b.style.setProperty('--arD', w + gap + 'px'); it.b.style.setProperty('--arP', it.b.offsetWidth - it.ar.offsetLeft + 4 + 'px');
  }
  function enter(it, e) {
    if (it.on) return; it.on = true; paint(it); reach(it); it.b.classList.add('is-h');
    var p = at(it, e), back = it.an && it.an.playState === 'running';   // курсор вернулся, пока звезда уходит, — продолжить с того же места
    play(it, back ? getComputedStyle(it.hot).clipPath : star(p.x, p.y, p.h * START), star(p.x, p.y, p.r), T_IN, IN, back ? 0 : SKIP_IN);
  }
  function leave(it, e) {
    if (!it.on) return; it.on = false; it.b.classList.remove('is-h');
    var p = at(it, e), whole = !it.an || it.an.playState !== 'running';
    play(it, whole ? star(p.x, p.y, p.r) : getComputedStyle(it.hot).clipPath, star(p.x, p.y, 0.1), T_OUT, OUT, whole ? SKIP_OUT : 0);
    it.an.onfinish = function () { if (!it.on && it.an) { it.an.cancel(); it.an = null; } };
  }

  function el(cls) { var s = document.createElement('span'); s.className = cls; s.setAttribute('aria-hidden', 'true'); return s; }
  // кнопку можно трогать, только когда React её оживил: раньше он сотрёт чужую разметку
  function live(b) { return Object.keys(b).some(function (k) { return k.indexOf('__reactFiber') === 0; }); }
  function build(b) {
    if (b.dataset.arOrig != null || !live(b) || !eligible(b)) return;
    var t = labelNode(b); if (!t) return;
    var it = { b: b }, text = t.nodeValue.trim(), svg = b.querySelector(':scope > svg');
    b.dataset.arOrig = b.innerHTML;
    var g = document.createElement('span'); g.className = 'arB__g'; g.textContent = text; b.replaceChild(g, t);
    if (svg) {   // вторая стрелка ждёт слева от надписи и едет вместе с ней
      var ar = el('arB__ar'), al; b.replaceChild(ar, svg); ar.appendChild(svg); al = ar.cloneNode(true); al.className = 'arB__al'; g.appendChild(al);
      it.g = g; it.ar = ar;
    }
    it.hot = el('arB__hot'); it.hot.appendChild(g.cloneNode(true)); if (svg) it.hot.appendChild(ar.cloneNode(true)); b.appendChild(it.hot);
    b.insertBefore(el('arB__fill'), b.firstChild);
    b.classList.add('arB', 'arB--still');
    it.en = function (e) { enter(it, e); }; it.lv = function (e) { leave(it, e); };
    it.fo = function (e) { if (b.matches(':focus-visible')) enter(it, e); };
    b.addEventListener('pointerenter', it.en); b.addEventListener('pointerleave', it.lv);
    b.addEventListener('focus', it.fo); b.addEventListener('blur', it.lv);
    paint(it); reach(it); b.offsetWidth; b.classList.remove('arB--still'); built.push(it);
  }
  function scan() {
    if (!active || root.dataset.lmPage !== 'home') return;
    document.querySelectorAll('a.btn, button.btn').forEach(build);
    built = built.filter(function (it) { return it.b.isConnected; });
  }
  function on() {
    if (!document.body) return void document.addEventListener('DOMContentLoaded', on, { once: true });
    if (root.dataset.lmPage !== 'home' || active) return;
    active = true; scan();
    timer = setInterval(scan, 100);    // пока страница оживает — часто, потом реже: React может перерисовать кнопку, разметку возвращаем
    setTimeout(function () { if (active) { clearInterval(timer); timer = setInterval(scan, 1500); } }, 6000);
    // шапка светлеет и темнеет при прокрутке — цвета кнопок шапки читаются заново
    mo = new MutationObserver(function () { built.forEach(function (it) { if (it.b.closest('body > header')) paint(it); }); });
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    menu = new MutationObserver(scan); menu.observe(document.body, { childList: true });   // баннер куки и окна дорисовываются позже
  }
  function off() {
    active = false; clearInterval(timer); if (mo) mo.disconnect(); if (menu) menu.disconnect();
    built.forEach(function (it) {
      var b = it.b; if (it.an) it.an.cancel();
      b.removeEventListener('pointerenter', it.en); b.removeEventListener('pointerleave', it.lv);
      b.removeEventListener('focus', it.fo); b.removeEventListener('blur', it.lv);
      b.innerHTML = b.dataset.arOrig; delete b.dataset.arOrig;
      b.classList.remove('arB', 'is-h');
      ['--arF', '--arHF', '--arHL', '--arG', '--arD', '--arP'].forEach(function (p) { b.style.removeProperty(p); });
    });
    built = [];
  }
  window.LMEdit.E03 = { on: on, off: off };
})();
