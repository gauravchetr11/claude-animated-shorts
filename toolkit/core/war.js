// WWII commando kit for the toon people (Mad Jack short): new hair, faces, battledress, beret/helmet,
// longbow on the back, broadsword at the hip or in hand, bagpipes under the arm.
// Every function returns true when it drew something so toon.js can skip its own default.
const INK = '#1F1C33', LW = 9;
export function sh(hex, k = 0.78) {
  const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, gg = (n >> 8) & 255, b = n & 255;
  const f = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
  return '#' + ((1 << 24) + (f(r) << 16) + (f(gg) << 8) + f(b)).toString(16).slice(1);
}

// ---------------- hair ----------------
export function hairBack(g, L, hx, hy, r) {
  if (L.hair === 'tousled') {                      // fluffy mass behind the head so the sides look thick
    const c = sh(L.hairCol, 0.85); g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = LW;
    const top = hy - r * 0.97; g.beginPath(); g.moveTo(hx - r * 1.08, hy - 10);
    const pts = [[-1.12, -60], [-1.0, -110], [-0.8, -150], [-0.5, -175], [-0.15, -188], [0.2, -186], [0.55, -172], [0.85, -146], [1.04, -108], [1.12, -60], [1.08, -10]];
    pts.forEach(([a, b], i) => { const x = hx + a * r, y = hy + b; const px = hx + (pts[i - 1] ? pts[i - 1][0] : -1.08) * r; g.quadraticCurveTo((x + px) / 2 + a * 22, y - 18, x, y); });
    g.lineTo(hx - r * 1.08, hy - 10); g.closePath(); g.fill(); g.stroke(); return true;
  }
  return false;
}
export function hair(g, L, hx, hy, r) {
  if (!['backcomb', 'pomp', 'tousled'].includes(L.hair)) return false;
  if (L.hat && L.hat !== 'none') { g.save(); g.beginPath(); g.rect(hx - 400, hy - r * 0.97 - 20, 800, 900); g.clip(); hair0(g, L, hx, hy, r); g.restore(); return true; }
  return hair0(g, L, hx, hy, r);
}
function hair0(g, L, hx, hy, r) {
  const c = L.hairCol || '#3A2A22', top = hy - r * 0.97, hi = sh(c, 1.45), lo = sh(c, 0.72);
  g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = LW;
  if (L.hair === 'backcomb') {                     // A: combed straight back off a high forehead, small widow's peak, short neat sides
    const p = new Path2D();
    p.moveTo(hx - r * 0.99, hy - 6);
    p.bezierCurveTo(hx - r * 1.08, top + 40, hx - r * 0.8, top - 40, hx, top - 46);
    p.bezierCurveTo(hx + r * 0.8, top - 40, hx + r * 1.08, top + 40, hx + r * 0.99, hy - 6);
    p.bezierCurveTo(hx + r * 0.9, hy - 40, hx + r * 0.84, top + 70, hx + r * 0.62, top + 50);     // right temple, receding a touch
    p.bezierCurveTo(hx + r * 0.36, top + 34, hx + r * 0.16, top + 42, hx, top + 62);               // widow's peak
    p.bezierCurveTo(hx - r * 0.16, top + 42, hx - r * 0.36, top + 34, hx - r * 0.62, top + 50);
    p.bezierCurveTo(hx - r * 0.84, top + 70, hx - r * 0.9, hy - 40, hx - r * 0.99, hy - 6); p.closePath();
    g.fill(p); g.save(); g.clip(p);
    g.strokeStyle = lo; g.lineWidth = 5;
    for (let i = -4; i <= 4; i++) { const x0 = hx + i * 22; g.beginPath(); g.moveTo(x0, top + 56 - Math.abs(i) * 4); g.bezierCurveTo(x0 + i * 4, top + 10, x0 + i * 10, top - 20, x0 + i * 16, top - 50); g.stroke(); }
    g.strokeStyle = hi; g.lineWidth = 4; g.globalAlpha = 0.8;
    for (let i = -3; i <= 3; i += 2) { const x0 = hx + i * 22 + 8; g.beginPath(); g.moveTo(x0, top + 40); g.bezierCurveTo(x0 + i * 3, top + 6, x0 + i * 8, top - 18, x0 + i * 12, top - 42); g.stroke(); }
    g.globalAlpha = 0.45; g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(hx - 30, top - 14, 46, 9, -0.12, 0, 7); g.fill(); g.globalAlpha = 1; g.restore();
    g.strokeStyle = INK; g.lineWidth = LW; g.stroke(p);
    return true;
  }
  if (L.hair === 'pomp') {                         // B: tall glossy side-part pompadour rolling up and over to the right
    const p = new Path2D();
    p.moveTo(hx - r * 0.99, hy - 10);
    p.bezierCurveTo(hx - r * 1.06, top + 30, hx - r * 0.9, top - 30, hx - r * 0.5, top - 44);
    p.bezierCurveTo(hx - r * 0.3, top - 96, hx + r * 0.3, top - 116, hx + r * 0.72, top - 82);      // the big front roll
    p.bezierCurveTo(hx + r * 1.0, top - 58, hx + r * 1.0, top - 14, hx + r * 0.86, top + 4);
    p.bezierCurveTo(hx + r * 1.02, top + 40, hx + r * 1.02, hy - 50, hx + r * 0.99, hy - 10);
    p.bezierCurveTo(hx + r * 0.92, hy - 44, hx + r * 0.86, top + 80, hx + r * 0.7, top + 64);
    p.bezierCurveTo(hx + r * 0.4, top + 30, hx - r * 0.1, top + 40, hx - r * 0.44, top + 50);       // the lifted front edge
    p.lineTo(hx - r * 0.5, top + 22);                                                                // side part notch
    p.bezierCurveTo(hx - r * 0.66, top + 40, hx - r * 0.86, top + 74, hx - r * 0.99, hy - 10); p.closePath();
    g.fill(p); g.save(); g.clip(p);
    g.fillStyle = lo; g.beginPath(); g.moveTo(hx - r * 0.44, top + 50); g.bezierCurveTo(hx - r * 0.1, top + 40, hx + r * 0.4, top + 30, hx + r * 0.7, top + 64); g.lineTo(hx + r * 0.9, top - 10); g.bezierCurveTo(hx + r * 0.4, top - 20, hx, top - 6, hx - r * 0.44, top + 20); g.closePath(); g.fill();
    g.strokeStyle = hi; g.lineWidth = 5;
    for (let i = 0; i < 6; i++) { const k = i / 5; g.beginPath(); g.moveTo(hx - r * (0.42 - k * 0.1), top + 30 - k * 8); g.bezierCurveTo(hx - r * 0.2 + k * 20, top - 70 - k * 20, hx + r * 0.4 + k * 10, top - 90 + k * 10, hx + r * (0.72 + k * 0.1), top - 40 + k * 30); g.stroke(); }
    g.globalAlpha = 0.55; g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(hx + 6, top - 78, 52, 12, -0.25, 0, 7); g.fill(); g.globalAlpha = 1; g.restore();
    g.strokeStyle = INK; g.lineWidth = LW; g.stroke(p);
    g.lineWidth = 5; g.beginPath(); g.moveTo(hx - r * 0.5, top + 22); g.bezierCurveTo(hx - r * 0.52, top - 4, hx - r * 0.54, top - 24, hx - r * 0.5, top - 44); g.stroke();
    return true;
  }
  if (L.hair === 'tousled') {                      // C: messy windswept tufts sticking up and out
    const p = new Path2D(); p.moveTo(hx - r * 1.0, hy - 20);
    const tufts = [[-1.06, -70, -1.24, -96], [-0.94, -118, -1.02, -158], [-0.66, -150, -0.7, -206], [-0.3, -170, -0.22, -224], [0.08, -176, 0.24, -226], [0.44, -166, 0.66, -214], [0.76, -142, 1.02, -170], [0.98, -104, 1.24, -116], [1.02, -40, 1.2, -50]];
    let px = hx - r, py = hy - 20;
    tufts.forEach(([a, b, ta, tb]) => { const x = hx + a * r, y = hy + b; p.quadraticCurveTo(hx + ta * r, hy + tb, x, y); px = x; py = y; });
    p.lineTo(hx + r * 0.99, hy - 30);
    p.bezierCurveTo(hx + r * 0.9, hy - 70, hx + r * 0.7, top + 60, hx + r * 0.5, top + 54);
    // ragged fringe across the forehead
    [[0.34, 84], [0.16, 60], [0.0, 86], [-0.2, 62], [-0.38, 88], [-0.56, 64], [-0.74, 84]].forEach(([a, d], i) => p.lineTo(hx + a * r, top + d));
    p.bezierCurveTo(hx - r * 0.86, top + 70, hx - r * 0.96, hy - 60, hx - r * 1.0, hy - 20); p.closePath();
    g.fill(p); g.save(); g.clip(p);
    g.strokeStyle = lo; g.lineWidth = 5;
    [[-0.5, -0.66], [-0.1, -0.24], [0.3, 0.6], [0.7, 0.98], [-0.86, -1.0]].forEach(([a, b]) => { g.beginPath(); g.moveTo(hx + a * r, top + 60); g.quadraticCurveTo(hx + (a + b) / 2 * r, top - 10, hx + b * r, top - 60); g.stroke(); });
    g.strokeStyle = hi; g.lineWidth = 4; [[-0.3, -0.4], [0.12, 0.3], [0.5, 0.74]].forEach(([a, b]) => { g.beginPath(); g.moveTo(hx + a * r, top + 30); g.quadraticCurveTo(hx + (a + b) / 2 * r - 10, top - 20, hx + b * r, top - 54); g.stroke(); });
    g.restore(); g.strokeStyle = INK; g.lineWidth = LW; g.stroke(p);
    return true;
  }
  return false;
}

