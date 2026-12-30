"""Собирает панель правок для копии и подключает её к страницам.

Запуск:  python3 -I tools/edits.py            (из папки apprating-copy)

- Каждый файл site/edits/E??-*.css — одна правка. Первая строка комментария — её название
  (« · » делит номер и суть), остальное — где и почему; оттуда же собирается md для Полины.
- Пишет site/edits/edits.js: подключает все правки и рисует кнопку «Настройки» в левом нижнем углу.
- За кнопкой — варианты одного места (VARIANTS, групп может быть несколько), включаются по одному, выбор помнится в браузере.
  Списка правок с галками нет: владелец 30.12 — «убери из правок галки, это не нужно, а настройки скрой в этой же кнопке».
- Клавиша E показывает страницу, как было, и обратно; до перезагрузки, не запоминается.
- Подключает edits.js ко всем страницам site/ (один раз).
"""
import glob
import json
import os
import re

# варианты одного места: включён ровно один; пустой номер — как было на сайте
# default — вариант по умолчанию
# items пустой — переключатель не показывается. Пример с rankforge:
# {"name": "Фон", "key": "hero-bg", "default": "E39", "items": [["E36", "Дым"], ["E39", "Поле"], ["", "Шары"]]}
VARIANTS = [
    {"name": "Фон", "key": "hero-bg", "default": "", "base": "E19", "items": [["", "Прежний"], ["E28", "Вспышка"]]},
    {"name": "Телефоны", "key": "phones", "default": "", "base": "E16", "items": [["", "Параллельно"], ["E24", "Как на картинке"]]},
    {"name": "Первый экран", "key": "hero-layout", "default": "", "base": "E16", "items": [["", "По центру"], ["E22", "Текст слева"]]},
    {"name": "Иконки", "key": "case-icons", "default": "E31", "items": [["E29", "Объём"], ["E30", "Слои"], ["E31", "Плитки"], ["", "Прежние"]]},
    {"name": "Подвал", "key": "footer", "default": "E42", "items": [["E42", "Чёрный"], ["E41", "Белый со звёздами"], ["", "Прежний"]]},
]

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")

# сцена телефонов (E16) — цепочка из пяти шагов: каждый файл просит следующий. Главная просит их сразу все, из шапки
PRELOAD = ["scene.js", "screens.js", "vpn.js", "floor.js", "metal.js", "vendor/three.module.js", "vendor/three.core.js",
           "vendor/GLTFLoader.js", "vendor/BufferGeometryUtils.js", "vendor/SkeletonUtils.js"]

