// Контур экрана телефона: параллелен видимому краю чёрной рамки, чтобы она была одной толщины и на изгибе.
// Край чёрного — место, где кромка металла поднимается над стеклом; он ищется по самой модели, лучами из центра скругления.
// node tools/phone_screen_path.mjs → печатает фон для .s3-flat (pt экрана 440 × 941.7), в stderr — толщину рамки по дуге и глубину кромки.
import fs from 'fs';
const f = fs.readFileSync(new URL('../site/edits/phone3d/phone.glb', import.meta.url)), jl = f.readUInt32LE(12), j = JSON.parse(f.slice(20, 20 + jl)), bin = f.slice(28 + jl);
const SW = 6.78, SH = 14.511, W = 440, s = SW / W, H = SH / s, X0 = 2.2, Y0 = 6.0;   // X0, Y0 — откуда идут лучи: внутри экрана, перед началом изгиба
function tris(mi) {   // только правый верхний угол
  const pr = j.meshes[mi].primitives[0], at = (n) => { const a = j.accessors[n], v = j.bufferViews[a.bufferView]; return { a, o: (v.byteOffset || 0) + (a.byteOffset || 0), st: v.byteStride }; };
  const P = at(pr.attributes.POSITION), I = at(pr.indices), q = j.nodes[mi].scale[0] / 32767, big = I.a.componentType === 5125, out = [];
  const pt = (n) => { const i = big ? bin.readUInt32LE(I.o + n * 4) : bin.readUInt16LE(I.o + n * 2), o = P.o + i * (P.st || 6); return [0, 2, 4].map((k) => bin.readInt16LE(o + k) * q); };
  for (let n = 0; n < I.a.count; n += 3) { const t = [pt(n), pt(n + 1), pt(n + 2)]; if (t.some((p) => p[0] > 2 && p[1] > 5) && Math.max(...t.map((p) => p[2])) > 0) out.push(t); }
  return out;
}
const top = (T, x, y) => { let z = -9; for (const [a, b, c] of T) { const d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]); if (Math.abs(d) < 1e-12) continue; const u = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (y - c[1])) / d, v = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (y - c[1])) / d; if (u >= -1e-6 && v >= -1e-6 && u + v <= 1 + 1e-6) z = Math.max(z, u * a[2] + v * b[2] + (1 - u - v) * c[2]); } return z; };
const G = tris(1), M = tris(0), edge = [], zs = [];
const hit = (x, y, dx, dy) => { let r = 0.6; while (r < 2.4 && top(M, x + dx * r, y + dy * r) <= top(G, x + dx * r, y + dy * r)) r += 0.02; let lo = r - 0.02, hi = r; for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; top(M, x + dx * m, y + dy * m) > top(G, x + dx * m, y + dy * m) ? hi = m : lo = m; } zs.push(top(G, x + dx * lo, y + dy * lo)); return [x + dx * hi, y + dy * hi]; };
for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI / 2; edge.push(hit(X0, Y0, Math.cos(a), Math.sin(a))); }
// на прямых к чёрному добавляется тёмная грань металла, на изгибе она светлая: по пикселям рамка там на 20 % тоньше. EYE — поправка
const EYE = 0.034;
const dx = edge[0][0] - SW / 2, dy = edge[60][1] - SH / 2;
// внутрь на d (сбоку dx, сверху dy — почти равны); нормаль — по соседям через две точки, чтобы не ловить грани модели
const quad = edge.map((p, i) => { const a = edge[Math.max(0, i - 3)], b = edge[Math.min(60, i + 3)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = i === 0 ? [1, 0] : i === 60 ? [0, 1] : [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], d = dx * n[0] ** 2 + dy * n[1] ** 2 + EYE * Math.exp(-((i - 30.5) ** 2) / 128); return [Math.min(SW / 2, p[0] - n[0] * d), Math.min(SH / 2, p[1] - n[1] * d)]; });
const pt = (x, y) => [+(W / 2 + x / s).toFixed(2), +(H / 2 - y / s).toFixed(2)];
const ring = [...quad.map(([x, y]) => pt(x, y)), ...[...quad].reverse().map(([x, y]) => pt(-x, y)), ...quad.map(([x, y]) => pt(-x, -y)), ...[...quad].reverse().map(([x, y]) => pt(x, -y))];
// фоном, а не clip-path: край обрезки в Chrome не сглаживается, на наклонном экране видны зубцы
console.log(`background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 440 ${H.toFixed(2)}'%3E%3Cpath fill='%23fff' d='M${ring.map((p) => p.join(' ')).join('L')}Z'/%3E%3C/svg%3E") 0 0 / 100% 100% no-repeat;`);
const near = (p, P) => Math.min(...P.slice(1).map((b, i) => { const a = P[i], e = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * e[0] + (p[1] - a[1]) * e[1]) / (e[0] ** 2 + e[1] ** 2))); return Math.hypot(p[0] - a[0] - e[0] * t, p[1] - a[1] - e[1] * t); }));
const R = 61.7 * s, C = [SW / 2 - R, SH / 2 - R], old = [[SW / 2, 5], ...Array.from({ length: 41 }, (_, i) => [C[0] + R * Math.cos(i / 40 * Math.PI / 2), C[1] + R * Math.sin(i / 40 * Math.PI / 2)]), [1.5, SH / 2]], neu = [[SW / 2, 5], ...quad, [1.5, SH / 2]];
const row = (P) => [0, 10, 20, 25, 30, 35, 40, 50, 60].map((i) => near(edge[i], P).toFixed(3)).join(' ');
console.error('кромка металла: глубина', Math.min(...zs).toFixed(3) + '–' + Math.max(...zs).toFixed(3), '\nрамка по дуге, была ', row(old), '\nрамка по дуге, стала', row(neu));
