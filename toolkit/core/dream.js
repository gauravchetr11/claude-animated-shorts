// Lucid-dream kit for Dex: moon-print pyjamas, a dream hoodie, a starry dressing gown, a sleep mask pushed up on the
// forehead, a floppy nightcap, fluffy slippers, and held props (dream journal, cocoa mug, star lantern). Hooked from toon.js.
export const INK = '#1F1C33';
const LW = 9;
export function sh(hex, k = 0.78) {
  const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
  return '#' + ((1 << 24) + (f((n >> 16) & 255) << 16) + (f((n >> 8) & 255) << 8) + f(n & 255)).toString(16).slice(1);
}
/** crescent moon: a disc with a bite taken out (bite drawn in the background colour so it works on any fabric) */
export function crescent(g, x, y, rr, col, bg, rot = -0.5, ink = 0) {
  g.save(); g.translate(x, y); g.rotate(rot);
  const p = new Path2D(); p.arc(0, 0, rr, 0, 7); const bite = new Path2D(); bite.arc(rr * 0.45, -rr * 0.18, rr * 0.86, 0, 7);
  g.save(); g.beginPath(); g.rect(-rr * 3, -rr * 3, rr * 6, rr * 6); g.arc(rr * 0.45, -rr * 0.18, rr * 0.86, 0, 7, true); g.clip('evenodd');
  g.fillStyle = col; g.fill(p); if (ink) { g.strokeStyle = INK; g.lineWidth = ink; g.stroke(p); } g.restore();
  if (ink) { g.save(); g.clip(p); g.strokeStyle = INK; g.lineWidth = ink; g.stroke(bite); g.restore(); }
  g.restore();
}
/** four-point twinkle star */
export function twinkle(g, x, y, rr, col, ink = 0) {
  g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 - Math.PI / 2, d = k % 2 ? rr * 0.32 : rr; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); }
  g.closePath(); g.fillStyle = col; g.fill(); if (ink) { g.strokeStyle = INK; g.lineWidth = ink; g.stroke(); }
}
const btn = (g, x, y, rr, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
  g.fillStyle = sh(col, 0.65); [[-1, 0], [1, 0]].forEach(([a]) => { g.beginPath(); g.arc(x + a * rr * 0.35, y, rr * 0.18, 0, 7); g.fill(); }); };

