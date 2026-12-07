// Brink's 1950 kit: pea coat, belted overcoat, guard uniform, prison denim, chauffeur cap, peaked guard cap,
// and an original rubber Halloween mask (down over the face, or rolled up on the forehead). Hooked from toon.js.
export const INK = '#1F1C33';
const LW = 9;
export function sh(hex, k = 0.78) {
  const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
  return '#' + ((1 << 24) + (f((n >> 16) & 255) << 16) + (f((n >> 8) & 255) << 8) + f(n & 255)).toString(16).slice(1);
}
const btn = (g, x, y, rr, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
  g.fillStyle = sh(col, 0.6); [[-3, -3], [3, -3], [-3, 3], [3, 3]].forEach(([a, b]) => { g.beginPath(); g.arc(x + a * rr / 9, y + b * rr / 9, rr * 0.16, 0, 7); g.fill(); }); };

export function pattern(g, L, bx, top, bot, bw) {
  const p = L.pattern, c = L.body, dk = sh(c, 0.72), hi = sh(c, 1.3);
  if (p === 'peacoat') {                       // navy double-breasted pea coat: knit roll-neck, huge collar, two rows of anchor buttons, slash pockets
    g.fillStyle = L.tee || '#2B2E3A'; g.beginPath(); g.moveTo(bx - 44, top - 8); g.lineTo(bx + 44, top - 8); g.lineTo(bx + 26, top + 70); g.lineTo(bx - 26, top + 70); g.closePath(); g.fill();
    g.strokeStyle = sh(L.tee || '#2B2E3A', 1.6); g.lineWidth = 3; for (let x = -36; x <= 36; x += 9) { g.beginPath(); g.moveTo(bx + x, top - 6); g.lineTo(bx + x * 0.8, top + 30); g.stroke(); }
    g.strokeStyle = INK; g.lineWidth = 5;
    g.fillStyle = dk; g.beginPath(); g.moveTo(bx + 22, top + 60); g.lineTo(bx + 22, bot + 10); g.lineTo(bx + 26, bot + 10); g.lineTo(bx + 26, top + 60); g.fill();
    g.beginPath(); g.moveTo(bx + 18, top + 64); g.lineTo(bx + 18, bot + 10); g.stroke();                                     // front overlap edge
    [-1, 1].forEach((s) => {                                                                                                 // the big collar + lapels
      g.fillStyle = sh(c, 0.86); g.beginPath(); g.moveTo(bx + s * 44, top - 10); g.bezierCurveTo(bx + s * 90, top - 4, bx + s * 120, top + 20, bx + s * 124, top + 54);
      g.lineTo(bx + s * 74, top + 92); g.lineTo(bx + s * 92, top + 128); g.lineTo(bx + s * 22, top + 160); g.lineTo(bx + s * 26, top + 66); g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = hi; g.lineWidth = 3; g.beginPath(); g.moveTo(bx + s * 50, top); g.bezierCurveTo(bx + s * 90, top + 8, bx + s * 108, top + 26, bx + s * 112, top + 50); g.stroke(); g.strokeStyle = INK; g.lineWidth = 5;
      g.fillStyle = sh(c, 0.62); g.beginPath(); g.moveTo(bx + s * 70, bot - 150); g.lineTo(bx + s * 84, bot - 60); g.lineTo(bx + s * 96, bot - 64); g.lineTo(bx + s * 82, bot - 154); g.closePath(); g.fill(); g.stroke();   // slash pocket
    });
    [top + 180, top + 230, top + 280].forEach((y) => { btn(g, bx - 34, y, 11, '#2A2E3E'); btn(g, bx + 52, y, 11, '#2A2E3E'); });
    g.strokeStyle = dk; g.lineWidth = 4; g.beginPath(); g.moveTo(bx - 120, bot - 40); g.quadraticCurveTo(bx, bot - 30, bx + 120, bot - 40); g.stroke();
    return true;
  }
  if (p === 'overcoat') {                      // long belted overcoat with the collar turned up (night prowling)
    g.fillStyle = L.tee || '#2E2A30'; g.beginPath(); g.moveTo(bx - 30, top - 6); g.lineTo(bx + 30, top - 6); g.lineTo(bx, top + 90); g.closePath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 5;
    [-1, 1].forEach((s) => { g.fillStyle = dk; g.beginPath(); g.moveTo(bx + s * 32, top - 26); g.lineTo(bx + s * 92, top - 16); g.lineTo(bx + s * 100, top + 40); g.lineTo(bx + s * 70, top + 70); g.lineTo(bx + s * 96, top + 104); g.lineTo(bx + s * 4, top + 200); g.closePath(); g.fill(); g.stroke(); });
    g.fillStyle = dk; g.beginPath(); g.rect(bx - 150, top + 214, 300, 34); g.fill(); g.beginPath(); g.moveTo(bx - 150, top + 214); g.lineTo(bx + 150, top + 214); g.moveTo(bx - 150, top + 248); g.lineTo(bx + 150, top + 248); g.stroke();
    g.fillStyle = '#C9A13B'; g.beginPath(); g.roundRect(bx - 20, top + 210, 40, 42, 5); g.fill(); g.stroke(); g.fillStyle = dk; g.fillRect(bx - 10, top + 220, 20, 22);
    [top + 290, top + 330].forEach((y) => btn(g, bx + 24, y, 9, '#3A3238'));
    g.strokeStyle = sh(c, 0.6); g.lineWidth = 4; g.beginPath(); g.moveTo(bx + 12, top + 250); g.lineTo(bx + 12, bot + 10); g.stroke();
    return true;
  }
  if (p === 'uniform') {                       // armoured-car company worker: pale blue shirt, epaulettes, pocket flaps, badge, belt
    g.fillStyle = dk; g.fillRect(bx - 4, top + 30, 8, bot - top);
    g.strokeStyle = INK; g.lineWidth = 4;
    [top + 120, top + 180, top + 240].forEach((y) => { g.fillStyle = '#F4F1EA'; g.beginPath(); g.arc(bx, y, 6, 0, 7); g.fill(); g.stroke(); });
    [-1, 1].forEach((s) => { g.fillStyle = sh(c, 0.9); g.beginPath(); g.roundRect(bx + s * 52 - 30, top + 96, 60, 66, 6); g.fill(); g.stroke();
      g.fillStyle = dk; g.beginPath(); g.moveTo(bx + s * 52 - 32, top + 92); g.lineTo(bx + s * 52 + 32, top + 92); g.lineTo(bx + s * 52 + 30, top + 114); g.lineTo(bx + s * 52, top + 122); g.lineTo(bx + s * 52 - 30, top + 114); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = L.patCol || '#23325A'; g.beginPath(); g.roundRect(bx + s * 78 - 26, top + 2, 52, 18, 6); g.fill(); g.stroke(); });
    g.fillStyle = '#E2B33C'; g.beginPath(); const X = bx - 52, Y = top + 66;                                                  // shield badge
    g.moveTo(X, Y - 20); g.lineTo(X + 18, Y - 12); g.lineTo(X + 14, Y + 10); g.lineTo(X, Y + 22); g.lineTo(X - 14, Y + 10); g.lineTo(X - 18, Y - 12); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#B5832A'; g.beginPath(); g.arc(X, Y, 6, 0, 7); g.fill();
    g.fillStyle = '#2A2630'; g.fillRect(bx - 150, bot - 52, 300, 30); g.fillStyle = '#C9CED6'; g.beginPath(); g.roundRect(bx - 18, bot - 56, 36, 38, 4); g.fill(); g.stroke();
    return true;
  }
  if (p === 'prison') {                        // 1950s prison denim with a stencilled number
    g.strokeStyle = INK; g.lineWidth = 4; g.fillStyle = dk; g.fillRect(bx - 4, top + 20, 8, bot - top);
    [-1, 1].forEach((s) => { g.fillStyle = sh(c, 1.12); g.beginPath(); g.moveTo(bx, top + 20); g.lineTo(bx + s * 58, top - 4); g.lineTo(bx + s * 42, top + 44); g.closePath(); g.fill(); g.stroke(); });
    g.fillStyle = '#F4F1EA'; g.beginPath(); g.roundRect(bx - 86, top + 110, 74, 40, 5); g.fill(); g.stroke();
    g.fillStyle = INK; g.font = '900 24px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('4417', bx - 49, top + 131);
    g.strokeStyle = hi; g.lineWidth = 3; g.setLineDash([7, 7]); [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(bx + s * 12, top + 40); g.lineTo(bx + s * 12, bot); g.stroke(); }); g.setLineDash([]);
    return true;
  }
  if (p === 'pinstripe') {                     // boss suit: double-breasted with chalk stripes
    g.fillStyle = L.shirt || '#F4F1EA'; g.beginPath(); g.moveTo(bx - 40, top - 6); g.lineTo(bx + 40, top - 6); g.lineTo(bx, top + 150); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 2.5; for (let x = -150; x <= 150; x += 16) { g.beginPath(); g.moveTo(bx + x, top - 20); g.lineTo(bx + x, bot + 20); g.stroke(); }
    g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = dk;
    [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(bx + s * 46, top - 4); g.lineTo(bx + s * 10, top + 170); g.lineTo(bx + s * 44, top + 110); g.lineTo(bx + s * 76, top + 64); g.closePath(); g.fill(); g.stroke(); });
    [top + 200, top + 250].forEach((y) => { btn(g, bx - 26, y, 9, '#2A2630'); btn(g, bx + 26, y, 9, '#2A2630'); });
    g.fillStyle = L.pocket || '#D8343F'; g.beginPath(); g.moveTo(bx - 84, top + 112); g.lineTo(bx - 56, top + 102); g.lineTo(bx - 60, top + 120); g.closePath(); g.fill(); g.stroke();
    return true;
  }
  return false;
}

