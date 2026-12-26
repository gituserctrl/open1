// ---------- bright cartoon world props ----------
function hex2rgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function mix(a, b, t) { const A = hex2rgb(a), B = hex2rgb(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',')})`; }

function applyCam(ctx, cam, depth = 1) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const z = 1 + (cam.z - 1) * depth;
  ctx.translate(W / 2, H / 2); ctx.rotate((cam.r || 0) * depth); ctx.scale(z, z);
  ctx.translate(-(540 + (cam.x - 540) * depth), -(960 + (cam.y - 960) * depth));
}
function drawSky(ctx, top = '#3ea6ee', bot = '#c9ecfb', y0 = -400, y1 = 1100) {
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bot);
  ctx.fillStyle = g; ctx.fillRect(-2000, y0 - 2000, 5080, y1 - y0 + 4000);
}
function drawSun(ctx, x, y, r, t, power = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, r * .2, x, y, r * 4.5);
  g.addColorStop(0, `rgba(255,250,210,${.9 * power})`); g.addColorStop(.25, `rgba(255,230,150,${.35 * power})`); g.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r * 5, y - r * 5, r * 10, r * 10);
  ctx.translate(x, y); ctx.rotate(t * .15);
  for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(-r * .18, r * 1.2); ctx.lineTo(r * .18, r * 1.2); ctx.lineTo(0, r * (2.6 + (i % 2) * .8)); ctx.closePath(); ctx.fillStyle = `rgba(255,240,170,${.22 * power})`; ctx.fill(); }
  ctx.restore();
  circle(ctx, x, y, r); ctx.fillStyle = '#fffbe6'; ctx.fill();
  circle(ctx, x, y, r * .82); ctx.fillStyle = '#fff6c4'; ctx.fill();
}

// rolling hills with ink outline
function hillY(x, baseY, amp, phase) {
  return baseY + Math.sin(x * .004 + phase) * amp + Math.sin(x * .0117 + phase * 2.3) * amp * .35;
}
function hillShape(ctx, baseY, amp, phase) {
  ctx.beginPath(); ctx.moveTo(-900, 2700);
  for (let x = -900; x <= 1980; x += 30) ctx.lineTo(x, hillY(x, baseY, amp, phase));
  ctx.lineTo(1980, 2700); ctx.closePath();
}
function drawHill(ctx, baseY, amp, phase, col) {
  hillShape(ctx, baseY, amp, phase);
  ctx.fillStyle = col; ctx.fill();
  ctx.save(); hillShape(ctx, baseY, amp, phase); ctx.clip();
  const g = ctx.createLinearGradient(0, baseY - amp - 40, 0, baseY + 560);
  g.addColorStop(0, 'rgba(255,255,255,.22)');
  g.addColorStop(.22, 'rgba(255,255,255,.04)');
  g.addColorStop(1, 'rgba(18,74,34,.30)');
  ctx.fillStyle = g; ctx.fillRect(-1000, baseY - 400, 3200, 1600);
  ctx.restore();
  hillShape(ctx, baseY, amp, phase);
  ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
}

function drawFlower(ctx, x, y, s, col, t, seed = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.7 + seed) * .06); ctx.scale(s, s);
  line(ctx, 0, 0, 0, -76, 10, '#2c7d3f');
  ellipse(ctx, 20, -34, 20, 10, -.55); fillStroke(ctx, '#3fae55', 6);
  ellipse(ctx, -20, -46, 18, 9, .55); fillStroke(ctx, '#3fae55', 6);
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - Math.PI / 2; circle(ctx, Math.cos(a) * 30, -78 + Math.sin(a) * 30, 24); fillStroke(ctx, col, 6); }
  circle(ctx, 0, -78, 18); fillStroke(ctx, '#ffd23a', 6);
  ctx.restore();
}

// hand-drawn continent blob with smooth border
function smoothPath(ctx, pts) {
  const n = pts.length;
  const mx = (pts[n - 1][0] + pts[0][0]) / 2, my = (pts[n - 1][1] + pts[0][1]) / 2;
  ctx.beginPath(); ctx.moveTo(mx, my);
  for (let i = 0; i < n; i++) {
    const p = pts[i], q = pts[(i + 1) % n];
    ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
  }
  ctx.closePath();
}
function blob(ctx, x, y, s, seed, col) {
  const R = rng(seed); const n = 12; const pts = [];
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU; const rr = s * (.62 + R() * .55);
    pts.push([x + Math.cos(a) * rr * 1.18, y + Math.sin(a) * rr * .86]);
  }
  smoothPath(ctx, pts); ctx.fillStyle = col; ctx.fill();
  ctx.save(); smoothPath(ctx, pts); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ellipse(ctx, x - s * .25, y - s * .35, s * .65, s * .32, -.4); ctx.fill();
  ctx.fillStyle = 'rgba(16,70,30,.16)'; ellipse(ctx, x + s * .3, y + s * .35, s * .6, s * .4, -.3); ctx.fill();
  ctx.restore();
  smoothPath(ctx, pts); ctx.lineWidth = 6; ctx.strokeStyle = '#1e5e34'; ctx.lineJoin = 'round'; ctx.stroke();
}

function drawGlobe(ctx, cx, cy, r, rot, t) {
  // soft halo
  ctx.save();
  const g = ctx.createRadialGradient(cx - r * .3, cy - r * .35, r * .2, cx, cy, r * 1.55);
  g.addColorStop(0, 'rgba(255,255,255,.38)'); g.addColorStop(.65, 'rgba(255,255,255,.10)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r * 1.55, 0, TAU); ctx.fill();
  ctx.restore();
  // ocean
  circle(ctx, cx, cy, r);
  const og = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
  og.addColorStop(0, '#61c4f5'); og.addColorStop(.55, '#2b90e2'); og.addColorStop(1, '#1666bd');
  ctx.fillStyle = og; ctx.fill();
  ctx.save(); circle(ctx, cx, cy, r); ctx.clip();
  // continents drift with rotation
  const conts = [
    { u: .10, v: -.34, s: 1.12, seed: 2, col: '#5cc568' },
    { u: .38, v: .24, s: 1.02, seed: 5, col: '#50b65d' },
    { u: .68, v: -.16, s: 1.20, seed: 8, col: '#69cf70' },
    { u: .93, v: .42, s: .82, seed: 12, col: '#50b65d' },
  ];
  for (const c of conts) {
    let uu = (c.u - rot) % 1; if (uu < 0) uu += 1;
    const bx = cx + (uu - .5) * (2 * r + 240), by = cy + c.v * r;
    if (bx > cx - r - 320 && bx < cx + r + 320) blob(ctx, bx, by, r * .36 * c.s, c.seed, c.col);
  }
  // loose clouds on the globe
  const cr = rng(21);
  for (let i = 0; i < 4; i++) {
    let uu = ((cr() - rot * .72) % 1 + 1) % 1;
    const bx = cx + (uu - .5) * (2 * r + 180), by = cy + (cr() - .5) * 1.45 * r;
    ellipse(ctx, bx, by, r * .2, r * .065); ctx.fillStyle = 'rgba(255,255,255,.72)'; ctx.fill();
    ellipse(ctx, bx + r * .12, by + 4, r * .12, r * .05); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill();
  }
  // spherical light + shade
  const sg = ctx.createLinearGradient(cx - r * .55, cy - r * .7, cx + r * .55, cy + r * .85);
  sg.addColorStop(0, 'rgba(255,255,255,.28)'); sg.addColorStop(.42, 'rgba(255,255,255,0)'); sg.addColorStop(1, 'rgba(8,26,88,.34)');
  ctx.fillStyle = sg; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  ctx.restore();
  // outline + glint
  circle(ctx, cx, cy, r); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r - 28, Math.PI * 1.04, Math.PI * 1.36);
  ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
}

function drawBubble(ctx, x, y, w, h, txt, pop, tailX = 0, tailY = 46, col = '#ffffff') {
  if (pop <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(pop, pop);
  // tail
  ctx.beginPath(); ctx.moveTo(tailX - 24, h / 2 - 14); ctx.lineTo(tailX + 24, h / 2 - 14); ctx.lineTo(tailX + tailX * .55, h / 2 + tailY); ctx.closePath();
  fillStroke(ctx, col, 7);
  rrect(ctx, -w / 2, -h / 2, w, h, h * .44); fillStroke(ctx, col, 7);
  // cover the seam between bubble and tail
  ctx.fillStyle = col; ctx.fillRect(tailX - 20, h / 2 - 12, 40, 12);
  text(ctx, txt, 0, 3, h * .47, INK, '#ffffff', 0, 'Poppins', 700);
  ctx.restore();
}

function sunburst(ctx, x, y, r, rot, n = 14, col = '#ffd23a') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU; const rr = i % 2 ? r * .74 : r * (.94 + (i % 4) * .04); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  ctx.closePath(); ctx.lineJoin = 'round'; fillStroke(ctx, col, 9);
  ctx.restore();
}

const CONFETTI_COLS = ['#ff5a4e', '#3f7de0', '#ffd23a', '#57c46b', '#9a6be8', '#ff8fc7'];
function drawConfetti(ctx, ts, cx = 540, cy = 840) {
  if (ts <= 0) return;
  const R = rng(88);
  for (let i = 0; i < 72; i++) {
    const ang = R() * TAU, sp = 420 + R() * 1050;
    const delay = R() * .22;
    const tt = ts - delay;
    const spinDir = R() > .5 ? 1 : -1, spin = 4 + R() * 9;
    const w = 15 + R() * 20, h = 8 + R() * 13;
    const col = CONFETTI_COLS[Math.floor(R() * CONFETTI_COLS.length)];
    const rot0 = R() * TAU;
    if (tt <= 0) continue;
    const x = cx + Math.cos(ang) * sp * tt * .58;
    const y = cy + Math.sin(ang) * sp * tt * .42 + 560 * tt * tt;
    if (y > 2100 || x < -120 || x > 1200) continue;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot0 + tt * spin * spinDir);
    ctx.globalAlpha = clamp(1.3 - tt * .35);
    rrect(ctx, -w / 2, -h / 2, w, h, 3); fillStroke(ctx, col, 3.5);
    ctx.restore();
  }
}

function titleLine(ctx, str, x, y, size, sc, fill) {
  if (sc <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.font = `700 ${size}px Poppins`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.fillStyle = 'rgba(20,18,48,.26)'; ctx.fillText(str, 0, 16);
  ctx.lineWidth = size * .15; ctx.strokeStyle = INK; ctx.strokeText(str, 0, 0);
  ctx.fillStyle = fill; ctx.fillText(str, 0, 0);
  // gloss highlight on top third of letters
  ctx.save(); ctx.beginPath(); ctx.rect(-600, -size * .55, 1200, size * .38); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillText(str, 0, -6); ctx.restore();
  ctx.restore();
}

function screenFlash(ctx, a) {
  if (a <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = `rgba(255,255,255,${clamp(a)})`; ctx.fillRect(0, 0, W, H); ctx.restore();
}

// ---------- UI stickers, signs, misc ----------
function arrowPath(ctx, x0, x1, dir, hh, tip, r) {
  ctx.beginPath();
  if (dir > 0) { ctx.moveTo(x0 + r, -hh); ctx.lineTo(x1, -hh); ctx.lineTo(x1, -hh * .55); ctx.lineTo(x1 + tip, 0); ctx.lineTo(x1, hh * .55); ctx.lineTo(x1, hh); ctx.lineTo(x0 + r, hh); ctx.quadraticCurveTo(x0, hh, x0, hh - r); ctx.lineTo(x0, -hh + r); ctx.quadraticCurveTo(x0, -hh, x0 + r, -hh); }
  else { ctx.moveTo(x1 - r, -hh); ctx.lineTo(x0, -hh); ctx.lineTo(x0, -hh * .55); ctx.lineTo(x0 - tip, 0); ctx.lineTo(x0, hh * .55); ctx.lineTo(x0, hh); ctx.lineTo(x1 - r, hh); ctx.quadraticCurveTo(x1, hh, x1, hh - r); ctx.lineTo(x1, -hh + r); ctx.quadraticCurveTo(x1, -hh, x1 - r, -hh); }
  ctx.closePath();
}
// sticker pill with bold outlined text
function drawBadge(ctx, x, y, txt, size, fill, pop = 1, rot = 0, fg = '#fff', stroke = INK) {
  if (pop <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(pop, pop);
  ctx.font = `700 ${size}px Poppins`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const tw = ctx.measureText(txt).width, padX = size * .36, h = size * 1.42;
  ctx.save(); ctx.translate(0, size * .1); rrect(ctx, -tw / 2 - padX, -h / 2, tw + 2 * padX, h, h * .42); ctx.fillStyle = 'rgba(20,18,48,.25)'; ctx.fill(); ctx.restore();
  rrect(ctx, -tw / 2 - padX, -h / 2, tw + 2 * padX, h, h * .42); fillStroke(ctx, fill, Math.max(5, size * .075), stroke);
  ctx.save(); rrect(ctx, -tw / 2 - padX, -h / 2, tw + 2 * padX, h, h * .42); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(-tw, -h / 2, 2 * tw + padX * 2, h * .34); ctx.restore();
  ctx.font = `700 ${size}px Poppins`; ctx.lineJoin = 'round';
  ctx.lineWidth = size * .16; ctx.strokeStyle = stroke; ctx.strokeText(txt, 0, size * .05);
  ctx.fillStyle = fg; ctx.fillText(txt, 0, size * .05);
  ctx.restore();
}
// chunky arrow label board ("keep left", "left", "right")
function arrowBoard(ctx, x, y, w, h, dir, fill, txt, size, pop = 1, rot = 0) {
  if (pop <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(pop, pop);
  const tip = h * .62, x0 = -w / 2 - tip * .18, x1 = w / 2 - tip * .82;
  ctx.save(); ctx.translate(0, h * .09); arrowPath(ctx, x0, x1, dir, h / 2, tip, h * .26); ctx.fillStyle = 'rgba(20,18,48,.25)'; ctx.fill(); ctx.restore();
  arrowPath(ctx, x0, x1, dir, h / 2, tip, h * .26); fillStroke(ctx, fill, Math.max(5, h * .075));
  ctx.save(); arrowPath(ctx, x0, x1, dir, h / 2, tip, h * .26); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(-w - tip, -h / 2, 2 * (w + tip), h * .3); ctx.restore();
  text(ctx, txt, (x0 + x1) / 2 - dir * tip * .1, h * .04, size, '#fff', INK, size * .15, 'Poppins', 700);
  ctx.restore();
}
// round check badge
function drawCheck(ctx, x, y, r, p = 1, col = '#3fbf6b') {
  if (p <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(p, p);
  circle(ctx, 0, 0, r); fillStroke(ctx, col, r * .1);
  ctx.save(); circle(ctx, 0, 0, r); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(-r, -r, 2 * r, r * .8); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-r * .42, r * .02); ctx.lineTo(-r * .1, r * .34); ctx.lineTo(r * .46, -r * .34);
  ctx.lineWidth = r * .22; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.lineWidth = r * .12; ctx.strokeStyle = '#fff'; ctx.stroke();
  ctx.restore();
}
// snow
function drawSnow(ctx, t, n = 60, alpha = .9, seed = 4) {
  const R = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = R() * 1200 - 60, sp = 40 + R() * 80, y0 = R() * 1900;
    const y = ((y0 + t * sp) % 1900 + 1900) % 1900 - 30;
    const xx = x + Math.sin(t * 1.4 + i) * 22;
    circle(ctx, xx, y, 4 + R() * 7); ctx.fillStyle = `rgba(255,255,255,${alpha * (.55 + R() * .45)})`; ctx.fill();
  }
}
// small star/shy twinkle
function twinkles(ctx, list, t, a = 1) {
  for (const [x, y, r, ph] of list) sparkle(ctx, x, y, r * (.55 + .45 * Math.sin(t * 6 + ph)), a * (.45 + .45 * Math.sin(t * 6 + ph + 1)));
}