// ---------------- hats ----------------
export function hat(g, L, hx, hy, r) {
  const top = hy - r * 0.97, c = L.hatCol || '#2F6B3A';
  g.strokeStyle = INK; g.lineWidth = LW;
  if (L.hat === 'beret') {                         // commando beret: pulled down over the right ear, badge over the left eye
    g.fillStyle = sh(c, 0.75);
    g.beginPath(); g.roundRect(hx - r * 0.96, top + 30, r * 1.92, 34, 16); g.fill(); g.stroke();                       // leather headband
    g.fillStyle = c; g.beginPath(); g.moveTo(hx - r * 0.98, top + 40);
    g.bezierCurveTo(hx - r * 1.1, top - 30, hx - r * 0.4, top - 80, hx + r * 0.4, top - 70);
    g.bezierCurveTo(hx + r * 1.2, top - 60, hx + r * 1.42, top + 10, hx + r * 1.26, top + 60);                         // the pulled-over droop
    g.bezierCurveTo(hx + r * 1.16, top + 84, hx + r * 1.0, top + 70, hx + r * 0.96, top + 48);
    g.bezierCurveTo(hx + r * 0.4, top + 30, hx - r * 0.4, top + 30, hx - r * 0.98, top + 40); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = sh(c, 0.7); g.lineWidth = 5; g.beginPath(); g.moveTo(hx + r * 0.2, top - 50); g.bezierCurveTo(hx + r * 0.8, top - 40, hx + r * 1.1, top, hx + r * 1.12, top + 46); g.stroke();
    g.strokeStyle = sh(c, 1.4); g.beginPath(); g.moveTo(hx - r * 0.8, top - 6); g.bezierCurveTo(hx - r * 0.6, top - 46, hx - r * 0.2, top - 60, hx + r * 0.2, top - 60); g.stroke();
    // cap badge: silver ring + red backing
    const bx = hx - r * 0.5, by = top + 20; g.strokeStyle = INK; g.lineWidth = 5;
    g.fillStyle = L.band || '#C0392B'; g.beginPath(); g.ellipse(bx, by + 4, 30, 34, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#D9DEE6'; g.beginPath(); g.moveTo(bx, by - 26); g.lineTo(bx + 20, by - 2); g.lineTo(bx + 14, by + 26); g.lineTo(bx - 14, by + 26); g.lineTo(bx - 20, by - 2); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#9AA3B2'; g.beginPath(); g.arc(bx, by + 4, 8, 0, 7); g.fill();
    return true;
  }
  if (L.hat === 'brodie') {                        // WWII British steel helmet: wide flat brim, shallow dome, netting
    g.fillStyle = sh(c, 0.8); g.beginPath(); g.ellipse(hx, top + 34, r * 1.42, 34, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = c; g.beginPath(); g.moveTo(hx - r * 0.86, top + 32); g.bezierCurveTo(hx - r * 0.9, top - 40, hx - r * 0.4, top - 76, hx, top - 76); g.bezierCurveTo(hx + r * 0.4, top - 76, hx + r * 0.9, top - 40, hx + r * 0.86, top + 32); g.closePath(); g.fill(); g.stroke();
    g.save(); g.clip(); g.strokeStyle = sh(c, 0.62); g.lineWidth = 3; for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(hx + i * 22 - 60, top + 40); g.lineTo(hx + i * 22 + 60, top - 80); g.moveTo(hx + i * 22 + 60, top + 40); g.lineTo(hx + i * 22 - 60, top - 80); g.stroke(); } g.restore();
    g.fillStyle = sh(c, 1.2); g.beginPath(); g.moveTo(hx - r * 1.4, top + 34); g.bezierCurveTo(hx - r * 0.8, top + 58, hx + r * 0.8, top + 58, hx + r * 1.4, top + 34); g.bezierCurveTo(hx + r * 0.8, top + 72, hx - r * 0.8, top + 72, hx - r * 1.4, top + 34); g.fill(); g.strokeStyle = INK; g.lineWidth = LW; g.stroke();
    g.globalAlpha = 0.4; g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(hx - 40, top - 44, 30, 10, -0.4, 0, 7); g.fill(); g.globalAlpha = 1;
    return true;
  }
  if (L.hat === 'germanhelm') {                    // enemy extras: coal-scuttle helmet
    g.fillStyle = c; g.beginPath(); g.moveTo(hx - r * 1.12, top + 80); g.bezierCurveTo(hx - r * 1.1, top - 40, hx - r * 0.5, top - 70, hx, top - 70); g.bezierCurveTo(hx + r * 0.5, top - 70, hx + r * 1.1, top - 40, hx + r * 1.12, top + 80);
    g.lineTo(hx + r * 0.92, top + 76); g.bezierCurveTo(hx + r * 0.6, top + 50, hx - r * 0.6, top + 50, hx - r * 0.92, top + 76); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = sh(c, 0.7); g.lineWidth = 4; g.beginPath(); g.moveTo(hx - r * 0.9, top + 40); g.bezierCurveTo(hx - r * 0.4, top + 20, hx + r * 0.4, top + 20, hx + r * 0.9, top + 40); g.stroke();
    g.globalAlpha = 0.35; g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(hx - 40, top - 36, 34, 12, -0.3, 0, 7); g.fill(); g.globalAlpha = 1;
    return true;
  }
  return false;
}

// ---------------- face ----------------
/** brows for the war faces; returns true if handled */
export function brow(g, L, S, hx, s, y, tilt, ex) {
  const col = L.browCol || INK; g.fillStyle = col; g.strokeStyle = INK;
  if (L.browStyle === 'block') {                   // A: heavy straight slabs, angled in toward the nose
    const xi = hx + s * (ex - 30), xo = hx + s * (ex + 34), yi = y + 4 + tilt * 0.6, yo = y - 8 - tilt * 0.4;
    g.beginPath(); g.moveTo(xi, yi - 10); g.lineTo(xo, yo - 12); g.lineTo(xo + s * 4, yo + 6); g.lineTo(xi, yi + 10); g.closePath(); g.fill(); g.lineWidth = 3; g.stroke();
    return true;
  }
  if (L.browStyle === 'arch') {                    // B: thin high arches, the viewer's-right one cocked up
    const up = s > 0 ? 10 : 0; g.strokeStyle = col; g.lineWidth = 8;
    g.beginPath(); g.moveTo(hx + s * (ex - 28), y + 6 + tilt * 0.5); g.quadraticCurveTo(hx + s * (ex + 2), y - 26 - up, hx + s * (ex + 32), y - 4 - up - tilt * 0.5); g.stroke();
    return true;
  }
  if (L.browStyle === 'bushy') {                   // C: fluffy clouds of brow
    for (let i = 0; i < 4; i++) { const x = hx + s * (ex - 22 + i * 16), yy = y + tilt * (0.5 - i * 0.3) - (i === 1 || i === 2 ? 4 : 0); g.beginPath(); g.ellipse(x, yy, 13, 11, 0, 0, 7); g.fill(); }
    return true;
  }
  return false;
}
/** noses, mustaches, scars and chin marks; called after the mouth */
export function face(g, L, S, hx, hy, ex, ey, my) {
  if (!L.nose && !L.stache && !L.marks) return;
  g.strokeStyle = INK; g.lineWidth = 6;
  if (L.nose === 'bulb') { g.fillStyle = '#F6D3CC'; g.beginPath(); g.ellipse(hx + 4, ey + 30, 20, 17, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(hx - 2, ey + 24, 4, 0, 7); g.fill(); }
  if (L.nose === 'long') { g.beginPath(); g.moveTo(hx + 2, ey - 6); g.lineTo(hx + 14, ey + 34); g.quadraticCurveTo(hx + 4, ey + 42, hx - 6, ey + 36); g.stroke(); }
  if (L.nose === 'button') { g.fillStyle = INK; [-1, 1].forEach((s) => { g.beginPath(); g.ellipse(hx + s * 9, ey + 32, 4.5, 3.5, 0, 0, 7); g.fill(); }); g.beginPath(); g.arc(hx, ey + 26, 14, 0.3, Math.PI - 0.3); g.stroke(); }
  if (L.stache === 'handlebar') {                  // waxed handlebar with curled tips
    const c = L.stacheCol || L.hairCol || '#3A2A22', y = my - 14; g.fillStyle = c; g.lineWidth = 5;
    g.beginPath(); g.moveTo(hx, y - 10);
    g.bezierCurveTo(hx - 26, y - 26, hx - 60, y - 16, hx - 80, y - 2);
    g.bezierCurveTo(hx - 96, y + 6, hx - 112, y - 10, hx - 104, y - 30);       // the curl going up
    g.bezierCurveTo(hx - 100, y - 40, hx - 88, y - 38, hx - 90, y - 28);
    g.bezierCurveTo(hx - 96, y - 20, hx - 94, y - 10, hx - 82, y - 12);
    g.bezierCurveTo(hx - 60, y + 16, hx - 24, y + 14, hx, y + 2);
    g.bezierCurveTo(hx + 24, y + 14, hx + 60, y + 16, hx + 82, y - 12);
    g.bezierCurveTo(hx + 94, y - 10, hx + 96, y - 20, hx + 90, y - 28);
    g.bezierCurveTo(hx + 88, y - 38, hx + 100, y - 40, hx + 104, y - 30);
    g.bezierCurveTo(hx + 112, y - 10, hx + 96, y + 6, hx + 80, y - 2);
    g.bezierCurveTo(hx + 60, y - 16, hx + 26, y - 26, hx, y - 10); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = sh(c, 1.5); g.lineWidth = 3; [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(hx + s * 10, y - 4); g.bezierCurveTo(hx + s * 30, y - 10, hx + s * 54, y - 6, hx + s * 74, y - 4); g.stroke(); });
  }
  if (L.stache === 'pencil') { g.strokeStyle = L.stacheCol || L.hairCol || INK; g.lineWidth = 7; [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(hx + s * 6, my - 12); g.quadraticCurveTo(hx + s * 26, my - 18, hx + s * 40, my - 8); g.stroke(); }); }
  const M = L.marks || [];
  if (M.includes('cleft')) { g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(hx - 8, hy + 118); g.quadraticCurveTo(hx, hy + 110, hx + 8, hy + 118); g.stroke(); }
  if (M.includes('scar')) { g.strokeStyle = '#D98A8A'; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - ex - 18, ey - 74); g.lineTo(hx - ex + 6, ey - 20); g.stroke(); g.strokeStyle = '#C46E6E'; g.lineWidth = 3; [[-12, -60], [-6, -46], [0, -32]].forEach(([a, b]) => { g.beginPath(); g.moveTo(hx - ex + a - 8, ey + b + 3); g.lineTo(hx - ex + a + 8, ey + b - 3); g.stroke(); }); }
  if (M.includes('gaptooth') && (S.mood === 'happy' || S.mood === 'laugh' || S.mood === 'proud')) { g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 3; [-1, 1].forEach((s) => { g.beginPath(); g.rect(hx + s * 9 - 8, my + 6, 16, 14); g.fill(); g.stroke(); }); }
  if (M.includes('freckles')) { g.fillStyle = '#D79A6A'; [-1, 1].forEach((s) => [[0, 0], [12, 8], [-10, 10], [6, -8], [20, -2]].forEach(([dx, dy]) => { g.beginPath(); g.arc(hx + s * (72 + dx), ey + 34 + dy, 4, 0, 7); g.fill(); })); }
  if (M.includes('ruddy')) { g.fillStyle = 'rgba(232,110,100,0.32)'; [-1, 1].forEach((s) => { g.beginPath(); g.ellipse(hx + s * 82, ey + 40, 26, 14, 0, 0, 7); g.fill(); }); }
}

