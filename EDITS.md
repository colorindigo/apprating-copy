# apprating.agency · правки оформления · главная

Статус: **черновик** · 30.12.2026 · правок: 48 (E01, E02, E03, E04, E05, E06, E07, E08, E09, E10, E11, E12, E13, E14, E15, E16, E17, E18, E19, E20, E21, E22, E23, E24, E25, E26, E27, E28, E29, E30, E31, E32, E33, E34, E35, E36, E37, E38, E39, E40, E41, E42, E43, E44, E45, E46, E47, E48)

Проход — по главной странице, по каталогу признаков шаблонного оформления 0.4. Правки примерены только на главной. Но в исходнике они правят компоненты и общие стили, поэтому могут задеть и юридические страницы. Насколько — видно в таблице «Где встречается» у каждой правки: четыре снятые страницы (главная, /legal/cookie, /legal/privacy, /legal/terms). Если правку на других страницах пока не хочется, её можно ограничить главной.

Копия для примерки: папка `apprating-copy`, запуск `python3 -I tools/serve.py 4187`, затем http://localhost:4187/. Копия живая: страница прода со скриптами сайта, недостающее докачивается с прода. В левом нижнем углу — панель «Правки»: каждая включается и выключается, клавиша E — все сразу.

Классы ниже — из исходника как есть, их можно найти поиском по проекту. `[data-lm-page="home"]` в копии ограничивает правку главной; в «Что поменять» он уже снят.

Тексты сайта не переписывались. Где правка меняет написание или убирает подпись, это сказано в самой правке.

Кривые анимаций — пара владельца: появление `cubic-bezier(0.72, 0, 0, 1)`, уход `cubic-bezier(1, 0, 0.28, 1)`; в проекте — две переменные, а не числа в каждом правиле.

**Файлы из копии** — правкам ниже нужно не только CSS (пути от `apprating-copy/site/`, они же в архиве):

- E01 · `edits/E01-section-labels.js` — какие подписи теряют номер; стили подписей не меняются
- E03 · `edits/E03-button-hovers.js` — образец разметки кнопки: слой заливки, надпись со стрелкой и их копия на заливке наведения; как выбирается цвет наведения на светлом и тёмном фоне; там же ещё четыре механики на выбор
- E10 · `edits/E10-headings-on-scroll.js` — ход заголовков от прокрутки: разбивка на слова и буквы, кернинг, маска буквы, увеличение, расчёт состояния по месту заголовка в окне; библиотек не нужно
- E11 · `edits/E11-country-chips.js` — плашки стран под мышью: рост, толчок соседей, движение по кадрам; библиотек не нужно
- E13 · `edits/E13-platform-mock.js` — подпись «RATING ON» → «Rating on» в примере «New campaign»; стили примера — в CSS
- E14 · `edits/E14-step-cards.js` — какой узел теряет косую черту после номера шага, проявление ряда, движение иконок, стрелок и галочки под курсором; стили — в CSS
- E14 · `edits/icons/step-find.svg` — шаг 1, поиск приложения
- E14 · `edits/icons/step-install.svg` — шаг 2, установка
- E14 · `edits/icons/step-open.svg` — шаг 3, приложение на экране
- E14 · `edits/icons/step-rate.svg` — шаг 4, звезда
- E14 · `edits/icons/step-grow.svg` — шаг 5, график вверх
- E14 · `edits/icons/step-next.svg` — стрелка к следующему шагу
- E14 · `edits/icons/step-done.svg` — галочка у последнего шага
- E34 · `edits/E34-reviews-rows.js` — два ряда отзывов: какие слова куда идут, повторы набора, заезд карточек по дуге от прокрутки; бег рядов — в CSS, библиотек не нужно
- E38 · `edits/E38-final-star.js` — звезда финального блока: форма, ход от прокрутки, слои внутри, раскрытие плашки на всю ширину, звёзды при наведении на кнопку; библиотек не нужно
- E39 · `edits/E39-ground-fade.js` — фон страницы от прокрутки: где начинается и кончается ход, путь цвета, когда тексты меняют цвет; библиотек не нужно
- E40 · `edits/E40-process-accordion.js` — шаги Process: заполнение линии, автоход, общая высота описаний, щелчок и клавиатура; библиотек не нужно
- E40 · `edits/icons/rail-star-line.svg` — звезда следующего шага, контур
- E40 · `edits/icons/rail-star-fill.svg` — звезда текущего и пройденного шага
- E41 · `edits/E41-footer.js` — подвал: собирает разметку из прежних текстов и ссылок, свет за курсором; библиотек не нужно
- E41 · `edits/icons/star-tile.svg` — плитка россыпи: две звезды, 14 × 14 px
- E42 · `edits/E42-footer-dark.js` — чёрный подвал: собирает разметку из прежних текстов и ссылок, полоса внизу от прокрутки: одна звезда слева заливает её фиолетовым вправо, буквы названия поднимаются; смена стрелки под курсором
- E43 · `edits/E43-team-portraits.js` — раздел Team: абзац, зерно (плитку рисует сам, картинок не нужно), дыхание фото под курсором, контур подписи: имя и должность одной фигурой
- E43 · `brand/apprating/team/veronica-portrait.webp` — новый портрет, временный
- E43 · `brand/apprating/team/christina-portrait.webp` — новый портрет, временный
- E44 · `edits/E44-ratings-grow.js` — раздел Results: рост и смена карточек от прокрутки, число, мелкие звёзды, дни, фон из пяти звёзд; библиотек не нужно
- E44 · `edits/icons/rail-star-fill.svg` — форма звезды рейтинга, та же, что у шагов Process
- E46 · `edits/E46-why-us-plates.js` — раздел Why us: пять плашек, их сдвиг по высоте, звёзды с номерами и фоновые иконки от прокрутки; рост и более толстая линия иконки под курсором
- E15 · `edits/E15-text-wrap.js` — какие пробелы становятся неразрывными: служебные слова, разделитель «·», стрелка между числами; что пропускается
- E16 · `edits/E16-phone-3d.js` — как сцена подключается: динамический импорт после загрузки, плоский телефон до первого кадра и как запасной вид
- E16 · `edits/phone3d/scene.js` — сцена пары: корпуса, поза, наклон за курсором, матрица для живых экранов, данные ленты и рейтинга
- E16 · `edits/phone3d/screens.js` — вёрстка двух экранов: страница приложения (ход Get) и отзывы, приход нового отзыва
- E16 · `edits/phone3d/vpn.js` — кнопка VPN на первом скриншоте: кольцо подключения, заливка экрана, свет под кнопкой, выключение; svg, библиотек не нужно
- E16 · `edits/phone3d/phone.glb` — модель телефона: рамка с кнопками и стекло
- E16 · `edits/phone3d/metal.js` — материал корпуса: серый титан с фиолетовым тоном, блики вдоль боков, антенны, кнопки, разъём
- E22 · `edits/phone3d/floor.js` — тень телефонов на полу: шейдер, направление света, наклон пола
- E24 · `edits/E24-phones-pose.js` — метка data-ar-phones на <html>: какая из двух поз телефонов показана
- E25 · `edits/E25-section-names-menu.js` — новые подписи разделов, якоря, меню шапки, подсветка текущего раздела
- E26 · `edits/icons/case-ads.svg` — иконка карточки You are buying ads
- E26 · `edits/icons/case-rating.svg` — иконка карточки Organic ratings turned negative
- E26 · `edits/icons/case-launch.svg` — иконка карточки The app has just launched
- E29 · `edits/icons/iso-solid-ads.svg` — вариант «Объём»: иконка карточки You are buying ads
- E29 · `edits/icons/iso-solid-ads-on.svg` — вариант «Объём»: иконка карточки You are buying ads, белая — под курсором
- E29 · `edits/icons/iso-solid-rating.svg` — вариант «Объём»: иконка карточки Organic ratings turned negative
- E29 · `edits/icons/iso-solid-rating-on.svg` — вариант «Объём»: иконка карточки Organic ratings turned negative, белая — под курсором
- E29 · `edits/icons/iso-solid-launch.svg` — вариант «Объём»: иконка карточки The app has just launched
- E29 · `edits/icons/iso-solid-launch-on.svg` — вариант «Объём»: иконка карточки The app has just launched, белая — под курсором
- E30 · `edits/icons/iso-sheets-ads.svg` — вариант «Слои»: иконка карточки You are buying ads
- E30 · `edits/icons/iso-sheets-ads-on.svg` — вариант «Слои»: иконка карточки You are buying ads, белая — под курсором
- E30 · `edits/icons/iso-sheets-rating.svg` — вариант «Слои»: иконка карточки Organic ratings turned negative
- E30 · `edits/icons/iso-sheets-rating-on.svg` — вариант «Слои»: иконка карточки Organic ratings turned negative, белая — под курсором
- E30 · `edits/icons/iso-sheets-launch.svg` — вариант «Слои»: иконка карточки The app has just launched
- E30 · `edits/icons/iso-sheets-launch-on.svg` — вариант «Слои»: иконка карточки The app has just launched, белая — под курсором
- E31 · `edits/icons/iso-tiles-ads.svg` — вариант «Плитки»: иконка карточки You are buying ads
- E31 · `edits/icons/iso-tiles-ads-on.svg` — вариант «Плитки»: иконка карточки You are buying ads, белая — под курсором
- E31 · `edits/icons/iso-tiles-rating.svg` — вариант «Плитки»: иконка карточки Organic ratings turned negative
- E31 · `edits/icons/iso-tiles-rating-on.svg` — вариант «Плитки»: иконка карточки Organic ratings turned negative, белая — под курсором
- E31 · `edits/icons/iso-tiles-launch.svg` — вариант «Плитки»: иконка карточки The app has just launched
- E31 · `edits/icons/iso-tiles-launch-on.svg` — вариант «Плитки»: иконка карточки The app has just launched, белая — под курсором
- E27 · `edits/E27-tile-hover.js` — заливка, рост и тень карточки под мышью
- E28 · `edits/E28-hero-flash.js` — вспышка на белом фоне: шейдер, цвет трёх слоёв, цикл, приглушение под текстом, остановка вне экрана
- E21 · `edits/icons/you.svg` — иконка Your app вместо /mock/apps/you.webp
- E19 · `edits/E19-hero-waves.js` — волны из логотипа: контуры пяти холмов знака, рост и подъём волны, спад тона, полоски по гребням (набор пусков RUNS), вход и остановка вне экрана

## E01 · Подписи над заголовками разделов и шагов: без номера (каталог: caps-eyebrow, section-numbers)

Где: главная, 11 подписей над заголовками разделов — от «01 · WHAT WE DO» до «11 · GET STARTED», и 3 подписи шагов  
в «How we get it done» — «01 · SET UP», «02 · DELIVERY», «03 · RESULT».  
Было: «01 · WHAT WE DO».  
Стало: «WHAT WE DO» — название раздела капсом остаётся, номер и точка убраны.  
Решение владельца на rankforge 16.12.2026: «убрать 01, просто заголовок над заголовком». Там же записано: перенести те  
же решения на apprating.  
В исходнике: убрать номер и « · » из текста подписи — p.ar-stack-eyebrow над заголовком раздела и  
p.ar-rail-step-eyebrow над заголовком шага. Шрифт, капс, разрядка и отступы — как на проде, стили не меняются. В копии  
текст меняет парный скрипт E01-section-labels.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main p.ar-stack-eyebrow` | 12 | 0 | 0 | 0 |
| `main p.ar-rail-step-eyebrow` | 6 | 0 | 0 | 0 |

**Что поменять:** только текст, стили не трогать.

## E02 · Шапка и баннер куки: тень в тон сайта и размытая, без рамки поверх тени (каталог: gray-shadow, double-edge)

Где: главная — плашка шапки (ads-header-bar, видна на всей странице) и баннер куки внизу слева.  
Было:  
• шапка — рамка 1 px (navy 8 %) и две короткие тени (0 2px 6px, navy 6 % и 0 12px 32px, navy 10 %): у плашки два края;  
• баннер куки — рамка 1 px (белый 18 %) и стандартная серая тень shadow-lg (чёрный 10 %).  
Стало: рамки нет, тень одна — 0 30px 100px, плотность 20 %, цвет — смесь violet-500 60 % и navy-500 40 %. До 24.12 было  
0 24px 72px -16px, 26 %; владелец: «размывать чуть больше, но по игреку смещать ниже», его образец — Y 60, размытие 200  
для объекта 896 × 580, то есть сдвиг вниз — 0.3 размытия.  
Решения владельца на rankforge (14.12.2026): тень шапки «не должна быть серая … и более размытая», баннер куки — тем же  
токеном; 11.12.2026 на баннере куки: рамка вместе с тенью не нужна — край даёт тень. Геометрия теперь своя;  
на rankforge смесь с ink-900, здесь — с navy-500: тёмный тон apprating, им набраны заголовки.  
В исходнике: у .ads-header-bar и у баннера [data-optout-banner] убрать border, box-shadow — один токен тени плашки  
(рядом с --ar-shadow).

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `body > header .ads-header-bar` | 1 | 0 | 0 | 0 |
| `[data-optout-banner]` | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
:root {
  --ar-plate-shadow: 0 30px 100px 0 color-mix(in srgb, color-mix(in srgb, var(--color-violet-500) 60%, var(--color-navy-500)) 20%, transparent);
}
body > header .ads-header-bar {
  border-color: transparent !important;   /* ширина рамки остаётся — размер плашки не меняется */
  box-shadow: var(--ar-plate-shadow) !important;
}
[data-optout-banner] {
  border-color: transparent !important;
  box-shadow: var(--ar-plate-shadow) !important;
}
```

## E03 · Кнопки при наведении: звезда из-под курсора раскрывается на всю кнопку, кнопка чуть подрастает

Владелец 22.12: «нужно кнопки как-то иначе анимировать, не как на прошлом сайте, а то всё одинаковое будет». Прежний ход  
(заливка ↔ контур, надпись перекатывается) остаётся на lovemobile и rankforge.  
Из пяти вариантов он выбрал звезду: «звезда прикольная, но нужно размер менять чуть у кнопки, и задержка какая-то, когда  
звезда проявляется» — кнопка подрастает, ход звезды непрерывный. Приём заливки — Framer Marketplace, Wave Reveal Button и  
Dot Button; код свой.  
Где: главная, все кнопки:  
• шапка — «Grow my app»;  
• первый экран — «Grow my app»;  
• «Three situations…» — «I buy ads», «I got bad review», «My app just launched»;  
• «Our managers» — «Grow my app», «Book a demo»;  
• финальный блок — «Grow my app»;  
• «OK» в баннере куки.  
Было: фиолетовая — прозрачность 0.85 за 0.15 с; светлая «Book a demo» — смена фона за 0.15 с.  
Стало, при наведении:  
• под курсором сразу видна звезда (радиус 0.2 высоты кнопки) и одним ходом за 0.45 с раскрывается на всю кнопку;  
• углы звезды скруглены (владелец: «звезда должна быть скруглена на углах») на всём ходу: лучи на 0.14 её радиуса,  
впадины на 0.1 — форма звезды из раздела «How we get it done»;  
• кнопка вырастает на 5 % (0.4 с), соседи не сдвигаются;  
• цвет надписи и стрелки меняется ровно по краю звезды: под ней лежит вторая копия надписи;  
• стрелка уезжает вправо за край, надпись сдвигается на её место, новая стрелка входит слева; курсор ушёл — всё обратно  
(владелец: «на всех кнопках, где есть анимация и стрелка, при ховере стрелка уезжала вправо, текст тоже, а новая стрелка  
появлялась слева у текста, и обратно»). Ширина кнопки не меняется;  
• курсор ушёл — звезда за 0.32 с сворачивается в точке, где он вышел, кнопка возвращается к своему размеру.  
Цвет звезды: navy с белой надписью; на тёмном фоне белый с надписью navy. Фокус с клавиатуры — то же из середины кнопки.  
Кривые — пара владельца: наведение cubic-bezier(0.72, 0, 0, 1), уход cubic-bezier(1, 0, 0.28, 1).  
В исходнике: компонент Button рисует слой заливки, надпись со стрелкой и поверх — их копию aria-hidden на заливке  
наведения; копию открывает clip-path: polygon().

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `a.btn, button.btn` | 9 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
:root {
  --ar-in: cubic-bezier(0.72, 0, 0, 1);
  --ar-out: cubic-bezier(1, 0, 0.28, 1);
}
.arB { position: relative; isolation: isolate; opacity: 1 !important; }
.arB:not(.arB--read) { background-color: transparent !important; transition: transform 0.4s var(--ar-out) !important; }
.arB.is-h { transform: scale(1.05); transition-timing-function: var(--ar-in) !important; }   /* заливку рисует слой .arB__fill */
.arB.arB--read, .arB.arB--read *, .arB.arB--still, .arB.arB--still * { transition: none !important; }
.arB__fill, .arB__hot, .arB__edge { position: absolute; inset: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }
.arB__fill { z-index: 0; background: var(--arF); }
.arB > .arB__g, .arB > .arB__ar { position: relative; z-index: 1; }
.arB__g { white-space: nowrap; }
.arB__ar { display: block; flex: none; line-height: 0; }
/* стрелка: при наведении уезжает за правый край, надпись сдвигается на её место, новая входит слева; ушёл курсор — обратный ход */
.arB__al { position: absolute; top: 50%; right: calc(100% + var(--arG, 8px)); display: block; line-height: 0; translate: 0 -50%; transform: translateX(calc(-1 * var(--arP, 40px))); }
.arB__g { position: relative; }
.arB :is(.arB__g, .arB__ar, .arB__al) { transition: transform 0.42s var(--ar-out) -0.08s; }
.arB.is-h :is(.arB__g, .arB__ar, .arB__al) { transition: transform 0.5s var(--ar-in) -0.05s; }
.arB.is-h .arB__g { transform: translateX(var(--arD, 0)); }
.arB.is-h .arB__ar { transform: translateX(var(--arP, 0)); }
.arB.is-h .arB__al { transform: none; }
/* копия надписи на заливке наведения: те же отступы и шаг, что у кнопки */
.arB__hot { z-index: 2; display: flex; align-items: center; justify-content: center; gap: inherit; padding: inherit; background: var(--arHF); color: var(--arHL); clip-path: circle(0px at 50% 50%); }
.arB { overflow: hidden; }

@media (prefers-reduced-motion: reduce) {
  .arB, .arB * { transition-duration: 0.01s !important; transition-delay: 0s !important; }
}
```

## E04 · Карточки, которые не нажимаются, — без тени и без второго края (каталог: gray-shadow, gradient-glow, double-edge)

Решение владельца на rankforge 16.12.2026: «в блоках, которые не нажимаются, не нужно делать тень у карточек»; на  
lovemobile 01.12.2026: тени у карточек в покое нет, плашку от фона отделяет её цвет.  
Где: главная, 3 места; ни одна из этих карточек не ведёт по клику:  
• «How we get it done» — рамка примера справа (ar-rail-card), фиолетовое свечение 0 30px 80px, violet 30 % на тёмном  
разделе; примеры внутри рамки:  
— форма «New campaign»: рамка 1 px и тень 0 14px 30px, чернила 45 %;  
— «Rating request»: кольцо 0.5 px;  
• «Ratings that moved» — три карточки, которые при прокрутке ложатся стопкой (ar-card): две тени, 0 8px 32px и  
0 28px 120px, --ar-shadow 22 % и 30 %.  
Стало: теней нет. Примеры внутри рамки — без рамки и кольца: белая форма стоит на сиреневой подложке, её край даёт  
разница цвета. Карточки стопки — фиолетовая, сиреневая и тёмно-синяя: при наложении их разделяет цвет.  
Не трогали: плавающие плашки первого экрана (уведомления стран, «Average rating»). Это не карточки страницы, а часть  
картинки — решать отдельно.  
В исходнике: у .ar-rail-card и .ar-card убрать box-shadow; у .tile-inner в примерах — border и box-shadow.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main .ar-rail-card` | 4 | 0 | 0 | 0 |
| `main .ar-card` | 3 | 0 | 0 | 0 |
| `main .ar-rail-card .tile-inner` | 2 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main .ar-rail-card,
main .ar-card { box-shadow: none !important; }
main .ar-rail-card .tile-inner {
  border-color: transparent !important;   /* ширина остаётся — размер примера не меняется */
  box-shadow: none !important;
}
```

## E05 · Вопросы: линия под каждым вопросом, при наведении остальные гаснут, плюс поворачивается в минус

Где: главная, раздел «Questions asked before a first campaign», шесть вопросов справа.  
Было: линии между вопросами (navy 12 %), под последним линии нет. При наведении ничего не меняется. Плюс и минус  
фиолетовые, это два знака шрифта: «+» мгновенно подменяется на «–». Ответ раскрывается за 0.3 с, а закрывается сразу.  
Стало — как решил владелец на rankforge 16.12.2026 («верхнюю убрать и нижнюю добавить линию, а при ховере активную  
оставлять яркой, а остальные заглушать», «сильнее затенять при ховере остальные, плюсы белые, и анимацию превращения  
креста в минус и обратно переделать, топорная», «чтоб она выезжала с изингами слева направо», «а обратно не заезжала,  
а гасла»). Там фон тёмный и всё белое; здесь фон светлый, и тот же приём сделан цветом вопроса — navy:  
• под каждым вопросом своя линия, и под последним тоже;  
• плюс — в цвет вопроса, а не фиолетовый;  
• вопрос под мышью остаётся ярким, по бледной линии под ним слева направо выезжает линия цвета вопроса, 0.5 с; мышь  
ушла — линия не едет обратно, а гаснет на месте за 0.3 с;  
• остальные вопросы, их номера, плюсы и раскрытые ответы гаснут до --border-strong (navy 26 %): гаснут за 0.45 с,  
возвращаются за 0.7 с;  
• плюс → минус: знак из двух полосок 12 × 1.5. При раскрытии обе поворачиваются по часовой стрелке и сходятся в одну:  
горизонтальная — на пол-оборота, вертикальная — на четверть. При закрытии — тем же путём обратно. 0.5 с;  
• ответ раскрывается и закрывается вместе со знаком: те же 0.5 с и та же кривая;  
• кривые: вперёд cubic-bezier(0.72, 0, 0, 1), назад cubic-bezier(1, 0, 0.28, 1);  
• наведение — только для мыши (hover: hover); при prefers-reduced-motion всё меняется сразу.  
В исходнике: у details.faq-item снять last:border-b-0; в глобальных стилях .faq-summary::after (вместо знака «+» /  
«–» две полоски) и .faq-item::details-content (длительность и кривая); новое правило наведения рядом с .faq-item.  
Вторая полоска в копии — h3::after внутри вопроса, потому что ::before у вопроса занят номером; в исходнике её можно  
сделать отдельным span.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main .faq-item` | 6 | 0 | 0 | 0 |
| `main .faq-summary` | 6 | 0 | 0 | 0 |
| `main .faq-item[open] > .faq-summary` | 0 | 0 | 0 | 0 |
| `main .faq-summary > h3` | 6 | 0 | 0 | 0 |
| `main .faq-item[open] > .faq-summary > h3` | 0 | 0 | 0 | 0 |
| `main .faq-body` | 6 | 0 | 0 | 0 |
| `main .faq-item[open]` | 0 | 0 | 0 | 0 |
| `main :has(> .faq-item) > .faq-item > .faq-summary` | 6 | 0 | 0 | 0 |
| `main :has(> .faq-item) > .faq-item > .faq-body` | 6 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main .faq-item { position: relative; border-bottom-width: 1px !important; }
main .faq-item::after {
  content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 1px; background: currentColor;
  transform: scaleX(0); transform-origin: left; opacity: 0; pointer-events: none;
}

main .faq-summary { position: relative; padding-right: 48px; }
main .faq-summary::after,
main .faq-item[open] > .faq-summary::after,
main .faq-summary > h3::after {
  content: "" !important; position: absolute; right: 6px; top: calc(50% - 0.75px);
  width: 12px; height: 1.5px; border-radius: 1px; background: currentColor; color: inherit;
}
main .faq-summary > h3::after { transform: rotate(90deg); }
main .faq-summary::after { transform: rotate(0deg); }
main .faq-item[open] > .faq-summary > h3::after,
main .faq-item[open] > .faq-summary::after { transform: rotate(180deg); }

@media (prefers-reduced-motion: no-preference) {
  main .faq-item::after { transition: opacity 0.3s cubic-bezier(1, 0, 0.28, 1), transform 0s 0.3s; }  /* длина сбрасывается, когда линия уже погасла */
  main .faq-item:hover::after { transition: opacity 0.15s linear, transform 0.5s cubic-bezier(0.72, 0, 0, 1); }
  main .faq-summary, main .faq-summary::before,
  main .faq-body { transition: color 0.7s cubic-bezier(0.4, 0, 0.2, 1); }
  main .faq-summary > h3::after,
  main .faq-summary::after { transition: transform 0.5s cubic-bezier(1, 0, 0.28, 1); }
  main .faq-item::details-content {
    interpolate-size: allow-keywords;
    transition: height 0.5s cubic-bezier(1, 0, 0.28, 1), content-visibility 0.5s allow-discrete;
  }
  main .faq-item[open] > .faq-summary > h3::after,
  main .faq-item[open] > .faq-summary::after,
  main .faq-item[open]::details-content { transition-timing-function: cubic-bezier(0.72, 0, 0, 1); }
}
@media (hover: hover) {
  main .faq-item:hover::after { transform: scaleX(1); opacity: 1; }
  main :has(> .faq-item:hover) > .faq-item:not(:hover) > .faq-summary,
  main :has(> .faq-item:hover) > .faq-item:not(:hover) > .faq-summary::before,
  main :has(> .faq-item:hover) > .faq-item:not(:hover) > .faq-body {
    color: var(--border-strong) !important;   /* !important: E09 ставит ответам свой тон */
    transition: color 0.45s cubic-bezier(0.4, 0, 0.2, 1);
  }
}
```

## E06 · Номера у вопросов и у карточек «Ratings that moved» (каталог: section-numbers)

Где: главная —  
• «Questions asked before a first campaign», шесть фиолетовых номеров 01–06 перед вопросами;  
• «Ratings that moved», номера 01, 02, 03 в углу трёх карточек.  
Было: номер стоит, хотя порядок ничего не значит: вопросы можно читать в любом порядке, карточки — три разных  
приложения, а не шаги.  
Стало: номеров нет. Вопрос встаёт от левого края списка, у карточки первой строкой идёт сама оценка «3.0 → 4.2».  
Тот же довод, что у подписей над заголовками (E01): номер там, где нет последовательности, — украшение.  
Шаги «01/ … 05/» в «We bring people who install your app» остаются: это порядок действий.  
В исходнике: у .faq-summary убрать ::before со счётчиком ar-faq; из карточки .ar-card убрать span.ar-card-index.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main .ar-faq .faq-summary` | 6 | 0 | 0 | 0 |
| `main .ar-card .ar-card-index` | 3 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main .ar-faq .faq-summary::before { content: none !important; }
main .ar-card .ar-card-index { display: none !important; }
```

## E07 · Скругления — сквирклом: кнопки, плашки, карточки, панели

Решение владельца на rankforge 16.12.2026: «все кнопки и скругления у форм делать сквирклом, как мы обычно делаем».  
Где: главная — кнопки (кроме круглой в шапке), баннер куки, карточки разделов, фото команды, панели FAQ и финального блока, рамки  
примеров, плашки первого экрана.  
Было: углы — дуга окружности.  
Стало: углы — сквиркл, как при сглаживании 100 % в Figma. На глаз радиусы те же; число в стиле больше в 1.83 раза:  
сквиркл с тем же числом выглядит острее дуги. 12 → 22 (кнопки, плашки примеров), 14 → 26 (значки карточек «Why us»),  
18 → 33 и 20 → 37 (плашки первого экрана), 24 → 44 (панели примеров), 28 → 51 (рамки примеров, «призраки» первого  
экрана), 32 → 59 (карточки, фото команды; на телефоне у фото 18 → 33), 40 → 73 (рамка «Why it matters»), 48 → 88 (панели FAQ, отзывов и финального блока).  
Работает в Chrome и Edge с версии 139. Safari и Firefox corner-shape пока не знают: для них всё внутри @supports, углы  
остаются прежними дугами.  
Не трогали: круглые плашки и пилюли (шапка, её кнопка, чипы стран, теги), телефон и детали внутри него.  
В исходнике: рядом с --radius-button, --radius-card, --radius-panel добавить corner-shape: squircle и под @supports  
поднять переменные до 22, 22 и 44 px; радиусам ar-* — то же умножение.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `.rounded-button:not(body > header *)` | 8 | 0 | 0 | 0 |
| `.rounded-card:not(.ar-phone *)` | 12 | 0 | 0 | 0 |
| `main .rounded-panel:not(.ar-phone *)` | 1 | 0 | 0 | 0 |
| `main .ar-tile-icon` | 6 | 0 | 0 | 0 |
| `main .ar-feed-item` | 3 | 0 | 0 | 0 |
| `main .ar-float` | 1 | 0 | 0 | 0 |
| `main .ar-ghost` | 2 | 0 | 0 | 0 |
| `main .ar-rail-card` | 4 | 0 | 0 | 0 |
| `main .ar-rail-card-in` | 4 | 0 | 0 | 0 |
| `main .ar-frame-in` | 1 | 0 | 0 | 0 |
| `main .ar-tile` | 9 | 0 | 0 | 0 |
| `main .ar-card` | 3 | 0 | 0 | 0 |
| `main .ar-fan-card` | 3 | 0 | 0 | 0 |
| `main .ar-team-photo` | 2 | 0 | 0 | 0 |
| `main .ar-frame` | 1 | 0 | 0 | 0 |
| `main .ar-panel` | 2 | 0 | 0 | 0 |
| `main .ar-fan-panel` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
@supports (corner-shape: squircle) {
  .rounded-button:not(body > header *),
  .rounded-card:not(.ar-phone *) { border-radius: 22px !important; corner-shape: squircle; }
  .arB__fill { corner-shape: squircle; }
  main .rounded-panel:not(.ar-phone *) { border-radius: 44px !important; corner-shape: squircle; }
  main .ar-tile-icon { border-radius: 26px !important; corner-shape: squircle; }
  main .ar-feed-item { border-radius: 33px !important; corner-shape: squircle; }
  main .ar-float { border-radius: 37px !important; corner-shape: squircle; }
  main .ar-ghost,
  main .ar-rail-card,
  main .ar-rail-card-in,
  main .ar-frame-in { border-radius: 51px !important; corner-shape: squircle; }
  main .ar-tile,
  main .ar-card,
  main .ar-fan-card { border-radius: 59px !important; corner-shape: squircle; }
  main .ar-team-photo { border-radius: 59px; corner-shape: squircle; }
  @media (max-width: 639px) { main .ar-team-photo { border-radius: 33px; } }
  main .ar-frame { border-radius: 73px !important; corner-shape: squircle; }
  main .ar-panel,
  main .ar-fan-panel { border-radius: 88px !important; corner-shape: squircle; }
}
```

