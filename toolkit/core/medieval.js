// Medieval church dress-code kit for Dex: parti-coloured noble doublet with ermine hem, russet pilgrim tunic with a
// rope belt and scallop badge, modern host overcoat over a roll-neck; chaperon hat, cowl, gold chain collar,
// coloured hose, poulaines (long pointed shoes), turnshoes, and held props (candle, pilgrim staff, tailor's ruler).
// Hooked from toon.js (pattern, neck, hat, shoe, hose).
export const INK = '#1F1C33';
const LW = 9;
export function sh(hex, k = 0.78) {
  const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
  return '#' + ((1 << 24) + (f((n >> 16) & 255) << 16) + (f((n >> 8) & 255) << 8) + f(n & 255)).toString(16).slice(1);
}
const GOLD = '#F2C230', GOLD_D = '#B8862A';

function ermine(g, x0, x1, y, h) {                      // white fur band with black ermine tails
  g.fillStyle = '#FBF8F0'; g.fillRect(x0, y, x1 - x0, h);
  g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
  g.strokeStyle = 'rgba(180,170,150,0.6)'; g.lineWidth = 2;
  for (let x = x0 + 4; x < x1; x += 9) { g.beginPath(); g.moveTo(x, y + 3); g.lineTo(x + 3, y + h - 4); g.stroke(); }
  g.fillStyle = '#15131F';
  for (let x = x0 + 18, k = 0; x < x1 - 6; x += 36, k++) { const yy = y + h * (k % 2 ? 0.62 : 0.36);
    g.beginPath(); g.moveTo(x, yy - 9); g.quadraticCurveTo(x + 5, yy, x, yy + 9); g.quadraticCurveTo(x - 5, yy, x, yy - 9); g.fill();
    g.beginPath(); g.moveTo(x - 6, yy - 10); g.lineTo(x + 6, yy - 10); g.lineWidth = 3; g.strokeStyle = '#15131F'; g.stroke(); }
}
function scallop(g, x, y, s, col = '#F6E7C8') {         // pilgrim's scallop shell badge
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 3.5; g.fillStyle = col;
  g.beginPath(); g.moveTo(0, 18); for (let k = 0; k <= 8; k++) { const a = Math.PI * (1.12 + k * 0.76 / 8) ; g.lineTo(Math.cos(a) * 24, 6 + Math.sin(a) * 26); } g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = sh(col, 0.7); g.lineWidth = 2.5; for (let k = 1; k < 8; k++) { const a = Math.PI * (1.12 + k * 0.76 / 8); g.beginPath(); g.moveTo(0, 16); g.lineTo(Math.cos(a) * 21, 6 + Math.sin(a) * 23); g.stroke(); }
  g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.roundRect(-9, 14, 18, 8, 2); g.fill(); g.stroke();
  g.fillStyle = '#C0392B'; g.beginPath(); g.moveTo(-3, 0); g.lineTo(3, 0); g.lineTo(3, -6); g.lineTo(8, -6); g.lineTo(8, -11); g.lineTo(3, -11); g.lineTo(3, -16); g.lineTo(-3, -16); g.lineTo(-3, -11); g.lineTo(-8, -11); g.lineTo(-8, -6); g.lineTo(-3, -6); g.closePath(); g.fill();
  g.restore();
}

