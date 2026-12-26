// ---------- "Why some countries drive on the left" : 38.3 s, 20 shots ----------
const SHOTS = [];
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
const walkArms = (t, sp = 9, amp = .6) => ({ L: [.3 - Math.sin(t * sp) * amp, -.3], R: [.3 + Math.sin(t * sp) * amp, -.3] });
function camFor(t, lt, o = {}) {
  const hh = handheld(t, o.jit != null ? o.jit : 3);
  return { x: 540 + hh[0] + (o.px || 0), y: (o.y0 != null ? o.y0 : 940) + hh[1] - lt * (o.drift != null ? o.drift : 9) + (o.py || 0), z: (o.z0 || 1) + lt * (o.zoom != null ? o.zoom : .035), r: Math.sin(t * .5) * .006 + (o.r || 0) };
}
// hillside background reused by a few shots
function sunnyBackdrop(ctx, cam, t, o = {}) {
  applyCam(ctx, cam, .05); drawSky(ctx, o.top || '#3aa8ee', o.bot || '#dcf6ff', -300, 1200);
  applyCam(ctx, cam, .09); drawSun(ctx, o.sunX != null ? o.sunX : 855, o.sunY != null ? o.sunY : 320, o.sunR || 88, t, 1.05);
  applyCam(ctx, cam, .16); drawCloud(ctx, 160 + t * 9, 395, 92, 2); drawCloud(ctx, 890 - t * 6, 610, 70, 5, .95); drawCloud(ctx, 90 + t * 5, 700, 52, 8, .85);
}
function grassGround(ctx, gy = 1240, col = '#4fbc5e', top = '#6ecb6b', cam) {
  if (cam) applyCam(ctx, cam, .7); drawHill(ctx, gy - 70, 34, 2.2, top);
  if (cam) applyCam(ctx, cam, 1); drawHill(ctx, gy, 26, .6, col);
}
// a simple London townhouse
function drawTownhouse(ctx, x, baseY, s, col, roof, t) {
  ctx.save(); ctx.translate(x, baseY); ctx.scale(s, s);
  rrect(ctx, -92, -330, 184, 330, 10); fillStroke(ctx, col, 8);
  ctx.save(); rrect(ctx, -92, -330, 184, 330, 10); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(-92, -330, 44, 330); ctx.fillStyle = 'rgba(20,10,40,.14)'; ctx.fillRect(50, -330, 60, 330); ctx.restore();
  rrect(ctx, -92, -330, 184, 330, 10); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  path(ctx, [[-104, -330], [104, -330], [72, -392], [-72, -392]]); fillStroke(ctx, roof, 8);
  rrect(ctx, 30, -420, 34, 70, 6); fillStroke(ctx, '#b06a4a', 6);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) { rrect(ctx, -70 + c * 84, -292 + r * 112, 56, 76, 10); fillStroke(ctx, '#bfe9fb', 6); line(ctx, -42 + c * 84, -290 + r * 112, -42 + c * 84, -218 + r * 112, 4, INK); line(ctx, -68 + c * 84, -252 + r * 112, -16 + c * 84, -252 + r * 112, 4, INK); }
  rrect(ctx, -34, -76, 68, 76, 14); fillStroke(ctx, '#8a4f2c', 6); circle(ctx, 18, -38, 5); ctx.fillStyle = '#ffd23a'; ctx.fill();
  ctx.restore();
}

// ============ 1 — London street: hop into a taxi (0.00 – 1.55) ============
SHOTS.push({ start: 0, end: 1.55, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 940, drift: 12, zoom: .04 });
  applyCam(ctx, cam, .05); drawSky(ctx, '#3aa8ee', '#dcf6ff', -300, 1200);
  applyCam(ctx, cam, .09); drawSun(ctx, 175, 320, 86, t, 1.05);
  applyCam(ctx, cam, .16); drawCloud(ctx, 420 + t * 14, 360, 86, 2); drawCloud(ctx, 780 - t * 8, 520, 64, 5, .95); drawCloud(ctx, 90 + t * 6, 640, 50, 8, .85);

  const base = 1040;
  applyCam(ctx, cam, .32);
  // distant skyline
  ctx.save(); ctx.globalAlpha = .55;
  drawTownhouse(ctx, 330, base, .52, '#9ad4f5', '#7ab6e0', t); drawTownhouse(ctx, 520, base, .42, '#ffd9a8', '#e8b07a', t);
  ctx.restore();
  drawBigBen(ctx, 885, base, .66, t);
  applyCam(ctx, cam, .55);
  drawTownhouse(ctx, 150, base + 10, .86, '#f28a6a', '#c9563f', t);
  drawTownhouse(ctx, 395, base + 10, .78, '#f6d06a', '#d99b2e', t);
  // street lamp + postbox
  line(ctx, 268, base + 10, 268, base - 260, 12, INK); line(ctx, 268, base + 10, 268, base - 258, 6, '#2b2733');
  ctx.beginPath(); ctx.arc(268, base - 288, 30, Math.PI, 0); fillStroke(ctx, '#ffe98a', 7); rrect(ctx, 244, base - 290, 48, 12, 6); fillStroke(ctx, '#2b2733', 5);

  applyCam(ctx, cam, .8);
  // pavement + road
  ctx.fillStyle = '#e9dcc4'; ctx.fillRect(-300, base, 1700, 92); line(ctx, -300, base, 1400, base, 8, INK);
  ctx.fillStyle = '#7a8194'; ctx.fillRect(-300, base + 92, 1700, 900); line(ctx, -300, base + 92, 1400, base + 92, 8, INK);
  for (let i = 0; i < 6; i++) rrect(ctx, -220 + i * 300, base + 230, 150, 26, 10); fillStroke(ctx, '#ffe14d', 6);

  // taxi slides in from the right
  const tx = kf(lt, [[0, 1260], [.42, 715, easeOut], [.62, 728], [1.0, 736], [1.55, 756]]);
  const door = kf(lt, [[.52, 0], [.78, 1, backOut], [1.24, 1], [1.44, 0]]);
  const txc = camFor(t, lt, { y0: 940, drift: 12, zoom: .04 });
  applyCam(ctx, txc, .95);
  const ty = base + 232 + Math.sin(t * 13) * 2;
  // exhaust puff
  for (let i = 0; i < 3; i++) { const age = ((lt * 1.3 + i * .33) % 1); puff(ctx, tx - 170 - age * 120, ty - 70 - age * 70, 22 + age * 38, t, '#e9e4dc', 4 + i, (1 - age) * .7 * (lt < .7 ? 1 : .4)); }
  drawTaxi(ctx, tx, ty, .8, t, { doorOpen: door, ph: 1 });

  // runner: runs in, leaps into the cab
  const runT = clamp(lt / .9), jumpT = clamp((lt - .9) / .38);
  if (lt < 1.34) {
    let fx, fy, fs, legs, arms, face, lean, bob, alpha = 1;
    if (jumpT <= 0) {
      fx = lerp(40, 470, easeOut(runT)); fy = base + 40; fs = 440;
      legs = walkLegs(lt, 19, .82); arms = walkArms(lt, 19, .85); face = { eyes: 'normal', mouth: 'grin', look: [.6, 0], browOne: -1 }; lean = .18; bob = -Math.abs(Math.sin(lt * 19)) * .035;
    } else {
      fx = lerp(470, 690, jumpT); fy = lerp(base + 40, ty - 180, easeOut(jumpT)) - Math.sin(jumpT * Math.PI) * 180;
      fs = lerp(440, 118, jumpT); alpha = 1 - clamp((jumpT - .8) / .2);
      legs = { L: [-.7, -1.0], R: [.6, -.8] }; arms = { L: [2.4, .3], R: [2.4, .3] }; face = { eyes: 'happy', mouth: 'grin', browOne: -1 }; lean = .25; bob = 0;
    }
    drawStick(ctx, { x: fx, y: fy, s: fs, cols: PAL.blue, hat: 'bandana', hatCol: '#e0392f', dotCol: '#fff', legs, arms, face, lean, bob, alpha, headTilt: -.04 });
    if (jumpT > 0 && jumpT < .6) for (let i = 0; i < 3; i++) sparkle(ctx, fx - 40 + i * 70, fy - 260 - i * 40, 34 - i * 6, clamp(jumpT * 3) * (1 - jumpT));
  }
  // pop sparkle when he lands inside
  const land = clamp((lt - 1.25) / .3);
  if (land > 0) { sparkle(ctx, tx - 80, ty - 235, 54 * (1 - land * .4), 1 - land * .8); sparkle(ctx, tx - 210, ty - 180, 30, 1 - land); sparkle(ctx, tx + 110, ty - 250, 26, 1 - land); }
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .5 : 0);
} });

