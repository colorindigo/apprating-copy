// E34: два бегущих ряда отзывов. Слова берутся из прежних карточек раздела, бег — в стилях, заезд рядов по дуге — здесь, от прокрутки.
// Выключение убирает ряды.
(function () {
  window.LMEdit = window.LMEdit || {};
  var COPIES = 4, box = null;   // четыре набора по три карточки хватает до ширины окна 4176 px
  var glue = function (v) { var e = window.LMEdit.E15; return e && e.glue ? e.glue(v, true) : v; };   // неразрывные пробелы, как в остальных текстах
  var text = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
  function el(tag, cls, v) { var e = document.createElement(tag); if (cls) e.className = cls; if (v) e.textContent = glue(v); return e; }
  function read(f) {
    var name = f.querySelector('.ar-fan-name'), rep = f.querySelector('.ar-fan-reported'), note = f.querySelector('.ar-fan-note');
    var parts = text(note).split(' \u00B7 ');                                        // «3.0 → 4.2 rating in 21 days · Financial app»
    var sum = text(rep), cut = sum.lastIndexOf(', ');
    return { quote: text(f.querySelector('.ar-fan-quote')), key: text(f.querySelector('.ar-fan-headline')).replace(/[\u201C\u201D\u2026]/g, '').trim(),
      name: text(name).slice(0, text(name).length - sum.length).trim(), rating: parts[0], app: parts[1] || '', sum: sum, big: sum.slice(0, cut), by: sum.slice(cut + 2) };
  }
  function foot(a, b) { var f = el('div', 'arQ__foot'); f.append(el('span', '', a), el('span', '', b)); return f; }
  // что клиент сказал: вынесенная раньше фраза выделена внутри цитаты
  function said(d) {
    var c = el('div', 'arQ__card'), p = el('p'), at = d.quote.indexOf(d.key), end = el('div');
    if (at < 0) p.textContent = glue(d.quote);
    else {
      var m = el('mark'), all = glue(d.quote);                                       // склейка заменяет пробелы один к одному, места в строке те же
      m.textContent = all.slice(at, at + d.key.length); p.append(all.slice(0, at), m, all.slice(at + d.key.length));
    }
    end.append(el('p', 'arQ__soft arQ__sum', d.sum), foot(d.name, d.app)); c.append(p, end); return c;
  }
  // что изменилось
  function got(d) {
    var c = el('div', 'arQ__card'), top = el('div');
    top.append(el('span', 'arQ__big', d.big), el('span', 'arQ__soft', d.by)); c.append(top, foot(d.name, d.rating)); return c;
  }
  function row(list, make) {
    var r = el('div', 'arQ__row'), run = el('div', 'arQ__run');
    for (var i = 0; i < COPIES; i++) list.forEach(function (d) { var c = make(d); if (i) c.classList.add('arQ__copy'); run.append(c); });
    r.append(run); return r;
  }
  // заезд: как буквы заголовка в E10 — FROM и TO, доли высоты окна для середины ряда; кривая третьей степени; сглаживание прокрутки
  var FROM = 1, TO = 0.5, SMOOTH = 80;
  var LONG = 1.05, DROP = 0.36, SIDE = 0.1;   // в ширинах окна: длина дуги, на сколько её хвост ниже ряда и насколько карточка заезжает сбоку
  var rows = [], raf = 0, last = 0, calm = matchMedia('(prefers-reduced-motion: reduce)'), phone = matchMedia('(max-width: 767px)');
  function goal(r) { if (calm.matches || phone.matches) return 1; var b = r.el.getBoundingClientRect(), vh = innerHeight; return Math.max(0, Math.min(1, (FROM * vh - b.top - b.height / 2) / ((FROM - TO) * vh))); }
  function place(r) {
    r.el.classList.toggle('is-out', r.k <= 0); box.classList.toggle('is-in', rows.some(function (q) { return q.k > 0 && q.k < 1; }));
    if (r.k <= 0) return; if (r.k >= 1) { r.cards.forEach(function (c) { c.style.transform = ''; }); return; }
    var W = r.el.clientWidth, w = r.cards[0].offsetWidth, step = r.cards[1].offsetLeft - r.cards[0].offsetLeft, L = LONG * W, a = r.run.getAnimations()[0], t = a ? a.effect.getComputedTiming().progress || 0 : 0;
    // front — где дуга уже легла в прямой ряд; за ход она проходит всё окно слева направо
    var front = -w / 2 - L + r.k * (W + w + L);
    r.cards.forEach(function (c, i) {
      var x = c.offsetLeft + w / 2 - 3 * step * t, d = Math.max(0, Math.min(1, (x - front) / L));
      c.style.transform = d ? 'translate3d(' + (SIDE * W * d * d).toFixed(2) + 'px,' + (DROP * W * d * d * d).toFixed(2) + 'px,0) rotate(' + (Math.atan(3 * DROP * d * d / (LONG + 2 * SIDE * d)) * 180 / Math.PI).toFixed(3) + 'deg)'   /* наклон — касательная к дуге */ : '';
    });
  }
  function tick(now) {
    raf = 0; var dt = Math.min(Math.max(now - last, 0), 64), busy = false; last = now;
    rows.forEach(function (r) {
      var g = goal(r), was = r.k; r.k = r.k === null ? g : r.k + (g - r.k) * (1 - Math.exp(-dt / SMOOTH)); if (Math.abs(g - r.k) < 0.0006) r.k = g;
      if (r.k !== was || (r.k > 0 && r.k < 1)) place(r); if (r.k !== g || (r.k > 0 && r.k < 1)) busy = true;   // ряд бежит и сам, поэтому на дуге карточки считаются каждый кадр
    });
    if (busy) raf = requestAnimationFrame(tick);
  }
  function wake() { if (box && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function on() {
    var fan = document.querySelector('[data-lm-page="home"] main .ar-fan');
    if (!fan || box) return;
    var list = [].map.call(fan.querySelectorAll('.ar-fan-card'), read);
    if (list.length !== 3 || list.some(function (d) { return !d.quote || !d.name || !d.big; })) return;   // разметка другая — раздел остаётся как был
    box = el('div', 'arQ'); box.setAttribute('aria-hidden', 'true');
    box.append(row(list, said), row(list.slice(1).concat(list[0]), got));            // нижний ряд начат с другого клиента: рядом разные имена
    fan.after(box);
    rows = [].map.call(box.children, function (e) { return { el: e, run: e.firstChild, cards: [].slice.call(e.firstChild.children), k: null }; });
    last = performance.now(); tick(last); addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake); calm.addEventListener('change', wake); phone.addEventListener('change', wake);
  }
  function off() {
    cancelAnimationFrame(raf); raf = 0; rows = []; removeEventListener('scroll', wake); removeEventListener('resize', wake); calm.removeEventListener('change', wake); phone.removeEventListener('change', wake);
    if (box) box.remove(); box = null;
  }
  window.LMEdit.E34 = { on: on, off: off };
})();
