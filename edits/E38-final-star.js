// E38: финальный блок вырастает из звезды. Ход ведёт прокрутка: звезда со скруглёнными лучами (форма — та же, что на кнопке, E03)
// обрезает блок, растёт и заливает его целиком, с середины хода плашка раздвигается на всю ширину окна; внутри — ещё звёзды. Наведение на кнопку: звёзды фона по очереди загораются,
// доворачиваются на луч и подрастают вокруг одного неподвижного центра.
(function () {
  window.LMEdit = window.LMEdit || {};
  var root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)');
  var FROM = 0.95, TO = 0.28;          // верх блока в долях высоты окна: начало хода и самый поздний конец (раньше — когда блок виден целиком)
  var FULL = 0.62, POW = 2.6;          // доля хода, на которой звезда залила блок; степень роста
  var WIDE = 0.42, PLATE = 1152;       // с какой доли хода плашка раздвигается и с какой ширины, px
  var TURN = -108;                     // звезда докатывается на полтора луча
  var SMOOTH = 80;                     // мс, как у заголовков (E10)
  var T_IN = 900, T_OUT = 600, STEP = 110;   // наведение, мс: одна звезда загорается, гаснет, пауза до следующей
  var GLOW = 90, HALO = 0.5;                       // размытие и сила света вокруг горящей звезды
  // звёзды внутри: радиус в долях ширины блока, прозрачность фиолетового сверху и снизу, отставание по ходу, доворот;
  // горящая: прозрачность A сверху и B снизу, рост, доворот (луч = 72°)
  var LAYERS = [
    { r: 0.80, a: 0.20, b: 0.06, lag: 0.00, turn: -72, A: 0.22, B: 0.08, grow: 0.04, spin: 72 },
    { r: 0.50, a: 0.26, b: 0.04, lag: 0.08, turn: -108, A: 0.40, B: 0.10, grow: 0.07, spin: -72 },
    { r: 0.28, a: 0.34, b: 0.02, lag: 0.16, turn: -144, A: 0.70, B: 0.10, grow: 0.12, spin: 72 }
  ], LAST = LAYERS.length - 1;
  var VIOLET = '140,84,229';
  var TIP = 0.14, DENT = 0.1, ARC = 18;
  var SHAPE = (function () {
    var v = [], o = []; for (var i = 0; i < 10; i++) { var a = (-90 + 36 * i) * Math.PI / 180, q = i % 2 ? 0.5 : 1; v.push([Math.cos(a) * q, Math.sin(a) * q]); }
    v.forEach(function (p, i) {
      var a = v[(i + 9) % 10], b = v[(i + 1) % 10], ta = Math.atan2(a[1] - p[1], a[0] - p[0]), tb = Math.atan2(b[1] - p[1], b[0] - p[0]);
      var d = tb - ta; d = Math.atan2(Math.sin(d), Math.cos(d));
      var r = i % 2 ? DENT : TIP, half = Math.abs(d) / 2, mid = ta + d / 2, c = [p[0] + Math.cos(mid) * r / Math.sin(half), p[1] + Math.sin(mid) * r / Math.sin(half)];
      var turn = Math.PI - Math.abs(d), from = mid + Math.PI + (d > 0 ? 1 : -1) * turn / 2, step = (d > 0 ? -1 : 1) * turn / (ARC - 1);
      for (var k = 0; k < ARC; k++) o.push([c[0] + Math.cos(from + step * k) * r, c[1] + Math.sin(from + step * k) * r]);
    });
    return o;
  })();
  var INNER = Math.min.apply(null, SHAPE.map(function (p) { return Math.hypot(p[0], p[1]); }));   // круг, который звезда закрывает целиком
  function bez(x1, y1, x2, y2) {
    function f(a, b, s) { return 3 * a * s * (1 - s) * (1 - s) + 3 * b * s * s * (1 - s) + s * s * s; }
    return function (t) { if (t <= 0) return 0; if (t >= 1) return 1; var lo = 0, hi = 1; for (var i = 0; i < 24; i++) { var m = (lo + hi) / 2; if (f(x1, x2, m) < t) lo = m; else hi = m; } return f(y1, y2, (lo + hi) / 2); };
  }
  var ENTER = bez(0.72, 0, 0, 1), EXIT = bez(1, 0, 0.28, 1);
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function points(x, y, r, deg) {
    var c = Math.cos(deg * Math.PI / 180) * r, s = Math.sin(deg * Math.PI / 180) * r;
    return SHAPE.map(function (p) { return [x + p[0] * c - p[1] * s, y + p[0] * s + p[1] * c]; });
  }

  var it = null, active = false, timer = null, raf = 0, last = 0;

  function end() { return Math.min(0.6, Math.max(TO, 1 - it.see / innerHeight)); }   // верх блока в конце хода
  // контур плашки: стороны отодвинуты на side, углы — тот же суперэллипс, что у corner-shape: squircle (или дуга, где его нет)
  var N = window.CSS && CSS.supports('corner-shape', 'squircle') ? 0.5 : 1;
  function plate(side, top, low) {
    var w = it.w, h = it.h, o = [];
    [[w - side - top, top, top, 0], [w - side - low, h - low, low, 1], [side + low, h - low, low, 2], [side + top, top, top, 3]].forEach(function (c) {
      for (var i = 0; i <= 16; i++) {
        var a = i / 16 * Math.PI / 2, s = Math.pow(Math.sin(a), N), t = Math.pow(Math.cos(a), N), q = [[s, -t], [t, s], [-s, t], [-t, -s]][c[3]];
        o.push((c[0] + q[0] * c[2]).toFixed(1) + 'px ' + (c[1] + q[1] * c[2]).toFixed(1) + 'px');
      }
    });
    return 'polygon(' + o.join(',') + ')';
  }
  function target() {
    var vh = innerHeight, max = root.scrollHeight - vh, y = it.wrap.getBoundingClientRect().top + scrollY, a = y - FROM * vh, b = y - end() * vh;
    if (still.matches || a <= 0 || a >= max) return 1;
    if (b > max) b = max;
    return clamp((scrollY - a) / (b - a));
  }
  function size() {
    var w = it.box.offsetWidth, h = it.box.offsetHeight, d = Math.min(devicePixelRatio || 1, 2);
    if (it.w === w && it.h === h && it.d === d && it.under === !!document.querySelector('footer.arV')) return false;
    it.w = w; it.h = h; it.d = d; var k = Math.max(1, Math.min(d, Math.sqrt(5e6 / (w * h)))); it.k = k; it.sky.width = Math.round(w * k); it.sky.height = Math.round(h * k);
    it.r = parseFloat(getComputedStyle(it.box).borderTopLeftRadius) || 0; it.under = !!document.querySelector('footer.arV'); it.see = h - (it.under ? it.r : 0);   // see — сколько плашки не закрыто подвалом
    it.side = Math.max(w < 640 ? 24 : 40, (w - PLATE) / 2); it.unit = Math.max(w - 2 * it.side, it.see * 1.5);
    return true;
  }
  function fill(g, x, y, r, deg, a, b, lit) {
    var p = points(x, y, r, deg), q = g.createLinearGradient(0, y - r, 0, y + r * 0.8);
    q.addColorStop(0, 'rgba(' + VIOLET + ',' + a + ')'); q.addColorStop(1, 'rgba(' + VIOLET + ',' + b + ')');
    g.shadowColor = lit > 0.002 ? 'rgba(' + VIOLET + ',' + lit * HALO + ')' : 'transparent'; g.shadowBlur = lit > 0.002 ? GLOW * it.k : 0;
    g.fillStyle = q; g.beginPath(); p.forEach(function (v, i) { if (i) g.lineTo(v[0], v[1]); else g.moveTo(v[0], v[1]); }); g.closePath(); g.fill();
  }
  function draw(p, v) {
    it.p = p; it.v = v;
    var w = it.w, h = it.h, g = it.g, vh = innerHeight, half = it.see / 2;
    var seen = Math.min(it.see, (1 - FROM + (FROM - end()) * p) * vh);          // сколько блока видно на этом месте хода
    var u = clamp((p - WIDE) / (1 - WIDE)), wide = u * u * (3 - 2 * u), side = it.side * (1 - wide);
    var k = clamp(p / FULL), cx = w / 2, far = Math.hypot(w / 2 - side, h - half) / INNER * 1.02;
    var R = far * Math.pow(k, POW), cy = Math.min(half, Math.max(seen * 0.52, R * 1.03));   // пока влезает, верхний луч не срезан краем блока
    it.wrap.style.clipPath = wide >= 1 ? '' : plate(side, it.r, it.under ? it.r * (1 - wide) : it.r);
    // контур блока — звезда, пока она его не закрыла
    it.box.style.clipPath = k >= 1 ? '' : 'polygon(' + points(cx, cy, Math.max(R, 0.01), TURN * (1 - k)).map(function (q) { return q[0].toFixed(1) + 'px ' + q[1].toFixed(1) + 'px'; }).join(',') + ')';
    g.setTransform(it.k, 0, 0, it.k, 0, 0); g.clearRect(0, 0, w, h);
    LAYERS.forEach(function (l, i) {
      var t = clamp((p - l.lag) / (1 - l.lag)), e = 1 - Math.pow(1 - t, 2), rest = l.r * it.unit;
      var r = Math.min(rest * e, R * (0.72 - i * 0.2));                 // пока блок — звезда, внутренние сидят в ней
      var u = v[i];
      if (r > 1) fill(g, cx, cy, r * (1 + l.grow * u), l.turn * (1 - t) + l.spin * u, l.a + (l.A - l.a) * u, l.b + (l.B - l.b) * u, u);
    });
    if (it.lit !== v[LAST]) { it.lit = v[LAST]; it.caps.forEach(function (c) { c.style.setProperty('--lit', it.lit.toFixed(3)); }); }   // мелкие тексты светлеют вместе со звездой
  }
  function tick(now) {
    if (!it) { raf = 0; return; }
    var dt = Math.min(now - last, 64), busy = false; last = now;
    var g = target(), d = g - it.p, p = Math.abs(d) < 0.0008 ? g : it.p + d * (1 - Math.exp(-dt / SMOOTH)), v = it.v;
    if (p !== g) busy = true;
    if (it.mv) {
      var m = it.mv, on = false;                                       // загораются от внутренней к внешней, гаснут обратно
      v = v.map(function (_, i) { var t = clamp((now - m.t0 - (m.b ? LAST - i : i) * STEP) / m.d); if (t < 1) on = true; return m.a[i] + (m.b - m.a[i]) * m.e(t); });
      if (on) busy = true; else it.mv = null;
    }
    if (size() || p !== it.p || v !== it.v) draw(p, v);
    raf = busy ? requestAnimationFrame(tick) : 0;
  }
  function wake() { if (it && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function hover(b) { if (!it || still.matches) return; it.mv = { a: it.v, b: b, t0: performance.now(), d: b ? T_IN : T_OUT, e: b ? ENTER : EXIT }; wake(); }
  function over(e) { if (e.pointerType !== 'touch') hover(1); }
  function out(e) { if (e.pointerType !== 'touch') hover(0); }

  function scan() {
    if (it && it.box.isConnected && it.box.contains(it.sky)) return;
    var box = document.querySelector('main .ar-cta'), btn = box && box.querySelector('.btn'); if (!btn) { it = null; return; }
    var sky = document.createElement('canvas'); sky.className = 'arS__sky'; sky.setAttribute('aria-hidden', 'true');
    box.insertBefore(sky, box.firstChild); box.classList.add('arS');
    it = { box: box, wrap: box.parentNode, btn: btn, sky: sky, g: sky.getContext('2d'), p: 0, v: LAYERS.map(function () { return 0; }), mv: null, lit: 0, caps: Array.from(box.querySelectorAll('.ar-stack-eyebrow, p.text-pretty')) };
    btn.addEventListener('pointerenter', over); btn.addEventListener('pointerleave', out);
    size(); draw(target(), it.v);
  }
  function on() {
    if (active || root.dataset.lmPage !== 'home') return;
    active = true; scan(); timer = setInterval(scan, 1500);
    addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake);
  }
  function off() {
    active = false; clearInterval(timer); cancelAnimationFrame(raf); raf = 0;
    removeEventListener('scroll', wake); removeEventListener('resize', wake);
    if (!it) return;
    it.btn.removeEventListener('pointerenter', over); it.btn.removeEventListener('pointerleave', out);
    it.caps.forEach(function (c) { c.style.removeProperty('--lit'); });
    it.sky.remove(); it.box.classList.remove('arS'); it.box.style.clipPath = it.wrap.style.clipPath = ''; it = null;
  }
  window.LMEdit.E38 = {
    on: function () {
      if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); });
      else setTimeout(on, 300);
    },
    off: off
  };
})();