// ============ 2 — inside the cab: steering wheel on the right (1.55 – 3.25) ============
SHOTS.push({ start: 1.55, end: 3.25, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2.5);
  const cam = { x: 540 + hh[0], y: 950 + hh[1] - lt * 6, z: 1.0 + lt * .03 + kf(lt, [[.86, 0], [1.04, .045, backOut]]), r: Math.sin(t * .5) * .005 };
  applyCam(ctx, cam, .04); drawSky(ctx, '#3aa8ee', '#dcf6ff', -300, 1200);
  applyCam(ctx, cam, .1); drawSun(ctx, 210, 330, 78, t, 1.0);
  applyCam(ctx, cam, .16); drawCloud(ctx, 380 + t * 20, 400, 70, 2); drawCloud(ctx, 760 + t * 26, 520, 56, 5, .9);

  // windshield frame (drawn as the cab interior card)
  applyCam(ctx, cam, .32);
  rrect(ctx, 62, 218, 956, 900, 70); fillStroke(ctx, '#2b2733', 12);
  rrect(ctx, 86, 242, 908, 852, 54); fillStroke(ctx, '#bfe9fb', 8);
  // view through the windshield: road, Big Ben sliding by
  ctx.save(); rrect(ctx, 86, 242, 908, 852, 54); ctx.clip();
  const sc = (t * 150) % 300;
  ctx.fillStyle = '#7fd27a'; ctx.fillRect(86, 760, 908, 120);
  for (let i = -1; i < 4; i++) { const bx = 1000 - (i * 300 + sc); drawBigBen(ctx, bx, 790, .42, t); drawTownhouse(ctx, bx - 150, 790, .42, i % 2 ? '#f28a6a' : '#f6d06a', '#c9563f', t); }
  ctx.fillStyle = '#7a8194'; ctx.fillRect(86, 790, 908, 320); line(ctx, 86, 790, 994, 790, 7, INK);
  for (let i = -1; i < 4; i++) rrect(ctx, 160 + i * 300 - sc * .9, 940, 150, 26, 10); fillStroke(ctx, '#ffe14d', 6);
  // wing mirror
  rrect(ctx, 440, 256, 210, 92, 26); fillStroke(ctx, '#3a3844', 8); ctx.fillStyle = 'rgba(191,233,251,.75)'; rrect(ctx, 456, 270, 178, 64, 18); ctx.fill();
  line(ctx, 545, 256, 545, 232, 12, INK);
  ctx.restore();

  // dashboard
  ctx.beginPath(); ctx.moveTo(-100, 1450); ctx.lineTo(-100, 1150); ctx.quadraticCurveTo(540, 1010, 1180, 1150); ctx.lineTo(1180, 1450); ctx.closePath();
  const dg = ctx.createLinearGradient(0, 1010, 0, 1450); dg.addColorStop(0, '#4a4556'); dg.addColorStop(1, '#2b2733'); ctx.fillStyle = dg; ctx.fill();
  ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke();
  // glovebox + vents
  rrect(ctx, 150, 1210, 240, 110, 22); fillStroke(ctx, '#3a3644', 8); rrect(ctx, 196, 1258, 148, 16, 8); fillStroke(ctx, '#8a8694', 5);
  rrect(ctx, 760, 1180, 200, 60, 20); fillStroke(ctx, '#3a3644', 7);
  // little taxi meter
  rrect(ctx, 480, 1130, 170, 96, 20); fillStroke(ctx, '#3a3644', 8); text(ctx, '2.40', 565, 1178, 40, '#8dff9a', null, 0, 'Poppins', 700);
  for (const fx of [112, 962]) { circle(ctx, fx, 1120, 42); fillStroke(ctx, '#2b2733', 8); line(ctx, fx - 26, 1120, fx + 26, 1120, 7, '#6a6576'); line(ctx, fx, 1094, fx, 1146, 7, '#6a6576'); }

  // driver on the right-hand side of the car
  const drvX = 748, drvBase = 1075;
  const worry = kf(lt, [[.86, 0], [1.0, 1, backOut]]);
  const headBob = Math.sin(t * 11) * 2;
  drawStick(ctx, {
    x: drvX, y: drvBase + headBob, s: 372, cols: PAL.blue, hat: 'bowler', hatCol: '#3a3844',
    legs: { L: [.06, -.02], R: [.06, -.02] },
    arms: { L: { ik: [-.42, -.08], bend: 1 }, R: { ik: [.42, -.08], bend: -1 } },
    face: worry > .2 ? { eyes: 'wide', mouth: 'o', look: [-.5, -.3], browUp: .6, browOne: -1 } : { eyes: 'normal', mouth: 'smile', look: [-.3, -.2] },
    headTilt: -.06 + worry * Math.sin(t * 13) * .03, shadow: false, bob: 0,
  });
  // steering wheel (right side)
  const wc = [748, 1000], wr = 152;
  ctx.save(); ctx.translate(wc[0], wc[1]);
  circle(ctx, 0, 0, wr + 26); ctx.fillStyle = '#2b2733'; ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke();
  circle(ctx, 0, 0, wr); ctx.fillStyle = '#2b2733'; ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke();
  // spokes
  for (const a of [Math.PI * .88, Math.PI * .12, Math.PI / 2]) { line(ctx, Math.cos(a) * 46, Math.sin(a) * 46 + 10, Math.cos(a) * wr * .92, Math.sin(a) * wr * .92, 26, INK); line(ctx, Math.cos(a) * 46, Math.sin(a) * 46 + 10, Math.cos(a) * wr * .92, Math.sin(a) * wr * .92, 12, '#8a8694'); }
  ellipse(ctx, 0, 8, 66, 50); fillStroke(ctx, '#e8c04a', 9);
  text(ctx, 'TAXI', 0, 9, 26, INK, null, 0, 'Poppins', 700);
  // hands on the wheel
  const wob = Math.sin(t * 13) * 4;
  for (const [a, rr] of [[Math.PI * 1.17, wr], [Math.PI * 1.83, wr]]) { circle(ctx, Math.cos(a) * rr, Math.sin(a) * rr + wob * .3, 32); fillStroke(ctx, '#f6f2ea', 9); }
  // highlight ring during "steering wheel"
  const hl = kf(lt, [[.0, 0], [.12, 1], [.62, .7], [.8, 0]]);
  if (hl > .01) { ctx.save(); ctx.globalAlpha = hl * (.7 + .3 * Math.sin(t * 12)); circle(ctx, 0, 0, wr + 44); ctx.lineWidth = 16; ctx.strokeStyle = '#ffe14d'; ctx.setLineDash([26, 22]); ctx.lineDashOffset = -t * 90; ctx.stroke(); ctx.restore(); }
  ctx.restore();

  // label pointing at the wheel
  const p1 = kf(lt, [[.02, 0], [.22, 1, backOut]]) * (1 - kf(lt, [[.78, 0], [.9, 1]]));
  if (p1 > .01) {
    ctx.save(); ctx.globalAlpha = clamp(p1 * 1.4);
    line(ctx, 470, 690, 600, 862, 12, INK); line(ctx, 470, 690, 600, 862, 5, '#ffe14d');
    ctx.beginPath(); ctx.moveTo(628, 870); ctx.lineTo(576, 866); ctx.lineTo(600, 824); ctx.closePath(); fillStroke(ctx, '#ffe14d', 7);
    ctx.restore();
    drawBadge(ctx, 360, 642, 'steering wheel', 52, '#2f63c9', p1, -.07);
  }
  // big question mark + "wrong side?" at 2.48 s
  const w2 = kf(lt, [[.86, 0], [1.02, 1, backOut]]);
  if (w2 > .01) {
    const wob2 = Math.sin(t * 14) * .05;
    ctx.save(); ctx.translate(250, 520); ctx.rotate(-.12 + wob2); ctx.scale(w2, w2);
    circle(ctx, 0, 0, 168); fillStroke(ctx, '#ffe14d', 12);
    ctx.save(); circle(ctx, 0, 0, 168); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-180, -180, 360, 140); ctx.restore();
    text(ctx, '?', 8, 8, 268, '#e0392f', INK, 22, 'Poppins', 700);
    ctx.restore();
    drawBadge(ctx, 330, 805, 'wrong side?', 70, '#e0392f', kf(lt, [[.92, 0], [1.1, 1, backOut]]), -.03);
  }
  // flash when the question pops
  screenFlash(ctx, lt > .82 && lt < 1.06 ? Math.sin(clamp((lt - .82) / .24) * Math.PI) * .35 : 0);
} });

// ============ 3 — top-down road: Britain drives left (3.25 – 4.75) ============
SHOTS.push({ start: 3.25, end: 4.75, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 940, drift: 8, zoom: .045 });
  applyCam(ctx, cam, .05); drawSky(ctx, '#3aa8ee', '#d6f3ff', -300, 900);
  applyCam(ctx, cam, .1); drawSun(ctx, 850, 250, 76, t, 1.0);
  applyCam(ctx, cam, .14); drawCloud(ctx, 200 + t * 10, 250, 74, 2); drawCloud(ctx, 760 - t * 7, 330, 56, 5, .9);
  applyCam(ctx, cam, .3); drawHill(ctx, 660, 30, 1.1, '#7fd27a');
  applyCam(ctx, cam, 1);
  // grass lower part with ink horizon
  ctx.fillStyle = '#57c264'; ctx.fillRect(-400, 640, 2000, 1400); line(ctx, -400, 640, 1600, 640, 9, INK);
  // little houses / trees beside the road
  for (const [hx, hy, c] of [[130, 800, '#f28a6a'], [930, 840, '#f6d06a'], [120, 1290, '#9a6be8'], [950, 1280, '#f28a6a']]) {
    ctx.save(); ctx.translate(hx, hy); rrect(ctx, -56, -56, 112, 112, 16); fillStroke(ctx, c, 8); path(ctx, [[-66, -56], [66, -56], [0, -118]]); fillStroke(ctx, '#c9563f', 8); circle(ctx, 0, 0, 18); fillStroke(ctx, '#fff', 6); ctx.restore();
  }
  for (const [tx, ty] of [[250, 700], [820, 690], [265, 1370], [835, 1370]]) { circle(ctx, tx, ty, 42); fillStroke(ctx, '#3fa35b', 8); circle(ctx, tx, ty, 18); fillStroke(ctx, '#7fd27a', 5); }

  // road card
  const R = 44, rx = 300, ry = 560, rw = 480, rh = 980;
  ctx.save(); ctx.translate(10, 16); rrect(ctx, rx, ry, rw, rh, R); ctx.fillStyle = 'rgba(10,10,40,.28)'; ctx.fill(); ctx.restore();
  rrect(ctx, rx, ry, rw, rh, R); fillStroke(ctx, '#e9dcc4', 10);
  rrect(ctx, rx + 52, ry, rw - 104, rh, 8); ctx.fillStyle = '#7a8194'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  // moving lane dashes
  const off = (lt * 420) % 150;
  for (let i = -1; i < 10; i++) { const yy = ry + rh - i * 150 + off; if (yy > ry + 10 && yy < ry + rh - 60) rrect(ctx, 530, yy, 20, 86, 10), fillStroke(ctx, '#ffe14d', 5); }
  // lane arrows painted on road (pointing up)
  for (const ax of [425, 655]) { path(ctx, [[ax, ry + 570], [ax - 44, ry + 660], [ax - 17, ry + 660], [ax - 17, ry + 760], [ax + 17, ry + 760], [ax + 17, ry + 660], [ax + 44, ry + 660]]); ctx.save(); ctx.globalAlpha = .85; fillStroke(ctx, '#f4f1e8', 5); ctx.restore(); }
  // little Union Jack beside the road
  drawFlag(ctx, 140, 1230, .62, 'uk', t, 1, 1);

  // car driving up the LEFT lane (screen left)
  const carY = ry + rh - 60 - ((lt * 300 + 120) % 760);
  const jumped = Math.sin(clamp((lt - .42) / .4) * Math.PI);
  drawCarTop(ctx, 425, carY, .92 + jumped * .08, '#e0392f', -Math.PI / 2, { lights: true });
  // sparkles trail
  for (let i = 0; i < 3; i++) { const ty = carY + 130 + i * 46; sparkle(ctx, 425 + (i % 2 ? 26 : -18), ty, 20 - i * 4, clamp(lt * 2) * (.5 + .4 * Math.sin(t * 9 + i))); }

  // keep left board + check
  const p1 = kf(lt, [[.08, 0], [.3, 1, backOut]]);
  arrowBoard(ctx, 540, 720, 560, 120, -1, '#3fbf6b', 'keep left', 58, p1, -.03);
  const p2 = kf(lt, [[.46, 0], [.66, 1, backOut]]);
  drawCheck(ctx, 880, 600, 72, p2, '#3fbf6b');
  const p3 = kf(lt, [[.08, 0], [.28, 1, backOut]]);
  drawBadge(ctx, 240, 600, 'britain', 50, '#e0392f', p3, .06);
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .45 : 0);
  if (lt > .38 && lt < .62) screenFlash(ctx, Math.sin((lt - .38) / .24 * Math.PI) * .25);
} });

// ============ 4 — globe: a third of the world (4.75 – 5.95) ============
SHOTS.push({ start: 4.75, end: 5.95, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 950, drift: 8, zoom: .05 });
  applyCam(ctx, cam, .05); drawSky(ctx, '#2d98e6', '#e6f6ff', -300, 1200);
  applyCam(ctx, cam, .1); drawSun(ctx, 165, 300, 80, t, 1.0);
  applyCam(ctx, cam, .16); drawCloud(ctx, 830 + t * 10, 350, 84, 4); drawCloud(ctx, 160 + t * 6, 680, 60, 9, .9); drawCloud(ctx, 960, 760, 50, 6, .85);
  applyCam(ctx, cam, .4);
  drawCloud(ctx, 170, 1470, 120, 11, .96); drawCloud(ctx, 910, 1500, 104, 12, .94);
  applyCam(ctx, cam, 1);
  const by = 960 + Math.sin(t * 1.9) * 10;
  drawGlobe(ctx, 540, by, 300, .08 + lt * .35, t);

  // highlighted third: thick arc on the globe rim (top-left to right)
  const a0 = -2.5 + lt * .1, a1 = a0 + TAU / 3;
  ctx.save(); ctx.beginPath(); ctx.arc(540, by, 350, a0, a1); ctx.lineCap = 'round';
  ctx.lineWidth = 34; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.arc(540, by, 350, a0, a1); ctx.lineWidth = 16; ctx.strokeStyle = '#ffe14d'; ctx.stroke();
  // little arrow head
  const hx = 540 + Math.cos(a1) * 350, hy = by + Math.sin(a1) * 350;
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(a1 + Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(-32, 22); ctx.lineTo(32, 22); ctx.closePath(); fillStroke(ctx, '#ffe14d', 9); ctx.restore();
  ctx.restore();

  // twinkles
  for (const [x, y, r, ph] of [[140, 1040, 34, 0], [940, 980, 38, 1.7], [920, 1400, 26, 3.1], [130, 1380, 26, 4.4]]) sparkle(ctx, x, y, r * (.6 + .4 * Math.sin(t * 7 + ph)), .45 + .45 * Math.sin(t * 6 + ph));

  // big 1/3 badge
  const p1 = kf(lt, [[.08, 0], [.3, 1, backOut]]);
  ctx.save(); ctx.translate(540, 400); ctx.rotate(-.05); ctx.scale(p1, p1);
  drawBadge(ctx, 0, 0, '1/3', 130, '#e0392f', 1, 0);
  ctx.restore();
  const p2 = kf(lt, [[.6, 0], [.82, 1, backOut]]);
  drawCheck(ctx, 890, 610, 66, p2, '#3fbf6b');
  drawBadge(ctx, 200, 600, 'of the world', 44, '#2f63c9', p2, -.06);
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .45 : 0);
} });

