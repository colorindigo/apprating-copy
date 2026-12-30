/* E27 · карточки раздела Use cases: ячейка, слой тени, рост и фиолетовая заливка под мышью; библиотек не нужно.
   У карточки одно число — пройденный путь p от 0 до 1. Он растёт и убывает с постоянной скоростью, весь путь за TIME;
   масштаб и тень считаются от p. Поэтому разворот на полдороге идёт с того же места и с той же скоростью, без рывка.
   У заливки такое же число f, весь путь за FLOOD: по нему растёт радиус волны, которая открывает фиолетовую копию карточки. */
(function () {
  var GROW = 0.03, TIME = 0.26, FLOOD = 0.45, SOFT = 180, cells = [], raf = 0, last = 0;
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  function even(p) { return p + 0.5 * (p * p * (3 - 2 * p) - p); }   // ход почти ровный: только самое начало и конец чуть мягче
  function paint(c) {
    var h = even(c.p), s = c.card.style, t = still.matches ? '' : 'scale(' + (1 + GROW * h).toFixed(5) + ')';
    c.card.style.transform = t; c.shade.style.transform = t; c.shade.style.opacity = h.toFixed(4);
    c.card.classList.toggle('is-lit', c.f > 0); c.card.classList.toggle('is-full', c.f === 1);
    s.setProperty('--hr', (even(c.f) * (c.far + SOFT)).toFixed(1) + 'px'); s.setProperty('--hk', c.f.toFixed(3));
  }
  function tick(now) {
    var dt = Math.min(0.05, Math.max(0, (now - last) / 1000)), busy = false; last = now;
    cells.forEach(function (c) {
      if (c.p === c.to && c.f === c.to) return;
      c.p = c.to ? Math.min(1, c.p + dt / TIME) : Math.max(0, c.p - dt / TIME); c.f = c.to ? Math.min(1, c.f + dt / FLOOD) : Math.max(0, c.f - dt / FLOOD);
      if (c.p !== c.to || c.f !== c.to) busy = true;
      paint(c);
    });
    raf = busy ? requestAnimationFrame(tick) : 0;
  }
  function from(c, e) {   // откуда идёт волна: точка курсора внутри карточки; far — до самого дальнего угла
    var r = c.box.getBoundingClientRect(), w = r.width, h = r.height, x = Math.max(0, Math.min(w, e.clientX - r.left)), y = Math.max(0, Math.min(h, e.clientY - r.top));
    c.far = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)); c.card.style.setProperty('--hx', x.toFixed(1) + 'px'); c.card.style.setProperty('--hy', y.toFixed(1) + 'px');
  }
  function button(c) {   // белая копия кнопки: надпись и стрелки ходят вместе с настоящими (E03), волна та же, что у карточки
    var b = c.card.querySelector('.ar-tile-action .arB'), hot = b && b.querySelector('.arB__hot'); if (!hot || b.querySelector('.arT__btn')) return;
    var k = hot.cloneNode(true); k.className = 'arT__btn'; k.removeAttribute('style'); b.insertBefore(k, hot);
    k.style.setProperty('--bx', b.parentNode.offsetLeft + b.offsetLeft + 'px'); k.style.setProperty('--by', b.parentNode.offsetTop + b.offsetTop + 'px');
  }
  function copy(c) {   // тексты копии — ровно как в карточке сейчас, вместе с неразрывными пробелами: иначе строки ломаются по-разному
    var from = [].filter.call(c.card.children, function (n) { return n !== c.lit && !n.classList.contains('ar-tile-action'); });
    from.forEach(function (n, i) { var k = c.lit.children[i]; if (!k) c.lit.appendChild(n.cloneNode(true)); else if (k.innerHTML !== n.innerHTML) k.innerHTML = n.innerHTML; });
  }
  // посреди хода точка не меняется: волна разворачивается, а не прыгает
  function aim(c, to, e) { if (to) { button(c); if (!c.f) copy(c); } if (c.f === (to ? 0 : 1)) from(c, e); c.to = to; if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  // ячейки встают после запуска React (за этим следит панель): раньше — он пересоберёт страницу. В исходнике это просто разметка
  function on() {
    if (cells.length) return;
    document.querySelectorAll('[data-lm-page="home"] main .ar-swipe').forEach(function (g) {
      if (!g.querySelector('.ar-tile-tags')) return;
      [].slice.call(g.children).forEach(function (t) {
        if (!t.classList.contains('ar-tile')) return;
        var box = document.createElement('div'), s = document.createElement('span'), c = { box: box, card: t, shade: s, p: 0, f: 0, to: 0, far: 0, accent: t.classList.contains('ar-tile-accent') }, lit;
        box.className = 'arT'; s.className = 'arT__s'; s.setAttribute('aria-hidden', 'true');
        g.insertBefore(box, t); box.appendChild(t); box.appendChild(s);
        t.classList.remove('ar-tile-accent'); lit = document.createElement('div'); lit.className = 'ar-tile ar-tile-accent arT__lit'; lit.setAttribute('aria-hidden', 'true');
        c.lit = lit; copy(c); t.appendChild(lit);
        // ловит ячейка, она стоит на месте; касание пальцем не считается
        box.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') aim(c, 1, e); });
        box.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') aim(c, 0, e); });
        cells.push(c);
      });
    });
  }
  function off() {
    cancelAnimationFrame(raf); raf = 0;
    cells.forEach(function (c) {
      var k = c.card.querySelector('.arT__btn'); if (k) k.remove(); c.lit.remove(); c.card.classList.remove('is-lit', 'is-full'); c.card.classList.toggle('ar-tile-accent', c.accent);
      ['transform', '--hx', '--hy', '--hr', '--hk'].forEach(function (n) { c.card.style.removeProperty(n); });
      if (c.box.parentNode) { c.box.parentNode.insertBefore(c.card, c.box); c.box.remove(); }
    });
    cells = [];
  }
  (window.LMEdit = window.LMEdit || {}).E27 = { on: on, off: off };
})();
