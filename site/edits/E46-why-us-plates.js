/* E46 · Why us: пять плашек в ряд на разной высоте; в каждой белая звезда с номером, в фоне огромная белая иконка. Библиотек не нужно.
   Сдвиг плашки, рост звезды и прорисовка иконки считаются от положения ряда в окне: прокрутка остановилась — остановились и они.
   Наведение: плашка растёт, линия фоновой иконки становится толще; без тени и смены цвета, с постоянной скоростью. */
(function () {
  window.LMEdit = window.LMEdit || {};
  var root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)'), wide = matchMedia('(min-width: 1180px)');
  var DROP = /category/i;                      // пунктов шесть, плашек пять: «Any app category» снят
  var REST = [20, 64, 0, 84, 40];              // px: высота плашки, когда ряд посередине окна
  var RUN = [34, -30, 46, -40, 26];            // px: на сколько плашка отстаёт (+) или опережает (−) на краях окна
  var NARROW = 0.6;                            // до 1179 px ряд листается вбок, размах меньше
  var FROM = 0.92, TO = 0.38, STEP = 0.12;     // доли окна: иконка рисуется, пока верх ряда идёт от FROM до TO; STEP — отставание соседней плашки
  var LINE = 1.6;                              // толщина линии в сетке 24, как в презентации Appbooster (8 px при 120)
  var TWIST = 144;                             // градусы: на столько звезда доворачивается, пока растёт
  var BOLD = 1.5;                              // во столько раз линия иконки толще под курсором
  var GROW = 0.03, HOVER = 260;                // под курсором плашка растёт до 103 %; мс на весь путь, как у карточек Use cases
  var SMOOTH = 90;                             // мс: сглаживание прокрутки
  var it = null, active = false, timer = null, raf = 0, last = 0;
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function out(t) { return 1 - Math.pow(1 - clamp(t), 3); }
  function part(k, i, n) { return out((k - i / n * 0.6) / (1 - (n - 1) / n * 0.6)); }   // i-я линия иконки из n: вторая начинает, пока первая дорисовывается

  // звезда со скруглёнными лучами вокруг (0, 0); рамка — ровно по ней
  var STAR = (function () {
    var v = [], o = [], R = 50, Q = 0.58, TIP = 0.16, DENT = 0.1;
    for (var i = 0; i < 10; i++) { var a = (-90 + 36 * i) * Math.PI / 180, k = i % 2 ? Q : 1; v.push([Math.cos(a) * k, Math.sin(a) * k]); }
    v.forEach(function (p, i) {
      var a = v[(i + 9) % 10], b = v[(i + 1) % 10], ta = Math.atan2(a[1] - p[1], a[0] - p[0]), tb = Math.atan2(b[1] - p[1], b[0] - p[0]), d = tb - ta; d = Math.atan2(Math.sin(d), Math.cos(d));
      var r = i % 2 ? DENT : TIP, half = Math.abs(d) / 2, mid = ta + d / 2, c = [p[0] + Math.cos(mid) * r / Math.sin(half), p[1] + Math.sin(mid) * r / Math.sin(half)];
      var turn = Math.PI - Math.abs(d), from = mid + Math.PI + (d > 0 ? 1 : -1) * turn / 2, step = (d > 0 ? -1 : 1) * turn / 11;
      for (var n = 0; n < 12; n++) o.push([(c[0] + Math.cos(from + step * n) * r) * R, (c[1] + Math.sin(from + step * n) * r) * R]);
    });
    var x = o.map(function (p) { return p[0]; }), y = o.map(function (p) { return p[1]; }), l = Math.min.apply(0, x), t = Math.min.apply(0, y);
    return { d: 'M' + o.map(function (p) { return p[0].toFixed(2) + ' ' + p[1].toFixed(2); }).join('L') + 'Z', box: [l, t, Math.max.apply(0, x) - l, Math.max.apply(0, y) - t].map(function (n) { return n.toFixed(2); }).join(' ') };
  })();
  function make(tag, cls) { var e = document.createElement(tag); e.className = cls; return e; }
  function clean(e) { return e.textContent.replace(/\u00a0/g, ' '); }
  function drawn(src, cls) {   // иконка та же, что стояла в карточке: Lucide, сетка 24
    var icon = src.cloneNode(true); icon.setAttribute('class', cls); icon.setAttribute('aria-hidden', 'true'); icon.style.strokeWidth = LINE;
    ['width', 'height', 'stroke-width'].forEach(function (a) { icon.removeAttribute(a); });
    [].forEach.call(icon.children, function (m) { m.setAttribute('pathLength', '1'); }); return icon;
  }
  function plate(card, i) {
    var li = make('li', 'arW__p'), box = make('div', 'arW__c'), h = make('h3', 'ar-tile-title'), p = make('p', 'ar-tile-body'), src = card.querySelector('.ar-tile-icon svg'), back = drawn(src, 'arW__b'), star = make('span', 'arW__s');
    star.setAttribute('aria-hidden', 'true'); star.innerHTML = '<svg viewBox="' + STAR.box + '"><path d="' + STAR.d + '"/><text x="0" y="9" text-anchor="middle">0' + (i + 1) + '</text></svg>';
    h.textContent = clean(card.querySelector('.ar-tile-title')); p.textContent = clean(card.querySelector('.ar-tile-body'));
    [back, star, h, p].forEach(function (e) { box.appendChild(e); }); li.appendChild(box);
    var o = { el: li, box: box, h: 0, to: 0, back: back, lines: [].slice.call(back.children), star: star.querySelector('path'), num: star.querySelector('text'), y: null, k: null, ty: '', ts: '', c: 0 };
    // ловит ячейка: она не растёт, и на краю плашка не дрожит; касание пальцем не считается
    li.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { o.to = 1; wake(); } });
    li.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { o.to = 0; wake(); } });
    return o;
  }
  function fit(o) {   // рамка фоновой иконки — по самой линии, масштаб у всех один
    var b = o.back.getBBox(); if (b.width) o.back.setAttribute('viewBox', [b.x - LINE / 2, b.y - LINE / 2, 20 + LINE, 20 + LINE].map(function (v) { return v.toFixed(3); }).join(' '));
  }
  function draw(m, e) {   // линия иконки проведена на долю e
    m.style.strokeDasharray = e < 1 ? '1 1.1' : ''; m.style.strokeDashoffset = e < 1 ? (1 - e).toFixed(4) : ''; m.style.opacity = e < 0.04 ? (e / 0.04).toFixed(2) : '';
  }
  function goals() {   // положение ряда считается по самому ряду: он на месте, двигаются только плашки в нём
    var r = it.list.getBoundingClientRect(), vh = innerHeight, far = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / ((vh + r.height) / 2)));
    var max = root.scrollHeight - vh, top = r.top + scrollY, a = top - FROM * vh, b = Math.min(max, top - TO * vh), u = (scrollY - a) / Math.max(1, b - a);
    var z = wide.matches ? 1 : NARROW;
    return it.plates.map(function (o, i) { return still.matches ? { y: REST[i] * z, k: 1 } : { y: (REST[i] + RUN[i] * far) * z, k: clamp((u - i * STEP) / (1 - 4 * STEP)) }; });
  }
  function tick(now) {
    raf = 0; if (!it) return; var dt = Math.min(now - last, 64), soft = 1 - Math.exp(-dt / SMOOTH), busy = false, g = goals(); last = now;
    it.plates.forEach(function (o, i) {
      var first = o.k === null || still.matches, k = first ? g[i].k : o.k + (g[i].k - o.k) * soft, y = first ? g[i].y : o.y + (g[i].y - o.y) * soft;
      if (Math.abs(g[i].k - k) < 0.0008) k = g[i].k; if (Math.abs(g[i].y - y) < 0.05) y = g[i].y; if (k !== g[i].k || y !== g[i].y) busy = true;
      var t = 'translate3d(0,' + y.toFixed(2) + 'px,0)'; if (t !== o.ty) o.el.style.transform = o.ty = t;
      if (k !== o.k) {
        var e = out(k); o.lines.forEach(function (m, j) { draw(m, part(k, j, o.lines.length)); });
        o.star.setAttribute('transform', 'rotate(' + ((e - 1) * TWIST).toFixed(2) + ') scale(' + Math.max(0.001, e).toFixed(4) + ')'); o.num.style.opacity = clamp((e - 0.55) / 0.35).toFixed(3);
      }
      if (o.h !== o.to) { o.h = o.to ? Math.min(1, o.h + dt / HOVER) : Math.max(0, o.h - dt / HOVER); if (o.h !== o.to) busy = true; }
      var c = o.h + 0.5 * (o.h * o.h * (3 - 2 * o.h) - o.h), z = c && !still.matches ? 'scale(' + (1 + GROW * c).toFixed(5) + ')' : '';
      if (z !== o.ts) o.box.style.transform = o.ts = z;
      if (c !== o.c) { o.c = c; o.back.style.strokeWidth = (LINE * (1 + (BOLD - 1) * c)).toFixed(3); }   // от того же числа, что и рост; работает и при «меньше движения»
      o.k = k; o.y = y;
    });
    if (busy && it.seen) raf = requestAnimationFrame(tick);
  }
  function wake() { if (it && it.seen && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function drop() { if (!it) return; cancelAnimationFrame(raf); raf = 0; it.eye.disconnect(); it.list.remove(); it.grid.classList.remove('arW-old'); it = null; }
  function scan() {
    if (it && it.list.isConnected && it.grid.classList.contains('arW-old')) return; drop();
    var eye = document.getElementById('why-us'), sec = eye && eye.closest('section'), grid = sec && sec.querySelector('.ar-swipe'); if (!grid) return;   // разделов с data-slot="who" два, поэтому по якорю
    var cards = [].slice.call(grid.querySelectorAll('.ar-tile')).filter(function (c) { return !DROP.test(c.querySelector('.ar-tile-title').textContent); }).slice(0, 5); if (cards.length < 5) return;
    var list = make('ul', 'arW'), plates = cards.map(plate);
    plates.forEach(function (o) { list.appendChild(o.el); }); grid.classList.add('arW-old'); grid.after(list); plates.forEach(fit);
    it = { grid: grid, list: list, plates: plates, seen: false }; tick(performance.now());
    it.eye = new IntersectionObserver(function (es) { if (!it) return; it.seen = es[es.length - 1].isIntersecting; list.classList.toggle('is-live', it.seen); if (it.seen) wake(); }, { rootMargin: '120px 0px' }); it.eye.observe(list);
  }
  function on() { if (active || root.dataset.lmPage !== 'home') return; active = true; scan(); timer = setInterval(scan, 1500); addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake); still.addEventListener('change', wake); }
  function off() { active = false; clearInterval(timer); removeEventListener('scroll', wake); removeEventListener('resize', wake); still.removeEventListener('change', wake); drop(); }
  window.LMEdit.E46 = { on: on, off: off };
})();
