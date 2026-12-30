// E01: «01 · WHAT WE DO» → «WHAT WE DO». Номер снимается прямо в текстовых узлах React, узлы не заменяются:
// так React и дальше управляет подписью. Выключение возвращает прежний текст.
(function () {
  window.LMEdit = window.LMEdit || {};
  var SEL = 'main p.ar-stack-eyebrow, main p.ar-rail-step-eyebrow';
  var done = [], timer = null, active = false;
  function strip(p) {
    var walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    var full = nodes.map(function (x) { return x.nodeValue; }).join('');
    var m = full.match(/^\s*\d+\s*·\s*/); if (!m) return;
    var left = m[0].length;
    nodes.forEach(function (x) {
      if (!left) return;
      var cut = Math.min(left, x.nodeValue.length);
      done.push([x, x.nodeValue]); x.nodeValue = x.nodeValue.slice(cut); left -= cut;
    });
  }
  // E10 может разобрать подпись на буквы и положить рядом скрытую копию для читалки: номер снимается в каждой части отдельно
  function parts(p) {
    var x = [].filter.call(p.children, function (c) { return c.matches('.sr-only, .arH'); });
    return x.length ? x : [p];
  }
  function scan() { if (active) document.querySelectorAll(SEL).forEach(function (p) { parts(p).forEach(strip); }); }
  function on() {
    if (document.documentElement.dataset.lmPage !== 'home' || active) return;
    active = true; scan(); timer = setInterval(scan, 1500);   // React может вернуть текст — снимаем снова
  }
  function off() {
    active = false; clearInterval(timer);
    for (var i = done.length - 1; i >= 0; i--) done[i][0].nodeValue = done[i][1];
    done = [];
  }
  window.LMEdit.E01 = {
    on: function () { if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); }); else setTimeout(on, 300); },
    off: off
  };
})();