// ============ 5 — time travel: centuries before cars (5.95 – 7.80) ============
SHOTS.push({ start: 5.95, end: 7.80, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 950, drift: 10, zoom: .045 });
  applyCam(ctx, cam, .05); drawSky(ctx, '#6a62d8', '#ffd9f0', -300, 1200);
  applyCam(ctx, cam, .12);
  // swirling time rings
  ctx.save(); ctx.translate(540, 800);
  for (let i = 0; i < 4; i++) { const rr = 300 + i * 62 + Math.sin(t * 3 + i) * 10; ctx.beginPath(); ctx.arc(0, 0, rr, t * (1.2 + i * .35) * (1), Math.PI * 1.25 + t * (1.2 + i * .35)); ctx.lineWidth = i % 2 ? 12 : 7; ctx.strokeStyle = i % 2 ? 'rgba(255,255,255,.55)' : 'rgba(34,28,34,.35)'; ctx.lineCap = 'round'; ctx.stroke(); }
  ctx.restore();
  // sparkles in sky
  for (const [x, y, r, ph] of [[140, 320, 30, 0], [930, 420, 34, 1.2], [170, 900, 24, 2.4], [930, 960, 28, 3.6], [210, 1260, 24, 4.5], [880, 1260, 26, 5.1]]) sparkle(ctx, x, y, r * (.55 + .45 * Math.sin(t * 6 + ph)), .5 + .35 * Math.sin(t * 7 + ph));

  const spin = lt;
  const year = Math.round(lerp(2026, 1800, ease(clamp(lt / 1.5))));
  // clock spinning backwards
  const pclk = kf(lt, [[0, 0], [.24, 1, backOut]]);
  drawClock(ctx, 540, 850, 228, 11 - spin * 9, (spin * -1440) % 60, pclk, Math.sin(lt * 3) * .03);
  // year badge
  drawBadge(ctx, 540, 430, String(year), 108, '#2f63c9', 1, Math.sin(t * 2) * .03);
  const eb = kf(lt, [[.45, 0], [.7, 1, backOut]]);
  drawBadge(ctx, 540, 1218, 'centuries earlier', 60, '#e0392f', eb, .03);

  // "before cars": car appears then gets crossed out, wagon pops in
  const pc = kf(lt, [[.86, 0], [1.06, 1, backOut]]);
  const xmark = kf(lt, [[1.12, 0], [1.3, 1, backOut]]);
  if (pc > .01) {
    ctx.save(); ctx.globalAlpha = clamp(pc * 2);
    drawSmallCar(ctx, 300, 1690, .5 * (.85 + pc * .15), t, { col: '#9aa0b4' });
    if (xmark > .01) { const s = 90 * xmark; line(ctx, 300 - s, 1690 - 190 - s, 300 + s, 1690 - 190 + s, 18, INK); line(ctx, 300 - s, 1690 - 190 - s, 300 + s, 1690 - 190 + s, 8, '#e0392f'); line(ctx, 300 + s, 1690 - 190 - s, 300 - s, 1690 - 190 + s, 18, INK); line(ctx, 300 + s, 1690 - 190 - s, 300 - s, 1690 - 190 + s, 8, '#e0392f'); }
    ctx.restore();
  }
  const pw = kf(lt, [[1.24, 0], [1.48, 1, backOut]]);
  if (pw > .01) {
    ctx.save(); ctx.globalAlpha = clamp(pw * 2);
    drawWagon(ctx, 700, 1710, .5 * (.8 + pw * .2), t, {});
    ctx.restore();
  }
  screenFlash(ctx, lt < .14 ? (1 - lt / .14) * .5 : 0);
} });

// ============ 6 — medieval riders kept left (7.80 – 9.70) ============
SHOTS.push({ start: 7.80, end: 9.70, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 940, drift: 9, zoom: .04 });
  applyCam(ctx, cam, .05); drawSky(ctx, '#3aa2ea', '#e2f6ff', -300, 1200);
  applyCam(ctx, cam, .09); drawSun(ctx, 850, 300, 82, t, 1.05);
  applyCam(ctx, cam, .16); drawCloud(ctx, 190 + t * 10, 340, 88, 2); drawCloud(ctx, 820 - t * 7, 520, 64, 5, .95); drawCloud(ctx, 500 + t * 5, 230, 52, 8, .85);
  applyCam(ctx, cam, .35); drawCastle(ctx, 850, 1000, .62);
  applyCam(ctx, cam, .6); drawHill(ctx, 1010, 30, 1.2, '#95de88');
  applyCam(ctx, cam, 1); drawHill(ctx, 1085, 26, 2.3, '#4fbc5e');
  // dirt path
  ctx.beginPath(); ctx.moveTo(-400, 1120); ctx.quadraticCurveTo(540, 1050, 1500, 1140); ctx.lineTo(1500, 1430); ctx.quadraticCurveTo(540, 1500, -400, 1410); ctx.closePath();
  fillStroke(ctx, '#d9b382', 10);
  ctx.save(); ctx.beginPath(); ctx.moveTo(-400, 1120); ctx.quadraticCurveTo(540, 1050, 1500, 1140); ctx.lineTo(1500, 1430); ctx.quadraticCurveTo(540, 1500, -400, 1410); ctx.closePath(); ctx.clip();
  ctx.fillStyle = 'rgba(120,80,40,.18)'; ctx.fillRect(-400, 1120, 1900, 60); ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fillRect(-400, 1290, 1900, 150);
  const R = rng(9); for (let i = 0; i < 24; i++) { ellipse(ctx, -100 + R() * 1300, 1150 + R() * 260, 10 + R() * 14, 5 + R() * 6); ctx.fillStyle = 'rgba(110,70,35,.3)'; ctx.fill(); }
  ctx.restore();
  drawFlower(ctx, 120, 1125, .95, '#ff7da8', t, 1); drawFlower(ctx, 975, 1118, .9, '#ffd23a', t, 2); drawFlower(ctx, 330, 1620, 1.0, '#ff6a5a', t, 3); drawFlower(ctx, 760, 1650, .9, '#9a6be8', t, 4);

  // two knights galloping left along the left lane
  const riders = [
    { x: 1010 - lt * 300, y: 1290, s: .72, rs: 190, ph: 0, cols: ['#e0392f', '#f6f1e8'], hatCol: '#dfe6ee', plume: '#e0392f', blanket: '#2f63c9', horseCol: '#b86a3a', horseDark: '#8a4b28', mane: '#4a2c1c', trim: '#ffd23a' },
    { x: 1180 - lt * 315, y: 1160, s: .64, rs: 170, ph: 1.7, cols: ['#2f63c9', '#f6f1e8'], hatCol: '#cfd6de', plume: '#ffd23a', blanket: '#e0392f', horseCol: '#e8dcc4', horseDark: '#bfb299', mane: '#7a6a55', trim: '#2f63c9' },
  ];
  for (const r of riders) {
    for (let i = 0; i < 3; i++) { const age = ((lt * 1.5 + i * .33 + r.ph * .2) % 1); puff(ctx, r.x + 230 + age * 140, r.y - 16 - age * 40, 24 + age * 42, t, '#e7d2ae', 3 + i + Math.round(r.ph * 2), (1 - age) * .85); }
    drawRider(ctx, { x: r.x, y: r.y, s: r.s, t, flip: -1, ph: lt * 12 + r.ph, rs: r.rs, cols: r.cols, hat: 'helmet', hatCol: r.hatCol, plume: r.plume, blanket: r.blanket, trim: r.trim, horseCol: r.horseCol, horseDark: r.horseDark, mane: r.mane, sword: 1.0, shield: '#2f63c9', shieldEmblem: '#ffd23a', face: { eyes: 'normal', mouth: 'grin', look: [-.6, 0], browAng: .25 }, lean: .16, arms: { L: { ik: [.02, -.08], bend: 1 }, R: { ik: [.62, -.5], bend: -1 } } });
  }

  const pb = kf(lt, [[.04, 0], [.26, 1, backOut]]);
  drawBadge(ctx, 540, 350, 'one theory', 62, '#7a4bc4', pb, -.03);
  const pa = kf(lt, [[1.0, 0], [1.22, 1, backOut]]);
  arrowBoard(ctx, 540, 500, 520, 112, -1, '#3fbf6b', 'keep left', 58, pa, .02);
  const pk = kf(lt, [[1.34, 0], [1.54, 1, backOut]]);
  drawCheck(ctx, 885, 625, 62, pk, '#3fbf6b');
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .45 : 0);
} });

// ============ 7 — sword arm meets oncoming strangers (9.70 – 11.80) ============
SHOTS.push({ start: 9.70, end: 11.80, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const clashT = 1.52;
  const hit = lt >= clashT ? lt - clashT : 0;
  const sk = hit > 0 ? shake(hit, 24 * Math.exp(-hit * 10), 2.2, 4) : [0, 0];
  const cam = { x: 540 + hh[0] + sk[0], y: 950 + hh[1] + sk[1] - lt * 7, z: 1 + lt * .045 + kf(lt, [[clashT, 0], [clashT + .16, .055, backOut], [2.1, .02]]), r: Math.sin(t * .5) * .006 };
  applyCam(ctx, cam, .05); drawSky(ctx, '#2f9ae6', '#e2f6ff', -300, 1200);
  applyCam(ctx, cam, .09); drawSun(ctx, 170, 290, 80, t, 1.05);
  applyCam(ctx, cam, .16); drawCloud(ctx, 430 + t * 9, 320, 82, 2); drawCloud(ctx, 800 - t * 6, 450, 60, 5, .95);
  applyCam(ctx, cam, .35); drawCastle(ctx, 200, 1000, .56); drawCastle(ctx, 900, 980, .48);
  applyCam(ctx, cam, .6); drawHill(ctx, 1060, 28, 1.4, '#95de88');
  applyCam(ctx, cam, 1); drawHill(ctx, 1130, 26, 2.5, '#4fbc5e');
  // road band
  ctx.fillStyle = '#d9b382'; ctx.fillRect(-400, 1110, 2000, 1000); line(ctx, -400, 1110, 1600, 1110, 10, INK);
  ctx.fillStyle = 'rgba(120,80,40,.16)'; ctx.fillRect(-400, 1110, 2000, 64);
  ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(-400, 1480, 2000, 440);
  const R = rng(19); for (let i = 0; i < 18; i++) { ellipse(ctx, -80 + R() * 1240, 1260 + R() * 500, 10 + R() * 16, 5 + R() * 7); ctx.fillStyle = 'rgba(110,70,35,.28)'; ctx.fill(); }

  // approach, clash at centre, then ride past
  const app = easeIn(clamp(lt / clashT));
  const past = clamp((lt - clashT) / .55);
  const xA = lerp(180, 470, app) + past * 240;
  const xB = lerp(900, 618, app) - past * 240;
  const yA = 1290, yB = 1160;

  for (const [rx, ry, ph] of [[xA, yA, 0], [xB, yB, 1.3]]) for (let i = 0; i < 3; i++) { const age = ((lt * 1.6 + i * .33 + ph) % 1); puff(ctx, rx + (rx < 540 ? -180 : 180) - (rx < 540 ? 1 : -1) * age * 130, ry - 16 - age * 36, 24 + age * 42, t, '#e7d2ae', 3 + i + Math.round(ph), (1 - age) * .85); }

  // rider B (facing left, oncoming, farther lane)
  drawRider(ctx, { x: xB, y: yB, s: .68, t, flip: -1, ph: lt * 13 + 1.6, rs: 180, cols: ['#2f63c9', '#f6f1e8'], hat: 'helmet', hatCol: '#cfd6de', plume: '#ffd23a', blanket: '#e0392f', trim: '#ffd23a', horseCol: '#e8dcc4', horseDark: '#bfb299', mane: '#7a6a55', sword: 1.05, shield: '#e0392f', shieldEmblem: '#fff', face: { eyes: 'wide', mouth: 'grin', look: [-.6, 0], browAng: .3 }, lean: .14, arms: { L: { ik: [.04, -.08], bend: 1 }, R: { ik: [.66, -.56], bend: -1 } } });
  // rider A (foreground, facing right)
  drawRider(ctx, { x: xA, y: yA, s: .78, t, flip: 1, ph: lt * 13, rs: 206, cols: ['#e0392f', '#f6f1e8'], hat: 'helmet', hatCol: '#dfe6ee', plume: '#e0392f', blanket: '#2f63c9', trim: '#ffd23a', horseCol: '#b86a3a', horseDark: '#8a4b28', mane: '#4a2c1c', sword: 1.05, shield: '#2f63c9', shieldEmblem: '#ffd23a', face: { eyes: 'normal', mouth: 'grin', look: [.6, 0], browAng: .3 }, lean: .16, arms: { L: { ik: [.04, -.08], bend: 1 }, R: { ik: [.66, -.56], bend: -1 } } });

  // highlight the forward sword arm before the clash
  const hl = kf(lt, [[.15, 0], [.34, 1], [1.18, 1], [1.34, 0]]);
  if (hl > .01) {
    ctx.save(); ctx.globalAlpha = hl * (.75 + .25 * Math.sin(t * 12));
    circle(ctx, xA + 140, yA - 205, 62); ctx.lineWidth = 12; ctx.strokeStyle = '#ffe14d'; ctx.setLineDash([20, 16]); ctx.lineDashOffset = -t * 80; ctx.stroke(); ctx.restore();
    drawBadge(ctx, 290, 760, 'sword arm', 54, '#e0392f', kf(lt, [[.2, 0], [.42, 1, backOut]]), -.06);
    line(ctx, 372, 812, xA + 108, yA - 258, 11, INK); line(ctx, 372, 812, xA + 108, yA - 258, 5, '#ffe14d');
  }
  // CLANG!
  if (hit > 0 && hit < .9) {
    const bp = backOut(clamp(hit / .14));
    const cx = 552, cy = 1040;
    burst(ctx, cx, cy, 195 * bp, 13, '#ffe14d', 7, .58);
    burst(ctx, cx, cy, 106 * bp, 9, '#fff', 3, .5);
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .3, r0 = 120 + 40 * Math.sin(i * 3.1), r1 = (235 + 60 * Math.sin(i * 1.7)) * bp; line(ctx, cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, 12, INK); line(ctx, cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, 5, '#ffe14d'); }
    const c1 = kf(hit, [[0, 0], [.12, 1, backOut]]);
    drawBadge(ctx, 540, 560, 'clang!', 108, '#e0392f', c1, -.07 + Math.sin(hit * 20) * .03);
  }
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .45 : hit < .14 ? Math.sin(hit / .14 * Math.PI) * .7 : 0);
} });