export function hat(g, L, hx, hy, r) {
  const top = hy - r * 0.97, c = L.hatCol || '#1F2433';
  if (L.hat !== 'chauffeur' && L.hat !== 'guardcap') return false;
  g.strokeStyle = INK; g.lineWidth = LW;
  const guard = L.hat === 'guardcap', y0 = top + 46;
  g.fillStyle = sh(c, 0.85); g.beginPath(); g.ellipse(hx, top - 34, r * (guard ? 1.12 : 1.04), 30, 0, 0, 7); g.fill(); g.stroke();   // stiff top, seen from just below
  g.fillStyle = c; g.beginPath(); g.moveTo(hx - r * (guard ? 1.12 : 1.04), top - 34);
  g.lineTo(hx - r * 0.86, y0); g.lineTo(hx + r * 0.86, y0); g.lineTo(hx + r * (guard ? 1.12 : 1.04), top - 34);
  g.bezierCurveTo(hx + r * 0.6, top - 8, hx - r * 0.6, top - 8, hx - r * (guard ? 1.12 : 1.04), top - 34); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = sh(c, 1.5); g.lineWidth = 4; g.beginPath(); g.moveTo(hx - r * 0.8, top - 14); g.bezierCurveTo(hx - r * 0.4, top, hx + r * 0.2, top, hx + r * 0.5, top - 8); g.stroke();
  g.strokeStyle = INK; g.lineWidth = LW;
  g.fillStyle = L.band || sh(c, 0.6); g.beginPath(); g.moveTo(hx - r * 0.9, y0 - 34); g.lineTo(hx + r * 0.9, y0 - 34); g.lineTo(hx + r * 0.88, y0 + 2); g.lineTo(hx - r * 0.88, y0 + 2); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = guard ? '#E2B33C' : '#15131F'; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - r * 0.84, y0 - 12); g.quadraticCurveTo(hx, y0 - 4, hx + r * 0.84, y0 - 12); g.stroke();   // chin cord
  g.strokeStyle = INK; g.lineWidth = LW;
  g.fillStyle = '#15131F'; g.beginPath(); g.moveTo(hx - r * 0.9, y0); g.bezierCurveTo(hx - r * 0.6, y0 + 46, hx + r * 0.6, y0 + 46, hx + r * 0.9, y0); g.closePath(); g.fill(); g.stroke();   // glossy visor
  g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 5; g.beginPath(); g.moveTo(hx - r * 0.5, y0 + 18); g.quadraticCurveTo(hx - r * 0.1, y0 + 30, hx + r * 0.3, y0 + 22); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 4;
  if (guard) { g.fillStyle = '#E2B33C'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 9 : 22; g.lineTo(hx + Math.cos(a) * rr, top - 2 + Math.sin(a) * rr); } g.closePath(); g.fill(); g.stroke(); }
  else { g.fillStyle = '#B9BEC8'; g.beginPath(); g.ellipse(hx, top + 2, 16, 12, 0, 0, 7); g.fill(); g.stroke(); }
  return true;
}

