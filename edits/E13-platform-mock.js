// E13: «RATING ON» → «Rating on» в примере «New campaign». Текст меняется прямо в текстовом узле React, узел не
// заменяется: React и дальше управляет подписью и переписывает её на каждом круге анимации примера — наблюдатель
// ставит правку снова в том же кадре, без мигания капса. Выключение возвращает прежний текст.
(function () {
  window.LMEdit = window.LMEdit || {};
  var SEL = 'main .ar-rail-card .font-mono';
  var done = [], timer = null, mo = null, active = false;
  function cap(s) { return s.charAt(0) + s.slice(1).toLowerCase(); }
  function fix(el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n;
    while ((n = walker.nextNode())) {
      var v = n.nodeValue;
      if (/[A-Z]{2}/.test(v) && v === v.toUpperCase()) { done.push([n, v]); n.nodeValue = cap(v); }
    }
  }
  function scan() { if (active) document.querySelectorAll(SEL).forEach(fix); }
  function on() {
    if (document.documentElement.dataset.lmPage !== 'home' || active) return;
    active = true; scan(); timer = setInterval(scan, 2000);
    var root = document.querySelector('main .ar-rail-section');
    if (root && window.MutationObserver) {
      mo = new MutationObserver(scan);
      mo.observe(root, { subtree: true, childList: true, characterData: true });
    }
  }
  function off() {
    active = false; clearInterval(timer); if (mo) { mo.disconnect(); mo = null; }
    for (var i = done.length - 1; i >= 0; i--) done[i][0].nodeValue = done[i][1];
    done = [];
  }
  window.LMEdit.E13 = {
    on: function () { if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); }); else setTimeout(on, 300); },
    off: off
  };
})();
