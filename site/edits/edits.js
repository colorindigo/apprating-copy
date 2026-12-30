(function () {
  var EDITS = [{"id": "E01", "title": "Подписи над заголовками разделов и шагов: без номера (каталог: caps-eyebrow, section-numbers)", "file": "E01-section-labels.css", "js": "E01-section-labels.js", "v": 1797810013}, {"id": "E02", "title": "Шапка и баннер куки: тень в тон сайта и размытая, без рамки поверх тени (каталог: gray-shadow, double-edge)", "file": "E02-header-cookie-shadow.css", "v": 1798113436}, {"id": "E03", "title": "Кнопки при наведении: звезда из-под курсора раскрывается на всю кнопку, кнопка чуть подрастает", "file": "E03-button-hovers.css", "js": "E03-button-hovers.js", "v": 1797954169}, {"id": "E04", "title": "Карточки, которые не нажимаются, — без тени и без второго края (каталог: gray-shadow, gradient-glow, double-edge)", "file": "E04-cards-no-shadow.css", "v": 1797809817}, {"id": "E05", "title": "Вопросы: линия под каждым вопросом, при наведении остальные гаснут, плюс поворачивается в минус", "file": "E05-faq-hover.css", "v": 1797809980}, {"id": "E06", "title": "Номера у вопросов и у карточек «Ratings that moved» (каталог: section-numbers)", "file": "E06-numbers.css", "v": 1797809938}, {"id": "E07", "title": "Скругления — сквирклом: кнопки, плашки, карточки, панели", "file": "E07-squircle.css", "v": 1798113170}, {"id": "E08", "title": "Бесконечное движение: плашки вокруг телефона и чипы стран больше не покачиваются (каталог: motion-for-show)", "file": "E08-endless-motion.css", "v": 1797860495}, {"id": "E09", "title": "Текст под заголовками — на ступень спокойнее заголовка", "file": "E09-body-tone.css", "v": 1797809975}, {"id": "E10", "title": "Заголовки разделов собираются от прокрутки: буквы поднимаются из-под строки", "file": "E10-headings-on-scroll.css", "js": "E10-headings-on-scroll.js", "v": 1798554188}, {"id": "E11", "title": "Страны: плашка под мышью растёт и раздвигает соседей", "file": "E11-country-chips.css", "js": "E11-country-chips.js", "v": 1798629194}, {"id": "E12", "title": "«We bring people who install your app»: три факта через точку, без галочек и без плашек", "file": "E12-facts-dots.css", "v": 1798116114}, {"id": "E13", "title": "«How we get it done»: интерфейс в примере — все контролы одной высоты, без второго края, три слайда одной высоты без пустых полей (каталог: double-edge)", "file": "E13-platform-mock.css", "js": "E13-platform-mock.js", "v": 1797860730}, {"id": "E14", "title": "«We bring people who install your app»: пять шагов — карточки с номером, стрелкой и контурной иконкой", "file": "E14-step-cards.css", "js": "E14-step-cards.js", "v": 1798632243}, {"id": "E15", "title": "Переносы строк: без одного слова в последней строке и без предлога в конце строки", "file": "E15-text-wrap.css", "js": "E15-text-wrap.js", "v": 1798544309}, {"id": "E16", "title": "Первый экран: два 3D-телефона, части экранов вылетают в перспективе, отзывы приходят прямо в телефон", "file": "E16-phone-3d.css", "js": "E16-phone-3d.js", "v": 1798633934}, {"id": "E17", "title": "Заголовки — Helvetica Neue Bold вместо Bricolage Grotesque", "file": "E17-headings-font.css", "v": 1797934706}, {"id": "E18", "title": "Меню на всю ширину контента", "file": "E18-header-width.css", "v": 1797935686}, {"id": "E19", "title": "Первый экран: белый полукруг убран, на фоне — волны из логотипа", "file": "E19-hero-waves.css", "js": "E19-hero-waves.js", "v": 1798633862}, {"id": "E20", "title": "Флаги стран: круги больше не срезаны снизу", "file": "E20-flags.css", "v": 1797946279}, {"id": "E21", "title": "Иконка приложения «Your app»: буква A на фиолетовом, как на rankforge; экран приложения — в её цветах", "file": "E21-app-icon.css", "v": 1798622358}, {"id": "E22", "title": "Первый экран, второй вариант: текст слева, два телефона справа целиком, тень на полу, фон однотонный", "file": "E22-hero-split.css", "js": "E22-hero-split.js", "v": 1798633862}, {"id": "E23", "title": "Первый экран: строка «App Store · флаги · in up to 150 countries» без подложки", "file": "E23-store-row.css", "v": 1798633862}, {"id": "E24", "title": "Телефоны первого экрана: поза с картинки владельца", "file": "E24-phones-pose.css", "js": "E24-phones-pose.js", "v": 1798633862}, {"id": "E25", "title": "Разделы: короткие названия над заголовками, те же названия в меню шапки", "file": "E25-section-names-menu.css", "js": "E25-section-names-menu.js", "v": 1798631344}, {"id": "E26", "title": "«Three situations where the rating is the thing in the way»: иконка в каждой карточке", "file": "E26-case-icons.css", "v": 1798630184}, {"id": "E27", "title": "«Three situations…»: все карточки бледные, под курсором карточка плавно заливается фиолетовым, растёт и даёт тень", "file": "E27-tile-hover.css", "js": "E27-tile-hover.js", "v": 1798630220}, {"id": "E28", "title": "Первый экран, фон: белый, из-за телефонов расходится фиолетовая вспышка с диагональными полосами", "file": "E28-hero-flash.css", "js": "E28-hero-flash.js", "v": 1798633862}, {"id": "E29", "title": "Иконки Use cases, вариант «Объём»", "file": "E29-case-icons-solid.css", "v": 1798632466}, {"id": "E30", "title": "Иконки Use cases, вариант «Слои»", "file": "E30-case-icons-sheets.css", "v": 1798632466}, {"id": "E31", "title": "Иконки Use cases, вариант «Плитки»", "file": "E31-case-icons-tiles.css", "v": 1798632466}, {"id": "E32", "title": "Один тёмный тон: тексты, подписи и примеры — в navy заголовков, без нейтрального чёрного и серого", "file": "E32-one-ink.css", "v": 1798113170}, {"id": "E33", "title": "«Your app deserves 5 stars»: заголовки шести карточек на одной высоте и в две строки", "file": "E33-why-us-titles.css", "v": 1798113170}, {"id": "E34", "title": "Отзывы: два бегущих ряда карточек, края растворяются", "file": "E34-reviews-rows.css", "js": "E34-reviews-rows.js", "v": 1798630898}, {"id": "E35", "title": "Примеры интерфейса: флаг и иконки приложений вместо пустых квадратов", "file": "E35-mock-pictures.css", "v": 1798113170}, {"id": "E36", "title": "Баннер куки — в цветах сайта", "file": "E36-cookie-banner.css", "v": 1798113459}, {"id": "E37", "title": "Поля и левый край: всё начинается с одной линии", "file": "E37-edges.css", "v": 1798116199}, {"id": "E38", "title": "Финальный блок: из белого вырастает огромная звезда и заливает весь блок", "file": "E38-final-star.css", "js": "E38-final-star.js", "v": 1798631691}, {"id": "E39", "title": "«How we get it done»: страница плавно темнеет от прокрутки, без линии между разделами", "file": "E39-ground-fade.css", "js": "E39-ground-fade.js", "v": 1798628861}, {"id": "E40", "title": "«How we get it done»: шаги — раскрывающийся список справа от картинки, вместе с прогрессом", "file": "E40-process-accordion.css", "js": "E40-process-accordion.js", "v": 1798626224}, {"id": "E41", "title": "Подвал, вариант «Белый со звёздами»: карта разделов, огромное название и свет за курсором", "file": "E41-footer.css", "js": "E41-footer.js", "v": 1798128001}, {"id": "E42", "title": "Подвал, вариант «Чёрный»: внизу фиолетовая полоса с огромным названием", "file": "E42-footer-dark.css", "js": "E42-footer-dark.js", "v": 1798632477}, {"id": "E43", "title": "Our managers: портреты вместо квадратов, подписи плашками на фото, текст о команде, живое зерно", "file": "E43-team-portraits.css", "js": "E43-team-portraits.js", "v": 1798629551}, {"id": "E44", "title": "«Ratings that moved»: три приложения по очереди на одном месте, рейтинг растёт на глазах", "file": "E44-ratings-grow.css", "js": "E44-ratings-grow.js", "v": 1798627088}, {"id": "E45", "title": "Impact: панель со сравнением двух приложений — без обводки, с мягкой тенью", "file": "E45-impact-shadow.css", "v": 1798624885}, {"id": "E46", "title": "«Your app deserves 5 stars»: пять плашек в один ряд, на разной высоте", "file": "E46-why-us-plates.css", "js": "E46-why-us-plates.js", "v": 1798631089}, {"id": "E47", "title": "Impact: две карточки приложений — в стиле остальной страницы", "file": "E47-impact-panel.css", "v": 1798626191}, {"id": "E48", "title": "Process: панель примера без светлой подложки; на светлом фоне — тень, как у панели Impact", "file": "E48-process-panel.css", "v": 1798629082}], VARS = [{"name": "Фон", "key": "hero-bg", "default": "", "base": "E19", "items": [["", "Прежний"], ["E28", "Вспышка"]]}, {"name": "Телефоны", "key": "phones", "default": "", "base": "E16", "items": [["", "Параллельно"], ["E24", "Как на картинке"]]}, {"name": "Первый экран", "key": "hero-layout", "default": "", "base": "E16", "items": [["", "По центру"], ["E22", "Текст слева"]]}, {"name": "Иконки", "key": "case-icons", "default": "E31", "items": [["E29", "Объём"], ["E30", "Слои"], ["E31", "Плитки"], ["", "Прежние"]]}, {"name": "Подвал", "key": "footer", "default": "E42", "items": [["E42", "Чёрный"], ["E41", "Белый со звёздами"], ["", "Прежний"]]}].filter(function (g) { return g.items.length; }), VIDS = [], allOff = false;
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