## E08 · Бесконечное движение: плашки вокруг телефона и чипы стран больше не покачиваются (каталог: motion-for-show)

Где: главная —  
• первый экран: плашка «Average rating 4.6» справа и две бледные плашки-«призрака» за телефоном;  
• «Get a new rating in any geo»: 28 чипов стран и «and 122 more» (только на экранах от 1024 px);  
• «How we get it done», пример «New campaign»: зелёная точка у «Campaign running».  
Было:  
• плашки первого экрана бесконечно покачиваются вверх-вниз (ar-float, 7, 8 и 9 с, со сдвигом фазы);  
• чипы стран плавают вверх-вниз по кругу (country-float, 6 с, бесконечно);  
• от точки у «Campaign running» бесконечно расходится кольцо (lab-pulse, 1.6 с).  
Стало: стоят на своих местах, плашки — с прежним наклоном; точка «Campaign running» горит ровно. Лента уведомлений стран слева от телефона («Norway — now»)  
остаётся: она показывает, как приходят оценки, и движется по делу.  
Решение владельца на rankforge (E08 там): чипы стран стоят, движутся только под мышью (здесь — E11).  
В исходнике: правила animation у .ar-stage .ar-float-l, .ar-float-r, .ar-ghost-l, .ar-ghost-r лежат под  
prefers-reduced-motion: no-preference — убрать; у .country-chip снять animation в @media (min-width: 1024px); у  
.lab-pulse снять animation.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `.ar-stage .ar-float` | 1 | 0 | 0 | 0 |
| `.ar-stage .ar-ghost` | 2 | 0 | 0 | 0 |
| `main .country-chip` | 28 | 0 | 0 | 0 |
| `main .lab-pulse` | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.ar-stage .ar-float,
.ar-stage .ar-ghost,
main .country-chip,
main .lab-pulse { animation: none !important; }
```

## E09 · Текст под заголовками — на ступень спокойнее заголовка

Решение владельца на rankforge 16.12.2026: «давай весь текст от заголовков чуть отделим темнее цветом, чтоб не просто  
белый текст был, на белом фоне также чуть бледнее» — там 60 % на обоих фонах.  
Где: главная —  
• описания разделов и первого экрана: 6, от «Improve your app rating…» до «Ratings are delivered…»; описание в  
финальном блоке;  
• три текста шагов в «How we get it done»;  
• тексты пяти светлых карточек в «Three situations…» и «Your app deserves 5 stars»;  
• подписи под оценкой в двух карточках «Ratings that moved» (сиреневой и тёмно-синей);  
• тексты отзывов на белой и сиреневой карточках;  
• ответы в FAQ.  
Было: на светлом описания разделов — navy 100 %, тем же цветом, что заголовок; тексты карточек — navy 78 %; ответы  
FAQ — чернила 72 %; на тёмном — белый 78 % и 100 %.  
Стало: на светлом — navy 60 %, на тёмном — белый 60 %. Navy, а не серый: им набраны заголовки apprating, второй тон  
остаётся в той же краске. Контраст: 5.1 : 1 на белом, 4.9 : 1 на сиреневом #F6F3FB, 7.1 : 1 на тёмно-синем.  
Не меняются: заголовки, кнопки, вопросы FAQ, цифры и подписи в отзывах («3.0 → 4.2 rating in 21 days»), имена.  
Текст на фиолетовых карточках остаётся белым: белый 60 % на violet-500 даёт 2.7 : 1.  
В исходнике: второй тон текста apprating — один токен (navy 60 % на светлом, белый 60 % на тёмном) вместо 100 / 78 / 72 %  
в правилах ar-stage-copy, ar-what-lead, ar-head-lead, ar-stack-head, ar-rail-step-body, ar-tile-body, ar-card-note,  
ar-card-who, ar-fan-quote, ar-cta и faq-body.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main .ar-stage-copy > p.text-pretty` | 1 | 0 | 0 | 0 |
| `main .ar-what-lead > p.text-pretty` | 1 | 0 | 0 | 0 |
| `main .ar-head-lead > p.text-pretty` | 2 | 0 | 0 | 0 |
| `main .ar-stack-head p.text-pretty` | 1 | 0 | 0 | 0 |
| `main .ar-tile:not(.ar-tile-accent) .ar-tile-body` | 7 | 0 | 0 | 0 |
| `main .ar-card-lavender .ar-card-note` | 1 | 0 | 0 | 0 |
| `main .ar-card-lavender .ar-card-who` | 1 | 0 | 0 | 0 |
| `main .ar-fan-white .ar-fan-quote` | 1 | 0 | 0 | 0 |
| `main .ar-fan-lavender .ar-fan-quote` | 1 | 0 | 0 | 0 |
| `main .ar-faq .faq-body` | 6 | 0 | 0 | 0 |
| `main .ar-rail-step-body` | 6 | 0 | 0 | 0 |
| `main .ar-cta p.text-pretty` | 1 | 0 | 0 | 0 |
| `main .ar-card-navy .ar-card-note` | 1 | 0 | 0 | 0 |
| `main .ar-card-navy .ar-card-who` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
:root {
  --ar-body-light: color-mix(in srgb, var(--color-navy-500) 60%, transparent);
  --ar-body-dark: color-mix(in srgb, var(--color-white-000) 60%, transparent);
}
main .ar-stage-copy > p.text-pretty,
main .ar-what-lead > p.text-pretty,
main .ar-head-lead > p.text-pretty,
main .ar-stack-head p.text-pretty,
main .ar-tile:not(.ar-tile-accent) .ar-tile-body,
main .ar-card-lavender .ar-card-note,
main .ar-card-lavender .ar-card-who,
main .ar-fan-white .ar-fan-quote,
main .ar-fan-lavender .ar-fan-quote,
main .ar-faq .faq-body { color: var(--ar-body-light) !important; }
main .ar-rail-step-body,
main .ar-cta p.text-pretty,
main .ar-card-navy .ar-card-note,
main .ar-card-navy .ar-card-who { color: var(--ar-body-dark) !important; }
```

## E10 · Заголовки разделов собираются от прокрутки: буквы поднимаются из-под строки

Владелец 29.12.2026: «в этом примере возьми полностью проявление заголовков и текста, анимация как в блоке The Process —  
A clear process from uncertainty to action», «вместо нашего текущего из блюра». Образец: https://quadro-template.framer.website/  
Где: главная — заголовки h2 всех разделов, надзаголовок капсом над каждым и описание под ним (или в соседней колонке). Заголовок  
первого экрана не трогается.  
Было: заголовки стоят всегда (на копии до 29.12 — буквы проявлялись из блюра и съезжали справа).  
Стало, числа — из кода образца:  
• ход привязан к прокрутке, а не ко времени. Начало — центр заголовка на нижнем крае окна, конец — центр заголовка в середине  
экрана. Прокрутка назад разбирает его обратно;  
• каждая буква поднимается снизу на высоту строки из-под прямого среза по нижнему краю строки. Без блюра и прозрачности;  
• буквы идут друг за другом слева направо, строка за строкой: у каждой своё окно в 20 % хода, пробелы тоже считаются.  
Кривая 1 − (1 − x)³;  
• весь заголовок за тот же ход уменьшается с 1.6 до 1, по той же кривой.  
Отличия от образца, все из-за раскладки: у нас заголовки стоят слева, поэтому и уменьшаются к левому верхнему углу (по центру —  
только те, что стоят по центру), и не крупнее, чем помещается до края экрана: на телефоне почти без увеличения. В образце на телефоне  
анимации нет, надзаголовок стоит, описания нет. У нас надзаголовок выезжает целиком, не по буквам: снизу вверх из-под своей строки, чуть  
раньше заголовка, и встаёт вместе с его первой буквой (владелец 29.12: «мелкие заголовки капсом над большими не нужно так разворачивать,  
пусть целиком выезжают по оси заголовка чуть раньше, и всё»). Описание собирается по буквам, без увеличения: начинает на середине хода  
заголовка и заканчивает сразу за ним.  
Последнее слово цветом, как в образце, не выделяется: заголовки остаются одним цветом (владелец, 29.12).  
Финальный «Stop losing installs»: ход считается от места блока, текст собран, когда блоку до середины экрана остаётся 12 % высоты окна  
(владелец: «сейчас центр, а текст ещё не весь проявился»), увеличение 1.2: буквы появляются, когда звезда под ними уже выросла.  
Строки заголовка (24.12): предлог, союз, артикль и первое слово новой фразы не остаются в конце строки. На телефоне было  
«impression? Its / rating» и «asked before a / first campaign», стало «impression? / Its rating.» и «asked before / a first campaign».  
Не анимируется: то, что видно до прокрутки; при «уменьшить движение»; при печати.  
В исходнике: компонент заголовка рисует слова и буквы в span; у заголовка aria-label с полным текстом, у описания — скрытая  
копия (sr-only), буквы aria-hidden; надзаголовок — один span. Буква — inline-block, поэтому кернинг пары возвращается отступом буквы. Ход — скрипт  
E10-headings-on-scroll.js, без библиотек.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main` | 1 | 1 | 1 | 1 |
| `main h2` | 12 | 6 | 12 | 10 |
| `main h2.ar-display` | 12 | 0 | 0 | 0 |
| `main h2.ar-cta-title > span.block` | 2 | 0 | 0 | 0 |
| `main p.ar-stack-eyebrow` | 12 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
/* увеличенный заголовок до конца хода шире колонки: боковой прокрутки быть не должно */
main { overflow-x: clip; }
.arH__w { display: inline-block; white-space: nowrap; }
.arH__g { white-space: nowrap; }   /* предлог, союз, артикль и первое слово фразы — в одной строке со следующим словом */
.arH__c { display: inline-block; white-space: pre; }
.arH__eye { display: inline-block; }
@media print {
  .arH__c, .arH__eye { transform: none !important; clip-path: none !important; visibility: visible !important; }
  main h2 { transform: none !important; }
}
```

## E11 · Страны: плашка под мышью растёт и раздвигает соседей

Решение владельца на rankforge 16.12.2026 («тут просто какой-то интерактив от мышки хочется, чтоб по ховеру увеличивался  
и немного раздвигал всё остальное», «ещё сильнее увеличивать, но плавнее выход и заход») и 19.12.2026 («энергичнее  
увеличение делать, а то вяло»). Список стран здесь — тот же компонент (li.country-chip), перенесено как есть.  
Где: главная, «Get a new rating in any geo» — 28 плашек с флагами и «and 122 more».  
Было: плашки на мышь не отвечают.  
Стало:  
• плашка под мышью увеличивается до 1.45 (широкая — чуть меньше: прибавка не больше 64 px), без тени и смены цвета;  
• отходят только соседи: слева, справа и те, что прямо над ней и под ней. Сосед двигает следующего, только если  
промежуток между ними сжался до 5 px (в покое 10), поэтому толчок затухает через 3–5 плашек, остальные ряды стоят;  
• в промежутке между плашками держится ближайшая, ничего не мигает;  
• движение — плавная погоня за целью, без перелёта и отскока: туда около 0.3 с, обратно около 0.8 с;  
• флаг и подпись не дрожат: пока плашка движется, растягивается готовый слой, чёткость возвращается, когда она  
остановилась;  
• уменьшаясь, плашка остаётся поверх соседей. Список места не меняет: сдвиг рисуется поверх раскладки.  
На телефоне (hover: none) и при prefers-reduced-motion выключено.  
• 30.12, плашка «and 122 more»: обводка сплошная вместо пунктира («тут без пунктиров, просто строук»). Толщина 1 px, цвет --color-border-strong и  
размер прежние; на телефоне тоже. В исходнике: убрать у неё класс border-dashed.  
В исходнике: обработчик мыши на списке, сдвиг и размер — transform у плашек, считаются по кадрам  
(requestAnimationFrame); will-change: transform только у плашки в движении. Образец — E11-country-chips.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main li.country-chip ~ li.border-dashed` | 1 | 0 | 0 | 0 |
| `main li.country-chip` | 28 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.arF > li { position: relative; will-change: opacity; transition: none !important;
  animation: none !important; }   /* покачивание чипов (country-float) перебивает transform — без E08 плашка не росла бы */
.arF { cursor: default; }
main li.country-chip ~ li.border-dashed { border-style: solid; }
```

## E12 · «We bring people who install your app»: три факта через точку, без галочек и без плашек

Где: главная, раздел «We bring people who install your app and rate it», строка фактов под описанием справа:  
«App Store only», «In up to 150 countries», «Sized to your rating volume».  
Было: три плашки-пилюли с рамкой 1 px (navy 14 %) и фиолетовой галочкой, по 10 px между ними; на 1440 px встают  
двумя строками — две плашки и одна.  
Стало: галочек и рамок нет, факты идут строкой через точку «·» того же цвета, что текст, по 10 px с каждой стороны.  
Шрифт, кегль, начертание и цвет текста — как на проде. На телефоне факты встают в две строки; точка стоит только  
между фактами одной строки — ни в конце строки, ни в начале следующей её нет.  
Решение владельца на rankforge 16.12.2026 (там E24, три факта под кнопками первого экрана): «галочки нафиг, просто  
через точку в центре».  
В исходнике: у списка .ar-facts убрать иконки lucide-check, у пунктов — рамку, отступы и скругление. Точка — перед  
каждым пунктом, в поле 24 px; список сдвинут влево на эти 24 px и обрезан по левому краю, поэтому точка первого  
пункта каждой строки не видна, а текст стоит там же, где на проде.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main ul.ar-facts` | 1 | 0 | 0 | 0 |
| `main ul.ar-facts > li` | 3 | 0 | 0 | 0 |
| `main ul.ar-facts > li > svg.lucide-check` | 3 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main ul.ar-facts { gap: 0; row-gap: 6px; margin-left: -24px; clip-path: inset(-12px -12px -12px 24px); }
main ul.ar-facts > li { padding: 0; border: 0; border-radius: 0; gap: 0; }
main ul.ar-facts > li > svg.lucide-check { display: none; }
main ul.ar-facts > li::before { content: "·"; flex: none; width: 24px; text-align: center; }
```

## E13 · «How we get it done»: интерфейс в примере — все контролы одной высоты, без второго края, три слайда одной высоты без пустых полей (каталог: double-edge)

Где: главная, «How we get it done», пример справа — три слайда: «New campaign» (Set up), «Rating request» (Delivery),  
карточка приложения с оценкой (Result).  
Было → стало:  
• высота контролов 33, 35, 37 и 39 px → 36 у всех: списки «Your app» и «United States», переключатель «From search /  
Via direct link» (внутри 28), список «After install», кнопки «Launch campaign» / «Campaign running» и «Submit» /  
«Submitted»; у кнопок кегль 13, как у остальных подписей интерфейса;  
• у списка «After install» серая заливка и рамка сразу — второй край → белый, рамка как у «Your app» и «United States»:  
все списки одного вида;  
• «RATING ON» — моноширинная подпись капсом с разрядкой → «Rating on», шрифт сайта, без разрядки, как «Add-ons»  
слева от неё;  
• слайды «Rating request» и карточка приложения на 126 px ниже рамки и стояли по центру: сверху и снизу пустые поля,  
и при смене шага белая карточка прыгала → у всех трёх одна высота, по самому высокому («New campaign»); у  
«Rating request» заголовок вверху, строка «Rating sent…» внизу, приложение и звёзды — одной группой посередине, как  
окно запроса оценки в iOS;  
у карточки приложения полосы оценок раздвинуты на всю высоту;  
• отступ внутри карточки 16 и 20 px → 20 у всех; скругление «Rating request» 44 → 22, как у двух других;  
• второстепенный текст «Rating request» 15 px → 13, как в двух других слайдах; заголовок «Rating request» — 600,  
как «New campaign».  
Не менялись: тексты, цифры, порядок, цвета, анимация внутри слайдов, переход между шагами.  
Решение владельца на rankforge 16.12.2026 (там E27 и E29): «внутри интерфейса всё проверь, а то вижу тень и бордер  
сразу в элементе и в контролах, а тут кнопка старта крупнее, чем формы слева»; «нафига такой высокий блок, если все  
три меньше, и тут дыры; и сделай, чтоб не прыгали графики при переключении».  
В исходнике: правки — в компонентах трёх слайдов (классы Tailwind в разметке); «RATING ON» набрать как «Rating on» и  
снять font-mono и tracking; у .ar-rail-visual вместо align-self: center — растяжение по высоте рамки. В разметке копии  
текст подписи меняет парный скрипт E13-platform-mock.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main .ar-rail-card .rounded-card.border-border-strong` | 2 | 0 | 0 | 0 |
| `main .ar-rail-card span.rounded-full.bg-bg-section.p-1` | 1 | 0 | 0 | 0 |
| `main .ar-rail-card span.rounded-full.bg-bg-section.p-1 > span` | 2 | 0 | 0 | 0 |
| `main .ar-rail-card span.rounded-card.border.bg-bg-section` | 1 | 0 | 0 | 0 |
| `main .ar-rail-card .border-t .rounded-card` | 2 | 0 | 0 | 0 |
| `main .ar-rail-card .font-mono` | 1 | 0 | 0 | 0 |
| `main .ar-rail-card .rounded-panel` | 1 | 0 | 0 | 0 |
| `main .ar-rail-card .rounded-panel > div:first-child > .font-medium` | 1 | 0 | 0 | 0 |
| `main .ar-rail-card .rounded-panel .text-fg-muted` | 3 | 0 | 0 | 0 |
| `main .ar-rail-card .grid.gap-3.rounded-card` | 1 | 0 | 0 | 0 |
| `main .ar-rail-sticky .ar-rail-visual` | 3 | 0 | 0 | 0 |
| `main .ar-rail-sticky .ar-rail-visual > div` | 3 | 0 | 0 | 0 |
| `main .ar-rail-sticky .ar-rail-visual > div > div` | 3 | 0 | 0 | 0 |
| `main .ar-rail-sticky .ar-rail-visual > div > div:not(.tile-inner) > div` | 2 | 0 | 0 | 0 |
| `main .ar-rail-sticky .ar-rail-card .rounded-panel` | 1 | 0 | 0 | 0 |
| `main .ar-rail-sticky .ar-rail-card .rounded-panel > *` | 4 | 0 | 0 | 0 |
| `main .ar-rail-sticky .ar-rail-card .rounded-panel > :first-child` | 1 | 0 | 0 | 0 |
| `main .ar-rail-sticky .ar-rail-card .rounded-panel > :nth-child(3)` | 1 | 0 | 0 | 0 |
| `main .ar-rail-sticky .ar-rail-card .rounded-panel > :last-child` | 1 | 0 | 0 | 0 |
| `main .ar-rail-sticky .ar-rail-card .grid.gap-3.rounded-card` | 1 | 0 | 0 | 0 |
| `main .ar-rail-sticky .ar-rail-card .grid.gap-3.rounded-card > .border-t` | 1 | 0 | 0 | 0 |
| `main .ar-rail-sticky .ar-rail-card .grid.gap-3.rounded-card > .border-t > .grid` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
/* контролы — 36 */
main .ar-rail-card .rounded-card.border-border-strong { height: 36px; padding-block: 0; }
main .ar-rail-card span.rounded-full.bg-bg-section.p-1 { height: 36px; align-items: stretch; }
main .ar-rail-card span.rounded-full.bg-bg-section.p-1 > span { display: flex; align-items: center; padding-block: 0; }
main .ar-rail-card span.rounded-card.border.bg-bg-section {
  height: 36px; padding: 0 12px; background-color: var(--bg-card); border-color: var(--border-strong);
}
main .ar-rail-card .border-t .rounded-card {
  height: 36px; padding-block: 0; display: inline-flex; align-items: center; font-size: 13px; line-height: 1;
}
/* подпись «Rating on» */
main .ar-rail-card .font-mono { letter-spacing: 0; }

/* «Rating request»: заголовок, кегль второстепенного текста, скругление */
main .ar-rail-card .rounded-panel { border-radius: 22px !important; padding: 20px; }
main .ar-rail-card .rounded-panel > div:first-child > .font-medium { font-weight: 600; }
main .ar-rail-card .rounded-panel .text-fg-muted { font-size: 13px; line-height: 1.45; }
/* карточка приложения: отступ 20 */
main .ar-rail-card .grid.gap-3.rounded-card { padding: 20px; }