export function pattern(g, L, bx, top, bot, bw) {
  const p = L.pattern, c = L.body, dk = sh(c, 0.72), hi = sh(c, 1.3);
  if (p === 'labcoat') {         // white lab coat: shirt + tie in the V, wide lapels, breast pocket with pens, front edge, buttons, side pockets
    g.strokeStyle = INK; g.lineWidth = 5;
    g.fillStyle = L.shirt || '#9EC2EE'; g.beginPath(); g.moveTo(bx - 52, top - 6); g.lineTo(bx, top + 120); g.lineTo(bx + 52, top - 6); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = L.neckCol || '#B5372E'; g.beginPath(); g.moveTo(bx - 10, top + 6); g.lineTo(bx + 10, top + 6); g.lineTo(bx + 14, top + 90); g.lineTo(bx, top + 112); g.lineTo(bx - 14, top + 90); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = sh(c, 0.9); [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(bx + s * 56, top - 10); g.lineTo(bx + s * 6, top + 128); g.lineTo(bx + s * 30, top + 112); g.lineTo(bx + s * 92, top + 60); g.lineTo(bx + s * 74, top + 30); g.closePath(); g.fill(); g.stroke(); });
    g.beginPath(); g.moveTo(bx + 4, top + 128); g.lineTo(bx + 4, bot + 20); g.stroke();
    [170, 230].forEach((dy) => btn(g, bx + 18, top + dy, 8, '#E6E8EE'));
    g.fillStyle = sh(c, 0.94); g.beginPath(); g.roundRect(bx - 104, top + 96, 56, 46, [3, 3, 10, 10]); g.fill(); g.stroke();
    [['#3A6AC8', -92], ['#D8343F', -80], ['#2A2A30', -66]].forEach(([pc, dx]) => { g.fillStyle = pc; g.fillRect(bx + dx, top + 74, 7, 26); g.strokeRect(bx + dx, top + 74, 7, 26); });
    [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(bx + s * 40, top + 250); g.lineTo(bx + s * 104, top + 250); g.stroke(); });
    g.fillStyle = 'rgba(120,140,180,0.18)'; g.beginPath(); g.ellipse(bx + 70, top + 200, 30, 120, -0.1, 0, 7); g.fill();
    return true;
  }
  if (p === 'moonpj') {          // satin-look pyjama top: gold crescents + twinkles print, contrast collar, piped placket, cuffed hem
    const spots = [[-96, 70, 1], [-40, 40, 0], [10, 92, 1], [70, 56, 0], [-70, 150, 0], [52, 150, 1], [-20, 196, 1], [96, 205, 0], [-96, 240, 1], [30, 250, 0], [-50, 290, 0], [80, 290, 1]];
    spots.forEach(([dx, dy, m], i) => { if (Math.abs(dx) < 14) return; if (m) crescent(g, bx + dx, top + dy, 15, L.patCol || '#F6C945', c, -0.4 + i * 0.3); else twinkle(g, bx + dx, top + dy, 12, L.patCol2 || '#FFF3C4'); });
    g.fillStyle = 'rgba(255,255,255,0.10)'; g.beginPath(); g.ellipse(bx - 40, top + 150, 40, 140, 0.15, 0, 7); g.fill();   // satin sheen
    g.fillStyle = L.pipe || '#F4F1EA'; g.fillRect(bx - 18, top + 40, 6, bot - top); g.fillRect(bx + 12, top + 40, 6, bot - top);
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(bx - 12, top + 40); g.lineTo(bx - 12, bot + 20); g.stroke();
    [112, 172, 232].forEach((dy) => btn(g, bx, top + dy, 9, L.btn || '#F6C945'));
    g.fillStyle = dk; g.fillRect(bx - 140, bot - 40, 280, 40); g.fillStyle = L.pipe || '#F4F1EA'; g.fillRect(bx - 140, bot - 44, 280, 6);
    g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = L.collar || L.pipe || '#F4F1EA';
    [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(bx, top + 48); g.lineTo(bx + s * 64, top - 8); g.quadraticCurveTo(bx + s * 84, top + 20, bx + s * 80, top + 40); g.closePath(); g.fill(); g.stroke(); });
    g.fillStyle = L.pocketCol || L.collar || '#F4F1EA'; g.beginPath(); g.roundRect(bx + 44, top + 120, 54, 50, [4, 4, 14, 14]); g.fill(); g.stroke();
    crescent(g, bx + 71, top + 146, 12, L.patCol || '#F6C945', L.pocketCol || '#F4F1EA', -0.5, 2.5);
    return true;
  }
  if (p === 'dreamhoodie') {     // oversized hoodie: hood bunched round the neck, drawstrings with metal tips, kangaroo pocket, moon + Zzz chest print
    g.strokeStyle = hi; g.lineWidth = 3; g.globalAlpha = 0.5; [[-110, 60, -80, 260], [100, 70, 80, 250]].forEach(([a, b, c2, d]) => { g.beginPath(); g.moveTo(bx + a, top + b); g.quadraticCurveTo(bx + a * 0.6, top + (b + d) / 2, bx + c2, top + d); g.stroke(); }); g.globalAlpha = 1;
    g.fillStyle = dk; g.strokeStyle = INK; g.lineWidth = 5;
    g.beginPath(); g.moveTo(bx - 86, top + 4); g.quadraticCurveTo(bx, top + 96, bx + 86, top + 4); g.quadraticCurveTo(bx + 60, top - 26, bx, top - 22); g.quadraticCurveTo(bx - 60, top - 26, bx - 86, top + 4); g.fill(); g.stroke();
    g.fillStyle = sh(c, 0.55); g.beginPath(); g.moveTo(bx - 50, top + 6); g.quadraticCurveTo(bx, top + 54, bx + 50, top + 6); g.quadraticCurveTo(bx, top + 26, bx - 50, top + 6); g.fill();
    [-1, 1].forEach((s) => { g.strokeStyle = L.strings || '#F4F1EA'; g.lineWidth = 7; g.beginPath(); g.moveTo(bx + s * 18, top + 52); g.quadraticCurveTo(bx + s * 26, top + 100, bx + s * 22, top + 134); g.stroke();
      g.fillStyle = '#C9CED6'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.roundRect(bx + s * 22 - 5, top + 132, 10, 18, 3); g.fill(); g.stroke(); });
    crescent(g, bx - 10, top + 186, 30, L.patCol || '#F6C945', c, -0.55, 4.5);
    g.fillStyle = L.patCol2 || '#FFF3C4'; g.strokeStyle = INK; g.lineWidth = 4; g.font = '900 30px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle';
    [['Z', 40, 140, 30], ['z', 62, 112, 24], ['z', 78, 90, 18]].forEach(([t, dx, dy, s]) => { g.font = `900 ${s}px Inter`; g.strokeText(t, bx + dx, top + dy); g.fillText(t, bx + dx, top + dy); });
    twinkle(g, bx - 58, top + 132, 10, L.patCol2 || '#FFF3C4', 2.5);
    g.fillStyle = dk; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(bx - 74, top + 216); g.lineTo(bx + 74, top + 216); g.lineTo(bx + 92, bot - 30); g.lineTo(bx - 92, bot - 30); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = sh(c, 0.55); g.lineWidth = 4; [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(bx + s * 74, top + 216); g.quadraticCurveTo(bx + s * 60, top + 250, bx + s * 86, bot - 34); g.stroke(); });
    g.fillStyle = dk; g.fillRect(bx - 140, bot - 26, 280, 30); g.strokeStyle = sh(c, 0.55); g.lineWidth = 3; for (let x = bx - 130; x < bx + 130; x += 11) { g.beginPath(); g.moveTo(x, bot - 24); g.lineTo(x, bot + 4); g.stroke(); }
    return true;
  }
  if (p === 'robe') {            // starry dressing gown: wrap front with a satin shawl collar, pyjama tee in the V, tied belt, embroidered stars, patch pocket
    g.fillStyle = L.tee || '#F28DB8'; g.beginPath(); g.moveTo(bx - 52, top - 8); g.lineTo(bx + 52, top - 8); g.lineTo(bx + 4, top + 170); g.closePath(); g.fill();
    g.fillStyle = sh(L.tee || '#F28DB8', 0.82); for (let y = top + 10; y < top + 170; y += 22) g.fillRect(bx - 60, y, 120, 8);
    [[-100, 90, 14], [-74, 196, 10], [-110, 270, 12], [92, 100, 12], [70, 250, 14], [110, 190, 9], [-40, 300, 9], [30, 310, 11]].forEach(([dx, dy, s], i) => twinkle(g, bx + dx, top + dy, s, i % 3 ? (L.patCol || '#F6C945') : '#FFFFFF'));
    g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.ellipse(bx - 50, top + 170, 36, 150, 0.12, 0, 7); g.fill();
    const sat = L.satin || '#F6C945'; g.strokeStyle = INK; g.lineWidth = 5;
    g.fillStyle = sat; g.beginPath(); g.moveTo(bx - 60, top - 12); g.quadraticCurveTo(bx - 78, top + 80, bx + 6, top + 198); g.lineTo(bx + 32, top + 198); g.quadraticCurveTo(bx - 40, top + 90, bx - 26, top - 6); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(bx + 60, top - 12); g.quadraticCurveTo(bx + 76, top + 70, bx + 14, top + 160); g.lineTo(bx - 4, top + 150); g.quadraticCurveTo(bx + 40, top + 80, bx + 26, top - 6); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = sh(sat, 1.25); g.lineWidth = 3; g.beginPath(); g.moveTo(bx - 50, top + 10); g.quadraticCurveTo(bx - 58, top + 90, bx - 4, top + 176); g.stroke();
    g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(bx + 18, top + 196); g.quadraticCurveTo(bx + 20, bot - 20, bx + 30, bot + 20); g.stroke();
    const by = top + 214, bc = L.belt || sat; g.lineWidth = 5;
    g.fillStyle = bc; g.beginPath(); g.moveTo(bx - 140, by - 14); g.quadraticCurveTo(bx, by - 4, bx + 140, by - 14); g.lineTo(bx + 140, by + 14); g.quadraticCurveTo(bx, by + 24, bx - 140, by + 14); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(bx + 30, by + 8); g.quadraticCurveTo(bx + 20, by + 60, bx + 4, by + 104); g.lineTo(bx + 24, by + 108); g.quadraticCurveTo(bx + 40, by + 60, bx + 46, by + 10); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(bx + 44, by + 8); g.quadraticCurveTo(bx + 62, by + 50, bx + 78, by + 90); g.lineTo(bx + 96, by + 80); g.quadraticCurveTo(bx + 74, by + 40, bx + 58, by + 4); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(bx + 40, by + 4, 20, 16, 0.2, 0, 7); g.fill(); g.stroke();
    g.fillStyle = dk; g.beginPath(); g.roundRect(bx - 106, by + 40, 62, 62, [4, 4, 16, 16]); g.fill(); g.stroke();
    g.fillStyle = sat; g.fillRect(bx - 106, by + 40, 62, 12); g.strokeRect(bx - 106, by + 40, 62, 12);
    crescent(g, bx - 75, by + 76, 13, sat, dk, -0.5, 2.5);
    return true;
  }
  return false;
}