// ============ 8 — historians shrug: aren't sure (11.80 – 13.80) ============
SHOTS.push({ start: 11.80, end: 13.80, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2.5);
  const cam = { x: 540 + hh[0], y: 930 + hh[1] - lt * 8, z: 1 + lt * .04, r: Math.sin(t * .5) * .006 };
  applyCam(ctx, cam, .04);
  // study wall
  const g = ctx.createLinearGradient(0, -300, 0, 1500); g.addColorStop(0, '#f7d98a'); g.addColorStop(.55, '#f2c66d'); g.addColorStop(1, '#d9a45a'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 2000, 2300);
  // wainscot
  ctx.fillStyle = '#9a5f36'; ctx.fillRect(-400, 1300, 2000, 900); line(ctx, -400, 1300, 1600, 1300, 12, INK);
  for (let i = 0; i < 7; i++) { rrect(ctx, -200 + i * 230, 1345, 160, 400, 16); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(50,25,10,.35)'; ctx.stroke(); }
  // sunlit pattern
  ctx.save(); ctx.globalAlpha = .12; for (let i = 0; i < 5; i++) { path(ctx, [[-100 + i * 260, -200], [60 + i * 260, -200], [360 + i * 260, 1300], [200 + i * 260, 1300]]); ctx.fillStyle = '#fff'; ctx.fill(); } ctx.restore();

  // bookshelves left and right
  function shelf(x, w, seed) {
    const R = rng(seed);
    rrect(ctx, x - w / 2, 400, w, 880, 18); fillStroke(ctx, '#7a4a2c', 10);
    ctx.fillStyle = 'rgba(30,10,0,.35)'; rrect(ctx, x - w / 2 + 22, 422, w - 44, 836, 10); ctx.fill();
    const cols = ['#e0392f', '#2f63c9', '#3fbf6b', '#ffd23a', '#9a6be8', '#ff8fc7', '#f6a03a', '#4fc4d6'];
    for (let r = 0; r < 4; r++) {
      const sy = 590 + r * 204;
      rrect(ctx, x - w / 2 + 10, sy, w - 20, 22, 6); fillStroke(ctx, '#a0643a', 7);
      let bx = x - w / 2 + 34;
      while (bx < x + w / 2 - 58) { const bw = 28 + R() * 26, bh = 110 + R() * 66; rrect(ctx, bx, sy - bh, bw, bh, 6); fillStroke(ctx, cols[Math.floor(R() * cols.length)], 6); if (R() > .5) { line(ctx, bx + 8, sy - bh + 30, bx + bw - 8, sy - bh + 30, 4, 'rgba(255,255,255,.6)'); } bx += bw + 7 + R() * 8; }
    }
  }
  shelf(120, 210, 4); shelf(965, 200, 9);

  // big "?" thought bubble
  const pq = kf(lt, [[.58, 0], [.82, 1, backOut]]);
  if (pq > .01) {
    ctx.save(); ctx.translate(290, 560); ctx.rotate(-.08 + Math.sin(t * 2.4) * .04); ctx.scale(pq, pq);
    ellipse(ctx, 0, 0, 126, 104); fillStroke(ctx, '#fff', 9);
    circle(ctx, 110, 112, 26); fillStroke(ctx, '#fff', 8); circle(ctx, 150, 158, 15); fillStroke(ctx, '#fff', 7);
    text(ctx, '?', 0, 6, 170, '#e0392f', INK, 14, 'Poppins', 700);
    ctx.restore();
  }
  drawBadge(ctx, 770, 560, "not sure", 72, '#e0392f', kf(lt, [[.8, 0], [1.04, 1, backOut]]), .06);

  // floating books
  for (const [bx, by, br, bc, p] of [[210, 1010, -.16, '#2f63c9', .4], [880, 940, .14, '#3fbf6b', .5], [860, 1130, -.08, '#9a6be8', .62]]) {
    const pb = kf(lt, [[p, 0], [p + .26, 1, backOut]]);
    if (pb <= .01) continue;
    ctx.save(); ctx.translate(bx + Math.sin(t * 1.8 + bx) * 12, by + Math.sin(t * 2.2 + bx) * 14); ctx.rotate(br + Math.sin(t * 1.6 + by) * .06); ctx.scale(pb, pb);
    rrect(ctx, -62, -44, 124, 88, 12); fillStroke(ctx, bc, 8); rrect(ctx, -52, -32, 104, 64, 8); fillStroke(ctx, '#fbf8f2', 5); line(ctx, 0, -32, 0, 32, 5, INK);
    for (let i = 0; i < 3; i++) { line(ctx, -42, -18 + i * 14, -8, -18 + i * 14, 4, 'rgba(34,28,34,.5)'); line(ctx, 8, -18 + i * 14, 42, -18 + i * 14, 4, 'rgba(34,28,34,.5)'); }
    ctx.restore();
  }

  // historian
  const pop = kf(lt, [[0, 0], [.22, 1, backOut]]);
  const shrug = kf(lt, [[.0, 0], [.5, 1, easeOut], [1.2, 1], [1.5, .7], [2.0, .85]]);
  const sway = Math.sin(t * 2.2) * .04;
  const unsure = lt > .76 && lt < 1.28;
  const doubting = lt >= 1.28;
  const lk = Math.sin(t * 3.4) * .75;
  // thought dots
  if (pq > .3) { circle(ctx, 470, 990, 12); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); }

  drawStick(ctx, {
    x: 540, y: 1368, s: 590 * (.9 + .1 * pop), cols: ['#7a5a3a', '#f2e6cf'], hat: 'bowler', hatCol: '#6a4a34', vest: '#c9a25a',
    legs: { L: [.1, -.04], R: [.1, -.04] },
    arms: {
      L: { ik: [-.42 - .05 * shrug, -.26 - .1 * shrug], bend: 1 },
      R: { ik: [.44 + .06 * shrug, -.24 - .14 * shrug], bend: -1 },
    },
    face: { eyes: unsure ? 'squint' : 'normal', mouth: doubting ? 'smirk' : unsure ? 'flat' : 'smile', look: [lk, -.1], glasses: true, stache: true, browUp: .5 * shrug, browOne: -1, browAng: unsure ? .15 : 0 },
    headTilt: (unsure ? -.07 : doubting ? .05 : 0) + sway, lean: -.02 + sway * .5, bob: -shrug * .02,
    prop: (c, k, h, a, side) => {
      if (k === 'L') {
        // open book in left hand
        c.save(); c.translate(h[0], h[1]); c.rotate(-.22 + .04 * Math.sin(t * 2));
        c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-.2, -.16, -.42, -.13); c.lineTo(-.42, .16); c.quadraticCurveTo(-.2, .13, 0, .26); c.quadraticCurveTo(.2, .13, .42, .16); c.lineTo(.42, -.13); c.quadraticCurveTo(.2, -.16, 0, 0); c.closePath(); fillStroke(c, '#fbf8f2', .022);
        line(c, 0, 0, 0, .26, .018, INK); line(c, -.32, -.06, -.08, 0, .012, 'rgba(34,28,34,.45)'); line(c, .08, 0, .32, -.06, .012, 'rgba(34,28,34,.45)'); line(c, -.32, .04, -.08, .1, .012, 'rgba(34,28,34,.45)');
        c.restore();
      }
    },
  });
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .45 : 0);
  screenFlash(ctx, lt > .72 && lt < .9 ? Math.sin((lt - .72) / .18 * Math.PI) * .25 : 0);
} });

// ============ 9 — the British Empire spreads left-hand driving (13.80 – 15.55) ============
SHOTS.push({ start: 13.80, end: 15.55, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 940, drift: 8, zoom: .04 });
  applyCam(ctx, cam, .05); drawSky(ctx, '#3aa2ea', '#e4f6ff', -300, 1200);
  applyCam(ctx, cam, .09); drawSun(ctx, 860, 290, 82, t, 1.05);
  applyCam(ctx, cam, .16); drawCloud(ctx, 190 + t * 10, 310, 88, 2); drawCloud(ctx, 890 - t * 7, 500, 64, 5, .95); drawCloud(ctx, 110, 1560, 96, 8, .9);
  applyCam(ctx, cam, .4); drawCloud(ctx, 960, 1580, 90, 11, .9);
  applyCam(ctx, cam, 1);
  const cx = 540, cy = 878, mw = 940, mh = 600;
  const mp = kf(lt, [[0, 0], [.24, 1, backOut]]);
  ctx.save(); ctx.translate(cx, cy + 12); ctx.scale(mp, mp); ctx.translate(-cx, -cy);
  const hl = {
    india: kf(lt, [[.9, .08], [1.12, 1]]),
    australia: kf(lt, [[1.06, .08], [1.3, 1]]),
    eafrica: kf(lt, [[1.2, .08], [1.46, 1]]),
  };
  drawWorldMap(ctx, cx, cy, mw, mh, t, hl);
  const G = worldMapGeom(cx, cy, mw, mh);
  // routes from Britain
  const pIn = kf(lt, [[.56, 0], [.94, 1]]);
  const pAu = kf(lt, [[.72, 0], [1.14, 1]]);
  const pEa = kf(lt, [[1.0, 0], [1.42, 1]]);
  drawDottedRoute(ctx, G.britain[0], G.britain[1], 610, 600, G.india[0], G.india[1], pIn, '#e0392f', 10);
  drawDottedRoute(ctx, G.britain[0], G.britain[1], 860, 700, G.australia[0], G.australia[1], pAu, '#e0392f', 10);
  drawDottedRoute(ctx, G.britain[0], G.britain[1], 560, 820, G.eafrica[0], G.eafrica[1], pEa, '#e0392f', 10);
  // pins
  drawPin(ctx, G.britain[0], G.britain[1] - 10, .9, '#3a3844', kf(lt, [[.06, 0], [.26, 1, backOut]]));
  drawPin(ctx, G.india[0], G.india[1] - 8, .72, '#e0392f', kf(lt, [[.9, 0], [1.06, 1, backOut]]));
  drawPin(ctx, G.australia[0], G.australia[1] - 8, .72, '#e0392f', kf(lt, [[1.08, 0], [1.24, 1, backOut]]));
  drawPin(ctx, G.eafrica[0], G.eafrica[1] - 8, .72, '#e0392f', kf(lt, [[1.24, 0], [1.4, 1, backOut]]));
  // small labels on pins
  drawBadge(ctx, G.india[0] + 70, G.india[1] + 40, 'india', 34, '#e0392f', kf(lt, [[.94, 0], [1.08, 1, backOut]]), 0);
  drawBadge(ctx, G.australia[0] - 40, G.australia[1] + 54, 'australia', 34, '#e0392f', kf(lt, [[1.12, 0], [1.26, 1, backOut]]), 0);
  drawBadge(ctx, G.eafrica[0] - 24, G.eafrica[1] - 78, 'east africa', 32, '#e0392f', kf(lt, [[1.28, 0], [1.42, 1, backOut]]), 0);
  ctx.restore();
  // flag top-left
  drawFlag(ctx, 120, 1300, .58, 'uk', t, kf(lt, [[.04, 0], [.24, 1, backOut]]), 1);
  drawBadge(ctx, 540, 350, 'the british empire', 62, '#7a4bc4', kf(lt, [[.05, 0], [.28, 1, backOut]]), -.025);
  arrowBoard(ctx, 540, 1238, 560, 82, -1, '#3fbf6b', 'left-hand driving', 42, kf(lt, [[.3, 0], [.52, 1, backOut]]), .01);
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .5 : 0);
} });

