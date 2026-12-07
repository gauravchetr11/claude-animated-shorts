// Global "no plain primitives" pass. Run once per finished scene:
//   - every plain box becomes a rounded, bevelled slab of the same size (soft highlights on the edges, ink catches the bevels)
//   - every plain cylinder becomes a turned part with chamfered rims
//   - every flat-coloured surface gets a hand-painted texture of its own colour (light-to-dark wash, flecks, brush marks)
// Meshes with their own texture, transparent/emissive materials, instanced meshes and the cut-out characters are left alone.
import * as THREE from 'three';
import { slab, lathe, paint, speckle, hexShade, rnd } from './kit.js';
import { Q2, weather } from './look2.js';

const painted = (hex) => paint('wash' + hex, 256, 256, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, hexShade(hex, 1.1)); gr.addColorStop(1, hexShade(hex, 0.86)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  speckle(g, w, h, hex, 700, 0.12, 1.3, hex.length);
  for (let i = 0; i < 14; i++) { g.strokeStyle = hexShade(hex, 0.9 + rnd(i * 3.1) * 0.2); g.globalAlpha = 0.35; g.lineWidth = 6 + rnd(i) * 8; g.beginPath(); const y = rnd(i * 7.7) * h; g.moveTo(-10, y); g.bezierCurveTo(w * 0.3, y + 10, w * 0.6, y - 10, w + 10, y + 4); g.stroke(); }
  g.globalAlpha = 1;
}, [1, 1]);

