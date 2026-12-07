// FLORENCE, 7 FEBRUARY 1497: a night piazza with the Bonfire of the Vanities. Cobbles, tall stone palazzi with lit
// windows and red-tile roofs, a battlemented town-hall tower, a stepped wooden pyre piled with mirrors, dresses, wigs,
// lutes and playing cards, animated flame tongues, rising embers and smoke, and a crowd ringing the fire.
//   piazza(E) → { scene, update(t, cam, { fire }), look, PYRE, people }
import * as THREE from 'three';
import { paint, speckle, hexShade, panelShade, slab, lathe, tube, M, metal, glossy, mesh, rnd, glow, V3, group, cobbleTex } from '../ant/common.js';
import { SHADOW } from '../core/engine.js';
import { Toon } from '../core/toon.js';
import { man, wife, girl, friar } from './cast.js';
import { Q2, weather, reflectFloor, atmosphere } from '../core/look2.js';

const stuccoTex = (key, col) => paint(key, 512, 512, (g, w, h) => { panelShade(g, 0, 0, w, h, col, 1.08, 0.86); speckle(g, w, h, col, 3000, 0.12, 1.4, key.length);
  g.strokeStyle = hexShade(col, 0.8); g.lineWidth = 3; for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } });
const rustTex = (key, col) => paint(key, 512, 512, (g, w, h) => { g.fillStyle = hexShade(col, 0.6); g.fillRect(0, 0, w, h);
  for (let r = 0; r < 8; r++) for (let c = -1; c < 4; c++) { const x = c * 160 + (r % 2) * 80, y = r * 64, k = 0.85 + rnd(r * 7 + c * 3) * 0.25; g.fillStyle = hexShade(col, k); g.beginPath(); g.roundRect(x + 5, y + 5, 150, 54, 14); g.fill(); g.fillStyle = 'rgba(255,255,255,0.08)'; g.beginPath(); g.roundRect(x + 10, y + 8, 140, 12, 6); g.fill(); }
  speckle(g, w, h, col, 2600, 0.15, 1.4, 5); });
const fireTex = () => paint('mdFlame', 128, 256, (g, w, h) => { g.clearRect(0, 0, w, h);
  const gr = g.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, 'rgba(255,240,180,1)'); gr.addColorStop(0.3, 'rgba(255,170,50,0.95)'); gr.addColorStop(0.7, 'rgba(240,70,20,0.7)'); gr.addColorStop(1, 'rgba(200,40,10,0)');
  g.fillStyle = gr; g.beginPath(); g.moveTo(w * 0.08, h); g.bezierCurveTo(w * 0.0, h * 0.55, w * 0.42, h * 0.45, w * 0.5, 0); g.bezierCurveTo(w * 0.6, h * 0.45, w * 1.0, h * 0.55, w * 0.92, h); g.closePath(); g.fill(); });
