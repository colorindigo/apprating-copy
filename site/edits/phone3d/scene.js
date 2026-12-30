// E16 · Два 3D-телефона первого экрана. Корпус — модель владельца из Spline, металл — серый титан (metal.js). Поза пары: с картинки
// владельца, POSE (правка E24, data-ar-phones="ref" на <html>), или прежняя — со сцены wise-wolves.com, параллельная. Экраны — живая вёрстка (screens.js):
// в каждом кадре она получает matrix3d с той же проекцией, что у стекла. Глубина у матрицы настоящая, поэтому части экрана с
// translateZ вылетают из телефона в той же перспективе и сдвигаются вместе с ним.
import * as THREE from './vendor/three.module.js';
import { GLTFLoader } from './vendor/GLTFLoader.js';
import { W, appPage, reviews } from './screens.js';
import { makeFloor } from './floor.js';
import { makeMetal, BEZEL } from './metal.js';
const BASE = new URL('./', import.meta.url).href;

// Кривая владельца «вперёд»: cubic-bezier(0.72, 0, 0, 1)
function bez(x1, y1, x2, y2) {
  const f = (a, b, s) => 3 * a * s * (1 - s) * (1 - s) + 3 * b * s * s * (1 - s) + s * s * s;
  return (t) => { if (t <= 0) return 0; if (t >= 1) return 1; let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (f(x1, x2, m) < t) lo = m; else hi = m; } return f(y1, y2, (lo + hi) / 2); };
}
const ENTER = bez(0.72, 0, 0, 1);

// Размеры модели (печатает tools/phone_glb.mjs): корпус 7.299 × 15 × 0.802, экран и вынос стекла вперёд
const BODY_W = 7.299, SW = 6.78, SH = 14.511, FRONT = 0.4;   // экран — в плоскости кромки металла: выше неё он при наклоне съезжал, и чёрная рамка с одной стороны была толще
const ROT = [-0.06, -0.26, -0.18];                                               // поза WW, одна на оба: телефоны параллельны
const CENTER = { A: { at: [-3.65, 0.95, 0.5], rot: ROT }, B: { at: [3.75, -0.55, -0.4], rot: ROT } };   // пара WW; правый поднят на 0.5 — ниже его закрывает заголовок
const TOP = 8.98;                                                                // верхний угол левого телефона над центром пары
const LEAN = { x: 0.07, y: 0.12 };                                               // наклон за курсором, рад на край окна — WW
const GLINT = 9;                                                                 // блик: единиц вдоль бока на радиан поворота
const FOLLOW = 4;                                                                // скорость догона: 1 − e^(−4·dt) — WW
const DIST = 19 / 2 / Math.tan(Math.PI / 18), FAR = 600;                         // камера WW: 20° по вертикали на 19 единиц; FAR — на картинке перспективы нет, края экранов параллельны
// Вход, с. Один телефон анфас, второй стоит за ним вплотную и не виден. TURN — камера обходит сбоку, видно, что их два; PART —
// камера идёт к рабочему ракурсу, и на этом повороте второй отъезжает от первого. OUT — части вылетают из экранов
const TURN = { at: 0.25, len: 1.3, yaw: -0.86, pitch: -0.1 }, PART = { at: 1.1, len: 1.8 }, OUT = 2, RISE = PART.at + PART.len;
const GAP = 1.02;                                                                // между осями телефонов в стопке: корпус 0.8 и щель
export const FIT = { unit: 42, perWidth: 15, up: 34, shift: -0.2 };               // px на единицу; окно ÷ 15 на узких; верх над сценой; сдвиг пары влево на телефоне (минус — вправо: целиком виден телефон с отзывами)
export const FIT_REF = { unit: 38, perWidth: 18.5, up: 40, shift: 0, top: 9.65 };   // то же для позы с картинки: пара шире, верх — над центром пары
// Второй вариант первого экрана (E22): текст слева, пара справа — целиком и с тенью на полу. Доли — в единицах модели:
// w × h занимает пара с вылетевшими частями и тенью, x и y — сдвиг её центра в сцене
export const SPLIT = { w: 17.6, h: 20.6, x: 0, y: -0.75 }, SPLIT_REF = { w: 17.95, h: 21, x: 0, y: -0.8 };
// Поза с картинки владельца (22.12, «в точности разложи телефоны между собой»): снята по краям экранов и корпусов, невязка 2 px на 1078.
// Длинные края параллельны, левый смотрит чуть влево и вверх, правый — вправо; места — в единицах модели от центра пары.
// Просвет между корпусами 0.9: на картинке 1.8, владелец попросил сдвинуть телефоны ближе
export const POSE = { A: { at: [-3.637, 1.936, 0], rot: [-0.2939, -0.2502, -0.2838] }, B: { at: [3.779, -1.35, 0], rot: [-0.0909, 0.4187, -0.3011] } };
const isSplit = () => document.documentElement.dataset.arHero === 'split', isRef = () => document.documentElement.dataset.arPhones === 'ref';

