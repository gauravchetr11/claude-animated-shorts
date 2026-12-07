// Northern-lights kit for Dex: puffer parka with a fur-trimmed hood, Nordic knit sweater, glossy expedition puffer,
// bobble beanie, fur trapper hat, earmuffs, knitted scarf, mittens, snow boots, and held props (phone filming the sky,
// thermos, camera). Hooked from toon.js (pattern, neck, hat, boots, mitts).
export const INK = '#1F1C33';
const LW = 9;
export function sh(hex, k = 0.78) {
  const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
  return '#' + ((1 << 24) + (f((n >> 16) & 255) << 16) + (f((n >> 8) & 255) << 8) + f(n & 255)).toString(16).slice(1);
}
/** six-arm snowflake */
export function flake(g, x, y, rr, col, lw = 3) {
  g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round';
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, c = Math.cos(a), s = Math.sin(a);
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + c * rr, y + s * rr); g.stroke();
    const mx = x + c * rr * 0.6, my = y + s * rr * 0.6;
    [-1, 1].forEach((d) => { const b = a + d * 0.7; g.beginPath(); g.moveTo(mx, my); g.lineTo(mx + Math.cos(b) * rr * 0.34, my + Math.sin(b) * rr * 0.34); g.stroke(); }); }
  g.restore();
}
/** fluffy fur edge along a path of points (array of [x,y]), thickness t */
function furBand(g, pts, t, col) {
  g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath();
  pts.forEach(([x, y], i) => { const j = i % 2 ? 0.7 : 1; if (!i) g.moveTo(x, y - t * j); else g.lineTo(x, y - t * j); });
  for (let i = pts.length - 1; i >= 0; i--) { const [x, y] = pts[i], j = i % 2 ? 1 : 0.75; g.lineTo(x, y + t * j); }
  g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = sh(col, 0.82); g.lineWidth = 3; pts.forEach(([x, y], i) => { if (i % 2) { g.beginPath(); g.moveTo(x - 4, y - t * 0.3); g.lineTo(x + 3, y + t * 0.35); g.stroke(); } });
}
const arc = (cx, cy, rx, ry, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });

/** aurora badge: round patch with a mountain and green/pink ribbons */
function badge(g, x, y, r) {
  g.save(); g.strokeStyle = INK; g.lineWidth = 4; g.fillStyle = '#16204A'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  g.save(); g.clip(); g.lineWidth = 5; g.strokeStyle = '#3BF29A'; g.beginPath(); g.moveTo(x - r, y - r * 0.1); g.bezierCurveTo(x - r * 0.4, y - r * 0.8, x + r * 0.2, y + r * 0.1, x + r, y - r * 0.5); g.stroke();
  g.strokeStyle = '#FF6FD0'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - r, y - r * 0.45); g.bezierCurveTo(x - r * 0.3, y - r * 1.0, x + r * 0.3, y - r * 0.2, x + r, y - r * 0.8); g.stroke();
  g.fillStyle = '#F4F1EA'; g.beginPath(); g.moveTo(x - r, y + r); g.lineTo(x - r * 0.15, y + r * 0.05); g.lineTo(x + r * 0.3, y + r * 0.5); g.lineTo(x + r * 0.55, y + r * 0.25); g.lineTo(x + r, y + r); g.closePath(); g.fill(); g.restore();
  g.lineWidth = 4; g.strokeStyle = INK; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.restore();
}

