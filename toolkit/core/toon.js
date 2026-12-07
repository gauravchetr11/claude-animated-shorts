// Toon people: flat 2D cartoon characters (thick ink outlines, big round heads, bean bodies, stick limbs) that live
// inside the 3D world as camera-facing cut-outs with real shadows.
//
//   drawToon(g, look, st)   draws one character into any 2D context, in a 512 x 1024 box (feet at y 1000)
//   new Toon(look, { height })  a 3D cut-out:  .set(st) every frame, .face(camera), .group (position it), .tint(col)
//
// look = { body: '#E8734A', shade?, pattern: 'plain'|'check'|'stripes'|'overalls'|'vest'|'apron', patCol,
//          hat: 'none'|'cap'|'bowler'|'boater'|'beanie'|'visor'|'tophat'|'bun'|'flower', hatCol, band,
//          neck: 'none'|'bowtie'|'tie'|'scarf'|'collar', neckCol, dots,
//          extra: ['mustache','glasses','freckles','blush','pencil','monocle'], head: '#F7F7FA' }
// st   = { mood: 'neutral'|'smug'|'happy'|'laugh'|'shock'|'worried'|'angry'|'sad'|'sly'|'proud'|'tired'|'dizzy',
//          look: [dx, dy] (-1..1 pupils), blink 0..1, talk 0..1 (mouth open), sweat, tears,
//          armL / armR: [shoulder°, elbow°]  (0 = hanging down, + = outward/up, elbow + = bends up),
//          legs: 'stand'|'walk'|'run'|'sit'|'jump', phase (walk cycle, radians), lean°, bob (px), squash,
//          holdL / holdR: (g, x, y, angle) => draws a prop in that hand,  flip (mirror left/right) }
import * as THREE from 'three';
import * as WAR from './war.js';
import * as BR from './brinks.js';
import * as DR from './dream.js';
import * as AR from './arctic.js';
import * as MD from './medieval.js';
import { Q2 } from './look2.js';

export const INK = '#1F1C33';
const LW = 9;
const R2D = Math.PI / 180;

export function shadeOf(hex, k = 0.78) {
  const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, gg = (n >> 8) & 255, b = n & 255;
  const f = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
  return '#' + ((1 << 24) + (f(r) << 16) + (f(gg) << 8) + f(b)).toString(16).slice(1);
}