export function pattern(g, L, bx, top, bot, bw) {
  const p = L.pattern, c = L.body;
  if (p === 'parti') {                                   // noble's parti-coloured doublet: two halves, gold buttons, brocade, ermine hem, low gold belt
    const c2 = L.patCol || '#2340B8';
    g.fillStyle = c2; g.fillRect(bx, top - 30, 260, bot - top + 60);
    // brocade diamonds on each half
    [[c, -1], [c2, 1]].forEach(([col, s]) => { g.strokeStyle = sh(col, 1.28); g.lineWidth = 2.5; g.globalAlpha = 0.7;
      for (let y = top + 20; y < bot - 60; y += 34) for (let x = bx + s * 16; Math.abs(x - bx) < 200; x += s * 34) {
        g.beginPath(); g.moveTo(x, y - 12); g.lineTo(x + 10, y); g.lineTo(x, y + 12); g.lineTo(x - 10, y); g.closePath(); g.stroke();
        g.fillStyle = sh(col, 1.35); g.beginPath(); g.arc(x, y, 2.5, 0, 7); g.fill(); }
      g.globalAlpha = 1; });
    // pleats
    g.strokeStyle = 'rgba(0,0,0,0.22)'; g.lineWidth = 4; [-70, -40, 40, 70].forEach((dx) => { g.beginPath(); g.moveTo(bx + dx, top + 160); g.quadraticCurveTo(bx + dx * 1.15, bot - 60, bx + dx * 1.25, bot); g.stroke(); });
    // centre placket + gold buttons
    g.fillStyle = sh(c, 0.7); g.fillRect(bx - 5, top - 10, 10, bot - top);
    for (let y = top + 34; y < bot - 80; y += 30) { g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(bx, y, 7, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#FFF3B0'; g.beginPath(); g.arc(bx - 2, y - 2, 2.5, 0, 7); g.fill(); }
    // low-slung gold belt with plaques and a hanging purse
    const by = bot - 98; g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(bx - 200, by - 8); g.quadraticCurveTo(bx, by + 26, bx + 200, by - 8); g.lineTo(bx + 200, by + 8); g.quadraticCurveTo(bx, by + 42, bx - 200, by + 8); g.closePath(); g.fill(); g.stroke();
    for (let k = -3; k <= 3; k++) { const x = bx + k * 26, y = by + 16 - Math.abs(k) * 2.4; g.fillStyle = k % 2 ? '#C0392B' : '#2E8B57'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); g.lineWidth = 2; g.stroke(); }
    g.fillStyle = '#6B3B24'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(bx + 46, by + 22); g.lineTo(bx + 82, by + 18); g.quadraticCurveTo(bx + 92, by + 64, bx + 64, by + 70); g.quadraticCurveTo(bx + 40, by + 66, bx + 46, by + 22); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = GOLD; g.beginPath(); g.arc(bx + 64, by + 30, 5, 0, 7); g.fill(); g.lineWidth = 2; g.stroke();
    ermine(g, bx - 220, bx + 220, bot - 46, 54);
    return true;
  }
  if (p === 'tunic') {                                   // russet wool pilgrim tunic: weave texture, patch, rope belt, scallop badge
    g.strokeStyle = 'rgba(255,255,255,0.08)'; g.lineWidth = 2; for (let y = top - 10; y < bot + 10; y += 7) { g.beginPath(); g.moveTo(bx - 200, y); g.lineTo(bx + 200, y + 3); g.stroke(); }
    g.strokeStyle = 'rgba(0,0,0,0.08)'; for (let x = bx - 200; x < bx + 200; x += 7) { g.beginPath(); g.moveTo(x, top - 10); g.lineTo(x + 2, bot + 10); g.stroke(); }
    // neckline slit with lacing
    g.fillStyle = sh(c, 0.6); g.beginPath(); g.moveTo(bx - 14, top - 6); g.lineTo(bx, top + 70); g.lineTo(bx + 14, top - 6); g.closePath(); g.fill();
    g.strokeStyle = '#E8D9B8'; g.lineWidth = 3; [16, 34, 52].forEach((dy) => { g.beginPath(); g.moveTo(bx - 12 + dy * 0.15, top + dy); g.lineTo(bx + 12 - dy * 0.15, top + dy + 8); g.stroke(); });
    // patched knee-level square
    g.save(); g.translate(bx - 60, bot - 66); g.rotate(-0.08); g.fillStyle = L.patch || '#8A6A3A'; g.strokeStyle = INK; g.lineWidth = 3; g.fillRect(-22, -20, 44, 38); g.strokeRect(-22, -20, 44, 38);
    g.strokeStyle = '#E8D9B8'; g.lineWidth = 2; g.setLineDash([4, 4]); g.strokeRect(-18, -16, 36, 30); g.setLineDash([]); g.restore();
    // rope belt with knot and hanging ends
    const by = top + 168; g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.moveTo(bx - 200, by); g.quadraticCurveTo(bx, by + 16, bx + 200, by); g.stroke();
    g.strokeStyle = '#D9B877'; g.lineWidth = 8; g.beginPath(); g.moveTo(bx - 200, by); g.quadraticCurveTo(bx, by + 16, bx + 200, by); g.stroke();
    g.strokeStyle = '#A8874A'; g.lineWidth = 2; for (let x = bx - 120; x < bx + 120; x += 10) { const y = by + 8 - Math.pow((x - bx) / 200, 2) * 8; g.beginPath(); g.moveTo(x, y - 4); g.lineTo(x + 6, y + 4); g.stroke(); }
    [[-26, 0.15], [-14, -0.1]].forEach(([dx, a]) => { g.save(); g.translate(bx + dx, by + 8); g.rotate(a); g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-6, 50, 4, 96); g.stroke(); g.strokeStyle = '#D9B877'; g.lineWidth = 6; g.stroke(); g.restore(); });
    g.fillStyle = '#D9B877'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(bx - 20, by + 8, 14, 11, 0, 0, 7); g.fill(); g.stroke();
    scallop(g, bx + 62, top + 134, 1.0);
    g.fillStyle = sh(c, 0.72); g.fillRect(bx - 200, bot - 26, 400, 40); g.strokeStyle = sh(c, 0.5); g.lineWidth = 3; g.beginPath(); g.moveTo(bx - 200, bot - 26); g.lineTo(bx + 200, bot - 26); g.stroke();
    return true;
  }
  if (p === 'overcoat') {                                // modern host: wool overcoat, notch lapels open over a roll-neck, buttons, pockets
    const tee = L.tee || '#F1E6CF';
    g.fillStyle = tee; g.beginPath(); g.moveTo(bx - 46, top - 20); g.lineTo(bx + 46, top - 20); g.lineTo(bx + 20, bot - 40); g.lineTo(bx - 20, bot - 40); g.closePath(); g.fill();
    g.strokeStyle = sh(tee, 0.8); g.lineWidth = 3; for (let x = bx - 36; x <= bx + 36; x += 9) { g.beginPath(); g.moveTo(x, top + 20); g.lineTo(x * 0.6 + bx * 0.4, bot - 60); g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,0.07)'; g.lineWidth = 2; for (let y = top; y < bot; y += 6) { g.beginPath(); g.moveTo(bx - 200, y); g.lineTo(bx + 200, y + 2); g.stroke(); }
    [-1, 1].forEach((s) => { g.fillStyle = sh(c, 1.08); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath();
      g.moveTo(bx + s * 46, top - 16); g.lineTo(bx + s * 92, top + 30); g.lineTo(bx + s * 78, top + 54); g.lineTo(bx + s * 96, top + 70); g.lineTo(bx + s * 22, bot - 120); g.lineTo(bx + s * 24, top + 40); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = 'rgba(0,0,0,0.18)'; g.beginPath(); g.moveTo(bx + s * 22, bot - 120); g.lineTo(bx + s * 96, top + 70); g.lineTo(bx + s * 100, top + 84); g.lineTo(bx + s * 28, bot - 110); g.closePath(); g.fill();
      g.fillStyle = sh(c, 0.75); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(bx + s * 52, bot - 86); g.lineTo(bx + s * 110, bot - 96); g.lineTo(bx + s * 112, bot - 82); g.lineTo(bx + s * 54, bot - 72); g.closePath(); g.fill(); g.stroke(); });
    g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(bx - 20, bot - 120); g.lineTo(bx + 4, bot + 10); g.stroke();
    [bot - 104, bot - 56].forEach((y) => { g.fillStyle = '#2A1A20'; g.beginPath(); g.arc(bx + 26, y, 7, 0, 7); g.fill(); g.strokeStyle = '#7A5A60'; g.lineWidth = 2; g.stroke(); });
    if (L.pin) {} // reserved
    return true;
  }
  if (p === 'chasuble') {                                // priest / cardinal vestment: bell chasuble with a gold Y-orphrey cross, white alb hem
    const gold = L.patCol || GOLD;
    g.fillStyle = sh(c, 1.15); g.globalAlpha = 0.5; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(bx + k * 40, top + 30); g.quadraticCurveTo(bx + k * 52, bot - 80, bx + k * 60, bot + 10); g.lineWidth = 3; g.strokeStyle = sh(c, 0.8); g.stroke(); } g.globalAlpha = 1;
    g.fillStyle = gold; g.strokeStyle = INK; g.lineWidth = 3;
    g.beginPath(); g.moveTo(bx - 70, top - 10); g.lineTo(bx - 50, top - 10); g.lineTo(bx + 4, top + 96); g.lineTo(bx - 4, top + 120); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(bx + 70, top - 10); g.lineTo(bx + 50, top - 10); g.lineTo(bx - 4, top + 96); g.lineTo(bx + 4, top + 120); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.rect(bx - 12, top + 96, 24, bot - top); g.fill(); g.stroke();
    g.fillStyle = sh(gold, 0.75); for (let y = top + 120; y < bot - 20; y += 26) { g.beginPath(); g.arc(bx, y, 5, 0, 7); g.fill(); }
    g.fillStyle = '#F4F1EA'; g.fillRect(bx - 200, bot - 30, 400, 40); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(bx - 200, bot - 30); g.quadraticCurveTo(bx, bot - 44, bx + 200, bot - 30); g.stroke();
    return true;
  }
  if (p === 'bodice') {                                  // woman's kirtle: fitted bodice with front lacing, square neckline trim, low belt
    const tr = L.patCol || GOLD;
    g.fillStyle = sh(c, 0.82); g.beginPath(); g.moveTo(bx - 60, top - 10); g.lineTo(bx + 60, top - 10); g.lineTo(bx + 40, top + 40); g.lineTo(bx - 40, top + 40); g.closePath(); g.fill();
    g.strokeStyle = tr; g.lineWidth = 6; g.beginPath(); g.moveTo(bx - 62, top - 8); g.lineTo(bx - 42, top + 42); g.lineTo(bx + 42, top + 42); g.lineTo(bx + 62, top - 8); g.stroke();
    g.strokeStyle = '#F4F1EA'; g.lineWidth = 3; for (let y = top + 56; y < top + 170; y += 16) { g.beginPath(); g.moveTo(bx - 10, y); g.lineTo(bx + 10, y + 8); g.moveTo(bx + 10, y); g.lineTo(bx - 10, y + 8); g.stroke(); }
    const by = top + 186; g.fillStyle = tr; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(bx - 200, by); g.quadraticCurveTo(bx, by + 22, bx + 200, by); g.lineTo(bx + 200, by + 12); g.quadraticCurveTo(bx, by + 34, bx - 200, by + 12); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(bx - 8, by + 18); g.lineTo(bx - 4, by + 90); g.lineTo(bx + 4, by + 90); g.lineTo(bx + 8, by + 18); g.closePath(); g.fill(); g.stroke();
    return true;
  }
  return false;
}