export function pattern(g, L, bx, top, bot, bw) {
  const p = L.pattern, c = L.body, dk = sh(c, 0.74), hi = sh(c, 1.22);
  if (p === 'parka' || p === 'puffer2') {          // quilted baffles (puffy shading per row), centre zip, flap pockets, badge
    const rows = p === 'puffer2' ? [60, 112, 164, 216, 268] : [74, 140, 206, 262];
    rows.forEach((dy, i) => { const y = top + dy, nx = (rows[i + 1] || (bot - top)) + top;
      g.fillStyle = dk; g.globalAlpha = 0.55; g.beginPath(); g.ellipse(bx, y - 4, 160, 14, 0, 0, Math.PI); g.fill(); g.globalAlpha = 1;
      g.fillStyle = hi; g.globalAlpha = p === 'puffer2' ? 0.55 : 0.35; g.beginPath(); g.ellipse(bx - 30, y + (nx - y) * 0.42, 70, 7, -0.02, 0, 7); g.fill(); g.globalAlpha = 1;
      g.strokeStyle = sh(c, 0.6); g.lineWidth = 4; g.beginPath(); g.moveTo(bx - 170, y + 6); g.quadraticCurveTo(bx, y + 22, bx + 170, y + 6); g.stroke(); });
    if (p === 'puffer2') { g.fillStyle = 'rgba(255,255,255,0.55)'; [[-60, 86], [-66, 140], [-58, 192], [-50, 242]].forEach(([dx, dy]) => { g.beginPath(); g.ellipse(bx + dx, top + dy, 26, 6, -0.1, 0, 7); g.fill(); }); }
    // zip
    g.fillStyle = sh(c, 0.55); g.fillRect(bx - 7, top - 10, 14, bot - top + 20);
    g.strokeStyle = '#C9CED6'; g.lineWidth = 2; for (let y = top + 4; y < bot + 6; y += 9) { g.beginPath(); g.moveTo(bx - 6, y); g.lineTo(bx + 6, y + 3); g.stroke(); }
    g.fillStyle = '#C9CED6'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.roundRect(bx - 7, top + 50, 14, 30, 4); g.fill(); g.stroke();
    g.fillStyle = L.pull || '#FFD23F'; g.beginPath(); g.roundRect(bx - 5, top + 80, 10, 18, 3); g.fill(); g.stroke();
    // flap pockets with snaps
    [-1, 1].forEach((s) => { const px = bx + s * 54; g.fillStyle = dk; g.strokeStyle = INK; g.lineWidth = 4;
      g.beginPath(); g.roundRect(px - 30, bot - 112, 60, 18, [6, 6, 10, 10]); g.fill(); g.stroke();
      g.fillStyle = '#C9CED6'; g.beginPath(); g.arc(px, bot - 103, 4.5, 0, 7); g.fill(); g.lineWidth = 2; g.stroke();
      g.strokeStyle = sh(c, 0.6); g.lineWidth = 3; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(px - 26, bot - 90); g.lineTo(px - 26, bot - 50); g.moveTo(px + 26, bot - 90); g.lineTo(px + 26, bot - 50); g.stroke(); g.setLineDash([]); });
    badge(g, bx - 56, top + 108, 20);
    g.fillStyle = dk; g.fillRect(bx - 150, bot - 34, 300, 40); g.strokeStyle = sh(c, 0.55); g.lineWidth = 3; g.beginPath(); g.moveTo(bx - 150, bot - 34); g.lineTo(bx + 150, bot - 34); g.stroke();
    if (L.stripe) { g.fillStyle = L.stripe; g.fillRect(bx - 150, bot - 64, 300, 10); }
    return true;
  }
  if (p === 'nordic') {                              // knit sweater: patterned yoke with snowflakes, zigzag band, seed stitch, ribbed hem
    const c2 = L.patCol || '#F4F1EA', c3 = L.patCol2 || '#E8344A';
    g.fillStyle = 'rgba(255,255,255,0.10)'; for (let y = top + 140; y < bot - 70; y += 14) for (let x = bx - 120 + ((y / 14) % 2) * 7; x < bx + 120; x += 14) { g.beginPath(); g.arc(x, y, 2, 0, 7); g.fill(); }
    g.fillStyle = c2; g.beginPath(); g.moveTo(bx - 200, top - 20); g.lineTo(bx + 200, top - 20); g.lineTo(bx + 200, top + 96); g.quadraticCurveTo(bx, top + 120, bx - 200, top + 96); g.closePath(); g.fill();
    g.fillStyle = c3; for (let x = bx - 200; x < bx + 200; x += 20) { g.beginPath(); g.moveTo(x, top + 22); g.lineTo(x + 10, top + 12); g.lineTo(x + 20, top + 22); g.lineTo(x + 10, top + 32); g.closePath(); g.fill(); }
    [-70, 0, 70].forEach((dx) => flake(g, bx + dx, top + 64, 20, c3, 4));
    [-35, 35].forEach((dx) => { g.fillStyle = c; g.beginPath(); g.arc(bx + dx, top + 64, 5, 0, 7); g.fill(); });
    g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); for (let x = bx - 200, k = 0; x <= bx + 200; x += 14, k++) g.lineTo(x, top + 98 + (k % 2 ? 8 : 0) - Math.abs(x - bx) * -0.0); g.stroke();
    // band near the hem
    const hy = bot - 92; g.fillStyle = c2; g.fillRect(bx - 200, hy, 400, 30);
    g.fillStyle = c3; for (let x = bx - 200; x < bx + 200; x += 24) { g.beginPath(); g.moveTo(x, hy + 30); g.lineTo(x + 12, hy + 4); g.lineTo(x + 24, hy + 30); g.closePath(); g.fill(); }
    g.fillStyle = dk; g.fillRect(bx - 160, bot - 40, 320, 46); g.strokeStyle = sh(c, 0.55); g.lineWidth = 3; for (let x = bx - 150; x < bx + 150; x += 10) { g.beginPath(); g.moveTo(x, bot - 38); g.lineTo(x, bot + 6); g.stroke(); }
    return true;
  }
  return false;
}

