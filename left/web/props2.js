// ---------- world map ----------
const CONT = {
  na: [[-0.9,-0.5],[-0.5,-0.85],[-0.05,-0.7],[0.15,-0.25],[0.05,0.15],[-0.25,0.3],[-0.35,0.1],[-0.5,0.45],[-0.75,0.3],[-0.85,0.05],[-0.65,-0.15]],
  sa: [[-0.35,-0.9],[0.2,-0.75],[0.45,-0.2],[0.25,0.35],[0.05,0.85],[-0.15,0.7],[-0.25,0.2],[-0.55,-0.25]],
  eu: [[-0.7,-0.3],[-0.3,-0.6],[0.15,-0.5],[0.35,-0.15],[0.2,0.2],[-0.25,0.25],[-0.55,0.1]],
  af: [[-0.55,-0.85],[0.15,-0.95],[0.6,-0.5],[0.5,0.05],[0.3,0.55],[-0.05,0.95],[-0.35,0.5],[-0.6,0.0]],
  as: [[-0.8,-0.3],[-0.45,-0.75],[0.1,-0.85],[0.6,-0.6],[0.95,-0.2],[0.8,0.15],[0.45,0.25],[0.25,0.6],[0.0,0.4],[-0.25,0.2],[-0.6,0.25],[-0.85,0.05]],
  in: [[-0.35,-0.5],[0.35,-0.55],[0.5,0.0],[0.15,0.75],[-0.15,0.5],[-0.4,0.05]],
  au: [[-0.6,-0.35],[0.0,-0.6],[0.55,-0.3],[0.65,0.15],[0.2,0.45],[-0.35,0.4],[-0.65,0.05]],
  is: [[-0.5,-0.7],[0.3,-0.8],[0.55,-0.2],[0.25,0.35],[-0.1,0.8],[-0.45,0.3]],
};
function continent(ctx, cx, cy, w, h, shape, fill, lw = 6) {
  const pts = shape.map(([u, v]) => [cx + u * w / 2, cy + v * h / 2]);
  smoothPath(ctx, pts); ctx.fillStyle = fill; ctx.fill();
  ctx.save(); smoothPath(ctx, pts); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ellipse(ctx, cx - w * .18, cy - h * .24, w * .32, h * .16, -.3); ctx.fill();
  ctx.fillStyle = 'rgba(10,60,25,.16)'; ellipse(ctx, cx + w * .2, cy + h * .24, w * .34, h * .24, -.3); ctx.fill();
  ctx.restore();
  smoothPath(ctx, pts); ctx.lineWidth = lw * 1.8; ctx.strokeStyle = '#1e5a38'; ctx.lineJoin = 'round'; ctx.stroke();
  smoothPath(ctx, pts); ctx.lineWidth = lw * .55; ctx.strokeStyle = INK; ctx.stroke();
}
function worldMapGeom(cx, cy, w, h) {
  const L = cx - w / 2, T = cy - h / 2;
  return {
    britain: [L + w * .472, T + h * .215],
    india: [L + w * .668, T + h * .535],
    australia: [L + w * .842, T + h * .775],
    eafrica: [L + w * .598, T + h * .60],
  };
}
function drawWorldMap(ctx, cx, cy, w, h, t, hl = {}) {
  const L = cx - w / 2, T = cy - h / 2, R = 40;
  // shadow + card
  ctx.save(); ctx.translate(8, 14); rrect(ctx, L, T, w, h, R); ctx.fillStyle = 'rgba(10,10,40,.28)'; ctx.fill(); ctx.restore();
  rrect(ctx, L, T, w, h, R); ctx.fillStyle = '#a9e3fb'; ctx.fill();
  ctx.save(); rrect(ctx, L, T, w, h, R); ctx.clip();
  const g = ctx.createLinearGradient(L, T, L + w, T + h); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(.45, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(20,90,170,.22)'); ctx.fillStyle = g; ctx.fillRect(L, T, w, h);
  // grid lines
  for (let i = 1; i < 8; i++) { line(ctx, L + i * w / 8, T, L + i * w / 8, T + h, 3, 'rgba(255,255,255,.35)'); }
  for (let i = 1; i < 5; i++) { line(ctx, L, T + i * h / 5, L + w, T + i * h / 5, 3, 'rgba(255,255,255,.35)'); }
  // wave dashes
  const Rr = rng(77);
  for (let i = 0; i < 26; i++) { const wx = L + Rr() * w, wy = T + Rr() * h; ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + 12, wy - 6, wx + 24, wy); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineCap = 'round'; ctx.stroke(); }
  // continents (green)
  const green = '#7cd06e';
  continent(ctx, L + w * .235, T + h * .33, w * .35, h * .31, CONT.na, green);
  continent(ctx, L + w * .41, T + h * .155, w * .095, h * .135, CONT.is, '#8ed980');
  continent(ctx, L + w * .295, T + h * .67, w * .19, h * .34, CONT.sa, green);
  continent(ctx, L + w * .525, T + h * .21, w * .13, h * .145, CONT.eu, green);
  continent(ctx, L + w * .57, T + h * .61, w * .24, h * .40, CONT.af, green);
  continent(ctx, L + w * .755, T + h * .31, w * .43, h * .34, CONT.as, green);
  // colonies turn pink/red as pulses arrive
  const pinks = '#f26a5e';
  const colonies = [['india', L + w * .665, T + h * .535, w * .145, h * .19, CONT.in], ['australia', L + w * .84, T + h * .775, w * .21, h * .175, CONT.au], ['eafrica', L + w * .605, T + h * .60, w * .15, h * .235, CONT.is]];
  for (const [k, x, y, ww, hh, sh] of colonies) { const a = hl[k] || 0; if (a > .01) { ctx.save(); ctx.globalAlpha = Math.min(1, a); continent(ctx, x, y, ww, hh, sh, pinks, 5); ctx.restore(); } }
  // britain always red
  continent(ctx, L + w * .482, T + h * .205, w * .058, h * .085, CONT.is, '#e0392f', 5);
  // little trees / texture dots
  for (let i = 0; i < 14; i++) { const dx = L + w * (.1 + Rr() * .82), dy = T + h * (.2 + Rr() * .66); circle(ctx, dx, dy, 5); ctx.fillStyle = 'rgba(20,90,40,.25)'; ctx.fill(); }
  ctx.restore();
  rrect(ctx, L, T, w, h, R); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
  // corner tape
  ctx.save(); ctx.translate(L + 26, T + 26); ctx.rotate(-.5); rrect(ctx, -46, -14, 92, 28, 6); ctx.fillStyle = 'rgba(255,230,150,.85)'; ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(L + w - 26, T + 26); ctx.rotate(.5); rrect(ctx, -46, -14, 92, 28, 6); ctx.fillStyle = 'rgba(255,230,150,.85)'; ctx.fill(); ctx.restore();
}
function drawDottedRoute(ctx, x0, y0, cx, cy, x1, y1, p, col = '#e0392f', lw = 9) {
  if (p <= 0.01) return;
  const B = u => [(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y1];
  const N = 26; let prev = B(0);
  for (let i = 1; i <= N; i++) { const u = i / N * p, q = B(u); if (i % 2 === 0) { line(ctx, prev[0], prev[1], q[0], q[1], lw, INK); line(ctx, prev[0], prev[1], q[0], q[1], lw * .5, col); } prev = q; }
  const a = B(Math.max(0, p - .03)), b = B(p), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  ctx.save(); ctx.translate(b[0], b[1]); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(24, 0); ctx.lineTo(-14, -20); ctx.lineTo(-6, 0); ctx.lineTo(-14, 20); ctx.closePath(); fillStroke(ctx, col, 7); ctx.restore();
}
function drawPin(ctx, x, y, s, col, pop = 1) {
  if (pop <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(pop, pop);
  circle(ctx, 0, 2, 26 * s); ctx.fillStyle = 'rgba(20,15,40,.22)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, 26 * s); ctx.bezierCurveTo(-38 * s, -8 * s, -34 * s, -40 * s, 0, -40 * s); ctx.bezierCurveTo(34 * s, -40 * s, 38 * s, -8 * s, 0, 26 * s); ctx.closePath(); fillStroke(ctx, col, 7);
  circle(ctx, 0, -16 * s, 12 * s); fillStroke(ctx, '#fff', 5);
  ctx.restore();
}

// ---------- swords / shields (drawn in stick local units) ----------
function drawSword(c, h, a, side, len, col = '#e8eef5') {
  c.save(); c.translate(h[0], h[1]); c.rotate(-side * a - Math.PI * .04);
  line(c, 0, -.12, 0, .05, .05, '#7a4a2c');
  circle(c, 0, -.13, .028); fillStroke(c, '#ffd23a', .014);
  rrect(c, -.1, .03, .2, .045, .02); fillStroke(c, '#ffd23a', .016);
  c.beginPath(); c.moveTo(-.036, .07); c.lineTo(.036, .07); c.lineTo(.036, .07 + len * .86); c.lineTo(0, .07 + len); c.lineTo(-.036, .07 + len * .86); c.closePath();
  fillStroke(c, col, .02);
  line(c, 0, .09, 0, .07 + len * .8, .012, 'rgba(255,255,255,.75)');
  c.restore();
}
function drawShield(c, h, col = '#2f63c9', emblem = '#ffd23a') {
  c.save(); c.translate(h[0], h[1]);
  ellipse(c, 0, 0, .11, .13); fillStroke(c, col, .02);
  ellipse(c, 0, 0, .07, .085); c.lineWidth = .018; c.strokeStyle = emblem; c.stroke();
  line(c, 0, -.085, 0, .085, .02, emblem); line(c, -.065, 0, .065, 0, .02, emblem);
  c.restore();
}

// ---------- horse + rider ----------
function drawHorse(ctx, x, y, s, t, o = {}) {
  const flip = o.flip || 1;
  const ph = o.ph != null ? o.ph : t * 9;
  const bob = o.bob != null ? o.bob : Math.sin(ph * 2) * .03;
  ctx.save(); ctx.translate(x, y + bob * s); ctx.scale(s * flip, s);
  ellipse(ctx, 0, 4, 135, 16); ctx.fillStyle = 'rgba(20,15,40,.22)'; ctx.fill();
  const col = o.col || '#b86a3a', dark = o.dark || '#8a4b28', mane = o.mane || '#4a2c1c';
  const leg = (hx, phs, isBack, far) => {
    const th1 = (isBack ? .32 : -.22) + Math.sin(phs) * .5;
    const kx = hx + Math.sin(th1) * 58, ky = -142 + Math.cos(th1) * 58;
    const th2 = th1 - (isBack ? -.55 : .55) - Math.max(0, Math.sin(phs + 1.1)) * .55;
    const fx = kx + Math.sin(th2) * 62, fy = ky + Math.cos(th2) * 62;
    const cc = far ? dark : col;
    line(ctx, hx, -150, kx, ky, 24, INK); line(ctx, kx, ky, fx, fy, 20, INK);
    line(ctx, hx, -150, kx, ky, 14, cc); line(ctx, kx, ky, fx, fy, 10, cc);
    circle(ctx, fx, fy + 2, 11); ctx.fillStyle = INK; ctx.fill();
  };
  leg(64, ph + .5, false, true); leg(-72, ph + Math.PI + .4, true, true);
  ctx.beginPath(); ctx.moveTo(-104, -168); ctx.quadraticCurveTo(-160, -160 + Math.sin(ph) * 14, -178, -108 + Math.sin(ph + 1) * 16); ctx.quadraticCurveTo(-146, -128, -112, -138); ctx.closePath(); fillStroke(ctx, mane, 7);
  ellipse(ctx, -4, -152, 114, 64); ctx.fillStyle = col; ctx.fill();
  ctx.save(); ellipse(ctx, -4, -152, 114, 64); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.16)'; ellipse(ctx, -10, -190, 90, 26, -.05); ctx.fill(); ctx.fillStyle = 'rgba(30,10,10,.2)'; ellipse(ctx, 0, -108, 110, 28); ctx.fill(); ctx.restore();
  ellipse(ctx, -4, -152, 114, 64); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  path(ctx, [[70, -188], [114, -274], [158, -262], [150, -230], [118, -140], [74, -128]]); fillStroke(ctx, col, 7);
  ctx.save(); ctx.translate(148, -274); ctx.rotate(.38);
  ellipse(ctx, 16, 0, 54, 33); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ellipse(ctx, 52, 4, 26, 22); fillStroke(ctx, col, 6);
  path(ctx, [[-14, -28], [-4, -62], [14, -30]]); fillStroke(ctx, col, 6);
  path(ctx, [[-44, -24], [-30, -44], [-6, -34], [-16, -20]]); fillStroke(ctx, mane, 5);
  circle(ctx, 14, -10, 10); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, 17, -10, 5); ctx.fillStyle = INK; ctx.fill();
  circle(ctx, 66, 6, 4.5); ctx.fillStyle = INK; ctx.fill();
  line(ctx, 28, -30, 46, 26, 6, '#e0392f'); line(ctx, 6, 18, 72, 26, 6, '#e0392f');
  ctx.restore();
  for (let i = 0; i < 5; i++) { const mx = 96 + i * 11, my = -268 + i * 27; line(ctx, mx, my, mx - 22, my + 8, 12, INK); line(ctx, mx, my, mx - 22, my + 8, 7, mane); }
  rrect(ctx, -46, -218, 98, 34, 12); fillStroke(ctx, o.blanket || '#2f63c9', 7);
  line(ctx, -40, -201, 46, -201, 5, o.trim || '#ffd23a');
  leg(46, ph, false, false); leg(-92, ph + Math.PI, true, false);
  ctx.restore();
  return { sx: x + (-8) * s * flip, sy: y + bob * s - 208 * s, flip };
}
function drawRider(ctx, o) {
  const s = o.s, t = o.t, flip = o.flip || 1;
  const ph = o.ph != null ? o.ph : t * 9;
  const hr = drawHorse(ctx, o.x, o.y, s, t, { flip, col: o.horseCol, dark: o.horseDark, mane: o.mane, blanket: o.blanket, trim: o.trim, ph, bob: o.bob });
  const rs = o.rs || 265 * s;
  const ry = hr.sy + .3 * rs + 6 * s;
  drawStick(ctx, {
    x: hr.sx + (o.rx || 0) * s, y: ry, s: rs, flip, cols: o.cols || PAL.red, hat: o.hat || 'helmet', hatCol: o.hatCol || '#cfd6de', plume: o.plume || '#e0392f',
    shadow: false, lean: (o.lean || 0) + Math.sin(ph * 2) * .02, headTilt: o.headTilt || 0,
    legs: o.legs || { L: [-.5, .85], R: [-.25, .95] },
    arms: o.arms || { L: { ik: [-.22, -.2], bend: 1 }, R: o.sword ? { ik: [.42, -.62], bend: -1 } : [.35, -.25] },
    armLen: 1.05,
    face: o.face || { eyes: 'normal', mouth: 'smile', look: [.8, 0] },
    prop: (c, k, h, a, side) => {
      if (k === 'R' && o.sword) drawSword(c, h, a, side, o.sword, o.swordCol || '#e8eef5');
      if (k === 'L' && o.shield) drawShield(c, h, o.shield, o.shieldEmblem || '#ffd23a');
    },
  });
  return hr;
}

