"""Собирает md с правками apprating.agency для Полины из site/edits/E*.css и архив пакета.

Запуск:  python3 -I tools/handoff.py [--off E05,E08] [--status черновик|согласовано] [--zip]

--off      правки, выключенные в панели копии (в md не попадают)
--status   пометка в шапке: «черновик» — все правки со всеми вариантами; любая другая («к внедрению», «согласовано») — пакет
           для Полины: из вариантов одного места идёт только тот, что стоит в копии по умолчанию (VARIANTS в tools/edits.py)
--zip      рядом положить apprating-edits-<дата>.zip: EDITS.md и файлы-образцы из списка FILES

Для каждой правки: название, где и почему (из комментария в файле), что поменять (CSS как есть) и где
встречается — счёт по разметке четырёх снятых страниц из site/edits/_where.json. Его пересобирает
site/edits/_where.js в браузере на копии; если правила правок изменились, а счёт нет (сверка по отпечатку
правил без комментариев), сборка останавливается.
"""
import argparse
import ast
import datetime
import glob
import json
import os
import re
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, ".."))
EDITS = os.path.join(ROOT, "site", "edits")
PAGES = ["/", "/legal/cookie", "/legal/privacy", "/legal/terms"]

# файлы, которые правкам нужны кроме CSS: образцы разметки и текстов
FILES = [
    ("E01", "edits/E01-section-labels.js", "какие подписи теряют номер; стили подписей не меняются"),
    ("E03", "edits/E03-button-hovers.js", "образец разметки кнопки: слой заливки, надпись со стрелкой и их копия на заливке наведения; "
                                          "как выбирается цвет наведения на светлом и тёмном фоне; там же ещё четыре механики на выбор"),
    ("E10", "edits/E10-headings-on-scroll.js", "ход заголовков от прокрутки: разбивка на слова и буквы, кернинг, маска буквы, "
                                               "увеличение, расчёт состояния по месту заголовка в окне; библиотек не нужно"),
    ("E11", "edits/E11-country-chips.js", "плашки стран под мышью: рост, толчок соседей, движение по кадрам; библиотек не нужно"),
    ("E13", "edits/E13-platform-mock.js", "подпись «RATING ON» → «Rating on» в примере «New campaign»; стили примера — в CSS"),
    ("E14", "edits/E14-step-cards.js", "какой узел теряет косую черту после номера шага, проявление ряда, движение иконок, стрелок и галочки под курсором; стили — в CSS"),
    ("E14", "edits/icons/step-find.svg", "шаг 1, поиск приложения"),
    ("E14", "edits/icons/step-install.svg", "шаг 2, установка"),
    ("E14", "edits/icons/step-open.svg", "шаг 3, приложение на экране"),
    ("E14", "edits/icons/step-rate.svg", "шаг 4, звезда"),
    ("E14", "edits/icons/step-grow.svg", "шаг 5, график вверх"),
    ("E14", "edits/icons/step-next.svg", "стрелка к следующему шагу"),
    ("E14", "edits/icons/step-done.svg", "галочка у последнего шага"),
    ("E34", "edits/E34-reviews-rows.js", "два ряда отзывов: какие слова куда идут, повторы набора, заезд карточек по дуге от прокрутки; бег рядов — в CSS, библиотек не нужно"),
    ("E38", "edits/E38-final-star.js", "звезда финального блока: форма, ход от прокрутки, слои внутри, раскрытие плашки на всю ширину, звёзды при наведении на кнопку; библиотек не нужно"),
    ("E39", "edits/E39-ground-fade.js", "фон страницы от прокрутки: где начинается и кончается ход, путь цвета, когда тексты меняют цвет; библиотек не нужно"),
    ("E40", "edits/E40-process-accordion.js", "шаги Process: заполнение линии, автоход, общая высота описаний, щелчок и клавиатура; библиотек не нужно"),
    ("E40", "edits/icons/rail-star-line.svg", "звезда следующего шага, контур"),
    ("E40", "edits/icons/rail-star-fill.svg", "звезда текущего и пройденного шага"),
    ("E41", "edits/E41-footer.js", "подвал: собирает разметку из прежних текстов и ссылок, свет за курсором; библиотек не нужно"),
    ("E41", "edits/icons/star-tile.svg", "плитка россыпи: две звезды, 14 × 14 px"),
    ("E42", "edits/E42-footer-dark.js", "чёрный подвал: собирает разметку из прежних текстов и ссылок, полоса внизу от прокрутки: одна звезда слева заливает её фиолетовым вправо, буквы названия поднимаются; смена стрелки под курсором"),
    ("E43", "edits/E43-team-portraits.js", "раздел Team: абзац, зерно (плитку рисует сам, картинок не нужно), дыхание фото под курсором, контур подписи: имя и должность одной фигурой"),
    ("E43", "brand/apprating/team/veronica-portrait.webp", "новый портрет, временный"),
    ("E43", "brand/apprating/team/christina-portrait.webp", "новый портрет, временный"),
    ("E44", "edits/E44-ratings-grow.js", "раздел Results: рост и смена карточек от прокрутки, число, мелкие звёзды, дни, фон из пяти звёзд; библиотек не нужно"),
    ("E44", "edits/icons/rail-star-fill.svg", "форма звезды рейтинга, та же, что у шагов Process"),
    ("E46", "edits/E46-why-us-plates.js", "раздел Why us: пять плашек, их сдвиг по высоте, звёзды с номерами и фоновые иконки от прокрутки; рост и более толстая линия иконки под курсором"),
    ("E15", "edits/E15-text-wrap.js", "какие пробелы становятся неразрывными: служебные слова, разделитель «·», стрелка между числами; что пропускается"),
    ("E16", "edits/E16-phone-3d.js", "как сцена подключается: динамический импорт после загрузки, плоский телефон до первого кадра и как запасной вид"),
    ("E16", "edits/phone3d/scene.js", "сцена пары: корпуса, поза, наклон за курсором, матрица для живых экранов, данные ленты и рейтинга"),
    ("E16", "edits/phone3d/screens.js", "вёрстка двух экранов: страница приложения (ход Get) и отзывы, приход нового отзыва"),
    ("E16", "edits/phone3d/vpn.js", "кнопка VPN на первом скриншоте: кольцо подключения, заливка экрана, свет под кнопкой, выключение; svg, библиотек не нужно"),
    ("E16", "edits/phone3d/phone.glb", "модель телефона: рамка с кнопками и стекло"),
    ("E16", "edits/phone3d/metal.js", "материал корпуса: серый титан с фиолетовым тоном, блики вдоль боков, антенны, кнопки, разъём"),
    ("E22", "edits/E22-hero-split.js", "метка data-ar-hero на <html>: телефоны целиком, справа от текста"),
    ("E35", "edits/icons/veil.svg", "иконка Veil в примере вместо пустого квадрата"),
    ("E35", "edits/icons/tunnel.svg", "иконка Tunnel в примере вместо пустого квадрата"),
    ("E16", "edits/phone3d/floor.js", "тень телефонов на полу; нужна только раскладке «текст слева», но scene.js её подключает"),
    ("E24", "edits/E24-phones-pose.js", "метка data-ar-phones на <html>: какая из двух поз телефонов показана"),
    ("E25", "edits/E25-section-names-menu.js", "новые подписи разделов, якоря, меню шапки, подсветка текущего раздела"),
    ("E26", "edits/icons/case-ads.svg", "иконка карточки You are buying ads"),
    ("E26", "edits/icons/case-rating.svg", "иконка карточки Organic ratings turned negative"),
    ("E26", "edits/icons/case-launch.svg", "иконка карточки The app has just launched"),
    ("E29", "edits/icons/iso-solid-ads.svg", "вариант «Объём»: иконка карточки You are buying ads"),
    ("E29", "edits/icons/iso-solid-ads-on.svg", "вариант «Объём»: иконка карточки You are buying ads, белая — под курсором"),
    ("E29", "edits/icons/iso-solid-rating.svg", "вариант «Объём»: иконка карточки Organic ratings turned negative"),
    ("E29", "edits/icons/iso-solid-rating-on.svg", "вариант «Объём»: иконка карточки Organic ratings turned negative, белая — под курсором"),
    ("E29", "edits/icons/iso-solid-launch.svg", "вариант «Объём»: иконка карточки The app has just launched"),
    ("E29", "edits/icons/iso-solid-launch-on.svg", "вариант «Объём»: иконка карточки The app has just launched, белая — под курсором"),
    ("E30", "edits/icons/iso-sheets-ads.svg", "вариант «Слои»: иконка карточки You are buying ads"),
    ("E30", "edits/icons/iso-sheets-ads-on.svg", "вариант «Слои»: иконка карточки You are buying ads, белая — под курсором"),
    ("E30", "edits/icons/iso-sheets-rating.svg", "вариант «Слои»: иконка карточки Organic ratings turned negative"),
    ("E30", "edits/icons/iso-sheets-rating-on.svg", "вариант «Слои»: иконка карточки Organic ratings turned negative, белая — под курсором"),
    ("E30", "edits/icons/iso-sheets-launch.svg", "вариант «Слои»: иконка карточки The app has just launched"),
    ("E30", "edits/icons/iso-sheets-launch-on.svg", "вариант «Слои»: иконка карточки The app has just launched, белая — под курсором"),
    ("E31", "edits/icons/iso-tiles-ads.svg", "вариант «Плитки»: иконка карточки You are buying ads"),
    ("E31", "edits/icons/iso-tiles-ads-on.svg", "вариант «Плитки»: иконка карточки You are buying ads, белая — под курсором"),
    ("E31", "edits/icons/iso-tiles-rating.svg", "вариант «Плитки»: иконка карточки Organic ratings turned negative"),
    ("E31", "edits/icons/iso-tiles-rating-on.svg", "вариант «Плитки»: иконка карточки Organic ratings turned negative, белая — под курсором"),
    ("E31", "edits/icons/iso-tiles-launch.svg", "вариант «Плитки»: иконка карточки The app has just launched"),
    ("E31", "edits/icons/iso-tiles-launch-on.svg", "вариант «Плитки»: иконка карточки The app has just launched, белая — под курсором"),
    ("E27", "edits/E27-tile-hover.js", "заливка, рост и тень карточки под мышью"),
    ("E28", "edits/E28-hero-flash.js", "вспышка на белом фоне: шейдер, цвет трёх слоёв, цикл, приглушение под текстом, остановка вне экрана"),
    ("E21", "edits/icons/you.svg", "иконка Your app вместо /mock/apps/you.webp"),
    ("E19", "edits/E19-hero-waves.js", "волны из логотипа: контуры пяти холмов знака, рост и подъём волны, спад тона, полоски по гребням (набор пусков RUNS), вход и остановка вне экрана"),
]
# варианты одного места — из tools/edits.py: в пакет идёт только тот, что стоит в копии по умолчанию
VARIANTS = ast.literal_eval(re.search(r"^VARIANTS = (\[.*?^\])", open(os.path.join(HERE, "edits.py"), encoding="utf-8").read(), re.S | re.M).group(1))
# файлы, которые с выбранным вариантом не нужны
SKIP = {"E31": ["edits/icons/case-ads.svg", "edits/icons/case-rating.svg", "edits/icons/case-launch.svg"]}
# что меняет выбранный вариант в соседних правках: (выбран, правка) → строка в пакете
PICKED = {
    ("E31", "E26"): "Иконки — «Плитки» (E31): отсюда нужны сетка карточки, место иконки и заголовки в две строки. Маску, цвет #9865E8 и файлы case-*.svg не брать.",
    ("E16", "E16"): "Телефоны стоят параллельно, текст под ними по центру. В scene.js остались ещё одна поза (POSE, isRef) и раскладка «текст слева» с тенью на полу (isSplit, floor.js) — это невыбранные варианты, их можно убрать.",
}


