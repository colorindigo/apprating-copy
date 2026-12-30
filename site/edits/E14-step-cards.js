// E14: карточки шагов проявляются по очереди (ход — в CSS, здесь только метки arFlow и is-in), «01/» → «01», движение иконок под мышью.
// Косая черта — отдельный текстовый узел React после номера; он не удаляется, а
// пустеет, чтобы React и дальше управлял номером. Выключение возвращает черту.
(function () {
  window.LMEdit = window.LMEdit || {};
  var SEL = 'main .ar-flow-num';
  var done = [], timer = null, active = false;
  function fix(el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n;
    while ((n = walker.nextNode())) if (n.nodeValue.trim() === '/') { done.push([n, n.nodeValue]); n.nodeValue = ''; }
  }
  // ряд под нижним краем окна — карточки спрятаны; верх ряда дошёл до 85 % высоты окна — проявляются; снова ушёл вниз — прячутся
  var IN = 0.85;
  function mark() {
    var f = document.querySelector('main .ar-flow'); if (!f) return;
    var y = f.getBoundingClientRect().top;
    if (y >= innerHeight) { f.classList.add('arFlow'); f.classList.remove('is-in'); }
    else if (y <= innerHeight * IN) f.classList.add('is-in');
  }

  // ---------- иконки под мышью. Рисунки те же, что в edits/icons/step-*.svg; ход считается от времени t в секундах ----------
  var REST = 0.8;                                // пауза между повторами, с
  function curve(x1, y1, x2, y2) {               // cubic-bezier: доля времени → доля пути
    function at(a, b, u) { return 3 * a * u * (1 - u) * (1 - u) + 3 * b * u * u * (1 - u) + u * u * u; }
    return function (x) { var lo = 0, hi = 1, u; if (x <= 0) return 0; if (x >= 1) return 1; for (var i = 0; i < 24; i++) { u = (lo + hi) / 2; if (at(x1, x2, u) < x) lo = u; else hi = u; } return at(y1, y2, u); };
  }
  var FWD = curve(0.72, 0, 0, 1), BACK = curve(1, 0, 0.28, 1);
  function fwd(t, a, b) { return FWD((t - a) / (b - a)); }
  function back(t, a, b) { return BACK((t - a) / (b - a)); }
  function set(el, o) { for (var k in o) el.setAttribute(k, typeof o[k] === 'number' ? o[k].toFixed(3) : o[k]); }
  var STAR = 'M23.55 8.50A3.85 3.85 0 0 1 30.45 8.50L34.44 16.58A2.75 2.75 0 0 0 36.51 18.08L45.43 19.38A3.85 3.85 0 0 1 47.57 25.95L41.11 32.24A2.75 2.75 0 0 0 40.32 34.67L41.85 43.56A3.85 3.85 0 0 1 36.26 47.62L28.28 43.42A2.75 2.75 0 0 0 25.72 43.42L17.74 47.62A3.85 3.85 0 0 1 12.15 43.56L13.68 34.67A2.75 2.75 0 0 0 12.89 32.24L6.43 25.95A3.85 3.85 0 0 1 8.57 19.38L17.49 18.08A2.75 2.75 0 0 0 19.56 16.58Z';
  var ICONS = [
    { time: 1.1,    // поиск: приложение гаснет, лупа делает круг и находит его
      svg: '<g><circle cx="23.5" cy="23.5" r="18"/><path d="M37 37 49 49"/><rect x="16.5" y="16.5" width="14" height="14" rx="4.5"/></g>',
      draw: function (e, t) {
        var a = 2 * Math.PI * fwd(t, 0, 1), k = 1 - back(t, 0, 0.24) + fwd(t, 0.42, 1.1), app = e[3];
        set(e[0], { transform: 'translate(' + (4.5 * (Math.cos(a) - 1)).toFixed(3) + ' ' + (4.5 * Math.sin(a)).toFixed(3) + ')' });
        set(app, { x: 23.5 - 7 * k, y: 23.5 - 7 * k, width: 14 * k, height: 14 * k, rx: 4.5 * k }); app.style.opacity = Math.min(1, k * 4).toFixed(3);
      } },
    { time: 1,      // установка: стрелка уходит в лоток, лоток приседает, сверху приходит новая
      svg: '<clipPath id="arFlowIn"><rect x="0" y="0" width="54" height="47.5"/></clipPath><g clip-path="url(#arFlowIn)"><path d="M27 5v28M15.5 22 27 33.5 38.5 22"/></g><path d="M5 34v5.5A9.5 9.5 0 0 0 14.5 49h25a9.5 9.5 0 0 0 9.5-9.5V34"/>',
      draw: function (e, t) {
        set(e[3], { transform: 'translate(0 ' + (t < 0.36 ? 46 * back(t, 0, 0.36) : -38 * (1 - fwd(t, 0.18, 1))).toFixed(3) + ')' });
        set(e[4], { transform: 'translate(0 ' + (2.5 * (fwd(t, 0.26, 0.46) - fwd(t, 0.46, 0.9))).toFixed(3) + ')' });
      } },
    { time: 1.4,    // открытие: нажали на приложение — раскрылось на экран — свернулось
      svg: '<rect x="5" y="3.5" width="32" height="47" rx="9.5"/><path d="M17.5 11h7"/><rect x="14" y="21" width="14" height="14" rx="4.5"/>',
      draw: function (e, t) {
        var p = 1.5 * (fwd(t, 0, 0.16) - fwd(t, 0.16, 0.4)), o = fwd(t, 0.16, 0.75) - back(t, 0.95, 1.4);
        set(e[2], { x: 14 - 2.5 * o + p, y: 21 - 4 * o + p, width: 14 + 5 * o - 2 * p, height: 14 + 13.5 * o - 2 * p });
      } },
    { time: 1.1,    // оценка: линия звезды убегает по контуру и тут же рисуется заново, звезда поворачивается на один луч. Заливки нет
      svg: '<path d="' + STAR + '"/>',
      draw: function (e, t) {
        var L = e[0].getTotalLength(), tail = fwd(t, 0, 0.85), head = fwd(t, 0.1, 1.1), len = 1 + head - tail;
        set(e[0], { transform: 'rotate(' + (72 * fwd(t, 0, 1.1)).toFixed(3) + ' 27 29.02)', 'stroke-dasharray': len > 0.999 ? 'none' : (len * L).toFixed(3) + ' ' + ((1 - len) * L).toFixed(3), 'stroke-dashoffset': -tail * L });
      } },
    { time: 1.1,    // рост: старая линия улетает по своему ходу, новая рисуется слева направо и ведёт стрелку
      svg: '<path d="M5 37.5 17.5 25l9 7.5L48 11"/><path d="M34.5 9.5H49.5v15"/><path d="M5 49h44"/>',
      draw: function (e, t) {
        var line = e[0], head = e[1], L = line.getTotalLength(), gone = t < 0.32, a = back(t, 0, 0.32), b = fwd(t, 0.12, 1.1), from = gone ? a : 0, to = gone ? 1 : b, p = line.getPointAtLength(L * to);
        set(line, { 'stroke-dasharray': ((to - from) * L).toFixed(3) + ' ' + (2 * L).toFixed(3), 'stroke-dashoffset': -from * L }); line.style.visibility = to - from > 0.05 ? '' : 'hidden';
        set(head, { transform: 'translate(' + (p.x - 48 + (gone ? 7 * a : 0)).toFixed(3) + ' ' + (p.y - 11 - (gone ? 7 * a : 0)).toFixed(3) + ')' }); head.style.opacity = (gone ? 1 - a : Math.min(1, b * 14)).toFixed(3);
      } }
  ];
  // угол карточки: стрелки — в CSS (:hover), галочка стирается по ходу линии и рисуется заново; начатое доигрывает и без курсора
  var NEXT = '<path d="M2 9h14M11 4l5 5-5 5"/>', MARK = '<g>' + NEXT + '<g transform="translate(-24 0)">' + NEXT + '</g></g>', DONE = '<path pathLength="1" d="M3 9.6l4.2 4.2L16 5"/>';
  function redraw(path) {
    if (!path || !path.animate || path.getAnimations().length) return;
    var d = '1 2';
    path.animate([
      { strokeDasharray: d, strokeDashoffset: 0, easing: 'cubic-bezier(1, 0, 0.28, 1)' }, { strokeDasharray: d, strokeDashoffset: -1.15, offset: 0.36, easing: 'steps(1, start)' },
      { strokeDasharray: d, strokeDashoffset: 1.15, offset: 0.37, easing: 'cubic-bezier(0.72, 0, 0, 1)' }, { strokeDasharray: d, strokeDashoffset: 0 }
    ], 900);
  }
  function vec(cls, box, html) { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', box); s.setAttribute('class', cls); s.setAttribute('aria-hidden', 'true'); s.innerHTML = html; return s; }
  var live = [], raf = 0, last = 0;
  function frame(now) {
    raf = 0; var dt = Math.min(now - last, 64) / 1000, busy = false; last = now;
    live.forEach(function (o) {
      if (!o.run) return;
      o.t += dt; var end = o.icon.time;
      if (o.t >= end && !o.over) { o.run = false; o.icon.draw(o.els, end); return; }     // курсор ушёл: доиграла и встала
      if (o.t >= end + REST) o.t = 0;
      o.icon.draw(o.els, Math.min(o.t, end)); busy = true;
    });
    if (busy) raf = requestAnimationFrame(frame);
  }
  function enter(o) { o.over = true; if (!o.run) { o.run = true; o.t = 0; } if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function mount() {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('main .ar-flow > .ar-flow-step').forEach(function (step, i) {
      if (!ICONS[i] || step.querySelector('.arFlow__i')) return;
      var svg = vec('arFlow__i', '0 0 54 54', ICONS[i].svg), end = !step.nextElementSibling, mark = vec('arFlow__m', '-2 0 22 18', end ? DONE : MARK);
      step.insertBefore(svg, step.firstChild); step.appendChild(mark); step.classList.add('arFlow-live');
      var o = { step: step, svg: svg, mark: mark, done: end && mark.firstChild, icon: ICONS[i], els: svg.querySelectorAll('*'), t: 0, run: false, over: false };
      o.icon.draw(o.els, o.icon.time);
      o.enter = function (e) { if (e.pointerType === 'mouse') { enter(o); redraw(o.done); } }; o.leave = function () { o.over = false; };
      step.addEventListener('pointerenter', o.enter); step.addEventListener('pointerleave', o.leave); live.push(o);
    });
  }
  function unmount() {
    cancelAnimationFrame(raf); raf = 0;
    live.forEach(function (o) { o.svg.remove(); o.mark.remove(); o.step.classList.remove('arFlow-live'); o.step.removeEventListener('pointerenter', o.enter); o.step.removeEventListener('pointerleave', o.leave); }); live = [];
  }

  function scan() { if (active) { document.querySelectorAll(SEL).forEach(fix); mount(); } }
  function on() {
    if (document.documentElement.dataset.lmPage !== 'home' || active) return;
    active = true; scan(); timer = setInterval(scan, 1500);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { mark(); addEventListener('scroll', mark, { passive: true }); addEventListener('resize', mark); }
  }
  function off() {
    active = false; clearInterval(timer); unmount(); removeEventListener('scroll', mark); removeEventListener('resize', mark);
    document.querySelectorAll('main .ar-flow').forEach(function (f) { f.classList.remove('arFlow', 'is-in'); });
    for (var i = done.length - 1; i >= 0; i--) done[i][0].nodeValue = done[i][1];
    done = [];
  }
  window.LMEdit.E14 = {
    on: function () { if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); }); else setTimeout(on, 300); },
    off: off
  };
})();