// ---------- steam train ----------
function drawTrain(ctx, x, y, s, t, o = {}) {
  const flip = o.flip || 1;
  ctx.save(); ctx.translate(x, y + Math.sin(t * 16) * 1.6 * s); ctx.scale(s * flip, s);
  ellipse(ctx, 120, 2, 430, 16); ctx.fillStyle = 'rgba(20,15,40,.22)'; ctx.fill();
  const green = o.col || '#2e7d58', green2 = '#245f46', brass = '#f2b52a', wheel = '#d8422f';
  const wr = t * 9;
  // coach
  rrect(ctx, 268, -196, 232, 168, 22); fillStroke(ctx, '#e8c04a', 7);
  ctx.save(); rrect(ctx, 268, -196, 232, 168, 22); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(268, -196, 232, 34); ctx.fillStyle = 'rgba(80,40,10,.18)'; ctx.fillRect(268, -84, 232, 60); ctx.restore();
  rrect(ctx, 268, -196, 232, 168, 22); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  rrect(ctx, 288, -178, 48, 56, 10); fillStroke(ctx, '#bfe9fb', 5); rrect(ctx, 352, -178, 48, 56, 10); fillStroke(ctx, '#bfe9fb', 5); rrect(ctx, 416, -178, 48, 56, 10); fillStroke(ctx, '#bfe9fb', 5);
  line(ctx, 272, -72, 498, -72, 6, INK);
  path(ctx, [[260, -204], [508, -204], [500, -224], [268, -224]]); fillStroke(ctx, '#3b4a66', 7);
  drawWheelSide(ctx, 316, -36, 34, wr, '#f2efe6'); drawWheelSide(ctx, 444, -36, 34, wr, '#f2efe6');
  rrect(ctx, 236, -74, 36, 14, 5); fillStroke(ctx, '#3a3844', 5);
  // tender
  rrect(ctx, 116, -158, 126, 104, 12); fillStroke(ctx, green2, 7);
  for (let i = 0; i < 4; i++) { circle(ctx, 134 + i * 26, -162, 20); fillStroke(ctx, '#2b2733', 5); }
  drawWheelSide(ctx, 150, -34, 30, wr, '#f2efe6'); drawWheelSide(ctx, 222, -34, 30, wr, '#f2efe6');
  rrect(ctx, 78, -66, 50, 14, 5); fillStroke(ctx, '#3a3844', 5);
  // engine cab
  rrect(ctx, 6, -238, 108, 152, 14); fillStroke(ctx, green, 7);
  rrect(ctx, 22, -214, 58, 54, 10); fillStroke(ctx, '#bfe9fb', 5);
  circle(ctx, 46, -176, 19); fillStroke(ctx, HEAD, 5);
  ctx.beginPath(); ctx.arc(46, -178, 21, Math.PI * 1.02, Math.PI * 1.98); ctx.lineTo(67, -176); ctx.lineTo(25, -176); ctx.closePath(); fillStroke(ctx, '#fbf8f2', 4);
  circle(ctx, 40, -172, 8); ctx.fillStyle = '#e0392f'; ctx.fill(); circle(ctx, 55, -172, 4); ctx.fillStyle = INK; ctx.fill();
  rrect(ctx, -2, -252, 122, 24, 8); fillStroke(ctx, '#2b2733', 7);
  // boiler
  rrect(ctx, -150, -172, 174, 92, 42); fillStroke(ctx, green, 7);
  ctx.save(); rrect(ctx, -150, -172, 174, 92, 42); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(-150, -172, 174, 26); ctx.fillStyle = 'rgba(10,40,25,.25)'; ctx.fillRect(-150, -112, 174, 40); ctx.restore();
  rrect(ctx, -150, -172, 174, 92, 42); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  for (const bx of [-100, -36]) { rrect(ctx, bx, -176, 16, 100, 6); fillStroke(ctx, brass, 5); }
  circle(ctx, -150, -126, 47); fillStroke(ctx, green2, 7); circle(ctx, -150, -126, 30); fillStroke(ctx, '#18231f', 5); circle(ctx, -154, -134, 10); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fill();
  path(ctx, [[-136, -168], [-128, -252], [-92, -252], [-84, -168]]); fillStroke(ctx, '#2b2733', 7);
  rrect(ctx, -138, -272, 56, 26, 9); fillStroke(ctx, '#2b2733', 7);
  ctx.beginPath(); ctx.arc(-34, -170, 26, Math.PI, 0); ctx.closePath(); fillStroke(ctx, brass, 6);
  rrect(ctx, -160, -92, 266, 30, 8); fillStroke(ctx, '#c23a2f', 7);
  path(ctx, [[-170, -62], [-196, 0], [-120, 0], [-120, -62]]); fillStroke(ctx, '#3a3844', 7);
  for (let i = 0; i < 4; i++) line(ctx, -184 + i * 16, -6, -164 + i * 12, -56, 4, '#8a8f99');
  rrect(ctx, -168, -196, 26, 30, 8); fillStroke(ctx, brass, 6); circle(ctx, -166, -181, 13); fillStroke(ctx, '#fff3a6', 4);
  const w1 = [-86, -52], w2 = [6, -52];
  for (const lw of [11, 5]) { const c2 = lw === 11 ? INK : '#cfd6de'; line(ctx, w1[0] + Math.cos(wr) * 30, w1[1] + Math.sin(wr) * 30, w2[0] + Math.cos(wr) * 30, w2[1] + Math.sin(wr) * 30, lw, c2); }
  drawWheelSide(ctx, w1[0], w1[1], 52, wr, wheel); drawWheelSide(ctx, w2[0], w2[1], 52, wr, wheel);
  drawWheelSide(ctx, -132, -34, 34, wr * 1.4, wheel);
  // smoke puffs
  for (let i = 0; i < 4; i++) {
    const age = ((t * .9 + i * .27) % 1);
    puff(ctx, -112 + age * 130 + i * 12, -292 - age * 100, 24 + age * 36, 3 + i, '#f4f1ea', 3 + i, (1 - age) * .9 * (o.smoke == null ? 1 : o.smoke));
  }
  ctx.restore();
}