# что стоит по умолчанию там, где вариант — сама основа
WHAT = {"hero-bg": "волны из логотипа, по их контуру пролетают светлые полоски", "phones": "стоят параллельно", "hero-layout": "телефоны сверху, заголовок и текст под ними по центру"}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--off", default="")
    ap.add_argument("--status", default="черновик")
    ap.add_argument("--zip", action="store_true")
    a = ap.parse_args()
    off = {x.strip() for x in a.off.split(",") if x.strip()}
    pack = a.status != "черновик"
    picks = {g["default"] or g.get("base") for g in VARIANTS} if pack else set()
    if pack:
        off |= {i for g in VARIANTS for i, _ in g["items"] if i and i != g["default"]}
    skip = {p for i in picks for p in SKIP.get(i, [])}
    files = [(e, p, d) for e, p, d in FILES if e not in off and p not in skip]
    lost = [p for _, p, _ in files if not os.path.exists(os.path.join(ROOT, "site", p))]
    if lost:
        raise SystemExit("Нет файлов из списка FILES: " + ", ".join(lost))

    where_path = os.path.join(EDITS, "_where.json")
    where = json.load(open(where_path, encoding="utf-8"))
    css_files = sorted(glob.glob(os.path.join(EDITS, "E*.css")))

    def fingerprint(css):   # тот же отпечаток, что считает _where.js: правила без комментариев, пробелы схлопнуты
        bare = re.sub(r"\s+", " ", re.sub(r"/\*.*?\*/", "", css, flags=re.S)).strip()
        h = 0
        for ch in bare:
            h = (h * 31 + ord(ch)) & 0xFFFFFFFF
        return h - (1 << 32) if h >= (1 << 31) else h

    saved = where.get("_hash", {})
    stale = [os.path.basename(f) for f in css_files
             if saved.get(re.match(r"E\d+", os.path.basename(f)).group(0)) != fingerprint(open(f, encoding="utf-8").read())]
    if stale:
        raise SystemExit("Счёт «где встречается» устарел — пересобрать _where.js на копии. Правила изменились: "
                         + ", ".join(stale))

    parts, kept = [], []
    for f in css_files:
        text = open(f, encoding="utf-8").read()
        m = re.match(r"/\*\s*(E\d+)\s*·\s*(.+?)\n(.*?)\*/\s*(.*)", text, re.S)
        eid, title, body, rules = m.group(1), m.group(2).strip(), m.group(3), m.group(4).strip()
        if eid in off:
            continue
        kept.append(eid)
        body = "  \n".join(line.strip() for line in body.strip().splitlines())   # жёсткий перенос: строки комментария не склеиваются
        rows = []
        for sel, counts in where[eid].items():
            rows.append(f"| `{sel.replace('|', chr(92) + '|')}` | " + " | ".join(str(counts[p]) for p in PAGES) + " |")
        table = ("| селектор | главная | " + " | ".join(PAGES[1:]) + " |\n|---|" + "---|" * len(PAGES) + "\n"
                 + "\n".join(rows))
        clean = re.sub(r'\[data-lm-page="[\w-]+"\] ', "", rules)
        change = (f"**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, "
                  f"без `!important`):\n\n```css\n{clean}\n```\n" if clean else
                  "**Что поменять:** только текст, стили не трогать.\n")
        parts.append(
            f"## {eid} · {title}\n\n" + "".join(f"> **С выбранным вариантом.** {t}\n\n" for (v, e), t in PICKED.items() if e == eid and v in picks) + f"{body}\n\n"
            f"**Где встречается** (узлов в разметке, которую отдаёт сервер):\n\n{table}\n\n"
            + change)

    today = datetime.date.today().strftime("%d.%m.%Y")
    head = (
        f"# apprating.agency · правки оформления · главная\n\n"
        f"Статус: **{a.status}** · {today} · правок: {len(kept)} ({', '.join(kept)})\n\n"
        f"Проход — по главной странице, по каталогу признаков шаблонного оформления 0.4. Правки примерены только на главной. "
        f"Но в исходнике они правят компоненты и общие стили, поэтому могут задеть и юридические страницы. Насколько — видно "
        f"в таблице «Где встречается» у каждой правки: четыре снятые страницы (главная, /legal/cookie, /legal/privacy, "
        f"/legal/terms). Если правку на других страницах пока не хочется, её можно ограничить главной.\n\n"
        f"Копия для примерки: папка `apprating-copy`, запуск `python3 -I tools/serve.py 4187`, затем "
        f"http://localhost:4187/. Копия живая: страница прода со скриптами сайта, недостающее докачивается с прода. "
        f"В браузере, без запуска: https://colorindigo.github.io/apprating-copy/. "
        f"Клавиша E показывает, как было до правок, и обратно. В кнопке «Настройки» слева внизу — варианты некоторых мест.\n\n"
        f"Классы ниже — из исходника как есть, их можно найти поиском по проекту. `[data-lm-page=\"home\"]` в копии "
        f"ограничивает правку главной; в «Что поменять» он уже снят.\n\n"
        f"Тексты сайта не переписывались, кроме названий разделов и меню (E25); новый текст один — абзац о команде (E43). Где правка меняет написание или убирает подпись, это сказано в самой правке.\n\n"
        f"Кривые анимаций — пара владельца: появление `cubic-bezier(0.72, 0, 0, 1)`, уход `cubic-bezier(1, 0, 0.28, 1)`; "
        f"в проекте — две переменные, а не числа в каждом правиле.\n\n"
        + (("**Варианты.** У пяти мест в копии есть варианты; в исходник идёт тот, что стоит по умолчанию, остальных в этом файле нет:\n\n"
            + "".join("- {} — {} ({})\n".format(g["name"], WHAT.get(g["key"]) or "«" + dict(g["items"])[g["default"]] + "»", g["default"] or g["base"]) for g in VARIANTS) + "\n") if pack else "")
        + ((f"**Файлы из копии** — правкам ниже нужно не только CSS (пути от `apprating-copy/site/`, они же в архиве):\n\n"
            + "".join(f"- {e} · `{p}` — {d}\n" for e, p, d in files) + "\n")
           if files else ""))
    notes_path = os.path.join(ROOT, "notes.md")
    notes = "\n" + open(notes_path, encoding="utf-8").read() if os.path.exists(notes_path) else ""
    out = os.path.join(ROOT, "EDITS.md")
    with open(out, "w", encoding="utf-8") as fh:
        fh.write(head + "\n".join(parts) + notes)
    print(out, "· правок", len(kept))

    if a.zip:
        z = os.path.join(ROOT, f"apprating-edits-{datetime.date.today():%Y-%m-%d}.zip")
        with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as zf:
            zf.write(out, "EDITS.md")
            for p in dict.fromkeys(p for _, p, _ in files):
                zf.write(os.path.join(ROOT, "site", p), p)
        print(z)


if __name__ == "__main__":
    main()