export function neck(g, L, bx, top) {
  if (L.neck === 'chaincollar') {                        // heavy gold chain of office with a jewelled pendant
    g.strokeStyle = INK; g.lineWidth = 3;
    for (let k = 0; k <= 16; k++) { const t = k / 16, a = Math.PI * (0.08 + t * 0.84), x = bx + Math.cos(a) * 92, y = top + 8 + Math.sin(a) * 66;
      g.fillStyle = k % 2 ? GOLD : GOLD_D; g.beginPath(); g.ellipse(x, y, k % 2 ? 9 : 7, k % 2 ? 7 : 9, a, 0, 7); g.fill(); g.stroke(); }
    const py = top + 92; g.fillStyle = GOLD; g.beginPath(); g.moveTo(bx, py - 20); g.lineTo(bx + 18, py); g.lineTo(bx, py + 24); g.lineTo(bx - 18, py); g.closePath(); g.fill(); g.lineWidth = 4; g.stroke();
    g.fillStyle = '#C0392B'; g.beginPath(); g.arc(bx, py + 1, 8, 0, 7); g.fill(); g.lineWidth = 2; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(bx - 3, py - 2, 2.5, 0, 7); g.fill();
    return true;
  }
  if (L.neck === 'cowl') {                               // hood pushed down: thick folded cowl round the shoulders, short cape points
    const c = L.neckCol || '#3E7D4A'; g.strokeStyle = INK; g.lineWidth = 6; g.fillStyle = c;
    g.beginPath(); g.moveTo(bx - 118, top + 6); g.quadraticCurveTo(bx - 130, top + 70, bx - 96, top + 104); g.lineTo(bx - 60, top + 84); g.lineTo(bx - 30, top + 118); g.lineTo(bx, top + 92); g.lineTo(bx + 30, top + 118); g.lineTo(bx + 60, top + 84); g.lineTo(bx + 96, top + 104); g.quadraticCurveTo(bx + 130, top + 70, bx + 118, top + 6); g.quadraticCurveTo(bx, -30 + top, bx - 118, top + 6); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = sh(c, 0.75); g.beginPath(); g.ellipse(bx, top + 10, 92, 30, 0, 0, 7); g.fill(); g.stroke();
    g.strokeStyle = sh(c, 0.62); g.lineWidth = 4; [-70, -34, 34, 70].forEach((dx) => { g.beginPath(); g.moveTo(bx + dx * 0.9, top + 36); g.quadraticCurveTo(bx + dx * 1.02, top + 62, bx + dx * 0.92, top + 92); g.stroke(); });
    g.strokeStyle = sh(c, 1.3); g.lineWidth = 3; g.beginPath(); g.ellipse(bx, top + 10, 80, 22, 0, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
    return true;
  }
  if (L.neck === 'rollneck') {
    const c = L.tee || '#F1E6CF'; g.strokeStyle = INK; g.lineWidth = 6; g.fillStyle = c;
    g.beginPath(); g.roundRect(bx - 52, top - 24, 104, 44, 18); g.fill(); g.stroke();
    g.strokeStyle = sh(c, 0.8); g.lineWidth = 3; for (let x = bx - 44; x <= bx + 44; x += 9) { g.beginPath(); g.moveTo(x, top - 18); g.lineTo(x, top + 14); g.stroke(); }
    return true;
  }
  return false;
}

export function hat(g, L, hx, hy, r) {
  const top = hy - r * 0.97;

  if (L.hat === 'galero') {                              // cardinal's wide flat red hat with hanging tassel cords
    const c = L.hatCol || '#C8102E'; g.strokeStyle = INK; g.lineWidth = 7;
    [-1, 1].forEach((s2) => { g.strokeStyle = c; g.lineWidth = 6; g.beginPath(); g.moveTo(hx + s2 * r * 1.2, top + 64); g.quadraticCurveTo(hx + s2 * r * 1.45, hy + 40, hx + s2 * r * 1.3, hy + 160); g.stroke();
      g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = 3; for (let k = 0; k < 3; k++) { const ty = hy + 100 + k * 34, tx = hx + s2 * (r * 1.32 + k * 8); g.beginPath(); g.moveTo(tx, ty - 10); g.lineTo(tx + 12, ty + 18); g.lineTo(tx - 12, ty + 18); g.closePath(); g.fill(); g.stroke(); } });
    g.strokeStyle = INK; g.lineWidth = 7; g.fillStyle = c; g.beginPath(); g.ellipse(hx, top + 60, r * 1.55, 34, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = sh(c, 1.2); g.beginPath(); g.ellipse(hx - 40, top + 50, r * 0.9, 10, 0, 0, 7); g.fill();
    g.fillStyle = c; g.beginPath(); g.moveTo(hx - r * 0.72, top + 56); g.quadraticCurveTo(hx - r * 0.7, top - 12, hx, top - 16); g.quadraticCurveTo(hx + r * 0.7, top - 12, hx + r * 0.72, top + 56); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.ellipse(hx - 40, top + 14, 30, 12, -0.2, 0, 7); g.fill();
    return true;
  }
  if (L.hat === 'skullcap') {                            // priest's small black/red zucchetto over a tonsure
    const c = L.hatCol || '#1F1C33'; g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(hx, top + 26, r * 0.55, 40, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.2)'; g.beginPath(); g.ellipse(hx - 20, top + 6, 22, 8, 0, 0, 7); g.fill(); return true;
  }
  if (L.hat === 'chaperon') {                            // 15th c. chaperon: padded roll (bourrelet) + gathered crown + long draped liripipe tail
    const c = L.hatCol || '#B3122E', c2 = L.band || '#2340B8'; g.strokeStyle = INK; g.lineWidth = 7;
    // liripipe tail hanging down the viewer's right, behind shoulder
    g.fillStyle = sh(c, 0.85); g.beginPath(); g.moveTo(hx + r * 0.7, top + 40); g.bezierCurveTo(hx + r * 1.5, top + 30, hx + r * 1.4, hy + 80, hx + r * 1.28, hy + 210);
    g.lineTo(hx + r * 1.05, hy + 214); g.bezierCurveTo(hx + r * 1.12, hy + 90, hx + r * 1.1, top + 90, hx + r * 0.55, top + 70); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = sh(c, 0.62); g.lineWidth = 3; g.beginPath(); g.moveTo(hx + r * 1.2, top + 90); g.bezierCurveTo(hx + r * 1.28, hy + 40, hx + r * 1.22, hy + 120, hx + r * 1.17, hy + 205); g.stroke();
    g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(hx + r * 1.05, hy + 214); g.lineTo(hx + r * 1.28, hy + 210); g.lineTo(hx + r * 1.2, hy + 232); g.closePath(); g.fill(); g.stroke();
    // gathered crown (cockscomb folds) rising above the roll
    g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - r * 0.86, top + 46);
    g.bezierCurveTo(hx - r * 0.9, top - 60, hx - r * 0.2, top - 110, hx + r * 0.1, top - 70);
    g.bezierCurveTo(hx + r * 0.4, top - 120, hx + r * 1.1, top - 60, hx + r * 0.9, top + 46); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = sh(c, 0.66); g.lineWidth = 4; [[-0.6, -40], [-0.25, -70], [0.1, -62], [0.45, -78], [0.72, -36]].forEach(([k, dy]) => { g.beginPath(); g.moveTo(hx + k * r, top + 40); g.quadraticCurveTo(hx + k * r + 12, top + dy * 0.4, hx + k * r - 4, top + dy); g.stroke(); });
    g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.ellipse(hx - r * 0.4, top - 30, 22, 40, -0.4, 0, 7); g.fill();
    // padded roll
    const roll = new Path2D(); roll.ellipse(hx, top + 58, r * 1.1, 40, 0, 0, Math.PI * 2);
    g.fillStyle = c2; g.fill(roll); g.save(); g.clip(roll);
    g.strokeStyle = sh(c2, 0.68); g.lineWidth = 6; for (let x = hx - r * 1.2; x < hx + r * 1.2; x += 26) { g.beginPath(); g.moveTo(x, top + 20); g.quadraticCurveTo(x + 18, top + 58, x + 4, top + 100); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.ellipse(hx - 30, top + 40, r * 0.8, 9, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(0,0,0,0.2)'; g.beginPath(); g.ellipse(hx + 40, top + 86, r * 0.9, 12, 0, 0, 7); g.fill(); g.restore();
    g.strokeStyle = INK; g.lineWidth = 7; g.stroke(roll);
    // gold brooch with a feather
    g.save(); g.translate(hx - r * 0.55, top + 48); g.rotate(-0.5);
    g.fillStyle = '#F4F1EA'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-30, -40, -20, -110, 8, -150); g.bezierCurveTo(20, -100, 26, -40, 0, 0); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#C9C2B0'; g.lineWidth = 2; for (let k = 1; k < 9; k++) { g.beginPath(); g.moveTo(2 + k * 0.6, -k * 15); g.lineTo(-14 + k * 0.4, -k * 15 + 12); g.moveTo(2 + k * 0.6, -k * 15); g.lineTo(14, -k * 15 + 10); g.stroke(); }
    g.restore();
    g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(hx - r * 0.55, top + 52, 14, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#2E8B57'; g.beginPath(); g.arc(hx - r * 0.55, top + 52, 6, 0, 7); g.fill();
    return true;
  }
  if (L.hat === 'veil' || L.hat === 'hoodup') {          // veil + wimple (or a peasant hood): cloth wraps the head, chin and neck, face oval left open
    const hood = L.hat === 'hoodup', c = L.hatCol || (hood ? '#5A6E3A' : '#F7F3EA');
    const cl = new Path2D();
    cl.moveTo(hx, top - (hood ? 46 : 26));
    cl.bezierCurveTo(hx + r * 1.3, top - 30, hx + r * 1.36, hy + 40, hx + r * (hood ? 1.3 : 1.42), hy + r * 1.25);
    cl.lineTo(hx - r * (hood ? 1.3 : 1.42), hy + r * 1.25);
    cl.bezierCurveTo(hx - r * 1.36, hy + 40, hx - r * 1.3, top - 30, hx, top - (hood ? 46 : 26)); cl.closePath();
    const face = new Path2D(); face.ellipse(hx, hy + 18, r * 0.66, r * 0.7, 0, 0, Math.PI * 2);
    g.save(); const both = new Path2D(); both.addPath(cl); both.addPath(face);
    g.fillStyle = c; g.fill(both, 'evenodd');
    g.save(); g.clip(cl); g.strokeStyle = sh(c, 0.82); g.lineWidth = 4;
    [-1, 1].forEach((k) => { [1.0, 1.14, 1.26].forEach((d) => { g.beginPath(); g.moveTo(hx + k * r * d * 0.7, top + 20); g.quadraticCurveTo(hx + k * r * d, hy, hx + k * r * d * 1.06, hy + r * 1.2); g.stroke(); }); });
    if (L.veilGold) { g.strokeStyle = '#F2C230'; g.lineWidth = 5; g.beginPath(); g.ellipse(hx, hy + 10, r * 0.96, r * 0.94, 0, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#F2C230'; for (let k = 0; k < 26; k++) { const a = k / 26 * Math.PI * 2; g.beginPath(); g.arc(hx + Math.cos(a) * r * 1.12, hy + 10 + Math.sin(a) * r * 1.08, 4, 0, 7); g.fill(); }
      g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(hx - r * 0.9, top + 40, 18, 60, 0.3, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(0,0,0,0.12)'; g.beginPath(); g.ellipse(hx + r * 1.1, hy + 40, 50, r * 1.3, 0, 0, 7); g.fill();
    g.restore();
    g.strokeStyle = INK; g.lineWidth = 7; g.stroke(cl); g.lineWidth = 5; g.stroke(face);
    if (!hood) { g.strokeStyle = sh(c, 0.75); g.lineWidth = 4; g.beginPath(); g.moveTo(hx - r * 0.95, top + 46); g.quadraticCurveTo(hx, top - 10, hx + r * 0.95, top + 46); g.stroke(); }
    g.restore(); return true;
  }
  return false;
}

/** coloured hose over the stick legs (parti: different colour each leg) */
export function hose(g, L, side) {
  if (!L.hose) return null;
  return Array.isArray(L.hose) ? L.hose[side < 0 ? 0 : 1] : L.hose;
}

/** shoes: poulaines (long pointed toes, stuffed tip) or simple leather turnshoes */
export function shoe(g, L, fx, fy, side) {
  g.strokeStyle = INK; g.lineWidth = 6;
  if (L.feet === 'poulaine') {
    const c = L.shoeCol || '#2A1A16', len = L.toeLen || 150;
    g.fillStyle = c; g.beginPath(); g.moveTo(fx - side * 24, fy - 2); g.quadraticCurveTo(fx - side * 26, fy - 34, fx, fy - 30);
    g.quadraticCurveTo(fx + side * 40, fy - 26, fx + side * (len * 0.55), fy - 14); g.quadraticCurveTo(fx + side * len * 0.9, fy - 10, fx + side * len, fy - 34);
    g.quadraticCurveTo(fx + side * len * 0.86, fy + 4, fx + side * len * 0.5, fy + 4); g.lineTo(fx - side * 20, fy + 4); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.ellipse(fx + side * len * 0.4, fy - 14, len * 0.18, 4, side * 0.05, 0, 7); g.fill();
    g.strokeStyle = GOLD; g.lineWidth = 3; g.beginPath(); g.moveTo(fx - side * 14, fy - 28); g.quadraticCurveTo(fx + side * 6, fy - 16, fx + side * 18, fy - 26); g.stroke();
    g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.arc(fx + side * len, fy - 34, 5, 0, 7); g.fill(); g.stroke();
  } else if (L.feet === 'turnshoe') {
    const c = L.shoeCol || '#6B4226';
    g.fillStyle = c; g.beginPath(); g.moveTo(fx - side * 22, fy + 2); g.quadraticCurveTo(fx - side * 24, fy - 38, fx + side * 2, fy - 38); g.quadraticCurveTo(fx + side * 40, fy - 30, fx + side * 46, fy - 4); g.quadraticCurveTo(fx + side * 44, fy + 6, fx + side * 30, fy + 6); g.lineTo(fx - side * 18, fy + 6); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = sh(c, 0.6); g.lineWidth = 3; g.beginPath(); g.moveTo(fx - side * 20, fy - 22); g.lineTo(fx + side * 10, fy - 26); g.stroke();
    g.fillStyle = '#E8D9B8'; g.beginPath(); g.arc(fx + side * 12, fy - 26, 3.5, 0, 7); g.fill();
  } else return false;
  g.strokeStyle = INK; g.lineWidth = 15; return true;
}

export const MPROPS = {
  /** church candle: wax pillar in a brass holder, flame with a soft glow */
  candle: (g, x, y) => { g.save(); g.translate(x, y - 4); g.strokeStyle = INK; g.lineWidth = 4;
    const gl = g.createRadialGradient(0, -128, 4, 0, -128, 90); gl.addColorStop(0, 'rgba(255,214,120,0.75)'); gl.addColorStop(1, 'rgba(255,214,120,0)'); g.fillStyle = gl; g.beginPath(); g.arc(0, -128, 90, 0, 7); g.fill();
    g.fillStyle = '#C99A3A'; g.beginPath(); g.ellipse(0, 18, 34, 10, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.roundRect(-10, -6, 20, 24, 4); g.fill(); g.stroke();
    g.fillStyle = '#FBF3DC'; g.beginPath(); g.roundRect(-14, -96, 28, 92, 4); g.fill(); g.stroke(); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(4, -94, 8, 88);
    g.fillStyle = '#FBF3DC'; g.beginPath(); g.moveTo(-14, -92); g.quadraticCurveTo(-18, -70, -12, -64); g.quadraticCurveTo(-8, -80, -6, -92); g.fill();
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -96); g.lineTo(0, -106); g.stroke();
    g.fillStyle = '#FFB13B'; g.beginPath(); g.moveTo(0, -150); g.quadraticCurveTo(16, -118, 0, -104); g.quadraticCurveTo(-16, -118, 0, -150); g.fill(); g.stroke();
    g.fillStyle = '#FFF4C2'; g.beginPath(); g.ellipse(0, -116, 5, 10, 0, 0, 7); g.fill();
    g.restore(); },
  /** pilgrim's staff with a gourd water bottle */
  staff: (g, x, y) => { g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(-2, 300); g.lineTo(4, -330); g.stroke();
    g.strokeStyle = '#8A5A30'; g.lineWidth = 9; g.stroke(); g.strokeStyle = '#5E3A1C'; g.lineWidth = 2; [-260, -120, 60, 200].forEach((yy) => { g.beginPath(); g.moveTo(-3, yy); g.lineTo(5, yy + 10); g.stroke(); });
    g.fillStyle = '#D9A548'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(20, -236, 18, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(22, -196, 26, 30, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.3)'; g.beginPath(); g.ellipse(14, -204, 7, 12, 0, 0, 7); g.fill();
    g.strokeStyle = '#7A4A2E'; g.lineWidth = 4; g.beginPath(); g.moveTo(4, -262); g.lineTo(20, -254); g.stroke();
    g.restore(); },
  /** wooden tailor's rule marked in inches, for measuring shoe points */
  ruler: (g, x, y) => { g.save(); g.translate(x + 6, y - 4); g.rotate(-1.2); g.strokeStyle = INK; g.lineWidth = 4;
    g.fillStyle = '#E8C27A'; g.beginPath(); g.roundRect(-14, -150, 28, 210, 4); g.fill(); g.stroke();
    g.fillStyle = '#C99A4A'; g.fillRect(4, -148, 8, 206);
    g.strokeStyle = INK; g.lineWidth = 2; for (let k = 0; k < 20; k++) { const yy = -140 + k * 10; g.beginPath(); g.moveTo(-14, yy); g.lineTo(k % 4 ? -6 : 2, yy); g.stroke(); }
    g.restore(); },
  /** a chaperon hat held in the hand (doffed for church) */
  hatInHand: (g, x, y) => { g.save(); g.translate(x + 4, y + 10); g.rotate(0.25); g.strokeStyle = INK; g.lineWidth = 5;
    g.fillStyle = '#6A1B9A'; g.beginPath(); g.ellipse(0, 0, 58, 26, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#8A3AB8'; g.beginPath(); g.ellipse(0, -14, 40, 30, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#5A1580'; g.beginPath(); g.moveTo(40, 6); g.quadraticCurveTo(80, 40, 70, 110); g.lineTo(52, 110); g.quadraticCurveTo(58, 46, 26, 16); g.closePath(); g.fill(); g.stroke();
    g.restore(); },
  /** a sealed parchment decree held open */
  scroll: (g, x, y) => { g.save(); g.translate(x - 10, y - 70); g.strokeStyle = INK; g.lineWidth = 5;
    g.fillStyle = '#F3E3BE'; g.beginPath(); g.roundRect(-70, -60, 140, 150, 6); g.fill(); g.stroke();
    g.fillStyle = '#D9C08E'; [-66, 86].forEach((yy) => { g.beginPath(); g.ellipse(0, yy, 82, 14, 0, 0, 7); g.fill(); g.stroke(); });
    g.strokeStyle = '#7A5A3A'; g.lineWidth = 3; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(-50, -34 + k * 16); g.lineTo(50 - (k % 2) * 20, -34 + k * 16); g.stroke(); }
    g.fillStyle = '#B3122E'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(36, 66, 14, 0, 7); g.fill(); g.stroke();
    g.restore(); },
  /** a purse of coins */
  purse: (g, x, y) => { g.save(); g.translate(x + 4, y + 30); g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = '#7A4A2A';
    g.beginPath(); g.moveTo(-30, -30); g.quadraticCurveTo(-52, 30, 0, 40); g.quadraticCurveTo(52, 30, 30, -30); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#5A3420'; g.beginPath(); g.ellipse(0, -30, 32, 9, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#E8C66A'; [[-14, -44], [8, -48], [22, -40]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 10, 0, 7); g.fill(); g.lineWidth = 3; g.stroke(); });
    g.restore(); },
};

/** long gown skirt over the legs, with an optional train trailing to one side (drawn after legs, before the body) */
export function skirt(g, L, bx, hipY, sit) {
  if (!L.gown || sit) return;
  const c = L.gown, tr = L.train || 0; g.strokeStyle = INK; g.lineWidth = 8; g.fillStyle = c;
  g.beginPath(); g.moveTo(bx - 84, hipY - 60); g.quadraticCurveTo(bx - 120, hipY + 200, bx - 150, 1004);
  g.lineTo(bx + 150 + tr, 1004 + Math.min(tr, 30) * 0.1); g.quadraticCurveTo(bx + 150 + tr * 0.6, 980, bx + 130, 940); g.quadraticCurveTo(bx + 110, hipY + 200, bx + 84, hipY - 60); g.closePath(); g.fill(); g.stroke();
  g.save(); g.clip(); g.strokeStyle = sh(c, 0.72); g.lineWidth = 5; [-90, -45, 0, 45, 90].forEach((dx) => { g.beginPath(); g.moveTo(bx + dx * 0.5, hipY); g.quadraticCurveTo(bx + dx * 0.9, hipY + 200, bx + dx * 1.4, 1004); g.stroke(); });
  g.fillStyle = 'rgba(0,0,0,0.15)'; g.beginPath(); g.ellipse(bx + 130, 820, 50, 260, 0, 0, 7); g.fill();
  if (L.gownTrim) { g.fillStyle = L.gownTrim; g.fillRect(bx - 200, 980, 500 + tr, 24); } g.restore();
  g.strokeStyle = INK; g.lineWidth = 15;
}
