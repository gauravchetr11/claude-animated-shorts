// THE GREAT HALL: a lord's stone hall for the 1363 rank line-up, the shoe close-ups and the fine. Ashlar walls with tall
// traceried windows full of afternoon light, a hammer-beam timber roof, heraldic banners and a big tapestry, a roaring
// hearth, wall torches, rush-strewn flagstones, a long feast table, and a raised dais at the back (-z).
// Four stepped plinths stand centre for the ranks; a clerk's counting table stands at x = +5.
//   hall(E) → { scene, update(t, cam), look, POS }
import * as THREE from 'three';
import { paint, speckle, hexShade, panelShade, slab, lathe, tube, M, metal, glossy, mesh, rnd, glow, V3, group } from '../ant/common.js';
import { SHADOW } from '../core/engine.js';
import { Toon } from '../core/toon.js';
import { man, wife } from './cast.js';
import { Q2, weather, reflectFloor, atmosphere } from '../core/look2.js';

const ashlar = (key, col, rep) => paint(key, 512, 512, (g, w, h) => {
  g.fillStyle = hexShade(col, 0.62); g.fillRect(0, 0, w, h); const rows = 8, bh = h / rows;
  for (let r = 0; r < rows; r++) { const n = 3 + (r % 2); const bw = w / n; for (let c = -1; c <= n; c++) { const x = c * bw + (r % 2) * bw * 0.4, k = 0.84 + rnd(r * 11 + c * 7 + key.length) * 0.28;
    const gr = g.createLinearGradient(0, r * bh, 0, (r + 1) * bh); gr.addColorStop(0, hexShade(col, k * 1.08)); gr.addColorStop(1, hexShade(col, k * 0.88)); g.fillStyle = gr; g.beginPath(); g.roundRect(x + 3, r * bh + 3, bw - 6, bh - 6, 4); g.fill(); } }
  speckle(g, w, h, col, 3500, 0.15, 1.4, 9);
}, rep);
const flagTex = () => paint('mdHallFloor', 1024, 1024, (g, w, h) => {
  g.fillStyle = '#5A4A3E'; g.fillRect(0, 0, w, h);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 6; c++) { const x = c * w / 6 + (r % 2) * 40, y = r * h / 8, k = 0.85 + rnd(r * 5 + c * 13) * 0.25; g.fillStyle = hexShade('#9A8A74', k); g.beginPath(); g.roundRect(x + 4, y + 4, w / 6 - 8, h / 8 - 8, 10); g.fill(); }
  speckle(g, w, h, '#7A6A54', 5000, 0.16, 1.4, 2);
  g.strokeStyle = 'rgba(214,180,90,0.5)'; g.lineWidth = 2; for (let k = 0; k < 260; k++) { const x = rnd(k * 3.1) * w, y = rnd(k * 7.7) * h, a = rnd(k) * 6.28; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 26, y + Math.sin(a) * 26); g.stroke(); }   // strewn rushes
}, [4, 4]);
const tapTex = () => paint('mdTapestry', 1024, 640, (g, w, h) => {
  panelShade(g, 0, 0, w, h, '#1E3F7A', 1.05, 0.85); speckle(g, w, h, '#1E3F7A', 6000, 0.12, 1.2, 4);
  g.strokeStyle = '#F2C230'; g.lineWidth = 18; g.strokeRect(20, 20, w - 40, h - 40); g.strokeStyle = '#B3122E'; g.lineWidth = 8; g.strokeRect(44, 44, w - 88, h - 88);
  // millefleur meadow + a stag + a unicorn-ish horse + trees (original design)
  for (let k = 0; k < 300; k++) { const x = 60 + rnd(k * 2.3) * (w - 120), y = 60 + rnd(k * 5.9) * (h - 120); g.fillStyle = ['#F2C230', '#F4F1EA', '#E8243C', '#18B36B'][k % 4]; g.beginPath(); g.arc(x, y, 3 + rnd(k) * 3, 0, 7); g.fill(); }
  const tree = (x, y, s) => { g.fillStyle = '#5A3A22'; g.fillRect(x - 8 * s, y, 16 * s, 90 * s); g.fillStyle = '#18804B'; g.beginPath(); g.arc(x, y - 10 * s, 60 * s, 0, 7); g.fill(); g.fillStyle = '#E8243C'; for (let k = 0; k < 8; k++) { g.beginPath(); g.arc(x + Math.cos(k) * 40 * s, y - 10 * s + Math.sin(k * 1.7) * 36 * s, 6 * s, 0, 7); g.fill(); } };
  tree(180, 300, 1.2); tree(840, 290, 1.3); tree(520, 220, 0.9);
  const beast = (x, y, col, horn) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, 90, 46, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + 100, y - 60, 30, 46, 0.5, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = col; [[-60, 0], [-30, 0], [40, 0], [70, 0]].forEach(([dx]) => { g.beginPath(); g.moveTo(x + dx, y + 30); g.lineTo(x + dx + 6, y + 110); g.stroke(); });
    if (horn) { g.strokeStyle = '#F2C230'; g.lineWidth = 6; g.beginPath(); g.moveTo(x + 110, y - 100); g.lineTo(x + 150, y - 170); g.stroke(); } else { g.strokeStyle = '#8A5A2A'; g.lineWidth = 7; [[-1], [1]].forEach(([s]) => { g.beginPath(); g.moveTo(x + 100, y - 100); g.lineTo(x + 100 + s * 30, y - 160); g.lineTo(x + 100 + s * 50, y - 150); g.stroke(); }); } };
  beast(330, 430, '#C9894A', false); beast(640, 440, '#F4F1EA', true);
});
const banTex = (col, col2, k) => paint('mdHB' + col + k, 256, 640, (g, w, h) => { panelShade(g, 0, 0, w, h, col, 1.08, 0.84); speckle(g, w, h, col, 1200, 0.1, 1.2, 2);
  g.fillStyle = col2; g.fillRect(0, 0, w, 20); const cx = w / 2, cy = h * 0.4;
  g.beginPath(); g.moveTo(cx - 80, cy - 100); g.lineTo(cx + 80, cy - 100); g.lineTo(cx + 80, cy + 10); g.quadraticCurveTo(cx + 80, cy + 90, cx, cy + 130); g.quadraticCurveTo(cx - 80, cy + 90, cx - 80, cy + 10); g.closePath(); g.fill();
  g.fillStyle = col; if (k % 3 === 0) { g.fillRect(cx - 12, cy - 90, 24, 200); g.fillRect(cx - 70, cy - 20, 140, 24); } else if (k % 3 === 1) { for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(cx - 50 + i * 50, cy - 60); g.lineTo(cx - 30 + i * 50, cy - 20); g.lineTo(cx - 70 + i * 50, cy - 20); g.closePath(); g.fill(); } } else { g.beginPath(); g.arc(cx, cy, 44, 0, 7); g.fill(); }
  g.clearRect(0, h - 60, w, 60); g.fillStyle = col; g.beginPath(); g.moveTo(0, h - 62); g.lineTo(w * 0.25, h); g.lineTo(w * 0.5, h - 62); g.lineTo(w * 0.75, h); g.lineTo(w, h - 62); g.closePath(); g.fill(); });

