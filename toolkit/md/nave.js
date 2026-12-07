// THE NAVE: a soaring gothic cathedral interior. Stone floor flags, clustered pillars carrying pointed arches, a stained-glass
// clerestory, a deep-blue star-painted rib vault, a glowing rose window over the altar at the far end (-z), the great west
// doorway full of daylight behind the camera side (+z), candle stands and hanging candle crowns, light shafts, and a
// standing congregation either side of the central aisle (medieval naves mostly had no pews).
// Dex stands in the aisle at the origin. nave(E) → { scene, update(t, cam), people, look, POS }
import * as THREE from 'three';
import { paint, speckle, hexShade, panelShade, slab, lathe, tube, M, metal, glossy, mesh, rnd, glow, V3, group } from '../ant/common.js';
import { Toon } from '../core/toon.js';
import { SHADOW } from '../core/engine.js';
import { CROWD } from './cast.js';
import { Q2, weather, reflectFloor, atmosphere } from '../core/look2.js';

export const NAVE = { half: 5.6, wall: 10.5, z0: 12, z1: -46, bay: 5, pillarH: 9, archTop: 13.2, clereTop: 21, apex: 27 };
const N = NAVE;

const stoneTex = (key, col, rep, rows = 6, cols = 4) => paint(key, 512, 512, (g, w, h) => {
  g.fillStyle = hexShade(col, 0.7); g.fillRect(0, 0, w, h); const bh = h / rows;
  for (let r = 0; r < rows; r++) { const bw = w / cols; for (let c = -1; c <= cols; c++) { const x = c * bw + (r % 2) * bw / 2, k = 0.86 + rnd(r * 17 + c * 5 + key.length) * 0.24;
    const gr = g.createLinearGradient(0, r * bh, 0, (r + 1) * bh); gr.addColorStop(0, hexShade(col, k * 1.08)); gr.addColorStop(1, hexShade(col, k * 0.9)); g.fillStyle = gr; g.fillRect(x + 3, r * bh + 3, bw - 6, bh - 6);
    g.fillStyle = 'rgba(255,255,255,0.07)'; g.fillRect(x + 4, r * bh + 4, bw - 8, 5); } }
  speckle(g, w, h, col, 3000, 0.16, 1.4, 7);
}, rep);
const floorTex = () => paint('mdFloor', 1024, 1024, (g, w, h) => {
  const s = 128; g.fillStyle = '#4A3A34'; g.fillRect(0, 0, w, h);
  for (let r = 0; r < h / s; r++) for (let c = 0; c < w / s; c++) { const dark = (r + c) % 2, base = dark ? '#6E4A3C' : '#C9B59A', k = 0.9 + rnd(r * 9 + c * 3) * 0.18;
    const gr = g.createLinearGradient(c * s, r * s, c * s + s, r * s + s); gr.addColorStop(0, hexShade(base, k * 1.06)); gr.addColorStop(1, hexShade(base, k * 0.9)); g.fillStyle = gr; g.fillRect(c * s + 3, r * s + 3, s - 6, s - 6);
    g.strokeStyle = 'rgba(255,255,255,0.06)'; g.lineWidth = 2; for (let k2 = 0; k2 < 3; k2++) { g.beginPath(); const y = r * s + rnd(r + c * 7 + k2) * s; g.moveTo(c * s, y); g.bezierCurveTo(c * s + 40, y + 6, c * s + 80, y - 6, c * s + s, y + 3); g.stroke(); } }
  speckle(g, w, h, '#8A7060', 6000, 0.14, 1.5, 4);
}, [6, 18]);
const GLASS = ['#1E5BFF', '#E8243C', '#FFC21A', '#18B36B', '#8A3CFF', '#00B5D8', '#FF6A1A'];
/** stained-glass panel texture: lead came grid with jewel colours, a figure-ish medallion, border */
const glassTex = (key, seed, round = false) => paint(key, 256, 512, (g, w, h) => {
  g.fillStyle = '#120A1A'; g.fillRect(0, 0, w, h);
  const cell = 26; for (let y = 0; y < h; y += cell) for (let x = 0; x < w; x += cell) { const c = GLASS[Math.floor(rnd(seed * 13 + x * 0.7 + y * 1.3) * GLASS.length)]; const gr = g.createRadialGradient(x + cell / 2, y + cell / 2, 2, x + cell / 2, y + cell / 2, cell); gr.addColorStop(0, hexShade(c, 1.35)); gr.addColorStop(1, c); g.fillStyle = gr; g.fillRect(x + 2, y + 2, cell - 4, cell - 4); }
  for (let k = 0; k < 3; k++) { const cy = h * (0.2 + k * 0.3); g.fillStyle = GLASS[(seed + k) % GLASS.length]; g.strokeStyle = '#120A1A'; g.lineWidth = 8; g.beginPath(); g.arc(w / 2, cy, w * 0.34, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#FFE6A8'; g.beginPath(); g.arc(w / 2, cy - 18, 16, 0, 7); g.fill(); g.fillStyle = GLASS[(seed + k + 3) % GLASS.length]; g.beginPath(); g.moveTo(w / 2 - 30, cy + 50); g.lineTo(w / 2, cy - 4); g.lineTo(w / 2 + 30, cy + 50); g.closePath(); g.fill(); g.strokeStyle = '#120A1A'; g.lineWidth = 4; g.stroke(); }
  g.strokeStyle = '#FFC21A'; g.lineWidth = 10; g.strokeRect(6, 6, w - 12, h - 12);
});
const roseTex = () => paint('mdRose', 1024, 1024, (g, w, h) => {
  const cx = w / 2, cy = h / 2, R = w * 0.48; g.fillStyle = '#120A1A'; g.fillRect(0, 0, w, h);
  for (let ring = 0; ring < 4; ring++) { const r0 = R * [0.16, 0.4, 0.68, 0.86][ring], r1 = R * [0.4, 0.68, 0.86, 1.0][ring], n = [8, 16, 16, 32][ring];
    for (let k = 0; k < n; k++) { const a0 = k / n * Math.PI * 2, a1 = (k + 1) / n * Math.PI * 2, col = GLASS[(k + ring * 3) % GLASS.length];
      const gr = g.createRadialGradient(cx, cy, r0, cx, cy, r1); gr.addColorStop(0, hexShade(col, 1.3)); gr.addColorStop(1, col); g.fillStyle = gr;
      g.beginPath(); g.arc(cx, cy, r1, a0, a1); g.arc(cx, cy, r0, a1, a0, true); g.closePath(); g.fill(); g.strokeStyle = '#120A1A'; g.lineWidth = ring === 3 ? 5 : 9; g.stroke(); }
    if (ring === 1 || ring === 2) for (let k = 0; k < n; k++) { const a = (k + 0.5) / n * Math.PI * 2, rr = (r0 + r1) / 2; g.fillStyle = GLASS[(k + ring) % GLASS.length]; g.beginPath(); g.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, (r1 - r0) * 0.32, 0, 7); g.fill(); g.strokeStyle = '#FFE6A8'; g.lineWidth = 4; g.stroke(); } }
  g.fillStyle = '#FFE08A'; g.beginPath(); g.arc(cx, cy, R * 0.16, 0, 7); g.fill(); g.strokeStyle = '#120A1A'; g.lineWidth = 10; g.stroke();
  g.strokeStyle = '#FFC21A'; g.lineWidth = 14; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
});
const vaultTex = () => paint('mdVault', 512, 512, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1C2E7A'); gr.addColorStop(1, '#22389A'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  speckle(g, w, h, '#2A40A8', 1500, 0.18, 1.6, 3);
  for (let k = 0; k < 26; k++) { const x = rnd(k * 3.3) * w, y = rnd(k * 7.1) * h, r = 7 + rnd(k) * 5; g.fillStyle = '#F2C230'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * 0.42 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); }
}, [3, 6]);
const rayTex = () => paint('mdRay', 64, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,236,190,0.0)'); gr.addColorStop(0.12, 'rgba(255,236,190,0.55)'); gr.addColorStop(1, 'rgba(255,236,190,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const sg = g.createLinearGradient(0, 0, w, 0); sg.addColorStop(0, 'rgba(0,0,0,1)'); sg.addColorStop(0.5, 'rgba(0,0,0,0)'); sg.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = sg; g.fillRect(0, 0, w, h); });