// 2026-12 quality pass: soft painted form shading + fine print grain on heads and bodies (?shade2d=0 for the old hard cel shade)
export const SHADE2D = { on: Q2.on && (typeof location === 'undefined' ? '' : location.search).indexOf('shade2d=0') < 0, k: 1 };
export function warmShade(hex, k) {   // shadow colour for skin: darker AND warmer/rosier (grey shadows read as dirt)
  const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, gg = (n >> 8) & 255, b = n & 255, c = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return '#' + c(r * k * 1.04) + c(gg * k * 0.93) + c(b * k * 0.9);
}
export function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a))})`; }
let GRAIN2D = null;
function grainOver(g, x, y, w, h, a) {               // fine paper/cloth grain over what is already drawn (call inside a clip)
  if (!GRAIN2D) { GRAIN2D = document.createElement('canvas'); GRAIN2D.width = GRAIN2D.height = 256; const q = GRAIN2D.getContext('2d'), im = q.createImageData(256, 256);
    for (let i = 0; i < 256 * 256; i++) { const v = Math.random() < 0.5 ? 0 : 255; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 40 + Math.random() * 120; } q.putImageData(im, 0, 0); GRAIN2D._pat = null; }
  g.save(); g.globalAlpha = a; g.globalCompositeOperation = 'overlay'; g.fillStyle = g.createPattern(GRAIN2D, 'repeat'); g.fillRect(x, y, w, h); g.restore();
}

// ---------- the drawing ----------
export function drawToon(g, look = {}, st = {}) {
  const L = { body: '#E8734A', head: '#F7F7FA', hat: 'none', neck: 'none', pattern: 'plain', extra: [], ...look };
  const S = { mood: 'neutral', look: [0, 0], blink: 0, talk: 0, armL: [8, 6], armR: [8, 6], legs: 'stand', phase: 0, lean: 0, bob: 0, squash: 0, ...st };
  g.save();
  g.lineCap = 'round'; g.lineJoin = 'round';
  if (S.flip) { g.translate(512, 0); g.scale(-1, 1); }
  // whole-body lean pivots at the feet
  g.translate(256, 1000); g.rotate((S.lean || 0) * R2D); g.translate(-256, -1000);
  const sit = S.legs === 'sit', jump = S.legs === 'jump';
  const by = (sit ? 210 : 0) + (L.kid ? 190 : 0) + (S.bob || 0) + (jump ? -60 : 0);       // how far the upper body drops (kids: short legs)
  const sq = 1 + (S.squash || 0);
  // body box
  const bx = 256, top = 330 + by, bot = 600 + by * 0.98, bw = 92;     // half width at the hips
  const hipY = bot - 26;
  WAR.back(g, L, S, bx, top, bot);

  // ---- legs (behind the body) ----
  g.strokeStyle = INK; g.lineWidth = 15;
  const shoe = (fx, fy, side) => { if (L.feet && MD.shoe(g, L, fx, fy, side)) return; if (L.boots) return AR.boot(g, L, fx, fy, side); if (L.slippers) return DR.slipper(g, L, fx, fy, side); g.fillStyle = L.shoes || INK; g.beginPath(); g.ellipse(fx + side * 12, fy - 6, L.shoes ? 28 : 20, L.shoes ? 15 : 10, 0, 0, Math.PI * 2); g.fill(); if (L.shoes) { g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); g.fillStyle = '#FFFFFF'; g.fillRect(fx + side * 12 - 24, fy - 2, 48, 6); g.strokeStyle = INK; g.lineWidth = 15; } };
  const leg = (sx, side) => {
    let kx, ky, fx, fy;
    if (sit) {                                           // thighs come toward us (short), shins hang down
      const kx2 = sx + side * 30, ky2 = hipY + 44; fx = sx + side * 34; fy = 1000;
      g.beginPath(); g.moveTo(sx, hipY); g.lineTo(kx2, ky2); g.lineTo(fx, fy); g.stroke();
      shoe(fx, fy, side); return;
    }
    else if (S.legs === 'walk' || S.legs === 'run') {
      const amp = S.legs === 'run' ? 1.0 : 0.55, a = Math.sin(S.phase + (side > 0 ? Math.PI : 0)) * amp;
      const lift = Math.max(0, -Math.cos(S.phase + (side > 0 ? Math.PI : 0))) * (S.legs === 'run' ? 70 : 34);
      kx = sx + a * 22 + side * 6; ky = hipY + 200 - lift * 0.6; fx = sx + a * 34 + side * 8; fy = 1000 - lift;
    } else if (jump) { kx = sx + side * 40; ky = hipY + 170; fx = sx + side * 18; fy = 940; }
    else { kx = sx + side * 4; ky = hipY + 210; fx = sx + side * 10; fy = 1000; }
    g.beginPath(); g.moveTo(sx, hipY); g.quadraticCurveTo(kx, ky, fx, fy); g.stroke();
    { const hc = MD.hose(g, L, side); if (hc) { g.lineWidth = 22; g.stroke(); g.strokeStyle = hc; g.lineWidth = 12; g.stroke(); g.strokeStyle = INK; g.lineWidth = 15; } }
    shoe(fx, fy, side);
  };
  leg(bx - 42, -1); leg(bx + 42, 1);
  MD.skirt(g, L, bx, hipY, sit);

  // ---- body (a bean) ----
  const body = new Path2D();
  body.moveTo(bx - 58, top + 10);
  body.bezierCurveTo(bx - 80, top + 40, bx - bw - 6, bot - 120, bx - bw, bot - 50);
  body.bezierCurveTo(bx - bw + 4, bot + 6, bx + bw - 4, bot + 6, bx + bw, bot - 50);
  body.bezierCurveTo(bx + bw + 6, bot - 120, bx + 80, top + 40, bx + 58, top + 10);
  body.bezierCurveTo(bx + 30, top - 8, bx - 30, top - 8, bx - 58, top + 10);
  body.closePath();
  g.fillStyle = L.body; g.fill(body);
  g.save(); g.clip(body);
  drawPattern(g, L, bx, top, bot, bw);
  if (SHADE2D.on) {                                     // soft form shading on the bean body (cloth, not plastic): gradient core shadow + fold + occlusion under the head
    const sc = L.shade || shadeOf(L.body, 0.72);
    let gr = g.createLinearGradient(bx - bw, 0, bx + bw + 10, 0); gr.addColorStop(0, hexA('#FFFFFF', 0.10 * SHADE2D.k)); gr.addColorStop(0.35, hexA('#FFFFFF', 0)); gr.addColorStop(0.62, hexA(sc, 0.0)); gr.addColorStop(1, hexA(sc, 0.85 * SHADE2D.k));
    g.fillStyle = gr; g.fillRect(bx - bw - 20, top - 20, bw * 2 + 40, bot - top + 60);
    gr = g.createLinearGradient(0, top - 10, 0, top + 70); gr.addColorStop(0, hexA(shadeOf(L.body, 0.55), 0.55 * SHADE2D.k)); gr.addColorStop(1, hexA(sc, 0)); g.fillStyle = gr; g.fillRect(bx - bw - 20, top - 20, bw * 2 + 40, 90);
    gr = g.createLinearGradient(0, bot - 70, 0, bot + 6); gr.addColorStop(0, hexA(sc, 0)); gr.addColorStop(1, hexA(sc, 0.3 * SHADE2D.k)); g.fillStyle = gr; g.fillRect(bx - bw - 20, bot - 70, bw * 2 + 40, 80);
    g.strokeStyle = hexA(sc, 0.35 * SHADE2D.k); g.lineWidth = 5; g.beginPath(); g.moveTo(bx + 34, top + 120); g.quadraticCurveTo(bx + 44, (top + bot) / 2, bx + 30, bot - 40); g.stroke();
    g.globalAlpha = 0.22 * SHADE2D.k; g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(bx - 52, top + 96, 12, 54, 0.2, 0, Math.PI * 2); g.fill();
    g.globalAlpha = 1; grainOver(g, bx - bw - 10, top - 10, bw * 2 + 20, bot - top + 30, 0.07 * SHADE2D.k);
  } else {
  g.fillStyle = L.shade || shadeOf(L.body, 0.8); g.globalAlpha = 0.85;
  g.beginPath(); g.ellipse(bx + bw + 40, (top + bot) / 2 + 20, 70, 260, 0, 0, Math.PI * 2); g.fill();
  g.globalAlpha = 0.25; g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(bx - 50, top + 90, 16, 60, 0.2, 0, Math.PI * 2); g.fill(); }
  g.globalAlpha = 1; g.restore();
  g.strokeStyle = INK; g.lineWidth = LW; g.stroke(body);
  drawNeckwear(g, L, bx, top);
  if (L.pin) { const px = bx - 50, py = top + 104, R1 = 28, R0 = 10; g.fillStyle = L.pin; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath();
      for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8 - Math.PI / 2, rr = k % 2 ? R0 : (k % 4 ? R1 * 0.7 : R1); g.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr); } g.closePath(); g.fill(); g.stroke(); }
  drawGear(g, L, S, bx, top, bot);
  WAR.front(g, L, S, bx, top, bot);

  // ---- arms (in front of the body) ----
  const hands = {};
  const arm = (side, [a, e], hold) => {
    const sx = bx + side * 66, sy = top + 46;
    const u = 118, lo = 112;
    const a1 = a * R2D, a2 = (a + e) * R2D;
    const ex = sx + side * Math.sin(a1) * u, ey = sy + Math.cos(a1) * u;
    const hx = ex + side * Math.sin(a2) * lo, hy = ey + Math.cos(a2) * lo;
    g.strokeStyle = INK; g.lineWidth = 14;
    g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(ex, ey, hx, hy); g.stroke();
    if (hold) { g.save(); hold(g, hx, hy, side * (a + e) * R2D, side); g.restore(); }
    if (L.mitts) AR.mitt(g, L, hx, hy, side); else { g.fillStyle = INK; g.beginPath(); g.ellipse(hx, hy, 15, 17, 0, 0, Math.PI * 2); g.fill(); }
    hands[side < 0 ? 'L' : 'R'] = [hx, hy];
  };
  arm(-1, S.armL, S.holdL); arm(1, S.armR, S.holdR);
  BR.after(g, L, S, bx, top, bot);

  // ---- head ----
  const hx = 256, hy = 178 + by * 0.99, r = 138;
  g.save(); g.translate(hx, hy); g.scale(1 + (S.squash || 0) * -0.3, sq); g.translate(-hx, -hy);
  if (L.hat === 'bun') { g.fillStyle = L.hatCol || '#6B4A3A'; g.beginPath(); g.arc(hx + 10, hy - r - 8, 46, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = LW; g.stroke(); }
  const underHat = (fn) => { if (!['fedora70', 'chauffeur', 'guardcap'].includes(L.hat)) return fn(); if (L.mask === 'down') return; g.save(); g.beginPath(); g.rect(hx - 400, hy - r * 0.97 + 30, 800, 800); g.clip(); fn(); g.restore(); };   // hair tucks under the brim
  underHat(() => drawHairBack(g, L, hx, hy, r));
  const head = new Path2D(); head.ellipse(hx, hy, r, r * 0.97, 0, 0, Math.PI * 2);
  g.fillStyle = L.head; g.fill(head);
  g.save(); g.clip(head);
  if (SHADE2D.on) {                                     // soft painted form: light from upper left, core shadow lower right, edge occlusion, warm bounce
    let gr = g.createRadialGradient(hx - r * 0.38, hy - r * 0.42, r * 0.1, hx - r * 0.2, hy - r * 0.2, r * 1.55);
    gr.addColorStop(0, 'rgba(255,255,255,' + 0.10 * SHADE2D.k + ')'); gr.addColorStop(0.42, 'rgba(255,255,255,0)'); gr.addColorStop(0.72, hexA(warmShade(L.head, 0.84), 0.26 * SHADE2D.k)); gr.addColorStop(1, hexA(warmShade(L.head, 0.7), 0.45 * SHADE2D.k));
    g.fillStyle = gr; g.fill(head);
    gr = g.createRadialGradient(hx, hy, r * 0.72, hx, hy, r); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, hexA(warmShade(L.head, 0.75), 0.22 * SHADE2D.k)); g.fillStyle = gr; g.fill(head);
    gr = g.createLinearGradient(0, hy + r * 0.55, 0, hy + r); gr.addColorStop(0, 'rgba(255,170,120,0)'); gr.addColorStop(1, 'rgba(255,170,120,' + 0.16 * SHADE2D.k + ')'); g.fillStyle = gr; g.fill(head);
    grainOver(g, hx - r, hy - r, r * 2, r * 2, 0.05 * SHADE2D.k);
  } else { g.fillStyle = shadeOf(L.head, 0.9); g.beginPath(); g.arc(hx + 52, hy + 44, r, 0, Math.PI * 2); g.rect(hx - 400, hy - 400, 800, 800); g.fill('evenodd'); }
  g.restore();
  g.strokeStyle = INK; g.lineWidth = LW + 1; g.stroke(head);
  drawFace(g, L, S, hx, hy);
  underHat(() => drawHair(g, L, hx, hy, r));
  BR.mask(g, L, S, hx, hy, r); BR.tape(g, L, S, hx, hy);
  drawHat(g, L, hx, hy, r);
  if (L.torch) drawHat(g, { ...L, hat: 'headtorch', hatCol: L.torchCol }, hx, hy + (L.hat === 'beanie' ? 6 : 0), r);
  g.restore();
  g.restore();
  return hands;
}

function drawPattern(g, L, bx, top, bot, bw) {
  if (WAR.pattern(g, L, bx, top, bot, bw)) return;
  if (BR.pattern(g, L, bx, top, bot, bw)) return;
  if (DR.pattern(g, L, bx, top, bot, bw)) return;
  if (AR.pattern(g, L, bx, top, bot, bw)) return;
  if (MD.pattern(g, L, bx, top, bot, bw)) return;
  const pc = L.patCol || shadeOf(L.body, 0.7);
  if (L.pattern === 'check') {
    g.strokeStyle = pc; g.globalAlpha = 0.55; g.lineWidth = 6;
    for (let x = bx - 120; x < bx + 120; x += 34) { g.beginPath(); g.moveTo(x, top - 20); g.lineTo(x, bot + 20); g.stroke(); }
    for (let y = top; y < bot + 20; y += 34) { g.beginPath(); g.moveTo(bx - 130, y); g.lineTo(bx + 130, y); g.stroke(); }
    g.lineWidth = 2; g.globalAlpha = 0.5; g.strokeStyle = L.patCol2 || '#B5372E';
    for (let x = bx - 103; x < bx + 120; x += 68) { g.beginPath(); g.moveTo(x, top - 20); g.lineTo(x, bot + 20); g.stroke(); }
    g.globalAlpha = 1;
  } else if (L.pattern === 'stripes') {
    g.fillStyle = pc; for (let x = bx - 130; x < bx + 130; x += 36) g.fillRect(x, top - 20, 14, bot - top + 40);
  } else if (L.pattern === 'overalls') {
    g.fillStyle = L.patCol || '#3E5FA8';
    g.beginPath(); g.roundRect(bx - 62, top + 110, 124, 110, 14); g.fill(); g.fillRect(bx - 130, top + 190, 260, 200);
    g.strokeStyle = shadeOf(g.fillStyle, 0.75); g.lineWidth = 4; g.setLineDash([8, 7]); g.strokeRect(bx - 48, top + 124, 96, 80); g.setLineDash([]);
    g.fillStyle = L.patCol || '#3E5FA8'; g.fillRect(bx - 58, top, 16, 120); g.fillRect(bx + 42, top, 16, 120);
    g.fillStyle = '#F1C24B'; [[-50, 118], [50, 118]].forEach(([dx, dy]) => { g.beginPath(); g.arc(bx + dx, top + dy, 8, 0, 7); g.fill(); });
  } else if (L.pattern === 'cardigan') {   // cosy open cardigan over a tee, ribbed hem, star pin (sleep-paralysis host)
    const sh = shadeOf(L.body, 0.84); g.fillStyle = L.tee || '#D9774F';
    g.beginPath(); g.moveTo(bx - 40, top - 8); g.lineTo(bx + 40, top - 8); g.lineTo(bx + 18, bot + 20); g.lineTo(bx - 18, bot + 20); g.closePath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 5; [-1, 1].forEach((s2) => { g.beginPath(); g.moveTo(bx + s2 * 40, top - 6); g.lineTo(bx + s2 * 18, bot + 20); g.stroke(); });
    g.strokeStyle = sh; g.lineWidth = 3; for (let x = bx - 132; x < bx + 132; x += 13) { if (Math.abs(x - bx) < 26) continue; g.beginPath(); g.moveTo(x, bot - 40); g.lineTo(x, bot + 10); g.stroke(); }
    g.beginPath(); g.moveTo(bx - 140, bot - 42); g.lineTo(bx - 26, bot - 42); g.moveTo(bx + 26, bot - 42); g.lineTo(bx + 140, bot - 42); g.stroke();
    g.fillStyle = L.btn || '#C9824E'; [150, 200, 250].forEach((dy) => { g.beginPath(); g.arc(bx + 38 - dy * 0.06, top + dy - 30, 7, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke(); });
    g.strokeStyle = sh; g.lineWidth = 4; g.beginPath(); g.roundRect(bx + 52, top + 170, 56, 50, [4, 4, 12, 12]); g.stroke();
  } else if (L.pattern === 'pyjamas') {   // striped pyjama top with a collar and piping
    g.fillStyle = L.patCol || shadeOf(L.body, 0.8); for (let x = bx - 130; x < bx + 130; x += 34) g.fillRect(x, top - 20, 12, bot - top + 40);
    g.fillStyle = L.pipe || '#F4F1EA'; g.fillRect(bx - 4, top + 40, 8, bot - top - 20);
    g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = L.collar || L.pipe || '#F4F1EA';
    [-1, 1].forEach((s2) => { g.beginPath(); g.moveTo(bx, top + 44); g.lineTo(bx + s2 * 60, top - 6); g.lineTo(bx + s2 * 74, top + 34); g.closePath(); g.fill(); g.stroke(); });
    g.fillStyle = '#F4F1EA'; [110, 170, 230].forEach((dy) => { g.beginPath(); g.arc(bx + 14, top + dy, 6, 0, 7); g.fill(); });
  } else if (L.pattern === 'vest') {
    g.fillStyle = L.patCol || '#3B3346';
    g.beginPath(); g.moveTo(bx - 140, top - 10); g.lineTo(bx - 8, top + 120); g.lineTo(bx - 8, bot + 20); g.lineTo(bx - 140, bot + 20); g.fill();
    g.beginPath(); g.moveTo(bx + 140, top - 10); g.lineTo(bx + 8, top + 120); g.lineTo(bx + 8, bot + 20); g.lineTo(bx + 140, bot + 20); g.fill();
    g.fillStyle = '#E9C46A'; [150, 195, 240].forEach((dy) => { g.beginPath(); g.arc(bx + 26, top + dy, 6, 0, 7); g.fill(); });
  } else if (L.pattern === 'stamps' || L.stamps) {
    const n = L.stamps ?? 6; const spots = [[-50, 70, -0.2], [30, 60, 0.15], [-10, 140, 0.05], [50, 150, -0.12], [-60, 180, 0.18], [10, 215, -0.1], [-30, 100, 0.3], [60, 105, 0.08], [20, 175, 0.25], [-45, 240, -0.05]];
    spots.slice(0, n).forEach(([dx, dy, r], i) => { g.save(); g.translate(bx + dx, top + dy); g.rotate(r); const cols = ['#D8343F', '#3C6FB6', '#2E8A5A', '#E2B33C', '#8C6FC9']; g.fillStyle = '#FFFDF4'; g.strokeStyle = INK; g.lineWidth = 3;
      g.beginPath(); g.rect(-22, -27, 44, 54); g.fill(); g.stroke(); g.fillStyle = cols[i % 5]; g.fillRect(-15, -20, 30, 32); g.fillStyle = '#FFFDF4'; g.font = '900 13px Inter'; g.textAlign = 'center'; g.fillText(i % 2 ? '5¢' : '2¢', 0, 22);
      g.beginPath(); g.arc(0, -6, 8, 0, 7); g.fill(); g.restore(); });
  } else if (L.pattern === 'suit') {
    g.fillStyle = L.shirt || '#F4F1EA'; g.beginPath(); g.moveTo(bx - 46, top - 6); g.lineTo(bx + 46, top - 6); g.lineTo(bx + 6, top + 190); g.lineTo(bx - 6, top + 190); g.closePath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = shadeOf(L.body, 0.72);
    [-1, 1].forEach((s2) => { g.beginPath(); g.moveTo(bx + s2 * 50, top - 4); g.lineTo(bx + s2 * 8, top + 196); g.lineTo(bx + s2 * 40, top + 120); g.lineTo(bx + s2 * 70, top + 70); g.closePath(); g.fill(); g.stroke(); });
    g.fillStyle = '#C9C2B5'; [230, 275].forEach((dy) => { g.beginPath(); g.arc(bx, top + dy, 7, 0, 7); g.fill(); });
    g.fillStyle = L.pocket || '#F4F1EA'; g.beginPath(); g.moveTo(bx - 78, top + 120); g.lineTo(bx - 50, top + 112); g.lineTo(bx - 56, top + 126); g.closePath(); g.fill();
  } else if (L.pattern === 'hoodie') {
    const hc = shadeOf(L.body, 0.82); g.fillStyle = hc; g.strokeStyle = INK; g.lineWidth = 5;
    g.beginPath(); g.moveTo(bx - 76, top + 6); g.quadraticCurveTo(bx, top + 80, bx + 76, top + 6); g.quadraticCurveTo(bx, top + 40, bx - 76, top + 6); g.fill(); g.stroke();
    g.strokeStyle = L.strings || '#F4F1EA'; g.lineWidth = 6; [-1, 1].forEach((s2) => { g.beginPath(); g.moveTo(bx + s2 * 16, top + 48); g.lineTo(bx + s2 * 20, top + 120); g.stroke(); g.fillStyle = L.strings || '#F4F1EA'; g.beginPath(); g.arc(bx + s2 * 20, top + 124, 6, 0, 7); g.fill(); });
    g.fillStyle = hc; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(bx - 66, top + 190, 132, 70, [6, 6, 22, 22]); g.fill(); g.stroke();
    if (L.logo) { g.fillStyle = L.logo; g.beginPath(); g.moveTo(bx, top + 130); g.lineTo(bx + 22, top + 150); g.lineTo(bx, top + 170); g.lineTo(bx - 22, top + 150); g.closePath(); g.fill(); g.stroke(); }
  } else if (L.pattern === 'bomber') {
    g.fillStyle = L.patCol || '#E8A33A'; g.fillRect(bx - 4, top - 10, 8, bot - top + 30);
    g.fillStyle = shadeOf(L.body, 0.7); g.fillRect(bx - 140, bot - 46, 280, 40);
    g.strokeStyle = shadeOf(L.body, 0.6); g.lineWidth = 4; g.beginPath(); g.moveTo(bx - 70, top + 150); g.lineTo(bx - 30, top + 150); g.moveTo(bx + 30, top + 150); g.lineTo(bx + 70, top + 150); g.stroke();
    g.fillStyle = L.tee || '#F4F1EA'; g.beginPath(); g.moveTo(bx - 34, top - 4); g.lineTo(bx + 34, top - 4); g.lineTo(bx, top + 60); g.closePath(); g.fill();
  } else if (L.pattern === 'puffer') {
    g.strokeStyle = shadeOf(L.body, 0.7); g.lineWidth = 6; for (let y = top + 50; y < bot; y += 56) { g.beginPath(); g.moveTo(bx - 140, y); g.quadraticCurveTo(bx, y + 14, bx + 140, y); g.stroke(); }
    g.fillStyle = '#C9C2B5'; g.fillRect(bx - 3, top, 6, bot - top);
  } else if (L.pattern === 'workjacket') {                 // heist night: dark canvas work jacket, zip, chest pockets, roll-neck under
    const sh = shadeOf(L.body, 0.72), hi = shadeOf(L.body, 1.25);
    g.fillStyle = L.tee || '#1C1E26'; g.beginPath(); g.moveTo(bx - 40, top - 6); g.lineTo(bx + 40, top - 6); g.lineTo(bx + 22, top + 40); g.lineTo(bx - 22, top + 40); g.closePath(); g.fill();
    g.strokeStyle = shadeOf(L.tee || '#1C1E26', 1.6); g.lineWidth = 3; [6, 16, 26].forEach((dy) => { g.beginPath(); g.moveTo(bx - 34 + dy * 0.4, top + dy); g.lineTo(bx + 34 - dy * 0.4, top + dy); g.stroke(); });
    g.fillStyle = sh; g.fillRect(bx - 6, top + 30, 12, bot - top);
    g.fillStyle = '#B9BEC8'; g.fillRect(bx - 2, top + 30, 4, bot - top); g.fillStyle = '#C9CED6'; g.beginPath(); g.roundRect(bx - 7, top + 44, 14, 22, 3); g.fill();
    g.strokeStyle = INK; g.lineWidth = 4;
    [-1, 1].forEach((s2) => { g.fillStyle = shadeOf(L.body, 0.86); g.beginPath(); g.roundRect(bx + s2 * 52 - 28, top + 96, 56, 62, 6); g.fill(); g.stroke();
      g.fillStyle = sh; g.beginPath(); g.roundRect(bx + s2 * 52 - 30, top + 90, 60, 22, [6, 6, 10, 10]); g.fill(); g.stroke();
      g.fillStyle = '#C9CED6'; g.beginPath(); g.arc(bx + s2 * 52, top + 106, 4, 0, 7); g.fill();
      g.strokeStyle = hi; g.lineWidth = 3; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(bx + s2 * 12, top + 60); g.lineTo(bx + s2 * 12, bot); g.stroke(); g.setLineDash([]); g.strokeStyle = INK; g.lineWidth = 4; });
    g.fillStyle = sh; g.fillRect(bx - 140, bot - 44, 280, 38); g.strokeStyle = shadeOf(L.body, 0.55); g.lineWidth = 3; for (let x = bx - 130; x < bx + 130; x += 10) { g.beginPath(); g.moveTo(x, bot - 42); g.lineTo(x, bot - 8); g.stroke(); }
    g.fillStyle = sh; [-1, 1].forEach((s2) => { g.beginPath(); g.moveTo(bx + s2 * 40, top - 8); g.lineTo(bx + s2 * 74, top + 4); g.lineTo(bx + s2 * 30, top + 46); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); });
  } else if (L.pattern === 'apron') {
    g.fillStyle = L.patCol || '#F4EFE4'; g.beginPath(); g.roundRect(bx - 70, top + 90, 140, bot - top, 18); g.fill();
    g.strokeStyle = shadeOf(L.patCol || '#F4EFE4', 0.8); g.lineWidth = 4; g.beginPath(); g.roundRect(bx - 40, top + 190, 80, 60, 8); g.stroke();
  }
}

function drawGear(g, L, S, bx, top, bot) {
  g.strokeStyle = INK; g.lineWidth = 5;
  if (S.chute) {                       // parachute harness: two olive straps + chest buckle, pack peeking out on both sides
    g.fillStyle = '#6E7B4A'; [-1, 1].forEach((s2) => { g.beginPath(); g.roundRect(bx + s2 * (bx > 0 ? 96 : 96) - 22, top + 40, 44, 200, 12); g.fill(); g.stroke(); });
    [-1, 1].forEach((s2) => { g.beginPath(); g.moveTo(bx + s2 * 60, top + 6); g.lineTo(bx + s2 * 30, bot - 20); g.lineTo(bx + s2 * 46, bot - 20); g.lineTo(bx + s2 * 76, top + 10); g.closePath(); g.fill(); g.stroke(); });
    g.fillStyle = '#C9C2B5'; g.beginPath(); g.roundRect(bx - 26, top + 120, 52, 26, 6); g.fill(); g.stroke();
  }
  if (S.moneybag) {                    // canvas sack of cash tied at the belly
    const y = bot - 70; g.fillStyle = '#C9B48A';
    g.beginPath(); g.moveTo(bx - 30, y - 70); g.bezierCurveTo(bx - 100, y - 40, bx - 100, y + 60, bx, y + 64); g.bezierCurveTo(bx + 100, y + 60, bx + 100, y - 40, bx + 30, y - 70); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#A8925F'; g.beginPath(); g.ellipse(bx, y - 72, 34, 12, 0, 0, 7); g.fill(); g.stroke();
    g.strokeStyle = '#7A5A2A'; g.lineWidth = 8; g.beginPath(); g.moveTo(bx - 140, y - 90); g.lineTo(bx - 30, y - 74); g.moveTo(bx + 30, y - 74); g.lineTo(bx + 140, y - 90); g.stroke();
    g.fillStyle = '#2E6B3A'; g.font = '900 64px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$', bx, y + 6);
    if (S.bills) for (let i = 0; i < 3; i++) { g.save(); g.translate(bx - 40 + i * 40, y - 90 - i * 6); g.rotate(-0.4 + i * 0.4); g.fillStyle = '#9ED39A'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.roundRect(-24, -14, 48, 28, 4); g.fill(); g.stroke(); g.restore(); }
  }
}

function drawNeckwear(g, L, bx, top) {
  if (AR.neck(g, L, bx, top)) return;
  if (MD.neck(g, L, bx, top)) return;
  const c = L.neckCol || '#D8343F';
  g.strokeStyle = INK; g.lineWidth = 6;
  if (L.neck === 'bowtie') {
    const y = top + 24, bt = new Path2D();
    bt.moveTo(bx, y); bt.bezierCurveTo(bx - 30, y - 30, bx - 64, y - 26, bx - 62, y); bt.bezierCurveTo(bx - 64, y + 26, bx - 30, y + 30, bx, y);
    bt.bezierCurveTo(bx + 30, y - 30, bx + 64, y - 26, bx + 62, y); bt.bezierCurveTo(bx + 64, y + 26, bx + 30, y + 30, bx, y);
    g.fillStyle = c; g.fill(bt);
    if (L.dots) { g.save(); g.clip(bt); g.fillStyle = '#FFFFFF'; for (let i = -3; i <= 3; i++) for (let j = -1; j <= 1; j++) { g.beginPath(); g.arc(bx + i * 18 + (j & 1) * 9, y + j * 15, 4.5, 0, 7); g.fill(); } g.restore(); }
    g.stroke(bt); g.fillStyle = shadeOf(c, 0.75); g.beginPath(); g.roundRect(bx - 13, y - 13, 26, 26, 6); g.fill(); g.stroke();
  } else if (L.neck === 'tie') {
    g.fillStyle = c; g.beginPath(); g.moveTo(bx - 14, top + 10); g.lineTo(bx + 14, top + 10); g.lineTo(bx + 20, top + 140); g.lineTo(bx, top + 170); g.lineTo(bx - 20, top + 140); g.closePath(); g.fill(); g.stroke();
  } else if (L.neck === 'cliptie') {
    g.fillStyle = c; g.beginPath(); g.moveTo(bx - 16, top + 4); g.lineTo(bx + 16, top + 4); g.lineTo(bx + 9, top + 24); g.lineTo(bx - 9, top + 24); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(bx - 9, top + 24); g.lineTo(bx + 9, top + 24); g.lineTo(bx + 18, top + 150); g.lineTo(bx, top + 176); g.lineTo(bx - 18, top + 150); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#E6D28A'; g.fillRect(bx - 22, top + 92, 44, 8); g.lineWidth = 3; g.strokeRect(bx - 22, top + 92, 44, 8);
  } else if (L.neck === 'scarf') {
    g.fillStyle = c; g.beginPath(); g.moveTo(bx + 20, top + 20); g.lineTo(bx + 58, top + 130); g.lineTo(bx + 24, top + 138); g.lineTo(bx + 6, top + 26); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(bx - 70, top + 4); g.quadraticCurveTo(bx, top + 44, bx + 70, top + 4); g.lineTo(bx + 66, top + 34); g.quadraticCurveTo(bx, top + 76, bx - 66, top + 34); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = shadeOf(c, 0.75); g.lineWidth = 4; g.beginPath(); g.moveTo(bx - 50, top + 26); g.quadraticCurveTo(bx, top + 56, bx + 50, top + 26); g.stroke();
  } else if (L.neck === 'collar') {
    g.fillStyle = '#FFFFFF';
    [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(bx, top + 18); g.lineTo(bx + s * 56, top + 2); g.lineTo(bx + s * 40, top + 46); g.closePath(); g.fill(); g.stroke(); });
  }
}

function eye(g, x, y, S, side, L) {
  const [lx, ly] = S.look; const m = S.mood; const bl = S.blink || 0;
  g.fillStyle = INK; g.strokeStyle = INK;
  if (m === 'happy' || m === 'laugh' || (m === 'proud' && side > 0 && false)) {
    g.lineWidth = 10; g.beginPath(); g.arc(x, y + 10, 20, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); return;
  }
  if (m === 'dizzy') { g.lineWidth = 6; g.beginPath(); for (let a = 0; a < 12; a += 0.3) { const rr = a * 1.6; g.lineTo(x + Math.cos(a * side) * rr, y + Math.sin(a * side) * rr); } g.stroke(); return; }
  if (m === 'angry' && false) return;
  if (m === 'shock') {
    g.fillStyle = '#FFFFFF'; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y, 26, 30, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(x + lx * 8, y + ly * 8, 7, 0, 7); g.fill(); return;
  }
  if (bl > 0.6) { g.lineWidth = 8; g.beginPath(); g.moveTo(x - 14, y + 4); g.quadraticCurveTo(x, y + 10, x + 14, y + 4); g.stroke(); return; }
  // pupil
  const px = x + lx * 9, py = y + ly * 8;
  if (L.face === 'C') { g.fillStyle = '#FFFFFF'; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 26, y + 2); g.quadraticCurveTo(x, y - 26 * (1 - bl), x + 26, y + 2); g.quadraticCurveTo(x, y + 20 * (1 - bl), x - 26, y + 2); g.closePath(); g.fill(); g.stroke(); g.save(); g.clip(); g.fillStyle = INK; g.beginPath(); g.arc(px, py, 14, 0, 7); g.fill(); g.restore(); g.fillStyle = INK; }
  else { g.beginPath(); g.ellipse(px, py, 13, 17 * (1 - bl * 0.6), 0, 0, 7); g.fill(); }
  if (L.face && m !== 'shock') { g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(px + 4, py - 6, 4.2, 0, 7); g.fill(); g.fillStyle = INK; }
  if (m === 'smug' || m === 'tired' || m === 'sly' || m === 'proud') {           // heavy lid over the top half
    g.fillStyle = L.head; g.fillRect(x - 24, y - 28, 48, 26 + (m === 'tired' ? 6 : 0));
    g.lineWidth = 7; g.beginPath(); g.moveTo(x - 20, y - 2 + (m === 'tired' ? 6 : 0)); g.lineTo(x + 20, y - 2 + (m === 'tired' ? 6 : 0)); g.stroke();
  }
  if (m === 'sad' || m === 'worried') { g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(px - 3, py - 5, 3.5, 0, 7); g.fill(); }
}

function drawFace(g, L, S, hx, hy) {
  const m = S.mood, ex = 46, ey = hy + 4;
  // eyebrows
  const brow = { neutral: [4, 0], smug: [-8, 10], happy: [8, 0], laugh: [10, 0], shock: [24, 0], worried: [10, -16], angry: [-10, 22],
    sad: [8, -18], sly: [-6, 12], proud: [6, 4], tired: [-2, 0], dizzy: [14, 0] }[m] || [4, 0];
  g.strokeStyle = L.browCol || INK; g.lineWidth = L.extra.includes('bigbrows') ? 22 : 12;
  [-1, 1].forEach((s) => {
    let lift = brow[0], tilt = brow[1] * s;           // tilt > 0: inner end lower (angry)
    if ((m === 'smug' || m === 'sly') && s > 0) { lift = 16; tilt = -4; }
    const y = ey - 44 - lift;
    if (WAR.brow(g, L, S, hx, s, y, tilt, ex)) { /* war faces */ }
    else if (L.face === 'A') {            // signature brush brows: thick at the inner end, tapering into an upward flick
      const x0 = hx + s * (ex - 28), x1 = hx + s * (ex + 36), yi = y + 10 + tilt * 0.5 - 6, yo = y - tilt * 0.5 - 12;
      g.fillStyle = L.browCol || INK; g.beginPath(); g.moveTo(x0, yi - 9); g.quadraticCurveTo(hx + s * ex, y - 8, x1, yo + 2); g.quadraticCurveTo(hx + s * (ex + 8), y + 6, x0, yi + 9); g.closePath(); g.fill();
    } else {
      g.lineWidth = L.face === 'C' ? 9 : (L.extra.includes('bigbrows') ? 22 : 12);
      g.beginPath(); g.moveTo(hx + s * (ex - 26), y + tilt * 0.5); g.quadraticCurveTo(hx + s * ex, y - 7, hx + s * (ex + 26), y - tilt * 0.5);
      g.stroke();
    }
  });
  eye(g, hx - ex, ey, S, -1, L); eye(g, hx + ex, ey, S, 1, L);
  if (L.face && !S.shades && !L.nose) {         // signature bits shared by the face options: a small nose; B adds a beauty mark
    g.strokeStyle = INK; g.lineWidth = 6; g.beginPath();
    if (L.face === 'B') { g.arc(hx + 4, ey + 34, 6, 0.2, Math.PI * 1.2); } else { g.moveTo(hx + 2, ey + 18); g.quadraticCurveTo(hx + 16, ey + 34, hx + 2, ey + 40); }
    g.stroke();
    if (L.face === 'B') { g.fillStyle = INK; g.beginPath(); g.arc(hx + ex + 22, ey + 40, 5.5, 0, 7); g.fill(); }
    if (L.mole === 'jawL') { g.fillStyle = '#3A2A2E'; g.beginPath(); g.arc(hx - 64, hy + 94, 6.5, 0, 7); g.fill(); }
  }
  if (L.extra.includes('glasses')) { g.strokeStyle = INK; g.lineWidth = 5; [-1, 1].forEach((s) => { g.beginPath(); g.arc(hx + s * ex, ey, 30, 0, 7); g.stroke(); }); g.beginPath(); g.moveTo(hx - 16, ey - 4); g.lineTo(hx + 16, ey - 4); g.stroke(); }
  if (L.extra.includes('shades') || S.shades) { g.fillStyle = '#15131F'; g.strokeStyle = INK; g.lineWidth = 6; [-1, 1].forEach((s) => { g.beginPath(); g.roundRect(hx + s * ex - 36, ey - 26, 72, 46, [8, 8, 22, 22]); g.fill(); g.stroke(); g.fillStyle = 'rgba(160,200,255,0.45)'; g.beginPath(); g.moveTo(hx + s * ex - 22, ey - 18); g.lineTo(hx + s * ex - 8, ey - 18); g.lineTo(hx + s * ex - 24, ey + 10); g.closePath(); g.fill(); g.fillStyle = '#15131F'; }); g.beginPath(); g.moveTo(hx - 12, ey - 14); g.lineTo(hx + 12, ey - 14); g.stroke(); }
  if (L.extra.includes('loupe') || S.loupe) {               // jeweller's loupe screwed into the viewer's-right eye
    const lx = hx + ex + 2, ly = ey; g.strokeStyle = INK; g.lineWidth = 6;
    g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.arc(lx + 6, ly + 8, 38, 0, 7); g.fill();
    g.fillStyle = '#23212C'; g.beginPath(); g.arc(lx, ly, 38, 0, 7); g.fill(); g.stroke();
    g.strokeStyle = '#4A4756'; g.lineWidth = 4; for (let a = 0; a < 6.28; a += 0.35) { g.beginPath(); g.moveTo(lx + Math.cos(a) * 30, ly + Math.sin(a) * 30); g.lineTo(lx + Math.cos(a) * 36, ly + Math.sin(a) * 36); g.stroke(); }
    g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = '#C9A13B'; g.beginPath(); g.arc(lx, ly, 26, 0, 7); g.fill(); g.stroke();
    const lg = g.createRadialGradient(lx - 6, ly - 6, 2, lx, ly, 22); lg.addColorStop(0, '#E8F6FF'); lg.addColorStop(0.5, '#7FA8C9'); lg.addColorStop(1, '#2E4A66'); g.fillStyle = lg; g.beginPath(); g.arc(lx, ly, 20, 0, 7); g.fill();
    g.fillStyle = INK; g.beginPath(); g.arc(lx + S.look[0] * 5, ly + S.look[1] * 5, 9, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.ellipse(lx - 8, ly - 9, 6, 3.5, -0.6, 0, 7); g.fill();
  }
  if (L.extra.includes('bandaid')) { g.save(); g.translate(hx + 84, ey + 34); g.rotate(-0.5); g.fillStyle = '#F2C49A'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.roundRect(-30, -11, 60, 22, 10); g.fill(); g.stroke(); g.fillStyle = '#E3A97A'; g.fillRect(-10, -9, 20, 18); g.fillStyle = '#C98A64'; [[-5, -4], [5, -4], [-5, 4], [5, 4]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 2, 0, 7); g.fill(); }); g.restore(); }
  if (L.extra.includes('stubble')) { g.fillStyle = 'rgba(60,50,70,0.35)'; for (let i = 0; i < 60; i++) { const a = Math.PI * (0.15 + 0.7 * ((i * 37) % 60) / 60), rr = 112 + ((i * 13) % 20); g.beginPath(); g.arc(hx + Math.cos(a) * rr * 0.9, hy + Math.sin(a) * rr * 0.92, 3, 0, 7); g.fill(); } }
  if (L.extra.includes('monocle')) { g.strokeStyle = '#C9A13B'; g.lineWidth = 5; g.beginPath(); g.arc(hx + ex, ey, 30, 0, 7); g.stroke(); g.beginPath(); g.moveTo(hx + ex + 22, ey + 22); g.quadraticCurveTo(hx + ex + 40, ey + 90, hx + ex + 10, ey + 140); g.stroke(); }
  if (L.extra.includes('blush') || m === 'laugh' || m === 'proud') { g.fillStyle = 'rgba(240,120,130,0.35)'; [-1, 1].forEach((s) => { g.beginPath(); g.ellipse(hx + s * 78, ey + 40, 22, 12, 0, 0, 7); g.fill(); }); }
  if (L.extra.includes('freckles')) { g.fillStyle = '#C98A64'; [-1, 1].forEach((s) => [[0, 0], [12, 8], [-10, 10]].forEach(([dx, dy]) => { g.beginPath(); g.arc(hx + s * (74 + dx), ey + 36 + dy, 3.5, 0, 7); g.fill(); })); }
  // mouth
  const my = ey + 62, t = S.talk || 0;
  g.strokeStyle = INK; g.fillStyle = INK; g.lineWidth = 8;
  const openMouth = (w, h, tongue = true) => {
    g.beginPath(); g.ellipse(hx, my + h * 0.3, w, Math.max(4, h), 0, 0, 7); g.fillStyle = '#3A1A2A'; g.fill(); g.stroke();
    if (tongue && h > 12) { g.save(); g.clip(); g.fillStyle = '#E2697A'; g.beginPath(); g.ellipse(hx, my + h * 1.1, w * 0.7, h * 0.6, 0, 0, 7); g.fill(); g.restore(); }
  };
  if (m === 'shock') openMouth(16, 20 + t * 6);
  else if (m === 'laugh') { g.beginPath(); g.moveTo(hx - 40, my - 6); g.quadraticCurveTo(hx, my - 2, hx + 40, my - 6); g.quadraticCurveTo(hx + 34, my + 52, hx, my + 52); g.quadraticCurveTo(hx - 34, my + 52, hx - 40, my - 6); g.closePath(); g.fillStyle = '#3A1A2A'; g.fill(); g.save(); g.clip(); g.fillStyle = '#E2697A'; g.beginPath(); g.ellipse(hx, my + 50, 24, 18, 0, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.fillRect(hx - 40, my - 10, 80, 12); g.restore(); g.stroke(); }
  else if (t > 0.05) openMouth(14 + t * 10, 6 + t * 18);
  else if (m === 'happy' || m === 'proud') { g.beginPath(); g.moveTo(hx - 28, my); g.quadraticCurveTo(hx, my + 26, hx + 28, my); g.stroke(); }
  else if (m === 'smug' || m === 'sly') { g.beginPath(); g.moveTo(hx - 22, my + 6); g.quadraticCurveTo(hx + 4, my + 16, hx + 24, my - 4); g.stroke(); }
  else if (m === 'worried') { g.beginPath(); g.moveTo(hx - 26, my + 8); g.bezierCurveTo(hx - 12, my - 4, hx + 8, my + 14, hx + 26, my + 2); g.stroke(); }
  else if (m === 'angry') { g.beginPath(); g.moveTo(hx - 30, my + 12); g.quadraticCurveTo(hx, my - 8, hx + 30, my + 12); g.stroke(); g.lineWidth = 5; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(hx - 24, my - 2, 48, 14, 6); g.fill(); g.stroke(); }
  else if (m === 'sad') { g.beginPath(); g.moveTo(hx - 24, my + 12); g.quadraticCurveTo(hx, my - 4, hx + 24, my + 12); g.stroke(); }
  else if (m === 'tired' || m === 'dizzy') { g.beginPath(); g.moveTo(hx - 18, my + 6); g.lineTo(hx + 18, my + 6); g.stroke(); }
  else { g.beginPath(); g.moveTo(hx - 20, my + 2); g.quadraticCurveTo(hx, my + 14, hx + 20, my + 2); g.stroke(); }
  if (L.extra.includes('mustache')) {
    g.fillStyle = L.mustacheCol || '#3A2A22'; g.strokeStyle = INK; g.lineWidth = 4;
    g.beginPath(); g.moveTo(hx, my - 18); g.bezierCurveTo(hx - 20, my - 32, hx - 60, my - 22, hx - 64, my - 2); g.bezierCurveTo(hx - 44, my - 8, hx - 20, my - 4, hx, my - 10);
    g.bezierCurveTo(hx + 20, my - 4, hx + 44, my - 8, hx + 64, my - 2); g.bezierCurveTo(hx + 60, my - 22, hx + 20, my - 32, hx, my - 18); g.fill(); g.stroke();
  }
  if (L.extra.includes('pencil')) { g.save(); g.translate(hx + 132, hy - 50); g.rotate(-0.5); g.fillStyle = '#F2C230'; g.fillRect(-8, -60, 16, 120); g.fillStyle = '#E58A9A'; g.fillRect(-8, -70, 16, 14); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(-8, -70, 16, 130); g.restore(); }
  WAR.face(g, L, S, hx, hy, ex, ey, my);
  if (S.sweat || m === 'worried') { const k = S.sweat ?? 1; g.globalAlpha = Math.min(1, k); g.fillStyle = '#8FD3F4'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); const sx = hx + 104, sy = hy - 70; g.moveTo(sx, sy - 26); g.quadraticCurveTo(sx + 18, sy, sx, sy + 12); g.quadraticCurveTo(sx - 18, sy, sx, sy - 26); g.fill(); g.stroke(); g.globalAlpha = 1; }
  if (S.tears || m === 'sad') { g.fillStyle = '#8FD3F4'; [-1, 1].forEach((s) => { g.beginPath(); g.ellipse(hx + s * (ex + 6), ey + 40, 7, 14, 0, 0, 7); g.fill(); }); }
}

function drawHairBack(g, L, hx, hy, r) {
  if (WAR.hairBack(g, L, hx, hy, r)) return;
  if (L.hair !== 'curtains') return;
  if (L.sweep) {   // soft layered hair: rounded crown, sides fall past the ears and flow back into loose wavy ends
    const c = L.hairCol || '#3A2A22', top = hy - r * 0.97;
    g.fillStyle = shadeOf(c, 0.85); g.strokeStyle = INK; g.lineWidth = LW;
    const side = (k) => { const X = (d) => hx + k * d; return [
      [X(r * 0.7), top - 30, X(r * 1.1), top + 20, X(r * 1.12), hy - 30],
      [X(r * 1.14), hy + 4, X(r * 1.12), hy + 30, X(r * 1.16), hy + 50],
      [X(r * 1.24), hy + 62, X(r * 1.32), hy + 64, X(r * 1.4), hy + 56],      // pointed end flicking out and back
      [X(r * 1.3), hy + 72, X(r * 1.2), hy + 74, X(r * 1.12), hy + 70],
      [X(r * 1.16), hy + 84, X(r * 1.2), hy + 92, X(r * 1.26), hy + 98],      // second, lower wavy end
      [X(r * 1.12), hy + 98, X(r * 1.02), hy + 92, X(r * 0.94), hy + 86]]; };
    g.beginPath(); g.moveTo(hx, top - 22);
    side(1).forEach((q) => g.bezierCurveTo(...q));
    g.lineTo(hx - r * 0.94, hy + 86);
    const Lf = side(-1); const pts = [[hx, top - 22], ...Lf.map((q) => [q[4], q[5]])];
    for (let i = Lf.length - 1; i >= 0; i--) { const q = Lf[i]; g.bezierCurveTo(q[2], q[3], q[0], q[1], pts[i][0], pts[i][1]); }
    g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = shadeOf(c, 1.6); g.lineWidth = 5;
    [-1, 1].forEach((k) => { const X = (d) => hx + k * d;
      g.beginPath(); g.moveTo(X(r * 1.06), hy - 40); g.bezierCurveTo(X(r * 1.1), hy, X(r * 1.14), hy + 34, X(r * 1.32), hy + 58); g.stroke();
      g.beginPath(); g.moveTo(X(r * 1.08), hy + 30); g.bezierCurveTo(X(r * 1.1), hy + 60, X(r * 1.14), hy + 78, X(r * 1.2), hy + 92); g.stroke(); });
    return;
  }
  const c = L.hairCol || '#3A2A22', kL = L.hairLen ?? 1, fl = (L.flow || 0) * kL, top = hy - r * 0.97;
  g.fillStyle = shadeOf(c, 0.85); g.strokeStyle = INK; g.lineWidth = LW;
  g.beginPath(); g.moveTo(hx, top - 20);
  [1, -1].forEach((s2) => {});
  g.bezierCurveTo(hx + r * 1.2, top - 20, hx + r * 1.34, hy - 10, hx + r * 1.24 + fl * 10, hy + 110 * kL);
  g.bezierCurveTo(hx + r * 1.2 + fl * 16, hy + 150 * kL, hx + r * 1.34 + fl * 20, hy + 172 * kL, hx + r * 1.4 + fl * 24, hy + 196 * kL);
  g.bezierCurveTo(hx + r * 1.0 + fl * 50, hy + 190 * kL, hx + r * 0.9 + fl * 30, hy + 170 * kL, hx + r * 0.7, hy + 140 * kL);
  g.lineTo(hx - r * 0.7, hy + 140 * kL);
  g.bezierCurveTo(hx - r * 0.9 + fl * 30, hy + 170 * kL, hx - r * 1.0 + fl * 10, hy + 190 * kL, hx - r * 1.4 + fl * 70, hy + 176 * kL);
  g.bezierCurveTo(hx - r * 1.36 + fl * 30, hy + 170 * kL, hx - r * 1.2 + fl * 20, hy + 150 * kL, hx - r * 1.24 + fl * 10, hy + 110 * kL);
  g.bezierCurveTo(hx - r * 1.34, hy - 10, hx - r * 1.2, top - 20, hx, top - 20);
  g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = shadeOf(c, 1.5); g.lineWidth = 5;
  [-1, 1].forEach((s2) => { g.beginPath(); g.moveTo(hx + s2 * r * 1.1, hy - 20); g.bezierCurveTo(hx + s2 * r * 1.22, hy + 60 * kL, hx + s2 * r * 1.14 + fl * 40, hy + 120 * kL, hx + s2 * r * 1.26 + fl * 24, hy + 176 * kL); g.stroke(); });
}

function drawHair(g, L, hx, hy, r) {
  if (WAR.hair(g, L, hx, hy, r)) return;
  if (!L.hair || L.hair === 'none') return;
  const c = L.hairCol || '#3A2A22', top = hy - r * 0.97; g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = LW;
  if (L.hair === 'slick') {             // slicked back with a side part: volume on top, a combed wave lifting off the forehead, tight sides
    const sh = new Path2D(); const T = top;
    sh.moveTo(hx - r * 0.98, hy - 4);
    sh.bezierCurveTo(hx - r * 1.06, T + 50, hx - r * 0.86, T - 30, hx - r * 0.4, T - 44);          // left side up to the crown
    sh.bezierCurveTo(hx - r * 0.1, T - 58, hx + r * 0.2, T - 62, hx + r * 0.5, T - 46);             // full rounded top
    sh.bezierCurveTo(hx + r * 0.9, T - 26, hx + r * 1.06, T + 50, hx + r * 0.98, hy - 4);           // right side down
    sh.bezierCurveTo(hx + r * 0.92, hy - 40, hx + r * 0.86, T + 80, hx + r * 0.62, T + 70);         // right temple, hairline
    sh.bezierCurveTo(hx + r * 0.46, T + 64, hx + r * 0.36, T + 52, hx + r * 0.3, T + 40);           // the part
    sh.bezierCurveTo(hx + r * 0.1, T + 62, hx - r * 0.3, T + 70, hx - r * 0.62, T + 58);           // combed front wave sweeping left
    sh.bezierCurveTo(hx - r * 0.8, T + 70, hx - r * 0.9, hy - 44, hx - r * 0.98, hy - 4); sh.closePath();
    g.fill(sh); g.save(); g.clip(sh);
    g.strokeStyle = shadeOf(c, 2.0); g.lineWidth = 4; g.globalAlpha = 0.7;
    for (let i = 0; i < 9; i++) { const x0 = hx + r * (0.26 - i * 0.11); g.beginPath(); g.moveTo(x0, T + 58 - Math.abs(i - 4) * 2); g.bezierCurveTo(x0 + 6, T + 20, x0 + 20, T - 14, x0 + 36 + i * 3, T - 46); g.stroke(); }
    for (let i = 0; i < 3; i++) { const x0 = hx + r * (0.42 + i * 0.16); g.beginPath(); g.moveTo(x0, T + 60); g.bezierCurveTo(x0 + 4, T + 20, x0 + 4, T - 10, x0, T - 36); g.stroke(); }
    g.globalAlpha = 0.5; g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(hx - 26, T - 18, 50, 10, -0.18, 0, 7); g.fill(); g.globalAlpha = 1; g.restore();
    g.strokeStyle = INK; g.lineWidth = LW; g.stroke(sh);
    g.lineWidth = 5; g.beginPath(); g.moveTo(hx + r * 0.3, T + 40); g.bezierCurveTo(hx + r * 0.32, T + 10, hx + r * 0.34, T - 20, hx + r * 0.32, T - 48); g.stroke();
    return;
  }
  if (L.hair === 'quiff') {             // swept-up front wave: short sides, tall curl at the front, forehead showing
    g.beginPath(); g.moveTo(hx - r * 0.97, hy - 50);
    g.bezierCurveTo(hx - r * 1.02, top + 30, hx - 90, top - 6, hx - 50, top - 10);
    g.bezierCurveTo(hx - 70, top - 70, hx - 10, top - 120, hx + 70, top - 104);
    g.bezierCurveTo(hx + 130, top - 92, hx + 140, top - 40, hx + 96, top - 30);
    g.bezierCurveTo(hx + 120, top - 8, hx + r * 1.0, top + 50, hx + r * 0.97, hy - 50);
    g.bezierCurveTo(hx + 90, hy - 98, hx + 40, hy - 70, hx + 20, hy - 104);
    g.bezierCurveTo(hx - 10, hy - 80, hx - 60, hy - 100, hx - 80, hy - 92);
    g.bezierCurveTo(hx - 100, hy - 86, hx - 120, hy - 70, hx - r * 0.97, hy - 50);
    g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = shadeOf(c, 0.68); g.lineWidth = 6;
    g.beginPath(); g.moveTo(hx - 30, top + 10); g.bezierCurveTo(hx - 40, top - 50, hx + 10, top - 86, hx + 80, top - 80); g.stroke();
    g.beginPath(); g.moveTo(hx + 30, top + 6); g.bezierCurveTo(hx + 30, top - 30, hx + 70, top - 50, hx + 100, top - 44); g.stroke();
    g.strokeStyle = shadeOf(c, 1.3); g.lineWidth = 8; g.beginPath(); g.moveTo(hx - 40, top - 40); g.bezierCurveTo(hx - 20, top - 84, hx + 20, top - 96, hx + 60, top - 94); g.stroke();
  } else if (L.hair === 'curtains') {   // front: middle part, two swoops off the forehead to the temples
    [-1, 1].forEach((s2) => {
      const X = (dx) => hx + s2 * dx;
      g.beginPath(); g.moveTo(X(2), top - 16);
      if (L.sweep) {   // loose curtain fringe: separate pointed locks from the middle part, forehead showing between them
        const locks = () => {
          g.bezierCurveTo(X(r * 1.16), hy - 24, X(r * 1.14), hy - 2, X(r * 1.08), hy + 14);      // side lock over the temple
          g.bezierCurveTo(X(r * 1.02), hy - 14, X(r * 0.98), hy - 40, X(r * 0.9), hy - 62);      // notch
          g.bezierCurveTo(X(r * 0.86), hy - 48, X(r * 0.8), hy - 40, X(r * 0.72), hy - 34);      // lock 2 tip, falls to the brow
          g.bezierCurveTo(X(r * 0.68), hy - 56, X(r * 0.6), hy - 74, X(r * 0.5), hy - 82);       // notch
          g.bezierCurveTo(X(r * 0.44), hy - 74, X(r * 0.36), hy - 68, X(r * 0.28), hy - 64);     // lock 3 tip
          g.bezierCurveTo(X(r * 0.2), hy - 86, X(r * 0.1), hy - 108, X(-1), top + 18); };          // up to the part
        g.beginPath(); g.moveTo(X(-3), top - 16);
        g.bezierCurveTo(X(r * 0.6), top - 20, X(r * 1.02), top + 18, X(r * 1.1), hy - 50); locks(); g.lineTo(X(-3), top - 16);
        g.closePath(); g.fillStyle = shadeOf(c, 0.85); g.fill(); g.fillStyle = c;
        g.beginPath(); g.moveTo(X(r * 1.1), hy - 50); locks(); g.stroke();                                   // ink only on the lock edges
        g.strokeStyle = shadeOf(c, 1.7); g.lineWidth = 5;
        g.lineCap = 'round';   // strands radiate from the part down into each lock, so it reads as hair, not a cap
        [[1.04, hy - 6, 0.7, top + 6], [0.74, hy - 46, 0.42, top + 30], [0.36, hy - 74, 0.16, top + 46]].forEach(([tx, ty, cx, cy]) => { g.beginPath(); g.moveTo(X(r * 0.04), top + 2); g.quadraticCurveTo(X(r * cx), cy, X(r * tx) - Math.sign(X(1) - hx) * 6, ty - 14); g.stroke(); });
        g.strokeStyle = INK; g.lineWidth = LW; return;
      }
      g.bezierCurveTo(X(80), top - 26, X(r * 1.06), top + 30, X(r * 1.04), hy - 10);
      g.bezierCurveTo(X(r * 1.02), hy + 20, X(r * 0.96), hy + 40, X(r * 0.92), hy + 50);
      g.bezierCurveTo(X(r * 0.86), hy + 10, X(r * 0.8), hy - 40, X(70), hy - 62);
      g.bezierCurveTo(X(40), hy - 70, X(18), hy - 84, X(8), hy - 104);
      g.bezierCurveTo(X(4), top + 30, X(2), top + 10, X(2), top - 16);
      g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = shadeOf(c, 1.7); g.lineWidth = 5;
      g.beginPath(); g.moveTo(X(20), top + 2); g.bezierCurveTo(X(70), top + 6, X(r * 0.92), top + 50, X(r * 0.98), hy + 10); g.stroke();
      g.beginPath(); g.moveTo(X(14), top + 40); g.bezierCurveTo(X(40), hy - 70, X(90), hy - 60, X(r * 0.88), hy + 20); g.stroke();
      g.strokeStyle = INK; g.lineWidth = LW;
    });
  } else if (L.hair === 'spiky') {
    g.beginPath(); g.moveTo(hx - r * 0.95, hy - 20); const n = 7;
    for (let i = 0; i <= n; i++) { const a = Math.PI * (1.08 + 0.84 * i / n), a2 = Math.PI * (1.08 + 0.84 * (i + 0.5) / n); g.lineTo(hx + Math.cos(a) * r * 1.0, hy + Math.sin(a) * r * 1.0); if (i < n) g.lineTo(hx + Math.cos(a2) * r * 1.42, hy + Math.sin(a2) * r * 1.42); }
    g.lineTo(hx + r * 0.95, hy - 20); g.bezierCurveTo(hx + 60, top + 40, hx - 60, top + 40, hx - r * 0.95, hy - 20); g.closePath(); g.fill(); g.stroke();
  } else if (L.hair === 'curly') {
    const pts = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * (1.0 + i / 10); pts.push([hx + Math.cos(a) * r * 1.02, hy - 10 + Math.sin(a) * r * 1.02]); }
    pts.forEach(([x, y], i) => { g.beginPath(); g.arc(x, y, 40 + (i % 2) * 8, 0, 7); g.fill(); g.stroke(); });
    g.beginPath(); g.ellipse(hx, top + 30, r * 0.85, 60, 0, 0, 7); g.fill();
    g.strokeStyle = shadeOf(c, 1.3); g.lineWidth = 5; pts.forEach(([x, y], i) => { if (i % 2) { g.beginPath(); g.arc(x - 6, y - 6, 16, 3.5, 5.5); g.stroke(); } });
  } else if (L.hair === 'mohawk') {
    g.beginPath(); g.moveTo(hx - 34, top + 30); for (let i = 0; i < 5; i++) { const x = hx - 34 + i * 17; g.lineTo(x - 6, top - 70 - (i === 2 ? 26 : i % 2 ? 12 : 0)); g.lineTo(x + 17, top + 10); } g.lineTo(hx + 50, top + 30); g.closePath(); g.fill(); g.stroke();
  }
}

function drawHat(g, L, hx, hy, r) {
  if (WAR.hat(g, L, hx, hy, r)) return;
  if (BR.hat(g, L, hx, hy, r)) return;
  if (DR.hat(g, L, hx, hy, r)) return;
  if (AR.hat(g, L, hx, hy, r)) return;
  if (MD.hat(g, L, hx, hy, r)) return;
  const c = L.hatCol || '#7A5236', top = hy - r * 0.97;
  g.strokeStyle = INK; g.lineWidth = LW; g.fillStyle = c;
  const band = (y, w, col) => { g.fillStyle = col; g.fillRect(hx - w, y - 12, w * 2, 24); g.strokeRect(hx - w, y - 12, w * 2, 24); };
  if (L.hat === 'headtorch') {                            // elastic strap over the hair + a lamp on the forehead
    const y = top + 62; g.lineWidth = 5;
    g.fillStyle = L.hatCol || '#2B2D36'; g.beginPath(); g.moveTo(hx - r * 1.0, y + 18); g.quadraticCurveTo(hx, y - 20, hx + r * 1.0, y + 18); g.lineTo(hx + r * 0.99, y + 42); g.quadraticCurveTo(hx, y + 4, hx - r * 0.99, y + 42); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = shadeOf(L.hatCol || '#2B2D36', 1.8); g.lineWidth = 3; g.beginPath(); g.moveTo(hx - r * 0.9, y + 26); g.quadraticCurveTo(hx, y - 6, hx + r * 0.9, y + 26); g.stroke();
    g.strokeStyle = INK; g.lineWidth = 6; g.fillStyle = '#E8A33A'; g.beginPath(); g.roundRect(hx - 40, y - 26, 80, 54, 14); g.fill(); g.stroke();
    g.fillStyle = shadeOf('#E8A33A', 0.75); g.fillRect(hx - 34, y + 14, 68, 8);
    const on = L.torchOn; g.fillStyle = on ? '#FFF6C8' : '#C9D6E2'; g.beginPath(); g.arc(hx, y, 17, 0, 7); g.fill(); g.lineWidth = 5; g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc(hx - 6, y - 6, 5, 0, 7); g.fill();
    if (on) { const gl = g.createRadialGradient(hx, y, 4, hx, y, 90); gl.addColorStop(0, 'rgba(255,246,200,0.7)'); gl.addColorStop(1, 'rgba(255,246,200,0)'); g.fillStyle = gl; g.beginPath(); g.arc(hx, y, 90, 0, 7); g.fill(); }
    return;
  }
  if (L.hat === 'cap') {                                  // newsboy cap
    g.beginPath(); g.ellipse(hx + 6, top + 34, r * 0.98, 62, -0.05, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = shadeOf(c, 0.75); g.beginPath(); g.ellipse(hx - 24, top + 40, r * 0.78, 22, 0.05, 0, Math.PI); g.fill(); g.stroke();
    g.fillStyle = shadeOf(c, 1.15); g.beginPath(); g.arc(hx + 6, top - 26, 12, 0, 7); g.fill(); g.stroke();
  } else if (L.hat === 'bowler') {
    g.beginPath(); g.ellipse(hx, top + 26, r * 1.02, 22, 0, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(hx, top + 14, r * 0.66, 80, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
    band(top + 4, r * 0.64, L.band || shadeOf(c, 0.6));
  } else if (L.hat === 'boater') {
    g.fillStyle = c; g.beginPath(); g.ellipse(hx, top + 30, r * 1.3, 26, 0, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.roundRect(hx - r * 0.66, top - 46, r * 1.32, 76, [16, 16, 4, 4]); g.fill(); g.stroke();
    band(top + 8, r * 0.66, L.band || '#3C6FB6');
    g.strokeStyle = shadeOf(c, 0.82); g.lineWidth = 3; for (let x = -r * 0.6; x < r * 0.6; x += 16) { g.beginPath(); g.moveTo(hx + x, top - 40); g.lineTo(hx + x + 6, top - 6); g.stroke(); }
  } else if (L.hat === 'beanie') {
    g.beginPath(); g.ellipse(hx, top + 50, r * 0.95, 96, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = shadeOf(c, 0.8); g.beginPath(); g.roundRect(hx - r * 0.98, top + 30, r * 1.96, 40, 18); g.fill(); g.stroke();
    g.fillStyle = L.band || '#F4EFE4'; g.beginPath(); g.arc(hx, top - 52, 22, 0, 7); g.fill(); g.stroke();
  } else if (L.hat === 'visor') {
    g.fillStyle = 'rgba(70,190,120,0.85)'; g.beginPath(); g.moveTo(hx - r * 1.0, top + 70); g.quadraticCurveTo(hx, top + 10, hx + r * 1.0, top + 70); g.lineTo(hx + r * 1.15, top + 98); g.quadraticCurveTo(hx, top + 54, hx - r * 1.15, top + 98); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = c; g.beginPath(); g.moveTo(hx - r * 0.96, top + 64); g.quadraticCurveTo(hx, top + 4, hx + r * 0.96, top + 64); g.lineTo(hx + r * 0.9, top + 80); g.quadraticCurveTo(hx, top + 24, hx - r * 0.9, top + 80); g.closePath(); g.fill(); g.stroke();
  } else if (L.hat === 'tophat') {
    g.beginPath(); g.ellipse(hx, top + 24, r * 1.0, 20, 0, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.roundRect(hx - r * 0.6, top - 140, r * 1.2, 164, 8); g.fill(); g.stroke();
    band(top - 4, r * 0.6, L.band || '#B5372E');
  } else if (L.hat === 'bow') {
    const fx = hx + r * 0.5, fy = top + 26, c2 = L.hatCol || '#D8343F'; g.fillStyle = c2; g.lineWidth = 6;
    [-1, 1].forEach((s2) => { g.beginPath(); g.moveTo(fx, fy); g.bezierCurveTo(fx + s2 * 30, fy - 46, fx + s2 * 66, fy - 30, fx + s2 * 60, fy); g.bezierCurveTo(fx + s2 * 66, fy + 30, fx + s2 * 30, fy + 40, fx, fy); g.fill(); g.stroke(); });
    g.beginPath(); g.arc(fx, fy, 15, 0, 7); g.fill(); g.stroke();
    g.fillStyle = L.hairCol || '#6B4A3A'; [-1, 1].forEach((s2) => { g.beginPath(); g.ellipse(hx + s2 * (r + 4), hy + 10, 22, 50, s2 * -0.2, 0, 7); g.fill(); g.stroke(); });
  } else if (L.hat === 'mailcap') {
    g.fillStyle = c; g.beginPath(); g.roundRect(hx - r * 0.72, top - 40, r * 1.44, 70, [20, 20, 4, 4]); g.fill(); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.ellipse(hx - 10, top + 34, r * 0.82, 18, 0.04, 0, Math.PI); g.fill();
    g.fillStyle = '#E2B33C'; g.beginPath(); g.arc(hx, top - 6, 13, 0, 7); g.fill(); g.lineWidth = 4; g.stroke();
  } else if (L.hat === 'fedora70') {                      // 1970s felt fedora: pinched crown, ribbon band with a side bow, brim dipping at the front
    const dk = shadeOf(c, 0.72), lt = shadeOf(c, 1.35), b = L.band || '#15131F';
    g.fillStyle = dk; g.beginPath(); g.moveTo(hx - r * 1.26, top + 18);                                   // back half of the brim
    g.bezierCurveTo(hx - r * 0.9, top + 2, hx + r * 0.9, top + 2, hx + r * 1.26, top + 18);
    g.bezierCurveTo(hx + r * 0.9, top + 46, hx - r * 0.9, top + 46, hx - r * 1.26, top + 18); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = c; g.beginPath(); g.moveTo(hx - r * 0.74, top + 34);                                     // crown with a centre dent and side pinches
    g.bezierCurveTo(hx - r * 0.8, top - 10, hx - r * 0.74, top - 62, hx - r * 0.5, top - 74);
    g.bezierCurveTo(hx - r * 0.28, top - 82, hx - r * 0.12, top - 64, hx, top - 58);
    g.bezierCurveTo(hx + r * 0.12, top - 64, hx + r * 0.28, top - 82, hx + r * 0.5, top - 74);
    g.bezierCurveTo(hx + r * 0.74, top - 62, hx + r * 0.8, top - 10, hx + r * 0.74, top + 34); g.closePath(); g.fill(); g.stroke();
    g.lineWidth = 5; g.strokeStyle = dk;
    [-1, 1].forEach((s2) => { g.beginPath(); g.moveTo(hx + s2 * r * 0.3, top - 66); g.bezierCurveTo(hx + s2 * r * 0.36, top - 40, hx + s2 * r * 0.42, top - 20, hx + s2 * r * 0.4, top - 4); g.stroke(); });
    g.strokeStyle = lt; g.beginPath(); g.moveTo(hx - r * 0.6, top - 50); g.bezierCurveTo(hx - r * 0.66, top - 20, hx - r * 0.66, top, hx - r * 0.62, top + 8); g.stroke();
    g.strokeStyle = INK; g.lineWidth = LW;
    g.fillStyle = b; g.beginPath(); g.moveTo(hx - r * 0.76, top + 6); g.bezierCurveTo(hx - r * 0.3, top + 14, hx + r * 0.3, top + 14, hx + r * 0.76, top + 6);   // ribbon band
    g.lineTo(hx + r * 0.75, top + 34); g.bezierCurveTo(hx + r * 0.3, top + 42, hx - r * 0.3, top + 42, hx - r * 0.75, top + 34); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(hx + r * 0.5, top + 20); g.lineTo(hx + r * 0.66, top + 8); g.lineTo(hx + r * 0.68, top + 34); g.closePath(); g.fill(); g.stroke();   // side bow
    g.fillStyle = c; g.beginPath(); g.moveTo(hx - r * 1.26, top + 18);                                     // front lip of the brim, dipping over the brow
    g.bezierCurveTo(hx - r * 1.0, top + 38, hx - r * 0.6, top + 40, hx, top + 52);
    g.bezierCurveTo(hx + r * 0.6, top + 40, hx + r * 1.0, top + 38, hx + r * 1.26, top + 18);
    g.bezierCurveTo(hx + r * 0.9, top + 60, hx + r * 0.4, top + 70, hx, top + 72);
    g.bezierCurveTo(hx - r * 0.4, top + 70, hx - r * 0.9, top + 60, hx - r * 1.26, top + 18); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = lt; g.lineWidth = 4; g.beginPath(); g.moveTo(hx - r * 0.9, top + 46); g.bezierCurveTo(hx - r * 0.5, top + 58, hx - r * 0.2, top + 62, hx, top + 63); g.stroke(); g.strokeStyle = INK; g.lineWidth = LW;
  } else if (L.hat === 'fedora') {
    g.beginPath(); g.ellipse(hx, top + 34, r * 1.18, 22, 0, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(hx - r * 0.66, top + 30); g.bezierCurveTo(hx - r * 0.7, top - 60, hx - 30, top - 80, hx, top - 50); g.bezierCurveTo(hx + 30, top - 80, hx + r * 0.7, top - 60, hx + r * 0.66, top + 30); g.closePath(); g.fill(); g.stroke();
    band(top + 14, r * 0.66, L.band || '#1F1C33');
  } else if (L.hat === 'pilot') {
    g.beginPath(); g.roundRect(hx - r * 0.86, top - 40, r * 1.72, 70, [30, 30, 6, 6]); g.fill(); g.stroke();
    band(top + 18, r * 0.84, L.band || '#1F1C33');
    g.fillStyle = INK; g.beginPath(); g.ellipse(hx, top + 40, r * 0.86, 18, 0, 0, Math.PI); g.fill();
    g.fillStyle = '#E2B33C'; g.beginPath(); g.moveTo(hx - 34, top - 8); g.lineTo(hx + 34, top - 8); g.lineTo(hx + 22, top + 4); g.lineTo(hx - 22, top + 4); g.closePath(); g.fill(); g.lineWidth = 3; g.stroke(); g.beginPath(); g.arc(hx, top - 12, 11, 0, 7); g.fill(); g.stroke();
  } else if (L.hat === 'pillbox') {
    g.fillStyle = L.hairCol || '#6B3E26'; g.beginPath(); g.ellipse(hx, hy - 40, r * 1.06, r * 0.82, 0, Math.PI, 0); g.fill(); g.stroke();
    [-1, 1].forEach((s2) => { g.beginPath(); g.ellipse(hx + s2 * (r - 6), hy + 26, 34, 62, s2 * -0.25, 0, 7); g.fill(); g.stroke(); });
    g.fillStyle = c; g.beginPath(); g.roundRect(hx - 64, top - 34, 128, 56, 10); g.fill(); g.stroke();
  } else if (L.hat === 'flower') {
    const fx = hx + r * 0.62, fy = top + 40;
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.fillStyle = L.hatCol || '#F29BB5'; g.beginPath(); g.arc(fx + Math.cos(a) * 18, fy + Math.sin(a) * 18, 14, 0, 7); g.fill(); g.lineWidth = 4; g.stroke(); }
    g.fillStyle = '#F6C945'; g.beginPath(); g.arc(fx, fy, 11, 0, 7); g.fill(); g.stroke();
  }
}

// ---------- props held in a hand: (g, x, y, angle, side) ----------
export const PROPS = {
  briefcase: (open = 0) => (g, x, y) => { g.save(); g.translate(x, y + 30); g.strokeStyle = INK; g.lineWidth = 6;
    g.fillStyle = '#5A3A26'; g.beginPath(); g.roundRect(-80, 0, 160, 110, 10); g.fill(); g.stroke();
    g.fillStyle = '#3E2818'; g.beginPath(); g.roundRect(-26, -24, 52, 30, 10); g.stroke();
    g.fillStyle = '#C9A13B'; [-50, 50].forEach((dx) => g.fillRect(dx - 8, 8, 16, 12)); g.restore(); },
  drink: (g, x, y) => { g.save(); g.translate(x, y - 30); g.fillStyle = 'rgba(220,240,255,0.6)'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-26, -50); g.lineTo(26, -50); g.lineTo(20, 30); g.lineTo(-20, 30); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#C8823A'; g.beginPath(); g.moveTo(-23, -20); g.lineTo(23, -20); g.lineTo(20, 26); g.lineTo(-20, 26); g.closePath(); g.fill(); g.fillStyle = '#EAF6FF'; g.fillRect(-12, -30, 14, 14); g.fillRect(4, -16, 12, 12); g.restore(); },
  note: (g, x, y) => { g.save(); g.translate(x + 10, y - 30); g.rotate(-0.25); g.fillStyle = '#FFFDF4'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.rect(-44, -30, 88, 60); g.fill(); g.stroke(); g.strokeStyle = '#9B958A'; g.lineWidth = 3; [-12, 2, 16].forEach((yy) => { g.beginPath(); g.moveTo(-32, yy); g.lineTo(30, yy); g.stroke(); }); g.restore(); },
  shovel: (g, x, y) => { g.save(); g.translate(x, y); g.rotate(0.5); g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = '#D8343F'; g.fillRect(-6, -10, 12, 150); g.strokeRect(-6, -10, 12, 150); g.fillStyle = '#C9CED6'; g.beginPath(); g.moveTo(-34, 140); g.lineTo(34, 140); g.quadraticCurveTo(30, 210, 0, 226); g.quadraticCurveTo(-30, 210, -34, 140); g.fill(); g.stroke(); g.restore(); },
  bundle: (g, x, y) => { g.save(); g.translate(x, y - 40); g.rotate(-0.15); g.strokeStyle = INK; g.lineWidth = 5; for (let i = 0; i < 3; i++) { g.fillStyle = ['#8FA885', '#7E9877', '#9AB08E'][i]; g.beginPath(); g.roundRect(-70, -26 - i * 14, 140, 34, 6); g.fill(); g.stroke(); }
    g.fillStyle = '#6E5A3A'; [[-40, -40], [30, -30], [0, -10], [50, -50]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 9, 0, 7); g.fill(); }); g.fillStyle = '#E9D7A5'; g.fillRect(-12, -60, 24, 70); g.strokeRect(-12, -60, 24, 70); g.restore(); },
  magnifier: (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.4); g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(0, 10); g.lineTo(0, -70); g.stroke(); g.fillStyle = 'rgba(180,220,255,0.5)'; g.lineWidth = 9; g.strokeStyle = '#C9A13B'; g.beginPath(); g.arc(0, -120, 50, 0, 7); g.fill(); g.stroke(); g.restore(); },
  parcels: (g, x, y) => { [[0, 0, 150, 90], [10, -88, 120, 80], [-6, -160, 96, 64]].forEach(([dx, dy, w, h], i) => { g.fillStyle = ['#C8935A', '#B9844E', '#D3A26A'][i]; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.rect(x - w / 2 + dx - 40, y - h + dy, w, h); g.fill(); g.stroke(); g.fillStyle = '#E9D7A5'; g.fillRect(x + dx - 46, y - h + dy, 12, h); g.fillStyle = '#D8343F'; g.fillRect(x + dx + w / 2 - 70, y - h + dy + 10, 18, 22); }); },
  book: (title = 'RULES', open = 0) => (g, x, y) => { g.save(); g.translate(x, y - 70); g.strokeStyle = INK; g.lineWidth = 6;
    if (open > 0.5) { g.fillStyle = '#F4EFE4'; g.beginPath(); g.rect(-110, -70, 110, 140); g.rect(0, -70, 110, 140); g.fill(); g.stroke(); g.fillStyle = '#9B958A'; for (let i = 0; i < 6; i++) { g.fillRect(-96, -50 + i * 20, 82, 6); g.fillRect(14, -50 + i * 20, 82, 6); } }
    else { g.fillStyle = '#8A2E2E'; g.beginPath(); g.roundRect(-80, -100, 160, 200, 8); g.fill(); g.stroke(); g.fillStyle = '#E2B33C'; g.font = '900 30px Inter'; g.textAlign = 'center'; g.fillText(title, 0, -20); g.fillRect(-50, 10, 100, 6); }
    g.restore(); },
  ticket: (g, x, y) => { g.save(); g.translate(x + 10, y - 40); g.rotate(-0.2); g.fillStyle = '#F2D37A'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(-70, -40, 140, 80, 6); g.fill(); g.stroke(); g.fillStyle = INK; g.font = '900 24px Inter'; g.textAlign = 'center'; g.fillText('TICKET', 0, -4); g.font = '900 30px Inter'; g.fillStyle = '#B5372E'; g.fillText('$$$', 0, 30); g.restore(); },
  purse: (g, x, y) => { g.fillStyle = '#7A5236'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y - 30, 44, 34, 0, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#C9A13B'; g.beginPath(); g.moveTo(x - 30, y - 56); g.lineTo(x + 30, y - 56); g.stroke(); g.fillStyle = '#C9C2B5'; g.beginPath(); g.arc(x + 30, y - 6, 4, 0, 7); g.fill(); },
  letters: (g, x, y) => { for (let i = 0; i < 3; i++) { g.save(); g.translate(x - 10 + i * 10, y - 40 - i * 8); g.rotate(-0.3 + i * 0.2); g.fillStyle = i === 1 ? '#F2E6CF' : '#FFFDF4'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.rect(-50, -30, 100, 60); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-50, -30); g.lineTo(0, 6); g.lineTo(50, -30); g.stroke(); g.fillStyle = '#D8343F'; g.fillRect(28, -24, 14, 16); g.restore(); } },
  rubberStamp: (g, x, y) => { g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = '#7A5236'; g.beginPath(); g.roundRect(x - 14, y - 90, 28, 60, 8); g.fill(); g.stroke(); g.fillStyle = '#B5372E'; g.beginPath(); g.roundRect(x - 40, y - 34, 80, 28, 4); g.fill(); g.stroke(); g.fillStyle = '#7A5236'; g.beginPath(); g.arc(x, y - 100, 20, 0, 7); g.fill(); g.stroke(); },
  stamp: (g, x, y) => { g.save(); g.translate(x, y - 40); g.fillStyle = '#FFFDF4'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.rect(-24, -30, 48, 60); g.fill(); g.stroke(); g.fillStyle = '#D8343F'; g.fillRect(-16, -22, 32, 36); g.restore(); },
  cash: (n = 1) => (g, x, y) => { for (let i = 0; i < n; i++) bill(g, x - 30, y - 34 - i * 12, 0.06 * (i % 2 ? -1 : 1)); },
  bill: (g, x, y) => bill(g, x - 10, y - 50, -0.5),
  stack: (g, x, y) => { for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#7FBF7A' : '#8FD08A'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(x - 60, y - 40 - i * 16, 120, 18, 4); g.fill(); g.stroke(); } g.fillStyle = '#E9D7A5'; g.fillRect(x - 12, y - 120, 24, 82); g.strokeRect(x - 12, y - 120, 24, 82); },
  paper: (text = 'NEWS') => (g, x, y) => { g.save(); g.translate(x, y - 70); g.rotate(-0.08); g.fillStyle = '#F2EDE0'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.rect(-70, -90, 140, 180); g.fill(); g.stroke(); g.fillStyle = INK; g.font = '900 30px Inter'; g.textAlign = 'center'; g.fillText(text, 0, -50); g.fillStyle = '#9B958A'; for (let i = 0; i < 6; i++) g.fillRect(-56, -26 + i * 18, i === 2 ? 60 : 112, 7); g.restore(); },
  mirror: (g, x, y) => { g.strokeStyle = '#B8862F'; g.lineWidth = 12; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 60); g.stroke(); g.fillStyle = '#E6B850'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(x, y - 110, 54, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#BFE6F5'; g.beginPath(); g.arc(x, y - 110, 40, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.ellipse(x - 14, y - 124, 9, 18, 0.6, 0, 7); g.fill(); },
  cup: (g, x, y) => { g.fillStyle = '#F4EFE4'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(x - 30, y - 70, 60, 70, [4, 4, 14, 14]); g.fill(); g.stroke(); g.beginPath(); g.arc(x + 34, y - 36, 16, -1.4, 1.4); g.stroke(); g.fillStyle = '#7A4A2A'; g.fillRect(x - 24, y - 64, 48, 10); },
  key: (g, x, y) => { g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = '#E6B850'; g.beginPath(); g.arc(x, y - 60, 22, 0, 7); g.fill(); g.stroke(); g.fillRect(x - 5, y - 40, 10, 50); g.strokeRect(x - 5, y - 40, 10, 50); },
  sign: (text = 'SALE', col = '#F2EDE0') => (g, x, y) => { g.strokeStyle = INK; g.lineWidth = 6; g.fillStyle = '#9A6A43'; g.fillRect(x - 6, y - 150, 12, 160); g.strokeRect(x - 6, y - 150, 12, 160); g.fillStyle = col; g.beginPath(); g.roundRect(x - 100, y - 250, 200, 110, 10); g.fill(); g.stroke(); g.fillStyle = INK; g.font = '900 44px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, x, y - 194); },
};
function bill(g, x, y, rot) {
  g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#9ED39A'; g.strokeStyle = INK; g.lineWidth = 5;
  g.beginPath(); g.roundRect(-10, -26, 100, 52, 6); g.fill(); g.stroke();
  g.strokeStyle = '#4F8F55'; g.lineWidth = 3; g.beginPath(); g.roundRect(-2, -18, 84, 36, 4); g.stroke();
  g.fillStyle = '#4F8F55'; g.beginPath(); g.arc(40, 0, 11, 0, 7); g.fill(); g.restore();
}

// ---------- the 3D cut-out ----------
let shadowTex = null;
function blobTex() {
  if (shadowTex) return shadowTex;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(30,20,40,0.75)'); gr.addColorStop(0.6, 'rgba(30,20,40,0.25)'); gr.addColorStop(1, 'rgba(30,20,40,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); shadowTex = new THREE.CanvasTexture(c); return shadowTex;
}

// ---------- lit cut-outs (2026-12 quality pass) ----------
// The cut-out is still a flat drawing, but it now takes the scene's light like the world around it: every enclosed
// part (head, body, hat, hands) is "inflated" into a soft pillow from the drawing itself (alpha + ink lines, read at a
// blurred mip level), so the key light wraps round the head, rim lights catch the edges, props cast shadows onto
// the character, and night scenes really darken it. A share of the drawing stays self-lit so colours never go muddy.
// TOON_LIT.on = false (or ?toonlit=0) gives the old flat, unlit look.
const QL = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
export const TOON_LIT = { on: Q2.on && QL.get('toonlit') !== '0', selfLit: 0.62, diffuse: 0.5, inflate: 7.0, inflateFine: 0, rough: 0.62, receiveShadow: true };
for (const k of ['selfLit', 'diffuse', 'inflate', 'inflateFine', 'rough']) if (QL.has('tl_' + k)) TOON_LIT[k] = +QL.get('tl_' + k);
export function litCutoutMaterial(tex, htex) {
  // Lambert: matte like paper/paint, no plastic sheen from candles and windows behind the character
  const m = new THREE.MeshLambertMaterial({ map: tex, emissiveMap: tex, emissive: '#FFFFFF', emissiveIntensity: TOON_LIT.selfLit, color: new THREE.Color(TOON_LIT.diffuse, TOON_LIT.diffuse, TOON_LIT.diffuse),
    transparent: true, alphaTest: 0.04, side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uInf = { value: TOON_LIT.inflate }; sh.uniforms.tH = { value: htex };
    sh.fragmentShader = sh.fragmentShader.replace('#include <map_pars_fragment>', '#include <map_pars_fragment>\nuniform float uInf; uniform sampler2D tH;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      #ifdef USE_MAP
      { vec2 px = 1.5 / vec2(textureSize(tH, 0));      // tH = the silhouette, gaussian-blurred on the CPU: a smooth dome, no mip blockiness
        float l = texture2D(tH, vMapUv - vec2(px.x, 0.0)).a, r = texture2D(tH, vMapUv + vec2(px.x, 0.0)).a, d = texture2D(tH, vMapUv - vec2(0.0, px.y)).a, u = texture2D(tH, vMapUv + vec2(0.0, px.y)).a;
        normal = normalize(vec3(l - r, d - u, 0.0) * uInf + normal); }
      #endif`);
  };
  m.customProgramCacheKey = () => 'litCutout4';
  return m;
}