// ---------------- body ----------------
export function pattern(g, L, bx, top, bot, bw) {
  if (L.pattern !== 'battledress') return false;
  const dk = sh(L.body, 0.72), lt = sh(L.body, 1.18); g.strokeStyle = INK; g.lineWidth = 5;
  // blouse seams + button placket
  g.strokeStyle = dk; g.lineWidth = 5; g.beginPath(); g.moveTo(bx, top + 30); g.lineTo(bx, bot - 70); g.stroke();
  g.fillStyle = sh(L.body, 0.55); for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(bx, top + 70 + i * 50, 6, 0, 7); g.fill(); }
  // collar
  g.fillStyle = L.body; g.strokeStyle = INK; g.lineWidth = 5;
  [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(bx, top + 26); g.lineTo(bx + s * 62, top + 4); g.lineTo(bx + s * 50, top + 50); g.closePath(); g.fill(); g.stroke(); });
  g.fillStyle = L.shirt || '#8E7F56'; g.beginPath(); g.moveTo(bx - 16, top + 10); g.lineTo(bx + 16, top + 10); g.lineTo(bx, top + 30); g.closePath(); g.fill();
  // two pleated chest pockets with flaps
  [-1, 1].forEach((s) => {
    const px = bx + s * 46; g.fillStyle = lt; g.beginPath(); g.roundRect(px - 30, top + 62, 60, 64, 8); g.fill(); g.stroke();
    g.strokeStyle = dk; g.lineWidth = 4; g.beginPath(); g.moveTo(px, top + 70); g.lineTo(px, top + 122); g.stroke(); g.strokeStyle = INK; g.lineWidth = 5;
    g.fillStyle = L.body; g.beginPath(); g.moveTo(px - 32, top + 58); g.lineTo(px + 32, top + 58); g.lineTo(px + 30, top + 80); g.lineTo(px, top + 88); g.lineTo(px - 30, top + 80); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = sh(L.body, 0.5); g.beginPath(); g.arc(px, top + 78, 5, 0, 7); g.fill();
  });
  // waist band of the blouse
  g.fillStyle = dk; g.beginPath(); g.rect(bx - bw - 10, bot - 66, (bw + 10) * 2, 30); g.fill();
  // khaki webbing belt with a brass buckle + cross strap
  g.fillStyle = L.web || '#C9B98A'; g.strokeStyle = INK; g.lineWidth = 5;
  g.beginPath(); g.rect(bx - bw - 10, bot - 100, (bw + 10) * 2, 30); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(bx - 70, top + 14); g.lineTo(bx - 46, top + 14); g.lineTo(bx + 90, bot - 100); g.lineTo(bx + 62, bot - 100); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#D8B04A'; g.beginPath(); g.roundRect(bx - 22, bot - 106, 44, 42, 6); g.fill(); g.stroke(); g.fillStyle = sh('#D8B04A', 0.7); g.fillRect(bx - 12, bot - 96, 24, 22);
  // shoulder titles: red/black "Commando" flash on the near shoulder
  g.fillStyle = '#C0392B'; g.beginPath(); g.roundRect(bx - 96, top + 26, 40, 16, 6); g.fill(); g.stroke();
  // light fold highlights
  g.globalAlpha = 0.35; g.strokeStyle = '#FFF6E0'; g.lineWidth = 4; g.beginPath(); g.moveTo(bx - 70, top + 150); g.quadraticCurveTo(bx - 60, top + 190, bx - 76, bot - 110); g.stroke(); g.globalAlpha = 1;
  return true;
}
export function back(g, L, S, bx, top, bot) {     // things worn behind the body
  if (L.bowBack && S.bowBack !== false && !(S.holdL && S.holdL.isBow) && !(S.holdR && S.holdR.isBow)) {                                 // unstrung-ish longbow across the back + quiver of red-fletched arrows
    g.save(); g.translate(bx, (top + bot) / 2 - 20); g.rotate(-0.5); g.strokeStyle = INK; g.lineWidth = 15;
    g.beginPath(); g.moveTo(-10, -330); g.quadraticCurveTo(34, 0, -10, 330); g.stroke();
    g.strokeStyle = '#B97A3E'; g.lineWidth = 8; g.beginPath(); g.moveTo(-10, -326); g.quadraticCurveTo(34, 0, -10, 326); g.stroke();
    g.strokeStyle = '#EDE4CC'; g.lineWidth = 3; g.beginPath(); g.moveTo(-10, -326); g.lineTo(-10, 326); g.stroke();
    g.restore();
    g.save(); g.translate(bx + 70, top - 10); g.rotate(0.35); g.strokeStyle = INK; g.lineWidth = 5;
    ['#C0392B', '#F2EDE0', '#C0392B'].forEach((col, i) => { const x = -14 + i * 14; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(x, -36); g.lineTo(x, 20); g.stroke(); g.fillStyle = col; g.beginPath(); g.moveTo(x, -70); g.lineTo(x + 8, -40); g.lineTo(x, -30); g.lineTo(x - 8, -40); g.closePath(); g.fill(); g.stroke(); });
    g.fillStyle = '#7A4A2A'; g.beginPath(); g.roundRect(-26, -10, 52, 150, [10, 10, 16, 16]); g.fill(); g.stroke();
    g.fillStyle = '#5E3820'; g.fillRect(-26, 20, 52, 10); g.restore();
  }
  if (S.pipes) pipesBack(g, bx, top);
}
export function front(g, L, S, bx, top, bot) {     // worn over the body, under the arms
  if (L.scabbard) {                                // broadsword hanging at the left hip, basket hilt up front (empty scabbard when drawn)
    const out = S.swordOut || (S.holdR && S.holdR.isSword) || (S.holdL && S.holdL.isSword);
    g.save(); g.translate(bx - 84, bot - 86); g.rotate(0.2); g.strokeStyle = INK; g.lineWidth = 5;
    g.fillStyle = '#3A2A22'; g.beginPath(); g.roundRect(-11, 10, 22, 230, [4, 4, 10, 10]); g.fill(); g.stroke();
    g.fillStyle = '#C9A13B'; g.fillRect(-12, 222, 24, 20); g.strokeRect(-12, 222, 24, 20); g.fillRect(-13, 10, 26, 14); g.strokeRect(-13, 10, 26, 14);
    if (!out) basket(g, 0, 0); g.restore();
  }
  if (S.pipes) pipesFront(g, bx, top, bot);
}
function basket(g, x, y) {                         // basket hilt seen from the side: gold cage + red lining + grip + pommel
  g.strokeStyle = INK; g.lineWidth = 5;
  g.fillStyle = '#B5372E'; g.beginPath(); g.ellipse(x, y, 30, 26, 0, 0, 7); g.fill();
  g.strokeStyle = '#E2BE52'; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y, 30, 26, 0, 0, 7); g.stroke();
  g.lineWidth = 4; [-0.8, 0, 0.8].forEach((a) => { g.beginPath(); g.moveTo(x - 30, y + a * 12); g.quadraticCurveTo(x, y - 30 + a * 20, x + 30, y + a * 12); g.stroke(); });
  g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y, 33, 29, 0, 0, 7); g.stroke();
  g.fillStyle = '#3A2A22'; g.beginPath(); g.roundRect(x - 8, y - 66, 16, 44, 5); g.fill(); g.stroke();
  g.strokeStyle = '#E2BE52'; g.lineWidth = 2; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(x - 7, y - 60 + i * 8); g.lineTo(x + 7, y - 56 + i * 8); g.stroke(); }
  g.fillStyle = '#E2BE52'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(x, y - 72, 11, 0, 7); g.fill(); g.stroke();
}
/** broadsword in the hand: tilt (rad) turns the blade away from the forearm line */
export const SWORD = (tilt = 0, len = 360) => Object.assign(function sword(g, x, y, ang) { swordAt(g, x, y, ang, tilt, len); }, { isSword: true });
function swordAt(g, x, y, ang, tilt, len) {
  g.save(); g.translate(x, y); g.rotate(-ang + tilt);       // +y now points from the hand toward the blade tip
  g.strokeStyle = INK; g.lineWidth = 5;
  const bl = new Path2D(); bl.moveTo(-14, 26); bl.lineTo(14, 26); bl.lineTo(11, len - 30); bl.lineTo(0, len); bl.lineTo(-11, len - 30); bl.closePath();
  const gr = g.createLinearGradient(-14, 0, 14, 0); gr.addColorStop(0, '#E9EEF5'); gr.addColorStop(0.5, '#B7C1CF'); gr.addColorStop(0.52, '#8C97A8'); gr.addColorStop(1, '#D3DAE4');
  g.fillStyle = gr; g.fill(bl); g.stroke(bl);
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-6, 40); g.lineTo(-4, len - 50); g.stroke();
  g.strokeStyle = '#7C8698'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 34); g.lineTo(0, len - 40); g.stroke();
  g.save(); g.rotate(Math.PI); basket(g, 0, -14); g.restore();
  g.restore();
}
/** longbow in the hand, string drawn back `draw` 0..1 toward the other hand */
export const BOW = (draw = 0) => Object.assign((g, x, y) => {
  g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 17; const bend = 30 + draw * 30;
  g.beginPath(); g.moveTo(-10, -300); g.quadraticCurveTo(-bend - 30, 0, -10, 300); g.stroke();
  g.strokeStyle = '#C98A46'; g.lineWidth = 10; g.beginPath(); g.moveTo(-10, -296); g.quadraticCurveTo(-bend - 30, 0, -10, 296); g.stroke();
  g.strokeStyle = '#EDE4CC'; g.lineWidth = 3; g.beginPath(); g.moveTo(-10, -296); g.lineTo(-10 + draw * 120, 0); g.lineTo(-10, 296); g.stroke();
  if (draw > 0.05) {                               // nocked arrow
    g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-10 + draw * 120, 0); g.lineTo(-90, 0); g.stroke();
    g.fillStyle = '#9AA3B2'; g.beginPath(); g.moveTo(-110, 0); g.lineTo(-86, -10); g.lineTo(-86, 10); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#C0392B'; g.beginPath(); g.moveTo(-10 + draw * 120 - 4, 0); g.lineTo(-10 + draw * 120 - 30, -12); g.lineTo(-10 + draw * 120 - 26, 0); g.lineTo(-10 + draw * 120 - 30, 12); g.closePath(); g.fill(); g.stroke();
  }
  g.fillStyle = '#5E3820'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.roundRect(-bend - 4, -22, 18, 44, 6); g.fill(); g.stroke();
  g.restore();
}, { isBow: true });
// bagpipes: tartan bag under the left arm, three drones over the left shoulder, chanter down the front
const TARTAN = (g, x, y, w, h) => { g.fillStyle = '#C0392B'; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(20,60,40,0.55)'; for (let i = 0; i < w; i += 34) g.fillRect(x + i, y, 14, h); for (let j = 0; j < h; j += 34) g.fillRect(x, y + j, w, 14); g.fillStyle = 'rgba(255,214,90,0.7)'; for (let i = 8; i < w; i += 34) g.fillRect(x + i + 18, y, 3, h); for (let j = 8; j < h; j += 34) g.fillRect(x, y + j + 18, w, 3); };
function pipesBack(g, bx, top) {
  const drone = (x0, y0, len, ang) => { g.save(); g.translate(x0, y0); g.rotate(ang); g.strokeStyle = INK; g.lineWidth = 4;
    g.fillStyle = '#2B1E1A'; g.beginPath(); g.roundRect(-8, -len, 16, len, 4); g.fill(); g.stroke();
    g.fillStyle = '#E8E1CF'; [0.3, 0.62].forEach((k) => { g.beginPath(); g.roundRect(-11, -len * k - 6, 22, 12, 4); g.fill(); g.stroke(); });
    g.fillStyle = '#2B1E1A'; g.beginPath(); g.roundRect(-14, -len - 22, 28, 26, [10, 10, 4, 4]); g.fill(); g.stroke();
    g.strokeStyle = '#E2BE52'; g.lineWidth = 3; g.beginPath(); g.moveTo(-14, -len - 10); g.lineTo(14, -len - 10); g.stroke();
    // tassel cords
    g.restore(); };
  drone(bx - 96, top + 50, 300, -0.5); drone(bx - 76, top + 50, 260, -0.3); drone(bx - 56, top + 54, 220, -0.1);
  g.strokeStyle = '#C0392B'; g.lineWidth = 5; g.beginPath(); g.moveTo(bx - 250, top - 140); g.quadraticCurveTo(bx - 170, top - 90, bx - 90, top - 140); g.stroke();
}
function pipesFront(g, bx, top, bot) {
  g.save(); g.strokeStyle = INK; g.lineWidth = 6;
  const bag = new Path2D(); bag.moveTo(bx - 120, top + 40); bag.bezierCurveTo(bx - 170, top + 80, bx - 160, top + 200, bx - 90, top + 210); bag.bezierCurveTo(bx - 30, top + 214, bx - 10, top + 140, bx - 40, top + 80); bag.bezierCurveTo(bx - 60, top + 44, bx - 90, top + 30, bx - 120, top + 40); bag.closePath();
  g.save(); g.clip(bag); TARTAN(g, bx - 180, top + 20, 180, 210); g.fillStyle = 'rgba(0,0,0,0.18)'; g.beginPath(); g.ellipse(bx - 60, top + 170, 70, 40, 0, 0, 7); g.fill(); g.restore();
  g.stroke(bag);
  g.fillStyle = '#1E1A20'; g.beginPath(); g.ellipse(bx - 40, top + 200, 26, 12, 0, 0, 7); g.fill(); g.stroke();          // fringe cover
  g.strokeStyle = '#E2BE52'; g.lineWidth = 3; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(bx - 40 + i * 7, top + 208); g.lineTo(bx - 40 + i * 7, top + 222); g.stroke(); }
  // blowpipe up to the mouth
  g.strokeStyle = INK; g.lineWidth = 4; g.fillStyle = '#2B1E1A'; g.save(); g.translate(bx - 40, top + 60); g.rotate(0.7); g.beginPath(); g.roundRect(-6, -120, 12, 120, 4); g.fill(); g.stroke(); g.restore();
  // chanter down the front
  g.save(); g.translate(bx - 20, top + 150); g.rotate(-0.12); g.fillStyle = '#2B1E1A'; g.beginPath(); g.moveTo(-8, 0); g.lineTo(8, 0); g.lineTo(13, 190); g.lineTo(-13, 190); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#E8E1CF'; g.beginPath(); g.roundRect(-16, 176, 32, 18, 6); g.fill(); g.stroke(); g.fillStyle = '#7A6A5A'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(0, 30 + i * 24, 3.5, 0, 7); g.fill(); } g.restore();
  g.restore();
}
/** a bolt-action rifle held across the body (angle follows the forearm, tilted up) */
export const RIFLE = (tilt = 0.9) => (g, x, y, ang) => {
  g.save(); g.translate(x, y); g.rotate(-ang + tilt); g.strokeStyle = INK; g.lineWidth = 5;
  g.fillStyle = '#7A4A2A'; g.beginPath(); g.moveTo(-14, -40); g.lineTo(14, -40); g.lineTo(18, 110); g.lineTo(-6, 130); g.lineTo(-16, 100); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#3A3A42'; g.beginPath(); g.roundRect(-6, -230, 12, 200, 4); g.fill(); g.stroke();
  g.fillStyle = '#7A4A2A'; g.beginPath(); g.roundRect(-10, -170, 20, 140, 6); g.fill(); g.stroke();
  g.strokeStyle = '#2A2A30'; g.lineWidth = 4; g.beginPath(); g.moveTo(8, -50); g.lineTo(26, -40); g.stroke();
  g.restore();
};
/** a red-fletched arrow held in the hand */
export const ARROW = (g, x, y, ang) => { g.save(); g.translate(x, y); g.rotate(-ang + 0.6); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -120); g.lineTo(0, 60); g.stroke();
  g.fillStyle = '#9AA3B2'; g.beginPath(); g.moveTo(0, -140); g.lineTo(-9, -116); g.lineTo(9, -116); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#C0392B'; g.beginPath(); g.moveTo(0, 40); g.lineTo(-12, 64); g.lineTo(0, 56); g.lineTo(12, 64); g.closePath(); g.fill(); g.stroke(); g.restore(); };
