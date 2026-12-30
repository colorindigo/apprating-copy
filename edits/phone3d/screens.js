// E16 · Экраны двух телефонов первого экрана. Вёрстка в точках iPhone (440 × 942), сцена кладёт её на стекло матрицей.
// Имя и подзаголовок приложения, «Utilities · Free», подписи рейтинга и страны — из кода сайта. Фразы в отзывах и на скриншотах —
// из текста прежнего экрана (Review Summary и отзыв mara.k).
import { vpn, HIT, HIDE, OFF_LEN } from './vpn.js';
export const W = 440;
const M = '/apprating-copy/mock/store/ios/';
const star = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
export const stars = (n) => '<span class="s3-stars">' + [0, 1, 2, 3, 4].map((i) => '<i style="--f:' + Math.round(Math.max(0, Math.min(1, n - i)) * 100) + '%">' + star + '<b>' + star + '</b></i>').join('') + '</span>';
const back = '<span class="s3-back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></span>';
const status = '<div class="s3-status"><span class="s3-time">9:41</span><span class="s3-island"></span><img class="s3-cell" src="' + M + 'cellular.svg" alt=""><img class="s3-wifi" src="' + M + 'wifi.svg" alt=""><span class="s3-bat"></span><img class="s3-cap" src="' + M + 'battery-cap.svg" alt=""></div>';
const round = (src) => '<em class="s3-flag" style="--f:url(' + src + ')"></em>';
const flag = (c) => round('/apprating-copy/flags/' + c + '.svg');
const place = (c, n, on) => '<span class="s3-place' + (on ? ' is-on' : '') + '">' + flag(c) + '<span>' + n + '</span><i></i></span>';

// два скриншота приложения: фон, заголовок, крупный телефон с экраном приложения, уходящий за нижний край
const shot = (k, title, ui) => '<span class="s3-shot s3-shot-' + k + '"><b>' + title + '</b><span class="s3-mini">' + ui + '</span></span>';
const bars = '<i class="s3-sig"><u></u><u></u><u></u></i>';
// страны второго скриншота; выбранная (ON) стоит и на первом
const LOCS = [['US', 'United States'], ['DE', 'Germany'], ['FR', 'France'], ['GB', 'United Kingdom'], ['JP', 'Japan'], ['CA', 'Canada']], ON = 1;
const SHOTS = [
  shot(1, 'Browse free.<br>Stay private.', '<span class="s3-power"></span>'
    + '<span class="s3-state"><span>Not connected</span><span>Connecting…</span><span>Connected</span></span>' + place(...LOCS[ON])),
  shot(2, 'Your choice<br>of locations', '<span class="s3-find"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>Search</span>'
    + LOCS.map(([c, n], i) => place(c, n, i === ON).replace('<i></i>', bars)).join('')),
];

// Экран 1: страница приложения, скриншоты сразу под шапкой. По кругу: Get нажимается, сжимается в кружок, кольцо крутится и
// заполняется, как в App Store → Open → на первом скриншоте включается, работает и выключается кнопка VPN (vpn.js) → звезда стирает Open и открывает Get. Второй скриншот неподвижен
export function appPage(still) {
  const el = document.createElement('div'); el.className = 'ar3d-scr s3-app';
  el.innerHTML = '<div class="s3-flat">' + status + '<div class="s3-nav">' + back + '</div>'
    + '<div class="s3-head"><span class="s3-name"><b>Your app: VPN</b><span>Browse free. Stay private.</span></span></div>'
    + '<div class="s3-facts"><span><small>4.3K Ratings</small><b>4.6</b>' + stars(4.6) + '</span><span><small>Utilities</small><b>Free</b></span></div></div>'
    + '<span class="s3-lift s3-icon"></span><span class="s3-lift s3-get" data-s="get"><span class="s3-pill"><span class="s3-word">Get</span>' + star.replace('<svg', '<svg class="s3-roll"') + '</span><svg class="s3-ring" viewBox="0 0 34 34"><circle class="t" cx="17" cy="17" r="15"/><circle class="a" cx="17" cy="17" r="15"/><rect x="12.2" y="12.2" width="9.6" height="9.6" rx="2"/></svg></span><span class="s3-lift s3-second">' + SHOTS[1] + '</span><span class="s3-lift s3-first">' + SHOTS[0] + '</span>';
  const q = (s) => el.querySelector(s), get = q('.s3-get'), pill = q('.s3-pill'), word = q('.s3-word'), arc = q('.s3-ring .a'), knob = vpn(q('.s3-shot-1 .s3-mini'));
  const press = (n) => { n.classList.add('is-press'); setTimeout(() => n.classList.remove('is-press'), 150); };
  // дуга кольца: начало и длина в долях круга
  const LEN = 2 * Math.PI * 15, ring = (from, len) => { arc.style.strokeDasharray = (len * LEN).toFixed(2) + ' ' + LEN.toFixed(2); arc.setAttribute('transform', 'rotate(' + (from * 360).toFixed(1) + ' 17 17)'); };
  let raf = 0;
  const run = (ms, fn) => { const t0 = performance.now(); cancelAnimationFrame(raf); (function step(now) { const t = Math.min(1, Math.max(0, now - t0) / ms); fn(t); raf = t < 1 ? requestAnimationFrame(step) : 0; })(t0); };
  // скачивание идёт неровно, как настоящее: [доля времени, доля круга]
  const LOAD = [[0, 0.02], [0.16, 0.14], [0.5, 0.58], [0.66, 0.67], [1, 1]];
  const loaded = (t) => { const i = Math.max(1, LOAD.findIndex((x) => x[0] >= t)), [a, b] = [LOAD[i - 1], LOAD[i]]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); };
  const STEPS = [   // каждый шаг возвращает, сколько ждать до следующего, мс
    () => { press(pill); return 170; },
    () => { get.dataset.s = 'wait'; run(1500, (t) => ring(t * 1.5, 0.78)); return 1500; },   // кружок, кольцо крутится
    () => { get.dataset.s = 'load'; run(2400, (t) => ring(0, loaded(t))); return 2550; },
    () => { word.textContent = 'Open'; get.dataset.s = 'open'; return 1000; },
    () => { knob.on(); el.classList.add('is-link'); return HIT; },
    () => { el.classList.remove('is-link'); el.classList.add('is-vpn'); return 4300; },
    () => { knob.off(); return HIDE; },
    () => { el.classList.remove('is-vpn'); return OFF_LEN - HIDE + 500; },
    () => { get.dataset.s = 'star'; return 780; },   // звезда вкатывается справа, стирает Open, кнопка сжимается за ней в круг
    () => { word.textContent = 'Get'; get.dataset.s = 'get'; return 2100; },   // звезда катится обратно и открывает Get
  ];
  let k = 0, timer = 0, on = false;
  const next = () => { const ms = STEPS[k](); timer = setTimeout(() => { k = (k + 1) % STEPS.length; next(); }, ms); };
  if (still) { el.classList.add('is-vpn'); knob.at('on', 4000); }
  return { el, knob, play(v) {   // вне экрана и в скрытой вкладке цикл стоит, потом продолжается с того же шага
    if (still || v === on) return; on = v; clearTimeout(timer); cancelAnimationFrame(raf); if (v) { knob.resume(); next(); } else knob.stop();
  } };
}