// ---------- wagon + toll gate ----------
function drawWagonWheel(ctx, x, y, r, rot) {
  circle(ctx, x, y, r); ctx.fillStyle = '#8a5a32'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
  circle(ctx, x, y, r * .78); ctx.lineWidth = 5; ctx.strokeStyle = '#5a3a20'; ctx.stroke();
  for (let i = 0; i < 6; i++) { const a = rot + i * Math.PI / 6; line(ctx, x - Math.cos(a) * r * .72, y - Math.sin(a) * r * .72, x + Math.cos(a) * r * .72, y + Math.sin(a) * r * .72, 5, '#5a3a20'); }
  circle(ctx, x, y, r * .22); fillStroke(ctx, '#e8c04a', 5);
}
function drawWagon(ctx, x, y, s, t, o = {}) {
  const flip = o.flip || 1;
  ctx.save(); ctx.translate(x, y + Math.sin(t * 10) * 2 * s); ctx.scale(s * flip, s);
  ellipse(ctx, 0, 2, 160, 16); ctx.fillStyle = 'rgba(20,15,40,.22)'; ctx.fill();
  line(ctx, 60, -72, 188, -54, 10, INK); line(ctx, 60, -72, 188, -54, 5, '#a8642f');
  const bon = () => { ctx.beginPath(); ctx.moveTo(-120, -150); ctx.lineTo(-120, -268); ctx.quadraticCurveTo(-118, -338, -30, -340); ctx.quadraticCurveTo(58, -338, 62, -268); ctx.lineTo(62, -150); ctx.closePath(); };
  bon(); ctx.fillStyle = '#f4ead4'; ctx.fill();
  ctx.save(); bon(); ctx.clip(); ctx.fillStyle = 'rgba(150,110,70,.18)'; ctx.fillRect(20, -350, 60, 220); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-90, -330, 16, 180);
  for (const rx of [-86, -50, -14, 22]) { ctx.beginPath(); ctx.moveTo(rx, -340); ctx.quadraticCurveTo(rx + 16, -250, rx, -150); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(140,100,60,.55)'; ctx.stroke(); }
  ctx.restore(); bon(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  rrect(ctx, -134, -154, 232, 88, 10); fillStroke(ctx, '#b06a32', 7);
  ctx.save(); rrect(ctx, -134, -154, 232, 88, 10); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-134, -154, 232, 26); ctx.fillStyle = 'rgba(50,20,0,.2)'; ctx.fillRect(-134, -100, 232, 40);
  for (let i = 0; i < 4; i++) line(ctx, -120 + i * 60, -154, -120 + i * 60, -66, 4, 'rgba(60,30,10,.4)'); ctx.restore();
  rrect(ctx, -134, -154, 232, 88, 10); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  rrect(ctx, 96, -190, 46, 38, 8); fillStroke(ctx, '#c98a52', 5);
  drawWagonWheel(ctx, -78, -54, 56, t * 8); drawWagonWheel(ctx, 48, -50, 50, t * 8);
  ctx.restore();
}
function drawTollGate(ctx, x, baseY, s, open = 0) {
  ctx.save(); ctx.translate(x, baseY); ctx.scale(s, s);
  for (const px of [-150, 150]) { rrect(ctx, px - 14, -230, 28, 230, 6); fillStroke(ctx, '#b06a32', 7); rrect(ctx, px - 22, -244, 44, 22, 6); fillStroke(ctx, '#e8c04a', 6); }
  rrect(ctx, -92, -330, 184, 74, 12); fillStroke(ctx, '#fbf3df', 7);
  ctx.save(); rrect(ctx, -92, -330, 184, 74, 12); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-92, -330, 184, 22); ctx.restore();
  rrect(ctx, -92, -330, 184, 74, 12); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  text(ctx, 'TURNPIKE', 0, -290, 34, INK, null, 0, 'Poppins', 700);
  ctx.save(); ctx.translate(138, -180); ctx.rotate(open * -1.15);
  rrect(ctx, -292, -12, 292, 24, 10); fillStroke(ctx, '#fbf3df', 7);
  for (let i = 0; i < 5; i++) { ctx.save(); rrect(ctx, -292, -12, 292, 24, 10); ctx.clip(); ctx.fillStyle = '#e0392f'; ctx.fillRect(-286 + i * 62, -14, 30, 28); ctx.restore(); }
  rrect(ctx, -292, -12, 292, 24, 10); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  circle(ctx, 0, 0, 20); fillStroke(ctx, '#3a3844', 6);
  ctx.restore();
  rrect(ctx, 150, -160, 40, 44, 8); fillStroke(ctx, '#3a3844', 6);
  ctx.restore();
}