export const HALL = { w: 9, z0: 10, z1: -12, h: 9 };
export function hall(E, { extras = true } = {}) {
  const H = HALL, scene = new THREE.Scene(); scene.environment = E.envMap; scene.environmentIntensity = 0.35; scene.background = new THREE.Color('#20141A');
  const wallM = M({ map: ashlar('mdAshlar', '#C2AC8E', [4, 2]), roughness: 0.92 });
  const flames = [];
  const fl = mesh(new THREE.PlaneGeometry(2 * H.w, H.z0 - H.z1), M({ map: flagTex(), roughness: 0.8 }), 0, 0, (H.z0 + H.z1) / 2, scene); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; fl.userData.keep = true;
  if (Q2.on) { weather(fl.material, { macro: 0.28, grime: 0 }); reflectFloor(scene, 2 * H.w, H.z0 - H.z1, { z: (H.z0 + H.z1) / 2, strength: 0.22, blur: 0.009, tint: '#FFE2C4' }); }
  // walls with tall pointed windows (left/right) and the back wall
  const win = (s, z) => { const g = group(scene, s * (H.w - 0.05), 0, z);
    const sh = new THREE.Shape(); sh.moveTo(-0.9, 3); sh.lineTo(0.9, 3); sh.lineTo(0.9, 6.2); sh.quadraticCurveTo(0.9, 7.4, 0, 8); sh.quadraticCurveTo(-0.9, 7.4, -0.9, 6.2); sh.closePath();
    const day = new THREE.Mesh(new THREE.ShapeGeometry(sh, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.05, 1.75), toneMapped: false })); day.rotation.y = -s * Math.PI / 2; day.position.x = s * 0.02; day.userData.noInk = true; g.add(day);
    const fr = M({ color: '#D8C8AA', roughness: 0.8 }); [[0, 3, 0.12, 0.2, 5]].forEach(() => {});
    const mull = mesh(new THREE.BoxGeometry(0.14, 4.8, 0.14), fr, -s * 0.05, 5.4, 0, g); mull.rotation.y = s * Math.PI / 2;
    const tr = mesh(new THREE.BoxGeometry(0.12, 0.12, 1.9), fr, -s * 0.05, 5.2, 0, g);
    const sill = mesh(new THREE.BoxGeometry(0.5, 0.2, 2.2), fr, -s * 0.2, 2.9, 0, g); return g; };
  [-1, 1].forEach((s) => { const wl = mesh(new THREE.BoxGeometry(0.6, H.h, H.z0 - H.z1), wallM, s * (H.w + 0.3), H.h / 2, (H.z0 + H.z1) / 2, scene); wl.receiveShadow = true; wl.userData.keep = true; [5, -1, -7].forEach((z) => win(s, z)); });
  { const bw = mesh(new THREE.BoxGeometry(2 * H.w + 1.2, H.h + 4, 0.6), wallM, 0, (H.h + 4) / 2, H.z1 - 0.3, scene); bw.receiveShadow = true; bw.userData.keep = true;
    const fw = mesh(new THREE.BoxGeometry(2 * H.w + 1.2, H.h + 4, 0.6), wallM, 0, (H.h + 4) / 2, H.z0 + 0.3, scene); fw.userData.keep = true;
    // gable end above the back wall + hammer-beam roof
    const rM = M({ color: '#5A3A26', roughness: 0.8 }), rM2 = M({ color: '#3A2418', roughness: 0.85 });
    for (let z = H.z0 - 1; z >= H.z1 + 0.5; z -= 3) { [-1, 1].forEach((s) => { const raf = mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), rM, 0, 0, 0, scene); raf.geometry = new THREE.BoxGeometry(Math.hypot(H.w, 5) + 0.6, 0.35, 0.3); raf.position.set(s * H.w / 2, H.h + 2.5, z); raf.rotation.z = -s * Math.atan2(5, H.w);
        const hb = mesh(new THREE.BoxGeometry(2.2, 0.35, 0.3), rM, s * (H.w - 1.1), H.h - 0.4, z, scene);
        const br = mesh(tube([[s * H.w, H.h - 2.5, z], [s * (H.w - 1.5), H.h - 0.8, z], [s * (H.w - 2.1), H.h - 0.4, z]], 0.12, 12), rM, 0, 0, 0, scene);
        const ang = mesh(new THREE.SphereGeometry(0.22, 12, 10), glossy('#F2C230', 0.3), s * (H.w - 2.2), H.h - 0.62, z, scene); });
      mesh(new THREE.BoxGeometry(2 * H.w, 0.3, 0.3), rM, 0, H.h + 0.2, z, scene); mesh(new THREE.BoxGeometry(0.25, 2.3, 0.25), rM, 0, H.h + 1.4, z, scene); }
    const roofT = paint('mdRoofBoards', 256, 256, (g, w, h) => { for (let x = 0; x < w; x += 32) panelShade(g, x, 0, 30, h, '#4A3020', 1.1, 0.85); }, [8, 6]);
    [-1, 1].forEach((s) => { const r = mesh(new THREE.PlaneGeometry(Math.hypot(H.w, 5) + 1, H.z0 - H.z1 + 1), M({ map: roofT, side: THREE.DoubleSide, roughness: 0.9 }), s * H.w / 2, H.h + 2.7, (H.z0 + H.z1) / 2, scene); r.rotation.x = Math.PI / 2; r.rotation.y = -s * Math.atan2(5, H.w); r.userData.keep = true; }); }
  // tapestry + banners on the back wall, dais
  { const t = mesh(new THREE.PlaneGeometry(8.5, 5.3, 12, 4), M({ map: tapTex(), roughness: 0.95 }), 0, 5.6, H.z1 + 0.05, scene); const p = t.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 2.4) * 0.05); t.geometry.computeVertexNormals(); t.userData.keep = true;
    mesh(new THREE.CylinderGeometry(0.05, 0.05, 9, 8), metal('#C9A040', 0.3), 0, 8.3, H.z1 + 0.15, scene).rotation.z = Math.PI / 2;
    const B = [['#B3122E', '#F2C230'], ['#1E3FA8', '#F4F1EA'], ['#18804B', '#F2C230'], ['#6A1B9A', '#F4F1EA']];
    [-7.2, -5.6, 5.6, 7.2].forEach((x, i) => { const b = mesh(new THREE.PlaneGeometry(1.3, 3.4), M({ map: banTex(B[i][0], B[i][1], i), roughness: 0.9, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }), x, 5.8, H.z1 + 0.08, scene); b.userData.keep = true; });
    [-1, 1].forEach((s) => [6, 0, -6].forEach((z, i) => { const b = mesh(new THREE.PlaneGeometry(1.2, 3.0), M({ map: banTex(B[(i + (s > 0 ? 2 : 0)) % 4][0], B[(i + (s > 0 ? 2 : 0)) % 4][1], i + 5), roughness: 0.9, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }), s * (H.w - 0.08), 8.0, z + 1.6, scene); b.rotation.y = -s * Math.PI / 2; b.userData.keep = true; }));
    const dais = mesh(new THREE.BoxGeometry(14, 0.5, 4), M({ color: '#7A5A3E', roughness: 0.8 }), 0, 0.25, H.z1 + 2, scene); dais.receiveShadow = true;
    // high table on the dais with a lord's chair
    mesh(new THREE.BoxGeometry(6, 0.12, 1.1), M({ color: '#6A4428' }), 0, 1.35, H.z1 + 1.6, scene); [-2.7, 2.7].forEach((x) => mesh(new THREE.BoxGeometry(0.14, 0.85, 0.9), M({ color: '#5A3A22' }), x, 0.92, H.z1 + 1.6, scene));
    const cloth = mesh(new THREE.BoxGeometry(6.1, 0.5, 0.04), M({ color: '#F4EEDC' }), 0, 1.15, H.z1 + 2.17, scene);
    const ch = group(scene, 0, 0.5, H.z1 + 0.8); mesh(new THREE.BoxGeometry(1.2, 3.2, 0.2), M({ color: '#5A3A22' }), 0, 1.6, 0, ch); mesh(new THREE.BoxGeometry(1.0, 2.2, 0.06), M({ color: '#B3122E' }), 0, 1.9, 0.12, ch);
    [[-1.8, '#C9A040'], [-0.9, '#C9C9D0'], [0.9, '#C9A040'], [1.8, '#C9C9D0']].forEach(([x, c]) => { mesh(lathe([[0, 0], [0.1, 0], [0.03, 0.05], [0.03, 0.2], [0.11, 0.3], [0.12, 0.42], [0, 0.42]], 16), metal(c, 0.25), x, 1.41, H.z1 + 1.7, scene); }); }
  // hearth on the left wall with a big fire
  { const g = group(scene, -H.w + 0.3, 0, 2), st = M({ map: ashlar('mdHearth', '#8E7A66', [1, 1]), roughness: 0.9 });
    mesh(new THREE.BoxGeometry(1.4, 3.4, 0.6), st, 0.6, 1.7, -1.8, g); mesh(new THREE.BoxGeometry(1.4, 3.4, 0.6), st, 0.6, 1.7, 1.8, g); mesh(new THREE.BoxGeometry(1.6, 0.7, 4.2), st, 0.7, 3.6, 0, g);
    const hood = mesh(new THREE.CylinderGeometry(0.6, 1.9, 3.2, 4, 1), st, 0.4, 5.5, 0, g); hood.rotation.y = Math.PI / 4; hood.scale.set(0.6, 1, 1.2);
    mesh(new THREE.BoxGeometry(0.2, 2.9, 3.4), M({ color: '#1A1010', roughness: 1 }), 0.05, 1.45, 0, g);
    for (let k = 0; k < 5; k++) { const lg = mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.6, 10), M({ color: '#5A3A22' }), 0.8, 0.2 + (k % 2) * 0.18, -0.5 + k * 0.25, g); lg.rotation.x = Math.PI / 2; lg.rotation.y = (k - 2) * 0.3; }
    for (let k = 0; k < 7; k++) { const f = mesh(new THREE.ConeGeometry(0.22 + rnd(k) * 0.12, 1.0 + rnd(k * 3) * 0.6, 10), glow(k % 2 ? '#FF8A1E' : '#FFC24A', 5), 0.85, 0.75, -0.75 + k * 0.25, g); f.userData.noInk = true; f.userData.fire = rnd(k * 7) * 6; flames.push(f); }
    const pl = new THREE.PointLight('#FF8A3A', 40, 16, 1.4); pl.position.set(-H.w + 2.2, 1.6, 2); scene.add(pl); flames.light = pl; }
  // torches on the walls
  const torches = []; [[-1, -4], [1, -4], [1, 4], [-1, 7], [1, 0.5]].forEach(([s, z]) => { const g = group(scene, s * (H.w - 0.1), 3.4, z);
    mesh(new THREE.BoxGeometry(0.1, 0.4, 0.2), M({ color: '#2A2228', metalness: 0.6, roughness: 0.4 }), 0, 0, 0, g);
    const st = mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.8, 8), M({ color: '#5A3A22' }), -s * 0.25, 0.25, 0, g); st.rotation.z = s * 0.5;
    const f = mesh(new THREE.ConeGeometry(0.12, 0.42, 10), glow('#FFB13B', 6), -s * 0.45, 0.78, 0, g); f.userData.noInk = true; f.userData.fire = z; flames.push(f);
    const p = new THREE.PointLight('#FF9A4A', 9, 7, 1.6); p.position.set(s * (H.w - 0.8), 4.3, z); scene.add(p); torches.push(p); });
  // long feast table on the right (benches, bread, jugs, goblets, candles)
  { const g = group(scene, 5.3, 0, 1.5), wd = M({ color: '#7A5034', roughness: 0.7 });
    mesh(new THREE.BoxGeometry(1.2, 0.12, 9), wd, 0, 0.95, 0, g); [-4, 0, 4].forEach((z) => mesh(new THREE.BoxGeometry(0.9, 0.9, 0.14), wd, 0, 0.45, z, g));
    [-1, 1].forEach((s) => { mesh(new THREE.BoxGeometry(0.4, 0.08, 8.6), wd, s * 1.0, 0.5, 0, g); });
    for (let k = 0; k < 8; k++) { const z = -3.8 + k * 1.1; mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.03, 18), metal('#C9C9D0', 0.3), (k % 2 ? 0.28 : -0.28), 1.03, z, g);
      if (k % 2) mesh(lathe([[0, 0], [0.12, 0], [0.16, 0.12], [0.08, 0.26], [0.06, 0.32], [0.09, 0.34], [0, 0.34]], 16), M({ color: '#8A5A3A', roughness: 0.6 }), 0, 1.01, z, g);
      else { const b = mesh(new THREE.SphereGeometry(0.16, 14, 10), M({ color: '#C98A3A', roughness: 0.8 }), 0, 1.07, z, g); b.scale.y = 0.6; } }
    [-2.5, 2.5].forEach((z) => { mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.35, 10), M({ color: '#FBF1D6' }), 0, 1.19, z, g); const f = mesh(new THREE.SphereGeometry(0.04, 8, 8), glow('#FFB13B', 6), 0, 1.42, z, g); f.scale.y = 1.8; f.userData.noInk = true; flames.push(f); }); }
  // clerk's counting table at the right front: chequered cloth, coins, a ledger, scales
  const CLERK = V3(-4.6, 0, 3.2);
  { const g = group(scene, CLERK.x, 0, CLERK.z), wd = M({ color: '#5A3A22', roughness: 0.7 });
    const chT = paint('mdExch', 512, 256, (g2, w, h) => { const s = 32; for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) { g2.fillStyle = ((x + y) / s) % 2 ? '#1E5A3A' : '#2A7A4E'; g2.fillRect(x, y, s, s); } });
    mesh(new THREE.BoxGeometry(2.2, 0.1, 1.1), M({ map: chT, roughness: 0.9 }), 0, 1.0, 0, g); [-0.95, 0.95].forEach((x) => mesh(new THREE.BoxGeometry(0.14, 1.0, 0.9), wd, x, 0.5, 0, g));
    const coinM = metal('#D9D2C2', 0.25), gcoin = metal('#E8B83A', 0.25);
    for (let k = 0; k < 4; k++) for (let j = 0; j < 3 + k % 3; j++) mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.012, 16), k % 2 ? coinM : gcoin, -0.6 + k * 0.18, 1.06 + j * 0.013, -0.1 + (k % 2) * 0.16, g);
    const led = mesh(new THREE.BoxGeometry(0.5, 0.06, 0.36), M({ color: '#7A2A22' }), 0.55, 1.08, 0.0, g); led.rotation.y = 0.2;
    mesh(new THREE.BoxGeometry(0.46, 0.012, 0.32), M({ color: '#F4EEDC' }), 0.55, 1.115, 0.0, g).rotation.y = 0.2;
    mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.5, 8), metal('#C9A040', 0.3), 0.05, 1.3, -0.3, g); const beam = mesh(new THREE.BoxGeometry(0.5, 0.02, 0.02), metal('#C9A040', 0.3), 0.05, 1.55, -0.3, g);
    [-0.22, 0.22].forEach((x) => { mesh(new THREE.CylinderGeometry(0.1, 0.06, 0.03, 16), metal('#C9A040', 0.3), 0.05 + x, 1.38, -0.3, g); }); }
  // four stepped plinths for the ranks (centre)
  const PL = []; [[-1.65, 1.2], [-0.55, 0.85], [0.55, 0.5], [1.65, 0.15]].forEach(([x, h], i) => { const col = ['#C9A04A', '#A89880', '#8A7A6A', '#6A5A4A'][i];
    const b = mesh(slab(1.0, h, 1.3, 0.03, 0.02), M({ color: col, roughness: 0.55, metalness: i === 0 ? 0.35 : 0 }), x, h / 2, -2.5, scene); b.castShadow = b.receiveShadow = true; b.userData.keep = true;
    const cap = mesh(slab(1.08, 0.1, 1.4, 0.03, 0.02), M({ color: hexShade(col, 1.15), roughness: 0.5, metalness: i === 0 ? 0.4 : 0 }), x, h + 0.05, -2.5, scene); cap.castShadow = cap.receiveShadow = true; cap.userData.keep = true;
    PL.push(V3(x, h + 0.1, -2.5)); });
  // background people: servants and guests around the feast table and the hearth
  const people = [];
  if (extras) [[6.6, 4.5, 0], [6.4, -1.5, 1], [4.0, 6.2, 2], [-6.6, 5.0, 3], [-6.4, -0.8, 4], [-3.4, -8.6, 5], [3.4, -8.8, 6], [7.2, 1.0, 7]].forEach(([x, z, i]) => { const L = i % 2 ? wife(i + 2) : man(i + 3); const p = new Toon(L, { height: 1.6 + rnd(i) * 0.15, res: 0.6, castShadow: false }); scene.add(p.group); p.at(x, z < -8 ? 0.5 : 0, z); p.ph = rnd(i * 3) * 3; people.push(p); });
  // light: warm afternoon sun through the right windows, fire glow, cool fill
  const sun = new THREE.DirectionalLight('#FFE0A8', 2.4); sun.position.set(30, 22, 10); sun.target.position.set(0, 0, -2); sun.castShadow = true;
  sun.shadow.mapSize.set(SHADOW, SHADOW); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 4; Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 80 }); sun.shadow.camera.updateProjectionMatrix();
  scene.add(sun, sun.target); scene.add(new THREE.HemisphereLight('#FFD8B0', '#5A3A2A', 0.9));
  const fill = new THREE.DirectionalLight('#9AB4FF', 0.4); fill.position.set(-10, 8, 20); scene.add(fill);
  const AIR = atmosphere(scene, { dust: 500, box: [[-6, 0.3, H.z1], [6, 6, H.z0]], dustCol: '#FFD9A0', size: 0.028, opacity: 0.6 });
  return {
    scene, people, PL, CLERK, HALL: H,
    look: { exposure: 1.0, sat: 1.25, vignette: 0.3, warm: 0.04, bloom: 0.5, bloomThreshold: 0.82, ink: 0.45 },
    update(t, cam) {
      AIR.update(t);
      flames.forEach((f, i) => { const k = 1 + Math.sin(t * 13 + i * 1.9 + (f.userData.fire || 0)) * 0.14 + Math.sin(t * 5.1 + i) * 0.08; f.scale.set(1, k * (f.geometry.type === 'SphereGeometry' ? 1.8 : 1), 1); });
      if (flames.light) flames.light.intensity = 40 * (1 + Math.sin(t * 11) * 0.08 + Math.sin(t * 4.3) * 0.06);
      torches.forEach((p, i) => { p.intensity = 9 * (1 + Math.sin(t * 9 + i * 2) * 0.08); });
      people.forEach((p, i) => { p.set({ mood: ['happy', 'neutral', 'smug'][i % 3], look: [0, 0], blink: ((t + p.ph) % 3.6) < 0.12 ? 1 : 0, armL: [8, 10], armR: [8, 10] }); if (cam) p.face(cam); });
    },
  };
}