/** pointed (equilateral-ish) arch outline from u0 to u1 springing at height y0, as points [u, y] */
function pointed(u0, u1, y0, k = 1.0, n = 16) {
  const span = u1 - u0, r = span * k, pts = [];
  // left arc centred at u1-r... use the classic construction: centres at u0 + r and u1 - r
  const cL = u0 + r, cR = u1 - r, apexU = (u0 + u1) / 2, apexY = y0 + Math.sqrt(r * r - (apexU - cL) ** 2);
  for (let i = 0; i <= n; i++) { const u = u0 + (apexU - u0) * i / n; pts.push([u, y0 + Math.sqrt(Math.max(0, r * r - (u - cL) ** 2))]); }
  for (let i = 1; i <= n; i++) { const u = apexU + (u1 - apexU) * i / n; pts.push([u, y0 + Math.sqrt(Math.max(0, r * r - (u - cR) ** 2))]); }
  return { pts, apexY };
}
/** a wall slab in a plane, with pointed-arch openings. axis 'z' → wall runs along z at fixed x; 'x' → runs along x at fixed z */
function archWall(parent, { axis = 'z', at = 0, from, to, y0 = 0, y1, holes = [], depth = 1, matl }) {
  const notch = holes.filter((h) => h[3] <= y0 + 0.001).sort((a, b) => a[0] - b[0]), inner = holes.filter((h) => h[3] > y0 + 0.001);
  const s = new THREE.Shape(); s.moveTo(from, y0);
  notch.forEach(([u0, u1, spring]) => { const { pts } = pointed(u0, u1, spring); s.lineTo(u0, y0); s.lineTo(u0, spring); pts.forEach(([u, y]) => s.lineTo(u, y)); s.lineTo(u1, y0); });
  s.lineTo(to, y0); s.lineTo(to, y1); s.lineTo(from, y1); s.closePath();
  inner.forEach(([u0, u1, spring, bottom]) => { const { pts } = pointed(u0, u1, spring); const hp = new THREE.Path(); hp.moveTo(u0, bottom); pts.forEach(([u, y]) => hp.lineTo(u, y)); hp.lineTo(u1, bottom); hp.closePath(); s.holes.push(hp); });
  const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 12 });
  geo.translate(0, 0, -depth / 2);
  const m = new THREE.Mesh(geo, matl); m.castShadow = true; m.receiveShadow = true;
  if (axis === 'z') { m.rotation.y = Math.PI / 2; m.position.x = at; } else { m.position.z = at; }
  parent.add(m); return m;
}
/** stained-glass pane filling a pointed opening */
function glassPane(parent, { axis, at, u0, u1, spring, bottom, tex, inten = 2.2, face = 1 }) {
  const { pts } = pointed(u0, u1, spring); const s = new THREE.Shape(); s.moveTo(u0, bottom); pts.forEach(([u, y]) => s.lineTo(u, y)); s.lineTo(u1, bottom); s.closePath();
  const geo = new THREE.ShapeGeometry(s, 12); const uv = geo.attributes.uv, p = geo.attributes.position, top = pointed(u0, u1, spring).apexY;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - u0) / (u1 - u0), (p.getY(i) - bottom) / (top - bottom));
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, color: new THREE.Color(inten, inten, inten), side: THREE.DoubleSide }));
  m.userData.noInk = true; m.userData.keep = true;
  if (axis === 'z') { m.rotation.y = Math.PI / 2; m.position.x = at; } else m.position.z = at;
  parent.add(m); return m;
}
function pillar(parent, x, z, h, stoneM, capM) {
  const g = group(parent, x, 0, z);
  mesh(lathe([[0, 0], [1.0, 0], [1.0, 0.25], [0.86, 0.32], [0.86, 0.7], [0.72, 0.78], [0, 0.78]], 24), capM, 0, 0, 0, g);
  mesh(new THREE.CylinderGeometry(0.52, 0.52, h - 1.6, 20), stoneM, 0, 0.78 + (h - 1.6) / 2, 0, g);
  [[0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]].forEach(([dx, dz]) => mesh(new THREE.CylinderGeometry(0.2, 0.2, h - 1.6, 12), stoneM, dx, 0.78 + (h - 1.6) / 2, dz, g));
  mesh(lathe([[0, 0], [0.62, 0], [0.7, 0.1], [0.95, 0.5], [1.05, 0.62], [1.05, 0.82], [0, 0.82]], 24), capM, 0, h - 0.82, 0, g);
  // tall shaft running up to the vault springing
  mesh(new THREE.CylinderGeometry(0.18, 0.18, N.clereTop - h, 12), stoneM, 0, h + (N.clereTop - h) / 2, x > 0 ? -0.62 : 0.62, g).position.x = x > 0 ? -0.55 : 0.55;
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
/** iron candle stand with a cluster of candles + flames; returns flame meshes */
function candleStand(parent, x, z, n = 5, flames) {
  const g = group(parent, x, 0, z), iron = M({ color: '#2A2228', roughness: 0.5, metalness: 0.6 });
  mesh(lathe([[0, 0], [0.32, 0], [0.32, 0.05], [0.06, 0.16], [0.05, 1.2], [0.4, 1.24], [0.42, 1.3], [0, 1.3]], 18), iron, 0, 0, 0, g);
  for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, r = k === 0 ? 0 : 0.28, cx = Math.cos(a) * r, cz = Math.sin(a) * r, hh = 0.22 + rnd(k + x) * 0.25;
    mesh(new THREE.CylinderGeometry(0.035, 0.035, hh, 10), M({ color: '#FBF1D6', roughness: 0.6 }), cx, 1.3 + hh / 2, cz, g);
    const f = mesh(new THREE.SphereGeometry(0.035, 8, 8), glow('#FFB13B', 6), cx, 1.3 + hh + 0.05, cz, g); f.scale.y = 1.9; f.userData.noInk = true; flames.push(f); }
  return g;
}
/** hanging candle crown (corona): iron ring with candles on chains */
function corona(parent, x, y, z, flames) {
  const g = group(parent, x, y, z), iron = M({ color: '#2A2228', roughness: 0.5, metalness: 0.6 });
  const ring = mesh(new THREE.TorusGeometry(1.0, 0.05, 8, 40), iron, 0, 0, 0, g); ring.rotation.x = Math.PI / 2;
  for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2; mesh(tube([[Math.cos(a), 0, Math.sin(a)], [0, 5, 0]], 0.012, 6), iron, 0, 0, 0, g); }
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 8), M({ color: '#FBF1D6' }), Math.cos(a), 0.12, Math.sin(a), g);
    const f = mesh(new THREE.SphereGeometry(0.03, 8, 8), glow('#FFB13B', 6), Math.cos(a), 0.27, Math.sin(a), g); f.scale.y = 1.9; f.userData.noInk = true; flames.push(f); }
  return g;
}
/** cloth banner with a painted heraldic design hanging from a rod */
function banner(parent, x, y, z, ry, col, col2, motif, w = 1.6, h = 3.6) {
  const tex = paint('mdBan' + col + motif, 256, 512, (g, W, H) => { panelShade(g, 0, 0, W, H, col, 1.08, 0.82); speckle(g, W, H, col, 900, 0.12, 1.2, 3);
    g.fillStyle = col2; g.fillRect(0, 0, W, 26); g.fillRect(0, H - 60, W, 14);
    g.fillStyle = col2; g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 4; const cx = W / 2, cy = H * 0.42;
    if (motif === 'cross') { g.fillRect(cx - 18, cy - 110, 36, 220); g.fillRect(cx - 80, cy - 40, 160, 36); }
    else if (motif === 'lamb') { g.beginPath(); g.arc(cx, cy, 70, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(cx, cy, 46, 0, 7); g.fill(); g.fillStyle = col2; g.beginPath(); g.arc(cx, cy, 20, 0, 7); g.fill(); }
    else { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? 34 : 80; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.closePath(); g.fill(); }
    g.clearRect(0, H - 40, W, 40); g.fillStyle = col; g.beginPath(); g.moveTo(0, H - 46); g.lineTo(W / 2, H); g.lineTo(W, H - 46); g.closePath(); g.fill(); });
  const g = group(parent, x, y, z, ry);
  const cl = mesh(new THREE.PlaneGeometry(w, h, 8, 4), M({ map: tex, side: THREE.DoubleSide, roughness: 0.9, transparent: true, alphaTest: 0.5 }), 0, -h / 2, 0, g);
  const p = cl.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 4 + p.getY(i)) * 0.04); cl.geometry.computeVertexNormals(); cl.castShadow = true; cl.userData.keep = true;
  const rod = mesh(new THREE.CylinderGeometry(0.03, 0.03, w + 0.3, 8), metal('#C9A040', 0.3), 0, 0, 0.02, g); rod.rotation.z = Math.PI / 2;
  return g;
}