// The rubber Halloween mask (our own design: a grinning old-timer with a bulb nose, painted brows and a wart).
const RUBBER = '#F0B27A';
export function mask(g, L, S, hx, hy, r) {
  if (!L.mask) return;
  g.strokeStyle = INK; g.lineWidth = LW;
  if (L.mask === 'up') {                       // rolled up onto the forehead like a crumpled beanie brim
    const y = hy - r * 0.97 + 58;
    g.fillStyle = RUBBER; g.beginPath(); g.moveTo(hx - r * 0.98, y + 20);
    for (let i = 0; i <= 8; i++) { const x = hx - r * 0.98 + i * r * 0.245; g.quadraticCurveTo(x - r * 0.12, y - 22 - (i % 2) * 8, x, y - 14); }
    g.lineTo(hx + r * 0.99, y + 28); for (let i = 8; i >= 0; i--) { const x = hx - r * 0.98 + i * r * 0.245; g.quadraticCurveTo(x + r * 0.12, y + 46 + (i % 2) * 6, x, y + 36); }
    g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = sh(RUBBER, 0.7); g.lineWidth = 4; [-0.6, -0.2, 0.25, 0.65].forEach((k) => { g.beginPath(); g.moveTo(hx + k * r, y - 10); g.quadraticCurveTo(hx + k * r + 10, y + 12, hx + k * r - 4, y + 30); g.stroke(); });
    g.fillStyle = '#2A1E1A'; [-1, 1].forEach((s) => { g.beginPath(); g.ellipse(hx + s * 46, y + 10, 18, 6, 0, 0, 7); g.fill(); });         // squashed eye holes
    g.fillStyle = '#E58A6A'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(hx + 4, y + 4, 22, 12, 0, 0, 7); g.fill(); g.stroke();   // squashed nose
    return;
  }
  // full mask down over the head
  const m = new Path2D(); m.moveTo(hx - r * 1.03, hy - 6);
  m.bezierCurveTo(hx - r * 1.06, hy - r * 1.1, hx + r * 1.06, hy - r * 1.1, hx + r * 1.03, hy - 6);
  m.bezierCurveTo(hx + r * 1.04, hy + r * 0.62, hx + r * 0.5, hy + r * 1.06, hx, hy + r * 1.06);
  m.bezierCurveTo(hx - r * 0.5, hy + r * 1.06, hx - r * 1.04, hy + r * 0.62, hx - r * 1.03, hy - 6); m.closePath();
  g.fillStyle = RUBBER; g.fill(m);
  g.save(); g.clip(m); g.fillStyle = sh(RUBBER, 0.88); g.beginPath(); g.arc(hx + 60, hy + 50, r, 0, 7); g.rect(hx - 400, hy - 400, 800, 800); g.fill('evenodd'); g.restore();
  g.strokeStyle = INK; g.lineWidth = LW + 1; g.stroke(m);
  g.fillStyle = RUBBER; [-1, 1].forEach((s) => { g.beginPath(); g.ellipse(hx + s * r * 1.04, hy + 14, 22, 38, 0, 0, 7); g.fill(); g.stroke(); });   // big rubber ears
  const ey = hy + 4;
  g.strokeStyle = sh(RUBBER, 0.68); g.lineWidth = 4;                                                                             // forehead wrinkles
  [[-46, -86], [-22, -100], [0, -108]].forEach(([d, y], i) => { g.beginPath(); g.moveTo(hx - 70 + i * 4, hy + y + 30); g.quadraticCurveTo(hx, hy + y + 18, hx + 70 - i * 4, hy + y + 30); g.stroke(); });
  g.fillStyle = '#5A3A2A'; g.strokeStyle = INK; g.lineWidth = 4;                                                                // painted bushy brows
  [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(hx + s * 14, ey - 46); g.bezierCurveTo(hx + s * 40, ey - 76, hx + s * 80, ey - 72, hx + s * 96, ey - 48); g.bezierCurveTo(hx + s * 70, ey - 56, hx + s * 40, ey - 52, hx + s * 14, ey - 46); g.fill(); g.stroke(); });
  [-1, 1].forEach((s) => { g.fillStyle = '#1A1218'; g.beginPath(); g.ellipse(hx + s * 46, ey, 26, 20, 0, 0, 7); g.fill(); g.stroke();   // eye holes, the wearer's eyes glinting through
    if (S.empty) return; const [lx, ly] = S.look || [0, 0]; g.fillStyle = '#F7F7FA'; g.beginPath(); g.arc(hx + s * 46 + lx * 8, ey + ly * 5, 9, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(hx + s * 46 + lx * 10, ey + ly * 6, 5, 0, 7); g.fill(); });
  g.fillStyle = 'rgba(240,110,100,0.55)'; [-1, 1].forEach((s) => { g.beginPath(); g.ellipse(hx + s * 82, ey + 52, 26, 16, 0, 0, 7); g.fill(); });
  g.fillStyle = '#E8836A'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(hx + 2, ey + 40, 30, 26, 0, 0, 7); g.fill(); g.stroke();   // bulb nose
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(hx - 8, ey + 30, 9, 6, -0.4, 0, 7); g.fill();
  g.fillStyle = '#5A1E26'; g.beginPath(); g.moveTo(hx - 62, ey + 74); g.quadraticCurveTo(hx, ey + 136, hx + 62, ey + 74); g.quadraticCurveTo(hx, ey + 92, hx - 62, ey + 74); g.fill(); g.stroke();   // fixed grin
  g.fillStyle = '#FFF7E6'; g.beginPath(); g.moveTo(hx - 48, ey + 82); g.quadraticCurveTo(hx, ey + 96, hx + 48, ey + 82); g.lineTo(hx + 40, ey + 96); g.quadraticCurveTo(hx, ey + 106, hx - 40, ey + 96); g.closePath(); g.fill();
  g.strokeStyle = sh(RUBBER, 0.6); g.lineWidth = 4; [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(hx + s * 60, ey + 64); g.quadraticCurveTo(hx + s * 76, ey + 78, hx + s * 66, ey + 96); g.stroke(); });
  g.fillStyle = '#C9785A'; g.beginPath(); g.arc(hx + 70, ey + 22, 7, 0, 7); g.fill();                                            // wart
  g.fillStyle = '#9A9AA6'; g.strokeStyle = INK; g.lineWidth = 5; [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(hx + s * r * 0.98, hy - 30); g.bezierCurveTo(hx + s * r * 1.2, hy - 70, hx + s * r * 1.12, hy - 110, hx + s * r * 0.8, hy - 100); g.bezierCurveTo(hx + s * r * 0.96, hy - 80, hx + s * r * 0.92, hy - 50, hx + s * r * 0.98, hy - 30); g.fill(); g.stroke(); });   // painted grey side tufts
}

