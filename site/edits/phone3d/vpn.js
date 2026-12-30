// E16 · Кнопка VPN на первом скриншоте. Нажали — вокруг кнопки заполняется кольцо, значок замыкается в круг; кольцо закрылось — кнопка
// сжимается, и цвет кругом заливает экран, кнопка становится белой. Пока включено, она дышит вместе со светом под ней, по кольцу идёт блик.
// Выключили — цвет стягивается обратно под кнопку. Всё на кругах с одним центром: звёзд здесь нет (владелец 25.12).
// Рисуется svg-атрибутами, а не transform слоёв: отдельные слои на наклонном экране рвут края.
const NS = 'http://www.w3.org/2000/svg', VW = 160, VH = 362, CX = 80, CY = 128, DISC = 56, RING = 65;   // экран скриншота, центр, радиусы кнопки и кольца, pt
const V500 = [140, 84, 229], V200 = [202, 171, 253], V100 = [237, 227, 254], WHITE = [255, 255, 255];
const FULL = Math.hypot(CX, VH - CY) * 1.02;   // радиус, при котором круг закрыл экран до углов

function bez(x1, y1, x2, y2) {
  const f = (a, b, s) => 3 * a * s * (1 - s) * (1 - s) + 3 * b * s * s * (1 - s) + s * s * s;
  return (t) => { if (t <= 0) return 0; if (t >= 1) return 1; let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (f(x1, x2, m) < t) lo = m; else hi = m; } return f(y1, y2, (lo + hi) / 2); };
}
const ENTER = bez(0.72, 0, 0, 1), EXIT = bez(1, 0, 0.28, 1);   // пара кривых владельца
const clamp = (v) => Math.max(0, Math.min(1, v)), mix = (a, b, k) => a + (b - a) * k, grow = (a, b, k) => a * Math.pow(b / a, k);
const tint = (a, b, k) => 'rgb(' + a.map((v, i) => Math.round(mix(v, b[i], k))).join() + ')';
const hump = (t) => (t <= 0 || t >= 1 ? 0 : Math.sin(Math.PI * t));

// Включение, мс: нажатие; кольцо заполняется; сжатие; заливка. HIT — цвет дошёл до подписи: здесь она меняется
const PRESS = 150, LINK = [130, 1230], PULL = [1130, 1330], BLOW = [1330, 2130];
export const HIT = Math.round(BLOW[0] + 0.395 * (BLOW[1] - BLOW[0]));
// Выключение: цвет стягивается; HIDE — момент смены подписи
const BACK = [60, 860];
export const HIDE = Math.round(BACK[0] + 0.6 * (BACK[1] - BACK[0])), OFF_LEN = 1000;
const BEAT = 1500, LAP = 3000;   // вдох и выдох; оборот блика по кольцу