export function nave(E, { crowd = true } = {}) {
  const scene = new THREE.Scene(); scene.environment = E.envMap; scene.environmentIntensity = 0.35; scene.background = new THREE.Color('#1A1228');
  const flames = [];
  const stoneC = '#B8A48C';
  const stoneM = M({ color: '#FFFFFF', map: stoneTex('mdStone', stoneC, [3, 3]), roughness: 0.92 });
  const stoneM2 = M({ color: '#FFFFFF', map: stoneTex('mdStone2', '#A8927A', [6, 4]), roughness: 0.92 });
  const capM = M({ color: '#D2C2A6', roughness: 0.85 });
  // floor
  { const f = mesh(new THREE.PlaneGeometry(2 * N.wall + 2, N.z0 - N.z1 + 4), M({ map: floorTex(), roughness: 0.55, metalness: 0.05 }), 0, 0, (N.z0 + N.z1) / 2, scene); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; f.userData.keep = true;
    // central carpet runner (deep red with a gold border)
    const ct = paint('mdCarpet', 256, 1024, (g, w, h) => { g.fillStyle = '#9E1030'; g.fillRect(0, 0, w, h); speckle(g, w, h, '#9E1030', 2500, 0.15, 1.3, 2); g.strokeStyle = '#F2C230'; g.lineWidth = 12; g.strokeRect(14, -20, w - 28, h + 40); g.strokeStyle = '#F2C230'; g.lineWidth = 3; for (let y = 40; y < h; y += 80) { g.beginPath(); g.moveTo(w / 2, y - 22); g.lineTo(w / 2 + 22, y); g.lineTo(w / 2, y + 22); g.lineTo(w / 2 - 22, y); g.closePath(); g.stroke(); } }, [1, 6]);
    const cp = mesh(new THREE.PlaneGeometry(2.2, N.z0 - N.z1 - 10), M({ map: ct, roughness: 0.95 }), 0, 0.012, (N.z0 + N.z1) / 2 - 3, scene); cp.rotation.x = -Math.PI / 2; cp.receiveShadow = true; cp.userData.keep = true;
    if (Q2.on) { weather(f.material, { macro: 0.3, grime: 0 }); weather(cp.material, { macro: 0.18, grime: 0 });            // worn flags, sun-faded runner
      reflectFloor(scene, 2 * N.wall + 2, N.z0 - N.z1 + 4, { z: (N.z0 + N.z1) / 2, strength: 0.34, blur: 0.007, tint: '#FFE9D2' }); } }
  // arcades: pillars + arched walls with clerestory above, both sides
  const zs = []; for (let z = N.z0 - 4; z >= N.z1 + 4; z -= N.bay) zs.push(z);
  [-1, 1].forEach((s) => {
    zs.forEach((z) => pillar(scene, s * N.half, z, N.pillarH, stoneM, capM));
    const holes = []; for (let i = 0; i < zs.length - 1; i++) holes.push([-zs[i] + 0.62, -zs[i + 1] - 0.62, N.pillarH - 0.4, -1]);
    // arcade wall (z mapped to u = -z so the shape reads left→right)
    archWall(scene, { axis: 'z', at: s * N.half, from: -zs[0] - 2, to: -zs[zs.length - 1] + 2, y0: N.pillarH - 1.2, y1: N.archTop + 0.8, holes: holes.map(([a, b, sp]) => [a, b, sp, N.pillarH - 1.2]), depth: 1.0, matl: stoneM });
    // clerestory with paired lancets per bay
    const ch = []; for (let i = 0; i < zs.length - 1; i++) { const u0 = -zs[i], u1 = -zs[i + 1], m = (u0 + u1) / 2; ch.push([m - 1.7, m - 0.25, N.archTop + 4.6, N.archTop + 1.8], [m + 0.25, m + 1.7, N.archTop + 4.6, N.archTop + 1.8]); }
    archWall(scene, { axis: 'z', at: s * N.half, from: -zs[0] - 2, to: -zs[zs.length - 1] + 2, y0: N.archTop + 0.8, y1: N.clereTop, holes: ch, depth: 0.8, matl: stoneM2 });
    ch.forEach(([u0, u1, sp, bt], i) => glassPane(scene, { axis: 'z', at: s * (N.half + 0.45), u0, u1, spring: sp, bottom: bt, tex: glassTex('mdG' + (i % 5), i + (s > 0 ? 7 : 0)), inten: 2.4, face: s }));
    // outer aisle wall with tall lancets
    const ow = []; for (let i = 0; i < zs.length - 1; i++) { const m = (-zs[i] - zs[i + 1]) / 2; ow.push([m - 0.9, m + 0.9, 6.0, 2.2]); }
    archWall(scene, { axis: 'z', at: s * N.wall, from: -N.z0, to: -N.z1, y0: 0, y1: N.archTop + 1, holes: ow, depth: 0.8, matl: stoneM2 });
    ow.forEach(([u0, u1, sp, bt], i) => glassPane(scene, { axis: 'z', at: s * (N.wall + 0.3), u0, u1, spring: sp, bottom: bt, tex: glassTex('mdGo' + (i % 4), i * 3 + 2), inten: 2.0, face: s }));
    // aisle ceiling (dark timber)
    const ac = mesh(new THREE.PlaneGeometry(N.wall - N.half, N.z0 - N.z1), M({ color: '#3A2A30', roughness: 0.9 }), s * (N.half + N.wall) / 2, N.archTop + 0.9, (N.z0 + N.z1) / 2, scene); ac.rotation.x = Math.PI / 2;
  });
  // vault: pointed barrel from clereTop to apex, painted blue with gold stars, with transverse + diagonal ribs and gold bosses
  { const { pts } = pointed(-N.half - 0.4, N.half + 0.4, N.clereTop, 1.0, 20), L = N.z0 - N.z1, nz = 60, pos = [], uv = [], idx = [];
    for (let j = 0; j <= nz; j++) { const z = N.z0 - j * L / nz; pts.forEach(([u, y], i) => { pos.push(u, y, z); uv.push(i / (pts.length - 1), j / nz); }); }
    const np = pts.length; for (let j = 0; j < nz; j++) for (let i = 0; i < np - 1; i++) { const a = j * np + i, b = a + np; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); gg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); gg.setIndex(idx); gg.computeVertexNormals();
    const v = new THREE.Mesh(gg, M({ map: vaultTex(), side: THREE.DoubleSide, roughness: 0.9 })); v.userData.keep = true; v.receiveShadow = true; scene.add(v);
    const ribM = M({ color: '#E2D2B4', roughness: 0.8 }), boss = metal('#E8B83A', 0.35);
    zs.forEach((z) => { mesh(tube(pts.map(([u, y]) => [u, y - 0.05, z]), 0.16, 40), ribM, 0, 0, 0, scene); });
    for (let i = 0; i < zs.length - 1; i++) { const za = zs[i], zb = zs[i + 1], ap = pts[Math.floor(pts.length / 2)][1];
      [[-1, 1], [1, -1]].forEach(([a, b]) => { const P = []; for (let k = 0; k <= 16; k++) { const t = k / 16, u = (a + (b - a) * t) * (N.half + 0.3), z = za + (zb - za) * t, y = N.clereTop + (ap - N.clereTop) * Math.sin(Math.PI * t) ** 0.7; P.push([u, y - 0.08, z]); } mesh(tube(P, 0.11, 32), ribM, 0, 0, 0, scene); });
      mesh(new THREE.SphereGeometry(0.32, 16, 12), boss, 0, ap - 0.25, (za + zb) / 2, scene); }
    mesh(tube(Array.from({ length: 30 }, (_, k) => [0, pts[Math.floor(pts.length / 2)][1] - 0.1, N.z0 - k * L / 29]), 0.12, 60), ribM, 0, 0, 0, scene); }
  // east end: wall with rose window + three lancets, altar on steps
  { const z = N.z1; archWall(scene, { axis: 'x', at: z, from: -N.wall, to: N.wall, y0: 0, y1: N.apex + 2, holes: [[-4.2, -1.6, 10, 3.2], [-1.1, 1.1, 11.5, 3.2], [1.6, 4.2, 10, 3.2]], depth: 1.2, matl: stoneM });
    [[-4.2, -1.6, 10, 3.2, 1], [-1.1, 1.1, 11.5, 3.2, 2], [1.6, 4.2, 10, 3.2, 3]].forEach(([u0, u1, sp, bt, k]) => glassPane(scene, { axis: 'x', at: z - 0.4, u0, u1, spring: sp, bottom: bt, tex: glassTex('mdGe' + k, k * 5 + 1), inten: 2.6 }));
    const rose = mesh(new THREE.CircleGeometry(4.2, 64), new THREE.MeshBasicMaterial({ map: roseTex(), toneMapped: false, color: new THREE.Color(2.6, 2.6, 2.6) }), 0, 18.6, z + 0.62, scene); rose.userData.noInk = true;
    const rr = mesh(new THREE.TorusGeometry(4.25, 0.32, 12, 64), M({ color: '#D2C2A6', roughness: 0.8 }), 0, 18.6, z + 0.7, scene);
    for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; const sp = mesh(new THREE.BoxGeometry(0.12, 3.0, 0.12), M({ color: '#D2C2A6' }), Math.cos(a) * 2.6, 18.6 + Math.sin(a) * 2.6, z + 0.7, scene); sp.rotation.z = a + Math.PI / 2; }
    // altar platform
    [[8, 0.25, 5, 0.125], [6.4, 0.25, 4, 0.375], [4.8, 0.25, 3, 0.625]].forEach(([w, h, d, y]) => mesh(new THREE.BoxGeometry(w, h, d), M({ color: '#C9B59A', roughness: 0.7 }), 0, y, z + 4.2, scene).receiveShadow = true);
    const alt = group(scene, 0, 0.75, z + 4.2);
    mesh(new THREE.BoxGeometry(3.2, 1.1, 1.2), M({ color: '#E2D6BE', roughness: 0.6 }), 0, 0.55, 0, alt);
    const clothT = paint('mdAltarCloth', 512, 256, (g, w, h) => { panelShade(g, 0, 0, w, h, '#B3122E', 1.1, 0.85); g.fillStyle = '#F2C230'; g.fillRect(0, 0, w, 22); for (let x = 30; x < w; x += 60) { g.beginPath(); g.moveTo(x, 22); g.lineTo(x + 30, 22); g.lineTo(x + 15, 50); g.closePath(); g.fill(); } g.fillStyle = '#F2C230'; g.fillRect(w / 2 - 14, 70, 28, 140); g.fillRect(w / 2 - 50, 110, 100, 24); });
    mesh(new THREE.PlaneGeometry(3.3, 1.0), M({ map: clothT, roughness: 0.9 }), 0, 0.5, 0.62, alt);
    const gold = metal('#E8B83A', 0.25);
    mesh(new THREE.BoxGeometry(0.12, 1.4, 0.12), gold, 0, 1.8, -0.2, alt); mesh(new THREE.BoxGeometry(0.8, 0.12, 0.12), gold, 0, 2.15, -0.2, alt);
    [-1.3, -0.8, 0.8, 1.3].forEach((x, i) => { mesh(lathe([[0, 0], [0.16, 0], [0.05, 0.1], [0.04, 0.55], [0.1, 0.6], [0, 0.6]], 16), gold, x, 1.1, -0.2, alt); const hh = 0.6 + (i % 2) * 0.2; mesh(new THREE.CylinderGeometry(0.045, 0.045, hh, 10), M({ color: '#FBF1D6' }), x, 1.7 + hh / 2, -0.2, alt); const f = mesh(new THREE.SphereGeometry(0.045, 8, 8), glow('#FFB13B', 6), x, 1.7 + hh + 0.06, -0.2, alt); f.scale.y = 1.9; f.userData.noInk = true; flames.push(f); });
    const al = new THREE.PointLight('#FFB45A', 30, 14, 1.6); al.position.set(0, 3.5, z + 5); scene.add(al); }
  // west end: wall with the great doorway full of daylight (behind the camera in most shots)
  { const z = N.z0; archWall(scene, { axis: 'x', at: z, from: -N.wall, to: N.wall, y0: 0, y1: N.apex + 2, holes: [[-2.4, 2.4, 5.2, -0.01], [-3, 3, 16, 10.5]], depth: 1.4, matl: stoneM });
    const day = mesh(new THREE.PlaneGeometry(6, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.2, 1.8), toneMapped: false }), 0, 4.8, z + 1.2, scene); day.rotation.y = Math.PI; day.userData.noInk = true;
    glassPane(scene, { axis: 'x', at: z + 0.5, u0: -3, u1: 3, spring: 16, bottom: 10.5, tex: glassTex('mdGw', 11), inten: 2.4 });
    [-1, 1].forEach((s) => { const d = group(scene, s * 2.4, 0, z - 0.2, s * 1.25); const dt = paint('mdDoor', 256, 512, (g, w, h) => { for (let x = 0; x < w; x += 42) { panelShade(g, x, 0, 40, h, '#6A3A22', 1.1, 0.85); } g.strokeStyle = '#2A2228'; g.lineWidth = 14; [90, 260, 420].forEach((y) => { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }); });
      mesh(new THREE.BoxGeometry(2.3, 5.4, 0.18), M({ map: dt, roughness: 0.8 }), -s * 1.15, 2.7, 0, d); }); }
  // candle stands along the aisle + hanging crowns
  [[-1.6, 6], [1.6, 6], [-1.6, -6], [1.6, -6], [-1.6, -18], [1.6, -18], [-1.6, -30], [1.6, -30]].forEach(([x, z]) => candleStand(scene, x, z, 5, flames));
  [[0, 11, 2], [0, 11, -10], [0, 11, -22], [0, 11, -34]].forEach(([x, y, z]) => corona(scene, x, y, z, flames));
  // banners on the pillars
  const BAN = [['#B3122E', '#F2C230', 'cross'], ['#1E3FA8', '#F4F1EA', 'lamb'], ['#18804B', '#F2C230', 'star'], ['#6A1B9A', '#F2C230', 'cross']];
  zs.slice(0, -1).forEach((z, i) => [-1, 1].forEach((s) => { const b = BAN[(i + (s > 0 ? 2 : 0)) % 4]; banner(scene, s * (N.half - 0.75), 7.6, z, s > 0 ? -Math.PI / 2 : Math.PI / 2, b[0], b[1], b[2]); }));
  // light shafts from the south clerestory
  const rays = []; const rayM = new THREE.MeshBasicMaterial({ map: rayTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, opacity: 0.32 });
  zs.slice(0, -1).forEach((z, i) => { const r = mesh(new THREE.PlaneGeometry(2.6, 20), rayM, 2.2, 9, z - 2.5, scene); r.rotation.z = -0.55; r.rotation.y = 0.25; r.userData.noInk = true; rays.push(r); });
  // light: warm low sun through the south windows, cool violet sky fill, candle warmth
  const sun = new THREE.DirectionalLight('#FFE2B0', 2.2); sun.position.set(26, 30, 8); sun.target.position.set(0, 0, -6); sun.castShadow = true;
  sun.shadow.mapSize.set(SHADOW, SHADOW); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 4; Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 34, bottom: -34, near: 1, far: 120 }); sun.shadow.camera.updateProjectionMatrix();
  scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight('#B9A8FF', '#6A4430', 0.9));
  const fill = new THREE.DirectionalLight('#8FA8FF', 0.5); fill.position.set(-20, 18, 30); scene.add(fill);
  const cl = []; [[0, 3, 6], [0, 3, -6], [0, 3, -18], [0, 3, -30]].forEach(([x, y, z]) => { const p = new THREE.PointLight('#FFB45A', 16, 10, 1.6); p.position.set(x, y, z); scene.add(p); cl.push(p); });
  // congregation: standing either side of the aisle, facing the altar (-z)
  const people = [];
  if (crowd) {
    let k = 0;
    for (let z = 3.5; z > -34; z -= 1.35) for (const s of [-1, 1]) for (let c = 0; c < 3; c++) {
      if (rnd(k * 3.1 + z) < 0.18) { k++; continue; }
      const x = s * (1.55 + c * 1.25 + rnd(k * 7.3) * 0.35), zz = z + (rnd(k * 5.1) - 0.5) * 0.5, L = CROWD[k % CROWD.length];
      const p = new Toon(L, { height: (L.kid ? 1.2 : 1.6) + rnd(k * 2.2) * 0.2, res: 0.55, castShadow: false }); p.pull = 0.15; scene.add(p.group); p.at(x, 0, zz); p.ph = rnd(k) * 3; p.base = L; people.push(p); k++;
    }
  }
  const AIR = atmosphere(scene, { fog: '#E9C9A0', density: 0.012, dust: 900, box: [[-5, 0.3, -32], [5, 7, 7]], dustCol: '#FFD9A0', size: 0.03, opacity: 0.7 });
  return {
    scene, people, flames, NAVE: N, rays, AIR,
    look: { exposure: 1.02, sat: 1.25, vignette: 0.3, warm: 0.03, bloom: 0.55, bloomThreshold: 0.8, ink: 0.42 },
    update(t, cam, { faceCam = false } = {}) {
      AIR.update(t);
      flames.forEach((f, i) => { const k = 1 + Math.sin(t * 17 + i * 1.7) * 0.12 + Math.sin(t * 7.3 + i) * 0.08; f.scale.set(1, 1.9 * k, 1); });
      cl.forEach((p, i) => { p.intensity = 16 * (1 + Math.sin(t * 9 + i * 2) * 0.06); });
      people.forEach((p, i) => { if (p.hold) return; p.set({ mood: p.mood || 'neutral', look: p.lk || [0, 0], blink: ((t + p.ph) % 3.6) < 0.12 ? 1 : 0, armL: [8, 10], armR: [8, 10] }); if (cam) p.face(cam); });
    },
  };
}
