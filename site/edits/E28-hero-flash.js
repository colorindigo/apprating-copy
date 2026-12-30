// E28: вспышка на белом фоне первого экрана. Кольцо из пяти линий, разрезанное диагональными полосами, — механика фона
// celestiaagency.framer.website; цвет, середина, приглушение под текстом и сглаживание свои. WebGL без библиотек.
(function () {
  window.LMEdit = window.LMEdit || {};
  // пример прибавляет время на каждый кадр: на 144 Гц цикл 2.78 с, на 60 Гц — 6.7. Здесь время по часам, взят ход с экрана владельца
  var PERIOD = 2.78, FAR = 5;                   // цикл, с; радиус кольца к концу цикла, в половинах меньшей стороны окна
  var FIRST = 1.1;                              // первая вспышка — когда телефоны уже встали, с
  var QUIET = 0.42;                             // доля силы под текстом: тон не темнее violet-200
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var VERT = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }';
  var FRAG = [
    'precision highp float;',
    'uniform vec2 mid, size; uniform float unit, t, px, quiet, edge, soft; uniform vec4 text; uniform vec3 d0, d1, d2;',
    // пять линий слоя: радиус со сдвигом 0.01 цикла, яркость растёт как квадрат номера
    'float ring(float o, float L, float s) { float c = 0.; for (int i = 1; i < 5; i++) { float k = float(i), f = t - o + .01 * k;',
    '  if (f > 0.) c += .002 * k * k / max(abs(f * 5. - L + s), 1e-4) * smoothstep(0., .03, f); } return c; }',
    'vec3 rings(float L, float s) { return vec3(ring(0., L, s), ring(.01, L, s), ring(.02, L, s)); }',
    'void main() {',
    '  vec2 q = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y), uv = (gl_FragCoord.xy - mid) / unit;',
    '  float L = length(uv), s = mod(uv.x + uv.y, .2);',
    '  vec3 c = rings(L, s); if (s > .2 - px) c = mix(c, rings(L, s - .2), smoothstep(.2 - px, .2, s));',      // сглаженный край полосы
    '  c = 1. - exp(-1.5 * c * c / (c + .06));',                                      // мягкий спад ореола и сердцевины, без плоских пятен
    '  vec2 e = max(max(text.xy - q, q - text.zw), 0.);',
    '  float a = mix(quiet, 1., smoothstep(0., 1., length(e) / (unit * .45)));',
    '  a *= smoothstep(0., soft, edge - q.y);',                                       // к нижней границе вспышка сходит в белый
    '  c *= a; gl_FragColor = vec4(1. - d0 * c.x - d1 * c.y - d2 * c.z, 1.);',
    '}'].join('\n');
  // что каждый слой отнимает от белого; вместе — ровно до violet-500 (140, 84, 229)
  var TONE = [[28, 66, 6], [37, 57, 8], [50, 48, 12]];

  var live = null;
  function mount() {
    var sky = document.querySelector('.ar-stage > .ar-stage-sky'), stage = sky && sky.parentElement; if (!sky || live) return;
    var cv = document.createElement('canvas'); cv.className = 'ar-flash'; cv.setAttribute('aria-hidden', 'true');
    var gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' }); if (!gl) return;
    function sh(type, src) { var x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); return x; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error('E28', gl.getProgramInfoLog(pr)); return; }
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['mid', 'size', 'unit', 't', 'px', 'quiet', 'edge', 'soft', 'text', 'd0', 'd1', 'd2'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
    TONE.forEach(function (c, i) { gl.uniform3f(U['d' + i], c[0] / 255, c[1] / 255, c[2] / 255); }); gl.uniform1f(U.quiet, QUIET);
    gl.clearColor(1, 1, 1, 1); sky.appendChild(cv);

    var raf = 0, nap = 0, last = 0, t = -FIRST / PERIOD, seen = true, end = 1, clean = false, v = { hold: false, draws: 0 };
    function box(el, s) { var r = el.getBoundingClientRect(); return [r.left - s.left, r.top - s.top, r.right - s.left, r.bottom - s.top]; }
    function size() {
      var s = stage.getBoundingClientRect(), scene = stage.querySelector('.ar-scene'); if (!s.width || !s.height) return;
      var d = Math.min(devicePixelRatio || 1, 2), W = Math.round(s.width * d), H = Math.round(s.height * d);
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; gl.viewport(0, 0, W, H); }
      var c = scene ? box(scene, s) : [0, 0, s.width, s.height], x = (c[0] + c[2]) / 2, y = (c[1] + c[3]) / 2;
      var unit = Math.min(s.width, s.height, innerHeight) / 2, T = [1e6, 1e6, -1e6, -1e6];
      stage.querySelectorAll('.ar-display, .ar-stage-copy').forEach(function (el) {
        var r = document.createRange(); r.selectNodeContents(el); var b = box(r, s);   // по самому тексту, а не по ширине колонки
        T = [Math.min(T[0], b[0]), Math.min(T[1], b[1]), Math.max(T[2], b[2]), Math.max(T[3], b[3])];
      });
      gl.uniform2f(U.mid, x * d, (s.height - y) * d); gl.uniform2f(U.size, W, H); gl.uniform1f(U.unit, unit * d); gl.uniform1f(U.px, 2 / (unit * d));
      gl.uniform4f(U.text, T[0] * d, T[1] * d, T[2] * d, T[3] * d);
      // «По центру»: ниже верха заголовка фон белый — там же, где белый градиент закрывает телефоны (CSS). «Текст слева»: до низа экрана
      var center = document.documentElement.dataset.arHero !== 'split';
      gl.uniform1f(U.edge, (center ? T[1] + 50 : s.height) * d); gl.uniform1f(U.soft, (center ? 160 : 0.42 * unit) * d);
      // доля цикла, к которой кольцо с ореолом ушло за дальний угол
      end = Math.min(1, (Math.hypot(Math.max(x, s.width - x), Math.max(y, s.height - y)) / unit + 1.4) / FAR);
      clean = false; wake();
    }
    function draw() {
      if (t <= 0 || t >= end) { if (!clean) { gl.clear(gl.COLOR_BUFFER_BIT); clean = true; v.draws++; } return; }
      gl.uniform1f(U.t, t); gl.drawArrays(gl.TRIANGLES, 0, 3); clean = false; v.draws++;
    }
    function tick(now) {
      raf = 0; if (!seen || document.hidden) return;
      if (still.matches) { t = -1; draw(); return; }
      if (!v.hold) t += Math.min(0.05, (now - last) / 1000) / PERIOD; last = now;
      if (t >= 1) t -= 1;
      draw();
      if (v.hold) return;
      if (t >= end) nap = setTimeout(function () { nap = 0; t = 0; wake(); }, (1 - t) * PERIOD * 1000);   // тихая часть цикла — без кадров
      else raf = requestAnimationFrame(tick);
    }
    function wake() { if (raf || nap || !seen || document.hidden) return; last = performance.now(); raf = requestAnimationFrame(tick); }
    var io = new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; wake(); }); io.observe(cv);
    var ro = new ResizeObserver(size); ro.observe(stage); var sc = stage.querySelector('.ar-scene'); if (sc) ro.observe(sc);
    document.addEventListener('visibilitychange', wake); still.addEventListener('change', wake); size();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (live === v) size(); });
    Object.defineProperty(v, 't', { get: function () { return t; }, set: function (n) { t = n; clearTimeout(nap); nap = 0; wake(); } });
    v.destroy = function () {
      cancelAnimationFrame(raf); clearTimeout(nap); raf = 1; io.disconnect(); ro.disconnect();
      document.removeEventListener('visibilitychange', wake); still.removeEventListener('change', wake); cv.remove();
      var x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
    };
    live = window.__arFlash = v;
  }
  window.LMEdit.E28 = {
    on: function () { if (document.documentElement.dataset.lmPage === 'home') mount(); },
    off: function () { if (live) { live.destroy(); live = window.__arFlash = null; } }
  };
})();
