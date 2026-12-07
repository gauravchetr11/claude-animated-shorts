// Modelling + painting kit for the "drawn world" look. No plain boxes, balls or cylinders: everything is built from
// drawn profiles (rounded, bevelled, puffed, lathed, bent) and covered in hand-painted canvas textures with ink detail.
//   geometry: slab(w,h,d,r,b) rounded bevelled block · puff(geo, amt, axis) pillowy bulge · lathe(profile) turned part
//             tube(points, r) bent rod · extrudeProfile(points, depth, bevel) · rrShape(w,h,r)
//   painting: paint(key, w, h, fn, rep) cached CanvasTexture · speckle · weave · inkStroke (tapered brush line) · grain
//   materials: M(o) standard material · fabricMat(col, pattern) · metal(col) · glossy(col)
import * as THREE from 'three';

export const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const INK = '#2A1E2C';
const TEX = {};

// ---------------- painting ----------------
export function paint(key, w, h, draw, rep = [1, 1], o = {}) {
  let t = TEX[key];
  if (!t) {
    const ss = o.ss ?? Math.max(1, Math.min(2, 2048 / Math.max(w, h)));   // supersample painted textures (sharper detail)
    const c = document.createElement('canvas'); c.width = Math.round(w * ss); c.height = Math.round(h * ss); const g = c.getContext('2d'); g.scale(ss, ss); g.lineCap = 'round'; g.lineJoin = 'round';
    draw(g, w, h);
    t = new THREE.CanvasTexture(c); t.colorSpace = o.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16; TEX[key] = t;
  }
  if (rep[0] === 1 && rep[1] === 1) return t;
  const u = t.clone(); u.repeat.set(rep[0], rep[1]); u.needsUpdate = true; return u;
}
export function hexShade(hex, k) { const c = new THREE.Color(hex); c.multiplyScalar(k); return '#' + c.getHexString(); }
export function hexMix(a, b, k) { const c = new THREE.Color(a).lerp(new THREE.Color(b), k); return '#' + c.getHexString(); }
/** scattered dots of lighter/darker tone: paper / fabric / dust texture */
export function speckle(g, w, h, col, n = 4000, amt = 0.22, size = 1.6, seed = 1) {
  for (let i = 0; i < n; i++) { const k = 1 + (rnd(i * 1.7 + seed) - 0.5) * 2 * amt; g.fillStyle = hexShade(col, k); g.globalAlpha = 0.55; g.beginPath(); g.arc(rnd(i * 2.3 + seed * 7) * w, rnd(i * 3.1 + seed * 3) * h, size * (0.5 + rnd(i * 5.7 + seed)), 0, 7); g.fill(); }
  g.globalAlpha = 1;
}
/** woven fabric: fine cross-hatch of thread lines */
export function weave(g, w, h, col, step = 6, amt = 0.12) {
  g.lineWidth = 1.2;
  for (let y = 0; y < h; y += step) { g.strokeStyle = hexShade(col, 1 - amt * (1 + rnd(y) * 0.5)); g.globalAlpha = 0.5; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  for (let x = 0; x < w; x += step) { g.strokeStyle = hexShade(col, 1 + amt * (0.6 + rnd(x) * 0.5)); g.globalAlpha = 0.35; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  g.globalAlpha = 1;
}
/** a tapered brush stroke along points [[x,y]...]: thick in the middle, thin at the ends */
export function inkStroke(g, pts, wid = 6, col = INK, alpha = 1) {
  if (pts.length < 2) return;
  const L = [], R = []; const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    const t = i / (n - 1), ww = wid * (0.25 + 0.75 * Math.sin(Math.PI * Math.min(1, Math.max(0, t * 0.9 + 0.05)))) * 0.5;
    L.push([pts[i][0] - dy * ww, pts[i][1] + dx * ww]); R.push([pts[i][0] + dy * ww, pts[i][1] - dx * ww]);
  }
  g.save(); g.globalAlpha = alpha; g.fillStyle = col; g.beginPath(); g.moveTo(...L[0]); L.forEach((p) => g.lineTo(...p)); R.reverse().forEach((p) => g.lineTo(...p)); g.closePath(); g.fill(); g.restore();
}
/** wobbly hand-drawn line from a to b */
export function inkLine(g, x0, y0, x1, y1, wid = 4, col = INK, alpha = 1, seed = 0) {
  const n = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / 30)); const pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n, j = (rnd(seed + i * 3.3) - 0.5) * wid * 0.35; pts.push([x0 + (x1 - x0) * t + j, y0 + (y1 - y0) * t + j]); }
  inkStroke(g, pts, wid, col, alpha);
}
/** soft painted gradient: light at top, darker at the bottom (fakes bounce light / ambient occlusion on a panel) */
export function panelShade(g, x, y, w, h, col, top = 1.08, bot = 0.82) {
  const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, hexShade(col, top)); gr.addColorStop(0.55, col); gr.addColorStop(1, hexShade(col, bot)); g.fillStyle = gr; g.fillRect(x, y, w, h);
}