// ============ 10 — landmark postcards: India, Australia, East Africa (15.55 – 17.70) ============
SHOTS.push({ start: 15.55, end: 17.70, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 940, drift: 8, zoom: .04 });
  applyCam(ctx, cam, .05); drawSky(ctx, '#39a0e8', '#dff4ff', -300, 1300);
  applyCam(ctx, cam, .1); drawSun(ctx, 880, 250, 72, t, 1.0);
  applyCam(ctx, cam, .16); drawCloud(ctx, 190 + t * 9, 240, 78, 2); drawCloud(ctx, 720 - t * 6, 320, 56, 5, .9);
  applyCam(ctx, cam, .5); drawHill(ctx, 1800, 40, 1.2, '#7fd27a');
  applyCam(ctx, cam, 1);

  function card(cy, col, label, sub, p, rot0, icon) {
    if (p <= .01) return;
    const w = 900, h = 286, x = 540;
    ctx.save();
    ctx.translate(x + (1 - clamp(p * 1.25)) * (rot0 > 0 ? 700 : -700), cy);
    ctx.rotate(rot0 * (2 - clamp(p)) + rot0 * .25 * Math.sin(t * 2));
    ctx.scale(.7 + .3 * p, .7 + .3 * p);
    ctx.save(); ctx.translate(10, 16); rrect(ctx, -w / 2, -h / 2, w, h, 44); ctx.fillStyle = 'rgba(10,10,40,.28)'; ctx.fill(); ctx.restore();
    rrect(ctx, -w / 2, -h / 2, w, h, 44); ctx.fillStyle = '#fbf8f2'; ctx.fill();
    ctx.save(); rrect(ctx, -w / 2, -h / 2, w, h, 44); ctx.clip();
    ctx.fillStyle = col; ctx.fillRect(-w / 2, -h / 2, w, 26);
    ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fillRect(-w / 2, h / 2 - 22, w, 30);
    // stamp
    rrect(ctx, w / 2 - 112, -h / 2 + 42, 78, 92, 10); ctx.setLineDash([10, 8]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(34,28,34,.35)'; ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    rrect(ctx, -w / 2, -h / 2, w, h, 44); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
    // icon inside a vignette circle
    ctx.save(); ctx.beginPath(); ctx.arc(250, 6, 122, 0, TAU); ctx.clip();
    ctx.fillStyle = '#8fdcf7'; ctx.fillRect(120, -120, 270, 250); ctx.fillStyle = '#7fd27a'; ctx.fillRect(120, 56, 270, 80);
    ctx.restore(); ctx.beginPath(); ctx.arc(250, 6, 122, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.arc(250, 6, 118, 0, TAU); ctx.clip(); icon(); ctx.restore();
    // label
    text(ctx, label, -w / 2 + 64, -34, 62, INK, null, 0, 'Poppins', 700, 'left');
    drawBadge(ctx, -w / 2 + 150, 44, sub, 40, '#3fbf6b', 1, 0);
    ctx.restore();
  }
  // card 1: India — Taj Mahal
  card(410, '#ffb02e', 'india', 'keep left', kf(lt, [[.02, 0], [.26, 1, backOut]]), -.02, () => {
    drawTaj(ctx, 250, 132, .66);
  });
  // card 2: Australia — Sydney Opera House
  card(740, '#3f8fe0', 'australia', 'keep left', kf(lt, [[.48, 0], [.72, 1, backOut]]), .018, () => {
    drawOpera(ctx, 250, 128, .52, t);
  });
  // card 3: East Africa — savanna acacia
  card(1070, '#e0392f', 'east africa', 'keep left', kf(lt, [[1.24, 0], [1.48, 1, backOut]]), -.016, () => {
    drawAcacia(ctx, 245, 132, .58, t);
  });
  // little checks
  const c1 = kf(lt, [[.3, 0], [.46, 1, backOut]]);
  if (c1 > .01) drawCheck(ctx, 930, 325, 46, c1, '#3fbf6b');
  const c2 = kf(lt, [[.76, 0], [.92, 1, backOut]]);
  if (c2 > .01) drawCheck(ctx, 930, 655, 46, c2, '#3fbf6b');
  const c3 = kf(lt, [[1.52, 0], [1.68, 1, backOut]]);
  if (c3 > .01) drawCheck(ctx, 930, 985, 46, c3, '#3fbf6b');
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .45 : 0);
} });

// ============ 11 — Japan: never British, but drives left (17.70 – 20.10) ============
SHOTS.push({ start: 17.70, end: 20.10, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 950, drift: 8, zoom: .04 });
  applyCam(ctx, cam, .05); { const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#4aa0e8'); g.addColorStop(.55, '#a6dcf5'); g.addColorStop(1, '#ffe2c4'); ctx.fillStyle = g; ctx.fillRect(-500, -500, 2200, 2600); }
  applyCam(ctx, cam, .09);
  // red sun disc
  circle(ctx, 850, 330, 112); fillStroke(ctx, '#ff5a4e', 10);
  circle(ctx, 850, 330, 88); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fill();
  applyCam(ctx, cam, .16); drawCloud(ctx, 200 + t * 9, 450, 86, 2, .95); drawCloud(ctx, 590 - t * 5, 660, 60, 5, .9);
  applyCam(ctx, cam, .4); drawHill(ctx, 1150, 34, 1.2, '#8fdc9a');
  applyCam(ctx, cam, .7); drawFuji(ctx, 760, 1230, .78, t);
  applyCam(ctx, cam, 1); drawHill(ctx, 1290, 26, 2.6, '#4fbc5e');
  drawTorii(ctx, 250, 1260, .6);
  // cherry petals
  { const R = rng(31); for (let i = 0; i < 22; i++) { const x0 = R() * 1200 - 60, sp = 50 + R() * 70, ph = R() * 6; const y = ((R() * 1900 + t * sp) % 1900) - 40, x = x0 + Math.sin(t * 1.3 + ph) * 46; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 1.6 + ph); ellipse(ctx, 0, 0, 13, 7); ctx.fillStyle = i % 3 ? 'rgba(255,160,196,.9)' : 'rgba(255,214,228,.9)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(200,90,130,.5)'; ctx.stroke(); ctx.restore(); } }

  drawBadge(ctx, 250, 330, 'japan', 68, '#e0392f', kf(lt, [[.03, 0], [.24, 1, backOut]]), -.04);

  // UK flag crossed out: "never British"
  const pf = kf(lt, [[.42, 0], [.64, 1, backOut]]);
  if (pf > .01) {
    const fx = 330, fy = 1240, fs = .95 * pf;
    drawFlag(ctx, fx, fy, fs, 'uk', t, 1, 1);
    const px = kf(lt, [[.62, 0], [.84, 1, backOut]]);
    if (px > .01) {
      const x0 = fx - 12, y0 = fy - 252 * .95 - 12, x1 = fx + 156 * .95, y1 = fy - 254 * .95 + 100 * .95;
      const mx0 = lerp(x0, x1, clamp(px * 2)), my0 = lerp(y0, y1, clamp(px * 2)), mx1 = lerp(x1, x0, clamp(px * 2)), my1 = lerp(y0, y1, clamp(px * 2));
      line(ctx, x0, y0, mx0, my0, 26, INK); line(ctx, x0, y0, mx0, my0, 14, '#e0392f');
      line(ctx, x1, y0, mx1, my1, 26, INK); line(ctx, x1, y0, mx1, my1, 14, '#e0392f');
    }
  }
  drawBadge(ctx, 610, 830, 'never british', 74, '#2b2733', kf(lt, [[.66, 0], [.9, 1, backOut]]), -.05, '#fff');

  // left-driving sign
  arrowBoard(ctx, 540, 570, 540, 112, -1, '#3fbf6b', 'keep left', 58, kf(lt, [[1.34, 0], [1.58, 1, backOut]]), .02);
  drawCheck(ctx, 890, 700, 64, kf(lt, [[1.6, 0], [1.82, 1, backOut]]), '#3fbf6b');

  // Japanese figure waving
  const pp = kf(lt, [[.06, 0], [.3, 1, backOut]]);
  if (pp > .01) {
    const wv = Math.sin(t * 11) * .35;
    drawStick(ctx, { x: 885, y: 1340, s: 330 * pp, cols: ['#e0392f', '#f6f1e8'], hat: 'knit', hatCol: '#2f63c9', dotCol: '#ffd23a', legs: { L: [.12, -.05], R: [.12, -.05] }, arms: { L: [.4, -.4], R: [2.45 + wv, .3] }, face: { eyes: 'happy', mouth: 'grin', browOne: -1, blush: true }, headTilt: Math.sin(t * 2.2) * .05, bob: -Math.abs(Math.sin((lt - .3) * 5)) * .03 });
  }
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .45 : 0);
} });

// ============ 12 — 1872: the British-built railway (20.10 – 23.05) ============
SHOTS.push({ start: 20.10, end: 23.05, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 940, drift: 9, zoom: .04 });
  applyCam(ctx, cam, .05); drawSky(ctx, '#3ba4ec', '#e2f6ff', -300, 1200);
  applyCam(ctx, cam, .09); drawSun(ctx, 170, 310, 82, t, 1.05);
  applyCam(ctx, cam, .16); drawCloud(ctx, 420 + t * 12, 340, 86, 2); drawCloud(ctx, 880 - t * 8, 480, 64, 5, .95); drawCloud(ctx, 640 + t * 6, 240, 50, 8, .85);
  applyCam(ctx, cam, .35); drawHill(ctx, 1080, 36, 1.4, '#8fdc9a');
  applyCam(ctx, cam, .6); drawHill(ctx, 1170, 30, 2.4, '#5fc46d');
  applyCam(ctx, cam, 1);
  // grass + gravel + track
  ctx.fillStyle = '#57c264'; ctx.fillRect(-400, 1180, 2000, 1200);
  ctx.fillStyle = '#b9b0a2'; ctx.fillRect(-400, 1500, 2000, 150); line(ctx, -400, 1500, 1600, 1500, 8, INK);
  const sc = (t * 260) % 90;
  for (let i = -2; i < 16; i++) { rrect(ctx, i * 90 - sc, 1512, 46, 112, 10); fillStroke(ctx, '#8a5a34', 6); }
  line(ctx, -400, 1585, 1600, 1585, 14, INK); line(ctx, -400, 1585, 1600, 1585, 6, '#cfd6de');
  line(ctx, -400, 1620, 1600, 1620, 14, INK); line(ctx, -400, 1620, 1600, 1620, 6, '#cfd6de');

  // flags & big year
  drawFlag(ctx, 130, 1230, .66, 'uk', t, kf(lt, [[.02, 0], [.22, 1, backOut]]), 1);
  drawFlag(ctx, 930, 1230, .66, 'jp', t, kf(lt, [[.06, 0], [.26, 1, backOut]]), -1);
  drawBadge(ctx, 540, 350, '1872', 150, '#ffd23a', kf(lt, [[.48, 0], [.7, 1, backOut]]), -.03, '#e0392f');
  drawBadge(ctx, 540, 540, 'british-built railway', 54, '#2f63c9', kf(lt, [[1.5, 0], [1.74, 1, backOut]]), .02);

  // British engineer (top hat) and Japanese official
  const pe = kf(lt, [[.05, 0], [.28, 1, backOut]]);
  if (pe > .01) {
    const wv = Math.sin(t * 10) * .3;
    drawStick(ctx, { x: 210, y: 1150, s: 330 * pe, cols: ['#e0392f', '#f6f1e8'], hat: 'tophat', hatCol: '#2b2230', legs: { L: [.13, -.05], R: [.13, -.05] }, arms: { L: [.4, -.4], R: [1.35 + wv * .5, -.25] }, face: { eyes: 'happy', mouth: 'grin', stache: true, browOne: -1 }, headTilt: Math.sin(t * 2) * .04, bob: -Math.abs(Math.sin((lt - .28) * 5.2)) * .03 });
  }
  const pj = kf(lt, [[.1, 0], [.34, 1, backOut]]);
  if (pj > .01) {
    const wv = Math.sin(t * 10 + 1.2) * .3;
    drawStick(ctx, { x: 870, y: 1150, s: 330 * pj, cols: ['#2f63c9', '#f6f1e8'], hat: 'knit', hatCol: '#e0392f', dotCol: '#fff', legs: { L: [.13, -.05], R: [.13, -.05] }, arms: { L: [2.45 + wv, .3], R: [.4, -.4] }, face: { eyes: 'happy', mouth: 'grin', browOne: -1 }, headTilt: Math.sin(t * 2 + 1) * .04, bob: -Math.abs(Math.sin((lt - .34) * 5.6)) * .03 });
  }

  // steam train moving along the track
  const tx = lerp(300, 470, ease(clamp(lt / 2.9)));
  drawTrain(ctx, tx, 1612, .74, t, { smoke: clamp(lt * 3) });
  // speed lines
  for (let i = 0; i < 5; i++) { const yy = 1250 + i * 62 + Math.sin(i * 2.1) * 16; line(ctx, tx - 360 - (i % 3) * 40, yy, tx - 170 - (i % 2) * 60, yy, 10, 'rgba(255,255,255,.75)'); }
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .45 : 0);
  screenFlash(ctx, lt > .46 && lt < .64 ? Math.sin((lt - .46) / .18 * Math.PI) * .35 : 0);
} });