JS = r"""(function () {
  var EDITS = __EDITS__, VARS = __VARIANTS__.filter(function (g) { return g.items.length; }), VIDS = [], allOff = false;
  var base = document.currentScript.src.replace(/edits\.js.*$/, '');
  var off = {};                        // какие правки сейчас выключены: невыбранные варианты, а по клавише E — все
  try { localStorage.removeItem('ar-copy-edits-off'); } catch (e) {}   // прежний список галок
  // выбор помнится вместе с умолчанием, при котором сделан: «E36@E39». Сменилось умолчание — все видят новое, пока не выберут сами
  VARS.forEach(function (g) {
    g.store = 'ar-copy-' + g.key; g.ids = g.items.map(function (x) { return x[0]; }).filter(Boolean); VIDS = VIDS.concat(g.ids);
    g.def = g.default != null ? g.default : g.items[0][0];
    try { g.pick = (localStorage.getItem(g.store) || '').split('@'); g.pick = g.pick[1] === g.def ? g.pick[0] : null; } catch (e) { g.pick = null; }
    if (!g.items.some(function (x) { return x[0] === g.pick; })) g.pick = g.def;
  });
  function groupOf(id) { return VARS.filter(function (g) { return g.ids.indexOf(id) >= 0; })[0]; }
  function picked(id) { var g = groupOf(id); return !g || g.pick === id; }
  EDITS.forEach(function (ed) { off[ed.id] = !picked(ed.id); });
  var links = {};
  // парный скрипт правки регистрирует window.LMEdit[id] = {on, off}: меняет разметку, которую не сделать стилем
  // разметку правят только после запуска React: тронуть её раньше — он не узнает страницу (ошибка 418), соберёт её заново и
  // сотрёт все правки разом. early — для правок, которые ставят только метку на <html>
  var alive = false, queue = [], tries = 0;
  var wake = setInterval(function () {
    var last = document.readyState !== 'loading' && (document.querySelector('footer') || document.querySelector('main'));
    if (!(last && Object.keys(last).some(function (k) { return k.indexOf('__reactFiber') === 0; })) && ++tries < 200) return;
    clearInterval(wake); setTimeout(function () { alive = true; queue.splice(0).forEach(function (f) { f(); }); }, 120);
  }, 50);
  function js(id, state) {
    var h = window.LMEdit && window.LMEdit[id]; if (!h) return;
    if (!state) return h.off();
    if (alive || h.early) return h.on();
    queue.push(function () { if (!off[id]) h.on(); });
  }
  EDITS.forEach(function (ed) {
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = base + ed.file + '?v=' + ed.v; l.disabled = !!off[ed.id];
    l.blocking = 'render';   // страница не рисуется, пока правки не загрузились: иначе при обновлении мелькает старый вид
    document.head.appendChild(l); links[ed.id] = l;
    if (ed.js) {
      var s = document.createElement('script'); s.src = base + ed.js + '?v=' + ed.v;
      s.onload = function () { js(ed.id, !off[ed.id]); };
      document.head.appendChild(s);
    }
  });
  var css = '#lmEd{position:fixed;left:16px;bottom:16px;z-index:2147483647;font:13px/1.35 -apple-system,system-ui,sans-serif;color:#fff}'
    + 'body:has([data-optout-banner]) #lmEd{bottom:calc(var(--cookie,64px) + 28px)}'
    + '#lmEd button{all:unset;box-sizing:border-box;cursor:pointer;color:#fff;border-radius:999px;white-space:nowrap}#lmEd button:focus-visible{outline:2px solid #CAABFD;outline-offset:2px}'
    + '#lmEd .b{background:#16151D;padding:8px 14px}'
    + '#lmEd .p{display:none;position:absolute;left:0;bottom:calc(100% + 8px);width:max-content;max-width:calc(100vw - 32px);box-sizing:border-box;max-height:calc(100vh - 140px);overflow:auto;background:#16151D;border-radius:24px;padding:12px 12px 14px 18px}'
    + '#lmEd.open .p{display:grid;gap:4px}'
    + '#lmEd .v{display:grid;grid-template-columns:104px 1fr;align-items:center}#lmEd .v i,#lmEd .n{font-style:normal;color:#A19FB0}'
    + '#lmEd .g{display:flex;gap:2px}#lmEd .g button{padding:6px 12px}#lmEd .g button[aria-pressed=true]{background:#3A3748}#lmEd .n{margin-top:6px}'
    + '@media(max-width:700px){#lmEd{bottom:96px}#lmEd .p{padding:14px;gap:10px}#lmEd .v{grid-template-columns:1fr;gap:4px}#lmEd .v i{padding-left:12px}#lmEd .g{flex-wrap:wrap}#lmEd .n{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var box = document.createElement('div'), p = document.createElement('div'), btn = document.createElement('button'); box.id = 'lmEd'; p.className = 'p'; p.id = 'lmEdP';
  btn.className = 'b'; btn.type = 'button'; btn.setAttribute('aria-controls', p.id);
  function show() {
    btn.textContent = allOff ? 'Как было · E' : 'Настройки';
    VARS.forEach(function (g) { [].forEach.call(g.el.children, function (b) { b.setAttribute('aria-pressed', String(!allOff && b.dataset.id === g.pick)); }); });
  }
  function set(id, state) { if (!off[id] === state) return; off[id] = !state; links[id].disabled = !state; js(id, state); }
  // сначала гаснет прежнее, потом включается выбранное
  function all(on) { allOff = !on; EDITS.forEach(function (x) { if (!(on && picked(x.id))) set(x.id, false); }); if (on) EDITS.forEach(function (x) { if (picked(x.id)) set(x.id, true); }); show(); }
  function choose(g, id) { g.pick = id; try { localStorage.setItem(g.store, id + '@' + g.def); } catch (e) {} all(true); }
  function open(on) { box.classList.toggle('open', on); btn.setAttribute('aria-expanded', String(on)); }
  VARS.forEach(function (g) {
    var v = document.createElement('div'), t = document.createElement('i'); g.el = document.createElement('div'); v.className = 'v'; g.el.className = 'g'; t.textContent = g.name;
    g.items.forEach(function (x) { var b = document.createElement('button'); b.type = 'button'; b.textContent = x[1]; b.dataset.id = x[0]; b.onclick = function () { choose(g, x[0]); }; g.el.appendChild(b); });
    v.appendChild(t); v.appendChild(g.el); p.appendChild(v);
  });
  var note = document.createElement('div'); note.className = 'n'; note.textContent = 'Клавиша E — как было до правок и обратно'; p.appendChild(note);
  btn.onclick = function () { open(!box.classList.contains('open')); };
  box.appendChild(p); box.appendChild(btn); show(); open(false);
  // настройки касаются только главной
  function mount() { if (document.documentElement.dataset.lmPage === 'home' && VARS.length) document.body.appendChild(box); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  document.addEventListener('pointerdown', function (e) { if (!box.contains(e.target)) open(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') return open(false);
    if (e.metaKey || e.ctrlKey || e.altKey || !/^[eу]$/i.test(e.key) || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    all(allOff);
  });
})();
"""