// ---------- calendar + clock + habit loop ----------
function drawCalendar(ctx, x, y, w, h, day, month, year, pop = 1, rot = 0) {
  if (pop <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(pop, pop);
  rrect(ctx, -w / 2 + 8, -h / 2 + 16, w, h, 36); ctx.fillStyle = 'rgba(10,10,35,.35)'; ctx.fill();
  rrect(ctx, -w / 2, -h / 2, w, h, 36); ctx.fillStyle = '#fbf8f2'; ctx.fill();
  ctx.save(); rrect(ctx, -w / 2, -h / 2, w, h, 36); ctx.clip(); ctx.fillStyle = '#e0392f'; ctx.fillRect(-w / 2, -h / 2, w, h * .30); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(-w / 2, -h / 2, w, h * .09); ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(-w / 2, -h / 2 + h * .30 - 6, w, 10); ctx.restore();
  rrect(ctx, -w / 2, -h / 2, w, h, 36); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
  text(ctx, month, 0, -h / 2 + h * .155, w * .155, '#fff', INK, w * .022, 'Poppins', 700);
  for (const rx of [-w * .28, w * .28]) { rrect(ctx, rx - 13, -h / 2 - 26, 26, 64, 12); fillStroke(ctx, '#cfd6de', 8); rrect(ctx, rx - 6, -h / 2 - 28, 12, 30, 6); fillStroke(ctx, '#fbf8f2', 4); }
  text(ctx, day, 0, h * .075, h * .48, INK, null, 0, 'Poppins', 700);
  text(ctx, year, 0, h * .36, w * .155, '#e0392f', INK, 0, 'Poppins', 700);
  ctx.restore();
}
function drawClock(ctx, x, y, r, hh, mm, pop = 1, rot = 0) {
  if (pop <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(pop, pop);
  circle(ctx, 8, 14, r); ctx.fillStyle = 'rgba(10,10,35,.35)'; ctx.fill();
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * r * .55, -r * .92, r * .26, Math.PI, 0); ctx.closePath(); fillStroke(ctx, '#f2b52a', 8); }
  line(ctx, 0, -r, 0, -r * 1.2, 9, INK); circle(ctx, 0, -r * 1.26, 12); fillStroke(ctx, '#f2b52a', 6);
  circle(ctx, 0, 0, r); fillStroke(ctx, '#f2b52a', 12);
  circle(ctx, 0, 0, r * .82); fillStroke(ctx, '#fffaf0', 8);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; circle(ctx, Math.sin(a) * r * .68, -Math.cos(a) * r * .68, i % 3 === 0 ? 8 : 5); ctx.fillStyle = INK; ctx.fill(); }
  const ma = (mm / 60) * TAU, ha = ((hh % 12 + mm / 60) / 12) * TAU;
  line(ctx, 0, 0, Math.sin(ha) * r * .42, -Math.cos(ha) * r * .42, 14, INK);
  line(ctx, 0, 0, Math.sin(ma) * r * .62, -Math.cos(ma) * r * .62, 9, INK);
  line(ctx, 0, 0, -Math.sin(ma) * r * .2, Math.cos(ma) * r * .2, 6, '#e0392f');
  circle(ctx, 0, 0, 13); fillStroke(ctx, '#e0392f', 6);
  ctx.restore();
}
function drawHabitLoop(ctx, cx, cy, R, t) {
  circle(ctx, cx, cy, R + 56); ctx.fillStyle = 'rgba(20,15,40,.18)'; ctx.fill();
  circle(ctx, cx, cy, R + 48); ctx.fillStyle = '#565b6b'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
  // inner grass
  circle(ctx, cx, cy, R - 48); ctx.fillStyle = '#7fd27a'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
  // little bushes on the inner grass
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .3; circle(ctx, cx + Math.cos(a) * (R - 74), cy + Math.sin(a) * (R - 74), 15); fillStroke(ctx, i % 2 ? '#4fbc5e' : '#ff8fc7', 5); }
  // dashed lane marks
  for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; line(ctx, cx + Math.cos(a) * R, cy + Math.sin(a) * R, cx + Math.cos(a + .08) * R, cy + Math.sin(a + .08) * R, 7, 'rgba(255,230,150,.95)'); }
  // calendar in the middle
  ctx.save(); ctx.translate(cx, cy - 6);
  rrect(ctx, -92, -104, 184, 208, 26); fillStroke(ctx, '#fbf8f2', 9);
  ctx.save(); rrect(ctx, -92, -104, 184, 208, 26); ctx.clip(); ctx.fillStyle = '#e0392f'; ctx.fillRect(-92, -104, 184, 62); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(-92, -104, 184, 16); ctx.restore();
  rrect(ctx, -92, -104, 184, 208, 26); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
  line(ctx, -60, -108, -60, -78, 10, INK); line(ctx, 60, -108, 60, -78, 10, INK);
  text(ctx, 'DAILY', 0, -64, 30, '#fff', INK, 5, 'Poppins', 700);
  const doneN = Math.min(3, Math.floor(t * 1.6) % 4 + 1);
  for (let i = 0; i < 3; i++) { const yy = -8 + i * 44; const done = i < doneN; rrect(ctx, -66, yy - 13, 26, 26, 7); fillStroke(ctx, done ? '#3fbf6b' : '#fff', 5); if (done) { line(ctx, -61, yy, -55, yy + 6, 6, '#fff'); line(ctx, -55, yy + 6, -43, yy - 8, 6, '#fff'); } rrect(ctx, -28, yy - 8, 88, 16, 8); ctx.fillStyle = 'rgba(34,28,34,.18)'; ctx.fill(); }
  ctx.restore();
  // orbiting cars (clockwise on screen)
  const cars = [['#e0392f', 0], ['#ffd23a', 1.9], ['#3f7de0', 3.5], ['#3fbf6b', 5.2]];
  for (const [col, ph] of cars) { const a = t * 1.25 + ph; drawCarTop(ctx, cx + Math.cos(a) * R, cy + Math.sin(a) * R, .64, col, a + Math.PI / 2, {}); }
  // outer swirl arrows
  ctx.save(); ctx.translate(cx, cy); ctx.lineCap = 'round';
  for (let k = 0; k < 2; k++) { const aa = k * Math.PI - .6 + t * .25; ctx.beginPath(); ctx.arc(0, 0, R + 80, aa, aa + 1.1); ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, R + 80, aa, aa + 1.1); ctx.lineWidth = 9; ctx.strokeStyle = '#fff'; ctx.stroke(); }
  ctx.restore();
}