// ============ 13 — France went right (23.05 – 24.10) ============
SHOTS.push({ start: 23.05, end: 24.10, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 940, drift: 10, zoom: .05 });
  applyCam(ctx, cam, .05); drawSky(ctx, '#4a9fe8', '#ffe1e6', -300, 1250);
  applyCam(ctx, cam, .09); drawSun(ctx, 190, 300, 80, t, 1.0);
  applyCam(ctx, cam, .16); drawCloud(ctx, 420 + t * 14, 330, 82, 2); drawCloud(ctx, 680 - t * 8, 520, 60, 5, .95);
  applyCam(ctx, cam, .5); drawEiffel(ctx, 830, 1420, .95);
  applyCam(ctx, cam, .7); drawHill(ctx, 1380, 30, 1.5, '#8fdc9a');
  applyCam(ctx, cam, 1); drawHill(ctx, 1470, 24, 2.5, '#4fbc5e');
  // pavement
  ctx.fillStyle = '#e6d8c0'; ctx.fillRect(-400, 1390, 2000, 80); line(ctx, -400, 1390, 1600, 1390, 8, INK);
  ctx.fillStyle = '#7a8194'; ctx.fillRect(-400, 1470, 2000, 800); line(ctx, -400, 1470, 1600, 1470, 8, INK);
  for (let i = 0; i < 5; i++) rrect(ctx, -160 + i * 300, 1690, 150, 26, 10), fillStroke(ctx, '#ffe14d', 6);

  drawFlag(ctx, 140, 1430, .66, 'fr', t, kf(lt, [[.0, 0], [.16, 1, backOut]]), 1);
  drawBadge(ctx, 830, 340, 'france', 68, '#2f63c9', kf(lt, [[.0, 0], [.16, 1, backOut]]), .04);
  arrowBoard(ctx, 540, 510, 540, 124, 1, '#2f63c9', 'right', 62, kf(lt, [[.22, 0], [.44, 1, backOut]]), -.02);

  // French figure: beret, baguette, smug
  const pp = kf(lt, [[.02, 0], [.24, 1, backOut]]);
  if (pp > .01) {
    drawStick(ctx, {
      x: 235, y: 1392, s: 400 * pp, cols: ['#2f63c9', '#f6f1e8'], hat: 'beret', hatCol: '#d8312b',
      legs: { L: [.14 + Math.sin(t * 7) * .05, -.06], R: [.14 - Math.sin(t * 7) * .05, -.06] },
      arms: { L: [.95, -1.9], R: { ik: [.5, -.42], bend: -1 } },
      face: { eyes: 'smug', mouth: 'smirk', stache: true, look: [.6, 0], browOne: -1 }, headTilt: -.05, lean: .02 + Math.sin(t * 7) * .02,
      prop: (c, k, h, a, side) => {
        if (k !== 'R') return;
        c.save(); c.translate(h[0], h[1]); c.rotate(-.5 + Math.sin(t * 7) * .06);
        rrect(c, -.075, -.42, .15, .78, .075); fillStroke(c, '#e8b25a', .02);
        for (let i = 0; i < 4; i++) line(c, -.045, -.3 + i * .15, .045, -.34 + i * .15, .016, '#a8642f');
        c.restore();
      },
    });
  }
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .45 : 0);
} });

// ============ 14 — America's first turnpike, 1792 (24.10 – 27.05) ============
SHOTS.push({ start: 24.10, end: 27.05, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 950, drift: 9, zoom: .03, py: 175 });
  applyCam(ctx, cam, .05); drawSky(ctx, '#43a4ea', '#f3e8c8', -300, 1200);
  applyCam(ctx, cam, .09); drawSun(ctx, 850, 470, 84, t, 1.05);
  applyCam(ctx, cam, .16); drawCloud(ctx, 240 + t * 11, 480, 86, 2); drawCloud(ctx, 660 - t * 7, 600, 62, 5, .95);
  applyCam(ctx, cam, .35); drawHill(ctx, 1150, 38, 1.1, '#e8c97a');
  applyCam(ctx, cam, .6); drawPine(ctx, 130, 1330, .78, false); drawPine(ctx, 280, 1300, .58, false); drawPine(ctx, 980, 1320, .7, false);
  applyCam(ctx, cam, 1);
  // prairie + dirt road
  ctx.fillStyle = '#e2c377'; ctx.fillRect(-400, 1210, 2000, 1100); line(ctx, -400, 1210, 1600, 1210, 9, INK);
  ctx.fillStyle = '#c99e5c'; ctx.fillRect(-400, 1440, 2000, 300); line(ctx, -400, 1440, 1600, 1440, 8, INK); line(ctx, -400, 1740, 1600, 1740, 8, INK);
  for (let i = 0; i < 9; i++) { line(ctx, -100 + i * 160, 1340, -112 + i * 160, 1300, 6, '#a8873f'); line(ctx, -100 + i * 160, 1340, -86 + i * 160, 1296, 6, '#a8873f'); line(ctx, -100 + i * 160, 1340, -104 + i * 160, 1290, 6, '#a8873f'); }
  // fence
  for (let i = 0; i < 7; i++) { rrect(ctx, 40 + i * 150, 1170, 18, 96, 6); fillStroke(ctx, '#9a6a3a', 6); }
  line(ctx, 30, 1200, 1000, 1200, 9, INK); line(ctx, 30, 1200, 1000, 1200, 4, '#c98a52'); line(ctx, 30, 1232, 1000, 1232, 9, INK); line(ctx, 30, 1232, 1000, 1232, 4, '#c98a52');

  drawFlag(ctx, 120, 1460, .68, 'us', t, kf(lt, [[.02, 0], [.2, 1, backOut]]), 1);
  drawBadge(ctx, 540, 533, "america's first turnpike", 56, '#7a4bc4', kf(lt, [[.4, 0], [.64, 1, backOut]]), -.02);
  drawBadge(ctx, 540, 698, '1792', 132, '#e0392f', kf(lt, [[1.36, 0], [1.58, 1, backOut]]), .03);
  arrowBoard(ctx, 540, 892, 420, 100, 1, '#2f63c9', 'right', 54, kf(lt, [[.7, 0], [.94, 1, backOut]]), .0);

  // toll gate + wagon
  const open = kf(lt, [[1.7, 0], [2.0, 1, easeOut]]);
  const wx = lerp(120, 660, ease(clamp(lt / 2.8)));
  drawTollGate(ctx, 850, 1440, .92, open);
  // wagon rolls through
  for (let i = 0; i < 3; i++) { const age = ((lt * 1.4 + i * .34) % 1); puff(ctx, wx - 200 - age * 110, 1420 - age * 50, 22 + age * 38, t, '#e7d2ae', 3 + i, (1 - age) * .7); }
  drawWagon(ctx, wx, 1440, .78, t, {});
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .45 : 0);
  screenFlash(ctx, lt > 1.34 && lt < 1.56 ? Math.sin((lt - 1.34) / .22 * Math.PI) * .3 : 0);
} });

// ============ 15 — Sweden: the odd one out (27.05 – 28.55) ============
SHOTS.push({ start: 27.05, end: 28.55, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 950, drift: 9, zoom: .03, py: 215 });
  applyCam(ctx, cam, .05); drawSky(ctx, '#7fb8e6', '#eef7ff', -300, 1200);
  applyCam(ctx, cam, .09); drawSun(ctx, 830, 480, 76, t, .8);
  applyCam(ctx, cam, .16); drawCloud(ctx, 230 + t * 8, 480, 88, 2, .95); drawCloud(ctx, 620 - t * 5, 620, 62, 5, .9);
  applyCam(ctx, cam, .45); drawHill(ctx, 1110, 40, 1.3, '#eef6ff');
  applyCam(ctx, cam, .7); drawHill(ctx, 1210, 34, 2.4, '#f8fcff');
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#f8fcff'; ctx.fillRect(-400, 1180, 2000, 1200); line(ctx, -400, 1180, 1600, 1180, 8, INK);
  // road
  ctx.fillStyle = '#9aa3b5'; ctx.fillRect(-400, 1350, 2000, 230); line(ctx, -400, 1350, 1600, 1350, 8, INK); line(ctx, -400, 1580, 1600, 1580, 8, INK);
  for (let i = 0; i < 7; i++) rrect(ctx, -120 + i * 220, 1458, 110, 20, 8), fillStroke(ctx, '#ffe14d', 5);
  applyCam(ctx, cam, .9);
  drawPine(ctx, 120, 1330, .8); drawPine(ctx, 940, 1330, .72); drawPine(ctx, 300, 1290, .5);
  applyCam(ctx, cam, 1);
  drawSnow(ctx, t, 70, .95, 4);

  drawFlag(ctx, 190, 1345, .66, 'se', t, kf(lt, [[.02, 0], [.2, 1, backOut]]), 1);
  drawBadge(ctx, 760, 620, 'sweden', 68, '#2f63c9', kf(lt, [[.04, 0], [.24, 1, backOut]]), .04);
  drawBadge(ctx, 470, 814, 'odd one out', 74, '#e0392f', kf(lt, [[.74, 0], [.98, 1, backOut]]), -.04);

  // the lone left-driving car
  const cx = lerp(760, 300, ease(clamp(lt / 1.5)));
  drawSmallCar(ctx, cx, 1476, .62, t, { col: '#2f63c9', flip: -1, stripe: '#ffd23a', flag: '#ffd23a', lights: true });
  // arrow below it
  const pa = kf(lt, [[.5, 0], [.72, 1, backOut]]);
  if (pa > .01) arrowBoard(ctx, cx - 10, 1650, 250, 76, -1, '#3fbf6b', 'left', 42, pa, .02);
  // big ?
  const pqs = kf(lt, [[1.0, 0], [1.24, 1, backOut]]);
  if (pqs > .01) { ctx.save(); ctx.translate(215, 1004); ctx.rotate(-.12 + Math.sin(t * 7) * .06); ctx.scale(pqs, pqs); circle(ctx, 0, 0, 104); fillStroke(ctx, '#ffe14d', 9); text(ctx, '?', 4, 4, 170, '#e0392f', INK, 14, 'Poppins', 700); ctx.restore(); }

  // puzzled Swede scratching his beanie
  const pp = kf(lt, [[.06, 0], [.28, 1, backOut]]);
  if (pp > .01) {
    const scr = Math.sin(t * 7) * .04;
    drawStick(ctx, {
      x: 840, y: 1420, s: 350 * pp, cols: ['#2f63c9', '#f6f1e8'], hat: 'knit', hatCol: '#2f63c9', dotCol: '#ffd23a',
      legs: { L: [.12, -.05], R: [.12, -.05] },
      arms: { L: [.42, -.45], R: { ik: [-.28, -1.44], bend: -1 } },
      face: { eyes: 'normal', mouth: 'flat', look: [-.75, -.1], browOne: -1, browAng: .2, blush: true },
      headTilt: .08 + scr,
    });
  }
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .45 : 0);
} });