// shared micro-surface detail: a tileable grain used as bump + roughness variation on every lit surface (reads as real material)
let GRAIN = null;
const grain = () => GRAIN || (GRAIN = paint('microGrain', 512, 512, (g, w, h) => {
  g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { const v = 100 + Math.floor(rnd(i * 1.37) * 56); g.fillStyle = `rgb(${v},${v},${v})`; g.globalAlpha = 0.5; g.beginPath(); g.arc(rnd(i * 2.91) * w, rnd(i * 4.13) * h, 0.6 + rnd(i * 7.7) * 2.2, 0, 7); g.fill(); }
  for (let i = 0; i < 60; i++) { const v = 90 + Math.floor(rnd(i * 9.1) * 80); g.strokeStyle = `rgb(${v},${v},${v})`; g.globalAlpha = 0.25; g.lineWidth = 1 + rnd(i) * 3; g.beginPath(); const y = rnd(i * 5.3) * h; g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 20 * (rnd(i * 2) - 0.5), w * 0.7, y - 20 * (rnd(i * 3) - 0.5), w, y); g.stroke(); }
  g.globalAlpha = 1;
}, [1, 1], { linear: true }));
let RGRAIN = null;
const rgrain = () => RGRAIN || (RGRAIN = paint('roughGrain', 512, 512, (g, w, h) => {
  g.fillStyle = '#E8E8E8'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2500; i++) { const v = 200 + Math.floor(rnd(i * 3.7) * 55); g.fillStyle = `rgb(${v},${v},${v})`; g.globalAlpha = 0.4; g.beginPath(); g.arc(rnd(i * 6.1) * w, rnd(i * 8.3) * h, 2 + rnd(i * 1.9) * 9, 0, 7); g.fill(); }
  g.globalAlpha = 1;
}, [1, 1], { linear: true }));
// relief from the painted texture itself: luminance -> height -> normal map (mortar sinks, tiles get grout, wood grain catches light)
const NCACHE = new Map();
function normalFrom(tex, strength = 2.2) {
  const img = tex.image; if (!img || !img.width || !(img.getContext)) return null;
  let src = NCACHE.get(img);
  if (!src) {
    const w = img.width, h = img.height, d = img.getContext('2d').getImageData(0, 0, w, h).data, H = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) H[i] = (d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11) / 255;
    const B = new Float32Array(w * h);                                  // soften so only real shapes (not 1-px noise) become relief
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let a = 0; for (let k = -1; k <= 1; k++) for (let j = -1; j <= 1; j++) a += H[((y + k + h) % h) * w + ((x + j + w) % w)]; B[y * w + x] = a / 9; }
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), o = g.createImageData(w, h), od = o.data, sc = strength * Math.max(1, w / 512);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const L = B[y * w + (x - 1 + w) % w], R = B[y * w + (x + 1) % w], U = B[((y - 1 + h) % h) * w + x], D = B[((y + 1) % h) * w + x];
      let nx = (L - R) * sc, ny = (D - U) * sc, nz = 1; const n = Math.hypot(nx, ny, nz); nx /= n; ny /= n; nz /= n;
      const i = (y * w + x) * 4; od[i] = (nx * 0.5 + 0.5) * 255; od[i + 1] = (ny * 0.5 + 0.5) * 255; od[i + 2] = (nz * 0.5 + 0.5) * 255; od[i + 3] = 255; }
    g.putImageData(o, 0, 0); src = c; NCACHE.set(img, src);
  }
  const t = new THREE.CanvasTexture(src); t.colorSpace = THREE.NoColorSpace; t.wrapS = tex.wrapS; t.wrapT = tex.wrapT; t.repeat.copy(tex.repeat); t.offset.copy(tex.offset); t.rotation = tex.rotation; t.center.copy(tex.center); t.anisotropy = 16;
  return t;
}
export function beautify(scene) {
  if (scene.environmentIntensity != null && !scene.userData.envBoost) { scene.environmentIntensity *= 1.45; scene.userData.envBoost = true; }   // HDRI is darker than the old studio env
  const matCache = new Map(); let nb = 0, nc = 0, nm = 0;
  scene.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.userData.inkSil || o.userData.keep) return;
    const m = o.material; if (!m || Array.isArray(m)) return;
    const plain = (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial) && !m.map && !m.transparent && !(m.emissiveIntensity > 0.05 && m.emissive && m.emissive.getHex() !== 0);
    const geo = o.geometry, p = geo.parameters || {};
    if (geo.type === 'BoxGeometry' && plain) {
      const { width: w, height: h, depth: d } = p, mn = Math.min(w, h, d);
      if (mn > 0.004) { o.geometry = slab(w, h, d, Math.min(w, h) * 0.14, mn * 0.18, 2); nb++; }
    } else if (geo.type === 'CylinderGeometry' && plain && !p.openEnded) {
      const { radiusTop: rt, radiusBottom: rb, height: h } = p, b = Math.min(h * 0.12, Math.max(rt, rb) * 0.15);
      if (h > 0.01 && Math.max(rt, rb) > 0.01) { o.geometry = lathe([[0, -h / 2], [Math.max(0.001, rb - b), -h / 2], [rb, -h / 2 + b], [rt, h / 2 - b], [Math.max(0.001, rt - b), h / 2], [0, h / 2]], Math.max(24, p.radialSegments || 0)); nc++; }
    }
    if (plain && m.color) {
      const hex = '#' + m.color.getHexString(); let nm2 = matCache.get(m);
      if (!nm2) { nm2 = m.clone(); nm2.map = painted(hex); nm2.color = new THREE.Color('#FFFFFF'); nm2.needsUpdate = true; matCache.set(m, nm2); nm++; }
      o.material = nm2;
    }
  });
  // realism pass: micro bump + roughness variation, stronger image-based reflections on glossy surfaces
  const done = new Set();
  scene.traverse((o) => { if (!o.isMesh || o.userData.inkSil) return; const m = o.material; if (!m || Array.isArray(m) || done.has(m)) return; done.add(m);
    if (!(m.isMeshStandardMaterial || m.isMeshPhysicalMaterial) || m.transparent || m.bumpMap || m.normalMap) return;
    const nm = m.map && !(m.emissiveIntensity > 0.2 && m.emissiveMap) ? normalFrom(m.map) : null;
    if (nm) { m.normalMap = nm; m.normalScale = new THREE.Vector2(Q2.on ? 1.9 : 1.1, Q2.on ? 1.9 : 1.1); } else m.bumpMap = grain(); m.bumpScale = m.metalness > 0.4 ? 0.35 : 0.9; if (!m.roughnessMap) m.roughnessMap = rgrain();
    if (m.roughness < 0.45) m.envMapIntensity = Math.max(m.envMapIntensity ?? 1, 1.4);
    m.needsUpdate = true; });
  if (Q2.on) { const wd = new Set(); scene.traverse((o) => { if (!o.isMesh || o.userData.inkSil || o.userData.noWeather) return; const m = o.material; if (!m || Array.isArray(m) || wd.has(m)) return; wd.add(m); if ((m.isMeshStandardMaterial || m.isMeshPhysicalMaterial) && !m.transparent && !(m.emissiveIntensity > 0.3 && m.emissive && m.emissive.getHex() !== 0)) weather(m); }); }
  return { boxes: nb, cylinders: nc, materials: nm };
}
