// E19: волны из логотипа на фоне первого экрана. Пять холмов знака — пять фаз одной волны: рождается внизу плоской, растёт до
// острого пика и уходит за верх экрана. По гребням время от времени пролетают светлые полоски. Рисует шейдер WebGL2 в .ar-stage-sky. Выключение убирает холст.
(function () {
  window.LMEdit = window.LMEdit || {};
  // верхние контуры холмов из logo.svg, от плоского нижнего до внешнего: высота над основанием знака от вершины к краю,
  // шаг 0.94 единицы знака (знак — 40 единиц в ширину, 37.5 в высоту)
  var HILLS = [
    [6.25, 6.25, 6.22, 6.18, 6.12, 6.04, 5.96, 5.86, 5.74, 5.61, 5.46, 5.29, 5.12, 4.92, 4.71, 4.47, 4.22, 3.95, 3.64, 2.94, 1.33],
    [12.92, 12.86, 12.72, 12.54, 12.31, 12.05, 11.75, 11.42, 11.05, 10.66, 10.22, 9.75, 9.25, 8.71, 8.12, 7.5, 6.82, 6.11, 5.33, 4.51, 2.91],
    [19.9, 19.82, 19.55, 19.11, 18.59, 18.01, 17.38, 16.72, 16.01, 15.27, 14.49, 13.68, 12.84, 11.95, 11.03, 10.07, 9.07, 8.04, 6.94, 5.79, 4.19],
    [28.25, 28.14, 27.8, 27.14, 26.25, 25.31, 24.32, 23.28, 22.2, 21.09, 19.94, 18.74, 17.52, 16.26, 14.96, 13.62, 12.23, 10.79, 9.29, 7.7, 6],
    [37.5, 37.38, 36.97, 36.17, 35.17, 34.09, 32.95, 31.77, 30.52, 29.24, 27.91, 26.51, 25.05, 23.52, 21.91, 20.2, 18.4, 16.48, 14.43, 12.22, 9.81]
  ];
  var STEP = 0.5, LAST = 8, SPEED = 0.11;            // между волнами полхолма; фаза, на которой волна гаснет; холмов в секунду
  var LOGO = 37.5, ABOVE = 0.39, WIDE = 1.88;        // пик внешнего холма выше экрана на 0.39 его высоты; ширина знака — 1.88 окна
  var GROW = 1.26, CREST = 420, TAIL = 0.12;         // шаг волн за пределами знака; спад тона под гребнем, px и доля
  var RISE = 1.8;                                    // вход: волны вырастают снизу, с
  // полоски по гребням: раз в EVERY — пуск из набора, по очереди. [фаза волны, направление, задержка, сила]
  var FIRST = 2.4, EVERY = 2.6, FLY = 2.2, TRAIL = 0.3;   // первый пуск, шаг пусков, весь пролёт, хвост — путь за это время, с
  var RUNS = [
    [[2.4, 1, 0, 1]],
    [[3.4, 1, 0, 1], [1.9, -1, 0.22, 0.9]],      // навстречу
    [[2.9, -1, 0, 1]],
    [[2.1, 1, 0, 0.9], [2.6, 1, 0.12, 1], [3.6, 1, 0.24, 0.8]]   // в одну сторону, друг за другом
  ];
  function bez(x1, y1, x2, y2) {
    function f(a, b, s) { return 3 * a * s * (1 - s) * (1 - s) + 3 * b * s * s * (1 - s) + s * s * s; }
    return function (t) { if (t <= 0) return 0; if (t >= 1) return 1; var lo = 0, hi = 1; for (var i = 0; i < 24; i++) { var m = (lo + hi) / 2; if (f(x1, x2, m) < t) lo = m; else hi = m; } return f(y1, y2, (lo + hi) / 2); };
  }
  var ENTER = bez(0.72, 0, 0, 1), still = matchMedia('(prefers-reduced-motion: reduce)');
  function hill(h, u) {   // высота холма на расстоянии u от оси; за краем знака — продолжение склона
    var f = Math.abs(u) / 0.94, i = Math.floor(f); if (i >= 20) return h[20] - (f - 20) * (h[19] - h[20]);
    // плавно между точками (Кэтмулл — Ром): на ломаной видны грани, особенно под полоской
    var k = f - i, a = h[i ? i - 1 : 1], b = h[i], c = h[i + 1], e = i < 19 ? h[i + 2] : 2 * h[20] - h[19];
    return b + 0.5 * k * (c - a + k * (2 * a - 5 * b + 4 * c - e + k * (3 * (b - c) + e - a)));
  }
  function height(p, u) {
    if (p < 0) return hill(HILLS[0], u) + p * 6.5;                                              // ещё под нижним краем
    if (p >= 4) { var s = Math.pow(GROW, p - 4); return hill(HILLS[4], u / s) * s; }            // выше знака — тот же пик крупнее
    var i = Math.floor(p), k = p - i; return hill(HILLS[i], u) * (1 - k) + hill(HILLS[i + 1], u) * k;
  }
  function tone(p) { return (0.3 - 0.015 * p) * Math.min(1, LAST - p); }

  // Волны считает шейдер: контуры гребней приходят строками текстуры (по строке на волну), тон и спад — точные. Через canvas 2D
  // к каждому градиенту подмешивались точки, и на пяти слоях они складывались в сетку
  var NX = 256, NY = 16, VS = '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FS = '#version 300 es\nprecision highp float;uniform sampler2D T;uniform vec2 R;uniform float d;uniform vec3 C;uniform vec3 S;uniform int n;uniform vec2 L[' + NY + '];uniform vec3 K[' + NY + '];out vec4 o;'
    + 'float dim(float f){return f<.3?mix(0.,.05,f/.3):f<.45?mix(.05,.66,(f-.3)/.15):f<.56?mix(.66,.76,(f-.45)/.11):f<.75?mix(.76,.8,(f-.56)/.19):mix(.8,1.,(f-.75)/.25);}'
    + 'void main(){vec2 q=vec2(gl_FragCoord.x,R.y*d-gl_FragCoord.y)/d;float f=q.x/R.x*' + (NX - 1) + '.,A=0.,G=0.;int i=int(min(f,' + (NX - 2) + '.));f-=float(i);'
    + 'for(int j=0;j<n;j++){float a=texelFetch(T,ivec2(i,j),0).r,b=texelFetch(T,ivec2(i+1,j),0).r,k=(b-a)*' + (NX - 1) + './R.x,h=(q.y-mix(a,b,f))/sqrt(1.+k*k);'
    + 'float s=clamp(h*d+.5,0.,1.)*L[j].y*mix(1.,' + TAIL.toFixed(2) + ',clamp((q.y-L[j].x)/' + CREST + '.,0.,1.));A=s+A*(1.-s);'
    // полоска: K — голова, конец хвоста, сила; к хвосту тоньше и прозрачнее, вокруг мягкий свет
    + 'float e=K[j].x-K[j].y;if(K[j].z>0.&&abs(e)>1.){float u=(q.x-K[j].y)/e;if(u>0.&&u<1.){float v=(1.-u)*abs(e),w=mix(.35,1.5,u),c=clamp((w-abs(h))*d+.5,0.,1.);'
    + 'G=max(G,K[j].z*pow(u,1.4)*max(c*clamp(v/3.,0.,1.),.42*exp(-abs(h)/9.)*smoothstep(0.,26.,v)));}}}'
    + 'A*=1.-dim(clamp(q.y/R.y,0.,1.));A*=1.-G;o=vec4(C*A+S*G,A+G);}';

  var live = null;
  function mount() {
    var sky = document.querySelector('.ar-stage > .ar-stage-sky'), stage = sky && sky.parentElement; if (!sky || live) return;
    var cv = document.createElement('canvas'), x = cv.getContext('webgl2', { premultipliedAlpha: true, antialias: false, depth: false }); if (!x) return; cv.className = 'ar-waves'; cv.setAttribute('aria-hidden', 'true'); sky.appendChild(cv);
    var W = 0, H = 0, raf = 0, last = 0, t = still.matches ? RISE : 0, seen = true, rgb = [140, 84, 229], glow = [237, 227, 254], v = { hold: false }, odd = false;
    function ink(name, or) { var hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); return /^#[0-9a-f]{6}$/i.test(hex) ? [1, 3, 5].map(function (i) { return parseInt(hex.substr(i, 2), 16); }) : or; }
    rgb = ink('--color-violet-500', rgb); glow = ink('--color-violet-100', glow);   // волны и полоски
    var d = 1, pr = x.createProgram(), U = {}, tops = new Float32Array(NX * NY), lay = new Float32Array(NY * 2), run = new Float32Array(NY * 3);
    [[x.VERTEX_SHADER, VS], [x.FRAGMENT_SHADER, FS]].forEach(function (z) { var sh = x.createShader(z[0]); x.shaderSource(sh, z[1]); x.compileShader(sh); x.attachShader(pr, sh); });
    x.linkProgram(pr); if (!x.getProgramParameter(pr, x.LINK_STATUS)) { console.warn('E19', x.getProgramInfoLog(pr)); cv.remove(); return; }
    x.useProgram(pr); ['R', 'd', 'C', 'S', 'n', 'L', 'K'].forEach(function (k) { U[k] = x.getUniformLocation(pr, k); });
    x.bindBuffer(x.ARRAY_BUFFER, x.createBuffer()); x.bufferData(x.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), x.STATIC_DRAW);
    x.bindAttribLocation(pr, 0, 'p'); var loc = x.getAttribLocation(pr, 'p'); x.enableVertexAttribArray(loc); x.vertexAttribPointer(loc, 2, x.FLOAT, false, 0, 0);
    x.bindTexture(x.TEXTURE_2D, x.createTexture()); [x.TEXTURE_MIN_FILTER, x.TEXTURE_MAG_FILTER].forEach(function (k) { x.texParameteri(x.TEXTURE_2D, k, x.NEAREST); }); x.texStorage2D(x.TEXTURE_2D, 1, x.R32F, NX, NY);
    function size() {
      var w = stage.clientWidth, h = stage.clientHeight; if (!w || !h || (w === W && h === H)) return;
      W = w; H = h; d = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(W * d); cv.height = Math.round(H * d); x.viewport(0, 0, cv.width, cv.height); wake();
    }
    function fly() {   // где полоски сейчас: всё считается от времени t, состояния нет. true — хоть одна в кадре
      var g = Math.floor((t - FIRST) / EVERY), ph = (t * SPEED) % STEP, busy = false; run.fill(0); if (still.matches) return false;
      for (var q = Math.max(0, g - 1); q <= g; q++) RUNS[q % RUNS.length].forEach(function (r) {
        var t0 = FIRST + q * EVERY + r[2], a = (t - t0) / FLY, z = (t - TRAIL - t0) / FLY; if (a <= 0 || z >= 1) return;
        var m = Math.round((t0 * SPEED - r[0]) / STEP), n = Math.round((LAST - STEP + ph - (t * SPEED - m * STEP)) / STEP); if (n < 0 || n >= NY) return;
        function at(k) { var x = -0.06 + 1.16 * ENTER(k); return (r[1] > 0 ? x : 1 - x) * W; }
        run[n * 3] = at(a); run[n * 3 + 1] = at(z); run[n * 3 + 2] = r[3]; busy = true;
      });
      return busy;
    }
    function draw() {
      var sy = H * (1 + ABOVE) / LOGO, sx = Math.max(sy * 0.8, Math.min(sy * 2.1, W * WIDE / 40)), k = ENTER(t / RISE), ph = (t * SPEED) % STEP;
      var n = 0;
      for (var p = LAST - STEP + ph; p > -1 && n < NY; p -= STEP, n++) {
        lay[n * 2] = Math.max(-CREST, H - height(p, 0) * sy * k); lay[n * 2 + 1] = Math.max(0, tone(p));
        for (var i = 0; i < NX; i++) tops[n * NX + i] = H - height(p, (i / (NX - 1) - 0.5) * W / sx) * sy * k;
      }
      x.texSubImage2D(x.TEXTURE_2D, 0, 0, 0, NX, n, x.RED, x.FLOAT, tops);
      x.uniform2f(U.R, W, H); x.uniform1f(U.d, d); x.uniform3f(U.C, rgb[0] / 255, rgb[1] / 255, rgb[2] / 255); x.uniform3f(U.S, glow[0] / 255, glow[1] / 255, glow[2] / 255); x.uniform1i(U.n, n); x.uniform2fv(U.L, lay); x.uniform3fv(U.K, run);
      // книзу волны бледнеют (dim): на них стоят заголовок и текст, а следующий раздел белый
      x.drawArrays(x.TRIANGLES, 0, 3);
    }
    function tick(now) {
      raf = 0; if (!seen || document.hidden) return;
      if (!v.hold) t += Math.min(0.05, (now - last) / 1000); last = now;
      var busy = fly();
      if (t < RISE || busy || still.matches || v.hold || (odd = !odd)) draw();   // после входа — через кадр: волна идёт 25 px в секунду; полоска летит — каждый кадр
      if (!still.matches) raf = requestAnimationFrame(tick);
    }
    function wake() { if (raf) return; last = performance.now(); raf = requestAnimationFrame(tick); }
    var io = new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; if (seen) wake(); }); io.observe(cv);   // ушёл с экрана или скрыт (E22) — не рисуется
    var ro = new ResizeObserver(size); ro.observe(stage);
    document.addEventListener('visibilitychange', wake); still.addEventListener('change', wake); size();
    Object.defineProperty(v, 't', { get: function () { return t; }, set: function (n) { t = n; wake(); } });
    v.destroy = function () { cancelAnimationFrame(raf); raf = 1; io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', wake); still.removeEventListener('change', wake); var z = x.getExtension('WEBGL_lose_context'); if (z) z.loseContext(); cv.remove(); };
    live = window.__arWaves = v;
  }
  var wait = 0;
  function on() {   // холст встаёт, когда React оживил первый экран: раньше он сотрёт чужой узел
    if (document.documentElement.dataset.lmPage !== 'home') return; clearInterval(wait); var n = 0;
    wait = setInterval(function () { var s = document.querySelector('.ar-stage > .ar-stage-sky'); if ((s && Object.keys(s).some(function (k) { return k.indexOf('__reactFiber') === 0; })) || ++n > 160) { clearInterval(wait); mount(); } }, 50);
  }
  function off() { clearInterval(wait); if (live) { live.destroy(); live = window.__arWaves = null; } }
  window.LMEdit.E19 = { on: on, off: off };
})();