def main():
    edits = []
    for f in sorted(glob.glob(os.path.join(ROOT, "edits", "E*.css"))):
        first = open(f, encoding="utf-8").read().split("\n", 1)[0]
        m = re.match(r"/\*\s*(E\d+)\s*·\s*(.+?)\s*(\*/)?$", first)
        if not m:
            raise SystemExit(f"STOP: у {os.path.basename(f)} нет строки «/* E?? · название»")
        entry = {"id": m.group(1), "title": m.group(2), "file": os.path.basename(f)}
        # метка версии: локальный сервер не запрещает кэш, без неё браузер держит старую правку
        stamp = [os.path.getmtime(f)]
        if os.path.exists(f[:-4] + ".js"):
            entry["js"] = os.path.basename(f[:-4] + ".js")
            stamp.append(os.path.getmtime(f[:-4] + ".js"))
        lib = os.path.join(ROOT, "edits", "lm-tiles.js")
        if os.path.exists(lib):
            stamp.append(os.path.getmtime(lib))
        entry["v"] = int(max(stamp))
        edits.append(entry)
    with open(os.path.join(ROOT, "edits", "edits.js"), "w", encoding="utf-8") as out:
        out.write(JS.replace("__EDITS__", json.dumps(edits, ensure_ascii=False)).replace("__VARIANTS__", json.dumps(VARIANTS, ensure_ascii=False)))
    pages = glob.glob(os.path.join(ROOT, "**", "index.html"), recursive=True)
    build = int(max([e["v"] for e in edits] + [os.path.getmtime(os.path.join(ROOT, "edits", "edits.js"))]))
    added = 0
    for page in pages:
        html = open(page, encoding="utf-8").read()
        # метка страницы для правок, которые действуют не на всём сайте
        rel = os.path.dirname(os.path.relpath(page, ROOT))
        name = rel.replace(os.sep, "-") if rel else "home"
        if "data-lm-page=" not in html:
            html = re.sub(r"<html\b", f"<html data-lm-page=\"{name}\"", html, count=1)
            open(page, "w", encoding="utf-8").write(html)
        # панель подключается с меткой сборки: иначе браузер держит старый edits.js со старыми версиями правок
        depth = os.path.relpath(page, ROOT).count(os.sep)
        tag = f"<script src=\"{'../' * depth}edits/edits.js?v={build}\"></script>"
        if name == "home":
            tag += "".join(f"<link data-ar-pre rel=\"modulepreload\" href=\"edits/phone3d/{p}\">" for p in PRELOAD)
            tag += "<link data-ar-pre rel=\"preload\" as=\"fetch\" crossorigin href=\"edits/phone3d/phone.glb\">"
        if "edits/edits.js" in html:
            html = re.sub(r"<script src=\"[./]*edits/edits\.js(\?v=\d+)?\"></script>(?:<link data-ar-pre[^>]*>)*", tag, html)
        else:
            html = html.replace("</head>", tag + "</head>", 1)
            added += 1
        open(page, "w", encoding="utf-8").write(html)
    print("правок", len(edits), "· страниц", len(pages), "· подключено сейчас", added)


if __name__ == "__main__":
    main()