export class Toon {
  /** height = metres from feet to the top of the head (≈1.75); res = canvas scale (2 = 1024x2048) */
  constructor(look = {}, { height = 1.75, res = 2, castShadow = true, lit } = {}) {
    this.look = look; this.res = res;
    this.canvas = document.createElement('canvas'); this.canvas.width = 1024 * res; this.canvas.height = 1200 * res;
    this.g = this.canvas.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4;
    this.tex.generateMipmaps = true; this.tex.minFilter = THREE.LinearMipmapLinearFilter;   // mips drive the soft "inflated" relief of lit cut-outs
    const H = height / 0.96, Wd = H;   // canvas is 1024 wide (body in the middle 512) so swords and bows never crop                       // the head top sits ~4% below the canvas top
    const H2 = H * 1200 / 1024, geo = new THREE.PlaneGeometry(Wd, H2); geo.translate(0, H2 / 2 - H * (24 / 1024), 0);
    this.lit = lit ?? TOON_LIT.on;
    if (this.lit) { this.hc = document.createElement('canvas'); this.hc.width = 256; this.hc.height = 300; this.hg = this.hc.getContext('2d');
      this.htex = new THREE.CanvasTexture(this.hc); this.htex.colorSpace = THREE.NoColorSpace; }
    this.mat = this.lit ? litCutoutMaterial(this.tex, this.htex) : new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: 0.04, side: THREE.DoubleSide, toneMapped: false });
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.castShadow = castShadow; this.mesh.receiveShadow = this.lit && TOON_LIT.receiveShadow; this.mesh.userData.inkSil = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.tex, alphaTest: 0.5 });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(Wd * 0.45, Wd * 0.17), new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, depthWrite: false, opacity: 0.55 }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.position.y = 0.01;
    this.group = new THREE.Group(); this.pivot = new THREE.Group(); this.pivot.add(this.mesh); this.group.add(this.pivot, this.blob);
    this.key = ''; this.H = H; this.set({});
  }
  /** redraws only when the state changed */
  set(st = {}) {
    const key = JSON.stringify(st, (k, v) => (typeof v === 'function' ? (v.name || String(v).length) : typeof v === 'number' ? Math.round(v * 100) / 100 : v));
    if (key === this.key) return this;
    this.key = key; this.st = st;
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    g.scale(this.res, this.res); g.translate(256, 176); this.hands = drawToon(g, this.look, st);
    this.tex.needsUpdate = true;
    if (this.lit) { const hg = this.hg; hg.clearRect(0, 0, 256, 300); hg.filter = 'blur(9px)'; hg.drawImage(this.canvas, 0, 0, 256, 300); hg.filter = 'none'; this.htex.needsUpdate = true; }
    return this;
  }
  /** turn the cut-out to face the camera (around the vertical axis only) */
  face(cam) {
    const p = new THREE.Vector3(); this.group.updateMatrixWorld(true); this.group.getWorldPosition(p); this.pivot.rotation.y = Math.atan2(cam.position.x - p.x, cam.position.z - p.z) - this.group.rotation.y;
    // slide the cut-out toward the camera along the view ray and shrink it to match: it looks identical on screen,
    // but no longer slices into seats, counters or walls right behind it
    const d = cam.position.distanceTo(p), o = Math.min(this.pull ?? 0.32, d * 0.28), k = d > 0.01 ? (d - o) / d : 1;
    const np = cam.position.clone().lerp(p, k); this.pivot.position.copy(this.group.worldToLocal(np)); this.pivot.scale.setScalar(k);
    return this;
  }
  tint(col) { this.mat.color.set(col); if (this.lit) { this.mat.emissive.set(col); this.mat.color.multiplyScalar(TOON_LIT.diffuse); } return this; }
  /** change the look (e.g. more stamps) and force a redraw */
  restyle(patch) { Object.assign(this.look, patch); this.key = ''; return this; }
  at(x, y, z) { this.group.position.set(x, y, z); return this; }
}