export function neck(g, L, bx, top) {
  if (L.neck === 'furhood') {                       // fur-trimmed hood lying down round the shoulders
    g.fillStyle = sh(L.body, 0.8); g.strokeStyle = INK; g.lineWidth = 6;
    g.beginPath(); g.moveTo(bx - 96, top + 30); g.quadraticCurveTo(bx - 110, top - 40, bx, top - 46); g.quadraticCurveTo(bx + 110, top - 40, bx + 96, top + 30); g.quadraticCurveTo(bx, top + 4, bx - 96, top + 30); g.fill(); g.stroke();
    furBand(g, arc(bx, top - 6, 98, 34, Math.PI * 1.06, -Math.PI * 0.06, 22), 14, L.fur || '#F3E7D3');
    return true;
  }
  if (L.neck === 'knitscarf') {                     // chunky knitted scarf: wrap + hanging tail with stripes and tassels
    const c = L.neckCol || '#FFC21A', c2 = L.neckCol2 || '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 6;
    const tail = new Path2D(); tail.moveTo(bx - 40, top + 30); tail.lineTo(bx - 6, top + 34); tail.lineTo(bx - 4, top + 176); tail.lineTo(bx - 46, top + 172); tail.closePath();
    g.fillStyle = c; g.fill(tail); g.save(); g.clip(tail); g.fillStyle = c2; [92, 128].forEach((dy) => g.fillRect(bx - 60, top + dy, 70, 12));
    g.strokeStyle = sh(c, 0.8); g.lineWidth = 2.5; for (let y = top + 40; y < top + 176; y += 10) { g.beginPath(); g.moveTo(bx - 44, y); g.lineTo(bx - 34, y + 5); g.lineTo(bx - 24, y); g.lineTo(bx - 14, y + 5); g.stroke(); } g.restore();
    g.strokeStyle = INK; g.lineWidth = 6; g.stroke(tail);
    g.lineWidth = 4; g.strokeStyle = c; for (let k = 0; k < 5; k++) { const x = bx - 42 + k * 9; g.beginPath(); g.moveTo(x, top + 172); g.lineTo(x - 2, top + 196); g.stroke(); }
    const w = new Path2D(); w.moveTo(bx - 76, top + 2); w.quadraticCurveTo(bx, top + 44, bx + 76, top + 2); w.lineTo(bx + 72, top + 40); w.quadraticCurveTo(bx, top + 84, bx - 72, top + 40); w.closePath();
    g.fillStyle = c; g.fill(w); g.save(); g.clip(w); g.strokeStyle = c2; g.lineWidth = 8; g.beginPath(); g.moveTo(bx - 80, top + 22); g.quadraticCurveTo(bx, top + 64, bx + 80, top + 22); g.stroke();
    g.strokeStyle = sh(c, 0.8); g.lineWidth = 2.5; for (let x = bx - 70; x < bx + 70; x += 12) { g.beginPath(); g.moveTo(x, top + 6 + Math.abs(x - bx) * -0.3 + 30); g.lineTo(x + 6, top + 44 + Math.abs(x - bx) * -0.3); g.stroke(); } g.restore();
    g.strokeStyle = INK; g.lineWidth = 6; g.stroke(w);
    return true;
  }
  if (L.neck === 'standcollar') {                    // tall padded collar of a puffer, open at the front
    const c = L.body; g.fillStyle = sh(c, 0.88); g.strokeStyle = INK; g.lineWidth = 6;
    [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(bx + s * 8, top + 30); g.quadraticCurveTo(bx + s * 40, top + 26, bx + s * 74, top + 6); g.lineTo(bx + s * 70, top - 28); g.quadraticCurveTo(bx + s * 36, top - 12, bx + s * 10, top - 10); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse(bx + s * 40, top - 6, 16, 4, -s * 0.3, 0, 7); g.fill(); g.fillStyle = sh(c, 0.88); });
    return true;
  }
  return false;
}