// Экран 2: рейтинг и отзывы. Лента: новый отзыв прилетает к зрителю над экраном, прежний ложится в список, остальные уходят вниз
const QUOTES = ['Stays connected on the train', 'Fast and simple to set up', 'Stable connection on public wifi', 'I like the choice of locations', 'Holds the connection', 'Switched from my old VPN'];
const QUOTES4 = ['The speed is fine for video', 'Free plan needs more servers'];
// лента сайта короче экрана: ниже неё — отзывы постарше из стран того же списка
const ROWS = 7, OLDER = [['IT', 'Italy', 5], ['CA', 'Canada', 4], ['JP', 'Japan', 5], ['AU', 'Australia', 5]].map(([c, name, stars]) => ({ flag: '/apprating-copy/flags/' + c + '.svg', name, stars }));
export function reviews() {
  const el = document.createElement('div'); el.className = 'ar3d-scr s3-rev';
  el.innerHTML = '<div class="s3-flat">' + status + '<div class="s3-nav">' + back + '<b>Ratings &amp; Reviews</b></div></div>'
    + '<div class="s3-lift s3-rate"><div class="s3-avg"><b>4.6</b><span class="s3-up"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>from 3.9</span><div>' + stars(4.6) + '<span class="s3-count">4.3K Ratings</span></div></div>'
    + '<div class="s3-new"><p><span>New ratings</span><b></b></p>' + [5, 4, 3, 2, 1].map((n) => '<div><span>' + n + '</span><i><u></u></i></div>').join('') + '</div></div>'
    + '<div class="s3-feed"></div>';
  const feed = el.querySelector('.s3-feed'), q = (s) => el.querySelector(s); let list = [];
  const label = (p) => (p <= 0 ? 'now' : p * 3 + 's');
  const setPos = (c, p) => { c.dataset.pos = p; c.querySelector('time').textContent = label(p); };
  function card(r, near) {   // фраза, которой сейчас нет на экране
    const c = document.createElement('div'), all = r.stars < 5 ? QUOTES4 : QUOTES, used = near.map((x) => x.quote), quote = c.quote = all.find((x) => !used.includes(x)) || all.reduce((a, b) => (used.lastIndexOf(b) > used.lastIndexOf(a) ? b : a)); c.className = 's3-review';
    c.innerHTML = round(r.flag) + '<span><b>' + quote + '</b><span>' + stars(r.stars) + r.name + '</span></span><time></time>';
    return c;
  }
  return {
    el,
    fill(rs) {
      feed.textContent = ''; list = [];
      rs.concat(OLDER.filter((o) => !rs.some((r) => r.name === o.name))).slice(0, ROWS).forEach((r, i) => { const c = card(r, list); setPos(c, i); feed.appendChild(c); list.push(c); });
    },
    push(r) {
      const c = card(r, list.slice(0, ROWS - 1)); setPos(c, -1); feed.appendChild(c); void c.offsetWidth;   // старт — над экраном, прозрачным
      list.unshift(c); list.forEach((x, i) => setPos(x, i));
      if (list.length > ROWS) { const old = list.pop(); setTimeout(() => old.remove(), 1300); }
    },
    rate(v, count, added, bars) {
      q('.s3-avg > b').textContent = v; q('.s3-count').textContent = count + ' Ratings'; q('.s3-new p b').textContent = added;
      q('.s3-up').style.opacity = +v > 3.9 ? 1 : 0; q('.s3-avg .s3-stars').outerHTML = stars(+v);
      el.querySelectorAll('.s3-new u').forEach((u, i) => { u.style.width = bars[i] || '0%'; });
    },
  };
}