export function vpn(host) {
  const svg = document.createElementNS(NS, 'svg'), add = (tag, at, to) => { const n = document.createElementNS(NS, tag); Object.entries(at).forEach(([k, v]) => n.setAttribute(k, v)); (to || svg).appendChild(n); return n; };
  svg.setAttribute('viewBox', '0 0 ' + VW + ' ' + VH); svg.setAttribute('class', 's3-vpn');
  const id = 's3-glow', grad = add('radialGradient', { id }, add('defs', {}));
  [[0, 0.95], [0.5, 0.62], [0.74, 0.22], [1, 0]].forEach((s) => add('stop', { offset: s[0], 'stop-color': tint(V200, V200, 0), 'stop-opacity': s[1] }, grad));
  const at = { cx: CX, cy: CY }, line = { fill: 'none', 'stroke-linecap': 'round' };
  const flood = add('circle', { ...at, fill: tint(V500, V500, 0) }), glow = add('circle', { ...at, fill: 'url(#' + id + ')' }), shock = add('circle', { ...at, fill: 'none', stroke: '#fff' });
  const track = add('circle', { ...at, r: RING, fill: 'none', 'stroke-width': 4 }), ring = add('circle', { ...at, r: RING, ...line, 'stroke-width': 4 }), disc = add('circle', at);
  // значок питания: дуга в три четверти круга и черта; размер — прежний, 50 pt
  const R = 16.67, LEN = 2 * Math.PI * R, AROUND = 2 * Math.PI * RING, OY = CY + 0.85, ink = { ...line, stroke: tint(V500, V500, 0), 'stroke-width': 4.2 };
  const arc = add('circle', { cx: CX, cy: OY, r: R, ...ink }), bar = add('path', ink);
  host.prepend(svg);
  const dash = (n, all, k) => n.setAttribute('stroke-dasharray', (all * k).toFixed(2) + ' ' + (all * (1 - k) + 0.01).toFixed(2));

  function draw(s) {
    flood.setAttribute('r', Math.max(0, s.r).toFixed(2));
    glow.setAttribute('r', (DISC * (1.75 + 0.35 * (s.breath || 0))).toFixed(2)); glow.setAttribute('opacity', ((s.glow || 0) * (0.62 + 0.38 * (s.breath || 0))).toFixed(3));
    const w = s.shock || 0, far = 1 - Math.pow(1 - w, 3); shock.setAttribute('r', mix(DISC, 150, far).toFixed(2)); shock.setAttribute('stroke-width', (9 * (1 - far)).toFixed(2)); shock.setAttribute('opacity', w > 0 && w < 1 ? (0.6 * (1 - w)).toFixed(3) : 0);
    const size = RING * (s.ringSize || 1); [track, ring].forEach((n) => { n.setAttribute('r', size.toFixed(2)); n.setAttribute('stroke', s.ringInk); });
    track.setAttribute('opacity', (0.22 * s.ringOn).toFixed(3)); ring.setAttribute('opacity', s.ringLen > 0.004 ? s.ringOn.toFixed(3) : 0);
    dash(ring, 2 * Math.PI * size, clamp(s.ringLen)); ring.setAttribute('transform', 'rotate(' + (-90 + s.ringTurn).toFixed(2) + ' ' + CX + ' ' + CY + ')');
    disc.setAttribute('r', (DISC * s.disc).toFixed(3)); disc.setAttribute('fill', s.face);
    dash(arc, LEN, s.arc); arc.setAttribute('transform', 'rotate(' + (-90 + (1 - s.arc) * 180).toFixed(2) + ' ' + CX + ' ' + OY + ')');
    bar.setAttribute('d', 'M' + CX + ' ' + (CY - 17.7) + 'v' + (16.7 * s.bar).toFixed(2)); bar.setAttribute('opacity', s.bar > 0.02 ? 1 : 0);
  }
  const REST = { r: 0, disc: 1, face: tint(V100, V100, 0), arc: 0.75, bar: 1, ringOn: 0, ringLen: 0, ringTurn: 0, ringInk: tint(V500, V500, 0) };
  const wave = (t) => 0.5 - 0.5 * Math.cos(2 * Math.PI * Math.max(0, t) / BEAT);

  function turnOn(t) {
    const link = clamp((t - LINK[0]) / (LINK[1] - LINK[0])), pull = EXIT((t - PULL[0]) / (PULL[1] - PULL[0])), blow = ENTER((t - BLOW[0]) / (BLOW[1] - BLOW[0])), on = t - HIT, after = clamp((on - 260) / 500), lit = t >= BLOW[0];
    draw({
      r: lit ? grow(DISC * 0.8, FULL, blow) : 0, glow: after, breath: wave(on - 260), shock: clamp((on + 60) / 820),
      // кольцо: заполняется и поворачивается, вместе с кнопкой сжимается под неё; на залитом экране появляется снова — с бликом
      ringOn: lit ? after * 0.9 : ENTER((t - 60) / 240), ringLen: lit ? 0.16 : ENTER(link), ringTurn: lit ? 360 * (Math.max(0, on) / LAP) : 150 * link, ringSize: lit ? 1 : mix(mix(0.9, 1, ENTER((t - 60) / 300)), 0.7, pull), ringInk: lit ? '#fff' : tint(V500, V500, 0),
      disc: mix(mix(1, 0.92, ENTER(t / PRESS)) - 0.14 * pull, 1, blow) + 0.08 * hump(on / 460) + 0.03 * wave(on - 460) * after, face: tint(V100, WHITE, blow),
      arc: 0.75 + 0.25 * ENTER((t - 80) / 360) - 0.25 * ENTER((t - HIT + 80) / 460), bar: 1 - ENTER((t - 60) / 260) + ENTER((t - HIT + 60) / 480),
    });
  }
  function turnOff(t, time) {
    const k = EXIT((t - BACK[0]) / (BACK[1] - BACK[0])), fade = 1 - clamp(t / 260);
    draw({ r: k >= 1 ? 0 : grow(FULL, DISC * 0.8, k), glow: fade, breath: wave(time - 260), ringOn: 0.9 * fade, ringLen: 0.16, ringTurn: 360 * ((time + t) / LAP), ringInk: '#fff',
      disc: mix(mix(1, 0.88, ENTER(t / PRESS)), 1, ENTER((t - 420) / 520)), face: tint(WHITE, V100, k), arc: 0.75, bar: 1 });
  }

  let mode = 'rest', t0 = 0, raf = 0, held = 0, time = 0;
  const now = () => performance.now();
  function frame(n) {
    const t = Math.max(0, n - t0); raf = 0;
    if (mode === 'on') turnOn(t); else if (mode === 'off') { turnOff(t, time); if (t >= OFF_LEN) { mode = 'rest'; draw(REST); } }
    if (mode !== 'rest') raf = requestAnimationFrame(frame);
  }
  const start = (m) => { cancelAnimationFrame(raf); if (m === 'off') time = Math.max(0, now() - t0 - HIT); mode = m; t0 = now(); frame(t0); };
  draw(REST);
  return {
    on: () => start('on'), off: () => start('off'),
    stop() { cancelAnimationFrame(raf); raf = 0; held = now() - t0; },   // вне экрана кадры не считаются, потом ход продолжается с того же места
    resume() { if (mode !== 'rest' && !raf) { t0 = now() - held; raf = requestAnimationFrame(frame); } },
    at(m, t) { cancelAnimationFrame(raf); raf = 0; mode = 'rest'; if (m === 'on') turnOn(t); else if (m === 'off') turnOff(t, 2600); else draw(REST); },   // кадр стоит: «меньше движения» и проверки
  };
}