// ---------------- geometry ----------------
export function rrShape(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4);
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
}
const GEO = {};
const cached = (key, fn) => GEO[key] || (GEO[key] = fn());
/** rounded, bevelled block centred on the origin: w (x) · h (y) · d (z); r = corner radius in x/y, b = edge bevel */
export function slab(w, h, d, r = 0.05, b = 0.015, seg = 3) {
  return cached(`slab${w},${h},${d},${r},${b},${seg}`, () => {
    b = Math.min(b, d / 2 - 1e-3, w / 2 - 1e-3, h / 2 - 1e-3);
    const g = new THREE.ExtrudeGeometry(rrShape(w - 2 * b, h - 2 * b, Math.max(0.001, r - b)), { depth: Math.max(0.001, d - 2 * b), bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: seg, curveSegments: 8 });
    g.translate(0, 0, -(d - 2 * b) / 2); g.computeVertexNormals(); return g;
  });
}
/** bulge a geometry like a stuffed cushion: vertices move along `axis` by amt at the centre, 0 at the edges */
export function puff(geo, amt = 0.03, axis = 'z') {
  const g = geo.clone(); g.computeBoundingBox(); const bb = g.boundingBox, p = g.attributes.position, c = new THREE.Vector3(); bb.getCenter(c);
  const hx = (bb.max.x - bb.min.x) / 2, hy = (bb.max.y - bb.min.y) / 2, hz = (bb.max.z - bb.min.z) / 2;
  for (let i = 0; i < p.count; i++) {
    const x = (p.getX(i) - c.x) / hx, y = (p.getY(i) - c.y) / hy, z = (p.getZ(i) - c.z) / hz;
    if (axis === 'z') { const f = (1 - x * x) * (1 - y * y); p.setZ(i, p.getZ(i) + Math.sign(z) * amt * f * Math.abs(z)); }
    else if (axis === 'y') { const f = (1 - x * x) * (1 - z * z); p.setY(i, p.getY(i) + Math.sign(y) * amt * f * Math.abs(y)); }
    else { const f = (1 - y * y) * (1 - z * z); p.setX(i, p.getX(i) + Math.sign(x) * amt * f * Math.abs(x)); }
  }
  g.computeVertexNormals(); return g;
}
/** a turned part from a side profile [[radius, y], ...] */
export function lathe(profile, seg = 32) { return cached('lathe' + JSON.stringify(profile) + seg, () => { const g = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), seg); g.computeVertexNormals(); return g; }); }
/** a bent rod through 3D points */
export function tube(points, r = 0.02, seg = 48, closed = false) { return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), closed, 'catmullrom', 0.2), seg, r, 10, closed); }
/** a flat profile [[x,y]...] (smoothed) extruded along z by depth, centred */
export function extrudeProfile(points, depth, bevel = 0.01, smooth = true) {
  const s = new THREE.Shape(); if (smooth) { s.setFromPoints(new THREE.SplineCurve(points.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(points.length * 8)); } else { s.moveTo(...points[0]); points.slice(1).forEach((p) => s.lineTo(...p)); }
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, depth - 2 * bevel), bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 12 });
  g.translate(0, 0, -(depth - 2 * bevel) / 2); g.computeVertexNormals(); return g;
}
/** cloth hanging in folds: a plane w x h with sine folds along x */
export function folds(w, h, n = 8, amp = 0.04, segX = 80, segY = 4) {
  const g = new THREE.PlaneGeometry(w, h, segX, segY), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, Math.sin((x / w) * Math.PI * 2 * n) * amp * (0.7 + 0.3 * (0.5 - y / h)) + Math.sin(x * 37.1) * amp * 0.15); }
  g.computeVertexNormals(); return g;
}

// ---------------- materials ----------------
export const M = (o = {}) => new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0, ...o });
export const metal = (col = '#C9CED6', rough = 0.25) => M({ color: col, metalness: 0.9, roughness: rough });
export const glossy = (col, rough = 0.3) => new THREE.MeshPhysicalMaterial({ color: col, roughness: rough, clearcoat: 0.6, clearcoatRoughness: 0.2 });
export function mesh(geo, mat, x = 0, y = 0, z = 0, parent, rot) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (rot) m.rotation.set(...rot); m.castShadow = m.receiveShadow = true; if (parent) parent.add(m); return m;
}
