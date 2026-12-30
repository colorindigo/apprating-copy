// E15: неразрывные пробелы в текстах главной. Узлы React не заменяются — меняется только их текст; React может вернуть
// исходный (вопросы раскрываются, форма перерисовывается) — наблюдатель ставит правку снова. Выключение возвращает текст.
// Только пробелы: два последних слова абзаца — через U+00A0, если вместе они помещаются в строку (иначе браузер
// разорвёт слово посередине); после служебного слова U+00A0; « · » → два U+00A0, точка, U+00A0 и обычный пробел (на вид два пробела
// с каждой стороны, перенос — только после точки); « → » между числами — U+00A0 с обеих сторон; число и слово за
// ним — через U+00A0.
(function () {
  window.LMEdit = window.LMEdit || {};
  var NB = String.fromCharCode(160);
  var ROOTS = 'main, body > div footer, dialog.ar-lead';
  var SKIP = '.sr-only, .arH, .btn, input, textarea, script, style, .ar-rail-card, .ar-frame-in, .ar-phone, [aria-hidden="true"]';
  var WORDS = 'a|an|the|and|or|but|nor|of|in|on|at|to|by|with|from|into|onto|per|via|as|if|than|for';
  var RE_W = new RegExp('(?<=^|[\\s' + NB + '(\u201C"\'])(' + WORDS + ') (?=\\S)', 'gi');
  var BLOCKS = 'main p, main h3, main li, main span[class^="ar-"], main .faq-body, body > div footer p, dialog.ar-lead p';
  var done = [], timer = null, mo = null, active = false;
  // хвост: последний обычный пробел перед последним словом блока → U+00A0, если кусок помещается
  function tail(el) {
    if (el.closest(SKIP) || el.querySelector('p, li, div')) return;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, last = null;
    while ((n = walker.nextNode())) if (/\S/.test(n.nodeValue) && !n.parentElement.closest(SKIP)) last = n;
    if (!last) return;
    var v = last.nodeValue, end = v.replace(/\s+$/, '').length, sp = v.lastIndexOf(' ', end - 1);
    if (v.lastIndexOf(NB, end - 1) > sp) return;   // хвост уже склеен (этой правкой или служебным словом)
    if (sp <= 0 || !/[\p{L}\p{N}]/u.test(v.slice(sp + 1, end))) return;
    var from = v.lastIndexOf(' ', sp - 1) + 1;   // начало куска — после пробела: пробел в конце строки дал бы вторую строку
    var w = v.slice(0, sp) + NB + v.slice(sp + 1);
    done.push([last, v]); last.nodeValue = w;
    var r = document.createRange(); r.setStart(last, from); r.setEnd(last, end);
    var box = el.getBoundingClientRect().width, rs = r.getClientRects(), wide = 0;
    for (var i = 0; i < rs.length; i++) wide = Math.max(wide, rs[i].width);
    if (rs.length > 1 && rs[0].top !== rs[rs.length - 1].top || wide > box - 1) { last.nodeValue = v; done.pop(); }
  }
  function spaces(v) {
    var w = v;
    w = w.replace(RE_W, '$1' + NB);
    w = w.replace(/ \u00B7 /g, NB + NB + '\u00B7' + NB + ' ');
    w = w.replace(/(\d) \u2192 (\d)/g, '$1' + NB + '\u2192' + NB + '$2');
    w = w.replace(/(\d) (?=[A-Za-z])/g, '$1' + NB);   // число со словом: «21 days», «150 countries»
    return w;
  }
  function fix(n) { var v = n.nodeValue, w = /\S/.test(v) ? spaces(v) : v; if (w !== v) { done.push([n, v]); n.nodeValue = w; } }
  function scan() {
    if (!active) return;
    document.querySelectorAll(ROOTS).forEach(function (root) {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: function (t) { return t.parentElement && !t.parentElement.closest(SKIP) ? 1 : 3; }
      }), n, list = [];
      while ((n = walker.nextNode())) list.push(n);
      list.forEach(fix);
    });
    document.querySelectorAll(BLOCKS).forEach(tail);
  }
  function on() {
    if (document.documentElement.dataset.lmPage !== 'home' || active) return;
    active = true; scan(); timer = setInterval(scan, 2000);
    if (window.MutationObserver) {
      mo = new MutationObserver(function () { if (mo) { mo.disconnect(); scan(); observe(); } });
      observe();
    }
  }
  function observe() {
    document.querySelectorAll(ROOTS).forEach(function (r) { mo.observe(r, { subtree: true, childList: true, characterData: true }); });
  }
  function off() {
    active = false; clearInterval(timer); if (mo) { mo.disconnect(); mo = null; }
    for (var i = done.length - 1; i >= 0; i--) done[i][0].nodeValue = done[i][1];
    done = [];
  }
  window.LMEdit.E15 = {
    on: function () { if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 1200); }); else setTimeout(on, 400); },
    off: off,
    // подпись, которую E10 делит на слова для проявления: те же пробелы ставятся до деления, хвост — тоже, если он короткий
    glue: function (v, end) { v = spaces(v); return end ? v.replace(/ (\S{1,12})(\s*)$/, function (m, w, z) { return NB + w + z; }) : v; }
  };
})();
