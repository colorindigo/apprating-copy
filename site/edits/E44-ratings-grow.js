// E44: «Ratings that moved» — раздел закреплён, три приложения по очереди на одном месте. Из каждой прежней карточки берём «3.0 → 4.2», срок и приложение.
// Всё ведёт прокрутка, пустых участков нет: y — сколько прокручено с момента закрепления, в высотах окна. Рост карточки → выезд следующей → её рост…
// s (0…1) — выезд карточки снизу, k (0…1) — рост: рейтинг v = было + (стало − было) · k → доли маленьких звёзд, число (десятые и размер), дни; фон — пять вложенных звёзд, по одной на балл: в начале их нет, появляются от внутренней к внешней.
// Сам по времени рейтинг не растёт: остановили прокрутку — остановился и он. Выключение возвращает прежние карточки.
(function () {
  window.LMEdit = window.LMEdit || {};
  var root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)');
  var GROW = 0.42, SLIDE = 0.36, HOLD = 0.08, EARLY = 0.12, LAP = 0.06;   // высоты окна: рост, выезд следующей, запас в конце; первая растёт чуть раньше закрепления, остальные — чуть раньше конца выезда
  var SMOOTH = 80, FULL = 700, BACK = 500, ROLL = 110;    // мс: сглаживание прокрутки; быстрее не заполняется; назад; доезд цифры
  var RINGS = [0.2, 0.37, 0.56, 0.77, 1], TWIST = 17;     // звёзды фона: радиусы, доли большой; на сколько градусов каждая закручена до начала роста
  var NEXT = 0.13, SHOW = 0.46;                           // доли роста: шаг между появлением звёзд, сколько проявляется одна
  var TONES = ['violet', 'lavender', 'navy'], it = null, active = false, timer = null, raf = 0, last = 0, count = 0;
  // маленькая звезда — вектор, а не маска. Форма — icons/rail-star-fill.svg
  var STAR = 'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z';
  var RAY = (function () {   // большая звезда со скруглёнными лучами, радиус 1: та же форма, что у финального блока (E38)
    var v = [], o = []; for (var i = 0; i < 10; i++) { var a = (-90 + 36 * i) * Math.PI / 180, q = i % 2 ? 0.5 : 1; v.push([Math.cos(a) * q, Math.sin(a) * q]); }
    v.forEach(function (p, i) {
      var a = v[(i + 9) % 10], b = v[(i + 1) % 10], ta = Math.atan2(a[1] - p[1], a[0] - p[0]), tb = Math.atan2(b[1] - p[1], b[0] - p[0]), d = tb - ta; d = Math.atan2(Math.sin(d), Math.cos(d));
      var r = i % 2 ? 0.1 : 0.14, half = Math.abs(d) / 2, mid = ta + d / 2, c = [p[0] + Math.cos(mid) * r / Math.sin(half), p[1] + Math.sin(mid) * r / Math.sin(half)];
      var turn = Math.PI - Math.abs(d), from = mid + Math.PI + (d > 0 ? 1 : -1) * turn / 2, step = (d > 0 ? -1 : 1) * turn / 17;
      for (var k = 0; k < 18; k++) o.push((c[0] + Math.cos(from + step * k) * r).toFixed(4) + ' ' + (c[1] + Math.sin(from + step * k) * r).toFixed(4));
    });
    return 'M' + o.join('L') + 'Z';
  })();
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function make(tag, cls, html) { var e = document.createElement(tag); e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function times(n, s) { return Array(n + 1).join(s); }
  function star() {
    var id = 'arR-star-' + (++count);
    return '<svg viewBox="0 0 24 24"><defs><linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="0" x2="24" y1="0" y2="0"><stop class="arR__now"/><stop class="arR__no"/></linearGradient></defs>' +
      '<path d="' + STAR + '" fill="url(#' + id + ')" stroke="url(#' + id + ')" stroke-width="2" stroke-linejoin="round"/></svg>';
  }
  function sky() {
    var id = 'arR-sky-' + (++count);
    return '<svg class="arR__sky" viewBox="-1 -1 2 2"><defs><linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-1" y2="0.9"><stop class="arR__hi" offset="0"/><stop class="arR__lo" offset="1"/></linearGradient></defs>' +
      times(5, '<path d="' + RAY + '" fill="url(#' + id + ')"/>') + '</svg>';
  }
  function row(card) {
    var t = function (c) { var e = card.querySelector(c); return e ? e.textContent.trim() : ''; };
    var fig = t('.ar-card-figure'), m = fig.match(/([\d.]+)\D+([\d.]+)/), note = t('.ar-card-note'), who = t('.ar-card-who'); if (!m) return null;
    var tone = TONES.find(function (n) { return card.classList.contains('ar-card-' + n); }) || 'lavender', days = +(note.match(/\d+/) || [0])[0];
    var el = make('li', 'arR__row is-' + tone), reel = '<span class="arR__reel">' + '01234567890'.split('').map(function (d) { return '<span>' + d + '</span>'; }).join('') + '</span>';
    el.innerHTML = '<span class="arR__say"></span><div class="arR__card" aria-hidden="true">' + sky() + '<span class="arR__who"><b></b><small>App Store rating</small></span>' +
      '<span class="arR__num">' + reel + '<b class="arR__dot">.</b>' + reel + '</span>' +
      '<span class="arR__side"><span class="arR__stars">' + [0, 1, 2, 3, 4].map(star).join('') + '</span><span class="arR__facts"><span><small>Before</small><b class="arR__from"></b></span><span><small>Gain</small><b class="arR__gain">0</b></span></span></span><span class="arR__term"><small>Campaign</small><span class="arR__count"><b>0</b> days</span></span></div>';
    var q = function (s) { return el.querySelector(s); }, all = function (s) { return Array.from(el.querySelectorAll(s)); };
    q('.arR__say').textContent = fig + ' ' + note + ', ' + who; q('.arR__who b').textContent = who; q('.arR__from').textContent = m[1];
    return { el: el, a: +m[1], b: +m[2], total: days, num: q('.arR__num'), side: q('.arR__side'), gain: q('.arR__gain'), count: q('.arR__count b'), g: -1, k: -1, n: Math.round(m[1] * 10),
      stars: all('.arR__stars svg').map(function (g) { return g.querySelectorAll('stop'); }), rings: all('.arR__sky path').reverse(), reels: all('.arR__reel') };
  }
  function where() { var r = it.pin.getBoundingClientRect(), all = (it.rows.length - 1) * (GROW + SLIDE) + GROW + HOLD; return (parseFloat(getComputedStyle(it.grid).top) - r.top) / Math.max(1, r.height - it.grid.offsetHeight) * all; }
  function goal(i, y) { var b = i * (GROW + SLIDE); return clamp((y - b + (i ? LAP : EARLY)) / (GROW + (i ? LAP : EARLY))); }   // рост карточки i
  function come(i, y) { return i ? clamp((y - i * (GROW + SLIDE) + SLIDE) / SLIDE) : 1; }                                        // выезд карточки i
  function place() {   // карточка выезжает снизу поверх прежней; прежняя уходит вглубь и обрезана по верху новой — в просвете её не видно
    it.rows.forEach(function (o, i) {
      var up = it.rows[i + 1] ? it.rows[i + 1].s : 0, h = it.h, c = 1 - 0.08 * up, off = still.matches;
      o.el.style.transform = off ? '' : o.s < 1 ? 'translateY(' + ((1 - o.s) * (h + 40)).toFixed(1) + 'px)' : up > 0 ? 'scale(' + c.toFixed(4) + ')' : '';
      o.el.style.clipPath = off || up <= 0 ? '' : 'inset(-1px -1px ' + Math.max(0, h / 2 - ((1 - up) * (h + 40) + 73 - h / 2) / c).toFixed(1) + 'px -1px)';
      o.el.style.visibility = !off && (o.s <= 0 || up >= 1) ? 'hidden' : '';
    });
  }
  function fit() {
    if (!it) return; it.h = it.list.offsetHeight; it.n = parseFloat(getComputedStyle(it.rows[0].num).fontSize); it.slim = innerWidth < 768;
    it.rows.forEach(function (o) { paint(o); });
  }
  // на каждом кадре трогаем только то, что изменилось: переменная на всей карточке заставляет браузер пересчитать стили каждого её элемента
  function put(e, key, v, set) { if (e[key] !== v) { e[key] = v; set(e, v); } }
  function attr(name) { return function (e, v) { e.setAttribute(name, v); }; }
  var MOVE = attr('transform'), FADE = attr('opacity'), STOP = attr('offset');
  function paint(o) {
    var v = o.a + (o.b - o.a) * o.k, day = String(Math.round(o.total * o.k)), gain = '+' + ((Math.round(v * 10) - Math.round(o.a * 10)) / 10).toFixed(1);
    var rest = (1 - o.k) * (it ? it.n : 0);   // it.n — кегль числа, px: подписи держатся у его правого края, на телефоне — у верхнего
    o.num.style.transform = 'scale(' + (0.6 + 0.4 * o.k).toFixed(4) + ')';
    o.side.style.transform = it && it.slim ? 'translateY(' + (0.29 * rest).toFixed(1) + 'px)' : 'translateX(' + (-0.524 * rest).toFixed(1) + 'px)';
    o.stars.forEach(function (s, i) { var f = clamp(v - i); put(s[0], '_o', (f <= 0 ? 0 : f >= 1 ? 1 : f - 0.01).toFixed(3), STOP); put(s[1], '_o', (f <= 0 ? 0 : f >= 1 ? 1 : f + 0.01).toFixed(3), STOP); });
    o.rings.forEach(function (p, i) {   // яркость в конце — по баллам: 4.2 — четыре горят, пятая чуть
      var f = clamp((o.k - i * NEXT) / SHOW), e = f * f * (3 - 2 * f);
      put(p, '_m', 'rotate(' + ((e - 1) * TWIST * (i + 1)).toFixed(2) + ') scale(' + (RINGS[i] * (0.72 + 0.28 * e)).toFixed(4) + ')', MOVE); put(p, '_f', (e * (0.3 + 0.7 * clamp(o.b - i))).toFixed(3), FADE);
    });
    if (o.day !== day) o.count.firstChild.data = o.day = day; if (o.plus !== gain) o.gain.firstChild.data = o.plus = gain;   // меняем сам текст, не узел
    var one = o.n % 10, ten = Math.floor(o.n / 10), carry = Math.max(0, one - 9);   // целые едут только на переходе девятки в ноль
    o.reels[0].style.transform = 'translateY(' + -(ten + carry).toFixed(3) + 'em)';
    o.reels[1].style.transform = 'translateY(' + -one.toFixed(3) + 'em)';
  }
  function tick(now) {   // раздел ушёл с экрана — всё сразу встаёт на место: иначе после прыжка по меню карточка застывает на полпути и заходит на соседний раздел
    raf = 0; if (!it) return; var jump = still.matches || !it.seen, dt = Math.min(now - last, 64), busy = false, y = where(), soft = jump ? 1 : 1 - Math.exp(-dt / SMOOTH); last = now;
    it.rows.forEach(function (o, i) {
      var g = still.matches ? 1 : goal(i, y), c = still.matches ? 1 : come(i, y);
      o.s += (c - o.s) * soft; if (Math.abs(c - o.s) < 0.0008) o.s = c;
      o.g += (g - o.g) * soft; if (Math.abs(g - o.g) < 0.001) o.g = g;
      var d = o.g - o.k, k = o.k + (jump ? d : Math.max(-dt / BACK, Math.min(dt / FULL, d)));
      var n = Math.round((o.a + (o.b - o.a) * k) * 10), m = jump ? n : o.n + (n - o.n) * (1 - Math.exp(-dt / ROLL)); if (Math.abs(n - m) < 0.004) m = n;
      if (k !== o.k || m !== o.n) { o.k = k; o.n = m; paint(o); }
      if (k !== g || m !== n || o.s !== c) busy = true;
    });
    place(); if (busy && it.seen) raf = requestAnimationFrame(tick);
  }
  function wake() {
    if (!it || raf) return;
    if (!it.seen) { var past = it.pin.getBoundingClientRect().bottom < innerHeight / 2; if (past === it.past) return; it.past = past; }   // прыжок через весь раздел: наблюдатель о нём не сообщает
    last = performance.now(); raf = requestAnimationFrame(tick);
  }
  function drop() { if (!it) return; cancelAnimationFrame(raf); raf = 0; it.eye.disconnect(); it.box.disconnect(); it.list.remove(); it.grid.classList.remove('arR'); it.pin.classList.remove('arR-pin'); it = null; }
  function scan() {
    if (it && it.list.isConnected && it.grid.classList.contains('arR') && it.pin.classList.contains('arR-pin')) return; drop();
    var grid = document.querySelector('main .ar-stack-grid'), rows = grid && Array.from(grid.querySelectorAll('.ar-stack .ar-card')).map(row).filter(Boolean); if (!rows || !rows.length) return;
    var list = make('ul', 'arR__list'); rows.forEach(function (o, i) { o.k = o.g = 0; o.s = i ? 0 : 1; paint(o); list.appendChild(o.el); }); grid.appendChild(list); grid.classList.add('arR'); grid.parentElement.classList.add('arR-pin');
    it = { grid: grid, pin: grid.parentElement, list: list, rows: rows, seen: false }; fit(); place(); it.box = new ResizeObserver(function () { fit(); wake(); }); it.box.observe(list);
    it.eye = new IntersectionObserver(function (es) { it.seen = es[es.length - 1].isIntersecting; if (it.seen) wake(); else tick(performance.now()); }); it.eye.observe(it.pin);
  }
  function on() { if (active || root.dataset.lmPage !== 'home') return; active = true; scan(); timer = setInterval(scan, 1500); addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake); still.addEventListener('change', wake); }
  function off() { active = false; clearInterval(timer); removeEventListener('scroll', wake); removeEventListener('resize', wake); still.removeEventListener('change', wake); drop(); }
  window.LMEdit.E44 = { on: on, off: off };
})();
