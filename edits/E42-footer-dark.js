// E42: тёмный подвал с фиолетовой полосой. Собирает новый вид из текстов и ссылок прежнего подвала и пунктов меню шапки, прежний прячет.
// Полоса внизу заливается от прокрутки, слева направо и сразу, как показалась: у левого края одна звезда, её вложенные слои один за другим разрастаются и катятся вправо,
// от тёмного к яркому, последний закрывает всё сплошным фиолетовым. За заливкой по одной поднимаются буквы названия. Вторую половину хода подвал стоит на месте.
// Крупная строка нажимает кнопку финального блока.
(function () {
  window.LMEdit = window.LMEdit || {};
  var root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)');
  var ENTER = 0.5, SMOOTH = 80;                        // доля хода на выезд полосы, остальное — пока подвал стоит; мс сглаживания прокрутки
  var MIX = [0.2, 0.36, 0.54, 0.76, 1];                // сколько фиолетового в чёрном: слои звезды от внешнего, он идёт первым, к внутреннему
  var SMALL = 0.085, FULL = 1.86;                      // радиус звезды в начале и на сколько вырастает, доли ширины: впадина между лучами должна пройти правый край
  var RISE = 17;                                       // откуда поднимаются буквы, единицы viewBox слова
  var RAY = (function () {   // большая звезда со скруглёнными лучами, радиус 1: та же форма, что в карточках (E44) и финальном блоке (E38)
    var v = [], o = []; for (var i = 0; i < 10; i++) { var a = (-90 + 36 * i) * Math.PI / 180, q = i % 2 ? 0.5 : 1; v.push([Math.cos(a) * q, Math.sin(a) * q]); }
    v.forEach(function (p, i) {
      var a = v[(i + 9) % 10], b = v[(i + 1) % 10], ta = Math.atan2(a[1] - p[1], a[0] - p[0]), tb = Math.atan2(b[1] - p[1], b[0] - p[0]), d = tb - ta; d = Math.atan2(Math.sin(d), Math.cos(d));
      var r = i % 2 ? 0.1 : 0.14, half = Math.abs(d) / 2, mid = ta + d / 2, c = [p[0] + Math.cos(mid) * r / Math.sin(half), p[1] + Math.sin(mid) * r / Math.sin(half)];
      var turn = Math.PI - Math.abs(d), from = mid + Math.PI + (d > 0 ? 1 : -1) * turn / 2, step = (d > 0 ? -1 : 1) * turn / 17;
      for (var k = 0; k < 18; k++) o.push((c[0] + Math.cos(from + step * k) * r).toFixed(4) + ' ' + (c[1] + Math.sin(from + step * k) * r).toFixed(4));
    });
    return 'M' + o.join('L') + 'Z';
  })();
  var CALL = ['Ready to take', 'control', 'of your', 'app rating?'];   // фраза владельца 25.12: «готовы взять контроль над рейтингом своего приложения»; куски не рвутся, последний держит стрелку
  var CHOICES = 'Your Privacy Choices';   // вместо «Cookie settings · Do not sell or share my personal information»; адрес ссылки прежний
  var WORD = 'M58.535 27.4414L57.3825 24.3447H51.4496L50.2871 27.4414H47.1203L52.8527 13.0703H56.1298L61.8622 27.4414H58.535ZM52.4217 21.7992H56.4204L54.4261 16.4576L52.4217 21.7992ZM63.8365 27.4414V13.0703H70.2804C71.8237 13.0703 73.0631 13.5313 73.9985 14.4533C74.9405 15.3686 75.4115 16.5846 75.4115 18.1012C75.4115 19.5911 74.9238 20.787 73.9483 21.689C72.9796 22.5842 71.6901 23.0319 70.08 23.0319H67.0634V27.4414H63.8365ZM69.5889 15.6358H67.0634V20.4663H69.5889C70.3906 20.4663 71.0153 20.2592 71.463 19.845C71.9106 19.4307 72.1344 18.8495 72.1344 18.1012C72.1344 17.3128 71.9106 16.7048 71.463 16.2772C71.022 15.8496 70.3973 15.6358 69.5889 15.6358ZM77.967 27.4414V13.0703H84.411C85.9543 13.0703 87.1937 13.5313 88.1291 14.4533C89.0711 15.3686 89.5421 16.5846 89.5421 18.1012C89.5421 19.5911 89.0544 20.787 88.0789 21.689C87.1102 22.5842 85.8207 23.0319 84.2106 23.0319H81.194V27.4414H77.967ZM83.7195 15.6358H81.194V20.4663H83.7195C84.5212 20.4663 85.1459 20.2592 85.5936 19.845C86.0412 19.4307 86.265 18.8495 86.265 18.1012C86.265 17.3128 86.0412 16.7048 85.5936 16.2772C85.1526 15.8496 84.5279 15.6358 83.7195 15.6358ZM92.0976 27.4414V13.0703H98.8523C100.362 13.0703 101.541 13.4745 102.39 14.2829C103.245 15.0847 103.673 16.2004 103.673 17.6302C103.673 18.7526 103.362 19.6779 102.741 20.4062C102.126 21.1277 101.267 21.5921 100.165 21.7992L104.274 27.4414H100.556L96.8179 22.17H95.3246V27.4414H92.0976ZM98.281 15.6358H95.3246V19.6044H98.281C98.9826 19.6044 99.5271 19.4341 99.9146 19.0933C100.302 18.7526 100.496 18.2649 100.496 17.6302C100.496 16.9821 100.305 16.4877 99.9246 16.147C99.5438 15.8062 98.9959 15.6358 98.281 15.6358ZM116.42 27.4414L115.268 24.3447H109.335L108.172 27.4414H105.006L110.738 13.0703H114.015L119.748 27.4414H116.42ZM110.307 21.7992H114.306L112.311 16.4576L110.307 21.7992ZM123.085 27.4414V15.706H118.585V13.0703H130.882V15.706H126.302V27.4414H123.085ZM133.247 27.4414V13.0703H136.474V27.4414H133.247ZM140.162 27.4414V13.0703H143.389L150.053 23.1521V13.0703H152.949V27.4414H149.752L143.038 17.3195V27.4414H140.162ZM157.65 25.6275C156.387 24.2779 155.755 22.4873 155.755 20.2558C155.755 18.0244 156.42 16.2371 157.75 14.8942C159.079 13.5447 160.85 12.8699 163.061 12.8699C164.798 12.8699 166.218 13.2607 167.321 14.0424C168.423 14.8174 169.175 15.9599 169.575 17.4698L166.469 18.1413C166.262 17.2861 165.871 16.6313 165.296 16.177C164.728 15.7227 163.99 15.4955 163.081 15.4955C161.792 15.4955 160.8 15.9098 160.105 16.7382C159.41 17.56 159.063 18.7326 159.063 20.2558C159.063 21.7725 159.407 22.945 160.095 23.7735C160.79 24.6019 161.772 25.0162 163.041 25.0162C164.117 25.0162 164.975 24.7823 165.617 24.3146C166.265 23.847 166.672 23.1722 166.839 22.2903H163.001V19.8249H169.776V27.4414H167.561L167.351 25.3068C166.308 26.8635 164.765 27.6418 162.721 27.6418C160.609 27.6418 158.919 26.9704 157.65 25.6275Z';   // APPRATING из logo.svg
  var MARK = [[0.2, 'M37.42 24.25C34.73 17.87 31.23 11.84 27.02 6.32C26.36 5.45 24.55 3.06 22.61 1.11C21.13 -0.36 18.85 -0.37 17.38 1.11C15.36 3.17 13.62 5.45 12.96 6.32C8.75 11.84 5.26 17.87 2.56 24.25C2.11 25.31 0.85 28.23 0.12 31.08C-0.38 33.06 0.71 34.91 2.69 35.51C5.42 36.35 8.42 36.66 9.52 36.81C12.95 37.26 16.44 37.50 19.99 37.50C23.55 37.50 27.04 37.26 30.47 36.81C31.57 36.66 34.79 36.31 37.30 35.51C39.27 34.89 40.39 33.06 39.87 31.08C39.14 28.29 37.87 25.32 37.42 24.25V24.25Z'], [0.2, 'M22.78 10.31C21.21 8.89 18.81 8.89 17.23 10.31C12.27 14.79 4.87 24.47 1.11 31.63C0.33 33.11 1.03 34.96 2.63 35.49C2.65 35.50 2.68 35.51 2.71 35.52C5.44 36.35 8.44 36.66 9.54 36.81C12.97 37.26 16.46 37.50 20.01 37.50C23.56 37.50 27.06 37.26 30.49 36.81C31.59 36.66 34.81 36.31 37.32 35.52C37.33 35.51 37.34 35.51 37.35 35.51C38.94 34.99 39.63 33.14 38.86 31.67C35.12 24.50 27.76 14.80 22.78 10.31V10.31Z'], [0.4, 'M22.24 18.10C21.54 17.77 20.78 17.59 20.00 17.59C19.22 17.59 18.45 17.77 17.75 18.10C13.39 20.18 6.69 25.81 1.64 32.33C0.77 33.45 1.30 35.08 2.67 35.51L2.69 35.52C5.42 36.35 8.42 36.66 9.52 36.81C12.95 37.26 16.44 37.50 20.00 37.50C23.55 37.50 27.04 37.26 30.47 36.81C31.57 36.66 34.79 36.31 37.30 35.52L37.33 35.51C38.69 35.07 39.21 33.45 38.35 32.33C33.29 25.81 26.60 20.18 22.24 18.10Z'], [0.5, 'M20.00 24.58C17.43 24.58 9.46 26.27 2.10 33.01C1.26 33.79 1.57 35.17 2.67 35.51L2.69 35.52C5.42 36.35 8.42 36.66 9.52 36.81C12.95 37.26 16.44 37.50 20.00 37.50C23.55 37.50 27.04 37.26 30.47 36.81C31.57 36.67 34.79 36.31 37.30 35.52C38.40 35.17 38.71 33.77 37.86 32.99C30.45 26.26 22.25 24.58 20.00 24.58V24.58Z'], [1, 'M20.02 31.24C13.40 31.24 6.71 32.53 2.62 33.99C1.91 34.25 1.92 35.25 2.62 35.49C2.65 35.50 2.68 35.51 2.71 35.51C5.44 36.35 8.44 36.66 9.54 36.81C12.97 37.26 16.46 37.50 20.01 37.50C23.57 37.50 27.06 37.26 30.49 36.81C31.59 36.66 34.81 36.31 37.32 35.51C37.32 35.51 37.33 35.51 37.33 35.51C38.04 35.28 38.04 34.27 37.34 34.02C33.21 32.55 26.55 31.24 20.02 31.24V31.24Z']];   // знак из icon.svg: непрозрачность слоя и контур
  var NS = 'http://www.w3.org/2000/svg', it = null, active = false, timer = null, raf = 0, last = 0;
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function soft(v) { v = clamp(v); return v * v * (3 - 2 * v); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  // стрелка: одна улетает вверх-вправо, снизу-слева приходит другая. Курсор пришёл — на смену белой сиреневая, ушёл — снова белая; ход всегда вверх
  function swap(go, two) {
    var now = 0, want = 0, busy = false, still = matchMedia('(prefers-reduced-motion: reduce)');
    function step() {
      if (busy || now === want || !two[0].animate) return; busy = true; var out = two[now], come = two[want], t = { duration: 520, easing: 'cubic-bezier(0.72, 0, 0, 1)', fill: 'forwards' };
      out.animate([{ transform: 'none' }, { transform: 'translate(104%, -104%)' }], t);
      come.animate([{ transform: 'translate(-104%, 104%)' }, { transform: 'none' }], { duration: 520, delay: 70, easing: t.easing, fill: 'both' }).onfinish = function () { now = 1 - now; busy = false; step(); };
    }
    go.addEventListener('pointerenter', function (e) { if (e.pointerType === 'touch' || still.matches) return; want = 1; step(); });
    go.addEventListener('pointerleave', function () { want = 0; step(); });
  }
  function draw(box, d) { var s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path'); s.setAttribute('viewBox', box); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', d); s.appendChild(p); return s; }
  function mark() {
    var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 40 37.51'); s.setAttribute('class', 'arV__mark'); s.setAttribute('aria-hidden', 'true');
    MARK.forEach(function (m) { var p = document.createElementNS(NS, 'path'); p.setAttribute('d', m[1]); p.setAttribute('opacity', m[0]); s.appendChild(p); }); return s;
  }
  function list(items) { var u = el('ul'); items.forEach(function (a) { var li = el('li'); li.appendChild(a); u.appendChild(li); }); return u; }
  function links() {   // разделы — из меню шапки (E25): те же названия, порядок и переход
    return Array.from(document.querySelectorAll('.arM a')).map(function (m) {
      var a = el('a', '', m.textContent); a.href = m.hash;
      a.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); m.click(); }); return a;
    });
  }
  function build(foot, old) {
    var box = el('div', 'arV__box'), top = el('div', 'arV__in'), right = el('div', 'arV__right'), cols = el('div', 'arV__cols'), nav = links(), btn = document.querySelector('main .ar-cta .btn');
    var text = old.querySelector('p'), copy = old.querySelector('span');
    var side = el('div', 'arV__side'); if (copy) side.appendChild(el('p', 'arV__copy', copy.textContent));
    side.appendChild(el('p', 'arV__about', text ? text.textContent.replace(/\u00a0/g, ' ') : '')); top.appendChild(side);
    if (btn) {
      var go = el('button', 'arV__go'), ar = el('i'); go.type = 'button'; for (var n = 0; n < 2; n++) ar.appendChild(draw('0 0 24 24', 'M3 21 L22 2 M6 2 H22 V18')); swap(go, ar.children);
      CALL.forEach(function (t, i) { if (i) go.appendChild(document.createTextNode(' ')); go.appendChild(el('span', '', t)); }); go.lastChild.appendChild(ar);
      go.addEventListener('click', function () { var b = document.querySelector('main .ar-cta .btn'); if (b) b.click(); }); right.appendChild(go);
    }
    if (nav.length) { var half = Math.ceil(nav.length / 2), map = el('nav', 'arV__map'), map2 = el('nav', 'arV__map'); map.setAttribute('aria-label', 'Sections'); map2.setAttribute('aria-label', 'More sections'); map.appendChild(list(nav.slice(0, half))); map2.appendChild(list(nav.slice(half))); cols.appendChild(map); cols.appendChild(map2); }
    var legal = el('div', 'arV__legal'); legal.appendChild(list(Array.from(old.querySelectorAll('ul a')).map(function (a) { var n = el('a', '', /do not sell/i.test(a.textContent) ? CHOICES : a.textContent); n.href = a.getAttribute('href'); return n; }))); cols.appendChild(legal);
    right.appendChild(cols); top.appendChild(right); top.appendChild(mark());
    var band = el('div', 'arV__band'), sky = el('canvas'), word = document.createElementNS(NS, 'svg'), parts = WORD.split('Z').filter(Boolean), n0 = 0; word.setAttribute('viewBox', '46.57 12.32 123.76 15.67');
    [2, 2, 2, 2, 2, 1, 1, 1, 1].forEach(function (k) { var p = document.createElementNS(NS, 'path'); p.setAttribute('d', parts.slice(n0, n0 + k).join('Z') + 'Z'); word.appendChild(p); n0 += k; });   // A P P R A — буква и просвет, T I N G — один контур
    band.setAttribute('aria-hidden', 'true'); band.appendChild(sky); band.appendChild(word); box.appendChild(top); box.appendChild(band); foot.appendChild(box); foot.classList.add('arV');
    return { foot: foot, box: box, band: band, sky: sky, x: sky.getContext('2d'), shape: new Path2D(RAY), letters: Array.from(word.children), nav: nav.length, p: -1, drawn: null };
  }
  function ink(name, or) { var h = getComputedStyle(it.foot).getPropertyValue(name).trim(); return /^#[0-9a-f]{6}$/i.test(h) ? [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }) : or; }
  function fit() {   // высота подвала — чтобы он вставал низом по низу окна; холст — по полосе
    if (!it) return; var d = Math.min(2, devicePixelRatio || 1), w = Math.round(it.band.clientWidth * d), h = Math.round(it.band.clientHeight * d);
    it.foot.style.setProperty('--h', it.box.offsetHeight + 'px'); if (it.sky.width !== w || it.sky.height !== h) { it.sky.width = w; it.sky.height = h; it.drawn = null; }
    var a = ink('--ar-black', [16, 13, 24]), b = ink('--color-violet-500', [140, 84, 229]); it.tones = MIX.map(function (m) { return 'rgb(' + a.map(function (v, k) { return Math.round(v + (b[k] - v) * m); }) + ')'; }); wake();
  }
  function where() {   // 0 — полоса показалась снизу, ENTER — видна целиком, 1 — страница кончилась
    var h = it.band.offsetHeight, pin = it.foot.offsetHeight - it.box.offsetHeight, s = h + pin - (root.scrollHeight - innerHeight - scrollY);
    return clamp(pin < 60 ? s / h : s < h ? s / h * ENTER : ENTER + (s - h) / (pin - 12) * (1 - ENTER));
  }
  function paint(p) {
    if (p === it.drawn) return; it.drawn = p; var x = it.x, w = it.sky.width, h = it.sky.height; x.clearRect(0, 0, w, h);
    for (var j = 0; j < 5 && p > 0; j++) {
      var u = clamp((p + 0.14 - j * 0.075) / 0.84); if (!u) continue;
      var r = w * (SMALL * (1 - j * 0.17) * Math.min(1, u * 9) + FULL * Math.pow(u, 2.25));
      x.fillStyle = it.tones[j]; x.save(); x.translate(w * (0.09 + 0.02 * u), h * 0.52); x.rotate(((u - 1) * 150 - j * 6) * Math.PI / 180); x.scale(r, r); x.fill(it.shape); x.restore();
    }
    it.letters.forEach(function (l, n) { l.setAttribute('transform', 'translate(0 ' + ((1 - soft((p - 0.34 - n * 0.045) / 0.24)) * RISE).toFixed(3) + ')'); });
  }
  function tick(now) {
    raf = 0; if (!it) return; var to = still.matches ? 1 : where(), dt = Math.min(50, now - last || 16); last = now;
    if (it.p < 0 || Math.abs(to - it.p) < 0.0008) it.p = to; else it.p += (to - it.p) * (1 - Math.exp(-dt / SMOOTH));
    paint(it.p); if (it.p !== to) raf = requestAnimationFrame(tick); else last = 0;
  }
  function wake() { if (it && !raf && it.foot.getBoundingClientRect().top < innerHeight + 200) raf = requestAnimationFrame(tick); }
  function drop() { if (!it) return; if (it.size) it.size.disconnect(); it.box.remove(); it.foot.style.removeProperty('--h'); it.foot.classList.remove('arV'); it = null; }
  function scan() {
    if (it && it.box.isConnected && it.foot.isConnected && (it.nav || !document.querySelector('.arM a'))) return;
    drop(); var foot = document.querySelector('body footer.bg-bg'), old = foot && foot.querySelector(':scope > .mx-auto'); if (!old) return;
    it = build(foot, old); fit(); if (window.ResizeObserver) { it.size = new ResizeObserver(fit); it.size.observe(it.box); }
  }
  function on() {
    if (active || root.dataset.lmPage !== 'home') return;
    active = true; scan(); timer = setInterval(scan, 1500);
    addEventListener('scroll', wake, { passive: true }); addEventListener('resize', fit); still.addEventListener('change', wake);
  }
  function off() { active = false; clearInterval(timer); cancelAnimationFrame(raf); raf = 0; removeEventListener('scroll', wake); removeEventListener('resize', fit); still.removeEventListener('change', wake); drop(); }
  window.LMEdit.E42 = {
    on: function () { if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); }); else setTimeout(on, 300); },
    off: off
  };
})();