/* три слайда одной высоты (большой экран: пример один, слайды стоят друг на друге) */
main .ar-rail-sticky .ar-rail-visual { align-self: stretch; display: flex; flex-direction: column; }
main .ar-rail-sticky .ar-rail-visual > div,
main .ar-rail-sticky .ar-rail-visual > div > div { flex: 1 1 auto; display: flex; flex-direction: column; }
main .ar-rail-sticky .ar-rail-visual > div > div:not(.tile-inner) > div { flex: 1 1 auto; }
main .ar-rail-sticky .ar-rail-card .rounded-panel { display: flex; flex-direction: column; }
main .ar-rail-sticky .ar-rail-card .rounded-panel > * { margin: 0; }
main .ar-rail-sticky .ar-rail-card .rounded-panel > :first-child { margin-bottom: auto; }
main .ar-rail-sticky .ar-rail-card .rounded-panel > :nth-child(3) { margin-top: 20px; }
main .ar-rail-sticky .ar-rail-card .rounded-panel > :last-child { margin-top: auto; }
main .ar-rail-sticky .ar-rail-card .grid.gap-3.rounded-card { display: flex; flex-direction: column; gap: 12px; }
main .ar-rail-sticky .ar-rail-card .grid.gap-3.rounded-card > .border-t { flex: 1 1 auto; display: flex; flex-direction: column; }
main .ar-rail-sticky .ar-rail-card .grid.gap-3.rounded-card > .border-t > .grid { flex: 1 1 auto; align-content: space-between; margin-top: 20px; }
```

## E14 · «We bring people who install your app»: пять шагов — карточки с номером, стрелкой и контурной иконкой

Владелец 24.12, к скриншоту пяти шагов-стрелок, с двумя образцами: «тут что-то типа такого, и иконка и цифра», «вот так даже».  
Образец — раздел «Secure transaction flow»: бледные карточки в ряд.  
Где: главная, раздел «We bring people who install your app and rate it», пять шагов под описанием.  
Было: пять контуров-стрелок, крупный фиолетовый номер с косой чертой «01/», под ним шаг.  
Стало:  
• карточка без обводки, скругление 24 — суперэллипс, 10 px между карточками. Заливка темнеет от шага к шагу: первая почти белая  
(фиолетовый 3 %), пятая — 15 %, поровну между ними. Доля шага уже есть в разметке: --tone от 0 до 100 %;  
• карточки проявляются по очереди слева направо, когда верх ряда доходит до 85 % высоты окна: из прозрачности и снизу вверх на 72 px,  
0.9 с, шаг 0.1 с, кривая владельца cubic-bezier(0.72, 0, 0, 1). Ушли под нижний край окна — в следующий раз проявятся снова.  
Не анимируется: карточки, видимые до прокрутки; при «уменьшить движение»; при печати;  
• сверху маленький номер «01.» и стрелка к следующему шагу, у последнего — галочка: дело сделано; оба 40 % от цвета текста;  
• контурная иконка 52 px одного цвета: поиск приложения, установка, приложение на экране, звезда, график вверх;  
• название шага держит место двух строк, поэтому пояснения стоят на одной линии;  
• наведение мышью: карточка растёт до 103 % за 0.26 с, цвет не меняется, тени нет; иконка, пока курсор на карточке, показывает свой шаг:  
лупа делает круг, и в ней появляется приложение · стрелка падает в лоток, сверху приходит новая · приложение раскрывается на весь экран  
и сворачивается · линия звезды убегает по контуру и рисуется заново · график рисуется заново. Одно движение 1–1.4 с, пауза 0.8 с, повтор; курсор ушёл —  
иконка доигрывает и встаёт на место. Владелец 30.12: «убираем ховер яркий, делаем просто небольшое увеличение и внутри анимацию иконки во время  
ховера, и всё»; про четвёртую: «закрашивать не нужно, просто со строком делать». На телефоне и при «уменьшить движение» наведения нет;  
• там же, под мышью, стрелка в углу карточки уезжает вправо, а слева на её место приезжает новая, как в кнопках (E03): 0.5 с туда, курсор ушёл —  
обратный ход 0.42 с, те же кривые. У последнего шага галочка стирается и рисуется заново, 0.9 с (владелец 30.12: «хочется, чтобы стрелки  
вправо уезжали и приезжали, как в кнопках», «и галочка перерисовывалась»);  
• планшет 640–1023: три карточки и две под ними; телефон: лента вбок, как на проде.  
Слова — как на проде, косая черта после номера убрана.  
В исходнике: у .ar-flow-step убрать оба svg .ar-flow-shape, --tone оставить; номер — «01.» вместо «01/»; иконки — edits/icons/step-*.svg,  
стрелка — edits/icons/step-next.svg, галочка — edits/icons/step-done.svg. Под мышью иконки, стрелки и галочка — те же рисунки живым SVG внутри карточки.  
В копии черту убирает, проявление и движение иконок ведёт E14-step-cards.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main .ar-flow` | 1 | 0 | 0 | 0 |
| `main .ar-flow > .ar-flow-step` | 5 | 0 | 0 | 0 |
| `main .ar-flow-step > .ar-flow-shape` | 10 | 0 | 0 | 0 |
| `main .ar-flow-step > .ar-flow-num` | 5 | 0 | 0 | 0 |
| `main .ar-flow-step` | 5 | 0 | 0 | 0 |
| `main .ar-flow-step:last-child` | 1 | 0 | 0 | 0 |
| `main .ar-flow-step:nth-child(1)` | 1 | 0 | 0 | 0 |
| `main .ar-flow-step:nth-child(2)` | 1 | 0 | 0 | 0 |
| `main .ar-flow-step:nth-child(3)` | 1 | 0 | 0 | 0 |
| `main .ar-flow-step:nth-child(4)` | 1 | 0 | 0 | 0 |
| `main .ar-flow-step:nth-child(5)` | 1 | 0 | 0 | 0 |
| `main .ar-flow-step > .ar-flow-title` | 5 | 0 | 0 | 0 |
| `main .ar-flow-step > .ar-flow-note` | 5 | 0 | 0 | 0 |
| `main .ar-flow > .ar-flow-step:nth-child(n+4)` | 2 | 0 | 0 | 0 |
| `main .ar-flow-step:nth-child(n+4) > .ar-flow-title` | 2 | 0 | 0 | 0 |
| `main .ar-flow-num` | 5 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main .ar-flow { gap: 10px; }
main .ar-flow > .ar-flow-step {
  --ink: var(--color-navy-500); --soft: color-mix(in srgb, var(--color-navy-500) 40%, transparent); --note: color-mix(in srgb, var(--color-navy-500) 62%, transparent);
  gap: 0; min-height: 356px; padding: 26px 24px 28px; border-radius: 24px; color: var(--ink);
  background-color: color-mix(in srgb, color-mix(in srgb, var(--color-violet-500) 15%, #fff) var(--tone), color-mix(in srgb, var(--color-violet-500) 3%, #fff));
  transition: scale .26s cubic-bezier(.3, .15, .7, .85);
}
@supports (corner-shape: squircle) { main .ar-flow > .ar-flow-step { border-radius: 44px; corner-shape: squircle; } }
main .ar-flow-step > .ar-flow-shape { display: none; }
main .ar-flow-step > .ar-flow-num { order: -1; margin: 0; font-size: 18px; line-height: 20px; font-weight: 600; letter-spacing: 0; color: var(--soft); }
main .ar-flow-step > .ar-flow-num::after { content: "."; }
/* иконка и стрелка — маской; где есть мышь, на месте маски стоит тот же рисунок живым SVG (.arFlow__i) */
main .ar-flow-step::before { content: ""; flex: none; width: 52px; height: 52px; margin: 48px 0 44px -2px; background: var(--ink); -webkit-mask: var(--icon) center / contain no-repeat; mask: var(--icon) center / contain no-repeat; }
main .ar-flow-step.arFlow-live::before { content: none; }
main .ar-flow-step > .arFlow__i { flex: none; display: block; width: 52px; height: 52px; margin: 48px 0 44px -2px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
main .ar-flow-step::after { content: ""; position: absolute; top: 27px; right: 24px; width: 18px; height: 18px; background: var(--soft); -webkit-mask: url(icons/step-next.svg) center / contain no-repeat; mask: url(icons/step-next.svg) center / contain no-repeat; }
/* стрелка и галочка живым SVG: окно 22 × 18 с мягкими краями, в нём две стрелки, вторая ждёт слева */
main .ar-flow-step.arFlow-live::after { content: none; }
main .ar-flow-step > .arFlow__m { position: absolute; top: 27px; right: 22px; display: block; width: 22px; height: 18px; overflow: hidden; fill: none; stroke: var(--soft); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; -webkit-mask: linear-gradient(90deg, transparent, #000 3px calc(100% - 3px), transparent); mask: linear-gradient(90deg, transparent, #000 3px calc(100% - 3px), transparent); }
.arFlow__m > g { transition: transform .42s cubic-bezier(1, 0, 0.28, 1); }
.ar-flow-step:hover > .arFlow__m > g { transform: translateX(24px); transition: transform .5s cubic-bezier(0.72, 0, 0, 1); }
main .ar-flow-step:last-child::after { -webkit-mask-image: url(icons/step-done.svg); mask-image: url(icons/step-done.svg); }
main .ar-flow-step:nth-child(1) { --icon: url(icons/step-find.svg); }
main .ar-flow-step:nth-child(2) { --icon: url(icons/step-install.svg); }
main .ar-flow-step:nth-child(3) { --icon: url(icons/step-open.svg); }
main .ar-flow-step:nth-child(4) { --icon: url(icons/step-rate.svg); }
main .ar-flow-step:nth-child(5) { --icon: url(icons/step-grow.svg); }
main .ar-flow-step > .ar-flow-title { min-height: 46px; color: var(--ink); text-wrap: balance; }
main .ar-flow-step > .ar-flow-note { margin-top: 12px; color: var(--note); text-wrap: balance; }
@media (hover: hover) and (pointer: fine) and (min-width: 640px) and (prefers-reduced-motion: no-preference) {
  main .ar-flow > .ar-flow-step:hover { scale: 1.03; }
}
/* проявление: arFlow — ряд ещё под нижним краем окна, is-in — пора проявляться */
main .ar-flow.arFlow > .ar-flow-step { opacity: 0; transform: translate3d(0, 72px, 0); transition: none; }
main .ar-flow.arFlow.is-in > .ar-flow-step {
  opacity: 1; transform: none;
  transition: opacity .9s cubic-bezier(.72, 0, 0, 1) var(--d), transform .9s cubic-bezier(.72, 0, 0, 1) var(--d), scale .26s cubic-bezier(.3, .15, .7, .85);
}
main .ar-flow-step:nth-child(1) { --d: 0s; }
main .ar-flow-step:nth-child(2) { --d: .1s; }
main .ar-flow-step:nth-child(3) { --d: .2s; }
main .ar-flow-step:nth-child(4) { --d: .3s; }
main .ar-flow-step:nth-child(5) { --d: .4s; }
@media print { main .ar-flow.arFlow > .ar-flow-step { opacity: 1; transform: none; } }
@media (min-width: 640px) and (max-width: 1023px) {
  main .ar-flow { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  main .ar-flow > .ar-flow-step { grid-column: span 2; min-height: 320px; }
  main .ar-flow > .ar-flow-step:nth-child(n + 4) { grid-column: span 3; min-height: 0; }
  main .ar-flow-step:nth-child(n + 4) > .ar-flow-title { min-height: 0; }
}
@media (max-width: 639px) { main .ar-flow > .ar-flow-step { min-height: 316px; } }
```

## E15 · Переносы строк: без одного слова в последней строке и без предлога в конце строки

Где: главная — все тексты разделов, подвал и форма заявки. На 1440 px из 33 многострочных текстов было 15 с находками:  
• одно слово в последней строке: карточки шагов «Users find your / app», «Your average / moves», «By your keyword or  
your / link», «On the store’s own / schedule»; отзывы «… · Financial / app», «… · Business / simulator», «reported  
by the / client»;  
• предлог, союз или артикль в конце строки: «A manager on / every account», «… while the / campaign runs», «… not  
from / a manual», «… picked up and / the impact», «came fast and the / growth», «… only thing / that moves it»,  
в вопросах «… an add-on to / the install», в подвале «… for the App Store, in / up to 150 countries».  
Стало: последняя строка — не меньше двух слов (браузер сам подтягивает слово с предыдущей строки); после коротких  
служебных слов — a, an, the, and, or, but, nor, of, in, on, at, to, by, with, from, into, onto, per, via, as, if, than,  
for — неразрывный пробел, они уходят на следующую строку вместе со словом за ними. «3.0 → 4.2» не рвётся у стрелки, число не отрывается от слова за ним («21 days», «150 countries»).  
Разделитель «·» в тексте — два пробела с каждой стороны, точка держится за слово перед ней и не открывает строку.  
Слова, буквы и их порядок не меняются — меняются только пробелы. Не трогаются: интерфейсы в примерах (окно платформы в  
«How we get it done», страницы магазина в «Why it matters», экран телефона на первом экране), кнопки, заголовки  
разделов — у них уже text-wrap: balance.  
Правило набора владельца (правило 29): строка не кончается предлогом, союзом или артиклем, последняя строка — не из  
одного слова; «·» — двумя пробелами.  
В исходнике: text-wrap: pretty на основном тексте (наследуется); неразрывные пробелы — в текстах копии или общей  
функцией набора текста; как отбираются служебные слова — в E15-text-wrap.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main` | 1 | 1 | 1 | 1 |
| `body > div footer` | 1 | 0 | 0 | 0 |
| `dialog.ar-lead` | 1 | 0 | 0 | 0 |
| `main p` | 42 | 19 | 25 | 14 |
| `main h3` | 21 | 0 | 0 | 0 |
| `main li` | 37 | 4 | 4 | 4 |
| `main .faq-body` | 6 | 0 | 0 | 0 |
| `body > div footer p` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main,
body > div footer,
dialog.ar-lead { text-wrap: pretty; }
```

## E16 · Первый экран: два 3D-телефона, части экранов вылетают в перспективе, отзывы приходят прямо в телефон

Владелец 22.12.2026: «тут заменяем телефон на наш 3d который реагирует на курсор и стоит немного под углом, как  
телефоны, которые мы делали для WW»; затем: «давай сделаем, чтоб всё в телефоне и показывалось, а некоторые части как бы  
вылетали в перспективе из него, новые отзывы прям там проявлять, чтоб старые уходили вниз»; «может, также 2 телефона  
сделаем: на первом будет полное ASO приложения со скринами первыми, а справа под углом это с рейтингом и отзывами».  
Где: главная, первый экран — всё над заголовком «Stop losing installs».  
Было: один плоский телефон (iphone-frame.webp) и вокруг него отдельные плашки: лента стран слева, «Average rating 4.6»  
и «New ratings» справа, две бледные плашки позади.  
Стало:  
• 30.12 экраны поменяны местами (владелец: «нам важно, чтоб были рейтинги и отзывы, а потом саму апку»): рейтинг и отзывы — на левом, переднем  
телефоне, страница приложения — на правом;  
• два телефона — наша 3D-модель (three.js). В варианте «По центру» они в одной позе, параллельно: повороты −0.06 / −0.26 /  
−0.18 рад по x / y / z, места и перспектива — от пары на wise-wolves.com, правый поднят на пол-единицы. В варианте «Текст  
слева» поза другая — см. E22;  
• корпус — серый титан по картинке владельца («повтори текстуру, цвет и блики материала корпуса»), тон серого чуть уведён в  
фиолетовый («тонируй серый цвет корпуса чуть в фиолетовый, прям чуть, чтоб грязным не выглядел»: 8 % --color-violet-500 при  
той же яркости). Светлая фаска вокруг экрана, светлое окно на левом боку, антенны, кнопки, динамик и разъём снизу. Блик  
едет вдоль бока, когда телефон поворачивается. Рамка вокруг экрана, вырез камеры и рамки телефонов на скриншотах — #1F2126;  
• скриншоты светлые (владелец: «первый светлый, а второй скрин белый»): первый — от --color-violet-100 к #CBB2F3, второй — белый, его край держит тень; надписи #0D093A;  
• правый — страница приложения: значок, «Your app: VPN», «Browse free. Stay private.», Get, сразу под ними скриншоты. Она живая, всё по  
очереди: Get нажимается, сжимается в кружок, кольцо крутится и заполняется, внутри квадрат «стоп», потом кнопка раскрывается в  
Open — ход кнопки App Store; затем на первом скриншоте включается, 4.3 с работает и выключается кнопка VPN (ход — ниже);  
справа вкатывается звезда с кнопок сайта, стирает Open и собирает кнопку в круг, катится обратно и открывает Get (владелец:  
«превращается в круг сбоку слева, а не по центру», «переход обратно в Get интересней»). Круг около 15 с (владелец: «на первом нужно показать работу… включается, анимируется, а далее выключается и гаснет»,  
«чередуется с тем, что есть кнопка Get, и она нажимается и превращается в скачивание»);  
• кнопка VPN (25.12, «классную анимацию… а то вялая»; звезда из неё убрана: «не нужно там звезда совсем и её формы»): нажалась — вокруг  
неё за 1.1 с заполняется кольцо, значок замыкается в круг, подпись «Connecting…»; кольцо закрылось — кнопка сжимается, и цвет кругом  
заливает экран: он становится фиолетовым, кнопка — белой, от неё один раз расходится светлое кольцо, подпись «Connected». Пока включено,  
кнопка дышит вместе со светом под ней, по кольцу идёт блик. Выключили — цвет стягивается обратно под кнопку. Вперёд  
cubic-bezier(0.72, 0, 0, 1), назад (1, 0, 0.28, 1);  
• второй скриншот — список стран «Your choice of locations»; строка Germany бледно-сиреневая и приподнята: сдвинута вверх и влево, как всё  
поднятое в этой перспективе (25.12: «должна выше строки, а не ниже по проекции», «не надо так сильно выделять, а то спорит с первым скрином»); стоит неподвижно («страны не нужно показывать  
анимированно»). Почему список: из 20 популярных VPN в App Store США у 10 на втором скриншоте выбор страны, а кнопка включения уже  
есть на первом. Верх второго скриншота ниже верха первого;  
• левый — «Ratings & Reviews»: рейтинг растёт с 3.9 до 4.6 вместе с «New ratings», под ним лента отзывов. Новый раз в 3 с  
прилетает к зрителю над экраном, прежний опускается в список, остальные уходят вниз;  
• из экранов вылетают: оба скриншота (владелец: «второй скрин тоже чтоб выезжал из экрана, чтоб дыра между двумя  
экранами не была», потом: «второй слайд ниже, к экрану ближе») — первый на 88 pt, второй на 26; 24.12: «сдвинь выше и дальше от второго, чтоб он немного выпирал за  
грань телефона» — первый выступает влево, в просвет между телефонами (в позе «Параллельно» просвета нет, там он у края экрана); значок и Get; блок рейтинга и новый отзыв — он выступает за левый край. Они стоят в той же  
перспективе (translateZ от 26 до 116 pt) и сдвигаются вместе с телефоном;  
• плашек вокруг телефонов больше нет: их содержимое теперь в левом экране;  
• пара наклоняется за курсором: до 0.12 рад вбок и 0.07 рад вверх-вниз; курсор ушёл — вернулась. На тач-экранах стоит;  
• вход — облёт камеры, а не выезд сбоку (владелец: «когда происходит поворот камеры на телефоне, мы видим, что за ним ещё  
один, и он от него отъезжает при повороте ракурса»). Телефон с отзывами стоит анфас; с 0.25 с камера за 1.3 с  
обходит его сбоку (49°), и видно, что вплотную за ним второй; с 1.1 с за 1.8 с она идёт к рабочему ракурсу, и на этом  
повороте второй отъезжает вправо. С 2-й секунды части вылетают из экранов. Кривая везде cubic-bezier(0.72, 0, 0, 1).  
При «меньше движения» — сразу готовый вид, лента стоит;  
• тени под плашками и вылетевшими частями слабые и широкие (владелец: «слабже… и чуть сильнее размыть», «тени ещё размой  
и убавь»; 24.12: «размывать чуть больше, но по игреку смещать ниже» — его образец для объекта 896 × 580: Y 60, размытие 200).  
Теперь тень одна, сдвиг вниз всегда 0.3 размытия, как в образце: у вылетевших карточек — Y 48, размытие 160, 17 %, в тон  
--ar-shadow; у карточек в списке — Y 10, размытие 34, 8 %.  
Под скриншотами приложения — Y 42, размытие 140, 22 %; под значком — Y 24, размытие 80, 22 %;  
• правки 24.12: чёрная рамка вокруг экрана одной толщины и на изгибе (контур экрана повторяет кромку корпуса, экран лежит в её  
плоскости); часы, связь и батарея — по центру выреза камеры; цифры рейтинга — системный SF Pro, как в App Store  
(25.12, было скруглённое начертание);  
• сами по себе телефоны не качаются (E08). Высота сцены и место заголовка прежние. Телефоны плотные, фон сквозь них не виден; в «По центру»  
у заголовка поверх них лежит градиент в тон фона за текстом: белый на белом, сиреневый на волнах (--ar-veil).  
Тексты: имя, подзаголовок и категория — из данных сайта (youName, youSubtitle, category для vpn). Подписи отзывов и  
скриншотов взяты из прежнего экрана (Review Summary и отзыв mara.k), остальные («I like the choice of locations», «Free plan needs more servers»,  
«Holds the connection», «Switched from my old VPN») — пересказ оттуда же. Написаны заново: «Your choice of locations», «Search», «Not connected», «Connecting…», «Connected». В ленте 7 отзывов; под живыми — страны из списка сайта.  
Больше не показываются: абзац Review Summary, «Most Helpful Reviews» с ответом разработчика, «Tap to Rate» и нижнее меню.  
В исходнике: three.js 0.186 из npm (в копии лежит рядом; в scene.js два импорта из ./vendor заменить на three и  
three/addons/loaders/GLTFLoader.js). phone3d/scene.js — готовый модуль, mount(элемент .ar-scene) → { destroy };  
phone3d/screens.js — вёрстка экранов, её лучше сделать компонентами; phone3d/vpn.js — кнопка VPN, отдельный модуль без зависимостей. В копии данные читаются из прежних блоков: ленты  
RatingFeed и состояний RatingStorePage — в исходнике передать их в экраны напрямую, а прежние плашки убрать из разметки.  
Подключать динамическим импортом сразу после гидратации: до первого кадра место телефона пустое, если WebGL нет —  
показывается прежний плоский телефон с плашками. Каждый телефон рисуется в свой слой: передний закрывает экран заднего.  
phone.glb — 224 КБ (сжатая при отдаче — 101 КБ); металл — шейдер phone3d/metal.js, картинок ему не нужно. Курсор стоит — сцена не рисуется.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `.ar-scene:not(.ar3d-no) > .ar-phone` | 1 | 0 | 0 | 0 |
| `.ar-scene:not(.ar3d-no) > .ar-feed` | 1 | 0 | 0 | 0 |
| `.ar-scene:not(.ar3d-no) > .ar-float` | 1 | 0 | 0 | 0 |
| `.ar-scene:not(.ar3d-no) > .ar-ghost` | 2 | 0 | 0 | 0 |
| `.ar-scene:not(.ar3d-no) .ar-phone .isolate + div` | 1 | 0 | 0 | 0 |
| `.ar3d-view` | 0 | 0 | 0 | 0 |
| `.ar3d-room` | 0 | 0 | 0 | 0 |
| `.ar3d-on > .ar3d-view` | 0 | 0 | 0 | 0 |
| `.ar3d-canvas` | 0 | 0 | 0 | 0 |
| `.ar3d-scr` | 0 | 0 | 0 | 0 |
| `.ar3d-scr *` | 0 | 0 | 0 | 0 |
| `.ar3d-scr img` | 0 | 0 | 0 | 0 |
| `.s3-flat` | 0 | 0 | 0 | 0 |
| `.s3-lift` | 0 | 0 | 0 | 0 |
| `.s3-status` | 0 | 0 | 0 | 0 |
| `.s3-status > *` | 0 | 0 | 0 | 0 |
| `.s3-time` | 0 | 0 | 0 | 0 |
| `.s3-island` | 0 | 0 | 0 | 0 |
| `.s3-cell` | 0 | 0 | 0 | 0 |
| `.s3-wifi` | 0 | 0 | 0 | 0 |
| `.s3-bat` | 0 | 0 | 0 | 0 |
| `.s3-cap` | 0 | 0 | 0 | 0 |
| `.s3-nav` | 0 | 0 | 0 | 0 |
| `.s3-back` | 0 | 0 | 0 | 0 |
| `.s3-back svg` | 0 | 0 | 0 | 0 |
| `.s3-stars` | 0 | 0 | 0 | 0 |
| `.s3-stars i` | 0 | 0 | 0 | 0 |
| `.s3-stars i > b` | 0 | 0 | 0 | 0 |
| `.s3-stars svg` | 0 | 0 | 0 | 0 |
| `.s3-flag` | 0 | 0 | 0 | 0 |
| `.s3-head` | 0 | 0 | 0 | 0 |
| `.s3-icon` | 0 | 0 | 0 | 0 |
| `.s3-name` | 0 | 0 | 0 | 0 |
| `.s3-name b` | 0 | 0 | 0 | 0 |
| `.s3-name > span` | 0 | 0 | 0 | 0 |
| `.s3-get` | 0 | 0 | 0 | 0 |
| `.s3-get:is([data-s="open"], [data-s="star"])` | 0 | 0 | 0 | 0 |
| `.s3-pill` | 0 | 0 | 0 | 0 |
| `.s3-pill.is-press` | 0 | 0 | 0 | 0 |
| `.s3-word` | 0 | 0 | 0 | 0 |
| `.s3-roll` | 0 | 0 | 0 | 0 |
| `[data-s="wait"] .s3-pill` | 0 | 0 | 0 | 0 |
| `[data-s="load"] .s3-pill` | 0 | 0 | 0 | 0 |
| `[data-s="open"] .s3-pill` | 0 | 0 | 0 | 0 |
| `[data-s="star"] .s3-pill` | 0 | 0 | 0 | 0 |
| `.s3-ring` | 0 | 0 | 0 | 0 |
| `.s3-ring rect` | 0 | 0 | 0 | 0 |
| `[data-s="open"] .s3-ring :is(circle, rect)` | 0 | 0 | 0 | 0 |
| `[data-s="wait"] .s3-ring .a` | 0 | 0 | 0 | 0 |
| `[data-s="load"] .s3-ring .t` | 0 | 0 | 0 | 0 |
| `[data-s="load"] .s3-ring .a` | 0 | 0 | 0 | 0 |
| `[data-s="load"] .s3-ring rect` | 0 | 0 | 0 | 0 |
| `.s3-first` | 0 | 0 | 0 | 0 |
| `.s3-second` | 0 | 0 | 0 | 0 |
| `.s3-shot` | 0 | 0 | 0 | 0 |
| `.s3-shot > b` | 0 | 0 | 0 | 0 |
| `.s3-shot-1` | 0 | 0 | 0 | 0 |
| `.s3-shot-2` | 0 | 0 | 0 | 0 |
| `.s3-mini` | 0 | 0 | 0 | 0 |
| `.s3-shot-1 .s3-mini` | 0 | 0 | 0 | 0 |
| `.s3-vpn` | 0 | 0 | 0 | 0 |
| `.s3-power` | 0 | 0 | 0 | 0 |
| `.is-press` | 0 | 0 | 0 | 0 |
| `.s3-state` | 0 | 0 | 0 | 0 |
| `.s3-state span` | 0 | 0 | 0 | 0 |
| `.ar3d-scr:not(.is-link, .is-vpn) .s3-state span:nth-child(1)` | 0 | 0 | 0 | 0 |
| `.is-link .s3-state span:nth-child(2)` | 0 | 0 | 0 | 0 |
| `.is-vpn .s3-state span:nth-child(3)` | 0 | 0 | 0 | 0 |
| `.s3-shot-1 .s3-place` | 0 | 0 | 0 | 0 |
| `.s3-find` | 0 | 0 | 0 | 0 |
| `.s3-find svg` | 0 | 0 | 0 | 0 |
| `.s3-place` | 0 | 0 | 0 | 0 |
| `.s3-place .s3-flag` | 0 | 0 | 0 | 0 |
| `.s3-place i` | 0 | 0 | 0 | 0 |
| `.s3-shot-1 .s3-place i` | 0 | 0 | 0 | 0 |
| `.is-vpn .s3-shot-1 .s3-place i` | 0 | 0 | 0 | 0 |
| `.s3-shot-2 .s3-place` | 0 | 0 | 0 | 0 |
| `.s3-shot-2 .s3-place.is-on` | 0 | 0 | 0 | 0 |
| `.s3-place .s3-sig` | 0 | 0 | 0 | 0 |
| `.s3-sig u` | 0 | 0 | 0 | 0 |
| `.s3-sig u:nth-child(2)` | 0 | 0 | 0 | 0 |
| `.s3-sig u:nth-child(3)` | 0 | 0 | 0 | 0 |
| `.s3-place.is-on .s3-sig` | 0 | 0 | 0 | 0 |
| `.s3-facts` | 0 | 0 | 0 | 0 |
| `.s3-facts > span` | 0 | 0 | 0 | 0 |
| `.s3-facts > span > b` | 0 | 0 | 0 | 0 |
| `.s3-rate` | 0 | 0 | 0 | 0 |
| `.s3-avg` | 0 | 0 | 0 | 0 |
| `.s3-avg > b` | 0 | 0 | 0 | 0 |
| `.s3-avg > div` | 0 | 0 | 0 | 0 |
| `.s3-count` | 0 | 0 | 0 | 0 |
| `.s3-up` | 0 | 0 | 0 | 0 |
| `.s3-up svg` | 0 | 0 | 0 | 0 |
| `.s3-new` | 0 | 0 | 0 | 0 |
| `.s3-new p` | 0 | 0 | 0 | 0 |
| `.s3-new p b` | 0 | 0 | 0 | 0 |
| `.s3-new div` | 0 | 0 | 0 | 0 |
| `.s3-new div > span` | 0 | 0 | 0 | 0 |
| `.s3-new i` | 0 | 0 | 0 | 0 |
| `.s3-new u` | 0 | 0 | 0 | 0 |
| `.s3-feed` | 0 | 0 | 0 | 0 |
| `.s3-review` | 0 | 0 | 0 | 0 |
| `:is(.s3-first, .s3-second)` | 0 | 0 | 0 | 0 |
| `.s3-review .s3-flag` | 0 | 0 | 0 | 0 |
| `.s3-review > span` | 0 | 0 | 0 | 0 |
| `.s3-review > span > b` | 0 | 0 | 0 | 0 |
| `.s3-review > span > span` | 0 | 0 | 0 | 0 |
| `.s3-review time` | 0 | 0 | 0 | 0 |
| `.s3-review[data-pos="1"]` | 0 | 0 | 0 | 0 |
| `.s3-review[data-pos="2"]` | 0 | 0 | 0 | 0 |
| `.s3-review[data-pos="3"]` | 0 | 0 | 0 | 0 |
| `.s3-review[data-pos="4"]` | 0 | 0 | 0 | 0 |
| `.s3-review[data-pos="5"]` | 0 | 0 | 0 | 0 |
| `.s3-review[data-pos="6"]` | 0 | 0 | 0 | 0 |
| `.s3-review[data-pos="7"]` | 0 | 0 | 0 | 0 |
| `.s3-review[data-pos="-1"]` | 0 | 0 | 0 | 0 |
| `.s3-review[data-pos="0"]` | 0 | 0 | 0 | 0 |
| `.is-out .s3-first` | 0 | 0 | 0 | 0 |
| `.is-out .s3-second` | 0 | 0 | 0 | 0 |
| `.is-out .s3-icon` | 0 | 0 | 0 | 0 |
| `.is-out .s3-get` | 0 | 0 | 0 | 0 |
| `.is-out .s3-rate` | 0 | 0 | 0 | 0 |
| `.is-out .s3-review[data-pos="0"]` | 0 | 0 | 0 | 0 |
| `.is-out .s3-review[data-pos="-1"]` | 0 | 0 | 0 | 0 |
| `.is-out :is(.s3-icon, .s3-rate, .s3-first, .s3-second, .s3-review[data-pos="0"])` | 0 | 0 | 0 | 0 |
| `.ar3d-view *` | 0 | 0 | 0 | 0 |
| `.ar-stage .ar-scene` | 1 | 0 | 0 | 0 |
| `.ar-stage .ar-phone` | 1 | 0 | 0 | 0 |
| `.ar-stage .ar-feed` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.ar-scene:not(.ar3d-no) > .ar-phone,
.ar-scene:not(.ar3d-no) > .ar-feed,
.ar-scene:not(.ar3d-no) > .ar-float,
.ar-scene:not(.ar3d-no) > .ar-ghost,
.ar-scene:not(.ar3d-no) .ar-phone .isolate + div { visibility: hidden; }
/* слой пары — во всю ширину окна. Телефоны плотные, с чёткими краями, фон сквозь них не виден: у верха заголовка они уходят в ровный
   цвет фона (--ar-veil: белый, у волн E19 — их средний тон на этой высоте), и только ровное пятно, уже за заголовком, сходит на нет.
   Заголовок заходит на сцену на clamp(72px, 13vw, 190px) — тот же отступ, что у .ar-stage .ar-display */
.ar3d-view { --h1: calc(100% - clamp(72px, 13vw, 190px)); position: absolute; inset: -140px -50vw 0; z-index: 4; pointer-events: none; opacity: 0; overflow: hidden;
  -webkit-mask-image: linear-gradient(180deg, #000 calc(var(--h1) + 50px), transparent 100%); mask-image: linear-gradient(180deg, #000 calc(var(--h1) + 50px), transparent 100%); }
.ar3d-view::after { --w: var(--ar-veil, #fff); content: ''; position: absolute; left: 0; right: 0; bottom: 0; top: calc(var(--h1) - 110px);
  background: linear-gradient(180deg, color-mix(in srgb, var(--w) 0%, transparent), color-mix(in srgb, var(--w) 8%, transparent) 35px, color-mix(in srgb, var(--w) 32%, transparent) 70px, color-mix(in srgb, var(--w) 66%, transparent) 104px, color-mix(in srgb, var(--w) 92%, transparent) 138px, var(--w) 160px);
  -webkit-mask-image: linear-gradient(90deg, transparent calc(50% - 620px), #000 calc(50% - 420px), #000 calc(50% + 420px), transparent calc(50% + 620px)); mask-image: linear-gradient(90deg, transparent calc(50% - 620px), #000 calc(50% - 420px), #000 calc(50% + 420px), transparent calc(50% + 620px)); }
.ar3d-room { position: absolute; inset: 140px 50vw 0; }
.ar3d-on > .ar3d-view { opacity: 1; transition: opacity .3s linear; }
.ar3d-canvas { position: absolute; max-width: none; }

/* экран: 440 × 942 pt, глубина общая с телефоном */
.ar3d-scr {
  position: absolute; left: 0; top: 0; width: 440px; height: 941.7px; transform-origin: 0 0; transform-style: preserve-3d; text-align: left; color: #000;
  font: 400 16px/1.3 -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", system-ui, sans-serif; -webkit-font-smoothing: antialiased;
  --in: cubic-bezier(0.72, 0, 0, 1); --grey: #8a938f; --bezel: #1f2126;
  --lift: 0 48px 160px color-mix(in srgb, var(--ar-shadow) 17%, transparent);
  --cast: 0 42px 140px color-mix(in srgb, var(--ar-shadow) 22%, transparent);
}
.ar3d-scr * { box-sizing: border-box; }
.ar3d-scr img { max-width: none; display: block; }
.s3-flat { position: absolute; inset: 0; overflow: hidden; will-change: transform;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 440 941.72'%3E%3Cpath fill='%23fff' d='M440 81.48L440 79.21L440 76.94L439.99 74.68L439.99 72.44L439.98 70.21L439.95 68L439.87 65.79L439.77 63.6L439.61 61.43L439.42 59.24L439.18 57.06L438.89 54.88L438.54 52.71L438.13 50.54L437.66 48.39L437.12 46.27L436.53 44.15L435.84 42.06L435.08 40L434.26 37.99L433.38 36.02L432.42 34.08L431.4 32.2L430.31 30.39L429.17 28.62L427.99 26.9L426.76 25.23L425.49 23.61L424.2 22.05L422.84 20.53L421.46 19.06L420.02 17.63L418.55 16.23L417.01 14.87L415.42 13.53L413.79 12.26L412.1 11.04L410.36 9.85L408.54 8.75L406.65 7.71L404.72 6.73L402.73 5.82L400.7 4.98L398.63 4.21L396.51 3.52L394.37 2.92L392.21 2.37L390.01 1.88L387.8 1.48L385.58 1.12L383.35 0.81L381.12 0.58L378.87 0.38L376.63 0.22L374.36 0.13L372.09 0.05L369.79 0.02L367.45 0.01L365.11 0L362.77 0L77.23 0L74.89 0L72.55 0.01L70.21 0.02L67.91 0.05L65.64 0.13L63.37 0.22L61.13 0.38L58.88 0.58L56.65 0.81L54.42 1.12L52.2 1.48L49.99 1.88L47.79 2.37L45.63 2.92L43.49 3.52L41.37 4.21L39.3 4.98L37.27 5.82L35.28 6.73L33.35 7.71L31.46 8.75L29.64 9.85L27.9 11.04L26.21 12.26L24.58 13.53L22.99 14.87L21.45 16.23L19.98 17.63L18.54 19.06L17.16 20.53L15.8 22.05L14.51 23.61L13.24 25.23L12.01 26.9L10.83 28.62L9.69 30.39L8.6 32.2L7.58 34.08L6.62 36.02L5.74 37.99L4.92 40L4.16 42.06L3.47 44.15L2.88 46.27L2.34 48.39L1.87 50.54L1.46 52.71L1.11 54.88L0.82 57.06L0.58 59.24L0.39 61.43L0.23 63.6L0.13 65.79L0.05 68L0.02 70.21L0.01 72.44L0.01 74.68L0 76.94L0 79.21L0 81.48L0 860.24L0 862.51L0 864.77L0.01 867.04L0.01 869.28L0.02 871.51L0.05 873.72L0.13 875.92L0.23 878.11L0.39 880.29L0.58 882.48L0.82 884.66L1.11 886.84L1.46 889.01L1.87 891.18L2.34 893.32L2.88 895.45L3.47 897.57L4.16 899.66L4.92 901.71L5.74 903.72L6.62 905.7L7.58 907.64L8.6 909.52L9.69 911.33L10.83 913.1L12.01 914.82L13.24 916.49L14.51 918.11L15.8 919.67L17.16 921.18L18.54 922.65L19.98 924.08L21.45 925.49L22.99 926.85L24.58 928.18L26.21 929.45L27.9 930.68L29.64 931.86L31.46 932.97L33.35 934.01L35.28 934.99L37.27 935.9L39.3 936.74L41.37 937.51L43.49 938.19L45.63 938.8L47.79 939.35L49.99 939.83L52.2 940.24L54.42 940.59L56.65 940.9L58.88 941.14L61.13 941.33L63.37 941.5L65.64 941.59L67.91 941.66L70.21 941.7L72.55 941.71L74.89 941.71L77.23 941.71L362.77 941.71L365.11 941.71L367.45 941.71L369.79 941.7L372.09 941.66L374.36 941.59L376.63 941.5L378.87 941.33L381.12 941.14L383.35 940.9L385.58 940.59L387.8 940.24L390.01 939.83L392.21 939.35L394.37 938.8L396.51 938.19L398.63 937.51L400.7 936.74L402.73 935.9L404.72 934.99L406.65 934.01L408.54 932.97L410.36 931.86L412.1 930.68L413.79 929.45L415.42 928.18L417.01 926.85L418.55 925.49L420.02 924.08L421.46 922.65L422.84 921.18L424.2 919.67L425.49 918.11L426.76 916.49L427.99 914.82L429.17 913.1L430.31 911.33L431.4 909.52L432.42 907.64L433.38 905.7L434.26 903.72L435.08 901.71L435.84 899.66L436.53 897.57L437.12 895.45L437.66 893.32L438.13 891.18L438.54 889.01L438.89 886.84L439.18 884.66L439.42 882.48L439.61 880.29L439.77 878.11L439.87 875.92L439.95 873.72L439.98 871.51L439.99 869.28L439.99 867.04L440 864.77L440 862.51L440 860.24Z'/%3E%3C/svg%3E") 0 0 / 100% 100% no-repeat; }   /* контур экрана параллелен кромке металла: чёрная рамка одной толщины и на изгибе; считает tools/phone_screen_path.mjs */
/* что вылетает: лежит в экране, потом поднимается к зрителю */
.s3-lift { position: absolute; transform: translateZ(1px); transition: transform 1.1s var(--in); will-change: transform; }

/* строка состояния и шапка — размеры прежнего экрана */
.s3-status { position: absolute; inset: 0 0 auto; height: 53px; z-index: 3; }
.s3-status > * { position: absolute; }   /* всё по центру выреза камеры: 36.35 pt */
.s3-time { left: 50px; top: 25.6px; width: 64.5px; text-align: center; font-weight: 600; font-size: 17.9px; line-height: 1.2; letter-spacing: -.36px; }
.s3-island { left: 152.4px; top: 15px; width: 135.8px; height: 42.7px; border-radius: 21.4px; background: var(--bezel); }
.s3-cell { left: 319.6px; top: 30px; width: 20.3px; height: 12.75px; }
.s3-wifi { left: 345.9px; top: 29.8px; width: 18.3px; height: 13.15px; }
.s3-bat { left: 370.2px; top: 29.6px; width: 26.3px; height: 13.55px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26.3 13.55'%3E%3Crect x='.6' y='.6' width='25.1' height='12.35' rx='3.4' fill='none' stroke='%23000' stroke-width='1.2' opacity='.45'/%3E%3Crect x='2.4' y='2.4' width='21.5' height='8.75' rx='1.8'/%3E%3C/svg%3E") center / 100% 100% no-repeat; }   /* одной картинкой: рамка из двух узлов на мелком телефоне рассыпалась */
.s3-cap { left: 397.7px; top: 33.95px; width: 1.6px; height: 4.8px; }
.s3-nav { position: absolute; left: 20px; right: 20px; top: 66px; height: 44px; display: flex; align-items: center; justify-content: center; font-size: 18px; }
.s3-back { position: absolute; left: 0; top: 0; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: #fff; box-shadow: 0 7px 24px color-mix(in srgb, var(--ar-shadow) 12%, transparent); }
.s3-back svg { width: 25px; height: 25px; margin-left: -2px; }
.s3-stars { display: inline-flex; gap: 1.5px; }
.s3-stars i { position: relative; width: 1em; height: 1em; color: color-mix(in srgb, currentColor 22%, transparent); }
.s3-stars i > b { position: absolute; inset: 0; width: var(--f); overflow: hidden; color: var(--color-violet-500); }
.s3-stars svg { display: block; width: 1em; height: 1em; }
.s3-flag { display: block; border-radius: 50%; background: linear-gradient(var(--tint), var(--tint)), var(--f) center / cover; --tint: color-mix(in srgb, var(--color-violet-500) 12%, transparent); }   /* тон поверх флага: белый низ не сливается с белой карточкой */

/* экран 1: страница приложения */
.s3-head { position: absolute; left: 144px; right: 20px; top: 124px; height: 108px; display: flex; gap: 16px; }
.s3-icon { left: 20px; top: 124px; width: 108px; height: 108px; border-radius: 25px; background: url(icons/you.svg) center / cover; }
.s3-name { display: flex; flex-direction: column; gap: 3px; padding-top: 2px; }
.s3-name b { font-size: 23px; line-height: 27px; font-weight: 700; letter-spacing: -.3px; }
.s3-name > span { font-size: 15.5px; line-height: 20px; color: var(--grey); }
.s3-get { left: 144px; top: 198px; }
/* Get — ход кнопки App Store: сжимается к левому краю в кружок, кольцо крутится, потом заполняется по кругу (внутри квадрат «стоп»),
   раскрывается вправо в Open. Обратно: справа вкатывается звезда с кнопок сайта, стирает Open и собирает кнопку в круг, потом катится
   вправо и открывает Get. --r — место звезды: 0 — в круге, 1 — за правым краем; от неё же ширина кнопки и край надписи */
.s3-get { width: 96px; height: 34px; --w: 82px; }
.s3-get:is([data-s="open"], [data-s="star"]) { --w: 96px; }
.s3-pill { position: absolute; left: 0; top: 0; width: min(var(--w), 34px + var(--r) * 90px); height: 34px; border-radius: 17px; overflow: hidden; background: var(--color-violet-500); color: #fff; font-weight: 700; font-size: 17px; line-height: 34px; white-space: nowrap;
  --r: 1; transform: scale(var(--s)); transform-origin: 41px 50%; transition: --r .8s var(--in), background-color .14s linear, --s .16s var(--in); }
.s3-pill.is-press { --s: .94; background: color-mix(in srgb, var(--color-violet-500) 62%, #fff); }
.s3-word { position: absolute; left: 0; top: 0; width: var(--w); text-align: center; clip-path: inset(0 max(0px, var(--w) - 17px - var(--r) * 90px) 0 0); }
.s3-roll { position: absolute; left: 7px; top: 6.6px; width: 20px; height: 20px; overflow: visible; fill: currentColor; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; transform-origin: 50% 52.1%; transform: translateX(calc(var(--r) * 90px)) rotate(calc(var(--r) * 360deg)); }
[data-s="wait"] .s3-pill, [data-s="load"] .s3-pill { width: 34px; background: transparent; color: transparent; transition: width .36s var(--in), background-color .16s linear .2s, color .08s linear; }
[data-s="open"] .s3-pill { transition: width .4s var(--in), background-color .14s linear, color .12s linear .16s, --s .16s var(--in); }
[data-s="star"] .s3-pill { --r: 0; transition: --r .8s var(--in); }
.s3-ring { position: absolute; left: 0; top: 0; width: 34px; height: 34px; transform: rotate(-90deg); fill: none; stroke-width: 3; stroke: transparent; transition: stroke .12s linear; }
.s3-ring rect { stroke: none; fill: transparent; transition: fill .16s linear; }
[data-s="open"] .s3-ring :is(circle, rect) { transition-duration: .06s; }
[data-s="wait"] .s3-ring .a { stroke: color-mix(in srgb, var(--color-violet-500) 34%, #fff); transition-delay: .24s; }
[data-s="load"] .s3-ring .t { stroke: color-mix(in srgb, var(--color-violet-500) 20%, #fff); }
[data-s="load"] .s3-ring .a { stroke: var(--color-violet-500); }
[data-s="load"] .s3-ring rect { fill: var(--color-violet-500); }
.s3-first { left: 16px; top: 256px; transform-origin: 50% 0; }
.s3-second { left: 224px; top: 256px; }
.s3-shot { position: relative; display: block; width: 200px; height: 446px; border-radius: 26px; overflow: hidden; background: var(--color-violet-500); color: #fff; }
.s3-shot > b { position: absolute; left: 0; right: 0; top: 24px; text-align: center; font: 800 24px/26px var(--font-ar-display), sans-serif; letter-spacing: -.5px; }
.s3-shot-1 { background: linear-gradient(180deg, var(--color-violet-100), #cbb2f3); color: var(--color-navy-500); }   /* #cbb2f3 — второй тон иконки */
.s3-shot-2 { background: #fff; color: var(--color-navy-500); box-shadow: 0 10px 34px color-mix(in srgb, var(--ar-shadow) 8%, transparent); }
.s3-mini { position: absolute; left: 15px; right: 15px; top: 104px; height: 372px; padding: 38px 7px 0; border-radius: 32px; border: 5px solid var(--bezel); background: #fff; color: var(--color-navy-500); display: flex; flex-direction: column; align-items: stretch; gap: 8px; box-shadow: 0 30px 100px color-mix(in srgb, var(--ar-shadow) 17%, transparent); }
.s3-mini::before { content: ''; position: absolute; z-index: 2; left: 50%; top: 9px; width: 48px; height: 14px; margin-left: -24px; border-radius: 7px; background: var(--bezel); }
/* первый скриншот: кнопка VPN. Всё движение рисует phone3d/vpn.js в svg во весь экран скриншота; здесь — место под кнопку и подпись состояния.
   Движутся не transform и opacity слоёв: иначе браузер выносит части в отдельные слои и на наклонном экране их края рвутся */
@property --s { syntax: '<number>'; inherits: false; initial-value: 1; }
@property --r { syntax: '<number>'; inherits: true; initial-value: 1; }
.s3-shot-1 .s3-mini { overflow: hidden; }
.s3-vpn { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.s3-power { flex: none; height: 112px; margin: 34px 0 26px; }
.is-press { --s: .9; }
.s3-state { position: relative; height: 16px; margin-bottom: 8px; text-align: center; font-weight: 600; font-size: 13px; line-height: 16px; letter-spacing: -.1px; }
.s3-state span { position: absolute; inset: 0; color: transparent; transition: color .14s linear; }
.ar3d-scr:not(.is-link, .is-vpn) .s3-state span:nth-child(1) { color: var(--grey); transition-delay: .12s; }
.is-link .s3-state span:nth-child(2) { color: var(--color-violet-500); transition-delay: .12s; } .is-vpn .s3-state span:nth-child(3) { color: #fff; transition-delay: .12s; }
.s3-shot-1 .s3-place { position: relative; }
/* второй скриншот: выбор страны — список с флагами, выбранная строка крупнее телефона */
.s3-find { flex: none; display: flex; align-items: center; gap: 5px; height: 30px; margin-bottom: 4px; padding: 0 9px; border-radius: 10px; background: var(--color-lavender-100); color: var(--grey); font-weight: 500; font-size: 12px; }
.s3-find svg { width: 14px; height: 14px; }
.s3-place { display: flex; align-items: center; gap: 6px; height: 40px; padding: 0 8px; border-radius: 13px; background: var(--color-lavender-100); font-weight: 600; font-size: 12px; letter-spacing: -.1px; white-space: nowrap; }
.s3-place .s3-flag { flex: none; width: 20px; height: 20px; }
.s3-place i { flex: none; margin-left: auto; width: 13px; height: 13px; border-radius: 50%; background: color-mix(in srgb, var(--color-violet-500) 18%, #fff); }
.s3-shot-1 .s3-place i { transition: background-color .4s linear; }
.is-vpn .s3-shot-1 .s3-place i { background: var(--color-violet-500); }
.s3-shot-2 .s3-place { flex: none; height: 34px; padding: 0 9px 0 7px; gap: 5px; font-size: 11.5px; letter-spacing: -.2px; background: transparent; transform-origin: 22% 50%; }
/* выбранная строка приподнята: в этой перспективе поднятое уходит вверх и влево от своей строки, тень остаётся на месте */
.s3-shot-2 .s3-place.is-on { position: relative; z-index: 1; transform: translate(-5px, -6px) scale(1.12); transform-origin: 50% 50%; background: var(--color-violet-100); box-shadow: 0 14px 46px color-mix(in srgb, var(--ar-shadow) 16%, transparent); }
.s3-place .s3-sig { display: flex; align-items: flex-end; gap: 2px; width: auto; height: 11px; border-radius: 0; background: none; color: color-mix(in srgb, var(--color-violet-500) 55%, #fff); }
.s3-sig u { width: 3px; height: 5px; border-radius: 1px; background: currentColor; } .s3-sig u:nth-child(2) { height: 8px; } .s3-sig u:nth-child(3) { height: 11px; }
.s3-place.is-on .s3-sig { color: var(--color-violet-500); }
.s3-facts { position: absolute; left: 20px; right: 20px; top: 800px; display: flex; justify-content: space-around; text-align: center; color: var(--grey); }
.s3-facts > span { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.s3-facts > span > b { font-size: 22px; line-height: 26px; }

/* экран 2: рейтинг и лента отзывов */
.s3-rate { left: 14px; top: 118px; width: 412px; height: 116px; padding: 10px 18px; border-radius: 24px; background: #fff; display: flex; gap: 20px; justify-content: space-between; box-shadow: 0 10px 34px color-mix(in srgb, var(--ar-shadow) 8%, transparent); }
.s3-avg { position: relative; flex: 1; }
.s3-avg > b { display: block; font: 700 62px/58px -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", system-ui, sans-serif; letter-spacing: 0; font-variant-numeric: tabular-nums; }
.s3-avg > div { display: flex; align-items: center; gap: 8px; margin-top: 8px; font-size: 15px; }
.s3-count { color: var(--grey); font-weight: 600; font-size: 14px; white-space: nowrap; }
.s3-up { position: absolute; left: 104px; top: 34px; display: flex; align-items: center; gap: 2px; font-weight: 600; font-size: 14px; line-height: 18px; color: var(--color-violet-500); white-space: nowrap; transition: opacity .5s linear; }
.s3-up svg { width: 14px; height: 14px; }
.s3-new { width: 158px; font-size: 11px; color: var(--grey); }
.s3-new p { margin: 1px 0 5px; display: flex; justify-content: space-between; font-size: 13px; line-height: 16px; }
.s3-new p b { color: #12a150; font-weight: 600; font-variant-numeric: tabular-nums; }
.s3-new div { display: flex; align-items: center; gap: 7px; height: 14px; }
.s3-new div > span { width: 7px; }
.s3-new i { flex: 1; height: 6px; border-radius: 3px; background: color-mix(in srgb, var(--color-violet-500) 12%, #fff); overflow: hidden; }
.s3-new u { display: block; height: 100%; border-radius: 3px; background: var(--color-violet-500); transition: width .5s ease; }
.s3-feed { position: absolute; left: 14px; top: 248px; width: 412px; transform-style: preserve-3d; }
.s3-review { --y: 0; position: absolute; left: 0; top: 0; width: 412px; height: 74px; padding: 0 18px 0 16px; border-radius: 24px; background: #fff; display: flex; align-items: center; gap: 13px; will-change: transform, opacity;
  box-shadow: 0 10px 34px color-mix(in srgb, var(--ar-shadow) 8%, transparent); transform: translate3d(0, calc(var(--y) * 84px), 2px); transition: transform 1.1s var(--in), opacity .5s linear; }
.s3-review::after, .s3-rate::after, .s3-icon::after, .s3-first::after, .s3-second::after { content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: var(--lift); opacity: 0; transition: opacity 1.1s var(--in); }
:is(.s3-first, .s3-second)::after { border-radius: 26px; }
:is(.s3-first, .s3-second)::after { box-shadow: var(--cast); }   /* под скриншотами тень плотнее, чем под карточками */
.s3-icon::after { box-shadow: 0 24px 80px color-mix(in srgb, var(--ar-shadow) 22%, transparent); }
.s3-review .s3-flag { width: 38px; height: 38px; flex: none; }
.s3-review > span { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.s3-review > span > b { font-size: 17px; line-height: 21px; letter-spacing: -.2px; white-space: nowrap; }
.s3-review > span > span { display: flex; align-items: center; gap: 8px; font-size: 14.5px; line-height: 18px; color: var(--grey); }
.s3-review time { align-self: flex-start; padding-top: 16px; font-size: 14px; line-height: 18px; color: var(--grey); }
.s3-review[data-pos="1"] { --y: 1; } .s3-review[data-pos="2"] { --y: 2; } .s3-review[data-pos="3"] { --y: 3; } .s3-review[data-pos="4"] { --y: 4; } .s3-review[data-pos="5"] { --y: 5; } .s3-review[data-pos="6"] { --y: 6; }
.s3-review[data-pos="7"] { --y: 7; opacity: 0; }
.s3-review[data-pos="-1"] { opacity: 0; }
.s3-review[data-pos="0"] { transition: transform 1.1s var(--in), opacity .2s linear .36s; }   /* проявляется, когда прежний уже ушёл вниз */

/* вылет: глубина в pt экрана, перспектива — от камеры сцены */
.is-out .s3-first { transform: translate3d(24px, -6px, 88px) scale(1.14); }   /* первый выше второго; телефоны здесь стоят вплотную, поэтому за край он не выступает */
.is-out .s3-second { transform: translate3d(24px, 24px, 26px); transition-delay: .06s; }   /* второй ближе к экрану, его верх на 18 pt ниже верха первого */
.is-out .s3-icon { transform: translate3d(8px, -5px, 48px); transition-delay: .1s; }
.is-out .s3-get { transform: translate3d(8px, -4px, 30px); transition-delay: .16s; }
.is-out .s3-rate { transform: translate3d(0, 0, 52px); transition-delay: .1s; }
.is-out .s3-review[data-pos="0"] { transform: translate3d(-10px, 6px, 116px); }
.is-out .s3-review[data-pos="-1"] { transform: translate3d(33px, -10px, 300px); }
.is-out :is(.s3-icon, .s3-rate, .s3-first, .s3-second, .s3-review[data-pos="0"])::after { opacity: 1; }
/* на телефоне край корпуса — у края окна: вылет больше к зрителю, чем вбок */
@media (max-width: 767px) {
  .is-out .s3-rate { transform: translate3d(8px, 0, 40px); }
  .is-out .s3-review[data-pos="0"] { transform: translate3d(12px, 4px, 84px); }
  .is-out .s3-review[data-pos="-1"] { transform: translate3d(24px, -10px, 240px); }
}
@media (prefers-reduced-motion: reduce) { .ar3d-view, .ar3d-view * { transition: none !important; animation: none !important; } }
```

## E17 · Заголовки — Helvetica Neue Bold вместо Bricolage Grotesque

Владелец 22.12: «а шрифт давай заменим на такой» — скриншот первого экрана gemiad.com («Monetize every user. Even the ones  
who never pay.»). Шрифт на скриншоте определён по форме букв: Helvetica Neue Bold, совпадение 16 букв из 16 на 94–97 %  
(Arial и обычная Helvetica — около 90 %). Сам gemiad.com сегодня отдаёт другой шрифт, Manrope: ориентир — скриншот.  
Где: главная, всё, что было набрано Bricolage Grotesque:  
• первый экран — «Stop losing installs»;  
• заголовки разделов, карточек и шагов; цитаты и имена в отзывах; «4 out of 5 users…»;  
• крупные числа: «3.0 → 4.2», «3.7 → 4.2», «0.0 → 4.6», «01–05»; рейтинг и скриншоты в телефонах первого экрана (E16).  
Было: Bricolage Grotesque 700 и 800. Стало: Helvetica Neue Bold, 700 — у этого шрифта нет 800.  
Кегль, интерлиньяж и трекинг прежние: на скриншоте трекинг −0.034 em, у заголовков сайта уже −0.035 em.  
Основной текст, кнопки и меню остаются на Figtree.  
Важно для сборки: Helvetica Neue стоит в системе на Mac и iPhone. На Windows и Android её нет — там встанет Arial или Roboto.  
Чтобы шрифт был одинаковым у всех, нужна веб-лицензия на Helvetica Neue (Monotype); файл со своего Mac на сайт класть нельзя.  
В исходнике: переменная --font-ar-display и вес 700 в стилях заголовков.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `[class*="__variable_"]` | 13 | 1 | 1 | 1 |
| `.ar3d-view` | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
[class*="__variable_"],
.ar3d-view { --font-ar-display: "Helvetica Neue", Helvetica, Arial, sans-serif !important; }
```

## E18 · Меню на всю ширину контента

Владелец 22.12: «меню на всю ширину контента».  
Где: главная, плашка шапки — вверху страницы и при прокрутке.  
Было: 960 px по центру, на 1440 px края 240 и 1200; на экранах 1024 px плашка, наоборот, на 8 px шире контента с каждой стороны.  
Стало: края плашки стоят ровно по краям контента: не шире 1152 px, по бокам 40 px. На 1440 px — 144 и 1296, на 1024 px —  
40 и 984. Высота, скругление, отступы внутри и тень прежние.  
Заодно раздел «How we get it done»: его контейнер 1240 px вместо 1232, как у всех, и заголовок стоял на 4 px левее меню и  
соседних разделов — стал 1232.  
На телефоне (до 640 px) без изменений: плашка почти во весь экран, по 12 px с боков.  
В исходнике: у .ads-header-bar ширина контейнера разделов — max-w-[77rem] минус боковые отступы sm:px-10; .ar-rail-frame — max-width: 77rem.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `body > header .ads-header-bar` | 1 | 0 | 0 | 0 |
| `.ar-rail-frame` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
@media (min-width: 640px) {
  body > header .ads-header-bar { width: min(72rem, calc(100% - 80px)) !important; max-width: none !important; }
}
.ar-rail-frame { max-width: 77rem !important; }
```

## E19 · Первый экран: белый полукруг убран, на фоне — волны из логотипа

Владелец 22.12: «полукруг белый за телефонами можно убрать, нафига он там, а вот взять лого в виде треугольника и сделать эти  
волны вверх на фоне на весь экран».  
Где: главная, первый экран.  
Было: за телефонами белый эллипс (.ar-puddle), фон — четыре размытых фиолетовых пятна, под телефонами белая дымка во всю  
ширину (.ar-floor-fade), нижняя половина экрана белая.  
Стало:  
• эллипса и белой дымки нет; у заголовка они уходят в тон волн (E16);  
• фон — холмы знака Apprating во весь первый экран. Пять холмов логотипа — пять фаз одной волны: она рождается у нижнего края  
плоской, поднимается, заостряется до пика знака и уходит за верх. Контуры сняты с logo.svg, не нарисованы на глаз;  
• волны идут вверх медленно и без остановок: одна сменяет другую за 4.5 с. При загрузке вырастают снизу за 1.8 с, кривая  
cubic-bezier(0.72, 0, 0, 1), вместе с поворотом телефонов;  
• цвет — --color-violet-500, у гребня до 30 %, вниз по волне сходит. Под заголовком и текстом волны бледнеют, к следующему  
разделу — в белый;  
• по гребням волн раз в 2.6 с пролетают тонкие светло-лиловые полоски (--color-violet-100) с мягким светом: то одна, то две навстречу, то три друг за другом в одну  
сторону. Экран проходят за полсекунды, хвост тянется за скоростью: быстрее летит — длиннее. Кривая cubic-bezier(0.72, 0, 0, 1), весь пролёт  
2.2 с, начало и мягкий конец — за краями экрана (владелец 29.12: «давай тут по контурам фона пустим периодично полоски на скорости  
в разные стороны или в одну»). Заодно гребни стали плавными, без граней. 30.12 белый заменён тоном: «свечение не таким белым,  
чуть дать тона фиолетового, а то сильно выделяется»;  
• «меньше движения» — волны стоят, полосок нет. Первый экран ушёл из вида или вкладка скрыта — не рисуются.  
В исходнике: в секции .ar-stage убрать .ar-puddle и .ar-floor-fade; фон .ar-stage-sky — градиент ниже; в него компонент  
с холстом WebGL2 (E19-hero-waves.js), клиентский, после гидратации; нет WebGL2 — остаётся ровный градиент.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `.ar-puddle` | 1 | 0 | 0 | 0 |
| `.ar-scene:not(.ar3d-no) > .ar-floor-fade` | 1 | 0 | 0 | 0 |
| `.ar-stage > .ar-stage-sky` | 1 | 0 | 0 | 0 |
| `.ar-stage` | 1 | 0 | 0 | 0 |
| `.ar-waves` | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.ar-puddle,
.ar-scene:not(.ar3d-no) > .ar-floor-fade { display: none !important; }
.ar-stage > .ar-stage-sky {
  background: linear-gradient(180deg, color-mix(in srgb, var(--color-violet-200) 45%, #fff) 0, color-mix(in srgb, var(--color-violet-100) 70%, #fff) 50%, #fff 100%) !important; overflow: hidden; }
.ar-stage { --ar-veil: #e3d4fb; }   /* средний тон волн у верха заголовка, замер: в него уходят телефоны (E16) */
.ar-waves { position: absolute; left: 0; top: 0; width: 100%; height: 100%; display: block; }
```

## E20 · Флаги стран: круги больше не срезаны снизу

Владелец 22.12: «флаги внутри обрезаны снизу».  
Где: главная — отзывы в телефоне первого экрана, «in up to 150 countries», чипы стран; всё, что берёт /flags/*.svg.  
Было: в 25 файлах из 28 рисунок флага высотой 18, а сам файл 19: снизу пустая полоска, в круге она выглядит как срез.  
У Греции рисунок 17.45, файл 18. У флагов с белым низом (ID, IL, JP) круг сливался с белой карточкой отзыва.  
Стало: файл по высоте рисунка — в каждом из 25 тег svg: height="19" → height="18" viewBox="0 .102 20 18". Рисунки не тронуты.  
GR — height="17.449" viewBox="0 .102 20 17.449". DE и FI высотой 18 верные, им добавлен только viewBox.  
В отзывах телефона поверх флага лёгкий тон --color-violet-500 12 % (правило в E16) — белое отделяется от карточки без обводки.  
Правка в самих файлах, поэтому панель правок её не выключает.  
В исходнике: та же замена в public/flags/*.svg.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|


**Что поменять:** только текст, стили не трогать.

## E21 · Иконка приложения «Your app»: буква A на фиолетовом, как на rankforge; экран приложения — в её цветах

Владелец 22.12: «вот такая иконка у нас теперь, её нужно будет заменить», «и цвета под неё в апке покрасить».  
Где: главная — страница приложения в правом телефоне первого экрана и пример справа в «How we get it done»: список «Your app» в «New campaign» и карточка  
приложения с оценкой.  
Было: контурная буква A на #5A2BD1; кнопка Get синяя; в списке «Your app» вместо иконки лиловый квадрат.  
Стало: иконка из правки E20 для rankforge — фон #8C54E5, белая A со вторым тоном #CBB2F3. Экран приложения в телефоне в этих  
же цветах: Get — #8C54E5, светлый скриншот — от --color-violet-100 к #CBB2F3 (правила в E16).  
В исходнике: заменить файл /mock/apps/you на SVG edits/icons/you.svg — тот же, что в пакете rankforge; в списке «Your app» вместо  
span.bg-accent-violet-soft поставить эту же иконку 16 px.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `[style*="/mock/apps/you.webp"]` | 2 | 0 | 0 | 0 |
| `main .ar-rail-card span.bg-accent-violet-soft.h-4.w-4` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
[style*="/mock/apps/you.webp"] { background-image: url(icons/you.svg) !important; }
main .ar-rail-card span.bg-accent-violet-soft.h-4.w-4 { background: url(icons/you.svg) center / cover !important; border-radius: 4px !important; }
```

## E22 · Первый экран, второй вариант: текст слева, два телефона справа целиком, тень на полу, фон однотонный

Владелец 22.12: «второй вариант расположения сделай классический: слева заголовок, текст, CTA и юзеры, справа два телефона, не  
размывать снизу и скрывать», «тень добавить на пол от них под углом», «фон однотонный верни при этом».  
Вариант: в копии он включается переключателем «Первый экран» справа внизу; в исходник идёт один из двух.  
Где: главная, первый экран.  
Было: телефоны над заголовком, низ растворяется у заголовка; всё по центру; на фоне волны (E19).  
Стало, от 1024 px:  
• две колонки по ширине контента. Слева по левому краю: заголовок (7.1vw, от 76 до 104 px), текст, кнопка, плашка «App Store ·  
флаги · in up to 150 countries». Справа — телефоны. Колонки выровнены по середине друг друга;  
• поза телефонов — правка E24;  
• телефоны видны целиком, без растворения. Размер — по меньшей из сторон: ширина колонки или высота окна минус 144 px;  
• под парой — тень на полу: свет сверху слева спереди, тень уходит вправо и назад, мягче и бледнее с расстоянием. Она  
считается от самих телефонов и поворачивается вместе с ними на входе и за курсором (phone3d/floor.js);  
• фон ровный, --color-violet-100, без волн и градиента. Внизу он сходит в белый под началом следующего раздела, резкой границы  
нет (владелец: «тут не нужно прям границы, размой»).  
До 1024 px: то же друг под другом — текст по центру, ниже телефоны целиком.  
Тексты и порядок слов прежние. Вход телефонов, вылет частей и лента — как в E16.  
В исходнике: сетка на контейнере первого экрана; сцене телефонов передать режим «split» (в копии — data-ar-hero на <html>);  
E19 в этом варианте не нужна.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `.ar-waves` | 0 | 0 | 0 | 0 |
| `.ar-stage` | 1 | 0 | 0 | 0 |
| `.ar-stage > .ar-stage-sky` | 1 | 0 | 0 | 0 |
| `.ar-scene > .ar3d-view` | 0 | 0 | 0 | 0 |
| `.ar-scene .ar3d-room` | 0 | 0 | 0 | 0 |
| `.ar-stage .ar-display` | 1 | 0 | 0 | 0 |
| `main > .ar-stage` | 1 | 0 | 0 | 0 |
| `main > .ar-stage + section` | 1 | 0 | 0 | 0 |
| `.ar-stage > .text-center` | 1 | 0 | 0 | 0 |
| `.ar-stage .ar-scene` | 1 | 0 | 0 | 0 |
| `.ar-stage .text-center > .ar-stage-copy` | 3 | 0 | 0 | 0 |
| `.ar-stage .text-center > .ar-stage-copy.hero-cta` | 1 | 0 | 0 | 0 |
| `.ar-stage .text-center > .ar-stage-copy.ar-store` | 1 | 0 | 0 | 0 |
| `.ar-stage .ar-stage-copy > p` | 1 | 0 | 0 | 0 |
| `.ar-stage .ar-stage-copy.hero-cta` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.ar-waves { display: none; }
.ar-stage { background: var(--color-violet-100); }
.ar-stage > .ar-stage-sky { background: var(--color-violet-100) !important; }
/* телефоны целиком: без растворения снизу и без обрезки сценой */
.ar-scene > .ar3d-view { inset: -140px -50vw -140px; overflow: visible; -webkit-mask-image: none; mask-image: none; }
.ar-scene > .ar3d-view::after { display: none; }
.ar-scene .ar3d-room { inset: 140px 50vw; }
.ar-stage .ar-display { margin-top: 0; }
main > .ar-stage { box-shadow: 0 1px 0 var(--color-violet-100); }   /* при дробном масштабе окна на стыке просвечивала светлая линия */
/* граница с разделом ниже размыта: фон первого экрана сходит в белый под первыми 340 px раздела */
main > .ar-stage + section { background: linear-gradient(180deg, var(--color-violet-100) 0, color-mix(in srgb, var(--color-violet-100) 94%, transparent) 50px, color-mix(in srgb, var(--color-violet-100) 76%, transparent) 105px,
  color-mix(in srgb, var(--color-violet-100) 50%, transparent) 165px, color-mix(in srgb, var(--color-violet-100) 24%, transparent) 225px, color-mix(in srgb, var(--color-violet-100) 6%, transparent) 285px, transparent 340px); }

@media (min-width: 1024px) {
  .ar-stage { padding-top: 104px; padding-bottom: 40px; }
  .ar-stage > .text-center {
    display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.16fr); grid-template-rows: 1fr auto auto auto auto 1fr; column-gap: 24px; text-align: left; justify-items: start; }
  .ar-stage .ar-scene { grid-column: 2; grid-row: 1 / -1; width: 100%; height: clamp(560px, calc(100svh - 144px), 760px); }
  .ar-stage .ar-display { grid-column: 1; grid-row: 2; font-size: clamp(76px, 7.1vw, 104px); }
  .ar-stage .text-center > .ar-stage-copy { grid-column: 1; grid-row: 3; margin-left: 0; margin-right: 0; }
  .ar-stage .text-center > .ar-stage-copy.hero-cta { grid-row: 4; }
  .ar-stage .text-center > .ar-stage-copy.ar-store { grid-row: 5; }
  .ar-stage .ar-stage-copy > p { margin-inline: 0; text-align: left; }
  .ar-stage .ar-stage-copy.hero-cta { justify-content: flex-start; }
}
@media (max-width: 1023px) {   /* друг под другом: сначала текст, ниже телефоны целиком */
  .ar-stage > .text-center { display: flex; flex-direction: column; align-items: center; }
  .ar-stage .ar-scene { order: 9; width: 100%; max-width: 560px; height: auto; aspect-ratio: 18.8 / 21; margin-top: 8px; }
  .ar-stage { padding-bottom: 48px; }
}
```

## E23 · Первый экран: строка «App Store · флаги · in up to 150 countries» без подложки

Владелец 22.12: «это просто без подложки».  
Где: главная, первый экран, под кнопкой.  
Было: белая полупрозрачная плашка со скруглением 999 px, рамкой 1 px и отступами 8 / 16 / 8 / 18.  
Стало: просто строка на фоне; слева она стоит по краю текста и кнопки. Кольца между флагами — в тон фона, а не белые.  
Текст, флаги и разделитель прежние.  
В исходнике: у .ar-store убрать background, border и padding; у .ar-flag кольцо — var(--color-violet-100).

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `.ar-stage .ar-store` | 1 | 0 | 0 | 0 |
| `.ar-stage .ar-store .ar-flag` | 5 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.ar-stage .ar-store { background: none; border-color: transparent; border-width: 0; padding: 0; }
.ar-stage .ar-store .ar-flag { box-shadow: 0 0 0 2px var(--color-violet-100); }
```

## E24 · Телефоны первого экрана: поза с картинки владельца

Владелец 22.12, к картинке с двумя iPhone: «вот так в точности разложи телефоны между собой»; затем: «телефоны замени и на первом  
варианте и переключалку сделай».  
В копии поза переключается справа внизу: «Телефоны: как на картинке / параллельно». Работает в обоих вариантах первого экрана.  
Где: главная, первый экран.  
Было: оба телефона в одной позе, параллельно (E16).  
Стало: длинные края параллельны, левый выше и смотрит чуть влево и вверх, правый ниже и повёрнут вправо, перспективы нет.  
Повороты x / y / z, рад: левый −0.294 / −0.250 / −0.284, правый −0.091 / 0.419 / −0.301; места в единицах модели (корпус  
7.3 × 15): левый −3.64 / 1.94, правый 3.78 / −1.35. Углы сняты с картинки по краям экранов и корпусов. Просвет между  
корпусами 0.9 вместо 1.8 на картинке: владелец попросил сдвинуть телефоны ближе. Пара стала уже,  
поэтому телефоны на 5 % крупнее: в варианте «Текст слева» и на узких экранах.  
Вход, наклон за курсором и содержимое экранов — как в E16. Сдвиги вылетевших частей под новый наклон — ниже.  
В исходнике: сцене телефонов передать позу «ref» (в копии — data-ar-phones на <html>), набор POSE в phone3d/scene.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `[data-ar-phones="ref"] .is-out .s3-first` | 0 | 0 | 0 | 0 |
| `[data-ar-phones="ref"] .is-out .s3-second` | 0 | 0 | 0 | 0 |
| `[data-ar-phones="ref"] .is-out .s3-icon` | 0 | 0 | 0 | 0 |
| `[data-ar-phones="ref"] .is-out .s3-get` | 0 | 0 | 0 | 0 |
| `[data-ar-phones="ref"] .is-out .s3-rate` | 0 | 0 | 0 | 0 |
| `[data-ar-phones="ref"] .is-out .s3-review[data-pos="0"]` | 0 | 0 | 0 | 0 |
| `[data-ar-phones="ref"] .is-out .s3-review[data-pos="-1"]` | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
/* телефоны повёрнуты иначе, чем в E16, поэтому вылет уводит части вбок и вверх: сдвиги возвращают их на те же места экрана */
[data-ar-phones="ref"] .is-out .s3-first { transform: translate3d(-70px, 4px, 88px) scale(1.17); }
[data-ar-phones="ref"] .is-out .s3-second { transform: translate3d(-8px, 36px, 26px); }
[data-ar-phones="ref"] .is-out .s3-icon { transform: translate3d(-24px, 5px, 48px); }
[data-ar-phones="ref"] .is-out .s3-get { transform: translate3d(-12px, 2px, 30px); }
[data-ar-phones="ref"] .is-out .s3-rate { transform: translate3d(2px, 11px, 52px); }
[data-ar-phones="ref"] .is-out .s3-review[data-pos="0"] { transform: translate3d(-3px, 31px, 116px); }
[data-ar-phones="ref"] .is-out .s3-review[data-pos="-1"] { transform: translate3d(51px, 54px, 300px); }
@media (max-width: 767px) {
  [data-ar-phones="ref"] .is-out .s3-rate { transform: translate3d(7px, 9px, 40px); }
  [data-ar-phones="ref"] .is-out .s3-review[data-pos="0"] { transform: translate3d(5px, 22px, 84px); }
  [data-ar-phones="ref"] .is-out .s3-review[data-pos="-1"] { transform: translate3d(45px, 44px, 240px); }
}
```

## E25 · Разделы: короткие названия над заголовками, те же названия в меню шапки

Владелец 22.12: «мелкие подзаголовки назови понятно и кратко и добавь в меню сверху, чтоб был быстрый переход».  
Где: главная — подписи капсом над заголовками десяти разделов и шапка.  
Было → стало:  
• WHAT WE DO → SERVICE; HOW IT WORKS → PROCESS; CLIENTS → RESULTS; WHY IT MATTERS → IMPACT; WHEN YOU NEED IT → USE CASES;  
CLIENTS SAY → REVIEWS; GEO → COUNTRIES. Прежними остались WHY US, TEAM, FAQ и GET STARTED: они уже короткие и понятные;  
• в шапке между логотипом и кнопкой — все десять разделов. Нажатие плавно прокручивает к разделу: подпись встаёт на  
128 px от верха окна (на телефоне 104). Раздел на экране подсвечен в меню фиолетовым. GET STARTED в меню нет: туда ведёт кнопка Grow my app;  
• уже 1240 px пункты не помещаются в ряд — вместо них кнопка меню справа, список открывается под шапкой, кнопка становится крестиком.  
Закрывают его крестик, нажатие мимо, Esc и выбор раздела.  
Вид меню (владелец: «меню капсом и мельче, а между разделами тоже меньше пробела, и сделай ховер как в rankforge: плавно засвет  
ховера и тускнеют остальные»; 24.12: «ещё меньше текст в меню», «на один, не так мелко», потом «чуть больше, но без капса»): обычные строчные 13 px (30.12: «хочется чуть мельче шрифт тут», до этого 14), шаг 18 px. До этого был капс 15, затем 12 и 11 px. Пункт под мышью — 100 %, остальные гаснут до 32 %  
за 0.45 с и возвращаются за 0.7 с, cubic-bezier(0.4, 0, 0.2, 1) — те же числа, что в шапке rankforge.  
Ход списка: вперёд cubic-bezier(0.72, 0, 0, 1), назад cubic-bezier(1, 0, 0.28, 1).  
В исходнике: id (service, results, impact, use-cases, why-us, reviews, team, countries, faq) и scroll-margin-top — на подписи раздела,  
id process — на самом .ar-rail-section, он прилипает к верху; id results — на неподвижном контейнере сцены (E44); меню — компонент шапки со ссылками на них. В копии всё это делает парный скрипт E25-section-names-menu.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main p.ar-stack-eyebrow` | 12 | 0 | 0 | 0 |
| `main > .ar-rail-section` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main p.ar-stack-eyebrow { scroll-margin-top: 128px; }
main > .ar-rail-section { scroll-margin-top: 0; }
@media (max-width: 639px) { main p.ar-stack-eyebrow { scroll-margin-top: 104px; } }
.arM { display: none; flex: 1; justify-content: center; gap: 18px; white-space: nowrap; animation: arM-in .3s linear; }
.arM a, .arM__p a { color: var(--color-navy-500); font-weight: 600; text-decoration: none; transition: color .2s linear; }
.arM a { position: relative; font-size: 13px; line-height: 40px; opacity: .74; transition: color .2s linear, opacity .7s cubic-bezier(0.4, 0, 0.2, 1); }
.arM a[aria-current] { opacity: 1; }
:is(.arM, .arM__p) a[aria-current] { color: var(--color-violet-500); }
/* наведение — как в шапке rankforge: пункт под мышью яркий, остальные гаснут до 32 %; зона пункта — до середины промежутка, ряд не мигает */
@media (hover: hover) {
  .arM a::after { content: ''; position: absolute; inset: -10px -8px; }
  .arM:has(> a:hover) > a { opacity: .32; transition: color .2s linear, opacity .45s cubic-bezier(0.4, 0, 0.2, 1); }
  .arM > a:hover { opacity: 1 !important; }
  .arM__p a:not([aria-current]):hover { color: var(--color-violet-500); }
}
@keyframes arM-in { from { opacity: 0; } }

.arM__b { position: relative; flex: none; width: 44px; height: 44px; border-radius: 50%; background: var(--color-violet-100); cursor: pointer; animation: arM-in .3s linear; }
.arM__b i { position: absolute; left: 13px; top: 21px; width: 18px; height: 2px; border-radius: 1px; background: var(--color-navy-500); transform: translateY(-3.5px); transition: transform .35s cubic-bezier(1, 0, 0.28, 1); }
.arM__b i + i { transform: translateY(3.5px); }
.is-menu .arM__b i { transform: rotate(45deg); transition: transform .5s cubic-bezier(0.72, 0, 0, 1); }
.is-menu .arM__b i + i { transform: rotate(-45deg); }
.arM__v { position: fixed; inset: 0; z-index: -1; background: color-mix(in srgb, var(--color-navy-500) 18%, transparent); opacity: 0; visibility: hidden; transition: opacity .35s linear, visibility 0s .35s; }
.arM__p { position: absolute; top: calc(100% + 8px); right: max(40px, calc((100% - 72rem) / 2)); width: 260px; max-height: calc(100svh - 110px); overflow: auto; padding: 12px; border-radius: 28px; background: #fff; box-shadow: var(--ar-plate-shadow);
  display: grid; opacity: 0; visibility: hidden; transform: translateY(-16px); transition: transform .35s cubic-bezier(1, 0, 0.28, 1), opacity .25s linear .1s, visibility 0s .35s; }
.arM__p a { padding: 0 16px; font-size: 16px; line-height: 44px; border-radius: 16px; }
.is-menu .arM__v { opacity: 1; visibility: visible; transition: opacity .35s linear; }
.is-menu .arM__p { opacity: 1; visibility: visible; transform: none; transition: transform .5s cubic-bezier(0.72, 0, 0, 1), opacity .25s linear; }
@media (min-width: 1240px) { .arM { display: flex; } .arM__b, .arM__p, .arM__v { display: none; } }
@media (max-width: 639px) { .arM__p { left: 12px; right: 12px; width: auto; } }
@media (prefers-reduced-motion: reduce) { .arM__b i, .arM__p, .arM__v { transition: none !important; } }
```

## E26 · «Three situations where the rating is the thing in the way»: иконка в каждой карточке

Владелец 22.12: «тут делаем иконки релевантно каждому блоку в стиле таких градиентов и простых форм, как у лого».  
Где: главная, раздел Use cases, три карточки.  
Было: только текст; теги с ценой стояли над заголовком, а у третьей карточки тегов нет — её заголовок был выше остальных;  
на компьютере заголовок второй карточки в две строки, у первой и третьей в одну.  
Стало: в левом верхнем углу карточки — иконка 80 px (на телефоне 64), теги — в той же строке справа. Заголовки всех  
трёх карточек на одной линии и в две строки: «You are / buying ads», «Organic ratings / turned negative», «The app has /  
just launched» (владелец 22.12: «все 3 блока с заголовками в 2 строчки»), поэтому и тексты начинаются вровень.  
Иконки собраны как знак в логотипе: одна простая форма повторена слоями одного цвета, слои от бледного (20 %) до  
сплошного:  
• You are buying ads — рупор, волны расходятся от раструба;  
• Organic ratings turned negative — звезда, которая слой за слоем проседает вниз;  
• The app has just launched — ракета над холмами из знака.  
Цвет — цвет знака #9865E8, на фиолетовой карточке — белый.  
В исходнике: иконки — edits/icons/case-ads.svg, case-rating.svg, case-launch.svg (fill="currentColor"), их лучше вставить  
инлайном первым элементом карточки; здесь они поставлены маской, чтобы не менять разметку. У карточек этого раздела —  
сетка из двух колонок: иконка и теги, под ними заголовок, текст и кнопка во всю ширину.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `.ar-swipe:has(.ar-tile-tags) .ar-tile` | 3 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) .ar-tile-accent` | 1 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) > :nth-child(1)` | 1 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) > :nth-child(2)` | 1 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) > :nth-child(3)` | 1 | 0 | 0 | 0 |
| `.ar-swipe .ar-tile > .ar-tile-tags` | 2 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) .ar-tile > .ar-tile-title` | 3 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) .ar-tile > .ar-tile-body` | 3 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) .ar-tile > .ar-tile-action` | 3 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.ar-swipe:has(.ar-tile-tags) .ar-tile {
  --ic: 80px;
  display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-rows: auto auto 1fr auto; gap: 12px 8px;
}
.ar-swipe:has(.ar-tile-tags) .ar-tile::before {
  content: ""; width: var(--ic); height: var(--ic); margin: -4px 0 0 -4px; background: #9865E8;
  -webkit-mask: var(--ic-src) center / contain no-repeat; mask: var(--ic-src) center / contain no-repeat;
}
.ar-swipe:has(.ar-tile-tags) .ar-tile-accent::before { background: var(--color-white-000); }
.ar-swipe:has(.ar-tile-tags) > :nth-child(1) { --ic-src: url("icons/case-ads.svg"); }
.ar-swipe:has(.ar-tile-tags) > :nth-child(2) { --ic-src: url("icons/case-rating.svg"); }
.ar-swipe:has(.ar-tile-tags) > :nth-child(3) { --ic-src: url("icons/case-launch.svg"); }
.ar-swipe .ar-tile > .ar-tile-tags { grid-area: 1 / 2; align-self: start; justify-content: flex-end; }
.ar-swipe:has(.ar-tile-tags) .ar-tile > .ar-tile-title { grid-area: 2 / 1 / 3 / -1; max-width: 7.7em; }   /* всегда две строки; делит их text-wrap: balance, он уже стоит */
.ar-swipe:has(.ar-tile-tags) .ar-tile > .ar-tile-body { grid-area: 3 / 1 / 4 / -1; }
.ar-swipe:has(.ar-tile-tags) .ar-tile > .ar-tile-action { grid-area: 4 / 1 / 5 / -1; }
@media (max-width: 767px) {
  .ar-swipe:has(.ar-tile-tags) .ar-tile { --ic: 64px; }
  .ar-swipe .ar-tile > .ar-tile-tags { row-gap: 4px; }   /* два тега в столбик — не выше иконки, заголовки остаются на одной линии */
}
@media (max-width: 350px) { .ar-swipe:has(.ar-tile-tags) .ar-tile > .ar-tile-title { font-size: 22px; } }   /* «turned negative» не помещалось в строку */
```

## E27 · «Three situations…»: все карточки бледные, под курсором карточка плавно заливается фиолетовым, растёт и даёт тень

Владелец 22.12: «ховер на блоки и увеличение их немного, как на ранкфордже, и без глюков сразу, почини это навсегда:  
чтоб тень нормально перекрывала соседние объекты, плавно и без скачков»; следом: «дёргано ховер  
работает, нет плавности», «быстрее, но равномерно».  
Где: главная, раздел Use cases, три карточки. Они ведут к действию: в каждой есть кнопка. Карточки без действия при  
наведении не меняются — решение владельца от 16.12.  
30.12: «вот тут уже нужен ховер фиолетовый, но чтоб нормально плавно всё переходило, а не дёргано», «дефолт все бледные».  
Было: наведения не было, первая карточка фиолетовая всегда.  
Стало: карточка растёт до 103 %, под ней проявляется размытая тень в тон сайта. 0.26 с туда и столько же обратно, ход ровный.  
В покое все три карточки бледные, на телефоне тоже. Под курсором карточка становится фиолетовой — той же, какой была первая: белые тексты, теги и  
иконка, белая кнопка с тёмной надписью. Цвет растекается от места, где вошёл курсор, мягким краем в 180 px, 0.45 с; курсор ушёл — стекает к  
месту, где он вышел.  
Почему цвет не дёргается: части не перекрашиваются каждая сама. Фиолетовая карточка — вторая копия поверх бледной, её открывает одна маска. Простое  
перекрашивание пробовали: на полпути буквы и кнопка сравнивались по тону с фоном, и карточка на 0.1 с гасла целиком.  
Почему не скачет — это правило для всех карточек:  
• тень не у самой карточки, а отдельным слоем в той же ячейке, поверх всех карточек (z-index 1). Тень рисуется только  
снаружи своего прямоугольника, поэтому свою карточку она не закрывает, а на соседние ложится;  
• порядок слоёв при наведении не меняется: никаких z-index в :hover. От него тень пропадает под соседом рывком;  
• рост и тень считаются от одного пройденного пути, скорость постоянная. Кривая с резким вылетом проходила четверть пути  
за кадр, а переход CSS при уходе мыши на полпути начинает заново — это и были рывки;  
• меняются только масштаб и прозрачность слоя тени, сам box-shadow не анимируется;  
• наведение ловит ячейка: она стоит на месте, и на краю карточка не дрожит;  
• только для мыши: на телефоне после касания ничего не залипает.  
В исходнике: класс ar-tile-accent у первой карточки снять; обернуть карточку в ячейку сетки (position: relative; display: grid, без z-index), рядом с  
карточкой — пустой слой тени; внутри карточки — её копия с классом ar-tile-accent, без кнопки, aria-hidden; в кнопке — копия надписи на белом; ход — в edits/E27-tile-hover.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|


**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.arT { position: relative; display: grid; min-width: 0; }
.arT > .ar-tile { min-width: 0; }
.arT > .arT__s {
  position: absolute; inset: 0; z-index: 1; pointer-events: none; border-radius: 32px; opacity: 0;
  box-shadow: 0 53px 110px 0 color-mix(in srgb, color-mix(in srgb, var(--color-violet-500) 60%, var(--color-navy-500)) 22%, transparent);
}
@supports (corner-shape: squircle) { .arT > .arT__s { border-radius: 59px; corner-shape: squircle; } }
/* фиолетовая копия карточки и белая копия кнопки: одна волна, --hx и --hy — откуда она идёт, --hr — докуда дошла */
.arT > .ar-tile { position: relative; }
.arT > .ar-tile > .ar-tile-action { position: relative; z-index: 2; }
.arT .ar-tile-action .arB__fill { background: var(--accent); }
.arT .arT__lit { position: absolute; inset: 0; z-index: 1; min-height: 0; margin: 0; pointer-events: none; visibility: hidden; }
main .ar-swipe .arT .arT__lit .ar-tile-body { color: var(--color-white-000) !important; }
.arT__btn { position: absolute; inset: 0; z-index: 1; display: flex; align-items: center; justify-content: center; gap: inherit; padding: inherit; border-radius: inherit; corner-shape: inherit; pointer-events: none; visibility: hidden; background: var(--color-white-000); color: var(--color-navy-500); }
.arT__lit, .arT__btn {
  --wave: radial-gradient(circle at calc(var(--hx) - var(--bx, 0px)) calc(var(--hy) - var(--by, 0px)), #000 calc(var(--hr) - 180px), rgb(0 0 0 / .84) calc(var(--hr) - 135px), rgb(0 0 0 / .5) calc(var(--hr) - 90px), rgb(0 0 0 / .16) calc(var(--hr) - 45px), transparent var(--hr));
}
.arT > .is-lit :is(.arT__lit, .arT__btn) { visibility: visible; -webkit-mask-image: var(--wave); mask-image: var(--wave); }
.arT > .is-lit.is-full :is(.arT__lit, .arT__btn) { -webkit-mask-image: none; mask-image: none; }
.arT > .is-lit .btn:not(.arB) { background: var(--color-white-000); color: var(--color-navy-500); }   /* без E03 */
@media (prefers-reduced-motion: reduce) { .arT > .is-lit :is(.arT__lit, .arT__btn) { -webkit-mask-image: none; mask-image: none; opacity: var(--hk); } }
@media (hover: hover) and (pointer: fine) {
  .arT > .ar-tile { will-change: transform; }
  .arT > .arT__s { will-change: transform, opacity; }
}
@media (max-width: 767px) { .arT > .arT__s { display: none; } }
```

## E28 · Первый экран, фон: белый, из-за телефонов расходится фиолетовая вспышка с диагональными полосами

Владелец 22.12: «давай фон такой попробуем, только в наших цветах, по умолчанию белый, а вспышка идёт фиолетовым» —  
пример celestiaagency.framer.website.  
Вариант: в копии включается переключателем «Фон» справа внизу; в исходник идёт один из двух.  
Где: главная, первый экран, оба расположения («По центру» и «Текст слева»).  
Было: ровный --color-violet-100 (текст слева) или волны из логотипа на сиреневом (по центру).  
Стало: фон белый. Раз в 2.8 с из-за телефонов расходится кольцо: пять линий, разрезанных диагональными полосами, у  
каждой мягкий ореол. Экран оно проходит примерно за полторы секунды, дальше фон чистый до следующей  
вспышки; на телефоне экран выше и уже, кольцо идёт почти весь цикл.  
Скорость — как в примере на экране 144 Гц: там время идёт по кадрам, и на 60 Гц он в 2.4 раза медленнее (владелец: «в рефе  
частоты выше и плавнее всё»). Здесь время по часам, на любом экране ход одинаковый. Чёткость — полная, до 2×.  
Из примера один в один: число и яркость линий, шаг полос, скорость кольца, сдвиг трёх слоёв, от которого у линий цветные края.  
Своё:  
• цвет: в примере свет на чёрном, здесь тон на белом. Три слоя вместе дают --color-violet-500, снаружи край сиреневый,  
изнутри голубовато-лиловый;  
• середина кольца — за телефонами, а не в центре окна;  
• под текстом вспышка бледнее, до --color-violet-200: заголовок и подписи читаются и в этот момент;  
• к нижнему краю первого экрана она сходит в белый, границы со следующим разделом нет; в «По центру» — уже у заголовка, вместе  
с телефонами (E16);  
• кромки полос сглажены, в примере они лесенкой.  
Между вспышками, вне экрана и в скрытой вкладке ничего не рисуется. Если в системе выключена анимация — просто белый фон.  
В исходнике: у .ar-stage и .ar-stage-sky фон белый, волны (E19) не нужны, холст — edits/E28-hero-flash.js; размытие  
границы из E22 и сиреневое кольцо у флагов из E23 тогда тоже не нужны.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `.ar-waves` | 0 | 0 | 0 | 0 |
| `.ar-stage` | 1 | 0 | 0 | 0 |
| `.ar-stage > .ar-stage-sky` | 1 | 0 | 0 | 0 |
| `.ar-flash` | 0 | 0 | 0 | 0 |
| `main > .ar-stage` | 1 | 0 | 0 | 0 |
| `main > .ar-stage + section` | 1 | 0 | 0 | 0 |
| `.ar-stage .ar-store .ar-flag` | 5 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.ar-waves { display: none; }
.ar-stage { background: var(--color-white-000); }
.ar-stage > .ar-stage-sky { background: var(--color-white-000) !important; overflow: hidden; }
.ar-flash { position: absolute; left: 0; top: 0; width: 100%; height: 100%; display: block; }
main > .ar-stage { box-shadow: none; }
main > .ar-stage + section { background: none; }
.ar-stage .ar-store .ar-flag { box-shadow: 0 0 0 2px var(--color-white-000); }
.ar-stage { --ar-veil: var(--color-white-000); }   /* цвет градиента у телефонов (E16) */
```

## E29 · Иконки Use cases, вариант «Объём»

Владелец 22.12: «иконки пока не нравятся, давай другие варианты; можно в изометрии, как на appbooster, попробовать,  
но вот такими слоями с переходами цветов».  
Где: главная, раздел Use cases, три карточки. Меняется только картинка в левом верхнем углу; место, теги и заголовки — E26.  
Варианты переключаются справа внизу, «Иконки»: Объём (E29) · Слои (E30) · Плитки (E31, по умолчанию) · Прежние (E26).  
Общее: изометрия 30°, как у наград на appbooster.com; слои идут от бледного к насыщенному фиолетовому, на гранях мягкий  
переход цвета; на фиолетовой карточке — белые слои.  
«Объём» — предмет стоит на двух ступенях, от них по полу расходятся волны: рупор — реклама, звезда — рейтинг, ракета — запуск.  
30.12: у каждой иконки две версии — фиолетовая для бледной карточки и белая (-on) для фиолетовой, под курсором (E27).  
В исходнике: edits/icons/iso-solid-ads.svg, -rating.svg, -launch.svg и те же с -on — цветные svg, маска из E26 не нужна.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `.ar-swipe:has(.ar-tile-tags) .ar-tile` | 3 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) .ar-tile-accent` | 1 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) > :nth-child(1)` | 1 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) > :nth-child(2)` | 1 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) > :nth-child(3)` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.ar-swipe:has(.ar-tile-tags) .ar-tile { --ic: 112px; }
.ar-swipe:has(.ar-tile-tags) .ar-tile::before { margin: -12px 0 0 -4px; background: var(--ic-iso) left bottom / contain no-repeat; -webkit-mask: none; mask: none; }
.ar-swipe:has(.ar-tile-tags) .ar-tile-accent::before { background-image: var(--ic-iso-on); }
.ar-swipe:has(.ar-tile-tags) > :nth-child(1) { --ic-iso: url("icons/iso-solid-ads.svg"); --ic-iso-on: url("icons/iso-solid-ads-on.svg"); }
.ar-swipe:has(.ar-tile-tags) > :nth-child(2) { --ic-iso: url("icons/iso-solid-rating.svg"); --ic-iso-on: url("icons/iso-solid-rating-on.svg"); }
.ar-swipe:has(.ar-tile-tags) > :nth-child(3) { --ic-iso: url("icons/iso-solid-launch.svg"); --ic-iso-on: url("icons/iso-solid-launch-on.svg"); }
@media (max-width: 767px) { .ar-swipe:has(.ar-tile-tags) .ar-tile { --ic: 84px; } }
```

## E30 · Иконки Use cases, вариант «Слои»

Владелец 22.12: «иконки пока не нравятся, давай другие варианты; можно в изометрии, как на appbooster, попробовать,  
но вот такими слоями с переходами цветов».  
Где: главная, раздел Use cases, три карточки. Меняется только картинка в левом верхнем углу; место, теги и заголовки — E26.  
Варианты переключаются справа внизу, «Иконки»: Объём (E29) · Слои (E30) · Плитки (E31, по умолчанию) · Прежние (E26).  
Общее: изометрия 30°, как у наград на appbooster.com; слои идут от бледного к насыщенному фиолетовому, на гранях мягкий  
переход цвета; на фиолетовой карточке — белые слои.  
«Слои» — силуэт лежит на полу и повторён пятью слоями: рупор и ракета поднимаются, звезда сходит по слоям вниз.  
30.12: у каждой иконки две версии — фиолетовая для бледной карточки и белая (-on) для фиолетовой, под курсором (E27).  
В исходнике: edits/icons/iso-sheets-ads.svg, -rating.svg, -launch.svg и те же с -on — цветные svg, маска из E26 не нужна.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `.ar-swipe:has(.ar-tile-tags) .ar-tile` | 3 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) .ar-tile-accent` | 1 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) > :nth-child(1)` | 1 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) > :nth-child(2)` | 1 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) > :nth-child(3)` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.ar-swipe:has(.ar-tile-tags) .ar-tile { --ic: 96px; }
.ar-swipe:has(.ar-tile-tags) .ar-tile::before { margin: -4px 0 0 -2px; background: var(--ic-iso) left bottom / contain no-repeat; -webkit-mask: none; mask: none; }
.ar-swipe:has(.ar-tile-tags) .ar-tile-accent::before { background-image: var(--ic-iso-on); }
.ar-swipe:has(.ar-tile-tags) > :nth-child(1) { --ic-iso: url("icons/iso-sheets-ads.svg"); --ic-iso-on: url("icons/iso-sheets-ads-on.svg"); }
.ar-swipe:has(.ar-tile-tags) > :nth-child(2) { --ic-iso: url("icons/iso-sheets-rating.svg"); --ic-iso-on: url("icons/iso-sheets-rating-on.svg"); }
.ar-swipe:has(.ar-tile-tags) > :nth-child(3) { --ic-iso: url("icons/iso-sheets-launch.svg"); --ic-iso-on: url("icons/iso-sheets-launch-on.svg"); }
@media (max-width: 767px) { .ar-swipe:has(.ar-tile-tags) .ar-tile { --ic: 76px; } }
```

## E31 · Иконки Use cases, вариант «Плитки»

Владелец 22.12: «иконки пока не нравятся, давай другие варианты; можно в изометрии, как на appbooster, попробовать,  
но вот такими слоями с переходами цветов».  
Где: главная, раздел Use cases, три карточки. Меняется только картинка в левом верхнем углу; место, теги и заголовки — E26.  
Варианты переключаются справа внизу, «Иконки»: Объём (E29) · Слои (E30) · Плитки (E31, по умолчанию) · Прежние (E26).  
Общее: изометрия 30°, как у наград на appbooster.com; слои идут от бледного к насыщенному фиолетовому, на гранях мягкий  
переход цвета; на фиолетовой карточке — белые слои.  
«Плитки» — стопка плиток-иконок приложения, знак на верхней. Владелец: «у иконок чуть длиннее, уходящие в фейд совсем» — в стопке  
семь плиток вместо четырёх, каждая следующая бледнее, нижняя почти сливается с карточкой. Тон слоёв посчитан от цвета карточек  
#8c54e5 и #f6f3fb: поменяется цвет карточки — пересобрать svg (tools/icons/soft.py).  
29.12, владелец: «тут тоньше линии у иконок и нежнее переход» — плиток тринадцать вместо семи, каждая втрое тоньше (2 вместо 6.5), знак на верхней  
тоже тоньше; цвет от верхней плитки к карточке идёт непрерывно, без скачка после первой. Высота стопки прежняя.  
Третья карточка — знак Play вместо ракеты (владелец 23.12: «иконка ракеты убогая», «что ещё можно за запуск  
поставить не из ракет»; из шести знаков он выбрал Play).  
30.12: у каждой иконки две версии — фиолетовая для бледной карточки и белая (-on) для фиолетовой, под курсором (E27).  
В исходнике: edits/icons/iso-tiles-ads.svg, -rating.svg, -launch.svg и те же с -on — цветные svg, маска из E26 не нужна.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `.ar-swipe:has(.ar-tile-tags) .ar-tile` | 3 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) .ar-tile-accent` | 1 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) > :nth-child(1)` | 1 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) > :nth-child(2)` | 1 | 0 | 0 | 0 |
| `.ar-swipe:has(.ar-tile-tags) > :nth-child(3)` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.ar-swipe:has(.ar-tile-tags) .ar-tile { --ic: 100px; }
.ar-swipe:has(.ar-tile-tags) .ar-tile::before { height: calc(var(--ic) * 116 / 96); margin: -8px 0 -10px -2px; background: var(--ic-iso) left bottom / contain no-repeat; -webkit-mask: none; mask: none; }
.ar-swipe:has(.ar-tile-tags) .ar-tile-accent::before { background-image: var(--ic-iso-on); }
.ar-swipe:has(.ar-tile-tags) > :nth-child(1) { --ic-iso: url("icons/iso-tiles-ads.svg"); --ic-iso-on: url("icons/iso-tiles-ads-on.svg"); }
.ar-swipe:has(.ar-tile-tags) > :nth-child(2) { --ic-iso: url("icons/iso-tiles-rating.svg"); --ic-iso-on: url("icons/iso-tiles-rating-on.svg"); }
.ar-swipe:has(.ar-tile-tags) > :nth-child(3) { --ic-iso: url("icons/iso-tiles-launch.svg"); --ic-iso-on: url("icons/iso-tiles-launch-on.svg"); }
@media (max-width: 767px) { .ar-swipe:has(.ar-tile-tags) .ar-tile { --ic: 78px; } }
```

## E32 · Один тёмный тон: тексты, подписи и примеры — в navy заголовков, без нейтрального чёрного и серого

Где: главная целиком — описания под заголовками разделов, подписи, названия стран, кнопка Book a demo, подвал, интерфейсы в  
примерах («How we get it done», «Your app’s first impression?»): полосы оценок, переключатели, рамки, кнопка GET.  
Было: заголовки и карточки — navy #0D093A, а всё, что берёт общий токен --color-ink-900, — нейтральный чёрный #0B0B0C и  
серые от него: 72, 60, 32, 16 %. Тема apprating этот токен не переопределяет, поэтому на странице два разных тёмных.  
Описания разделов стояли чёрным 72 % вместо navy 60 %, как у остальных текстов под заголовками (правка E09).  
Стало: --color-ink-900 на главной — navy #0D093A; описания (--fg-body) — navy 60 %; серая подложка переключателя и  
неактивной кнопки в примерах (--color-grey-100 #ECECEC) — navy 8 % на белом. Плотности рамок и подписей прежние.  
Не меняются: фиолетовый, белый, цвета флагов, зелёная точка «Campaign running», экран телефона.  
В исходнике: в .theme-apprating добавить --fg, --fg-body, --fg-muted, --border, --border-strong, --accent-structural и  
--bg-section от --color-navy-500.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `body` | 1 | 1 | 1 | 1 |
| `.theme-apprating:not(header)` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
html{
  --color-ink-900: #0D093A;
  --color-grey-100: color-mix(in srgb, #0D093A 8%, #fff);
}
body, .theme-apprating:not(header) { --fg-body: color-mix(in srgb, var(--color-navy-500) 60%, transparent); }
```

## E33 · «Your app deserves 5 stars»: заголовки шести карточек на одной высоте и в две строки

Где: главная, раздел Why us.  
Было: заголовок прижат к низу карточки, поэтому стоит на разной высоте: в верхнем ряду на 1440 px — 7653, 7677, 7677, в  
нижнем — 7921, 7949, 7925; промежуток от иконки до заголовка — от 12 до 40 px. Один заголовок в две строки, пять в одну.  
Стало: заголовок стоит на 24 px под иконкой во всех карточках и везде в две строки, поэтому и тексты начинаются вровень.  
Так же сделаны карточки Use cases (правка E26, владелец 22.12: «все 3 блока с заголовками в 2 строчки»).  
В исходнике: у .ar-tile-title с иконкой вместо margin-top: auto — 12 px сверх общего промежутка 12, max-width 7.7em.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main .ar-tile > .ar-tile-icon + .ar-tile-title` | 6 | 0 | 0 | 0 |
| `main .ar-tile:nth-child(4) > .ar-tile-icon + .ar-tile-title` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main .ar-tile > .ar-tile-icon + .ar-tile-title { margin-top: 12px; max-width: 7.7em; }
main .ar-tile:nth-child(4) > .ar-tile-icon + .ar-tile-title { max-width: 9em; }   /* «on every account» шире остальных строк */
```

## E34 · Отзывы: два бегущих ряда карточек, края растворяются

Владелец 29.12.2026, к скриншоту «What customers say»: «отзывы вот так делаем и скорость анимации тоже». Образец: https://templatoria.com/  
Где: главная, раздел Reviews «What the rating moved for them».  
Было: тёмная плашка со скруглением, в ней три карточки трёх цветов. В каждой — цитата крупно и та же цитата мелко целиком.  
Стало, числа — с образца:  
• плашки нет. Заголовок по центру, под ним два ряда белых карточек во всю ширину окна на бледно-лиловом фоне; сверху и снизу фон сходит в  
белый, без линии между разделами;  
• верхний ряд едет влево, нижний — вправо, ровно, 30 px в секунду. Под мышью не останавливаются — так в образце;  
• карточка: высота 200, поля 24, скругление 32, между карточками и рядами 24. Ширина 440, а не 330: наши отзывы длиннее;  
• края рядов растворяются: 0 → 100 % на первых и последних 30 % ширины окна.  
Отзывов три, а не девятнадцать, поэтому ряды разные: верхний — что клиенты сказали, нижний — что у них изменилось. Слова те же, что  
были в карточках. Цитата целиком стоит один раз; то, что было вынесено крупно, выделено в ней фиолетовым. Полоски рейтинга в карточках нет: рейтинг  
показан в Results.  
30.12: «а могут отзывы в плашках так же заезжать, как заголовок, сбоку, по такой же траектории?» Ряды собираются от прокрутки, как буквы заголовка (E10):  
• ход: начало — середина ряда на нижнем крае окна, конец — середина ряда в середине окна; прокрутка назад разбирает ряд обратно;  
• карточки едут справа и снизу по той же кубической дуге: каждая следующая отстаёт от соседней, поэтому край ряда загнут вниз, как хвост заголовка.  
Дуга длиной в экран — на ней сразу три карточки, каждая наклонена по ходу и выпрямляется, когда встаёт в ряд. Без блюра и прозрачности;  
• прямого среза, как у букв, нет: он рубил карточки посреди экрана. Они выезжают из-за нижнего и правого края окна;  
• ряды идут друг за другом, как две строки заголовка. Бег рядов не останавливается; ряд собрался — остаётся только он.  
Телефон (до 767 px) — как в образце: карточки столбиком, без движения, итог клиента — в той же карточке.  
При «уменьшить движение» и при печати ряды стоят, по три карточки.  
В исходнике: .ar-fan-panel без фона, полей и скругления; .ar-fan заменить двумя рядами, набор карточек повторён четыре раза, у повторов  
aria-hidden; заезд — по прокрутке, ряд целиком стоит в разметке. На копии ряды собирает E34-reviews-rows.js, а прежние карточки остаются в разметке для читалок.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main .ar-fan-section` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
@property --arQ { syntax: "<number>"; inherits: true; initial-value: 440; }
main .ar-fan-section {
  --arQg: color-mix(in srgb, var(--color-violet-100) 52%, var(--color-white-000));
  background: linear-gradient(transparent, var(--arQg) 26%, var(--arQg) 80%, transparent);
}
main .ar-fan-panel:has(.arQ) { background: none; padding: 0; border-radius: 0 !important; overflow: visible; }
main .ar-fan-panel:has(.arQ) .ar-fan-eyebrow { color: var(--color-violet-500); }
main .ar-fan-panel:has(.arQ) .ar-fan-title { color: var(--color-navy-500); }
/* прежние карточки — только для читалок */
main .ar-fan-panel:has(.arQ) > .ar-fan { position: absolute; width: 1px; height: 1px; min-height: 0; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); }

.arQ { --arQ: 440; --arQs: 24; display: grid; grid-template-columns: minmax(0, 1fr); text-align: left; gap: calc(var(--arQs) * 1px); width: 100vw; margin: 72px 0 0 calc(50% - 50vw); }
.arQ__row { overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 30%, #000 70%, transparent); mask-image: linear-gradient(90deg, transparent, #000 30%, #000 70%, transparent); }
/* сдвиг — ровно один набор из трёх карточек, время — путь на скорость 30 px/с */
.arQ__run { --way: calc(3 * (var(--arQ) + var(--arQs))); display: flex; width: max-content; margin: 0; padding: 0; animation: arQ calc(var(--way) / 30 * 1s) linear infinite; }
.arQ__row:nth-child(1) .arQ__run { animation-delay: calc(var(--way) / 30 * -.2s); }
.arQ__row:nth-child(2) .arQ__run { animation-direction: reverse; animation-delay: calc(var(--way) / 30 * -.36s); }
@keyframes arQ { to { transform: translate3d(calc(var(--way) * -1px), 0, 0); } }

/* пока ряды заезжают, края растворяет вся рамка: карточки на дуге висят ниже своего ряда */
.arQ.is-in { padding-bottom: 60vh; margin-bottom: -60vh; pointer-events: none; -webkit-mask-image: linear-gradient(90deg, transparent, #000 30%, #000 70%, transparent); mask-image: linear-gradient(90deg, transparent, #000 30%, #000 70%, transparent); }
.arQ.is-in .arQ__row { overflow: visible; -webkit-mask-image: none; mask-image: none; }
.arQ.is-in .arQ__card { will-change: transform; }
.arQ__row.is-out .arQ__run { visibility: hidden; }
.arQ__card { box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between; gap: 24px; flex: none; width: calc(var(--arQ) * 1px); min-height: 200px;
  margin-right: calc(var(--arQs) * 1px); padding: 24px; border-radius: 32px; background: var(--color-white-000); color: var(--color-navy-500); font-size: 15px; line-height: 24px; }
@supports (corner-shape: squircle) { .arQ__card { border-radius: 59px; corner-shape: squircle; } }
.arQ__card p { margin: 0; }
.arQ__card mark { background: none; color: var(--color-violet-500); }
.arQ__big { display: block; margin: 4px 0 6px; font: 700 34px/38px "Helvetica Neue", Helvetica, Arial, sans-serif; letter-spacing: -0.03em; color: var(--color-violet-500); }
.arQ__soft, .arQ__foot { color: color-mix(in srgb, var(--color-navy-500) 60%, transparent); }
.arQ__foot { display: flex; justify-content: space-between; gap: 16px; font-size: 14px; line-height: 20px; white-space: nowrap; }
.arQ__sum { display: none; }

@media (min-width: 768px) and (max-width: 1023px) {
  .arQ { --arQ: 400; }
  .arQ.is-in { -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
  .arQ__row { -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
}
@media (max-width: 767px) {
  .arQ { box-sizing: border-box; margin-top: 40px; padding: 0 24px; }
  .arQ__row { overflow: visible; -webkit-mask-image: none; mask-image: none; }
  .arQ__row:nth-child(2), .arQ__copy { display: none; }
  .arQ__run { display: grid; gap: 24px; width: auto; animation: none; }
  .arQ__card { width: auto; margin: 0; }
  .arQ__sum { display: block; margin-bottom: 4px; }
}
@media (prefers-reduced-motion: reduce), print {
  .arQ__row { -webkit-mask-image: none; mask-image: none; }
  .arQ__copy { display: none; }
  .arQ__run { width: auto; justify-content: center; animation: none; }
}
@media (prefers-reduced-motion: reduce) and (min-width: 768px) {
  .arQ { box-sizing: border-box; padding: 0 24px; }
  .arQ__run { gap: 24px; }
  .arQ__card { flex: 0 1 440px; margin: 0; }
}
```

## E35 · Примеры интерфейса: флаг и иконки приложений вместо пустых квадратов

Где: главная — «How we get it done» (слайды «New campaign» и «Rating request») и «Your app’s first impression?».  
Было: у «United States» в списке — серый квадрат; у «Enjoying Your app?» — лиловый, хотя это то же приложение, что в соседнем  
слайде, с иконкой; у приложений Veil и Tunnel — пустые голубой и персиковый квадраты, цветов которых на сайте больше нет.  
«Utilities · Free» не помещалось в строку: точка повисала в конце, Free уходило вниз.  
Стало: флаг США из набора сайта (/flags/US.svg); иконка «Your app» — та же, что везде (правка E21); у Veil и Tunnel — простые  
иконки в цветах сайта: складки ткани и арки тоннеля. «Utilities · Free» — в одну строку: поле рамки 32 → 24 px, промежутки в  
строке приложения 12 → 8 px; уже 1280 px два приложения стоят друг под другом.  
В исходнике: вместо пустых span — edits/icons/you.svg, veil.svg, tunnel.svg (44 px) и /flags/US.svg (16 px).

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main .ar-rail-card span.bg-border-strong.h-4.w-4` | 1 | 0 | 0 | 0 |
| `main .ar-rail-card .rounded-panel span.h-11.w-11` | 1 | 0 | 0 | 0 |
| `main .ar-frame-in .grid > div:nth-child(1) span.h-11.w-11` | 2 | 0 | 0 | 0 |
| `main .ar-frame-in .grid > div:nth-child(2) span.h-11.w-11` | 1 | 0 | 0 | 0 |
| `main .ar-frame-in .flex.items-center.gap-3` | 2 | 0 | 0 | 0 |
| `main .ar-frame-in` | 1 | 0 | 0 | 0 |
| `main .ar-frame-in figure > .grid` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main .ar-rail-card span.bg-border-strong.h-4.w-4 { background: url(../flags/US.svg) left center / cover no-repeat !important; border-radius: 4px !important; }
main .ar-rail-card .rounded-panel span.h-11.w-11 { background: url(icons/you.svg) center / cover !important; }
main .ar-frame-in .grid > div:nth-child(1) span.h-11.w-11 { background: url(icons/veil.svg) center / cover !important; }
main .ar-frame-in .grid > div:nth-child(2) span.h-11.w-11 { background: url(icons/tunnel.svg) center / cover !important; }
main .ar-frame-in .flex.items-center.gap-3 { gap: 8px; }
@media (min-width: 640px) { main .ar-frame-in { padding: 24px; } }
@media (min-width: 1024px) and (max-width: 1279px) { main .ar-frame-in figure > .grid { grid-template-columns: minmax(0, 1fr); } }
```

## E36 · Баннер куки — в цветах сайта

Где: главная, баннер внизу слева.  
Было: чёрная плашка #0B0B0C и жёлтая кнопка OK #FBC520 — баннер лежит вне темы apprating и берёт общие цвета; жёлтого на  
сайте больше нет нигде.  
Стало: белая плашка с той же тенью, что у шапки и её меню; текст — navy 60 %, ссылки — navy, кнопка OK — фиолетовая, как все  
главные кнопки.  
В исходнике: рисовать баннер внутри .theme-apprating и снять с него tone-dark.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `[data-optout-banner]` | 0 | 0 | 0 | 0 |
| `[data-optout-banner] .btn` | 0 | 0 | 0 | 0 |
| `[data-optout-banner] :is(a, button):not(.btn):first-of-type` | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
[data-optout-banner] {
  background: #fff !important; color: var(--color-navy-500);
  --fg: var(--color-navy-500); --fg-body: color-mix(in srgb, var(--color-navy-500) 60%, transparent);
  --accent: var(--color-violet-500); --fg-on-accent: #fff;
}
[data-optout-banner] .btn { --arF: #8C54E5 !important; --arHF: #0D093A !important; }
@media (max-width: 639px) { [data-optout-banner] :is(a, button):not(.btn):first-of-type::before { content: "\A"; white-space: pre; } }   /* ссылки — второй строкой вместе, иначе «Policy» уходила вниз одна */
```

## E37 · Поля и левый край: всё начинается с одной линии

Где: главная.  
Было:  
• телефон — поля разделов 24 px, а у «How we get it done» и подвала 16: заголовок и логотип стояли левее остальных; ленты  
карточек (Service, Use cases, Why us) обрывались в 8 px от края экрана;  
• телефон, «How we get it done» — звезда шага лежала над подписью вплотную и торчала влево на 5 px; от подписи раздела до  
заголовка 32 px вместо 16;  
• подвал с планшета и шире — контейнер 1280 px с полем 32, у разделов 1232 с полем 40: на 1440 px логотип подвала стоял на 32 px левее всего  
остального.  
Стало: на телефоне у всех разделов и подвала поле 24, ленты уходят за край экрана; пример в «How we get it done» прежней ширины 310 (поле рамки 24 → 16); звезда — в одной строке с подписью шага;  
подвал — в том же контейнере, что разделы.  
В исходнике: --gutter на телефоне 24 px; .ar-rail-list — поля 24; у подвала — классы контейнера разделов (max-w-[77rem] px-6 sm:px-10).

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `body footer.bg-bg > .mx-auto` | 1 | 1 | 1 | 1 |
| `main .ar-rail-list` | 1 | 0 | 0 | 0 |
| `main .ar-rail-list .ar-rail-card-in` | 3 | 0 | 0 | 0 |
| `main .ar-rail-list > .ar-stack-eyebrow` | 1 | 0 | 0 | 0 |
| `main .ar-rail-list-item` | 3 | 0 | 0 | 0 |
| `main .ar-rail-list-item > *` | 15 | 0 | 0 | 0 |
| `main .ar-rail-list-item > .ar-rail-dot` | 3 | 0 | 0 | 0 |
| `main .ar-rail-list-item > .ar-rail-step-eyebrow` | 3 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
body footer.bg-bg > .mx-auto { max-width: 77rem !important; padding-inline: 24px !important; }   /* ширина и поле стоят в атрибуте style */
@media (min-width: 640px) { body footer.bg-bg > .mx-auto { padding-inline: 40px !important; } }
@media (max-width: 767px) {
  html{ --gutter: 24px; }
  main .ar-rail-list { padding-inline: 24px; }
  main .ar-rail-list .ar-rail-card-in { padding: 16px; }
  main .ar-rail-list > .ar-stack-eyebrow { margin-bottom: 0; }
  main .ar-rail-list-item { display: grid; grid-template-columns: auto minmax(0, 1fr); column-gap: 8px; align-items: center; }
  main .ar-rail-list-item > * { grid-column: 1 / -1; }
  main .ar-rail-list-item > .ar-rail-dot { grid-area: 1 / 1; transform: none; margin-left: -1px; }
  main .ar-rail-list-item > .ar-rail-step-eyebrow { grid-area: 1 / 2; }
}
```

## E38 · Финальный блок: из белого вырастает огромная звезда и заливает весь блок

Владелец 24.12, к скриншоту «Stop losing installs» внизу страницы: «тут тоже проявлять заголовок как и остальные заголовки и  
что-то анимационное нужно со звёздами со скруглениями как на кнопке, но что-то прям крупное».  
Где: главная, последний блок перед подвалом, «Stop losing installs».  
Было: тёмная плашка стоит на месте, заголовок виден сразу.  
Стало:  
• блок вырастает из звезды. Форма та же, что у звезды на кнопке при наведении (E03): лучи и впадины скруглены. Звезда появляется на  
белом, катится на полтора луча, растёт от прокрутки и заливает весь блок. Прокрутка назад собирает её обратно;  
• ход: верх блока на 95 % высоты окна — начало; конец — блок виден целиком. Плашка залита на 62 % хода. Пока звезда помещается, верхний  
луч не срезан;  
• с середины хода плашка раздвигается с ширины контента (1152 px) на всю ширину окна и встаёт в один ряд с подвалом: сверху скругление  
48 px, как у чёрной плашки, низ прямой и уходит под неё. Чёрная плашка лежит на фиолетовой, фиолетовая полоса — на чёрной, белых  
промежутков нет (владелец 30.12: «на середине анимации скролла разворачивать на всю ширину экрана, и она будет так же, как ниже в  
футере устроены плашки»). Текст и звёзды размера не меняют. При других вариантах подвала низ скруглён и отступ до подвала прежний;  
• внутри — ещё три звезды друг в друге, фиолетовый 34 / 26 / 20 % сверху и почти прозрачный внизу; каждая догоняет следующую и  
останавливается ровно;  
• надзаголовок, строки заголовка и описание собираются внутри звезды, как остальные заголовки (E10);  
• наведение на «Grow my app»: загораются звёзды фона, от внутренней к внешней, с шагом 0.11 с. Каждая становится ярче, светится вокруг себя,  
подрастает (12 / 7 / 4 %) и доворачивается ровно на луч: соседние в разные стороны. Центр у всех один и стоит на месте (25.12: «крутятся немного криво, нужно, чтоб не меняли оси» — раньше тянулись за курсором).  
Мышь ушла — гаснут обратно, от внешней к внутренней. 0.9 с туда, 0.6 с обратно, пара кривых владельца. Надзаголовок и описание на свету светлеют.  
Владелец 24.12: «когда наводим на кнопку, то не из неё звезда, а фоновые звёзды загораются и как-то реагируют» — прежняя звезда,  
расходившаяся от кнопки по блоку, убрана. Сама кнопка — как все кнопки (E03). На телефоне наведения нет.  
Не анимируется: при «уменьшить движение» и при печати — сразу готовый блок со звёздами.  
Тексты, цвета плашки, свечение снизу и кнопка — как на проде.  
В исходнике: в .ar-cta первым — canvas на всю плашку под содержимым; контур звезды — clip-path на .ar-cta, контур плашки — на её контейнере (он без ширины и полей). Ход — edits/E38-final-star.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main .ar-cta` | 1 | 0 | 0 | 0 |
| `main .ar-cta .btn` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main .ar-cta.arS { position: relative; isolation: isolate; }
.arS__sky { position: absolute; inset: 0; width: 100%; height: 100%; z-index: -1; pointer-events: none; border-radius: inherit; }
@supports (corner-shape: squircle) { .arS__sky { corner-shape: inherit; } }
main .ar-cta.arS .ar-stack-eyebrow { color: color-mix(in srgb, var(--color-white-000) calc(var(--lit, 0) * 100%), var(--color-violet-200)); }
main .ar-cta.arS p.text-pretty { color: color-mix(in srgb, var(--color-white-000) calc(60% + var(--lit, 0) * 22%), transparent) !important; }
/* плашка сразу во всю ширину окна: раздвигает её не раскладка, а контур (clip-path на контейнере), поэтому текст не перестраивается */
main section > :has(> .ar-cta.arS) { max-width: none; padding: 0; }
main .ar-cta.arS { --cta-r: 48px; border-radius: var(--cta-r) !important; }
@media (max-width: 767px) { main .ar-cta.arS { --cta-r: 32px; } }
@media (max-width: 639px) { main .ar-cta.arS { padding-left: 44px; padding-right: 44px; } }
@supports (corner-shape: squircle) {
  main .ar-cta.arS { --cta-r: 88px; corner-shape: squircle; }
  @media (max-width: 767px) { main .ar-cta.arS { --cta-r: 59px; } }
}
/* чёрный подвал (E42) лежит на этой плашке своим скруглением */
body:has(footer.arV) main section:has(.ar-cta.arS) { padding-bottom: 0; }
body:has(footer.arV) main .ar-cta.arS { border-radius: var(--cta-r) var(--cta-r) 0 0 !important; }
body:has(footer.arV) main .ar-cta.arS::after { content: ""; display: block; height: var(--cta-r); }
body:has(main .ar-cta.arS) footer.arV { margin-top: calc(-1 * var(--corner)); }
@media print { main :is(.ar-cta.arS, :has(> .ar-cta.arS)) { clip-path: none !important; } }
```

## E39 · «How we get it done»: страница плавно темнеет от прокрутки, без линии между разделами

Владелец 24.12, к скриншоту стыка белого раздела с тёмным: «а можно эту смену фона делать не через такой переход, а при скролле  
просто темнеет».  
Где: главная, раздел Process «How we get it done» и оба его стыка — с Service выше и с Results ниже.  
Было: у раздела своя тёмная заливка, между белым и тёмным — ровная линия во всю ширину.  
Стало: своей заливки у раздела нет, темнеет фон всей страницы.  
• вход: верх раздела на 92 % высоты окна — начало, через 38 % высоты окна прокрутки — фон тёмный. На высоких окнах начало позже: когда первый экран ушёл  
целиком, иначе был бы виден его белый край;  
• выход: то же от низа раздела, с 95 % — фон светлеет обратно;  
• цвет идёт не через серый, а через лиловый и фиолетовый сайта к тёмному;  
• сам тёмный фон — #241845 вместо #0D093A: серее и фиолетовее. Владелец 24.12: «фон прям говняный, давай чуть более серее или фиолетовее».  
Чтобы на странице был один тёмный, тем же тоном стали тёмная карточка и финальный блок. Тексты остались navy #0D093A;  
• тексты трёх разделов на пустом фоне меняются вместе с ним: тёмный ↔ белый, фиолетовый ↔ светло-фиолетовый. Смена быстрая, в середине хода, чтобы текст  
читался на любом месте остановки. Тексты внутри карточек не меняются: у них своя заливка;  
• свечение внизу раздела осталось, у нижнего края растворяется. На телефоне оно лежит под панелями с примерами (30.12: ложилось поверх, белое  
становилось лиловым);  
Без скрипта раздел выглядит как раньше, с собственной заливкой.  
В исходнике: заливку .ar-rail-section убрать, фон — у .theme-apprating; цвет, --gT (0 — светлый фон, 1 — тёмный) и --gP (доля хода) считает  
edits/E39-ground-fade.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main :is(.ar-rail-section, .ar-card-navy, .ar-fan-panel, .ar-cta)` | 4 | 0 | 0 | 0 |
| `main > .ar-rail-section` | 1 | 0 | 0 | 0 |
| `.theme-apprating` | 2 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
html{ --ar-dark: #241845; }
main :is(.ar-rail-section, .ar-card-navy, .ar-fan-panel, .ar-cta) { background-color: var(--ar-dark); }
html.arGround [data-ar-ground] {
  --gInk: color-mix(in srgb, var(--color-white-000) calc(var(--gT, 0) * 100%), var(--color-navy-500));
  --gEye: color-mix(in srgb, var(--color-violet-200) calc(var(--gT, 0) * 100%), var(--color-violet-500));
}
html.arGroundmain .ar-rail-section { background: none; }
html.arGroundmain .ar-rail-list { position: relative; }   /* выше свечения из ::before; у широкой версии это делает sticky */
html.arGroundmain .ar-rail-section::before {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: var(--gP, 0);
  background: radial-gradient(60% 50% at 50% 100%, color-mix(in srgb, var(--color-violet-500) 45%, transparent) 0, transparent 70%);
  -webkit-mask-image: linear-gradient(#000 calc(100% - 60vh), transparent); mask-image: linear-gradient(#000 calc(100% - 60vh), transparent);
}
html.arGroundmain [data-ar-ground] :is(.ar-display, .ar-facts > li, .ar-rail-step-title) { color: var(--gInk); }
html.arGroundmain [data-ar-ground] .ar-display > .block { color: inherit; }
html.arGroundmain [data-ar-ground] :is(.ar-stack-eyebrow, .ar-rail-step-eyebrow, .ar-rail-star) { color: var(--gEye); }
html.arGroundmain [data-ar-ground] :is(.ar-what-lead > p.text-pretty, .ar-stack-head p.text-pretty, .ar-rail-step-body) { color: color-mix(in srgb, var(--ar-body-dark) calc(var(--gT, 0) * 100%), var(--ar-body-light)) !important; }
html.arGroundmain .ar-rail-section .ar-rail-line { background: color-mix(in srgb, var(--gInk) 16%, transparent); }
html.arGroundmain .ar-rail-section .ar-rail-fill { background: var(--gInk); }
html.arGroundmain .ar-rail-section .ar-rail-dot { background: var(--gC); }
```

## E40 · «How we get it done»: шаги — раскрывающийся список справа от картинки, вместе с прогрессом

Владелец 24.12, к скриншоту раздела: «тут меняем формат: прогресс делаем справа от картинки, и там же блоки, которые с заголовками, и текущий открыт, и  
можно щёлкать на любой, и он раскрывается»; следом: «капс в 3 разделах не делать фиолетовым, а бледным, просто от синего»;  
«заголовки не такие жирные и крупные, а вместо капса сверху сделать 01. и т. д., также бледно»; «прогресс как-то должен идти автоматом, если не крутить скролл».  
Где: главная, раздел Process, от 1024 px. Ниже — прежний список: шаги друг под другом, у каждого своя картинка.  
Было: прогресс со звёздами слева от картинки, справа — один шаг, остальных не видно.  
Стало:  
• картинка слева, справа — все три шага сразу: у каждого звезда, номер и заголовок; у текущего раскрыто описание;  
• прогресс идёт через звёзды этого списка: линия шага заполняется вместе с прокруткой, пройденная звезда — закрашена и бледная, текущая — светло-фиолетовая  
и крупнее, следующая — контур;  
• заголовок текущего шага — 100 %, следующих — 55 %, пройденных — 37 %, их номера тоже бледнее в полтора раза (30.12: «те, которые уже просмотрены,  
сделать ещё бледнее раза в 1.5, а то нет разницы визуально»). Звезда и линия  
пройденного шага — тоже 37 % («это тоже бледнеет»);  
• щелчок по любому шагу (или Enter и пробел с клавиатуры) раскрывает его. Раздел закреплён на экране, поэтому страница при щелчке стоит на месте:  
меняются только список и картинка. Прокрутка дальше продолжает с этого шага;  
• без прокрутки шаги идут сами: 0.9 с тишины — и линия текущего шага заполняется за 6 с, дальше следующий, на последнем останавливается. Любое действие  
(колесо, касание, щелчок, клавиша) ставит на паузу, через 0.9 с ход продолжается с того же места. Если до закрепления раздела осталось меньше  
12 % окна, страница сама докручивается. При «уменьшить движение» и пока на шаге фокус с клавиатуры — не идёт;  
• описание раскрывается за 0.6 с, кривая владельца cubic-bezier(0.72, 0, 0, 1). Место под описание у всех шагов одно, поэтому список не прыгает;  
• вместо подписей капсом SET UP, DELIVERY, RESULT — номера 01. 02. 03., бледные: #635C8C на тёмном, #ACA9CA на светлом, на телефоне тоже (25.12: «цифры сильнее бледнее»; были  
#9793C7 и #6F6BA3).  
Заголовок шага 28 px, medium, в две строки, вместо 40 bold (25.12: «заголовки верни размер и в 2 строчки»; день стояли 22 px в одну); на телефоне 24  
medium. Тексты — как на проде.  
В исходнике: в .ar-rail-grid убрать колонку .ar-rail; .ar-rail-step — в столбик, без aria-hidden, заголовок шага — кнопкой с aria-expanded; щелчок ставит  
прокрутку на начало шага: верх .ar-rail-outer + (номер + 0.02) / 3 её хода. Ход линии и щелчок — edits/E40-process-accordion.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main :is(.ar-rail-text, .ar-rail-list)` | 2 | 0 | 0 | 0 |
| `main :is(.ar-rail-step, .ar-rail-list-item)` | 6 | 0 | 0 | 0 |
| `main .ar-rail-section .ar-rail-step-eyebrow` | 6 | 0 | 0 | 0 |
| `main .ar-rail-list .ar-rail-step-title` | 3 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail-grid` | 1 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail` | 1 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail-text` | 1 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail-text > .ar-rail-step` | 3 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail-step` | 3 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail-step:has(~ .is-active)` | 0 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail-step.is-active` | 1 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail-step:last-child` | 1 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail-text .ar-rail-step > .ar-rail-step-title` | 3 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail-text .ar-rail-step:not(.is-active) > .ar-rail-step-title` | 2 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail-text .ar-rail-step:has(~ .is-active) > .ar-rail-step-title` | 0 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail-step > .ar-rail-step-eyebrow` | 3 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail-step:has(~ .is-active) > .ar-rail-step-eyebrow` | 0 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail-text .ar-rail-step:not(.is-active):is(, ) > .ar-rail-step-title` | 0 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail-step > .ar-rail-step-body` | 3 | 0 | 0 | 0 |
| `main .ar-rail-outer .ar-rail-step.is-active > .ar-rail-step-body` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main :is(.ar-rail-text, .ar-rail-list) { counter-reset: step; }
main :is(.ar-rail-step, .ar-rail-list-item) { counter-increment: step; }
main .ar-rail-section .ar-rail-step-eyebrow { font-size: 0; letter-spacing: 0; color: color-mix(in srgb, #635C8C calc(var(--gT, 1) * 100%), #ACA9CA) !important; }
main .ar-rail-section .ar-rail-step-eyebrow::before { content: counter(step, decimal-leading-zero) "."; font-size: 16px; line-height: 16px; font-weight: 600; font-variant-numeric: tabular-nums; }
main .ar-rail-list .ar-rail-step-title { font-size: 24px; font-weight: 500; letter-spacing: -.015em; line-height: 30px; }
@media (min-width: 1024px) {
  main .ar-rail-outer .ar-rail-grid { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 56px; }
  main .ar-rail-outer .ar-rail { display: none; }
  main .ar-rail-outer .ar-rail-text { --gap: 24px; --ink: var(--gInk, var(--color-white-000)); display: flex; flex-direction: column; gap: var(--gap); }
  main .ar-rail-outer .ar-rail-text > .ar-rail-step { position: relative; padding-left: 56px; opacity: 1; transform: none; transition: none; cursor: pointer; outline: 0; }
  /* звезда шага и линия до следующей */
  main .ar-rail-outer .ar-rail-step::before {
    content: ""; position: absolute; left: 4px; top: -3px; width: 22px; height: 22px; background: color-mix(in srgb, var(--ink) 55%, transparent);
    -webkit-mask: url(icons/rail-star-line.svg) center / contain no-repeat; mask: url(icons/rail-star-line.svg) center / contain no-repeat;
    transition: background-color .25s ease, transform .6s cubic-bezier(.72, 0, 0, 1);
  }
  main .ar-rail-outer .ar-rail-step:has(~ .is-active)::before,
  main .ar-rail-outer .ar-rail-step.is-active::before { background: var(--ink); -webkit-mask-image: url(icons/rail-star-fill.svg); mask-image: url(icons/rail-star-fill.svg); }
  main .ar-rail-outer .ar-rail-step:has(~ .is-active)::before { background: color-mix(in srgb, var(--ink) 37%, transparent); }   /* пройденный шаг гаснет целиком */
  main .ar-rail-outer .ar-rail-step.is-active::before { background: var(--gEye, var(--color-violet-200)); transform: scale(1.4); }
  main .ar-rail-outer .ar-rail-step::after {
    content: ""; position: absolute; left: 14px; top: 32px; bottom: calc(15px - var(--gap)); width: 2px;
    background: linear-gradient(var(--ink) 0 0) top / 100% calc(var(--k, 0) * 100%) no-repeat, color-mix(in srgb, var(--ink) 16%, transparent);
    transition: opacity .25s ease;
  }
  main .ar-rail-outer .ar-rail-step:has(~ .is-active)::after { opacity: .37; }
  main .ar-rail-outer .ar-rail-step:last-child::after { bottom: 0; }
  main .ar-rail-outer .ar-rail-text .ar-rail-step > .ar-rail-step-title { margin-top: 8px; font-size: min(28px, 2.2vw); font-weight: 500; letter-spacing: -.015em; line-height: 1.143; text-wrap: balance; transition: color .25s ease; }
  main .ar-rail-outer .ar-rail-text .ar-rail-step:not(.is-active) > .ar-rail-step-title { color: color-mix(in srgb, var(--ink) 55%, transparent); }
  /* пройденный шаг бледнее следующего в полтора раза: 55 → 37 %, номер — на столько же */
  main .ar-rail-outer .ar-rail-text .ar-rail-step:has(~ .is-active) > .ar-rail-step-title { color: color-mix(in srgb, var(--ink) 37%, transparent); }
  main .ar-rail-outer .ar-rail-step > .ar-rail-step-eyebrow { transition: opacity .25s ease; }
  main .ar-rail-outer .ar-rail-step:has(~ .is-active) > .ar-rail-step-eyebrow { opacity: .67; }
  main .ar-rail-outer .ar-rail-text .ar-rail-step:not(.is-active):is(:hover, :focus-visible) > .ar-rail-step-title { color: var(--ink); }
  main .ar-rail-outer .ar-rail-text .ar-rail-step:focus-visible > .ar-rail-step-title { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 6px; }
  main .ar-rail-outer .ar-rail-step > .ar-rail-step-body {
    margin: 0; height: 0; overflow: hidden; opacity: 0; transition: height .6s cubic-bezier(.72, 0, 0, 1), opacity .6s cubic-bezier(.72, 0, 0, 1);
  }
  main .ar-rail-outer .ar-rail-step > .ar-rail-step-body::before { content: ""; display: block; height: 12px; }
  main .ar-rail-outer .ar-rail-step.is-active > .ar-rail-step-body { height: var(--h, auto); opacity: 1; }
}
@media (min-width: 1024px) and (prefers-reduced-motion: reduce) {
  main .ar-rail-outer .ar-rail-step::before,
  main .ar-rail-outer .ar-rail-step > .ar-rail-step-body { transition: none; }
}
```

## E41 · Подвал, вариант «Белый со звёздами»: карта разделов, огромное название и свет за курсором

Владелец 24.12, к скриншоту подвала: «футер вяленький, давай как тут https://td-moro.framer.website/»; следом: «футер белый, и наезд сверху плашки  
прошлого раздела не нужно делать, пусть просто футер идёт за ним». Устройство и числа сняты с примера, цвета — свои.  
Где: главная, подвал.  
Было: логотип, строка описания, тонкая линия, копирайт и ссылки мелким рядом; остальное пусто.  
Стало (в скобках — как в примере):  
• фон белый, подвал идёт сразу за финальным блоком, вместе со страницей (в примере блок выше наезжает на подвал — не берём);  
• три равные колонки: логотип с описанием · карта разделов в два столбца · копирайт и документы (так же; вместо подписки на рассылку, которой у  
нас нет, — логотип и описание, вместо соцсетей — вторая половина разделов). Разделы те же, что в меню шапки, ведут туда же;  
• ссылка раздела под мышью прокручивается вверх, снизу приходит фиолетовая копия (в примере копия того же цвета);  
• во всю ширину — слово APPRATING из логотипа, стоит на нижнем крае (так же). Слово бледно-фиолетовое: белое на белом не читалось бы;  
• под ним россыпь мелких звёзд, как на кнопке: 7 px, шаг 14 px, ряды со сдвигом на полшага, сверху растворяется (в примере — точки 1.6 px с шагом  
5 px; владелец: «точки под лого можно заменить на мелкие звёзды»). По ней ходит мягкое фиолетовое пятно света 2000 px, идёт за курсором (так же).  
Отличие: в примере без мыши света нет, у нас пятно стоит по центру слова и проявляется вместе с подвалом — поэтому он живой и на телефоне.  
Тексты и ссылки — как на проде; новая одна строка — подпись «Site map» (слово из примера).  
При «уменьшить движение» свет стоит по центру.  
В исходнике: компонент подвала. Свет — edits/E41-footer.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `footer.bg-bg` | 1 | 1 | 1 | 1 |
| `.arU__in` | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
body footer.arU {
  position: relative; overflow: hidden; overflow: clip; padding: 0; border: 0; background: var(--color-white-000); --navy: var(--color-navy-500);
}
body footer.arU > .mx-auto { display: none; }
.arU__in { position: relative; padding-top: 24px; }
.arU__cols { position: relative; z-index: 1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); width: 100%; max-width: 77rem; margin: 0 auto; padding-inline: 40px; }
.arU__cols p, .arU__cols a { margin: 0; font-size: 14px; line-height: 26px; color: color-mix(in srgb, var(--navy) 66%, transparent); text-decoration: none; }
.arU__about img { display: block; }
.arU__about p { margin-top: 16px; line-height: 22px; max-width: 30ch; }
.arU__map { display: grid; grid-template-columns: auto auto; justify-content: start; column-gap: 56px; row-gap: 4px; }
.arU__map > p { grid-column: 1 / -1; }
.arU__map ul, .arU__legal ul { list-style: none; margin: 0; padding: 0; }
.arU__map li + li { margin-top: 12px; }
.arU__map a { display: block; overflow: hidden; overflow: clip; height: 26px; font-size: 20px; font-weight: 600; letter-spacing: -.02em; color: var(--navy); }
.arU__map a span { display: block; transition: transform .35s cubic-bezier(1, 0, 0.28, 1); }
.arU__map a span::after { content: attr(data-t); display: block; margin-top: 4px; color: var(--color-violet-500); }
.arU__legal ul { margin-top: 20px; }
.arU__legal li:last-child a { display: block; line-height: 20px; padding-top: 3px; max-width: 36ch; text-wrap: balance; }
.arU__cols a:focus-visible { outline: 2px solid var(--color-violet-500); outline-offset: 3px; border-radius: 4px; }
@media (hover: hover) {
  .arU__map a:hover span { transform: translateY(-30px); transition: transform .5s cubic-bezier(0.72, 0, 0, 1); }
  .arU__legal a:hover { text-decoration: underline; text-underline-offset: 3px; }
}
.arU__word { position: relative; z-index: 1; display: block; width: calc(100% - 48px); height: auto; margin: 0 24px -2px; padding-top: 120px; box-sizing: content-box; fill: color-mix(in srgb, var(--color-violet-100) 62%, #fff); pointer-events: none; }
.arU__dots {
  position: absolute; inset: 0; overflow: hidden; background: #fff; pointer-events: none;
  -webkit-mask: url(icons/star-tile.svg) 50% 100% / 14px 14px, linear-gradient(transparent 0%, rgba(0, 0, 0, .01) 30%, #000 100%);
  -webkit-mask-composite: source-in; mask: url(icons/star-tile.svg) 50% 100% / 14px 14px, linear-gradient(transparent 0%, rgba(0, 0, 0, .01) 30%, #000 100%); mask-composite: intersect;
}
/* пятно 2000 px: слой 500 px, увеличенный вчетверо, — мягкому свету хватает */
.arU__dots i {
  position: absolute; left: -250px; top: -250px; width: 500px; height: 500px; opacity: 0; will-change: transform, opacity;
  background: radial-gradient(closest-side, var(--color-violet-500) 0%, color-mix(in srgb, var(--color-violet-500) 91%, transparent) 14%, color-mix(in srgb, var(--color-violet-500) 64%, transparent) 28%, color-mix(in srgb, var(--color-violet-500) 36%, transparent) 43%, color-mix(in srgb, var(--color-violet-500) 14%, transparent) 64%, transparent 100%);
}
@media (max-width: 1023px) { .arU__cols { column-gap: 24px; } .arU__map { column-gap: 32px; } }
@media (max-width: 767px) {
  .arU__in { padding-top: 8px; }
  .arU__dots { top: auto; height: 260px; }
  .arU__cols { grid-template-columns: minmax(0, 1fr); row-gap: 48px; padding-inline: 24px; }
  .arU__map { grid-template-columns: 1fr 1fr; column-gap: 0; }
  .arU__word { width: calc(100% - 32px); margin-inline: 16px; padding-top: 88px; }
}
@media (prefers-reduced-motion: reduce) { .arU__map a span { transition: none; } }
```

## E42 · Подвал, вариант «Чёрный»: внизу фиолетовая полоса с огромным названием

Владелец 24.12: «давай футер такой попробуем https://inspirux.com/ — чёрный, а на фоне наш фиолетовый под лого, форма такая же».  
Строение, размеры и ход сняты с примера, цвета и тексты — свои. Белый подвал со звёздами (E41) остался вторым вариантом переключателя «Подвал».  
Где: главная, подвал.  
Было: логотип, строка описания, тонкая линия, копирайт и ссылки мелким рядом; остальное пусто.  
Стало (в скобках — пример на 1440 px):  
• чёрный с каплей фиолетового #100D18 (#101012), во всю ширину экрана. 30.12 верхние углы скруглены, и у фиолетовой полосы внизу так же: она лежит  
на чёрном как плашка на плашке («чёрный скруглённый по краям у экрана, как везде, только ширина в края, такое же скругление и у фиолетового  
ниже, типа плашка на плашке»; в примере край ровный). Радиус — как у финального блока и FAQ (E07): 48 px, сквирклом 88; на телефоне 32 и 59.  
Снизу обе уходят в край страницы, там углов нет;  
• слева вверху копирайт, под ним описание, 14 px; слева внизу знак из логотипа без слова, низом по последней строке ссылок — вместе с крупной  
строкой и столбцами выходит прямоугольник (25.12: «поставь слева выше над текстом… и лого без текста, чтоб конструкция была прямоугольной»);  
• справа крупная фраза «Ready to take control of your app rating?» 72 px со стрелкой после последнего слова (25.12, текст владельца; день стояло «Grow my app»), под ней линия до края экрана (там почта — у нас на сайте почты нет). Открывает ту же форму, что  
кнопки «Grow my app». Под курсором стрелка улетает вверх-вправо, а снизу-слева на её  
место приходит сиреневая; курсор ушёл — так же, вверх, её сменяет белая (25.12: «при ховере не вниз, а также вверх… может, смену на другую»). Линию слева направо заливает светло-фиолетовый (так же, там салатовый),  
и вместе с ней вся фраза становится того же цвета, что стрелка, --color-violet-200 (30.12: «при наведении весь текст красится в фиолетовый, как стрелка»);  
• ниже три столбца мелких ссылок: разделы из меню шапки в двух и документы в третьем. Ссылка под курсором остаётся яркой, все остальные  
в трёх столбцах гаснут до 32 % за 0.45 с и возвращаются за 0.7 с — числа из подвала Rankforge (25.12: «принцип ховера как на ранкфордже»). Зона  
наведения — по ширине слова, у крупной строки тоже (25.12: «в размере текста, не дальше»); по высоте зоны сходятся посередине промежутка, поэтому между  
строками ничего не мигает. Строки соцсетей нет: их  
у нас нет;  
• внизу полоса во всю ширину, фиолетовая #8C54E5 (там салатовая): над словом 8.4 % ширины экрана (9.1), слово APPRATING из логотипа — цветом подвала, во  
всю ширину, срезано нижним краем (так же). Буквы на треть жирнее, чем в логотипе: обводка того же цвета (25.12: «написать жирнее»);  
• 30.12 полоса не выезжает готовой плитой («не нравится, как выезжает просто тупо фон фиолетовый, нужно как-то интересно и с динамикой, как у  
звёзд»). Она чёрная, как подвал, и заливается от прокрутки слева направо, сразу, как показалась («одну и сразу, чтоб всё заливалось  
слева направо» — до этого загорались пять звёзд в ряд):  
— у левого края одна звезда, та же, что в карточках Results (E44): пять вложенных слоёв от тёмного к яркому. Слои один за другим  
разрастаются, крутятся и уходят волной вправо; последний закрывает полосу сплошным фиолетовым #8C54E5;  
— за заливкой по одной снизу поднимаются буквы названия, слева направо, и встают на прежнее место;  
— первую половину хода полоса выезжает, вторую подвал стоит на месте: запас прокрутки 32 % высоты окна (на телефоне 28 % ширины).  
Прокрутка назад разбирает всё обратно, сама по времени сцена не идёт. При «уменьшить движение» полоса сразу готовая, запаса прокрутки нет.  
Звёзд под курсором на полосе нет (25.12: «звёзды на фоне в футере убрать»), в конце на ней только название;  
• последняя ссылка третьего столбца — «Your Privacy Choices» вместо «Cookie settings · Do not sell or share my personal information», ведёт туда же,  
/legal/cookie#choices (25.12: «что за фигня про куки? замени на что-то нормальное»). Подпись согласовать с тем, кто ведёт юридические тексты.  
Остальные тексты и ссылки — как на проде.  
• чёрного сверху и снизу на 20 px больше: на компьютере 90 и 92, на телефоне 84 и 60 (владелец 30.12: «сделай больше чёрного сверху и снизу,  
пикселей по 20 и там и там»).  
В исходнике: компонент подвала. Подвал — sticky внутри <footer> с запасом высоты после него; звёзды — canvas под словом. Ход полосы и щелчок — edits/E42-footer-dark.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `footer.bg-bg` | 1 | 1 | 1 | 1 |
| `.arV__in` | 0 | 0 | 0 | 0 |
| `.arV__band` | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
body footer.arV { position: relative; overflow: hidden; overflow: clip; padding: 0; border: 0; background: var(--ar-black); --ar-black: #100D18; --line: rgba(238, 233, 246, .2); color: #EEE9F6; }
body footer.arV > .mx-auto { display: none; }
.arV__in { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); max-width: 77rem; margin: 0 auto; padding: 90px 40px 92px; }
.arV__side { grid-area: 1 / 1; padding-top: 14px; font-size: 14px; line-height: 22px; }
.arV__side p { margin: 0; }
.arV__copy { color: rgba(238, 233, 246, .5); }
.arV__about { max-width: 30ch; padding-top: 16px; color: #EEE9F6; }
.arV__right { grid-area: 1 / 2; }
.arV__mark { grid-area: 1 / 1; align-self: end; justify-self: start; display: block; width: 84px; height: auto; margin-bottom: 7px; fill: #9865E8; }
.arV__go {
  position: relative; display: block; width: fit-content; max-width: 9.2em; padding: 0 0 26px; border: 0; background: none; color: inherit; text-align: left; cursor: pointer;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; font-size: clamp(44px, 5vw, 72px); font-weight: 400; line-height: 1.04; letter-spacing: -.03em;
}
.arV__go::before, .arV__go::after { pointer-events: none; }
.arV__go::after { content: ""; position: absolute; left: 0; bottom: 0; width: 100vw; height: 1px; background: var(--line); }
.arV__go > span { white-space: nowrap; }
.arV__go i { position: relative; display: inline-block; vertical-align: top; width: .49em; height: .49em; margin: .14em 0 0 .2em; overflow: hidden; }
.arV__go svg { position: absolute; inset: 0; display: block; width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 2.4; }
.arV__go svg + svg { color: var(--color-violet-200); transform: translate(-104%, 104%); }
.arV__go::before { content: ""; position: absolute; z-index: 1; left: 0; bottom: 0; width: 100vw; height: 1px; background: var(--color-violet-200); transform: scaleX(0); transform-origin: 0 50%; transition: transform .45s cubic-bezier(1, 0, 0.28, 1); }
.arV__cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); padding-top: 64px; }
.arV__cols ul { list-style: none; margin: 0; padding: 0; }
.arV__cols li { display: flex; }
.arV__cols li + li { margin-top: 6px; }
.arV__cols a { position: relative; display: block; font-size: 14px; line-height: 22px; color: #EEE9F6; text-decoration: none; transition: color .7s cubic-bezier(.4, 0, .2, 1); }
.arV__cols a::after { content: ""; position: absolute; inset: -3px 0; }
.arV a:focus-visible, .arV__go:focus-visible { outline: 2px solid var(--color-violet-200); outline-offset: 4px; border-radius: 4px; }
@media (hover: hover) {
  .arV__cols:has(a:hover) a:not(:hover) { color: color-mix(in srgb, #EEE9F6 32%, transparent); }
  .arV__cols:has(a:hover) a { transition: color .45s cubic-bezier(.4, 0, .2, 1); }
  .arV__go { transition: color .45s cubic-bezier(1, 0, 0.28, 1); }
  .arV__go:hover { color: var(--color-violet-200); transition: color .6s cubic-bezier(0.72, 0, 0, 1); }   /* вся фраза — в цвет стрелки, вместе с линией под ней */
  .arV__go:hover::before { transform: none; transition: transform .6s cubic-bezier(0.72, 0, 0, 1); }
}
/* чёрная плашка и фиолетовая на ней: одно скругление сверху */
body footer.arV, .arV__band { --corner: 48px; border-radius: var(--corner) var(--corner) 0 0; }
@media (max-width: 767px) { body footer.arV, .arV__band { --corner: 32px; } }
@supports (corner-shape: squircle) {
  body footer.arV, .arV__band { --corner: 88px; corner-shape: squircle; }
  @media (max-width: 767px) { body footer.arV, .arV__band { --corner: 59px; } }
}
/* полоса: над словом 8.4vw, слово 100vw × 12.66vw, снизу срезано на десятую часть; обводка 1.1 при основном штрихе 3.2 — толщина букв */
.arV__band { position: relative; height: 19.8vw; overflow: hidden; background: var(--ar-black); }
.arV__band canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.arV__band svg { position: absolute; left: 0; top: 8.4vw; width: 100%; height: auto; fill: var(--ar-black); stroke: var(--ar-black); stroke-width: 1.1; }
/* пока полоса собирается, подвал стоит низом по низу окна: после него запас прокрутки. Без overflow: clip не прилипнет — тогда запаса нет, всё идёт на выезде */
@supports (overflow: clip) {
  .arV__box { position: sticky; top: calc(100vh - var(--h, 100vh)); top: calc(100dvh - var(--h, 100dvh)); }
  body footer.arV::after { content: ""; display: block; height: min(32vh, 28vw); height: min(32svh, 28vw); }
}
@media (max-width: 767px) {
  .arV__in { grid-template-columns: minmax(0, 1fr); padding: 84px 24px 60px; }
  .arV__side, .arV__right, .arV__mark { grid-area: auto; }
  .arV__side { padding: 0; }
  .arV__mark { margin: 48px 0 0; width: 72px; }
  .arV__go { margin-top: 48px; font-size: 48px; padding-bottom: 20px; }
  .arV__cols { grid-template-columns: 1fr 1fr; row-gap: 40px; padding-top: 48px; }
  .arV__legal { grid-column: 1 / -1; }
  .arV__cols a { font-size: 16px; line-height: 24px; } .arV__cols li + li { margin-top: 10px; } .arV__cols a::after { inset: -5px 0; }
}
@media (prefers-reduced-motion: reduce) { .arV__cols a, .arV__go, .arV__go:hover, .arV__go::before { transition: none; } body footer.arV::after { display: none; } }
@media print { body footer.arV::after, .arV__band canvas { display: none; } .arV__band { background: var(--color-violet-500); } .arV__band path { transform: none; } }
```

## E43 · Our managers: портреты вместо квадратов, подписи плашками на фото, текст о команде, живое зерно

Владелец 24.12: «дописать текст о команде и что пообщаться сейчас можно вот с кем»; «фотки выше, не квадратами, подписи внутри с плашками построчно, как  
мы делали для презы Винка с фоткой»; «фотки найду новые… по ховеру они оживают, есть дыхание… прям минимум»; «а пока накинь на эти анимационный шум».  
Где: главная, раздел Team.  
Было: слева только заголовок и кнопки; фото квадратом, имя и роль под ним.  
Стало:  
• под заголовком абзац о команде — стиль описаний других разделов. Текст наш, черновой, на согласование;  
• фото 3 : 4: новые портреты владельца на одном светло-сиреневом фоне (25.12: «замени фотки пока на эти, шум оставь»), 802 × 1086,  
файлы brand/apprating/team/veronica-portrait.webp и christina-portrait.webp;  
• имя и роль — внизу слева, одной белой фигурой в две ступени: у каждой строки своя ширина, строки склеены, скруглены все углы, и внутренний на стыке  
тоже, 10 px (30.12: «склей должности с именами, но склейка скруглённая, как в Инсте, со всех углов, и текст должности мельче»; до этого были две  
отдельные плашки). Имя 16 px, роль 13 px; на телефоне 13 и 11, скругление 8. Контур считает скрипт по ширине строк; почти равные строки (разница  
до 6 px) выравниваются в одну плашку. Без скрипта — обычная скруглённая плашка;  
• на фото живое зерно: сила 10 %, зерно в один пиксель экрана, 12 смен в секунду, плашки чистые (25.12: «ноиз очень ядрёный», «всего 10%», «и мельче»; было 46 % и вдвое крупнее);  
• под курсором фото едва «дышит»: масштаб до 1.4 % от нижнего края, вдох и выдох 4.4 с. На телефоне и при «меньше движения» стоит.  
• место под ролик: когда он есть, под курсором вместо «дыхания» играет ролик (дыхание и моргание), курсор ушёл — плавно возвращается фото.  
Фото временные («пока на эти»), ролики владелец сделает сам (25.12). Ролики вписываются в CLIPS в начале скрипта.  
В исходнике: раздел support, классы .ar-team*. Абзац, зерно и дыхание — edits/E43-team-portraits.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main .ar-team-card` | 2 | 0 | 0 | 0 |
| `main .ar-team-card .ar-team-photo` | 2 | 0 | 0 | 0 |
| `main .ar-team-card figcaption` | 2 | 0 | 0 | 0 |
| `main .ar-team-card :is(.ar-team-name, .ar-team-role)` | 4 | 0 | 0 | 0 |
| `main .ar-team-card .ar-team-name` | 2 | 0 | 0 | 0 |
| `main .ar-team-card .ar-team-role` | 2 | 0 | 0 | 0 |
| `.ar-team-grid .ar-head` | 1 | 0 | 0 | 0 |
| `.ar-team-card` | 2 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main .arT__text { margin: 20px 0 0; max-width: 46ch; font-size: clamp(16px, 1.25vw, 18px); line-height: 1.5; letter-spacing: -.005em; }
@media (min-width: 1024px) { .arT__l { display: block; } }
main .ar-team-card { position: relative; display: block; overflow: hidden; aspect-ratio: 3 / 4; border-radius: 32px; }
main .ar-team-card .ar-team-photo { position: absolute; inset: 0; width: 100%; height: 100%; aspect-ratio: auto; object-fit: cover; object-position: 50% 50%; border-radius: 0; corner-shape: round; transform-origin: 50% 100%; }
main .ar-team-card figcaption { position: absolute; z-index: 2; left: 18px; bottom: 18px; display: flex; flex-direction: column; align-items: flex-start; background: var(--color-white-000); border-radius: 10px; }
main .ar-team-card :is(.ar-team-name, .ar-team-role) {
  margin: 0; background: none; color: var(--color-navy-500); font-family: var(--font-sans), sans-serif; letter-spacing: 0; white-space: nowrap;
}
main .ar-team-card .ar-team-name { padding: 7px 12px 3px; font-size: 16px; line-height: 22px; font-weight: 700; }
main .ar-team-card .ar-team-role { padding: 2px 12px 8px; font-size: 13px; line-height: 18px; font-weight: 500; }
/* ролик поверх фото: те же рамка и кадрирование, что у фото */
main .ar-team-card .arT__clip { opacity: 0; pointer-events: none; transition: opacity .3s cubic-bezier(1, 0, .28, 1); }
main .ar-team-card .arT__clip.is-on { opacity: 1; transition-timing-function: cubic-bezier(.72, 0, 0, 1); }
/* зерно: плитку рисует скрипт, слой больше карточки и прыгает по ней */
.arT__grain { position: absolute; z-index: 1; inset: 0; overflow: hidden; pointer-events: none; mix-blend-mode: overlay; }
.arT__grain i { position: absolute; inset: -128px; background-size: 256px 256px; image-rendering: pixelated; animation: arT-grain 1s steps(1) infinite paused; }
.arT__grain.is-live i { animation-play-state: running; }
@keyframes arT-grain {
  0% { transform: translate(0, 0); } 8.33% { transform: translate(-61px, 37px); } 16.67% { transform: translate(43px, -89px); } 25% { transform: translate(-107px, -23px); }
  33.33% { transform: translate(71px, 101px); } 41.67% { transform: translate(-29px, -113px); } 50% { transform: translate(113px, 17px); } 58.33% { transform: translate(-83px, 79px); }
  66.67% { transform: translate(19px, -47px); } 75% { transform: translate(-119px, 59px); } 83.33% { transform: translate(89px, -71px); } 91.67% { transform: translate(-37px, 109px); }
}
@media (max-width: 639px) {
  main .ar-team-card { border-radius: 18px; }
  main .ar-team-card figcaption { left: 10px; bottom: 10px; border-radius: 8px; }
  main .ar-team-card .ar-team-name { padding: 5px 9px 2px; font-size: 13px; line-height: 18px; }
  main .ar-team-card .ar-team-role { padding: 1px 9px 6px; font-size: 11px; line-height: 14px; }
}
@supports (corner-shape: squircle) {   /* как все карточки, E07: Firefox и Safari сквиркла не знают, у них обычная дуга 32 и 18 */
  main .ar-team-card { border-radius: 59px; corner-shape: squircle; }
  @media (max-width: 639px) { main .ar-team-card { border-radius: 33px; } }
}
@media (prefers-reduced-motion: reduce) { .arT__grain i { animation: none; } }
```

## E44 · «Ratings that moved»: три приложения по очереди на одном месте, рейтинг растёт на глазах

Владелец 29.12, к скриншоту раздела: «вот эти карточки не нравятся, как показываются, посмотри на дрибле популярные залайканные похожие виды  
лендингов, и нужно как-то показывать в динамике, что был такой рейтинг, а стал другой, можно от скролла зависимость делать». К первой версии,  
трём строкам друг под другом: «расположение фиговое, нужно как-то все 3 поочерёдно показывать, но скрывать предыдущие, поверх или уводя».  
Где: главная, раздел Results.  
Было: три наклонные карточки 480 px справа, ложатся стопкой; «3.0 → 4.2» стоит готовым текстом, под ним полоска 6 px; слева под заголовком пусто.  
Стало:  
• раздел закрепляется на экране: заголовок слева, пояснение справа, под ними одна крупная карточка до низа окна. Прокрутка меняет приложения;  
• двигает всё сама прокрутка, пустых участков нет: рейтинг карточки растёт → следующая выезжает снизу поверх → растёт её рейтинг. Прежняя  
уходит вглубь (92 % размера) и скрывается целиком. Назад — так же в обратную сторону. Остановили прокрутку — остановилось и движение  
(владелец 29.12: «карточки вроде норм, но не нравится скролл и закраска звёзд, не очевидно и кажется, что стоит на месте всё»);  
• карточка собрана на разнице размеров (владелец: «нет мелких деталей, текста или подписей, громоздкое всё, нужно играть с размерами, может, звёзды  
мельче, а разбивка есть ещё самой формы блока, а может, сделать как перед футером, звёзды анимируются, но не то же самое»):  
— главное одно: число 240 px слева внизу. Сначала это старый рейтинг, от прокрутки цифры перекатываются по десятым и число вырастает с 60 %;  
— рядом мелко: пять звёзд по 22 px, закрашенных до текущего рейтинга, «Before 3.0» и «Gain +1.2»;  
— 30.12 карточка — одна плашка, всё стоит по её углам: слева вверху приложение крупно, до 48 px («заголовок слева сверху крупнее»), и «App Store  
rating», слева внизу рейтинг, справа внизу срок кампании «21 days». Низ чисел на одной линии. Отдельная плашка срока, вырез под неё и клетки  
недель убраны («убрать плашку мелкую справа и вписать всё, что там, в общую… недели и писать week 1 и week 2 не нужно»);  
— фон: пять вложенных звёзд, по одной на балл, внешняя шире карточки и срезана её краями. В начале звёзд нет («фоновую звезду делать больше,  
и вначале она не видна и постепенно от скролла проявляется»): с ростом рейтинга они проявляются по одной, от внутренней к внешней,  
подрастают и раскручиваются в одну звезду. Яркость в конце — по баллам: 4.2 — четыре горят, пятая чуть;  
• раздел держится 2.06 высоты окна: 0.42 — рост, 0.36 — выезд следующей карточки;  
• при «уменьшить движение» закрепления нет: три карточки друг под другом с готовым итогом.  
Цвета прежние: фиолетовая, лавандовая и тёмная. Цифры и названия берём из карточек; мелкие подписи App Store rating, Before, Gain, Campaign — новые, прирост посчитан.  
В исходнике: у контейнера раздела высота «сцена + 206svh», .ar-stack-grid — sticky, top 128 px; вместо .ar-stack — список карточек одна на другой;  
размеры от карточки (cqw, cqh). Якорь #results — на контейнере, а не на подписи: подпись прилипает (E25). Смена карточек, перекат цифр и доли звёзд — edits/E44-ratings-grow.js.  
30.12: раздел, ушедший с экрана, сразу встаёт в конечное положение. Раньше после прыжка по меню последняя плашка застывала на 150 px ниже и  
заходила на панель Impact.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main .ar-stack-grid` | 1 | 0 | 0 | 0 |
| `main .ar-stack .ar-card` | 3 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main .arR-pin { scroll-margin-top: 128px; --stage: max(460px, 100vh - 160px); --stage: max(460px, 100svh - 160px); height: calc(var(--stage) + 206vh); height: calc(var(--stage) + 206svh); }
main .ar-stack-grid.arR { position: sticky; top: 128px; display: flex; flex-direction: column; align-items: stretch; gap: 40px; height: var(--stage); }
main .ar-stack-grid.arR > .ar-stack { display: none; }
main .ar-stack-grid.arR > .ar-stack-head { position: static; }
@media (min-width: 1024px) {
  main .ar-stack-grid.arR > .ar-stack-head { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 64px; align-items: start; }
  main .ar-stack-grid.arR > .ar-stack-head > .ar-stack-eyebrow { grid-column: 1 / -1; }
  main .ar-stack-grid.arR > .ar-stack-head > div { margin-top: 0; padding-top: 6px; }
}
.arR__list { position: relative; flex: 1 1 0; min-height: 0; margin: 0; padding: 0; list-style: none; }
.arR__row { position: absolute; inset: 0; container-type: size; color: var(--ink); font-variant-numeric: tabular-nums; }
.arR__row small { font-size: 13px; line-height: 16px; font-weight: 400; color: var(--soft); }
.arR__row.is-violet { --bg: var(--color-violet-500); --ink: var(--color-white-000); --soft: color-mix(in srgb, var(--color-white-000) 76%, var(--bg)); --now: var(--color-white-000); --no: color-mix(in srgb, var(--color-white-000) 28%, var(--bg)); --sky: var(--color-white-000); --hi: .24; }
.arR__row.is-lavender { --bg: var(--color-violet-100); --ink: var(--color-navy-500); --soft: var(--ar-body-light); --now: var(--color-violet-500); --no: color-mix(in srgb, var(--color-violet-500) 22%, var(--bg)); --sky: var(--color-violet-500); --hi: .24; }
.arR__row.is-navy { --bg: var(--ar-dark); --ink: var(--color-white-000); --soft: var(--ar-body-dark); --now: var(--color-violet-200); --no: color-mix(in srgb, var(--color-violet-200) 22%, var(--bg)); --sky: var(--color-violet-500); --hi: .5; }
.arR__card { --n: min(21cqw, 43cqh); --pad: 44px; position: absolute; inset: 0; background: var(--bg); border-radius: 40px; overflow: hidden; }
.arR__sky { position: absolute; left: 66%; top: 56%; width: max(250cqh, 118cqw); aspect-ratio: 1; height: auto; transform: translate(-50%, -50%); overflow: visible; }
.arR__hi { stop-color: var(--sky); stop-opacity: var(--hi); } .arR__lo { stop-color: var(--sky); stop-opacity: .02; }
.arR__who { position: absolute; left: var(--pad); top: 38px; display: grid; gap: 8px; }
.arR__who b { font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; font-size: clamp(32px, 3.9cqw, 48px); line-height: 1.08; font-weight: 700; letter-spacing: -.025em; }
.arR__who small { font-size: 15px; line-height: 20px; }
.arR__num { position: absolute; left: var(--pad); bottom: calc(45px - .1 * var(--n)); display: flex; font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; font-weight: 700; font-size: var(--n); line-height: 1; height: .92em; align-items: center; overflow: hidden; transform-origin: 0 89%;
  -webkit-mask: linear-gradient(transparent, #000 8%, #000 92%, transparent); mask: linear-gradient(transparent, #000 8%, #000 92%, transparent); }
.arR__num > b { font: inherit; }
.arR__num > .arR__dot { width: .24em; text-align: center; }
.arR__reel { display: block; width: .535em; height: 1em; }
.arR__reel > span { display: block; height: 1em; text-align: center; margin-inline: -.03em; }
.arR__side { position: absolute; left: calc(var(--pad) + 1.31 * var(--n) + 24px); bottom: 34px; display: grid; gap: 18px; }
.arR__stars { display: flex; gap: 3px; }
.arR__stars svg { width: 22px; height: 22px; overflow: visible; }
.arR__now { stop-color: var(--now); } .arR__no { stop-color: var(--no); }
.arR__facts { display: flex; gap: 28px; }
.arR__facts > span { display: grid; gap: 2px; }
.arR__facts b { font-size: 18px; line-height: 24px; font-weight: 600; }
.arR__term { position: absolute; right: var(--pad); bottom: 29px; display: grid; justify-items: end; gap: 4px; }
.arR__count { font-size: 18px; line-height: 1; font-weight: 600; }
.arR__count b { font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; font-weight: 700; font-size: clamp(48px, 16cqh, 88px); letter-spacing: -.03em; margin-right: 6px; }
.arR__say { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@supports (corner-shape: squircle) { .arR__card { border-radius: 73px; corner-shape: squircle; } }
@media (max-width: 767px) {
  main .arR-pin { scroll-margin-top: 104px; --stage: max(430px, 100vh - 124px); --stage: max(430px, 100svh - 124px); }
  main .ar-stack-grid.arR { top: 104px; gap: 24px; }
  .arR__card { --n: min(26.5cqw, 25cqh); --pad: 24px; }
  .arR__sky { left: 62%; top: 46%; width: 190cqh; }
  .arR__who { top: 24px; gap: 4px; } .arR__who b { font-size: clamp(22px, 7.8cqw, 32px); } .arR__who small { font-size: 13px; line-height: 16px; }
  @supports (corner-shape: squircle) { .arR__card { border-radius: 59px; } }
  .arR__num { bottom: calc(25px - .1 * var(--n)); }
  .arR__side { left: var(--pad); bottom: calc(24px + .73 * var(--n) + clamp(12px, 4cqh, 24px)); gap: clamp(8px, 2.6cqh, 16px); }
  .arR__stars svg { width: 18px; height: 18px; }
  .arR__facts { gap: 20px; } .arR__facts b { font-size: 16px; line-height: 20px; }
  .arR__term { bottom: 18px; } .arR__count { font-size: 15px; } .arR__count b { font-size: clamp(32px, 8cqh, 48px); }
}
@media (prefers-reduced-motion: reduce) {
  main .arR-pin { height: auto; }
  main .ar-stack-grid.arR { position: static; height: auto; }
  .arR__list { display: grid; gap: 16px; flex: none; }
  .arR__row { position: relative; height: min(560px, 130vw); }
}
```

## E45 · Impact: панель со сравнением двух приложений — без обводки, с мягкой тенью

Владелец 30.12: «тут не в обводке, а с тенью», «размытой».  
Где: главная, раздел Impact («Your app’s first impression?»), панель справа: «Nobody stops to think» и «People stop and compare».  
Было: белая панель в сиреневой обводке 12 px (подложка .ar-frame, --color-violet-100), тени нет.  
Стало: обводки нет — подложка белая, размер и место панели и её содержимого прежние. Край держит одна широкая тень в тон --ar-shadow:  
вниз 48 px, размытие 160 px, 19 %; на телефоне 30 и 100. Сдвиг — 0.3 размытия, как в образце владельца от 24.12.  
Исключение из E04 (карточки без тени) — по слову владельца, только эта панель.  
В исходнике: у .ar-frame фон --color-white-000 вместо --color-violet-100 и box-shadow.  
30.12, к скриншоту панели: «тень чуть слабее» — было 26 %, стало 19 %.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main .ar-frame` | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main .ar-frame { background: var(--color-white-000); box-shadow: 0 48px 160px color-mix(in srgb, var(--ar-shadow) 19%, transparent); }
@media (max-width: 767px) { main .ar-frame { box-shadow: 0 30px 100px color-mix(in srgb, var(--ar-shadow) 19%, transparent); } }
```

## E46 · «Your app deserves 5 stars»: пять плашек в один ряд, на разной высоте

Владелец 30.12: «тут логично сделать 5 блоков и в один ряд»; «и иконки стремные и блоки», «мне не нравится», «скучно»;  
«давай без звезд и так их дофига просто плашки как-то в 5 в ряд можно чуть рассинхронить вверх-вниз на разных высотах»;  
«фотки тоже не нужно туда»; «иконки стандартные строковые лучше во всех блоках и крупные»; «плашки не нужно так делать разноцветными»;  
«не таких крупных, а может так толще и на фон» — образец: презентация Appbooster, слайд 61; «форма вертикальные норм, оставляем»;  
«прорезать, где мелкие иконки, вместо них белую звезду, а внутрь поставить 01, 02 и т. д.».  
Где: главная, раздел Why us.  
Было: шесть карточек сеткой 3 × 2, первая фиолетовая, иконки 20 px в белых квадратах.  
Стало: пять высоких плашек в один ряд, все одного светлого тона, каждая стоит на своей высоте. При прокрутке они едут вверх и вниз  
с разной скоростью и обгоняют друг друга; остановилась прокрутка — остановились и они.  
На месте маленькой иконки в плашке вырезана белая звезда 84 px, в ней номер пункта, от 01 до 05: пять пунктов — пять звёзд из заголовка.  
Звезда растёт и доворачивается от прокрутки. Иконка пункта (Lucide: badge-check, house, headset, chart-line, award) осталась в фоне:  
белая, 340 px, линия 1.6 в сетке 24, обрезана правым и нижним краем; тоже прорисовывается от прокрутки.  
Снят один пункт из шести — «Any app category»: про типы приложений рассказывает соседний раздел Use cases. Текст остальных дословный.  
Уже 1180 px ряд листается вбок.  
Под курсором плашка за 0.26 с растёт до 103 %, без тени и смены цвета (владелец 30.12: «тут просто размер, без тени и смены цвета»;  
до этого пробовали фиолетовую плашку, потом белую с тенью). Вместе с ней линия фоновой иконки становится толще в 1.5 раза, 1.6 → 2.4 в сетке 24  
(«может при ховере просто жирность делаем больше в 1.5 раза у строка иконки?»; до этого пробовали прорисовку линии — «что-то не очень»). Только для мыши. При «меньше движения» всё стоит на месте.  
С этой правкой E33 (заголовки шести карточек) в прод не нужна.  
В исходнике: раздел с якорем why-us, вместо сетки .ar-swipe — список из пяти пунктов; разметка и ход — в edits/E46-why-us-plates.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `li:nth-child(5)) .ar-tile-title` | ошибка селектора | ошибка селектора | ошибка селектора | ошибка селектора |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.arW-old { display: none !important; }
.arW { list-style: none; margin: 0; padding: 0 0 92px; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
.arW__p { min-width: 0; display: grid; }
.arW__c {
  position: relative; min-width: 0; min-height: 402px; display: flex; flex-direction: column; padding: 28px 16px 28px 20px; overflow: hidden; border-radius: 32px;
  background: var(--color-lavender-100);
}
@supports (corner-shape: squircle) { .arW__c { border-radius: 59px; corner-shape: squircle; } }
@media (hover: hover) and (pointer: fine) { .arW.is-live .arW__c { will-change: transform; } }
.arW.is-live .arW__p { will-change: transform; }
.arW__s { position: relative; display: block; width: 84px; margin: -4px 0 0 -2px; }   /* белая звезда вырезана в плашке, внутри номер пункта */
.arW__s svg { display: block; width: 100%; height: auto; overflow: visible; }
.arW__s path { fill: var(--color-white-000); }
.arW__s text { font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; font-weight: 700; font-size: 25px; letter-spacing: 0; fill: var(--color-navy-500); }
.arW__b { display: block; fill: none; stroke-linecap: round; stroke-linejoin: round; overflow: visible; }
.arW__b { position: absolute; left: 30%; bottom: -68px; width: 340px; height: 340px; stroke: var(--color-white-000); }   /* та же иконка в фоне; уходит за правый и нижний край мимо углов, чтобы белая линия не выедала форму плашки */
.arW li:nth-child(3) .arW__b { bottom: -22px; }   /* наушник целиком над нижним краем */
.arW li:nth-child(5) .arW__b { left: 34%; bottom: -84px; }   /* и толстой линией под курсором лента не выглядывает снизу и не съедает угол */
main .arW .ar-tile-title { position: relative; margin: 76px 0 0; max-width: none; font-size: 21px; line-height: 24px; color: var(--color-navy-500); }
main .arW :is(li:nth-child(2), li:nth-child(5)) .ar-tile-title { max-width: 7em; }   /* две строки, как у соседей */
main .arW .ar-tile-body { position: relative; margin: 10px 0 0; font-size: 14px; line-height: 20px; color: var(--ar-body-light); }
@media (max-width: 1179px) {
  .arW { --side: 24px; display: flex; margin: -32px calc(-1 * var(--side)) 0; padding: 32px var(--side) 78px; overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x proximity; scroll-padding-inline: var(--side); scrollbar-width: none; }
  .arW::-webkit-scrollbar { display: none; }
  .arW__p { flex: 0 0 236px; scroll-snap-align: start; }
  main .arW .ar-tile-body { font-size: 15px; line-height: 21px; }
}
@media (min-width: 640px) and (max-width: 1179px) { .arW { --side: 40px; } .arW li:nth-child(3) .arW__b { left: 36%; } }
```

## E47 · Impact: две карточки приложений — в стиле остальной страницы

Владелец 30.12, к скриншоту панели: «тут стиль немного привести в соответствие, сепаратор более бледный, звёзды скруглить, кнопка GET белая».  
Где: главная, раздел Impact, карточки Veil и Tunnel внутри белой панели.  
Было: серая линия под шапкой карточки, звёзды с острыми лучами, серая плашка у GET, серые дорожки полосок; 4.5 и 3.2 — шрифтом текста.  
Стало:  
• линия — светло-лиловая: фиолетовый 12 % по тону карточки. Тот же тон у пустых звёзд и у дорожек под полосками, серого не осталось;  
• звёзды той же формы, но с мягкими лучами, как в Results: обводка в цвет заливки, размер прежний, 16 px;  
• GET — белая плашка, текст прежний;  
• 4.5 и 3.2 — Helvetica Neue Bold, как крупные рейтинги в Results.  
• те же мягкие звёзды 16 px — на картинках раздела Process (на вопрос «скруглить так же?» владелец ответил «Скруглить»).  
В исходнике: у блока сравнения заменить --border и color-mix(--fg 6 %, 10 %) на этот тон; звезде дать stroke currentColor 3 и scale .92.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main :is(.ar-frame-in .bg-bg-card, .ar-rail-card)` | 6 | 0 | 0 | 0 |
| `main .ar-frame-in .bg-bg-card .border-t` | 2 | 0 | 0 | 0 |
| `main .ar-frame-in .bg-bg-card span.ml-auto.rounded-full` | 2 | 0 | 0 | 0 |
| `main .ar-frame-in .bg-bg-card span.h-1\.5` | 10 | 0 | 0 | 0 |
| `main :is(.ar-frame-in .bg-bg-card, .ar-rail-card) .lucide-star[stroke-width="0"]` | 15 | 0 | 0 | 0 |
| `main :is(.ar-frame-in .bg-bg-card, .ar-rail-card) .lucide-star[stroke-width="0"] path` | 15 | 0 | 0 | 0 |
| `main :is(.ar-frame-in .bg-bg-card, .ar-rail-card) .lucide-star[stroke-width="0"][style*="transparent"]` | 3 | 0 | 0 | 0 |
| `main .ar-frame-in .bg-bg-card .items-end > span:first-child` | 2 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main :is(.ar-frame-in .bg-bg-card, .ar-rail-card) { --pale: color-mix(in srgb, var(--color-violet-500) 12%, var(--color-lavender-100)); }
main .ar-frame-in .bg-bg-card .border-t { border-color: var(--pale); }
main .ar-frame-in .bg-bg-card span.ml-auto.rounded-full { background: var(--color-white-000) !important; }
main .ar-frame-in .bg-bg-card span.h-1\.5 { background: var(--pale) !important; }
main :is(.ar-frame-in .bg-bg-card, .ar-rail-card) .lucide-star[stroke-width="0"] { stroke-width: 3; }
main :is(.ar-frame-in .bg-bg-card, .ar-rail-card) .lucide-star[stroke-width="0"] path { transform: scale(.92); transform-origin: 12px 12px; }
main :is(.ar-frame-in .bg-bg-card, .ar-rail-card) .lucide-star[stroke-width="0"][style*="transparent"] { fill: var(--pale) !important; color: var(--pale) !important; }
main .ar-frame-in .bg-bg-card .items-end > span:first-child { font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; font-weight: 700; }
```

## E48 · Process: панель примера без светлой подложки; на светлом фоне — тень, как у панели Impact

Владелец 30.12, к скриншоту панели «New campaign»: «тут тоже убрать и сделать тень или свечение, но не сильное, относительно как на белом делали»;  
к версии с фиолетовым свечением на тёмном: «свечение не делаем, а только чтоб на светлом фоне была тень, как на втором похожем блоке».  
Второй похожий блок — панель Impact (E45).  
Где: главная, раздел Process, белая панель с примером у каждого из трёх шагов, на телефоне тоже.  
Было: белая панель лежит на светлой подложке 24 px (--color-lavender-100).  
Стало: подложка белая, вместе с панелью это одна плашка; ширина и место прежние, высота 403 px вместо 427, содержимое стоит в 32 px от края.  
На тёмном фоне ни тени, ни свечения. Пока фон светлый — на входе в раздел и на выходе из него (E39) — под панелью тень Impact: вниз 48 px,  
размытие 160 px, --ar-shadow 19 %, на телефоне 30 и 100. Она уходит вместе с потемнением фона: сила — 19 % × (1 − доля хода --gP).  
Исключение из E04 (карточки без тени, там box-shadow: none !important) — по слову владельца.  
В исходнике: у .ar-rail-card-in фон --color-white-000 и отступ 12 px вместо 24, у .ar-rail-card box-shadow.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /legal/cookie | /legal/privacy | /legal/terms |
|---|---|---|---|---|
| `main .ar-rail-card` | 4 | 0 | 0 | 0 |
| `main .ar-rail-card .ar-rail-card-in` | 4 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main .ar-rail-card { box-shadow: 0 48px 160px color-mix(in srgb, var(--ar-shadow) calc((1 - var(--gP, 1)) * 19%), transparent) !important; }
main .ar-rail-card .ar-rail-card-in { background: var(--color-white-000); padding: 12px; }
@media (max-width: 767px) {
  main .ar-rail-card { box-shadow: 0 30px 100px color-mix(in srgb, var(--ar-shadow) calc((1 - var(--gP, 1)) * 19%), transparent) !important; }
  main .ar-rail-card .ar-rail-card-in { padding: 4px; }
}
```
