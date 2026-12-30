// E16 · Корпус телефонов — тёмный титан по картинке владельца (22.12, «повтори текстуру, цвет и блики материала корпуса»).
// Блики на ней лежат не по нормали, а вдоль корпуса: светлое окно на левом боку, светлая кромка внизу. Поэтому тон задан опорными
// точками по периметру: «сторона и координата» → цвет, отдельно для бока и для передней фаски. Телефон наклоняется — блик
// едет вдоль бока. Антенны и отверстия снизу рисует шейдер, кнопки — из модели.
import * as THREE from './vendor/three.module.js';
export const BEZEL = '#1F2126';                               // рамка вокруг экрана и вырез
const HX = 3.65, HY = 7.5, R = 1.25, ARC = R * Math.PI / 2, Q = (HY - R) + ARC + (HX - R);   // четверть периметра
// S: 0 — середина правого бока, дальше вверх и по кругу; всего 4Q
function at(loc) {
  const k = loc[0], c = { TR: 1, TL: 2, BL: 3, BR: 4 }[loc], mid = HY - R + ARC / 2;
  if (c) return [mid, 2 * Q - mid, 2 * Q + mid, 4 * Q - mid][c - 1];
  const v = +loc.slice(1), side = HY - R + ARC + (HX - R - Math.abs(v));
  if (k === 'R') return v >= 0 ? v : 4 * Q + v;
  if (k === 'L') return 2 * Q - v;
  if (k === 'T') return v >= 0 ? side : 2 * Q - side;
  return v >= 0 ? 4 * Q - side : 2 * Q + side;
}
const A = {
  side: 'R6 #73747a|R3.7 #74737a|R.5 #76777e|R-.8 #6d6d73|R-1.8 #646a71|R-2.8 #5d6675|R-3.8 #556075|R-4.8 #565f70|R-5.8 #5c5e6d|BR #6a6070|B2.5 #646570|B1.5 #575c68|B0 #545a68|B-1.5 #575c68|B-2.5 #616271|BL #6b6570|L-6 #74737c|L0 #8a8a90|L5 #8a8a90|T0 #77767d',
  rim: 'TR #e6dde4|R6 #d9cdd6|R5 #d5cad4|R3.7 #cfc8d0|R2.7 #dedde2|R1.2 #dcdce2|R.3 #b4b5ba|R-.5 #7d8287|R-2 #6f7880|R-3.5 #6c7280|R-5 #666577|R-6.3 #655f70|BR #8b8792|B2.5 #9aa0a9|B1.5 #b4b9c1|B0 #cdd1d7|B-1.5 #cfd3d8|B-2.5 #d3d8da|BL #e9edf0|L-6 #f4f6f8|L0 #ffffff|L6 #ffffff|TL #f4f4f6|T-2 #b9b7bd|T0 #7d7d84|T2 #7b7a80',
};
const B = {
  side: 'L6.3 #a9a1a9|L5.7 #b3abb3|L5.2 #bab4ba|L4.7 #bdb9bf|L4.2 #c6c4ca|L3.7 #dcdce0|L3.2 #e5e7ea|L2.7 #efeff1|L2.2 #f6f8fa|L1.7 #cfd1d5|L1.2 #8c8f95|L.7 #7c7f86|L0 #7a7e83|L-1.3 #757982|L-2.8 #74757e|L-4.3 #74737c|L-6.3 #74747a|BL #6c7480|B-2.5 #6e747f|B-1 #6e757d|B0 #72737b|B2.5 #707178|BR #6c6a72|R-3 #6d6a72|R3 #6d6a72|T2 #77767d|TL #8d8890',
  rim: 'TL #8a868c|L6 #88858d|L5 #8b8a92|L4 #7f7e85|L2 #77787f|L0 #75747b|L-2 #777880|L-3.3 #a8a7ad|L-4.5 #cfcdd3|L-5.5 #e0dde2|L-6.3 #f0eef1|BL #ffffff|B-2.5 #ffffff|B-1.5 #f7f9fb|B-1 #eef1f3|B-.5 #d2d5d9|B0 #a4a6ac|B.7 #7f8087|B2.5 #77797f|BR #8f8b92|R-5 #8a858c|R0 #8d878e|R5 #8f8990|TR #a39da4|T2 #8b868c|T0 #7d7a80|T-3 #7b787e',
};
// Тон: владелец 22.12 — «тонируй серый цвет корпуса чуть в фиолетовый, прям чуть, чтоб грязным не выглядел». Сначала серые
// сводятся ближе друг к другу (на картинке одни уходят в синий, другие в коричневый), потом к ним примешан --color-violet-500; яркость та же
const TINT = { tone: [140, 84, 229], k: 0.08, even: 0.5 }, lum = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
const tint = (c) => { const L = lum(c), T = lum(TINT.tone); return c.map((v, i) => { const even = v + (L - v) * TINT.even; return Math.min(255, even + (TINT.tone[i] / T * L - even) * TINT.k); }); };
function ramp(p) {   // две строки: бок и фаска, 512 точек по периметру
  const N = 512, data = new Uint8Array(N * 2 * 4);
  [p.side, p.rim].forEach((text, row) => {
    const st = text.split('|').map((t) => { const [l, c] = t.split(' '); return [at(l) / (4 * Q), tint([1, 3, 5].map((i) => parseInt(c.substr(i, 2), 16)))]; }).sort((a, b) => a[0] - b[0]);
    for (let i = 0; i < N; i++) {
      const u = (i + 0.5) / N; let k = st.findIndex((s) => s[0] > u); const b = k < 0 ? st[0] : st[k], a = k <= 0 ? st[st.length - 1] : st[k - 1];
      const len = ((b[0] - a[0]) + 1) % 1 || 1, f = (((u - a[0]) + 1) % 1) / len;
      for (let c = 0; c < 3; c++) data[(row * N + i) * 4 + c] = Math.round(a[1][c] + (b[1][c] - a[1][c]) * f); data[(row * N + i) * 4 + 3] = 255;
    }
  });
  const t = new THREE.DataTexture(data, N, 2); t.wrapS = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
const vert = 'uniform float k; varying vec3 P; varying vec3 N; void main(){ P = position * k; N = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
const frag = `
uniform sampler2D map; uniform float slide; uniform float band; uniform float dip; varying vec3 P; varying vec3 N;
const float HX = ${HX.toFixed(3)}, HY = ${HY.toFixed(3)}, R = ${R.toFixed(3)}, ARC = ${ARC.toFixed(5)}, Q = ${Q.toFixed(5)};
float along(vec2 p){
  vec2 q = abs(p), i = vec2(HX - R, HY - R); float s;
  if (q.x > i.x && q.y > i.y) s = i.y + R * atan(q.y - i.y, max(q.x - i.x, 1e-4)); else if (q.y > i.y) s = i.y + ARC + i.x - q.x; else s = q.y;
  if (p.x >= 0.) return p.y >= 0. ? s : 4. * Q - s; return p.y >= 0. ? 2. * Q - s : 2. * Q + s;
}
float line(float d, float w){ float a = fwidth(d); return 1. - smoothstep(w - a, w + a, abs(d)); }
float pill(vec2 p, vec2 b){ vec2 q = abs(p) - vec2(b.x - b.y, 0.); float d = length(max(q, 0.)) - b.y, a = fwidth(d); return 1. - smoothstep(-a, a, d); }
void main(){
  vec3 n = normalize(N); float s = along(P.xy) + clamp(P.x / HX, -1., 1.) * (slide - P.z * 1.3);
  vec3 side = texture2D(map, vec2(s / (4. * Q), .25)).rgb, rim = texture2D(map, vec2(along(P.xy) / (4. * Q) + slide * .02, .75)).rgb;
  vec2 qe = abs(P.xy) - vec2(HX, HY) + R; float e = length(max(qe, 0.)) + min(max(qe.x, qe.y), 0.) - R;   // глубже края — минус
  float w = max(smoothstep(.25, .35, P.z), smoothstep(.35, .8, n.z)); vec3 c = mix(side, rim, w);
  c = mix(c, vec3(.122, .129, .149), smoothstep(-.035, -.062, e) * step(.2, P.z));   // у самой рамки фаска уходит в чёрное
  if (abs(P.x) > 3.66 || (abs(P.x) > 3.3 && abs(P.y) < 5.2 && abs(P.z) < .2 && abs(n.x) < .8)) c = side * mix(1., n.z < -.3 || n.y > .3 ? 1.12 : .6, smoothstep(.15, .6, 1. - abs(n.x)));
  c = mix(c, vec3(.392, .373, .451), step(P.x, -3.67) * step(4., P.y) * step(P.y, 4.75) * smoothstep(.4, .8, -n.x));   // кнопка действия темнее бока
  c *= 1. - dip * smoothstep(.02, .14, P.z) * (1. - w) * step(P.y, -7.3);   // канавка под светлой фаской снизу
  // антенны: на боках у углов, сверху и снизу
  float flank = step(HY - R - .6, 7.5) * step(3.3, abs(P.x)), cap = step(7.2, abs(P.y));
  float ant = max(flank * line(abs(P.y) - 6.02, .075), cap * line(P.x - (P.y < 0. ? -1.81 : 1.98), .075)); c = mix(c, vec3(.157, .145, .176), ant * band);
  // низ: динамик, винты и разъём
  {
    vec2 q = vec2(P.x, P.z + .02); float h = 0.; h = max(h, pill(q - vec2(-1.46, 0.), vec2(.1, .045))); h = max(h, pill(q - vec2(-1.24, 0.), vec2(.1, .045)));
    h = max(h, pill(q - vec2(-.78, 0.), vec2(.09, .045))); h = max(h, pill(q, vec2(.47, .075))); h = max(h, pill(q - vec2(.78, 0.), vec2(.09, .045)));
    h = max(h, pill(q - vec2(1.18, 0.), vec2(.1, .045))); h = max(h, pill(q - vec2(1.4, 0.), vec2(.1, .045))); h = max(h, pill(q - vec2(1.63, 0.), vec2(.1, .045))); h = max(h, pill(q - vec2(1.86, 0.), vec2(.1, .045)));
    c = mix(c, vec3(.09, .09, .11), h * .92 * step(P.y, -7.3) * step(n.y, -.5));
  }
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .012;   // зерно металла
  gl_FragColor = vec4(c, 1.);
}`;
export function makeMetal(which, k) {
  const m = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms: { map: { value: ramp(which === 'A' ? A : B) }, slide: { value: 0 }, k: { value: k }, band: { value: which === 'A' ? 0.92 : 0.72 }, dip: { value: which === 'A' ? 0.18 : 0 } } });
  return m;
}