const smokeTex = () => paint('mdSmoke', 128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 60); gr.addColorStop(0, 'rgba(60,50,60,0.6)'); gr.addColorStop(1, 'rgba(60,50,60,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
const emberTex = () => paint('mdEmber', 32, 32, (g) => { const gr = g.createRadialGradient(16, 16, 0, 16, 16, 15); gr.addColorStop(0, 'rgba(255,230,150,1)'); gr.addColorStop(0.4, 'rgba(255,150,40,0.8)'); gr.addColorStop(1, 'rgba(255,90,20,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); });

/** a Florentine palazzo block: rusticated ground floor, stucco upper floors, arched windows (some lit), cornice + tile roof */
function palazzo(parent, x, z, ry, { w = 10, h = 14, col = '#D9B98A', seed = 1 } = {}) {
  const g = group(parent, x, 0, z, ry);
  const base = mesh(new THREE.BoxGeometry(w, 4.2, 6), M({ map: rustTex('mdRust' + seed, '#9A8A74'), roughness: 0.9 }), 0, 2.1, -3, g); base.userData.keep = true;
  const up = mesh(new THREE.BoxGeometry(w, h - 4.2, 6), M({ map: stuccoTex('mdStucco' + seed, col), roughness: 0.9 }), 0, 4.2 + (h - 4.2) / 2, -3, g); up.userData.keep = true;
  const corn = mesh(slab(w + 0.8, 0.6, 6.8, 0.1, 0.05), M({ color: '#C9B08A', roughness: 0.8 }), 0, h + 0.3, -3, g);
  const roofT = paint('mdTiles', 256, 256, (gg, W, H) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { gg.fillStyle = hexShade('#B5482E', 0.85 + rnd(r * 9 + c) * 0.25); gg.beginPath(); gg.arc(c * 32 + 16 + (r % 2) * 16, r * 32 + 24, 18, Math.PI, 0); gg.fill(); } }, [4, 2]);
  const rf = mesh(new THREE.BoxGeometry(w + 1, 0.3, 7), M({ map: roofT, roughness: 0.8 }), 0, h + 1.2, -3, g); rf.rotation.x = -0.25; rf.userData.keep = true;
  const lit = [], win = (wx, wy, on) => { const sh = new THREE.Shape(); sh.moveTo(-0.55, 0); sh.lineTo(0.55, 0); sh.lineTo(0.55, 1.4); sh.absarc(0, 1.4, 0.55, 0, Math.PI, false); sh.lineTo(-0.55, 0);
    const m = new THREE.Mesh(new THREE.ShapeGeometry(sh, 8), on ? new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.5, 0.7), toneMapped: false }) : M({ color: '#1A1420', roughness: 0.4 })); m.position.set(wx, wy, 0.02); m.userData.noInk = !!on; g.add(m);
    const fr = mesh(new THREE.TorusGeometry(0.62, 0.08, 6, 16, Math.PI), M({ color: '#E8D8B8' }), wx, wy + 1.4, 0.05, g); mesh(slab(1.5, 0.14, 0.3, 0.03, 0.02), M({ color: '#E8D8B8' }), wx, wy - 0.07, 0.1, g); if (on) lit.push(m); };
  const nx = Math.floor(w / 2.4); for (let fl = 0; fl < 3; fl++) for (let i = 0; i < nx; i++) { const wx = -w / 2 + (i + 0.5) * w / nx, wy = 5.3 + fl * 3.2; if (wy + 2 > h) continue; win(wx, wy, rnd(seed * 31 + i * 7 + fl * 13) > 0.45); }
  const door = new THREE.Shape(); door.moveTo(-1, 0); door.lineTo(1, 0); door.lineTo(1, 2.2); door.absarc(0, 2.2, 1, 0, Math.PI, false); door.lineTo(-1, 0);
  const dm = new THREE.Mesh(new THREE.ShapeGeometry(door, 10), M({ color: '#3A2418' })); dm.position.set(0, 0, 0.02); g.add(dm);
  g.traverse((o) => { if (o.isMesh && !o.userData.noInk) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

export const PYRE = V3(0, 0, -8);
export function piazza(E, { crowd = true } = {}) {
  const scene = new THREE.Scene(); scene.environment = E.envMap; scene.environmentIntensity = 0.12; scene.background = new THREE.Color('#0B0E2A');
  // night sky dome with stars
  { const dome = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false,
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'varying vec3 vP; void main(){ float y = max(vP.y, 0.0); vec3 c = mix(vec3(0.22,0.1,0.22), vec3(0.04,0.06,0.2), smoothstep(0.0, 0.5, y)); c = mix(c, vec3(0.01,0.02,0.08), smoothstep(0.5, 1.0, y)); gl_FragColor = vec4(c, 1.0); }' }));
    dome.userData.noInk = true; scene.add(dome);
    const n = 900, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = rnd(i * 1.3) * 6.28, y = 0.25 + rnd(i * 2.9) * 0.75, r = Math.sqrt(1 - y * y); pos.set([Math.cos(a) * r * 280, y * 280, Math.sin(a) * r * 280], i * 3); }
    const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const st = new THREE.Points(gg, new THREE.PointsMaterial({ size: 2.2, color: '#FFFFFF', sizeAttenuation: false, transparent: true, opacity: 0.8 })); st.userData.noInk = true; scene.add(st); }
  // cobbled square
  { const f = mesh(new THREE.PlaneGeometry(90, 90), M({ map: cobbleTex('mdCobble', '#8D7E70', [14, 14]), roughness: 0.7 }), 0, 0, -10, scene); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; f.userData.keep = true; }
  if (Q2.on) reflectFloor(scene, 40, 40, { z: -8, strength: 0.38, blur: 0.006, tint: '#FFD6B0' });   // rain-damp cobbles catch the fire
  // buildings around the square
  [[-16, -26, 0.25, 11, 15, '#D9B98A'], [-5, -30, 0, 10, 13, '#E3C79A'], [7, -30, 0, 9, 16, '#CFA878'], [18, -25, -0.3, 11, 14, '#DDBE8E'], [-24, -10, 1.2, 12, 13, '#D4B184'], [25, -8, -1.25, 12, 15, '#E0C090']].forEach(([x, z, ry, w, h, c], i) => palazzo(scene, x, z, ry, { w, h, col: c, seed: i + 1 }));
  // the town hall with its tall battlemented tower (back right)
  { const g = group(scene, 14, 0, -40), st = M({ map: rustTex('mdTown', '#A89070'), roughness: 0.9 });
    const b = mesh(new THREE.BoxGeometry(18, 20, 10), st, 0, 10, 0, g); b.userData.keep = true;
    for (let k = 0; k < 12; k++) mesh(new THREE.BoxGeometry(0.9, 1.4, 1.2), st, -8.2 + k * 1.5, 21.2, 5.2, g);
    mesh(new THREE.BoxGeometry(18.8, 1.2, 11), M({ color: '#8A7458' }), 0, 20.2, 0, g);
    const tw = group(g, 3, 20, 0); const tt = mesh(new THREE.BoxGeometry(3.6, 18, 3.6), st, 0, 9, 0, tw); tt.userData.keep = true;
    mesh(new THREE.BoxGeometry(5.2, 1.4, 5.2), M({ color: '#8A7458' }), 0, 18.4, 0, tw); for (let k = 0; k < 4; k++) [-1, 1].forEach((s) => { mesh(new THREE.BoxGeometry(0.8, 1.4, 0.8), st, -1.8 + k * 1.2, 19.8, s * 2.2, tw); mesh(new THREE.BoxGeometry(0.8, 1.4, 0.8), st, s * 2.2, 19.8, -1.8 + k * 1.2, tw); });
    mesh(new THREE.BoxGeometry(2.2, 5, 2.2), st, 0, 23, 0, tw); mesh(new THREE.ConeGeometry(1.8, 3, 4), M({ color: '#5A4A3A' }), 0, 27, 0, tw).rotation.y = Math.PI / 4;
    const clock = mesh(new THREE.CircleGeometry(1.1, 32), M({ color: '#1E3FA8', emissive: '#1E3FA8', emissiveIntensity: 0.3 }), 0, 15.5, 1.82, tw); mesh(new THREE.TorusGeometry(1.1, 0.08, 6, 32), metal('#E8B83A', 0.3), 0, 15.5, 1.85, tw);
    for (let k = 0; k < 7; k++) { const sh = new THREE.Shape(); sh.moveTo(-0.6, 0); sh.lineTo(0.6, 0); sh.lineTo(0.6, 2); sh.absarc(0, 2, 0.6, 0, Math.PI, false); sh.lineTo(-0.6, 0); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh, 8), k % 3 ? M({ color: '#1A1420' }) : new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.5, 0.7), toneMapped: false })); m.position.set(-7.5 + k * 2.5, 13, 5.02); g.add(m); }
    g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); }
  // the pyre: an octagonal stepped wooden pyramid, piled with vanities
  const P = group(scene, PYRE.x, 0, PYRE.z), wood = M({ color: '#6A4428', roughness: 0.85 }), wood2 = M({ color: '#4A2E1A', roughness: 0.9 });
  for (let k = 0; k < 6; k++) { const r = 4.2 - k * 0.62, y = 0.35 + k * 0.7; const ring = mesh(new THREE.CylinderGeometry(r, r + 0.2, 0.7, 8), k % 2 ? wood : wood2, 0, y, 0, P); ring.castShadow = ring.receiveShadow = true;
    for (let j = 0; j < 16; j++) { const a = j / 16 * Math.PI * 2; const lg = mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.2, 8), wood2, Math.cos(a) * (r + 0.05), y, Math.sin(a) * (r + 0.05), P); lg.rotation.z = Math.PI / 2; lg.rotation.y = -a; } }
  const VAN = [];
  const mirror = (x, y, z, ry, s = 1) => { const g = group(P, x, y, z, ry); g.scale.setScalar(s); mesh(new THREE.TorusGeometry(0.38, 0.06, 8, 24), metal('#E8B83A', 0.25), 0, 0.5, 0, g); mesh(new THREE.CircleGeometry(0.36, 24), M({ color: '#BFE3F2', metalness: 0.9, roughness: 0.05 }), 0, 0.5, 0.01, g); mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 8), metal('#E8B83A', 0.3), 0, -0.05, 0, g); VAN.push(g); return g; };
  const dress = (x, y, z, ry, col) => { const g = group(P, x, y, z, ry); const sk = mesh(new THREE.ConeGeometry(0.7, 1.3, 12, 1, true), M({ color: col, side: THREE.DoubleSide, roughness: 0.6 }), 0, 0.2, 0, g); const bd = mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.6, 12), M({ color: col, roughness: 0.6 }), 0, 1.1, 0, g); mesh(new THREE.TorusGeometry(0.31, 0.04, 6, 16), metal('#E8B83A', 0.3), 0, 0.82, 0, g).rotation.x = Math.PI / 2; g.rotation.z = 1.2; VAN.push(g); return g; };
  const wig = (x, y, z) => { const g = group(P, x, y, z); for (let k = 0; k < 9; k++) mesh(new THREE.SphereGeometry(0.17, 10, 8), M({ color: '#E8C27A', roughness: 0.8 }), Math.cos(k) * 0.22, (k > 5 ? 0.15 : 0), Math.sin(k * 1.7) * 0.18, g); VAN.push(g); return g; };
  const lute = (x, y, z, ry) => { const g = group(P, x, y, z, ry); const b = mesh(new THREE.SphereGeometry(0.42, 16, 12), M({ color: '#A8642E', roughness: 0.5 }), 0, 0, 0, g); b.scale.set(1, 1.3, 0.5); mesh(new THREE.BoxGeometry(0.12, 0.9, 0.06), M({ color: '#3A2418' }), 0, 0.9, 0, g); mesh(new THREE.CircleGeometry(0.1, 16), M({ color: '#1A1010' }), 0, 0.15, 0.22, g); g.rotation.z = 0.8; VAN.push(g); return g; };
  const cards = (x, y, z) => { const g = group(P, x, y, z); for (let k = 0; k < 6; k++) { const c = mesh(new THREE.BoxGeometry(0.22, 0.01, 0.32), M({ color: k % 2 ? '#F4EEDC' : '#B3122E' }), (rnd(k) - 0.5) * 0.6, k * 0.012, (rnd(k * 3) - 0.5) * 0.5, g); c.rotation.y = rnd(k * 7) * 3; } VAN.push(g); return g; };
  mirror(-1.6, 2.6, 1.6, 0.3); mirror(1.8, 3.4, 1.0, -0.4, 0.9); mirror(0.3, 4.6, 0.9, 0.1, 0.8);
  dress(-0.6, 3.2, 1.9, 0.2, '#1E3FA8'); dress(1.2, 2.2, 2.4, -0.5, '#B3122E'); dress(-2.2, 1.6, 2.6, 0.6, '#18804B');
  wig(0.8, 4.3, 1.1); wig(-1.0, 4.0, 1.0); lute(2.4, 2.0, 1.6, -0.5); cards(-0.2, 2.5, 2.6); cards(0.9, 3.1, 1.9);
  // flames: camera-facing sprites in layers, flickering
  const fT = fireTex(), FL = [];
  for (let k = 0; k < 34; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: fT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: new THREE.Color(1.15, 1.0, 0.9), toneMapped: false }));
    const a = rnd(k * 2.1) * 6.28, r = 0.4 + rnd(k * 3.7) * 2.6; s.userData = { x: Math.cos(a) * r, z: Math.sin(a) * r * 0.7 + 0.4, y: 1.2 + rnd(k) * 2.4 + (2.6 - r) * 0.8, h: 1.6 + rnd(k * 5.3) * 2.0, ph: rnd(k * 9) * 6 }; s.userData.noInk = true; P.add(s); FL.push(s); }
  const sT = smokeTex(), SM = []; for (let k = 0; k < 14; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sT, transparent: true, depthWrite: false, opacity: 0.6 })); s.userData.k = k; s.userData.noInk = true; P.add(s); SM.push(s); }
  const eT = emberTex(), EM = []; for (let k = 0; k < 60; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: eT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, color: new THREE.Color(2, 1.6, 1) })); s.userData = { k, a: rnd(k * 1.9) * 6.28, r: rnd(k * 4.1) * 2.2, sp: 0.6 + rnd(k * 6.3) * 0.9 }; s.userData.noInk = true; P.add(s); EM.push(s); }
  const fireL = new THREE.PointLight('#FF8A2A', 80, 26, 1.5); fireL.position.set(PYRE.x, 5, PYRE.z + 1); fireL.castShadow = true; fireL.shadow.mapSize.set(1024, 1024); fireL.shadow.bias = -0.002; scene.add(fireL);
  const fireL2 = new THREE.PointLight('#FFB04A', 22, 30, 1.4); fireL2.position.set(PYRE.x, 2.5, PYRE.z + 4); scene.add(fireL2);
  scene.add(new THREE.HemisphereLight('#3A4A9A', '#3A1A10', 0.55));
  const moon = new THREE.DirectionalLight('#8EA8FF', 0.5); moon.position.set(-20, 40, 20); scene.add(moon);
  // crowd ringing the fire, plus a friar preaching on a box
  const people = [];
  if (crowd) { let k = 0;
    for (let ring = 0; ring < 5; ring++) for (let j = 0; j < 14 + ring * 4; j++) { const a = ring > 2 ? Math.PI * (1.08 + 0.84 * j / (13 + ring * 4)) : Math.PI * (0.06 + 0.88 * j / (13 + ring * 4)), r = (ring > 2 ? 7.5 + (ring - 3) * 1.6 : 7.2 + ring * 1.4) + rnd(k) * 0.5; const x = PYRE.x + Math.cos(a) * r * 1.25, z = PYRE.z + Math.sin(a) * r * 0.75 + 1;
      if (Math.abs(x) < 1.6 && z > 0) { k++; continue; }
      const L = k % 5 === 4 ? girl(k) : k % 2 ? wife(k) : man(k); const p = new Toon(L, { height: (L.kid ? 1.2 : 1.6) + rnd(k * 2.2) * 0.2, res: 0.5, castShadow: false }); p.pull = 0.15; scene.add(p.group); p.at(x, 0, z); p.ph = rnd(k) * 3; p.tint('#FFC79A'); people.push(p); k++; }
    const fr = new Toon(friar, { height: 1.7, res: 0.8 }); scene.add(fr.group); fr.at(-5.5, 0.6, -6); fr.tint('#FFC79A'); fr.preach = true; people.push(fr);
    mesh(new THREE.BoxGeometry(1.2, 0.6, 1.0), M({ color: '#5A3A22' }), -5.5, 0.3, -6.2, scene); }
  const AIR = atmosphere(scene, { fog: '#2A1E3A', density: 0.01, dust: 700, box: [[-10, 0.3, -22], [10, 9, 6]], dustCol: '#FFB070', size: 0.035, opacity: 0.8 });
  return {
    scene, people, PYRE, VAN,
    look: { exposure: 1.0, sat: 1.3, vignette: 0.34, warm: 0.04, bloom: 0.7, bloomThreshold: 0.75, ink: 0.4 },
    update(t, cam, { fire = 1 } = {}) {
      AIR.update(t);
      FL.forEach((s, i) => { const u = s.userData, f = 1 + Math.sin(t * 9 + u.ph) * 0.18 + Math.sin(t * 23 + u.ph * 2) * 0.08; s.position.set(u.x + Math.sin(t * 3 + u.ph) * 0.12, (u.y + u.h * f * 0.5 * fire) * 1, u.z); s.scale.set(u.h * 0.5 * fire, u.h * f * fire, 1); s.material.opacity = 0.6 * fire; });
      SM.forEach((s) => { const k = s.userData.k, u = ((t * 0.08 + k / 14) % 1); s.position.set(Math.sin(k * 2.1 + t * 0.3) * (1 + u * 3), 6 + u * 16, -0.5 - u * 2); const sc = 3 + u * 9; s.scale.set(sc, sc, 1); s.material.opacity = 0.5 * Math.sin(u * Math.PI) * fire; });
      EM.forEach((s) => { const u = s.userData, q = ((t * u.sp * 0.25 + u.k / 60) % 1); s.position.set(Math.cos(u.a + q * 3) * u.r * (1 + q), 2 + q * 14, Math.sin(u.a + q * 3) * u.r * 0.6 + 0.5); const sc = 0.18 * (1 - q * 0.6); s.scale.set(sc, sc, 1); s.material.opacity = (1 - q) * fire; });
      fireL.intensity = 70 * fire * (1 + Math.sin(t * 11) * 0.1 + Math.sin(t * 27) * 0.05); fireL2.intensity = 22 * fire * (1 + Math.sin(t * 13 + 1) * 0.1);
      people.forEach((p, i) => { if (p.preach) p.set({ mood: 'angry', talk: 0.3 + 0.3 * Math.abs(Math.sin(t * 7)), armR: [150, -20], armL: [20, 10], blink: ((t + 1) % 3.6) < 0.12 ? 1 : 0 });
        else p.set({ mood: ['shock', 'neutral', 'worried', 'happy'][i % 4], look: [0, -0.2], blink: ((t + p.ph) % 3.6) < 0.12 ? 1 : 0, armL: i % 6 === 0 ? [140, 10] : [8, 10], armR: [8, 10] }); if (cam) p.face(cam); });
    },
  };
}