export function hat(g, L, hx, hy, r) {
  const top = hy - r * 0.97;
  if (L.hat === 'bobble') {                          // knitted bobble beanie: ribbed dome, fold-up cuff with a stripe, big fluffy pompom
    const c = L.hatCol || '#18B6A4', c2 = L.band || '#F4F1EA'; g.strokeStyle = INK; g.lineWidth = LW;
    const px = hx + 6, py = top - 40; g.fillStyle = L.pom || c2; g.beginPath(); for (let k = 0; k < 22; k++) { const a = k / 22 * Math.PI * 2, d = k % 2 ? 30 : 40; g.lineTo(px + Math.cos(a) * d, py + Math.sin(a) * d); } g.closePath(); g.fill(); g.lineWidth = 6; g.stroke();
    g.fillStyle = sh(L.pom || c2, 0.86); g.beginPath(); g.arc(px + 10, py + 10, 16, 0, 7); g.fill();
    const d = new Path2D(); d.ellipse(hx, top + 70, r * 1.0, 118, 0, Math.PI, 0); d.closePath();
    g.fillStyle = c; g.fill(d); g.save(); g.clip(d); g.strokeStyle = sh(c, 0.8); g.lineWidth = 4;
    for (let k = -8; k <= 8; k++) { g.beginPath(); g.moveTo(hx + k * 16, top + 72); g.quadraticCurveTo(hx + k * 12, top - 10, hx + k * 4, top - 50); g.stroke(); }
    g.fillStyle = 'rgba(0,0,0,0.14)'; g.beginPath(); g.ellipse(hx + 90, top + 40, 60, 100, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.ellipse(hx - 60, top - 10, 40, 18, -0.4, 0, 7); g.fill(); g.restore();
    g.strokeStyle = INK; g.lineWidth = LW; g.stroke(d);
    const cf = new Path2D(); cf.roundRect(hx - r * 1.02, top + 44, r * 2.04, 50, 22); g.fillStyle = sh(c, 0.88); g.fill(cf); g.save(); g.clip(cf);
    g.fillStyle = c2; g.fillRect(hx - 200, top + 62, 400, 12); g.strokeStyle = sh(c, 0.7); g.lineWidth = 3; for (let x = hx - r; x < hx + r; x += 11) { g.beginPath(); g.moveTo(x, top + 46); g.lineTo(x, top + 92); g.stroke(); } g.restore();
    g.lineWidth = 7; g.stroke(cf);
    return true;
  }
  if (L.hat === 'trapper') {                         // fur trapper: dome, fur front flap turned up, fur-lined earflaps with ties
    const c = L.hatCol || '#D8343F', fur = L.fur || '#F3E7D3'; g.strokeStyle = INK; g.lineWidth = 6;
    [-1, 1].forEach((s) => { const ex = hx + s * r * 0.9; g.fillStyle = c; g.beginPath(); g.moveTo(ex - 40, top + 80); g.lineTo(ex + 40, top + 80); g.quadraticCurveTo(ex + 46, top + 170, ex, top + 196); g.quadraticCurveTo(ex - 46, top + 170, ex - 40, top + 80); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = fur; g.beginPath(); for (let k = 0; k <= 10; k++) { const t = k / 10, a = Math.PI * (0.15 + t * 0.7), d = k % 2 ? 30 : 38; g.lineTo(ex + Math.cos(a) * d * 0.9, top + 160 + Math.sin(a) * d * 0.7); } g.closePath(); g.fill(); g.lineWidth = 4; g.stroke(); g.lineWidth = 6;
      g.strokeStyle = sh(c, 0.6); g.lineWidth = 4; g.beginPath(); g.moveTo(ex, top + 196); g.quadraticCurveTo(ex + s * 6, top + 230, ex - s * 4, top + 256); g.stroke(); g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(ex - s * 4, top + 260, 7, 0, 7); g.fill(); g.stroke(); g.lineWidth = 6; });
    const d = new Path2D(); d.ellipse(hx, top + 66, r * 1.0, 112, 0, Math.PI, 0); d.closePath(); g.fillStyle = c; g.fill(d);
    g.save(); g.clip(d); g.strokeStyle = sh(c, 0.75); g.lineWidth = 4; [-0.4, 0, 0.4].forEach((k) => { g.beginPath(); g.moveTo(hx + k * r * 2.2, top + 70); g.quadraticCurveTo(hx + k * r * 0.9, top - 20, hx, top - 46); g.stroke(); });
    g.fillStyle = 'rgba(0,0,0,0.15)'; g.beginPath(); g.ellipse(hx + 90, top + 40, 60, 100, 0, 0, 7); g.fill(); g.restore(); g.strokeStyle = INK; g.lineWidth = LW; g.stroke(d);
    g.fillStyle = fur; g.lineWidth = 6; g.beginPath(); const n = 18; for (let k = 0; k <= n; k++) { const t = k / n, x = hx - r * 1.06 + t * r * 2.12, y = top + 30 - Math.sin(t * Math.PI) * 28 + (k % 2 ? 6 : -4); g.lineTo(x, y); }
    for (let k = n; k >= 0; k--) { const t = k / n, x = hx - r * 1.04 + t * r * 2.08, y = top + 86 - Math.sin(t * Math.PI) * 14 + (k % 2 ? 4 : -2); g.lineTo(x, y); } g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = sh(fur, 0.8); g.lineWidth = 3; for (let k = 1; k < 18; k += 2) { const t = k / 18, x = hx - r + t * r * 2; g.beginPath(); g.moveTo(x - 3, top + 46 - Math.sin(t * Math.PI) * 20); g.lineTo(x + 4, top + 66 - Math.sin(t * Math.PI) * 14); g.stroke(); }
    return true;
  }
  if (L.hat === 'earmuffs') {                        // headband over the hair + two fluffy muffs on the ears
    const c = L.hatCol || '#FF5FA8', band = L.band || '#2B2D50'; g.strokeStyle = INK;
    g.lineWidth = 22; g.beginPath(); g.ellipse(hx, hy + 6, r * 1.04, r * 1.06, 0, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
    g.strokeStyle = band; g.lineWidth = 12; g.beginPath(); g.ellipse(hx, hy + 6, r * 1.04, r * 1.06, 0, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
    [-1, 1].forEach((s) => { const mx = hx + s * r * 0.98, my = hy + 4; g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath();
      for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2, d = k % 2 ? 0.88 : 1; g.lineTo(mx + Math.cos(a) * 44 * d, my + Math.sin(a) * 54 * d); } g.closePath(); g.fill(); g.stroke();
      g.fillStyle = sh(c, 1.2); g.beginPath(); g.ellipse(mx - 10, my - 16, 14, 18, 0, 0, 7); g.fill(); g.fillStyle = sh(c, 0.82); g.beginPath(); g.ellipse(mx + 12, my + 18, 16, 14, 0, 0, 7); g.fill(); });
    return true;
  }
  return false;
}

/** chunky snow boot (called from the shoe drawer) */
export function boot(g, L, fx, fy, side) {
  const c = L.boots, fur = L.bootFur || '#F3E7D3'; g.strokeStyle = INK; g.lineWidth = 6;
  g.fillStyle = c; g.beginPath(); g.roundRect(fx - 24, fy - 74, 48, 62, 10); g.fill(); g.stroke();
  g.fillStyle = sh(c, 0.8); g.beginPath(); g.ellipse(fx + side * 16, fy - 16, 44, 22, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#2B2D36'; g.beginPath(); g.roundRect(fx + side * 16 - 46, fy - 8, 92, 14, 6); g.fill(); g.stroke();
  g.fillStyle = '#4A4D58'; for (let k = -3; k <= 3; k++) g.fillRect(fx + side * 16 + k * 12 - 3, fy - 2, 6, 6);
  g.strokeStyle = L.laces || '#FFD23F'; g.lineWidth = 3; [-58, -44, -30].forEach((dy) => { g.beginPath(); g.moveTo(fx - 12, fy + dy); g.lineTo(fx + 12, fy + dy + 6); g.moveTo(fx + 12, fy + dy); g.lineTo(fx - 12, fy + dy + 6); g.stroke(); });
  furBand(g, arc(fx, fy - 74, 30, 4, Math.PI, Math.PI * 2, 8), 10, fur);
  g.strokeStyle = INK; g.lineWidth = 15;
}
/** mitten in place of the plain ink hand */
export function mitt(g, L, x, y, side) {
  const c = L.mitts; g.strokeStyle = INK; g.lineWidth = 5;
  g.fillStyle = L.mittCuff || '#F4F1EA'; g.beginPath(); g.roundRect(x - 17, y - 26, 34, 14, 5); g.fill(); g.stroke();
  g.fillStyle = c; g.beginPath(); g.ellipse(x - side * 18, y - 2, 9, 12, -side * 0.5, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(x, y + 4, 19, 22, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = L.mittCuff || '#F4F1EA'; flakeDot(g, x + 2, y + 4);
}
function flakeDot(g, x, y) { flake(g, x, y, 8, '#FFFFFF', 2.5); }

// ---------- held props ----------
export const APROPS = {
  /** phone held up filming the sky: dark case, screen shows a green aurora + REC dot */
  phone: (g, x, y) => { g.save(); g.translate(x, y - 58); g.rotate(-0.06); g.strokeStyle = INK; g.lineWidth = 5;
    g.fillStyle = L2.case; g.beginPath(); g.roundRect(-34, -62, 68, 124, 14); g.fill(); g.stroke();
    const sc = new Path2D(); sc.roundRect(-27, -54, 54, 108, 9); const gr = g.createLinearGradient(0, -54, 0, 54); gr.addColorStop(0, '#0A0F3A'); gr.addColorStop(1, '#1C4B6E'); g.fillStyle = gr; g.fill(sc);
    g.save(); g.clip(sc); g.strokeStyle = '#3BF29A'; g.lineWidth = 10; g.globalAlpha = 0.9; g.beginPath(); g.moveTo(-30, 0); g.bezierCurveTo(-10, -40, 10, 20, 30, -24); g.stroke();
    g.strokeStyle = '#FF6FD0'; g.lineWidth = 5; g.beginPath(); g.moveTo(-30, -22); g.bezierCurveTo(-6, -56, 12, -6, 30, -44); g.stroke(); g.globalAlpha = 1;
    g.fillStyle = '#0B1A2A'; g.beginPath(); g.moveTo(-30, 56); g.lineTo(-12, 28); g.lineTo(0, 40); g.lineTo(14, 22); g.lineTo(30, 56); g.closePath(); g.fill();
    g.fillStyle = '#FF3B3B'; g.beginPath(); g.arc(-16, -44, 4, 0, 7); g.fill(); g.restore();
    g.restore(); },
  /** steel thermos flask with a cup lid and steam */
  thermos: (col = '#E8344A') => (g, x, y) => { g.save(); g.translate(x + 4, y - 30); g.strokeStyle = INK; g.lineWidth = 5;
    g.fillStyle = col; g.beginPath(); g.roundRect(-24, -60, 48, 118, 12); g.fill(); g.stroke();
    g.fillStyle = sh(col, 0.78); g.fillRect(8, -56, 14, 110);
    g.fillStyle = '#C9CED6'; g.beginPath(); g.roundRect(-26, -86, 52, 30, 7); g.fill(); g.stroke(); g.fillStyle = '#9AA0AA'; g.fillRect(6, -84, 16, 26);
    g.fillStyle = '#F4F1EA'; g.beginPath(); g.roundRect(-24, -8, 48, 20, 3); g.fill(); g.lineWidth = 3; g.stroke(); flake(g, 0, 2, 8, col, 2.5);
    g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 5; g.beginPath(); g.moveTo(-6, -92); g.bezierCurveTo(-18, -108, 8, -120, -4, -140); g.stroke();
    g.restore(); },
  /** compact camera with a big lens and wrist strap */
  camera: (g, x, y) => { g.save(); g.translate(x + 30, y - 16); g.strokeStyle = INK; g.lineWidth = 5;
    g.fillStyle = '#2B2D36'; g.beginPath(); g.roundRect(-50, -32, 100, 64, 10); g.fill(); g.stroke();
    g.fillStyle = '#3E4150'; g.beginPath(); g.roundRect(-44, -46, 34, 16, 4); g.fill(); g.stroke();
    g.fillStyle = '#C9CED6'; g.beginPath(); g.arc(6, 0, 26, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#1A1C24'; g.beginPath(); g.arc(6, 0, 17, 0, 7); g.fill();
    g.fillStyle = '#4FD0FF'; g.beginPath(); g.arc(0, -6, 5, 0, 7); g.fill(); g.fillStyle = '#E8344A'; g.beginPath(); g.arc(38, -20, 5, 0, 7); g.fill();
    g.restore(); },
};
const L2 = { case: '#FF5FA8' };