export function hat(g, L, hx, hy, r) {
  const top = hy - r * 0.97;
  if (L.hat === 'sleepmask' || L.hat === 'sleepmaskdown') {   // sleep mask pushed up onto the forehead (or pulled down over the eyes): elastic strap, two padded lobes, stitched sleepy eyes
    const c = L.hatCol || '#F28DB8', y = L.hat === 'sleepmaskdown' ? hy - 4 : top + 66;
    g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = sh(c, 0.7);
    g.beginPath(); g.moveTo(hx - r * 1.0, y + 22); g.quadraticCurveTo(hx, y - 6, hx + r * 1.0, y + 22); g.lineTo(hx + r * 0.99, y + 36); g.quadraticCurveTo(hx, y + 8, hx - r * 0.99, y + 36); g.closePath(); g.fill(); g.stroke();
    const m = new Path2D(); m.moveTo(hx, y - 14);
    m.bezierCurveTo(hx - 30, y - 34, hx - 104, y - 34, hx - 112, y + 4); m.bezierCurveTo(hx - 118, y + 38, hx - 60, y + 52, hx - 24, y + 36);
    m.quadraticCurveTo(hx, y + 26, hx + 24, y + 36); m.bezierCurveTo(hx + 60, y + 52, hx + 118, y + 38, hx + 112, y + 4); m.bezierCurveTo(hx + 104, y - 34, hx + 30, y - 34, hx, y - 14); m.closePath();
    g.fillStyle = c; g.fill(m); g.save(); g.clip(m);
    g.fillStyle = sh(c, 0.84); g.beginPath(); g.ellipse(hx + 30, y + 40, 140, 26, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(hx - 66, y - 12, 30, 8, -0.15, 0, 7); g.fill(); g.restore();
    g.lineWidth = 6; g.strokeStyle = INK; g.stroke(m);
    g.strokeStyle = sh(c, 1.35); g.lineWidth = 2.5; g.setLineDash([6, 5]); const m2 = new Path2D(); m2.moveTo(hx, y - 6);
    m2.bezierCurveTo(hx - 30, y - 24, hx - 96, y - 24, hx - 102, y + 4); m2.bezierCurveTo(hx - 106, y + 30, hx - 60, y + 42, hx - 26, y + 28); g.stroke(m2);
    g.save(); g.translate(2 * hx, 0); g.scale(-1, 1); g.stroke(m2); g.restore(); g.setLineDash([]);
    g.strokeStyle = INK; g.lineWidth = 5; [-1, 1].forEach((s) => { const ex = hx + s * 56, ey2 = y + 6;   // closed stitched eyes with lashes
      g.beginPath(); g.arc(ex, ey2 - 12, 22, Math.PI * 0.2, Math.PI * 0.8); g.stroke();
      g.lineWidth = 4; [-0.65, 0, 0.65].forEach((k) => { const a = Math.PI * 0.5 + k * 0.5; g.beginPath(); g.moveTo(ex + Math.cos(a) * 22, ey2 - 12 + Math.sin(a) * 22); g.lineTo(ex + Math.cos(a) * 32, ey2 - 12 + Math.sin(a) * 32); g.stroke(); }); g.lineWidth = 5; });
    return true;
  }
  if (L.hat === 'nightcap') {    // long floppy striped nightcap flopping to the side, fur trim, bobble on the tip
    const c = L.hatCol || '#3E7BEA', c2 = L.band || '#F4F1EA', y = top + 44;
    const cap = new Path2D(); cap.moveTo(hx - r * 0.98, y + 8);
    cap.bezierCurveTo(hx - r * 0.9, y - 120, hx + r * 0.6, y - 170, hx + r * 1.3, y - 70);
    cap.bezierCurveTo(hx + r * 1.6, y - 30, hx + r * 1.7, y + 40, hx + r * 1.62, y + 96);
    cap.bezierCurveTo(hx + r * 1.5, y + 60, hx + r * 1.3, y - 10, hx + r * 0.98, y + 8); cap.closePath();
    g.fillStyle = c; g.fill(cap); g.save(); g.clip(cap);
    g.strokeStyle = c2; g.lineWidth = 22; for (let k = -6; k < 8; k++) { g.beginPath(); g.moveTo(hx - 200 + k * 60, y + 120); g.lineTo(hx - 60 + k * 60, y - 200); g.stroke(); }
    g.fillStyle = 'rgba(0,0,0,0.16)'; g.beginPath(); g.ellipse(hx + r * 1.2, y + 40, 80, 120, 0.2, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.ellipse(hx - r * 0.4, y - 70, 50, 24, -0.4, 0, 7); g.fill(); g.restore();
    g.strokeStyle = INK; g.lineWidth = LW; g.stroke(cap);
    const fur = L.fur || '#FFFFFF';
    if (L.cuff) { g.fillStyle = L.cuff; g.beginPath(); g.moveTo(hx - r * 1.04, y + 4); g.quadraticCurveTo(hx, y - 52, hx + r * 1.04, y + 4); g.lineTo(hx + r * 1.02, y + 36); g.quadraticCurveTo(hx, y - 18, hx - r * 1.02, y + 36); g.closePath(); g.fill(); g.lineWidth = 6; g.stroke();
      g.strokeStyle = sh(L.cuff, 0.78); g.lineWidth = 3; for (let k = 1; k < 16; k++) { const t = k / 16, x = hx - r * 1.0 + t * r * 2.0, yy = y + 2 - Math.sin(t * Math.PI) * 28; g.beginPath(); g.moveTo(x, yy); g.lineTo(x, yy + 26); g.stroke(); }
      g.strokeStyle = INK; } else {
    g.fillStyle = fur; g.beginPath(); g.moveTo(hx - r * 1.04, y + 2);
    for (let k = 0; k <= 12; k++) { const t = k / 12, x = hx - r * 1.04 + t * r * 2.08, yy = y + 4 - Math.sin(t * Math.PI) * 26; g.quadraticCurveTo(x - r * 0.09, yy - 14, x, yy - 6); }
    for (let k = 12; k >= 0; k--) { const t = k / 12, x = hx - r * 1.04 + t * r * 2.08, yy = y + 34 - Math.sin(t * Math.PI) * 22; g.quadraticCurveTo(x + r * 0.09, yy + 12, x, yy + 4); }
    g.closePath(); g.fill(); g.lineWidth = 6; g.stroke();
    g.fillStyle = '#E6E3F0'; for (let k = 1; k < 12; k += 2) { const t = k / 12; g.beginPath(); g.arc(hx - r * 1.0 + t * r * 2.0, y + 18 - Math.sin(t * Math.PI) * 24, 5, 0, 7); g.fill(); } }
    const px = hx + r * 1.64, py = y + 104; g.fillStyle = fur; g.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2, d = k % 2 ? 26 : 32; g.lineTo(px + Math.cos(a) * d, py + Math.sin(a) * d); } g.closePath(); g.fill(); g.lineWidth = 5; g.stroke();
    g.fillStyle = sh(fur, 0.85); g.beginPath(); g.arc(px + 8, py + 8, 12, 0, 7); g.fill();
    return true;
  }
  return false;
}

/** fluffy slippers instead of shoes (called from the shoe drawer) */
export function slipper(g, L, fx, fy, side) {
  const c = L.slippers; g.strokeStyle = INK; g.lineWidth = 6;
  g.fillStyle = c; g.beginPath(); g.ellipse(fx + side * 14, fy - 10, 40, 20, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = L.slipperFur || '#FFFFFF'; g.beginPath();
  for (let k = 0; k < 10; k++) { const a = Math.PI * (1.05 + k * 0.1), d = k % 2 ? 18 : 24; g.lineTo(fx + side * 14 + Math.cos(a) * d * 1.5, fy - 14 + Math.sin(a) * d); }
  g.closePath(); g.fill(); g.lineWidth = 4; g.stroke();
  g.fillStyle = sh(c, 0.75); g.fillRect(fx + side * 14 - 36, fy - 2, 72, 6);
  g.strokeStyle = INK; g.lineWidth = 15;
}

// ---------- held props: (g, x, y) ----------
export const DPROPS = {
  /** dream journal: hardback notebook with an elastic band, a moon on the cover and a ribbon bookmark */
  journal: (col = '#7A4FE0') => (g, x, y) => { g.save(); g.translate(x + 10, y + 72); g.rotate(0.08); g.strokeStyle = INK; g.lineWidth = 5;
    g.fillStyle = '#FBF6EA'; g.beginPath(); g.roundRect(-52, -70, 112, 146, 8); g.fill(); g.stroke();
    g.fillStyle = col; g.beginPath(); g.roundRect(-58, -76, 112, 146, 10); g.fill(); g.stroke();
    g.fillStyle = sh(col, 0.72); g.fillRect(-58, -76, 16, 146); g.strokeRect(-58, -76, 16, 146);
    crescent(g, 8, -24, 26, '#F6C945', col, -0.5, 3.5); twinkle(g, 30, -46, 9, '#FFF3C4', 2); twinkle(g, -16, 8, 7, '#FFF3C4', 2);
    g.fillStyle = '#FBF6EA'; g.beginPath(); g.roundRect(-26, 26, 64, 22, 4); g.fill(); g.lineWidth = 3; g.stroke();
    g.fillStyle = INK; g.font = '900 14px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DREAMS', 6, 38);
    g.fillStyle = '#E8734A'; g.beginPath(); g.moveTo(30, 68); g.lineTo(42, 68); g.lineTo(42, 100); g.lineTo(36, 92); g.lineTo(30, 100); g.closePath(); g.fill(); g.lineWidth = 3; g.stroke();
    g.fillStyle = '#1F1C33'; g.fillRect(44, -76, 8, 146);
    g.restore(); },
  /** cocoa mug: rounded mug with a handle, a moon decal, foam + mini marshmallows and wavy steam */
  mug: (col = '#F6C945') => (g, x, y) => { g.save(); g.translate(x + 52, y - 6); g.strokeStyle = INK; g.lineWidth = 6;
    g.beginPath(); g.ellipse(-46, 6, 20, 24, 0, 0, 7); g.stroke(); g.lineWidth = 5;
    g.fillStyle = col; g.beginPath(); g.moveTo(-38, -36); g.lineTo(38, -36); g.lineTo(32, 44); g.quadraticCurveTo(0, 56, -32, 44); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = sh(col, 0.8); g.beginPath(); g.moveTo(14, -34); g.lineTo(36, -34); g.lineTo(31, 42); g.lineTo(12, 48); g.closePath(); g.fill();
    crescent(g, -4, 6, 14, '#FFFFFF', col, -0.4, 2.5);
    g.fillStyle = '#7A4A2E'; g.beginPath(); g.ellipse(0, -36, 38, 10, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#FFFFFF'; [[-16, -38], [2, -40], [16, -36], [-4, -34]].forEach(([a, b]) => { g.beginPath(); g.roundRect(a - 6, b - 5, 12, 10, 3); g.fill(); g.lineWidth = 2.5; g.stroke(); });
    g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 5; [-14, 12].forEach((dx, i) => { g.beginPath(); g.moveTo(dx, -54); g.bezierCurveTo(dx - 14, -70, dx + 14, -84, dx, -102 - i * 8); g.stroke(); });
    g.restore(); },
  /** star lantern: brass top ring + handle, glass body with a glowing star inside and a halo */
  lantern: (glow = '#FFE27A') => (g, x, y) => { g.save(); g.translate(x, y + 6);
    const gl = g.createRadialGradient(0, 70, 10, 0, 70, 150); gl.addColorStop(0, 'rgba(255,230,140,0.55)'); gl.addColorStop(1, 'rgba(255,230,140,0)'); g.fillStyle = gl; g.beginPath(); g.arc(0, 70, 150, 0, 7); g.fill();
    g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 18, Math.PI, 0); g.stroke();
    g.fillStyle = '#C9922E'; g.beginPath(); g.moveTo(-30, 30); g.lineTo(30, 30); g.lineTo(20, 10); g.lineTo(-20, 10); g.closePath(); g.fill(); g.lineWidth = 5; g.stroke();
    g.beginPath(); g.arc(0, 4, 8, 0, 7); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,246,210,0.9)'; g.beginPath(); g.roundRect(-34, 30, 68, 84, 12); g.fill(); g.stroke();
    twinkle(g, 0, 72, 26, glow, 3); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(-26, 38, 7, 60);
    g.strokeStyle = '#C9922E'; g.lineWidth = 5; [-34, 34].forEach((dx) => { g.beginPath(); g.moveTo(dx, 30); g.lineTo(dx, 114); g.stroke(); });
    g.fillStyle = '#C9922E'; g.strokeStyle = INK; g.beginPath(); g.roundRect(-38, 112, 76, 16, 5); g.fill(); g.stroke();
    g.restore(); },
};
