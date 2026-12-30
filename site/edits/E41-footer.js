// E41: подвал. Собирает новый вид из текстов и ссылок прежнего подвала и пунктов меню шапки, прежний прячет.
// Пятно света по россыпи звёзд идёт за курсором, без мыши стоит по центру слова.
(function () {
  window.LMEdit = window.LMEdit || {};
  var root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)');
  var FOLLOW = 140;              // мс, с которыми свет идёт за курсором
  var REST = 0.7;                // сила света без мыши
  var WORD = 'M58.535 27.4414L57.3825 24.3447H51.4496L50.2871 27.4414H47.1203L52.8527 13.0703H56.1298L61.8622 27.4414H58.535ZM52.4217 21.7992H56.4204L54.4261 16.4576L52.4217 21.7992ZM63.8365 27.4414V13.0703H70.2804C71.8237 13.0703 73.0631 13.5313 73.9985 14.4533C74.9405 15.3686 75.4115 16.5846 75.4115 18.1012C75.4115 19.5911 74.9238 20.787 73.9483 21.689C72.9796 22.5842 71.6901 23.0319 70.08 23.0319H67.0634V27.4414H63.8365ZM69.5889 15.6358H67.0634V20.4663H69.5889C70.3906 20.4663 71.0153 20.2592 71.463 19.845C71.9106 19.4307 72.1344 18.8495 72.1344 18.1012C72.1344 17.3128 71.9106 16.7048 71.463 16.2772C71.022 15.8496 70.3973 15.6358 69.5889 15.6358ZM77.967 27.4414V13.0703H84.411C85.9543 13.0703 87.1937 13.5313 88.1291 14.4533C89.0711 15.3686 89.5421 16.5846 89.5421 18.1012C89.5421 19.5911 89.0544 20.787 88.0789 21.689C87.1102 22.5842 85.8207 23.0319 84.2106 23.0319H81.194V27.4414H77.967ZM83.7195 15.6358H81.194V20.4663H83.7195C84.5212 20.4663 85.1459 20.2592 85.5936 19.845C86.0412 19.4307 86.265 18.8495 86.265 18.1012C86.265 17.3128 86.0412 16.7048 85.5936 16.2772C85.1526 15.8496 84.5279 15.6358 83.7195 15.6358ZM92.0976 27.4414V13.0703H98.8523C100.362 13.0703 101.541 13.4745 102.39 14.2829C103.245 15.0847 103.673 16.2004 103.673 17.6302C103.673 18.7526 103.362 19.6779 102.741 20.4062C102.126 21.1277 101.267 21.5921 100.165 21.7992L104.274 27.4414H100.556L96.8179 22.17H95.3246V27.4414H92.0976ZM98.281 15.6358H95.3246V19.6044H98.281C98.9826 19.6044 99.5271 19.4341 99.9146 19.0933C100.302 18.7526 100.496 18.2649 100.496 17.6302C100.496 16.9821 100.305 16.4877 99.9246 16.147C99.5438 15.8062 98.9959 15.6358 98.281 15.6358ZM116.42 27.4414L115.268 24.3447H109.335L108.172 27.4414H105.006L110.738 13.0703H114.015L119.748 27.4414H116.42ZM110.307 21.7992H114.306L112.311 16.4576L110.307 21.7992ZM123.085 27.4414V15.706H118.585V13.0703H130.882V15.706H126.302V27.4414H123.085ZM133.247 27.4414V13.0703H136.474V27.4414H133.247ZM140.162 27.4414V13.0703H143.389L150.053 23.1521V13.0703H152.949V27.4414H149.752L143.038 17.3195V27.4414H140.162ZM157.65 25.6275C156.387 24.2779 155.755 22.4873 155.755 20.2558C155.755 18.0244 156.42 16.2371 157.75 14.8942C159.079 13.5447 160.85 12.8699 163.061 12.8699C164.798 12.8699 166.218 13.2607 167.321 14.0424C168.423 14.8174 169.175 15.9599 169.575 17.4698L166.469 18.1413C166.262 17.2861 165.871 16.6313 165.296 16.177C164.728 15.7227 163.99 15.4955 163.081 15.4955C161.792 15.4955 160.8 15.9098 160.105 16.7382C159.41 17.56 159.063 18.7326 159.063 20.2558C159.063 21.7725 159.407 22.945 160.095 23.7735C160.79 24.6019 161.772 25.0162 163.041 25.0162C164.117 25.0162 164.975 24.7823 165.617 24.3146C166.265 23.847 166.672 23.1722 166.839 22.2903H163.001V19.8249H169.776V27.4414H167.561L167.351 25.3068C166.308 26.8635 164.765 27.6418 162.721 27.6418C160.609 27.6418 158.919 26.9704 157.65 25.6275Z';   // APPRATING из logo.svg
  var it = null, active = false, timer = null, raf = 0, last = 0;
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }

  function links() {   // разделы — из меню шапки (E25): те же названия, порядок и переход
    return Array.from(document.querySelectorAll('.arM a')).map(function (m) {
      var a = el('a'), s = el('span', '', m.textContent); s.dataset.t = m.textContent; a.href = m.hash; a.appendChild(s);
      a.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); m.click(); }); return a;
    });
  }
  function list(items) { var u = el('ul'); items.forEach(function (a) { var li = el('li'); li.appendChild(a); u.appendChild(li); }); return u; }
  function build(foot, old) {
    var box = el('div', 'arU__in'), cols = el('div', 'arU__cols'), about = el('div', 'arU__about'), map = el('nav', 'arU__map'), legal = el('div', 'arU__legal');
    var logo = old.querySelector('img'), text = old.querySelector('p'), copy = old.querySelector('span'), nav = links();
    if (logo) about.appendChild(logo.cloneNode(true)); if (text) about.appendChild(el('p', '', text.textContent.replace(/\u00a0/g, ' ')));
    map.setAttribute('aria-label', 'Site map');
    if (nav.length) { var half = Math.ceil(nav.length / 2); map.appendChild(el('p', '', 'Site map')); map.appendChild(list(nav.slice(0, half))); map.appendChild(list(nav.slice(half))); }
    if (copy) legal.appendChild(el('p', '', copy.textContent));
    legal.appendChild(list(Array.from(old.querySelectorAll('ul a')).map(function (a) { var n = el('a', '', a.textContent); n.href = a.getAttribute('href'); return n; })));
    [about, map, legal].forEach(function (c) { cols.appendChild(c); });
    var dots = el('div', 'arU__dots'), glow = el('i'); dots.setAttribute('aria-hidden', 'true'); dots.appendChild(glow);
    var word = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    word.setAttribute('class', 'arU__word'); word.setAttribute('viewBox', '47.12 12.87 122.66 14.57'); word.setAttribute('aria-hidden', 'true'); path.setAttribute('d', WORD); word.appendChild(path);
    box.appendChild(dots); box.appendChild(cols); box.appendChild(word); foot.appendChild(box); foot.classList.add('arU');
    return { foot: foot, box: box, dots: dots, glow: glow, word: word, nav: nav.length, at: null, to: null, k: 0, mouse: false };
  }
  function home() { return [it.word.clientWidth / 2 + it.word.getBoundingClientRect().left, it.box.offsetHeight - it.dots.offsetTop - it.word.clientHeight * 0.3]; }
  function draw() {
    var h = it.foot.offsetHeight, rest = Math.min(h, Math.max(0, root.scrollHeight - innerHeight - scrollY)), on = 1 - rest / h;
    it.glow.style.opacity = (on * it.k).toFixed(3);
    it.glow.style.transform = 'translate3d(' + it.at[0].toFixed(1) + 'px,' + it.at[1].toFixed(1) + 'px,0) scale(' + (innerWidth < 768 ? 1.6 : 4) + ')';
  }
  function tick(now) {
    raf = 0; if (!it) return;
    var q = 1 - Math.exp(-Math.min(now - last, 64) / FOLLOW), to = it.mouse ? it.to : home(), k = it.mouse ? 1 : REST; last = now;
    if (!it.at || still.matches) { it.at = to.slice(); it.k = k; }
    var dx = to[0] - it.at[0], dy = to[1] - it.at[1], dk = k - it.k;
    it.at = [it.at[0] + dx * q, it.at[1] + dy * q]; it.k += dk * q; draw();
    if (Math.abs(dx) + Math.abs(dy) > 0.5 || Math.abs(dk) > 0.004) raf = requestAnimationFrame(tick);
  }
  function wake() { if (it && !raf && (it.foot.getBoundingClientRect().top < innerHeight + 200)) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function move(e) { if (!it || e.pointerType === 'touch') return; var r = it.box.getBoundingClientRect(); it.mouse = true; it.to = [e.clientX - r.left, e.clientY - r.top - it.dots.offsetTop]; wake(); }
  function leave() { if (it) { it.mouse = false; wake(); } }
  function drop() { if (!it) return; it.foot.removeEventListener('pointermove', move); it.foot.removeEventListener('pointerleave', leave); it.box.remove(); it.foot.classList.remove('arU'); it = null; }
  function scan() {
    if (it && it.box.isConnected && it.foot.isConnected && (it.nav || !document.querySelector('.arM a'))) return;
    drop(); var foot = document.querySelector('body footer.bg-bg'), old = foot && foot.querySelector(':scope > .mx-auto'); if (!old) return;
    it = build(foot, old); foot.addEventListener('pointermove', move); foot.addEventListener('pointerleave', leave); it.at = home(); draw(); wake();
  }
  function on() {
    if (active || root.dataset.lmPage !== 'home') return;
    active = true; scan(); timer = setInterval(scan, 1500);
    addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake);
  }
  function off() { active = false; clearInterval(timer); cancelAnimationFrame(raf); raf = 0; removeEventListener('scroll', wake); removeEventListener('resize', wake); drop(); }
  window.LMEdit.E41 = {
    on: function () { if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); }); else setTimeout(on, 300); },
    off: off
  };
})();