export async function mount(stage, opt = {}) {
  const phone = stage.querySelector('.ar-phone'), holder = phone.querySelector('.isolate').parentElement;
  const gltf = await new GLTFLoader().loadAsync(BASE + 'phone.glb');
  if (opt.cancelled && opt.cancelled()) return null;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(3, 2 * (window.devicePixelRatio || 1)));   // плотнее экрана: блик на кнопках тоньше пикселя и иначе рябит
  renderer.setClearColor(0, 0);
  const view = document.createElement('div'), room = document.createElement('div'), cv = renderer.domElement, la = document.createElement('canvas'), lb = document.createElement('canvas'); view.className = 'ar3d-view'; view.setAttribute('aria-hidden', 'true'); la.className = lb.className = 'ar3d-canvas'; room.className = 'ar3d-room'; view.append(room);
  // передний телефон (A, левый) — рейтинг и отзывы, задний (B, правый) — страница приложения. Слои снизу вверх: корпус второго, его экран, корпус первого, его экран
  const page = appPage(matchMedia('(prefers-reduced-motion: reduce)').matches), app = page.el, rev = reviews(); room.append(lb, app, la, rev.el);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(20, 1, 10, 200);
  const glass = new THREE.MeshBasicMaterial({ color: BEZEL, toneMapped: false }), metals = {};   // рамка вокруг экрана — почти чёрная, без бликов
  const body = gltf.scene, twin = body.clone(true);
  [['A', body], ['B', twin]].forEach(([k, b]) => b.traverse((o) => { if (o.isMesh) o.material = o.name === 'glass' ? glass : (metals[k] = makeMetal(k, o.scale.x)); }));
  const pair = new THREE.Group(), pa = new THREE.Group(), pb = new THREE.Group(); pa.add(body); pb.add(twin); pair.add(pa, pb); scene.add(pair);
  const floor = makeFloor(renderer, [84, 58, 131].map((v) => v / 255), pa, pb); room.prepend(floor.el);   // тон --ar-shadow; тень на полу — только во втором варианте

  // точка экрана в pt → плоскость стекла → камера → px сцены; глубина с обратным знаком: в CSS больше z — ближе
  const s = SW / W, toPlane = new THREE.Matrix4().set(s, 0, 0, -SW / 2, 0, -s, 0, SH / 2, 0, 0, s, FRONT, 0, 0, 0, 1);
  const toBox = new THREE.Matrix4(), M = new THREE.Matrix4(), from = { x: 0, y: 0, f: 1 };
  const ctxA = la.getContext('2d'), ctxB = lb.getContext('2d'), off = new THREE.Vector3();
  let U = 0, key = '', split = false, ref = false;
  const keyOf = () => stage.clientWidth + ' ' + stage.clientHeight + ' ' + innerWidth + ' ' + isSplit() + isRef();
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    split = isSplit(); ref = isRef(); key = keyOf(); const far = ref ? FAR : DIST, fit = ref ? FIT_REF : FIT, box = ref ? SPLIT_REF : SPLIT, top0 = ref ? FIT_REF.top : TOP; cam.position.z = far; cam.near = far - 40; cam.far = far + 40; U = split ? Math.min(fit.unit, w / box.w, h / box.h) : Math.min(fit.unit, innerWidth / fit.perWidth);
    const narrow = !split && innerWidth < 768, cx = w / 2 + (split ? box.x : narrow ? -fit.shift : 0) * U, cy = split ? h / 2 + box.y * U : top0 * U - (narrow ? 10 : fit.up);
    const cw = Math.round(21 * U), top = split ? Math.round(cy - 10.5 * U) : -120, ch = split ? cw : Math.round(h - top), left = Math.round(cx - cw / 2);
    renderer.setSize(cw, ch, false); const dpr = Math.min(2, window.devicePixelRatio || 1);
    [la, lb].forEach((c) => { c.width = Math.round(cw * dpr); c.height = Math.round(ch * dpr); Object.assign(c.style, { width: cw + 'px', height: ch + 'px', left: left + 'px', top: top + 'px' }); });
    [ctxA, ctxB].forEach((c) => { c.imageSmoothingQuality = 'high'; });
    floor.el.style.display = split ? '' : 'none';
    const FW = 2000, FH = 2000; cam.aspect = 1; cam.fov = 2 * Math.atan(FH / U / 2 / far) * 180 / Math.PI;
    cam.setViewOffset(FW, FH, FW / 2 - (cx - left), FH / 2 - (cy - top), cw, ch); cam.updateMatrixWorld(); if (split) floor.pose(ref), floor.fit(cam, U, cx, cy, FW, FH, [cw, ch]);
    toBox.set(cw / 2, 0, 0, cw / 2 + left, 0, -ch / 2, 0, ch / 2 + top, 0, 0, -1000, 0, 0, 0, 0, 1);
    from.f = narrow ? 1.28 : 1; from.x = (w / 2 - cx) / U; from.y = split ? 0.2 : top0 - 7.5 * from.f;   // анфас — по центру сцены, верх на той же высоте
    wake();
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cur = { x: 0, y: 0, tx: 0, ty: 0 };
  let raf = 0, last = 0, t = reduce ? RISE : 0, visible = true, dead = false, hold = false;
  const mix = (a, b, k) => a + (b - a) * k;
  function put(who, el) {
    M.copy(toBox).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse).multiply(who.matrixWorld).multiply(toPlane);
    const e = M.elements, w = e[15]; el.style.transform = 'matrix3d(' + Array.from(e, (v) => +(v / w).toPrecision(9)).join() + ')';
  }
  function layer(ctx, who) {   // один телефон — в свой слой: видеокарта одна на оба
    pa.visible = who === pa; pb.visible = who === pb; renderer.render(scene, cam);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height); ctx.drawImage(cv, 0, 0, ctx.canvas.width, ctx.canvas.height);
  }
  const live = () => page.play(t >= OUT + 0.9 && visible && !dead && !document.hidden);   // цикл на экране: когда части уже вылетели
  function draw() {
    const k1 = ENTER((t - TURN.at) / TURN.len), k2 = ENTER((t - PART.at) / PART.len), f = mix(from.f, 1, k2), set = ref ? POSE : CENTER;
    [[pa, 'A', 0.5], [pb, 'B', -0.5]].forEach(([who, k, side]) => {
      const { at, rot } = set[k], roll = set.A.rot[2] * 0.4 * k1;   // до разъезда стопка едина, дальше каждый идёт к своей позе
      who.rotation.set(mix(TURN.pitch * k1, rot[0], k2), mix(TURN.yaw * k1, rot[1], k2), mix(roll, rot[2], k2));
      off.set(0, 0, side * GAP * f).applyEuler(who.rotation);   // стопка поворачивается целиком, поэтому сбоку видно оба корпуса
      who.position.set(mix(from.x + off.x, at[0], k2), mix(from.y + off.y, at[1], k2), mix(off.z, at[2], k2)); who.scale.setScalar(f);
      metals[k].uniforms.slide.value = GLINT * (who.rotation.y - rot[1] + LEAN.y * cur.x - LEAN.x * cur.y);   // телефон повернулся — блик проехал вдоль бока
    });
    pair.rotation.set(LEAN.x * cur.y, LEAN.y * cur.x, 0);
    scene.updateMatrixWorld(); if (split) floor.draw(); layer(ctxB, pb); layer(ctxA, pa); put(pb, app); put(pa, rev.el);
    view.classList.toggle('is-out', t >= OUT); live();
  }
  function tick(now) {
    raf = 0; if (dead || !visible || document.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (t < RISE && !hold) t = Math.min(RISE, t + dt);
    const g = 1 - Math.exp(-dt * FOLLOW); cur.x += (cur.tx - cur.x) * g; cur.y += (cur.ty - cur.y) * g;
    const still = (t >= RISE || hold) && Math.abs(cur.tx - cur.x) < 4e-4 && Math.abs(cur.ty - cur.y) < 4e-4;
    if (still) { cur.x = cur.tx; cur.y = cur.ty; }
    draw(); if (!still) raf = requestAnimationFrame(tick);   // курсор стоит — кадры не считаются
  }
  function wake() { live(); if (!raf && !dead && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } }

  const clamp = (v) => Math.max(-1, Math.min(1, v));
  function onMove(ev) {
    if (reduce || ev.pointerType === 'touch' || !visible) return;
    const r = stage.getBoundingClientRect();
    cur.tx = clamp((ev.clientX - r.left - r.width / 2) / (innerWidth / 2)); cur.ty = clamp((ev.clientY - r.top - r.height / 2) / (innerHeight / 2));
    wake();
  }
  function onLeave() { cur.tx = 0; cur.ty = 0; wake(); }

  // Данные — из прежних живых блоков сайта: лента стран (новая каждые 3 с) и рейтинг с «New ratings». В исходнике — те же состояния
  const feed = stage.querySelector('.ar-feed'), plate = holder.lastElementChild, old = phone.querySelector('.isolate > img').nextElementSibling;
  const read = (n) => ({ flag: n.querySelector('img').getAttribute('src'), name: n.querySelector('.ar-feed-country').textContent, stars: [...n.querySelectorAll('.ar-feed-stars svg')].filter((x) => +(x.style.opacity || 1) > 0.5).length });
  const items = () => [...feed.querySelectorAll('.ar-feed-item')];
  let head = items()[0]; rev.fill(items().map(read));
  function sync() {
    const n = items()[0]; if (n && n !== head) { head = n; if (!document.hidden && visible) rev.push(read(n)); else rev.fill(items().map(read)); }
  }
  let was = '';
  function rate() {
    const m = old.textContent.match(/Reviews(\d\.\d)([\d.]+K?) Ratings/), add = plate.firstElementChild.lastElementChild.textContent, bars = [...plate.querySelectorAll('span[style*="width"] ')].filter((x) => /%/.test(x.style.width)).map((x) => x.style.width);
    const now = m && m[1] + m[2] + add + bars; if (m && now !== was) { was = now; rev.rate(m[1], m[2], add, bars); }
  }
  const mo1 = new MutationObserver(sync), mo2 = new MutationObserver(rate);
  mo1.observe(feed, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-pos'] });
  [old, plate].forEach((n) => mo2.observe(n, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['style'] })); rate();

  stage.appendChild(view); resize(); draw(); void view.offsetWidth; stage.classList.add('ar3d-on');
  const ro = new ResizeObserver(() => { if (keyOf() !== key) resize(); }); ro.observe(stage); ro.observe(document.documentElement);
  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; wake(); }); io.observe(stage);
  addEventListener('pointermove', onMove, { passive: true }); document.documentElement.addEventListener('pointerleave', onLeave); document.addEventListener('visibilitychange', wake);
  function destroy() {
    if (dead) return; dead = true; live(); cancelAnimationFrame(raf); [ro, io, mo1, mo2].forEach((o) => o.disconnect());
    removeEventListener('pointermove', onMove); document.documentElement.removeEventListener('pointerleave', onLeave); document.removeEventListener('visibilitychange', wake);
    stage.classList.remove('ar3d-on'); view.remove(); body.traverse((o) => { if (o.isMesh) o.geometry.dispose(); }); Object.values(metals).forEach((m) => { m.uniforms.map.value.dispose(); m.dispose(); }); glass.dispose(); floor.dispose(); renderer.dispose();
  }
  cv.addEventListener('webglcontextlost', () => { destroy(); stage.classList.add('ar3d-no'); });   // видеокарта отказала — возвращается плоский телефон
  wake();
  return { destroy, state: cur, view, page, pa, pb, resize, FIT, get U() { return U; }, get t() { return t; }, set t(v) { t = v; wake(); }, set hold(v) { hold = v; } };
}
