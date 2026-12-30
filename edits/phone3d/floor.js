// E22 · Тень двух телефонов на полу. Для каждой точки пола луч идёт к свету и пересекает плоскость телефона: внутри скруглённого
// корпуса — тень, у края — полутень, тем шире, чем дальше точка от телефона. Поэтому тень ложится под углом и поворачивается вместе с парой.
import * as THREE from './vendor/three.module.js';
// высота пола под парой; наклон пола к зрителю, рад; свет сверху слева спереди — тень уходит вправо и назад. Два набора: для позы с
// картинки (камера без перспективы, пол виден только с наклоном) и для прежней параллельной
const REF = { floor: -10.1, tilt: 0.375, light: [-0.36, 0.95, 0.66] }, WW = { floor: -9.5, tilt: 0.2, light: [-0.56, 0.95, 0.46] };
const LIGHT = new THREE.Vector3();
const DARK = 0.34, RES = 0.5;                                      // плотность у ног; картинка мягкая — вдвое реже экрана

const vert = 'varying vec3 P; void main(){ vec4 w = modelMatrix * vec4(position, 1.); P = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';
const frag = `
uniform mat4 inv[2]; uniform vec3 at[2]; uniform vec3 L; uniform vec3 ink; uniform float dark; varying vec3 P;
float box(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float shade(mat4 m){
  vec3 o = (m * vec4(P, 1.)).xyz, d = (m * vec4(L, 0.)).xyz; if (abs(d.z) < 1e-3) return 0.;
  float t = -o.z / d.z; if (t < 0.) return 0.;
  float w = .25 + .2 * t, e = box(o.xy + d.xy * t, vec2(3.65, 7.5), 1.15);
  return (1. - smoothstep(-w, w, e)) * exp(-t * .13);
}
float foot(vec3 c){ vec2 q = (P.xz - c.xz + vec2(1.1, 1.6)) / vec2(4.2, 2.2); return .28 * exp(-dot(q, q)); }
void main(){
  float k = 1. - (1. - shade(inv[0])) * (1. - shade(inv[1])) * (1. - foot(at[0])) * (1. - foot(at[1]));
  float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(ink, clamp(k * dark + n / 255., 0., 1.));
}`;

export function makeFloor(renderer, ink, pa, pb) {
  const el = document.createElement('canvas'), ctx = el.getContext('2d'); el.className = 'ar3d-canvas ar3d-floor';
  const inv = [new THREE.Matrix4(), new THREE.Matrix4()], at = [new THREE.Vector3(), new THREE.Vector3()];
  const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false, uniforms: { inv: { value: inv }, at: { value: at }, L: { value: LIGHT }, ink: { value: new THREE.Vector3(...ink) }, dark: { value: DARK } } });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(120, 60), mat);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(); scene.add(plane);
  let fw = 0, fh = 0, full = [0, 0];
  return {
    el, uniforms: mat.uniforms, plane,
    pose(ref) { const k = ref ? REF : WW; LIGHT.set(...k.light).normalize(); plane.rotation.x = -Math.PI / 2 + k.tilt; plane.position.set(0, k.floor, 0); scene.updateMatrixWorld(); },
    // камера та же, что у телефонов, окно — полоса пола под парой
    fit(main, U, cx, cy, FW, FH, size) {
      const w = Math.round(34 * U), h = Math.round(10 * U), left = Math.round(cx - 15 * U), top = Math.round(cy + 4 * U);
      cam.fov = main.fov; cam.aspect = 1; cam.near = main.near; cam.far = main.far; cam.position.copy(main.position); cam.setViewOffset(FW, FH, FW / 2 - (cx - left), FH / 2 - (cy - top), w, h); cam.updateMatrixWorld();
      full = size; fw = Math.min(size[0], Math.round(w * RES)); fh = Math.min(size[1], Math.round(h * RES));
      const pr = renderer.getPixelRatio(); el.width = Math.floor(fw * pr); el.height = Math.floor(fh * pr);
      Object.assign(el.style, { width: w + 'px', height: h + 'px', left: left + 'px', top: top + 'px' });
    },
    draw() {
      [pa, pb].forEach((p, i) => { inv[i].copy(p.matrixWorld).invert(); at[i].setFromMatrixPosition(p.matrixWorld); });
      renderer.setViewport(0, 0, fw, fh); renderer.render(scene, cam); renderer.setViewport(0, 0, full[0], full[1]);
      const cv = renderer.domElement; ctx.clearRect(0, 0, el.width, el.height); ctx.drawImage(cv, 0, cv.height - el.height, el.width, el.height, 0, 0, el.width, el.height);
    },
    dispose() { plane.geometry.dispose(); mat.dispose(); },
  };
}
