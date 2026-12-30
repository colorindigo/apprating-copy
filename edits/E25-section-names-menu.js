// E25: короткие названия разделов и те же названия в меню шапки. Подпись раздела меняется в текстовом узле React; если E10 уже
// разобрала её на буквы — возвращает узел, меняет текст, и E10 собирает подпись заново. Выключение возвращает всё как было.
(function () {
  window.LMEdit = window.LMEdit || {};
  // прежняя подпись → [название: капсом над заголовком и пунктом меню, якорь]. GET STARTED в меню нет: туда ведёт Grow my app
  var NAMES = {
    'WHAT WE DO': ['Service', 'service'], 'HOW IT WORKS': ['Process', 'process'], 'CLIENTS': ['Results', 'results'], 'WHY IT MATTERS': ['Impact', 'impact'],
    'WHEN YOU NEED IT': ['Use cases', 'use-cases'], 'WHY US': ['Why us', 'why-us'], 'CLIENTS SAY': ['Reviews', 'reviews'], 'TEAM': ['Team', 'team'], 'GEO': ['Countries', 'countries'], 'FAQ': ['FAQ', 'faq']
  };
  var NEW = {}; Object.keys(NAMES).forEach(function (k) { NEW[NAMES[k][0].toUpperCase()] = NAMES[k]; });
  var root = document.documentElement, active = false, timer = null, done = [], made = [], links = {}, nav, btn, panel, veil, header;
  var clean = function (s) { return s.replace(/^\s*\d+\s*·\s*/, '').replace(/\s+/g, ' ').trim().toUpperCase(); };

  function names() {
    document.querySelectorAll('main p.ar-stack-eyebrow').forEach(function (p) {
      var it = p.__arH, raw = it && it.node && it.wrap && p.contains(it.wrap) ? it.node.nodeValue : p.textContent, key = clean(raw), to = NAMES[key];
      var sec = p.closest('main > section'), hit = to || NEW[key];
      // якорь — на подписи: заголовок встаёт под шапкой на одно место. У Process прилипающий раздел — якорь на нём самом.
      // У Results подпись прилипает вместе со сценой (E44): якорь на неподвижном контейнере, иначе снизу страницы прыжок ведёт в конец сцены
      var at = hit && sec && (sec.matches('.ar-rail-section') ? sec : p.closest('.arR-pin') || p);
      if (at && at.id !== hit[1]) { var was = document.getElementById(hit[1]); if (was) was.removeAttribute('id'); at.id = hit[1]; made.push(at); }
      if (!to || to[0].toUpperCase() === key) return;
      if (it && it.wrap && p.contains(it.wrap)) { p.replaceChild(it.node, it.wrap); if (it.sr) it.sr.remove(); delete p.__arH; }
      var w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), n, first = true;
      while ((n = w.nextNode())) { done.push([n, n.nodeValue]); n.nodeValue = first ? to[0].toUpperCase() : ''; first = false; }
    });
  }

  function item(k) {
    var a = document.createElement('a'); a.href = '#' + NAMES[k][1]; a.textContent = NAMES[k][0];
    a.addEventListener('click', function (e) {
      var sec = document.getElementById(NAMES[k][1]); if (!sec || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); open(false); history.replaceState(history.state, '', a.hash); sec.scrollIntoView({ block: 'start' });
    });
    (links[NAMES[k][1]] = links[NAMES[k][1]] || []).push(a); return a;
  }
  function list(cls) { var n = document.createElement('nav'); n.className = cls; n.setAttribute('aria-label', 'Sections'); Object.keys(NAMES).forEach(function (k) { n.appendChild(item(k)); }); return n; }
  function menu() {
    if (nav && nav.isConnected && btn.isConnected) return;
    header = document.querySelector('body > header'); var bar = header && header.querySelector('.ads-header-bar'); if (!bar) return;
    [nav, btn, panel, veil].forEach(function (x) { if (x) x.remove(); }); links = {};
    nav = list('arM'); bar.insertBefore(nav, bar.lastElementChild);
    btn = document.createElement('button'); btn.type = 'button'; btn.className = 'arM__b'; btn.setAttribute('aria-label', 'Sections'); btn.setAttribute('aria-expanded', 'false'); btn.innerHTML = '<i></i><i></i>';
    btn.onclick = function () { open(!header.classList.contains('is-menu')); }; bar.lastElementChild.appendChild(btn);
    panel = list('arM__p'); panel.id = 'ar-sections'; btn.setAttribute('aria-controls', panel.id); header.appendChild(panel);
    veil = document.createElement('div'); veil.className = 'arM__v'; veil.onclick = function () { open(false); }; header.appendChild(veil); spy();
  }
  function open(on) { if (!header || !btn) return; header.classList.toggle('is-menu', on); btn.setAttribute('aria-expanded', String(on)); if (!on && panel.contains(document.activeElement)) btn.focus(); }
  function esc(e) { if (e.key === 'Escape') open(false); }

  // раздел на экране — его пункт в фиолетовом
  var tick = 0;
  function spy() {
    tick = 0; var line = innerHeight * 0.4, cur = null;
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id), r = s && s.closest('main > section').getBoundingClientRect(); if (r && r.top <= line && r.bottom > line) cur = id; });
    Object.keys(links).forEach(function (id) { links[id].forEach(function (a) { if (id === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); });
  }
  function onScroll() { if (!tick) tick = requestAnimationFrame(spy); }

  function scan() { if (!active) return; names(); menu(); }
  function on() {
    if (active || root.dataset.lmPage !== 'home') return;
    active = true; scan(); timer = setInterval(scan, 1500);   // React может вернуть текст или перерисовать шапку
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); document.addEventListener('keydown', esc);
    var to = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (to && links[to.id]) to.scrollIntoView({ behavior: 'instant', block: 'start' });
  }
  function off() {
    if (!active) return; active = false; clearInterval(timer); open(false);
    removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); document.removeEventListener('keydown', esc);
    [nav, btn, panel, veil].forEach(function (x) { if (x) x.remove(); }); nav = btn = panel = veil = null;
    document.querySelectorAll('main p.ar-stack-eyebrow').forEach(function (p) { var it = p.__arH; if (it && it.wrap && p.contains(it.wrap)) { p.replaceChild(it.node, it.wrap); if (it.sr) it.sr.remove(); delete p.__arH; } });
    done.reverse().forEach(function (d) { d[0].nodeValue = d[1]; });
    made.forEach(function (s) { s.removeAttribute('id'); }); done = []; made = []; links = {};
  }
  // меню встаёт, как только React оживил шапку
  function ready(fn) { var n = 0, id = setInterval(function () { var h = document.querySelector('body > header .ads-header-bar'); if ((h && document.querySelector('main > section') && Object.keys(h).some(function (k) { return k.indexOf('__reactFiber') === 0; })) || ++n > 160) { clearInterval(id); fn(); } }, 50); }
  var want = false;
  window.LMEdit.E25 = { on: function () { want = true; ready(function () { if (want) on(); }); }, off: function () { want = false; off(); } };
})();
