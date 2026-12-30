// Лёгкая модель телефона для E16 из phone.glb (модель владельца из Spline).
// Берётся тот же телефон, что в сцене WW («pixel» → «Container Rotation»), из него — рамка, кнопки и стекло; крышка, камеры и
// разъём с этого ракурса не видны. Рамка и кнопки сливаются в одну сетку (материал один), координаты текстуры выбрасываются
// (маткапу не нужны), вершины сшиваются, позиции и нормали — int16 (KHR_mesh_quantization, GLTFLoader
// читает сам); нормали в int8 давали рябь на блике кнопок.
// Модель приводится к высоте корпуса 15 единиц и центру рамки, как parseBody в сцене WW.
// Запуск:  node tools/phone_glb.mjs "<путь>/phone.glb" site/edits/phone3d/phone.glb
// Печатает размеры экрана — они записаны константами в phone3d/scene.js.
import fs from 'fs';
import * as THREE from '../site/edits/phone3d/vendor/three.module.js';
import { GLTFLoader } from '../site/edits/phone3d/vendor/GLTFLoader.js';
const [src, dst] = process.argv.slice(2);
const raw = fs.readFileSync(src);
const gltf = await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength), '');
let box; gltf.scene.getObjectByName('pixel').traverse((o) => { if (!box && /^Container_Rotation(_\d+)?$/.test(o.name)) box = o; });
const c = box.clone(true); c.matrix.identity(); c.matrix.decompose(c.position, c.quaternion, c.scale); c.updateMatrixWorld(true);
const find = (re) => { let f; c.traverse((o) => { if (!f && re.test(o.name)) f = o; }); return f; };
const bb = (o) => new THREE.Box3().setFromObject(o, true);
const M = bb(find(/^Metal_Border(_\d+)?$/)), G = bb(find(/^Screen_Border(_\d+)?$/));
const center = M.getCenter(new THREE.Vector3()), ms = M.getSize(new THREE.Vector3()), gs = G.getSize(new THREE.Vector3()), k = 15 / ms.y;
const INSET = 6, RAD = 34;
console.log(`SW ${((gs.x - 2 * INSET) * k).toFixed(4)}  SH ${((gs.y - 2 * INSET) * k).toFixed(4)}  SR ${(RAD * k).toFixed(4)}  FRONT ${((G.max.z - center.z) * k).toFixed(4)}  корпус ${ms.toArray().map((v) => (v * k).toFixed(3))}`);
const parts = { metal: [], glass: [] };
c.traverse((o) => {
  if (!o.isMesh) return;
  let btn = false; for (let p = o; p; p = p.parent) if (/Buttons/.test(p.name)) btn = true;
  const kind = /^Screen_Border/.test(o.name) ? 'glass' : /^Metal_Border/.test(o.name) || btn ? 'metal' : null; if (!kind) return;
  let g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld); if (g.index) g = g.toNonIndexed();
  const flip = o.matrixWorld.determinant() < 0; parts[kind].push({ g, flip });
});
const out = { asset: { version: '2.0', generator: 'phone_glb.mjs' }, extensionsUsed: ['KHR_mesh_quantization'], extensionsRequired: ['KHR_mesh_quantization'],
  scene: 0, scenes: [{ nodes: [] }], nodes: [], meshes: [], accessors: [], bufferViews: [], buffers: [{}] };
const chunks = []; let len = 0;
const view = (ta, target, stride) => { const b = Buffer.from(ta.buffer, ta.byteOffset, ta.byteLength), pad = (4 - (b.length % 4)) % 4;
  out.bufferViews.push({ buffer: 0, byteOffset: len, byteLength: b.length, target, ...(stride ? { byteStride: stride } : {}) });
  chunks.push(b, Buffer.alloc(pad)); len += b.length + pad; return out.bufferViews.length - 1; };
for (const [kind, L] of Object.entries(parts)) {
  const P = [], N = [];
  for (const { g, flip } of L) { const p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i += 3) for (const j of flip ? [i, i + 2, i + 1] : [i, i + 1, i + 2]) {
      P.push((p.getX(j) - center.x) * k, (p.getY(j) - center.y) * k, (p.getZ(j) - center.z) * k); const v = new THREE.Vector3().fromBufferAttribute(n, j).normalize(); N.push(v.x, v.y, v.z); } }
  const s = P.reduce((a, v) => Math.max(a, Math.abs(v)), 0), map = new Map(), qp = [], qn = [], idx = [];
  const mn = [32767, 32767, 32767], mx = [-32767, -32767, -32767];   // min/max — в сырых int16, так требует glTF
  for (let i = 0; i < P.length; i += 3) {
    const a = [0, 1, 2].map((d) => Math.round(P[i + d] / s * 32767)), b = [0, 1, 2].map((d) => Math.round(N[i + d] * 32767)), key = a.concat(b).join();
    let id = map.get(key); if (id === undefined) { id = map.size; map.set(key, id); qp.push(...a, 0); qn.push(...b, 0); a.forEach((v, d) => { mn[d] = Math.min(mn[d], v); mx[d] = Math.max(mx[d], v); }); }
    idx.push(id);
  }
  const tri = []; for (let i = 0; i < idx.length; i += 3) { const [a, b, d] = idx.slice(i, i + 3); if (a !== b && b !== d && a !== d) tri.push(a, b, d); }
  const big = map.size > 65535, a0 = out.accessors.length;
  out.accessors.push(
    { bufferView: view(new Int16Array(qp), 34962, 8), componentType: 5122, normalized: true, count: map.size, type: 'VEC3', min: mn, max: mx },
    { bufferView: view(new Int16Array(qn), 34962, 8), componentType: 5122, normalized: true, count: map.size, type: 'VEC3' },
    { bufferView: view(big ? new Uint32Array(tri) : new Uint16Array(tri), 34963), componentType: big ? 5125 : 5123, count: tri.length, type: 'SCALAR' });
  out.meshes.push({ name: kind, primitives: [{ attributes: { POSITION: a0, NORMAL: a0 + 1 }, indices: a0 + 2 }] });
  out.nodes.push({ name: kind, mesh: out.meshes.length - 1, scale: [s, s, s] }); out.scenes[0].nodes.push(out.nodes.length - 1);
  console.log(kind, 'сеток', L.length, '· вершин', P.length / 3, '→', map.size, '· треугольников', tri.length / 3);
}
out.buffers[0].byteLength = len;
let j = Buffer.from(JSON.stringify(out)); j = Buffer.concat([j, Buffer.alloc((4 - (j.length % 4)) % 4, 32)]);
const h = Buffer.alloc(20); h.write('glTF', 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(28 + j.length + len, 8); h.writeUInt32LE(j.length, 12); h.write('JSON', 16);
const h2 = Buffer.alloc(8); h2.writeUInt32LE(len, 0); h2.write('BIN\0', 4);
fs.writeFileSync(dst, Buffer.concat([h, j, h2, ...chunks]));