// props
export const KEYRING = (n = 6) => (g, x, y) => { g.save(); g.translate(x, y + 10); g.strokeStyle = '#B9BEC8'; g.lineWidth = 6; g.beginPath(); g.arc(0, 26, 26, 0, 7); g.stroke(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
  for (let i = 0; i < n; i++) { const a = Math.PI * (0.15 + 0.7 * i / Math.max(1, n - 1)); g.save(); g.translate(Math.cos(a) * 26, 26 + Math.sin(a) * 26); g.rotate(a - Math.PI / 2); keyShape(g, ['#E2B33C', '#C9CED6', '#D9A35A'][i % 3]); g.restore(); }
  g.restore(); };
function keyShape(g, col) { g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 3.5; g.beginPath(); g.arc(0, 10, 12, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-5, 20); g.lineTo(5, 20); g.lineTo(5, 64); g.lineTo(12, 64); g.lineTo(12, 56); g.lineTo(5, 56); g.lineTo(5, 48); g.lineTo(10, 48); g.lineTo(10, 42); g.lineTo(5, 42); g.lineTo(5, 70); g.lineTo(-5, 70); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#1A1218'; g.beginPath(); g.arc(0, 8, 4, 0, 7); g.fill(); }
export const KEY = (g, x, y) => { g.save(); g.translate(x, y - 20); g.rotate(-0.5); g.scale(1.4, 1.4); keyShape(g, '#E2B33C'); g.restore(); };
export const SCREWDRIVER = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.7); g.strokeStyle = INK; g.lineWidth = 4; g.fillStyle = '#D8343F'; g.beginPath(); g.roundRect(-10, -10, 20, 56, 8); g.fill(); g.stroke();
  g.fillStyle = '#C9CED6'; g.beginPath(); g.rect(-3, -70, 6, 62); g.fill(); g.stroke(); g.restore(); };