// ============ 16 — 3 September 1967, 4:50 am (28.55 – 30.55) ============
SHOTS.push({ start: 28.55, end: 30.55, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 950, drift: 8, zoom: .045 });
  applyCam(ctx, cam, .04);
  const g = ctx.createLinearGradient(0, -300, 0, 1700); g.addColorStop(0, '#18205e'); g.addColorStop(.55, '#34409a'); g.addColorStop(1, '#6a6fd0'); ctx.fillStyle = g; ctx.fillRect(-600, -500, 2400, 2800);
  // stars
  { const R = rng(41); for (let i = 0; i < 46; i++) { const x = R() * 1200 - 60, y = R() * 1250 - 40, r = 3 + R() * 6, ph = R() * 6; circle(ctx, x, y, r); ctx.fillStyle = `rgba(255,250,220,${.35 + .5 * Math.abs(Math.sin(t * 2 + ph))})`; ctx.fill(); } }
  // moon
  applyCam(ctx, cam, .1); circle(ctx, 875, 300, 86); fillStroke(ctx, '#fff3c4', 9); circle(ctx, 840, 276, 70); ctx.fillStyle = '#18205e'; ctx.fill();
  for (const [x, y, r, ph] of [[200, 250, 26, 0], [760, 190, 20, 1.3], [130, 520, 18, 2.2], [960, 560, 24, 3.1]]) sparkle(ctx, x, y, r * (.6 + .4 * Math.sin(t * 5 + ph)), .85);
  applyCam(ctx, cam, .5);
  drawHill(ctx, 1500, 40, 1.2, '#2b3678');
  // street
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#262a5c'; ctx.fillRect(-400, 1490, 2000, 800); line(ctx, -400, 1490, 1600, 1490, 9, INK);
  ctx.fillStyle = '#3b3f78'; ctx.fillRect(-400, 1570, 2000, 300);
  for (let i = 0; i < 6; i++) rrect(ctx, -140 + i * 250, 1700, 130, 22, 8), fillStroke(ctx, '#ffe14d', 5);
  // little car with headlights
  drawSmallCar(ctx, 700, 1672, .58, t, { col: '#2f63c9', flip: 1, lights: true, stripe: '#ffd23a' });
  for (let i = 0; i < 3; i++) line(ctx, 760 + i * 62, 1640 + i * 4, 850 + i * 62, 1640 + i * 4, 8, `rgba(255,243,166,${.6 - i * .15})`);

  const pc = kf(lt, [[.08, 0], [.32, 1, backOut]]);
  if (pc > .01) { ctx.save(); ctx.translate(320, 770); ctx.rotate(-.05 + Math.sin(t * 2.2) * .012); ctx.scale(pc, pc); drawCalendar(ctx, 0, 0, 390, 440, '3', 'SEPTEMBER', '1967', 1, 0); ctx.restore(); }
  const pq = kf(lt, [[.9, 0], [1.14, 1, backOut]]);
  if (pq > .01) { ctx.save(); ctx.translate(805, 730); ctx.rotate(.04); ctx.scale(pq, pq); drawClock(ctx, 0, 0, 158, 4, 50, 1, 0); ctx.restore(); }
  drawBadge(ctx, 805, 955, '4:50 am', 58, '#ffd23a', kf(lt, [[1.12, 0], [1.36, 1, backOut]]), .02, '#2b2230');
  drawBadge(ctx, 540, 1185, 'one night', 56, '#e0392f', kf(lt, [[1.4, 0], [1.62, 1, backOut]]), -.02);
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .4 : 0);
} });

// ============ 17 — top-down: stopped traffic switches sides (30.55 – 32.55) ============
function topRoad(ctx, x, y, w, h, night) {
  const R = 40;
  ctx.save(); ctx.translate(10, 16); rrect(ctx, x, y, w, h, R); ctx.fillStyle = 'rgba(5,5,25,.35)'; ctx.fill(); ctx.restore();
  rrect(ctx, x, y, w, h, R); fillStroke(ctx, night ? '#333c5a' : '#e9dcc4', 10);
  rrect(ctx, x + 62, y, w - 124, h, 8); ctx.fillStyle = night ? '#5a6076' : '#7a8194'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  // painted lane arrows
  for (const [lx, dirUp] of [[x + w * .30, true], [x + w * .70, false]]) {
    const ay = y + h * .5 + (dirUp ? 80 : -80);
    ctx.save(); ctx.translate(lx, ay); if (!dirUp) ctx.rotate(Math.PI); path(ctx, [[0, -80], [-42, 4], [-16, 4], [-16, 86], [16, 86], [16, 4], [42, 4]]); ctx.globalAlpha = .55; fillStroke(ctx, '#f4f1e8', 5); ctx.restore();
  }
}
SHOTS.push({ start: 30.55, end: 32.55, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 950, drift: 7, zoom: .04 });
  applyCam(ctx, cam, .04);
  const g = ctx.createLinearGradient(0, -300, 0, 1700); g.addColorStop(0, '#141c54'); g.addColorStop(.6, '#2c3a86'); g.addColorStop(1, '#5560b8'); ctx.fillStyle = g; ctx.fillRect(-600, -500, 2400, 2800);
  { const R = rng(43); for (let i = 0; i < 40; i++) { const x = R() * 1200 - 60, y = R() * 1400 - 60, r = 3 + R() * 6, ph = R() * 6; circle(ctx, x, y, r); ctx.fillStyle = `rgba(255,250,220,${.35 + .5 * Math.abs(Math.sin(t * 2 + ph))})`; ctx.fill(); } }
  circle(ctx, 880, 160, 64); fillStroke(ctx, '#fff3c4', 8); circle(ctx, 856, 142, 52); ctx.fillStyle = '#141c54'; ctx.fill();
  applyCam(ctx, cam, .5);
  ctx.fillStyle = '#1d3a44'; ctx.fillRect(-500, 420, 2100, 1700);
  applyCam(ctx, cam, 1);
  const rx = 190, ry = 400, rw = 700, rh = 1300;
  topRoad(ctx, rx, ry, rw, rh, true);
  const L = rx + 62 + (rw - 124) * .27, Rr = rx + 62 + (rw - 124) * .73;
  const yc = ry + 760;
  // lane divider
  const off = (t * 40) % 150;
  for (let i = -1; i < 11; i++) { const yy = ry + i * 130 + off; if (yy > ry + 20 && yy < ry + rh - 110) { rrect(ctx, 530, yy, 20, 76, 10); fillStroke(ctx, '#ffe14d', 5); } }
  // street lamps
  for (const yy of [ry + 260, ry + 700, ry + 1140]) { for (const lx of [rx + 28, rx + rw - 28]) { circle(ctx, lx, yy, 20); fillStroke(ctx, '#ffe9a0', 6); ctx.save(); ctx.globalAlpha = .22; circle(ctx, lx, yy, 46); ctx.fillStyle = '#fff3a6'; ctx.fill(); ctx.restore(); } }

  // cars: two heading up in the left lane, one heading down in the right lane
  const sw = kf(lt, [[.82, 0], [1.32, 1, ease]]);
  const bounce = sw > 0 ? Math.sin(sw * Math.PI) * 14 : 0;
  const xUp = lerp(L, Rr, sw), xDn = lerp(Rr, L, sw);
  const stopped = lt < .82;
  // little "brake" puffs while stopped / at the stop moment
  const pA = kf(lt, [[.08, 0], [.26, 1, backOut]]);
  drawBadge(ctx, 540, 300, 'traffic stopped', 62, '#e0392f', pA * (1 - kf(lt, [[.86, 0], [1.02, 1]])), -.03);
  drawBadge(ctx, 540, 300, 'switched sides!', 66, '#3fbf6b', kf(lt, [[.96, 0], [1.16, 1, backOut]]), .02);

  // slide arrows across the road during the switch
  if (sw > .02 && sw < .98) {
    ctx.save(); ctx.globalAlpha = Math.sin(sw * Math.PI) * .9;
    arrowPath(ctx, 250, 90, 1, 14, 30, 8); ctx.save(); ctx.translate(540, ry + 470); ctx.rotate(0); ctx.restore();
    ctx.restore();
  }
  // headlight cones
  const cone = (x, y, up) => { ctx.save(); ctx.globalCompositeOperation = 'screen'; const gr = ctx.createLinearGradient(x, y, x, y + (up ? -230 : 230)); gr.addColorStop(0, 'rgba(255,244,170,.34)'); gr.addColorStop(1, 'rgba(255,244,170,0)'); ctx.beginPath(); ctx.moveTo(x - 34, y + (up ? -48 : 48)); ctx.lineTo(x - 92, y + (up ? -250 : 250)); ctx.lineTo(x + 92, y + (up ? -250 : 250)); ctx.lineTo(x + 34, y + (up ? -48 : 48)); ctx.closePath(); ctx.fillStyle = gr; ctx.fill(); ctx.restore(); };
  // down car (blue) in right lane, heading down
  cone(xDn, yc - 330, false);
  drawCarTop(ctx, xDn, yc - 330, .86, '#2f63c9', Math.PI / 2 - Math.sin(sw * Math.PI) * .08, { lights: true, brake: stopped });
  // up cars (red, yellow) in left lane, heading up
  cone(xUp, yc + 330, true);
  drawCarTop(ctx, xUp, yc + 330, .86, '#e0392f', -Math.PI / 2 + Math.sin(sw * Math.PI) * .08, { lights: true, brake: stopped });
  cone(xUp, yc + 700, true);
  drawCarTop(ctx, xUp, yc - 10 + bounce, .78, '#ffd23a', -Math.PI / 2 + Math.sin(sw * Math.PI) * .06, { lights: true, brake: stopped });
  // brake glows while stopped
  if (stopped) { for (const [bx, by] of [[xUp, yc + 330 + 78], [xUp, yc - 10 + 78], [xDn, yc - 330 - 78]]) { ctx.save(); ctx.globalAlpha = .35 + .2 * Math.sin(t * 16); circle(ctx, bx, by, 46); ctx.fillStyle = '#ff5a4e'; ctx.fill(); ctx.restore(); } }
  // sparkles as they slide over
  if (sw > .1 && sw < .9) for (let i = 0; i < 5; i++) sparkle(ctx, lerp(L, Rr, sw) + Math.sin(i * 2.2) * 80, yc - 250 + i * 190, 26, Math.sin(sw * Math.PI));
  drawBadge(ctx, 250, 210, 'one night', 52, '#2f63c9', kf(lt, [[1.55, 0], [1.76, 1, backOut]]), -.03);
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .4 : 0);
  screenFlash(ctx, lt > .8 && lt < 1.04 ? Math.sin((lt - .8) / .24 * Math.PI) * .35 : 0);
} });

