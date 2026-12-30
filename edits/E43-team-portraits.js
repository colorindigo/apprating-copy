// E43: раздел Team — абзац о команде под заголовком, живое зерно поверх фото, едва заметное «дыхание» фото под курсором, имя с должностью одной фигурой.
(function () {
  window.LMEdit = window.LMEdit || {};
  var NB = String.fromCharCode(160), root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)');
  // черновой текст: факты — с этой же страницы («10 years of expertise», «A manager on every account… helps set the campaign up and start it»)
  // каждая фраза — своя строка на широком экране; на телефоне идут подряд. «~» — неразрывный пробел
  var TEXT = ['Our team has been moving app store metrics for~10~years.', 'Right~now you can talk to~Veronica or~Christina:', 'they help you set~up a~campaign and~start~it.'];
  var DEPTH = 0.014, BREATH = 4400, EASE = 500;   // размах масштаба, мс на вдох и выдох, мс на вход и выход
  // ролики менеджеров: имя файла фото → адрес ролика. Есть ролик — под курсором играет он, нет — «дышит» фото. Первый кадр ролика = фото
  // новые портреты владельца 25.12 (временные), ключ — имя прежнего файла
  var PHOTOS = { veronica: '/apprating-copy/brand/apprating/team/veronica-portrait.webp', christina: '/apprating-copy/brand/apprating/team/christina-portrait.webp' };
  var CLIPS = {}, FADE = 300;
  var GRAIN = 0.10;                               // сила зерна: 10 % — слово владельца 25.12
  var tile = '', it = null, active = false, timer = null;
  function noise() {   // плитка 256 точек, зерно в один пиксель экрана; серый 50 % в наложении не меняет цвет фото
    var c = document.createElement('canvas'), n = 256; c.width = c.height = n; var x = c.getContext('2d'), d = x.createImageData(n, n);
    for (var i = 0; i < d.data.length; i += 4) { var v = 128 + ((Math.random() + Math.random() + Math.random()) / 1.5 - 1) * 255 * GRAIN; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0); return 'url(' + c.toDataURL() + ')';
  }
  function key(img, set) { var s = decodeURIComponent(img.currentSrc || img.src); return Object.keys(set).find(function (k) { return s.indexOf('/team/' + k + '.') > -1 || s.indexOf('/team/' + k + '-portrait.') > -1; }); }
  function photo(img) {   // прежние адреса запоминаются и возвращаются при выключении
    var k = key(img, PHOTOS); if (!k) return function () {}; var was = ['srcset', 'src'].map(function (n) { return [n, img.getAttribute(n)]; });
    img.removeAttribute('srcset'); img.src = PHOTOS[k]; return function () { was.forEach(function (w) { if (w[1] === null) img.removeAttribute(w[0]); else img.setAttribute(w[0], w[1]); }); };
  }
  function clip(el, img) {   // ролик лежит поверх фото и показывается, только когда уже играет: пустого кадра не бывает
    var k = key(img, CLIPS); if (!k) return null;
    var v = document.createElement('video'), wait = 0, c = { v: v, bad: false };
    v.className = 'ar-team-photo arT__clip'; v.muted = v.loop = v.playsInline = true; v.preload = 'none'; v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.src = CLIPS[k];
    v.addEventListener('error', function () { c.bad = true; });
    c.on = function () { clearTimeout(wait); c.want = true; var p = v.play(); if (p) p.then(function () { if (c.want) v.classList.add('is-on'); }, function () {}); };
    c.off = function () { c.want = false; v.classList.remove('is-on'); clearTimeout(wait); wait = setTimeout(function () { v.pause(); v.currentTime = 0; }, FADE); };
    c.drop = function () { clearTimeout(wait); v.pause(); v.remove(); };
    img.insertAdjacentElement('afterend', v); return c;
  }
  function glue(cap) {   // имя и должность — одна фигура в две ступени: контур по ширине строк, скруглены все углы, и внутренний на стыке
    var a = cap && cap.querySelector('.ar-team-name'), b = cap && cap.querySelector('.ar-team-role'); if (!a || !b) return function () {};
    function draw() {
      var R = parseFloat(getComputedStyle(cap).borderTopLeftRadius) || 10, A = a.getBoundingClientRect(), B = b.getBoundingClientRect(), w = A.width, v = B.width, y = A.height, h = y + B.height, d = v - w; if (!w || !v) return;
      function arc(r, sweep, x, t) { return 'A' + [r, r, 0, 0, sweep, x, t].map(function (n) { return +n.toFixed(2); }).join(' '); }
      var p = 'M' + R + ' 0H' + (w - R).toFixed(2) + arc(R, 1, w, R), r = Math.min(R, Math.abs(d) / 2);
      if (Math.abs(d) < 6) { v = Math.max(w, v); p = 'M' + R + ' 0H' + (v - R).toFixed(2) + arc(R, 1, v, R); }
      else if (d > 0) p += 'V' + (y - r).toFixed(2) + arc(r, 0, w + r, y) + 'H' + (v - r).toFixed(2) + arc(r, 1, v, y + r);
      else p += 'V' + (y - r).toFixed(2) + arc(r, 1, w - r, y) + 'H' + (v + r).toFixed(2) + arc(r, 0, v, y + r);
      cap.style.clipPath = 'path("' + p + 'V' + (h - R).toFixed(2) + arc(R, 1, v - R, h) + 'H' + R + arc(R, 1, 0, h - R) + 'V' + R + arc(R, 1, R, 0) + 'Z")';
    }
    var eye = window.ResizeObserver ? new ResizeObserver(draw) : null; draw(); if (eye) { eye.observe(a); eye.observe(b); }
    return function () { if (eye) eye.disconnect(); cap.style.clipPath = ''; };
  }
  function card(el) {
    var img = el.querySelector('.ar-team-photo'), g = document.createElement('span'), i = document.createElement('i'), o = { el: el, grain: g, k: 0, on: false, t: 0, last: 0, raf: 0 };
    g.className = 'arT__grain'; g.setAttribute('aria-hidden', 'true'); i.style.backgroundImage = tile; i.style.backgroundSize = 256 / (window.devicePixelRatio || 1) + 'px'; g.appendChild(i); el.insertBefore(g, img.nextSibling); o.clip = clip(el, img); o.back = photo(img); o.loose = glue(el.querySelector('figcaption'));
    function tick(now) {
      var dt = Math.min(now - o.last, 64); o.last = now; o.k += ((o.on ? 1 : 0) - o.k) * (1 - Math.exp(-dt * 3 / EASE)); o.t += dt;
      var idle = !o.on && o.k < 0.003; img.style.transform = idle ? '' : 'scale(' + (1 + DEPTH * o.k * (0.5 - 0.5 * Math.cos(o.t / BREATH * 2 * Math.PI))).toFixed(5) + ')';
      if (idle) { o.k = 0; o.t = 0; o.raf = 0; } else o.raf = requestAnimationFrame(tick);
    }
    o.enter = function (e) { if (e.pointerType === 'touch' || still.matches) return; if (o.clip && !o.clip.bad) return o.clip.on(); o.on = true; if (!o.raf) { o.last = performance.now(); o.raf = requestAnimationFrame(tick); } };
    o.leave = function () { o.on = false; if (o.clip) o.clip.off(); };
    o.drop = function () { cancelAnimationFrame(o.raf); el.removeEventListener('pointerenter', o.enter); el.removeEventListener('pointerleave', o.leave); img.style.transform = ''; o.back(); o.loose(); g.remove(); if (o.clip) o.clip.drop(); };
    el.addEventListener('pointerenter', o.enter); el.addEventListener('pointerleave', o.leave); return o;
  }
  function drop() { if (!it) return; it.eye.disconnect(); it.cards.forEach(function (c) { c.drop(); }); it.text.remove(); it = null; }
  function scan() {
    if (it && it.text.isConnected && it.cards.every(function (c) { return c.grain.isConnected; })) return;
    drop(); var head = document.querySelector('main .ar-team-grid .ar-head'), els = Array.from(document.querySelectorAll('main .ar-team-card')); if (!head || !els.length) return;
    tile = tile || noise();
    var p = document.createElement('p'); var sp = document.createElement('span'); p.className = 'arT__text text-pretty'; sp.className = 'text-fg-body'; p.appendChild(sp);
    TEXT.forEach(function (t, i) { var l = document.createElement('span'); l.className = 'arT__l'; l.textContent = (i ? ' ' : '') + t.replace(/~/g, NB); sp.appendChild(l); }); head.insertAdjacentElement('afterend', p);
    var eye = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.querySelector('.arT__grain').classList.toggle('is-live', e.isIntersecting); var v = e.target.querySelector('.arT__clip'); if (v && e.isIntersecting) v.preload = 'auto'; }); });
    it = { text: p, eye: eye, cards: els.map(card) }; els.forEach(function (el) { eye.observe(el); });
  }
  function on() { if (active || root.dataset.lmPage !== 'home') return; active = true; scan(); timer = setInterval(scan, 1500); }
  function off() { active = false; clearInterval(timer); drop(); }
  window.LMEdit.E43 = { on: on, off: off, clips: CLIPS };
})();