export const BADGE = (g, x, y) => { g.save(); g.translate(x, y - 30); g.strokeStyle = INK; g.lineWidth = 4; g.fillStyle = '#2A2630'; g.beginPath(); g.roundRect(-34, -40, 68, 86, 8); g.fill(); g.stroke();
  g.fillStyle = '#E2B33C'; g.beginPath(); g.moveTo(0, -30); g.lineTo(22, -20); g.lineTo(18, 10); g.lineTo(0, 24); g.lineTo(-18, 10); g.lineTo(-22, -20); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#B5832A'; g.font = '900 13px Inter'; g.textAlign = 'center'; g.fillText('FBI', 0, -2); g.restore(); };
export const LETTER = (g, x, y) => { g.save(); g.translate(x + 6, y - 34); g.rotate(-0.2); g.fillStyle = '#FFFDF4'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.rect(-40, -50, 80, 100); g.fill(); g.stroke();
  g.strokeStyle = '#6A6E8A'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-30, -36 + i * 14); g.lineTo(30 - (i % 2) * 14, -36 + i * 14); g.stroke(); } g.restore(); };
export const CASHBAG = (g, x, y) => { g.save(); g.translate(x, y + 20); g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = '#D9C79A';
  g.beginPath(); g.moveTo(-26, -10); g.bezierCurveTo(-90, 20, -86, 120, 0, 124); g.bezierCurveTo(86, 120, 90, 20, 26, -10); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#B9A572'; g.beginPath(); g.ellipse(0, -12, 30, 11, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#2E6B3A'; g.font = '900 54px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$', 0, 62); g.restore(); };
export const MASKPROP = (sc = 0.42) => (g, x, y) => { g.save(); g.translate(x + 8, y - 40); g.rotate(0.12); g.scale(sc, sc); mask(g, { mask: 'down' }, { empty: true }, 0, 0, 138); g.restore(); };

// tied up: rope bands over body and arms (S.tied = 1), or a ridiculous cocoon of rope (S.tied = 2); S.tape = tape over the mouth
export function after(g, L, S, bx, top, bot) {
  if (!S.tied) return;
  const bands = S.tied > 1 ? Array.from({ length: 11 }, (_, i) => top + 30 + i * (bot - top + 10) / 11) : [top + 120, top + 170, bot - 70];
  bands.forEach((y, i) => { const tilt = (i % 2 ? 1 : -1) * (S.tied > 1 ? 14 : 6);
    g.strokeStyle = INK; g.lineWidth = 22; g.beginPath(); g.moveTo(bx - 118, y - tilt); g.quadraticCurveTo(bx, y + 16, bx + 118, y + tilt); g.stroke();
    g.strokeStyle = '#D9B26A'; g.lineWidth = 13; g.stroke();
    g.strokeStyle = '#A8823E'; g.lineWidth = 3; for (let k = -100; k <= 100; k += 16) { const yy = y + 16 * (1 - (k / 118) ** 2) * 0.5 + (k / 118) * tilt; g.beginPath(); g.moveTo(bx + k - 4, yy - 6); g.lineTo(bx + k + 4, yy + 6); g.stroke(); } });
  if (S.tied > 1) { g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.moveTo(bx + 100, bot - 30); g.bezierCurveTo(bx + 160, bot + 10, bx + 120, bot + 80, bx + 170, bot + 120); g.stroke(); g.strokeStyle = '#D9B26A'; g.lineWidth = 7; g.stroke();
    g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(bx - 40, bot - 20); g.bezierCurveTo(bx - 70, bot + 30, bx - 20, bot + 60, bx - 60, bot + 100); g.stroke(); g.strokeStyle = '#D9B26A'; g.lineWidth = 8; g.stroke(); }
}
export function tape(g, L, S, hx, hy) {
  if (L.bandage) { g.save(); g.fillStyle = '#FBFAF6'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(hx - 142, hy - 70); g.quadraticCurveTo(hx, hy - 110, hx + 142, hy - 70); g.lineTo(hx + 140, hy - 22); g.quadraticCurveTo(hx, hy - 60, hx - 140, hy - 22); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#D8D4CA'; g.lineWidth = 3; [-0.6, -0.1, 0.4].forEach((k) => { g.beginPath(); g.moveTo(hx + k * 140 - 20, hy - 88); g.lineTo(hx + k * 140 + 20, hy - 46); g.stroke(); }); g.fillStyle = '#FBFAF6'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.roundRect(hx + 60, hy + 40, 54, 26, 6); g.fill(); g.stroke(); g.beginPath(); g.moveTo(hx + 87, hy + 40); g.lineTo(hx + 87, hy + 66); g.stroke(); g.restore(); }
  if (!S.tape) return; g.save(); g.translate(hx, hy + 70); g.rotate(-0.06); g.fillStyle = '#C9C4B8'; g.strokeStyle = INK; g.lineWidth = 5;
  g.beginPath(); g.moveTo(-58, -20); g.lineTo(58, -24); g.lineTo(62, 20); g.lineTo(-56, 22); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-44, -10); g.lineTo(40, -14); g.stroke(); g.restore();
}

export const CAPPROP = (g, x, y) => { g.save(); g.translate(x + 4, y - 36); g.scale(0.45, 0.45); hat(g, { hat: 'chauffeur', hatCol: '#1E2236', band: '#15131F' }, 0, 138 * 0.97 - 40, 138); g.restore(); };
export const NEWS = (a = 'STILL NO', b = 'ARRESTS') => Object.assign((g, x, y) => { g.save(); g.translate(x + 60, y - 90); g.rotate(0.04); g.fillStyle = '#F4EFE0'; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.rect(-150, -130, 300, 260); g.fill(); g.stroke(); g.fillStyle = INK; g.font = '900 22px Caladea, Georgia, serif'; g.textAlign = 'center'; g.fillText('THE BOSTON DAILY', 0, -100); g.fillRect(-130, -92, 260, 3);
  g.font = '900 44px Inter'; g.fillText(a, 0, -46); g.fillText(b, 0, 2); g.fillStyle = '#9B958A'; for (let i = 0; i < 5; i++) { g.fillRect(-130, 26 + i * 18, 120, 7); g.fillRect(10, 26 + i * 18, 120, 7); } g.restore(); }, { pname: 'news' + a + b });
export const MUG = (g, x, y) => { g.save(); g.translate(x, y - 16); g.fillStyle = '#F4F1EA'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(-22, -50, 44, 54, [4, 4, 12, 12]); g.fill(); g.stroke(); g.beginPath(); g.arc(25, -24, 12, -1.4, 1.4); g.stroke(); g.fillStyle = '#5A3A26'; g.fillRect(-18, -46, 36, 6);
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 4; [-8, 8].forEach((d) => { g.beginPath(); g.moveTo(d, -58); g.bezierCurveTo(d + 10, -72, d - 10, -82, d, -96); g.stroke(); }); g.restore(); };
export const NOTEPAD = (g, x, y) => { g.save(); g.translate(x + 10, y - 50); g.rotate(-0.15); g.fillStyle = '#FFFDF4'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.rect(-46, -64, 92, 124); g.fill(); g.stroke(); g.fillStyle = '#B5372E'; g.fillRect(-46, -64, 92, 16); g.strokeStyle = '#6A6E8A'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-36, -30 + i * 14); g.lineTo(36 - (i % 2) * 20, -30 + i * 14); g.stroke(); } g.restore(); };
export const COIN = (g, x, y) => { g.save(); g.translate(x, y - 24); g.fillStyle = '#C9A13B'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 18, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#E8C66A'; g.beginPath(); g.arc(-4, -4, 8, 0, 7); g.fill(); g.restore(); };
export const CHALK = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.6); g.fillStyle = '#F4F1EA'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.roundRect(-8, -40, 16, 50, 4); g.fill(); g.stroke(); g.restore(); };