// ============ 18 — it worked: right-hand traffic flows (32.55 – 34.20) ============
SHOTS.push({ start: 32.55, end: 34.20, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 950, drift: 8, zoom: .045 });
  applyCam(ctx, cam, .05); drawSky(ctx, '#3aa8ee', '#dcf6ff', -300, 1000);
  applyCam(ctx, cam, .1); drawSun(ctx, 140, 260, 74, t, 1.05);
  applyCam(ctx, cam, .15); drawCloud(ctx, 650 + t * 10, 150, 76, 2); drawCloud(ctx, 930 - t * 7, 190, 52, 5, .9);
  applyCam(ctx, cam, .35); drawHill(ctx, 520, 28, 1.3, '#7fd27a');
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#57c264'; ctx.fillRect(-400, 520, 2000, 1600); line(ctx, -400, 520, 1600, 520, 9, INK);
  const rx = 190, ry = 530, rw = 700, rh = 1130;
  // decorative trees + houses beside road
  for (const [hx, hy, c] of [[110, 760, '#f28a6a'], [970, 800, '#f6d06a'], [110, 1280, '#9a6be8'], [975, 1340, '#f28a6a']]) { ctx.save(); ctx.translate(hx, hy); rrect(ctx, -52, -52, 104, 104, 14); fillStroke(ctx, c, 8); path(ctx, [[-62, -52], [62, -52], [0, -110]]); fillStroke(ctx, '#c9563f', 8); circle(ctx, 0, 0, 16); fillStroke(ctx, '#fff', 6); ctx.restore(); }
  for (const [tx, ty] of [[90, 1020], [990, 1060], [100, 1500], [985, 1540]]) { circle(ctx, tx, ty, 38); fillStroke(ctx, '#3fa35b', 8); circle(ctx, tx, ty, 15); fillStroke(ctx, '#7fd27a', 5); }
  topRoad(ctx, rx, ry, rw, rh, false);
  const L = rx + 62 + (rw - 124) * .27, Rr = rx + 62 + (rw - 124) * .73;
  const off = (lt * 520) % 150;
  for (let i = -1; i < 11; i++) { const yy = ry + i * 150 + off; if (yy > ry + 10 && yy < ry + rh - 100) { rrect(ctx, 530, yy, 20, 86, 10); fillStroke(ctx, '#ffe14d', 5); } }
  // traffic flows: right lane up, left lane down
  const upYs = [ry + rh - 120 - ((lt * 520 + 100) % 1300), ry + rh - 120 - ((lt * 520 + 780) % 1300)];
  const dnYs = [ry + 120 + ((lt * 520 + 300) % 1300), ry + 120 + ((lt * 520 + 980) % 1300)];
  ctx.save(); rrect(ctx, rx + 62, ry + 4, rw - 124, rh - 8, 8); ctx.clip();
  drawCarTop(ctx, Rr, upYs[0], .84, '#e0392f', -Math.PI / 2, { lights: true });
  drawCarTop(ctx, Rr, upYs[1], .76, '#ffd23a', -Math.PI / 2, { lights: true });
  drawCarTop(ctx, L, dnYs[0], .84, '#2f63c9', Math.PI / 2, { lights: true });
  drawCarTop(ctx, L, dnYs[1], .76, '#3fbf6b', Math.PI / 2, { lights: true });
  ctx.restore();
  // speed lines
  for (const yy of upYs) { for (let i = 0; i < 2; i++) line(ctx, Rr - 50 + i * 100, yy + 80, Rr - 50 + i * 100, yy + 150, 7, 'rgba(255,255,255,.6)'); }
  for (const yy of dnYs) { for (let i = 0; i < 2; i++) line(ctx, L - 50 + i * 100, yy - 80, L - 50 + i * 100, yy - 150, 7, 'rgba(255,255,255,.6)'); }

  // big check + keep right
  const pq = kf(lt, [[.04, 0], [.26, 1, backOut]]);
  if (pq > .01) sunburst(ctx, 310, 340, 165 * pq, t * .4, 12, '#ffe14d');
  drawCheck(ctx, 310, 340, 104, kf(lt, [[.08, 0], [.32, 1, backOut]]), '#3fbf6b');
  arrowBoard(ctx, 690, 340, 410, 100, 1, '#2f63c9', 'keep right', 50, kf(lt, [[.36, 0], [.58, 1, backOut]]), -.02);
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .45 : 0);
} });

// ============ 19 — Britain & Japan both stay left (34.20 – 35.15) ============
SHOTS.push({ start: 34.20, end: 35.15, tr: 'whip', draw(ctx, lt, t) {
  const cam = camFor(t, lt, { y0: 950, drift: 9, zoom: .05 });
  applyCam(ctx, cam, 1);
  // left panel: Britain (daytime sky)
  ctx.save(); ctx.beginPath(); ctx.rect(-400, -400, 940, 2800); ctx.clip();
  { const g = ctx.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#4aa6ee'); g.addColorStop(1, '#dff4ff'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 940, 2800); }
  drawSun(ctx, 130, 320, 66, t, 1.0); drawCloud(ctx, 330 + t * 12, 470, 66, 2);
  drawHill(ctx, 1180, 26, 1.2, '#6ecb6b'); drawBigBen(ctx, 190, 1120, .55, t);
  ctx.fillStyle = '#7a8194'; ctx.fillRect(-400, 1180, 940, 900); line(ctx, -400, 1180, 540, 1180, 8, INK);
  for (let i = 0; i < 3; i++) rrect(ctx, -60 + i * 200, 1420, 120, 20, 8), fillStroke(ctx, '#ffe14d', 5);
  drawTaxi(ctx, 385, 1368, .44, t, { ph: 1 });
  drawFlag(ctx, 70, 1230, .42, 'uk', t, 1, 1);
  ctx.restore();

  // right panel: Japan (sunset)
  ctx.save(); ctx.beginPath(); ctx.rect(540, -400, 1000, 2800); ctx.clip();
  { const g = ctx.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#ff9a7a'); g.addColorStop(.5, '#ffd0a8'); g.addColorStop(1, '#fff0d6'); ctx.fillStyle = g; ctx.fillRect(540, -400, 1000, 2800); }
  circle(ctx, 790, 400, 92); fillStroke(ctx, '#ff5a4e', 9);
  drawCloud(ctx, 660 + t * 10, 540, 62, 5, .9);
  drawHill(ctx, 1180, 26, 2.1, '#8fdc9a'); drawFuji(ctx, 800, 1130, .52, t); drawTorii(ctx, 930, 1210, .42);
  ctx.fillStyle = '#7a8194'; ctx.fillRect(540, 1210, 1000, 800); line(ctx, 540, 1210, 1600, 1210, 8, INK);
  ctx.restore();
  // divider
  line(ctx, 540, -200, 540, 2200, 18, INK); line(ctx, 540, -200, 540, 2200, 8, '#fff');

  drawBadge(ctx, 270, 220, 'britain', 64, '#e0392f', kf(lt, [[.04, 0], [.24, 1, backOut]]), -.04);
  drawBadge(ctx, 810, 220, 'japan', 64, '#2f63c9', kf(lt, [[.1, 0], [.3, 1, backOut]]), .04);
  const pa = kf(lt, [[.26, 0], [.46, 1, backOut]]);
  arrowBoard(ctx, 270, 1000, 320, 92, -1, '#3fbf6b', 'left', 48, pa, -.02);
  arrowBoard(ctx, 810, 1000, 320, 92, -1, '#3fbf6b', 'left', 48, kf(lt, [[.36, 0], [.56, 1, backOut]]), .02);
  drawCheck(ctx, 465, 900, 52, kf(lt, [[.46, 0], [.64, 1, backOut]]), '#3fbf6b');
  drawCheck(ctx, 990, 900, 52, kf(lt, [[.54, 0], [.72, 1, backOut]]), '#3fbf6b');
  screenFlash(ctx, lt < .1 ? (1 - lt / .1) * .4 : 0);
} });

// ============ 20 — habit loop + "old habits" end card (35.15 – 38.30) ============
SHOTS.push({ start: 35.15, end: 38.30, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const ttl = clamp((lt - 2.0) / .26);
  const sk = ttl > 0 && ttl < 1 ? shake(lt, 22 * Math.exp(-(lt - 2.0) * 9), 2.2, 4) : [0, 0];
  const cam = { x: 540 + hh[0] + sk[0], y: 950 + hh[1] + sk[1] - lt * 6, z: 1.0 + lt * .03 + kf(lt, [[2.0, 0], [2.16, .045, easeOut], [3.15, .05]]), r: Math.sin(t * .5) * .006 };
  applyCam(ctx, cam, .05); drawSky(ctx, '#36a3eb', '#e4f6ff', -300, 1300);
  applyCam(ctx, cam, .09); drawSun(ctx, 855, 320, 84, t, 1.05);
  applyCam(ctx, cam, .16); drawCloud(ctx, 170 + t * 8, 380, 86, 2); drawCloud(ctx, 900 - t * 6, 600, 66, 5, .95); drawCloud(ctx, 600 + t * 5, 520, 48, 8, .85);
  applyCam(ctx, cam, .5); drawHill(ctx, 1330, 36, 1.3, '#7fd27a');
  applyCam(ctx, cam, 1); drawHill(ctx, 1420, 26, 2.3, '#4fbc5e');
  const gy = x => hillY(x, 1420, 26, 2.3);
  drawFlower(ctx, 110, gy(110) + 6, 1.05, '#ff7da8', t, 1); drawFlower(ctx, 340, gy(340) + 4, .85, '#ffd23a', t, 2);
  drawFlower(ctx, 745, gy(745) + 4, .85, '#9a6be8', t, 3); drawFlower(ctx, 975, gy(975) + 6, 1.05, '#ff6a5a', t, 4);

  const lp = kf(lt, [[0, 0], [.34, 1, backOut]]);
  if (lp > .01) {
    ctx.save(); ctx.translate(540, 962); ctx.scale(lp, lp); ctx.translate(-540, -962);
    // drop-in shadow
    drawHabitLoop(ctx, 540, 962, 258, t);
    ctx.restore();
    // an old rider circling the habit loop, older than the engine
    const rp = clamp((lt - 1.42) / .3);
    if (rp > .01) {
      const a = -1.2 + (lt - 1.42) * 1.25;
      const R = 258;
      const rx = 540 + Math.cos(a) * R, ry = 962 + Math.sin(a) * R;
      const flip = -Math.sin(a) >= 0 ? 1 : -1;
      ctx.save(); ctx.globalAlpha = clamp(rp * 1.6);
      drawRider(ctx, { x: rx, y: ry - 6, s: .36, t, flip, ph: lt * 13, rs: 265 * .36, cols: ['#e0392f', '#f6f1e8'], hat: 'helmet', hatCol: '#dfe6ee', plume: '#e0392f', blanket: '#2f63c9', trim: '#ffd23a', horseCol: '#b86a3a', horseDark: '#8a4b28', mane: '#4a2c1c', sword: 0, face: { eyes: 'normal', mouth: 'grin', look: [flip * .6, 0] }, lean: .14, arms: { L: { ik: [.06, -.08], bend: 1 }, R: { ik: [.5, -.3], bend: -1 } } });
      ctx.restore();
    }
  }
  // twinkles around the loop and title
  for (const [x, y, r, ph] of [[160, 760, 34, 0], [920, 780, 38, 1.7], [150, 1180, 28, 3.1], [930, 1200, 30, 4.4]]) sparkle(ctx, x, y, r * (.55 + .45 * Math.sin(t * 6 + ph)), (.45 + .45 * Math.sin(t * 6 + ph)) * clamp(lt * 2));

  // "older than the engine" badge, then the end title
  const pOb = kf(lt, [[1.5, 0], [1.72, 1, backOut]]);
  const fadeOb = 1 - kf(lt, [[1.94, 0], [2.04, 1]]);
  if (pOb > .01 && fadeOb > .01) drawBadge(ctx, 540, 330, 'older than the engine', 66, '#7a4bc4', pOb * fadeOb, -.02);
  if (lt > 2.0) {
    const ts = lt - 2.0;
    sunburst(ctx, 540, 322, 340 * backOut(clamp(ts / .24)), .12 + ts * .22, 14, '#ffd23a');
    const t1 = kf(ts, [[0, 0], [.2, 1, backOut]]);
    titleLine(ctx, 'old habits', 540, 322, 138, lerp(2.4, 1, t1), '#ffffff');
    drawConfetti(ctx, ts - .03, 540, 600);
    for (const [x, y, r, ph] of [[160, 430, 30, 0], [925, 440, 34, 1.6], [120, 660, 24, 3.0], [955, 680, 26, 4.3]]) sparkle(ctx, x, y, r * (.6 + .4 * Math.sin(t * 7 + ph)), (.5 + .5 * Math.sin(t * 7 + ph)) * clamp(ts * 4));
  }
  screenFlash(ctx, lt < .12 ? (1 - lt / .12) * .4 : 0);
  screenFlash(ctx, lt > 2.0 && lt < 2.3 ? Math.max(0, 1 - (lt - 2.0) / .3) * .85 : 0);
} });
