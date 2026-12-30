// «Где встречается» для пакета правок: каждый селектор каждой правки считается по разметке всех снятых страниц.
// Запуск в браузере на копии (http://localhost:4187/): eval(await (await fetch('/apprating-copy/edits/_where.js')).text())
// → JSON { E01: { "селектор": { "/": 10, "/about": 0, … } }, …, _hash: { E01: отпечаток правил } };
// сохраняется в site/edits/_where.json.
// Разметка — то, что отдал сервер (до гидрации React), поэтому то, что рисует только скрипт, сюда не попадает.
(async function () {
  var PAGES = { '/': '/apprating-copy/index.html', '/apprating-copy/legal/cookie': '/apprating-copy/legal/cookie/index.html',
    '/apprating-copy/legal/privacy': '/apprating-copy/legal/privacy/index.html', '/apprating-copy/legal/terms': '/apprating-copy/legal/terms/index.html' };
  // правки со скриптом: что именно они трогают (тот же отбор, что в самих скриптах)
  var JS = {
    E01: ['main p.ar-stack-eyebrow', 'main p.ar-rail-step-eyebrow'],
    E03: ['a.btn, button.btn'],
    E10: ['main h2.ar-display', 'main h2.ar-cta-title > span.block', 'main p.ar-stack-eyebrow'],
    E11: ['main li.country-chip'],
    E13: ['main .ar-rail-card .font-mono'],
    E14: ['main .ar-flow-num'],
    E38: ['main .ar-cta', 'main .ar-cta .btn'],
    E39: ['main > .ar-rail-section', '.theme-apprating'],
    E40: ['main .ar-rail-outer .ar-rail-step'],
    E41: ['footer.bg-bg', '.arU__in'],
    E42: ['footer.bg-bg', '.arV__in', '.arV__band'],
    E43: ['.ar-team-grid .ar-head', '.ar-team-card'],
    E44: ['main .ar-stack-grid', 'main .ar-stack .ar-card'],
    E15: ['main p', 'main h3', 'main li', 'main .faq-body', 'body > div footer p'],
    E16: ['.ar-stage .ar-scene', '.ar-stage .ar-phone', '.ar-stage .ar-feed']
  };
  var docs = {};
  for (var p in PAGES) {
    var html = await (await fetch(PAGES[p] + '?w=' + Date.now())).text();
    docs[p] = new DOMParser().parseFromString(html, 'text/html');
  }
  var files = Array.from(document.querySelectorAll('link[href*="/apprating-copy/edits/E"]')).map(function (l) { return l.getAttribute('href').split('?')[0]; });
  function norm(sel) {
    return sel.replace(/\[data-lm-page="[\w-]+"\]\s*/g, '')
      .replace(/body(\.header-light|:not\(\.header-light\)|\.header-top)/g, 'body')
      .replace(/::?(before|after|placeholder|details-content)/g, '')
      .replace(/:has\(> :hover\)/g, '')
      .replace(/:not\(:(hover|focus-visible|focus|active)\)/g, '')
      .replace(/:(hover|focus-visible|focus|active)\b/g, '')
      .trim();
  }
  function walk(rules, out) {
    Array.from(rules).forEach(function (r) {
      if (r.cssRules && !r.selectorText) return walk(r.cssRules, out);
      if (!r.selectorText) return;
      r.selectorText.split(/,(?![^(]*\))/).forEach(function (s) {
        var n = norm(s); if (!n || n === ':root' || /^html\b/.test(n)) return;
        if (/\.ar[A-Z]|#lmEd/.test(n)) return;   // служебная разметка копии — в проде её нет
        if (out.indexOf(n) < 0) out.push(n);
      });
    });
    return out;
  }
  var res = {};
  for (var i = 0; i < files.length; i++) {
    var id = files[i].match(/E\d+/)[0];
    var css = await (await fetch(files[i] + '?w=' + Date.now())).text();
    var bare = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim(), h = 0;
    for (var k = 0; k < bare.length; k++) h = (h * 31 + bare.charCodeAt(k)) | 0;
    (res._hash = res._hash || {})[id] = h;   // отпечаток правил: handoff.py сверяет его с файлами
    var sh = new CSSStyleSheet(); sh.replaceSync(css);
    var sels = walk(sh.cssRules, []).concat(JS[id] || []);
    res[id] = res[id] || {};
    sels.forEach(function (s) {
      var row = {};
      for (var p in docs) { try { row[p] = docs[p].querySelectorAll(s).length; } catch (e) { row[p] = 'ошибка селектора'; } }
      res[id][s] = row;
    });
  }
  return JSON.stringify(res);
})();
