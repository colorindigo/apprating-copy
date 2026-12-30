// E10: заголовки разделов собираются от прокрутки (образец — quadro-template.framer.website, блок The Process).
// Буква поднимается из-под нижнего края строки, весь заголовок уменьшается до своего размера. Выключение возвращает текст как был.
(function () {
  window.LMEdit = window.LMEdit || {};
  var root = document.documentElement;
  // числа образца
  var WINDOW = 0.2;        // доля хода на одну букву
  var SCALE = 1.6;         // во сколько раз заголовок крупнее в начале хода
  var FROM = 1, TO = 0.5;  // центр заголовка в долях высоты окна: начало и конец хода
  // наше: описание начинает на середине хода заголовка и заканчивает сразу после него
  var LEAD = 0.5, LEAD_LEN = 0.6;
  // надзаголовок выезжает целиком: начинает раньше заголовка на EYE, готов вместе с его первой буквой
  var EYE = 0.1;
  // финальный блок: заголовок собран, когда блоку до середины экрана остаётся E_END высоты окна, ход — E_LEN; надзаголовок раньше на EYE хода;
  // увеличение меньше: первая буква должна попасть на звезду, а не мимо неё
  var E_END = 0.12, E_LEN = 0.22, E_SCALE = 1.2;
  var E_FILL = 0.45, E_MIN = 0.15;   // раньше, чем верх блока дойдёт до E_FILL высоты окна, звезда ещё не под текстом; тогда ход короче, но не меньше E_MIN
  var SMOOTH = 80;         // мс: сглаживает ступени колеса мыши (в образце плавная прокрутка у всей страницы)
  var items = [], active = false, timer = null, raf = 0, last = 0;

  function clamp(v) { return v < 0 ? 0 : v > 0.9999 ? 1 : v; }
  function out(x) { return 1 - Math.pow(1 - x, 3); }

  // буква в своём inline-block теряет кернинг с соседней — возвращаем его отступом, в долях кегля
  var ctx = document.createElement('canvas').getContext('2d'), memo = {};
  function kern(font, a, b) {
    var k = font + a + b;
    if (!(k in memo)) { ctx.font = font; memo[k] = (ctx.measureText(a + b).width - ctx.measureText(a).width - ctx.measureText(b).width) / 100; }
    return memo[k];
  }

  function word(it, w) {
    var ws = document.createElement('span'), prev = ''; ws.className = 'arH__w';
    Array.from(w).forEach(function (c) {
      var s = document.createElement('span'), k = prev ? kern(it.font, prev, c) : 0;
      s.className = 'arH__c'; s.textContent = c;
      if (Math.abs(k) > 0.001) s.style.marginLeft = k.toFixed(4) + 'em';
      ws.appendChild(s); it.chars.push([s, it.n++, -1]); prev = c;
    });
    return ws;
  }
  function item(h, kind) {
    var c = getComputedStyle(h), size = parseFloat(c.fontSize), lh = parseFloat(c.lineHeight) / size || 1.2;
    return { h: h, kind: kind, chars: [], parts: [], n: 0, shown: -1, font: c.fontStyle + ' ' + c.fontWeight + ' 100px ' + c.fontFamily,
      pad: lh < 1.3 ? 0.14 : 0,      // при тесной строке хвосты букв ниже её края: срез стоит под ними
      way: lh + 0.1, center: c.textAlign === 'center' };
  }
  function ready(it) { it.h.__arH = it; items.push(it); }
  function whole(it) { return it.h.isConnected && it.parts.every(function (p) { return p.host.contains(p.wrap); }); }

  // служебное слово и первое слово новой фразы не висят в конце строки: держатся со следующим словом в .arH__g (nowrap)
  var GLUE = /^(a|an|the|and|or|but|nor|of|in|on|at|to|by|with|from|into|onto|per|via|as|if|than|for)$/i;
  // строка заголовка или надзаголовок: одна непустая строка. Рядом React держит комментарии и пустые узлы — они остаются
  function single(host) {
    var kids = Array.from(host.childNodes), t = kids.filter(function (n) { return n.nodeType === 3 && n.nodeValue.trim(); });
    return t.length === 1 && kids.every(function (n) { return n.nodeType === 3 || n.nodeType === 8; }) ? t[0] : null;
  }
  function line(it, host, node) {
    var wrap = document.createElement('span'), g = null; wrap.className = 'arH'; wrap.setAttribute('aria-hidden', 'true');
    node.nodeValue.split(' ').forEach(function (w, i, all) {   // неразрывный пробел остаётся внутри слова
      var keep = i < all.length - 1 && (GLUE.test(w) || (i > 0 && /[.?!]$/.test(all[i - 1])));
      if (i) { (g || wrap).appendChild(document.createTextNode(' ')); it.n++; }
      if (keep && !g) { g = document.createElement('span'); g.className = 'arH__g'; wrap.appendChild(g); }
      (g || wrap).appendChild(word(it, w));
      if (!keep) g = null;
    });
    host.replaceChild(wrap, node);
    it.parts.push({ host: host, node: node, wrap: wrap });
  }
  function build(h, eye) {
    var was = h.__arH; if (was && whole(was)) return was;
    if (was) restore(was);
    // заголовок из строк (Results, финальный блок) — строки идут подряд одним ходом
    var hosts = !eye && h.children.length > 1 && Array.from(h.children).every(function (c) { return c.matches('span.block'); }) ? Array.from(h.children) : [h];
    var nodes = hosts.map(single); if (nodes.indexOf(null) >= 0) return null;
    var it = item(h, eye ? 'eye' : 'head'), text = nodes.map(function (n) { return n.nodeValue.trim(); }).join(' ');
    if (eye) {   // надзаголовок не делится: одна часть, текст остаётся текстом
      var one = document.createElement('span'); one.className = 'arH arH__eye'; one.textContent = nodes[0].nodeValue;
      h.replaceChild(one, nodes[0]); it.parts.push({ host: h, node: nodes[0], wrap: one }); it.chars.push([one, 0, -1]); it.n = 1;
    } else hosts.forEach(function (x, i) { if (i) it.n++; line(it, x, nodes[i]); });
    it.node = nodes[0]; it.wrap = it.parts[0].wrap;            // подписи по этим полям меняют E01 и E25
    if (!eye) h.setAttribute('aria-label', text);
    ready(it); return it;
  }
  function sr(it, text) { it.sr = document.createElement('span'); it.sr.className = 'sr-only'; it.sr.textContent = text; it.h.insertBefore(it.sr, it.h.firstChild); }   // у p нет aria-label
  function lead(p, head) {
    var was = p.__arH; if (was && whole(was)) { was.head = head; return; }
    if (was) restore(was);
    var tw = document.createTreeWalker(p, 4), n, nodes = [], text = p.textContent;
    while ((n = tw.nextNode())) if (n.nodeValue) nodes.push(n);
    if (!nodes.length) return;
    var it = item(p, 'lead'), glue = window.LMEdit.E15 && window.LMEdit.E15.glue;   // неразрывные пробелы — до деления на слова
    it.head = head;
    nodes.forEach(function (t, i) {
      var wrap = document.createElement('span'), host = t.parentNode; wrap.className = 'arH'; wrap.setAttribute('aria-hidden', 'true');
      (glue ? glue(t.nodeValue, i === nodes.length - 1) : t.nodeValue).split(/( +)/).forEach(function (part) {
        if (!part) return;
        if (part.trim() || part.charCodeAt(0) === 160) wrap.appendChild(word(it, part)); else { wrap.appendChild(document.createTextNode(part)); it.n++; }
      });
      host.replaceChild(wrap, t); it.parts.push({ host: host, node: t, wrap: wrap });
    });
    sr(it, text); ready(it);
  }
  function restore(it) {
    it.parts.forEach(function (p) { if (p.host.contains(p.wrap)) p.wrap.parentNode.replaceChild(p.node, p.wrap); });
    if (it.sr) it.sr.remove(); else if (it.kind === 'head') it.h.removeAttribute('aria-label');
    it.h.style.transform = it.h.style.transformOrigin = '';
    delete it.h.__arH; items = items.filter(function (x) { return x !== it; });
  }

  // крупнее настолько, чтобы самая длинная строка помещалась до края экрана или своей плашки
  function room(it) {
    if (it.vw === innerWidth) return; it.vw = innerWidth; it.big = 1;
    if (it.kind !== 'head') return;
    it.h.style.transform = '';
    var r = it.h.getBoundingClientRect(), pan = it.h.closest('.ar-panel'), e = pan ? pan.getBoundingClientRect() : { left: 0, right: root.clientWidth }, l = 1e9, a = 0;
    it.parts.forEach(function (p) { Array.from(p.wrap.querySelectorAll('.arH__w')).forEach(function (w) { var q = w.getBoundingClientRect(); l = Math.min(l, q.left); a = Math.max(a, q.right); }); });
    if (!r.width || a <= l) { it.vw = 0; return; }
    var k = it.center ? 2 * Math.min((l + a) / 2 - e.left, e.right - (l + a) / 2) / (a - l) : (e.right - 8 - l) / (a - l);
    it.big = Math.max(1, Math.min(it.h.closest('.ar-cta') ? E_SCALE : SCALE, k));
    it.h.style.transformOrigin = it.center ? '50% 0' : '0 0';
    if (it.shown >= 0) size(it, it.shown);   // после смены ширины окна — увеличение для того же места
  }
  function size(it, p) { var s = it.big + (1 - it.big) * out(p); it.h.style.transform = s > 1.0002 ? 'scale(' + s.toFixed(4) + ')' : ''; }
  // начало и конец хода в пикселях прокрутки
  function span(it) {
    var vh = innerHeight, end = it.h.closest('.ar-cta'), a, b;
    if (end) {   // счёт от места самого блока, а не строки: пока он не встал по центру, звезда растёт (E38) и текст собирается в ней
      var r = end.getBoundingClientRect(), mid = Math.max((vh - r.height) / 2, 0.08 * vh);
      b = r.top + scrollY - mid - E_END * vh; a = Math.max(b - E_LEN * vh, r.top + scrollY - E_FILL * vh); b = Math.max(b, a + E_MIN * vh);
      if (it.kind === 'eye') { var l = b - a; a -= EYE * l; b = a + (EYE + WINDOW) * l; }
      if (it.kind === 'lead') a += LEAD * (b - a);
      return [a, b];
    }
    var q = it.h.getBoundingClientRect(), c = q.top + it.h.offsetHeight / 2 + scrollY, half = (FROM - TO) * vh;   // увеличение идёт от верха: верх на месте, высота — без него
    a = c - FROM * vh; b = c - TO * vh;
    if (it.kind === 'eye' && it.head) { var t = span(it.head); a = Math.max(a, t[0] - EYE * half); b = t[0] + WINDOW * half; }
    if (it.kind === 'lead' && it.head) { var s = span(it.head); a = Math.max(a, s[0] + LEAD * half); b = Math.max(a + LEAD_LEN * half, s[1]); }
    return [a, b];
  }
  function target(it) {
    var s = span(it), a = s[0], b = s[1], max = root.scrollHeight - innerHeight;
    if (a <= 0 || a >= max) return 1;   // виден до прокрутки или прокрутка до него не доходит — сразу собран
    if (b > max) b = max;               // конец страницы раньше конца хода
    return clamp((scrollY - a) / (b - a));
  }

  function draw(it, p) {
    if (p === it.shown) return;
    it.shown = p;
    if (it.kind === 'head') size(it, p);
    it.chars.forEach(function (c) {
      var k = it.kind === 'eye' ? p : clamp((p - c[1] / it.n * (1 - WINDOW)) / WINDOW); if (p >= 1) k = 1;
      if (k === c[2]) return; c[2] = k;
      var st = c[0].style, y = (1 - out(k)) * it.way;
      st.visibility = k <= 0 ? 'hidden' : '';
      st.transform = k <= 0 || k >= 1 ? '' : 'translateY(' + y.toFixed(4) + 'em)';
      st.clipPath = k <= 0 || k >= 1 ? '' : 'inset(-0.3em -0.2em ' + (y - it.pad).toFixed(4) + 'em)';
    });
  }

  function tick(now) {
    var dt = Math.min(now - last, 64), q = 1 - Math.exp(-dt / SMOOTH), busy = false;
    last = now;
    items.forEach(room);
    items.map(target).forEach(function (g, i) {   // сначала все замеры, потом запись
      var it = items[i], d = g - it.shown;
      if (Math.abs(d) < 0.001) draw(it, g);
      else { draw(it, it.shown + d * q); busy = true; }
    });
    raf = busy ? requestAnimationFrame(tick) : 0;
  }
  function wake() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }

  function scan() {
    items = items.filter(whole);
    document.querySelectorAll('main h2.ar-display, main h2.ar-cta-title').forEach(function (h) {
      var head = build(h);
      // apprating: надзаголовок p.ar-stack-eyebrow перед заголовком; описание — в обёртке после него (ar-head-lead) или
      // в соседней колонке (ar-what-lead); берётся первый абзац обёртки
      var a = h.previousElementSibling, up = h, b = h.nextElementSibling, col = h.parentElement && h.parentElement.nextElementSibling;
      while (!a && (up = up.parentElement) && !up.matches('section')) a = up.previousElementSibling;   // у Service заголовок лежит в сетке, подпись — перед ней
      if (a && a.matches('p.ar-stack-eyebrow')) { var e = build(a, true); if (e) e.head = head; }
      var first = function (x) { return x && (x.tagName === 'P' ? x : x.firstElementChild && x.firstElementChild.tagName === 'P' && !x.firstElementChild.className.match(/eyebrow/) ? x.firstElementChild : null); };
      var d = first(b) || (!b && first(col));
      if (d && head) lead(d, head);
    });
    items.forEach(room);
    var fresh = items.filter(function (it) { return it.shown < 0; }), to = fresh.map(target);
    fresh.forEach(function (it, i) { draw(it, to[i]); });
  }
  function on() {
    if (active || root.dataset.lmPage !== 'home' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    active = true; scan();
    timer = setInterval(scan, 1500);   // React может перерисовать заголовок — разметку возвращаем
    addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake);
  }
  function off() {
    active = false; clearInterval(timer); cancelAnimationFrame(raf); raf = 0;
    removeEventListener('scroll', wake); removeEventListener('resize', wake);
    items.slice().forEach(restore); items = [];
  }
  window.LMEdit.E10 = {
    on: function () {
      if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); });
      else setTimeout(on, 300);
    },
    off: off
  };
})();
