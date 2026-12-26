// ---------- vehicles (side view) ----------
function drawWheelSide(ctx, x, y, r, rot, hubCol = '#f2efe6') {
  circle(ctx, x, y, r); ctx.fillStyle = '#26242c'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  circle(ctx, x, y, r * .52); ctx.fillStyle = hubCol; ctx.fill(); ctx.lineWidth = 4; ctx.stroke();
  for (let i = 0; i < 4; i++) { const a = rot + i * Math.PI / 4; line(ctx, x - Math.cos(a) * r * .45, y - Math.sin(a) * r * .45, x + Math.cos(a) * r * .45, y + Math.sin(a) * r * .45, 4, INK); }
  circle(ctx, x, y, r * .14); ctx.fillStyle = INK; ctx.fill();
}
function drawSmallCar(ctx, x, y, s, t, o = {}) {
  const flip = o.flip || 1;
  ctx.save(); ctx.translate(x, y + Math.sin(t * 11 + (o.ph || 0)) * 2.2 * s); ctx.scale(s * flip, s);
  ellipse(ctx, 0, 2, 150, 16); ctx.fillStyle = 'rgba(20,15,40,.22)'; ctx.fill();
  const col = o.col || '#2f63c9';
  const body = () => { ctx.beginPath(); ctx.moveTo(-138, -38); ctx.quadraticCurveTo(-152, -40, -150, -60); ctx.lineTo(-146, -92); ctx.quadraticCurveTo(-140, -110, -110, -112); ctx.lineTo(-92, -170); ctx.quadraticCurveTo(-86, -184, -64, -184); ctx.lineTo(48, -186); ctx.quadraticCurveTo(72, -186, 86, -168); ctx.lineTo(112, -114); ctx.quadraticCurveTo(144, -106, 148, -84); ctx.lineTo(152, -52); ctx.quadraticCurveTo(152, -38, 136, -38); ctx.closePath(); };
  body(); ctx.fillStyle = col; ctx.fill();
  ctx.save(); body(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(-160, -190, 320, 46);
  ctx.fillStyle = 'rgba(20,10,40,.22)'; ctx.fillRect(-40, -150, 220, 160);
  ctx.restore(); body(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  const glass = o.glass || '#bfe9fb';
  path(ctx, [[-100, -160], [-108, -120], [-58, -120], [-74, -160]]); fillStroke(ctx, glass, 5);
  path(ctx, [[-46, -162], [-32, -120], [78, -120], [40, -164]]); fillStroke(ctx, glass, 5);
  line(ctx, -28, -156, 6, -156, 5, 'rgba(255,255,255,.6)');
  line(ctx, -6, -114, -6, -46, 4, INK); line(ctx, 12, -88, 34, -88, 6, INK);
  ellipse(ctx, 140, -80, 12, 15, .2); fillStroke(ctx, o.lights ? '#fff6b0' : '#ffe98a', 4);
  rrect(ctx, -154, -88, 12, 16, 4); fillStroke(ctx, '#ff5a4e', 4);
  rrect(ctx, 128, -48, 28, 12, 5); fillStroke(ctx, '#cfd6de', 3);
  rrect(ctx, -154, -50, 24, 12, 5); fillStroke(ctx, '#cfd6de', 3);
  if (o.stripe) { ctx.save(); body(); ctx.clip(); ctx.fillStyle = o.stripe; ctx.fillRect(-160, -72, 320, 15); ctx.restore(); body(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); }
  const wrot = t * 9 + (o.ph || 0);
  drawWheelSide(ctx, -86, -38, 38, wrot, o.hub || '#f2efe6');
  drawWheelSide(ctx, 88, -38, 38, wrot, o.hub || '#f2efe6');
  if (o.flag) { ctx.translate(-20, -184); ctx.rotate(Math.sin(t * 6) * .1); line(ctx, 0, 0, 0, -52, 5, INK); path(ctx, [[0, -50], [44, -42], [0, -28]]); fillStroke(ctx, o.flag, 4); }
  ctx.restore();
}
function drawTaxi(ctx, x, y, s, t, o = {}) {
  const flip = o.flip || 1;
  ctx.save(); ctx.translate(x, y + Math.sin(t * 12 + (o.ph || 0)) * 2 * s); ctx.scale(s * flip, s);
  ellipse(ctx, 0, 2, 160, 17); ctx.fillStyle = 'rgba(20,15,40,.24)'; ctx.fill();
  const col = o.col || '#3a3844', glass = o.glass || '#bfe9fb';
  const body = () => { ctx.beginPath(); ctx.moveTo(-154, -38); ctx.quadraticCurveTo(-164, -46, -160, -70); ctx.lineTo(-152, -106); ctx.quadraticCurveTo(-148, -124, -124, -126); ctx.lineTo(-114, -188); ctx.quadraticCurveTo(-110, -206, -88, -206); ctx.lineTo(18, -208); ctx.quadraticCurveTo(42, -208, 54, -192); ctx.lineTo(88, -126); ctx.quadraticCurveTo(140, -120, 152, -94); ctx.quadraticCurveTo(162, -78, 160, -52); ctx.quadraticCurveTo(158, -38, 142, -38); ctx.closePath(); };
  body(); ctx.fillStyle = col; ctx.fill();
  ctx.save(); body(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(-160, -210, 330, 44); ctx.fillStyle = 'rgba(10,8,20,.28)'; ctx.fillRect(20, -150, 160, 150);
  ctx.restore(); body(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  rrect(ctx, -134, -184, 104, 48, 12); fillStroke(ctx, glass, 5);
  path(ctx, [[-8, -184], [20, -184], [46, -132], [-2, -132]]); fillStroke(ctx, glass, 5);
  path(ctx, [[26, -184], [46, -184], [80, -130], [36, -130]]); fillStroke(ctx, glass, 5);
  line(ctx, -66, -176, -36, -176, 5, 'rgba(255,255,255,.6)');
  rrect(ctx, -62, -240, 82, 34, 10); fillStroke(ctx, '#ffd23a', 5);
  text(ctx, 'TAXI', -21, -221, 23, INK, null, 0, 'Poppins', 700);
  line(ctx, -36, -126, -36, -44, 4, INK); line(ctx, -28, -100, -6, -100, 6, INK);
  ellipse(ctx, 150, -86, 12, 16, .25); fillStroke(ctx, '#fff3a6', 4);
  rrect(ctx, -160, -88, 10, 18, 4); fillStroke(ctx, '#ff5a4e', 4);
  rrect(ctx, 136, -50, 30, 13, 5); fillStroke(ctx, '#cfd6de', 3); rrect(ctx, -164, -52, 26, 13, 5); fillStroke(ctx, '#cfd6de', 3);
  ctx.save(); body(); ctx.clip(); for (let i = 0; i < 14; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#ffd23a'; ctx.fillRect(-152 + i * 24, -66, 24, 12); } ctx.restore(); body(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  if (o.doorOpen) {
    ctx.save(); ctx.translate(-128, -128); ctx.rotate(-o.doorOpen);
    rrect(ctx, -78, -6, 86, 86, 14); fillStroke(ctx, col, 7);
    rrect(ctx, -66, 4, 58, 36, 8); fillStroke(ctx, glass, 5);
    ctx.restore();
  }
  drawWheelSide(ctx, -92, -38, 38, t * 9, '#f2efe6');
  drawWheelSide(ctx, 94, -38, 38, t * 9, '#f2efe6');
  if (o.beam) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(150, -86, 440, -120); g.addColorStop(0, 'rgba(255,244,180,.45)'); g.addColorStop(1, 'rgba(255,244,180,0)'); path(ctx, [[152, -98], [470, -190], [470, 10], [152, -74]]); ctx.fillStyle = g; ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function drawBus(ctx, x, y, s, t, o = {}) {
  const flip = o.flip || 1;
  ctx.save(); ctx.translate(x, y + Math.sin(t * 10 + (o.ph || 0)) * 2 * s); ctx.scale(s * flip, s);
  ellipse(ctx, 0, 2, 180, 18); ctx.fillStyle = 'rgba(20,15,40,.24)'; ctx.fill();
  const col = o.col || '#e0392f', glass = o.glass || '#bfe9fb';
  rrect(ctx, -172, -298, 344, 262, 34); ctx.fillStyle = col; ctx.fill();
  ctx.save(); rrect(ctx, -172, -298, 344, 262, 34); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.24)'; ctx.fillRect(-180, -300, 360, 60);
  ctx.fillStyle = 'rgba(20,10,30,.22)'; ctx.fillRect(60, -240, 130, 240);
  ctx.restore();
  rrect(ctx, -172, -298, 344, 262, 34); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 0; i < 5; i++) { rrect(ctx, -150 + i * 64, -270, 52, 56, 10); fillStroke(ctx, glass, 5); }
  for (let i = 0; i < 4; i++) { rrect(ctx, -150 + i * 64, -192, 52, 62, 10); fillStroke(ctx, glass, 5); }
  rrect(ctx, 100, -210, 54, 148, 10); fillStroke(ctx, glass, 5); line(ctx, 127, -206, 127, -66, 4, INK);
  text(ctx, '15', 160, -136, 34, '#fff', INK, 5, 'Poppins', 700);
  line(ctx, -160, -110, 92, -110, 6, '#f6f1e8');
  ellipse(ctx, 162, -70, 11, 15, .2); fillStroke(ctx, '#fff3a6', 4);
  rrect(ctx, -178, -72, 10, 18, 4); fillStroke(ctx, '#ff5a4e', 4);
  rrect(ctx, 150, -50, 30, 13, 5); fillStroke(ctx, '#cfd6de', 3);
  drawWheelSide(ctx, -100, -38, 42, t * 8, '#f2efe6');
  drawWheelSide(ctx, 100, -38, 42, t * 8, '#f2efe6');
  ctx.restore();
}

// ---------- top-down vehicles (pointing +x at rot 0) ----------
function drawCarTop(ctx, x, y, s, col, rot, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ellipse(ctx, 6, 8, 92, 52); ctx.fillStyle = 'rgba(10,8,25,.28)'; ctx.fill();
  const body = () => { rrect(ctx, -86, -45, 172, 90, 32); };
  body(); ctx.fillStyle = col; ctx.fill();
  ctx.save(); body(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-90, -48, 180, 26); ctx.fillStyle = 'rgba(10,8,25,.2)'; ctx.fillRect(-90, 18, 180, 40); ctx.restore();
  body(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  path(ctx, [[26, -34], [48, -28], [48, 28], [26, 34]]); fillStroke(ctx, '#bfe9fb', 4);
  path(ctx, [[-52, -30], [-66, -24], [-66, 24], [-52, 30]]); fillStroke(ctx, '#9ed4f0', 4);
  line(ctx, -20, -24, 8, -24, 5, 'rgba(255,255,255,.35)');
  rrect(ctx, 26, -56, 14, 12, 4); fillStroke(ctx, col, 4); rrect(ctx, 26, 44, 14, 12, 4); fillStroke(ctx, col, 4);
  ellipse(ctx, 82, -30, 8, 9); ctx.fillStyle = o.brake ? '#ff7a5e' : '#fff3a6'; ctx.fill(); ellipse(ctx, 82, 30, 8, 9); ctx.fill();
  ellipse(ctx, -82, -30, 7, 9); ctx.fillStyle = o.brake ? '#ff5a4e' : '#c84a4a'; ctx.fill(); ellipse(ctx, -82, 30, 7, 9); ctx.fill();
  if (o.lights) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(86, 0, 4, 120, 0, 130); g.addColorStop(0, 'rgba(255,244,170,.5)'); g.addColorStop(1, 'rgba(255,244,170,0)'); ctx.fillStyle = g; path(ctx, [[84, -34], [240, -110], [240, 110], [84, 34]]); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function drawBusTop(ctx, x, y, s, col, rot, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ellipse(ctx, 6, 8, 135, 55); ctx.fillStyle = 'rgba(10,8,25,.3)'; ctx.fill();
  rrect(ctx, -126, -48, 252, 96, 30); ctx.fillStyle = col; ctx.fill();
  ctx.save(); rrect(ctx, -126, -48, 252, 96, 30); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(-130, -50, 260, 26); ctx.fillStyle = 'rgba(10,8,25,.2)'; ctx.fillRect(-130, 20, 260, 40); ctx.restore();
  rrect(ctx, -126, -48, 252, 96, 30); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 0; i < 4; i++) { rrect(ctx, -96 + i * 46, -34, 34, 14, 5); fillStroke(ctx, '#bfe9fb', 3.5); rrect(ctx, -96 + i * 46, 20, 34, 14, 5); fillStroke(ctx, '#bfe9fb', 3.5); }
  path(ctx, [[92, -36], [114, -28], [114, 28], [92, 36]]); fillStroke(ctx, '#bfe9fb', 4);
  ellipse(ctx, 122, -30, 8, 8); ctx.fillStyle = o.lights ? '#fff6b0' : '#ffe98a'; ctx.fill(); ellipse(ctx, 122, 30, 8, 8); ctx.fill();
  ctx.restore();
}

// ---------- flags ----------
function drawFlag(ctx, x, y, s, kind, t, pop = 1, flip = 1) {
  if (pop <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * flip * pop, s * pop);
  const W = 150, H = 92;
  line(ctx, 0, 0, 0, -270, 9, INK); circle(ctx, 0, -276, 11); fillStroke(ctx, '#ffd23a', 5);
  ctx.save(); ctx.translate(0, -258); ctx.rotate(Math.sin(t * 4) * .05);
  const f = () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(W * .5, -8 + Math.sin(t * 5) * 5, W, 0); ctx.lineTo(W, H); ctx.quadraticCurveTo(W * .5, H + 8 - Math.sin(t * 5) * 5, 0, H); ctx.closePath(); };
  f(); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.save(); f(); ctx.clip();
  if (kind === 'uk') {
    ctx.fillStyle = '#2c3f9e'; ctx.fillRect(0, 0, W, H);
    line(ctx, 0, 0, W, H, 18, '#fff'); line(ctx, W, 0, 0, H, 18, '#fff');
    line(ctx, 0, 0, W, H, 8, '#e0392f'); line(ctx, W, 0, 0, H, 8, '#e0392f');
    ctx.fillStyle = '#fff'; ctx.fillRect(W / 2 - 20, 0, 40, H); ctx.fillRect(0, H / 2 - 20, W, 40);
    ctx.fillStyle = '#e0392f'; ctx.fillRect(W / 2 - 11, 0, 22, H); ctx.fillRect(0, H / 2 - 11, W, 22);
  } else if (kind === 'se') {
    ctx.fillStyle = '#2f63c9'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#ffd23a'; ctx.fillRect(46, 0, 26, H); ctx.fillRect(0, H / 2 - 14, W, 28);
  } else if (kind === 'fr') {
    ctx.fillStyle = '#2f63c9'; ctx.fillRect(0, 0, W / 3, H); ctx.fillStyle = '#fbf8f2'; ctx.fillRect(W / 3, 0, W / 3, H); ctx.fillStyle = '#e0392f'; ctx.fillRect(W * 2 / 3, 0, W / 3, H);
  } else if (kind === 'jp') {
    ctx.fillStyle = '#fbf8f2'; ctx.fillRect(0, 0, W, H); circle(ctx, W / 2, H / 2, 26); ctx.fillStyle = '#e0392f'; ctx.fill();
  } else if (kind === 'us') {
    for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? '#fbf8f2' : '#e0392f'; ctx.fillRect(0, i * H / 7, W, H / 7 + 1); }
    ctx.fillStyle = '#2c3f9e'; ctx.fillRect(0, 0, W * .42, H * .52);
    ctx.fillStyle = '#fff'; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { circle(ctx, 14 + i * 17, 13 + j * 14, 3.2); ctx.fill(); }
  }
  ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(W * .66, 0, W * .4, H); ctx.restore();
  f(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore(); ctx.restore();
}

// ---------- landmarks ----------
function drawBigBen(ctx, x, baseY, s, t) {
  ctx.save(); ctx.translate(x, baseY); ctx.scale(s, s);
  rrect(ctx, -70, -560, 140, 560, 6); ctx.fillStyle = '#f0cf86'; ctx.fill();
  ctx.save(); rrect(ctx, -70, -560, 140, 560, 6); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(-70, -560, 34, 560);
  ctx.fillStyle = 'rgba(120,70,20,.22)'; ctx.fillRect(26, -560, 60, 560);
  for (let y = -520; y < 0; y += 52) line(ctx, -80, y, 80, y, 3, 'rgba(120,80,30,.35)');
  ctx.restore();
  rrect(ctx, -70, -560, 140, 560, 6); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
  for (const lx of [-48, 0, 48]) line(ctx, lx, -540, lx, -110, 4, 'rgba(120,80,30,.45)');
  for (let i = 0; i < 4; i++) { rrect(ctx, -22, -160 - i * 88, 44, 62, 10); fillStroke(ctx, '#8a6a3a', 5); }
  rrect(ctx, -82, -700, 164, 150, 8); fillStroke(ctx, '#f7dc9c', 9);
  circle(ctx, 0, -625, 52); fillStroke(ctx, '#fffaf0', 8);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, Math.cos(a) * 42, -625 + Math.sin(a) * 42, Math.cos(a) * 47, -625 + Math.sin(a) * 47, 4, INK); }
  const ma = t * .12 - 1.2, ha = t * .02 + .6;
  line(ctx, 0, -625, Math.sin(ma) * 36, -625 - Math.cos(ma) * 36, 7, INK);
  line(ctx, 0, -625, Math.sin(ha) * 24, -625 - Math.cos(ha) * 24, 9, INK);
  circle(ctx, 0, -625, 6); ctx.fillStyle = INK; ctx.fill();
  path(ctx, [[-84, -700], [84, -700], [58, -760], [-58, -760]]); fillStroke(ctx, '#3b4a66', 9);
  path(ctx, [[-58, -760], [58, -760], [0, -870]]); fillStroke(ctx, '#3b4a66', 9);
  line(ctx, 0, -870, 0, -912, 7, INK); circle(ctx, 0, -920, 9); fillStroke(ctx, '#ffd23a', 5);
  ctx.restore();
}
function drawEiffel(ctx, x, baseY, s) {
  ctx.save(); ctx.translate(x, baseY); ctx.scale(s, s);
  const col = '#7a4b6b';
  path(ctx, [[-120, 0], [-86, 0], [-34, -220], [-48, -220]]); fillStroke(ctx, col, 8);
  path(ctx, [[120, 0], [86, 0], [34, -220], [48, -220]]); fillStroke(ctx, col, 8);
  ctx.beginPath(); ctx.moveTo(-84, 0); ctx.quadraticCurveTo(0, -126, 84, 0); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = col; ctx.stroke();
  rrect(ctx, -96, -228, 192, 26, 8); fillStroke(ctx, col, 8);
  path(ctx, [[-70, -228], [-42, -430], [42, -430], [70, -228]]); fillStroke(ctx, col, 8);
  for (let i = 0; i < 4; i++) { const y0 = -250 - i * 42, w0 = 64 - i * 6; line(ctx, -w0, y0, w0 - 8, y0 - 42, 4, 'rgba(255,255,255,.35)'); line(ctx, w0, y0, -w0 + 8, y0 - 42, 4, 'rgba(255,255,255,.35)'); }
  rrect(ctx, -58, -446, 116, 22, 8); fillStroke(ctx, col, 8);
  path(ctx, [[-46, -446], [-16, -600], [16, -600], [46, -446]]); fillStroke(ctx, col, 8);
  rrect(ctx, -26, -618, 52, 22, 8); fillStroke(ctx, col, 8);
  path(ctx, [[-12, -618], [-4, -700], [4, -700], [12, -618]]); fillStroke(ctx, col, 7);
  line(ctx, 0, -700, 0, -756, 7, INK);
  ctx.restore();
}
function drawTaj(ctx, x, baseY, s) {
  ctx.save(); ctx.translate(x, baseY); ctx.scale(s, s);
  const marble = '#fbf8f2';
  for (const mx of [-150, -118, 118, 150]) { rrect(ctx, mx - 8, -210, 16, 210, 6); fillStroke(ctx, marble, 6); circle(ctx, mx, -218, 12); fillStroke(ctx, marble, 5); }
  rrect(ctx, -120, -190, 240, 190, 6); fillStroke(ctx, marble, 7);
  ctx.save(); rrect(ctx, -120, -190, 240, 190, 6); ctx.clip(); ctx.fillStyle = 'rgba(120,140,180,.18)'; ctx.fillRect(60, -190, 80, 190); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(-34, -70); ctx.quadraticCurveTo(0, -128, 34, -70); ctx.lineTo(34, 0); ctx.closePath(); fillStroke(ctx, '#7a4b6b', 6);
  ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(-22, -64); ctx.quadraticCurveTo(0, -104, 22, -64); ctx.lineTo(22, 0); ctx.closePath(); fillStroke(ctx, '#f2b52a', 4);
  for (const sx of [-78, 78]) { ctx.beginPath(); ctx.moveTo(sx - 14, 0); ctx.lineTo(sx - 14, -62); ctx.quadraticCurveTo(sx, -96, sx + 14, -62); ctx.lineTo(sx + 14, 0); ctx.closePath(); fillStroke(ctx, '#b9c6da', 5); }
  ctx.beginPath(); ctx.moveTo(-66, -190); ctx.quadraticCurveTo(-66, -270, 0, -300); ctx.quadraticCurveTo(66, -270, 66, -190); ctx.closePath(); fillStroke(ctx, marble, 7);
  ctx.save(); ctx.beginPath(); ctx.moveTo(-66, -190); ctx.quadraticCurveTo(-66, -270, 0, -300); ctx.quadraticCurveTo(66, -270, 66, -190); ctx.closePath(); ctx.clip(); ctx.fillStyle = 'rgba(120,140,180,.2)'; ctx.fillRect(18, -310, 80, 130); ctx.restore();
  line(ctx, 0, -300, 0, -342, 5, INK); circle(ctx, 0, -354, 11); fillStroke(ctx, '#ffd23a', 5); circle(ctx, 0, -378, 7); fillStroke(ctx, '#ffd23a', 4);
  for (const dx of [-92, 92]) { ctx.beginPath(); ctx.arc(dx, -190, 24, Math.PI, 0); ctx.closePath(); fillStroke(ctx, marble, 6); }
  ctx.restore();
}
function drawOpera(ctx, x, baseY, s, t) {
  ctx.save(); ctx.translate(x, baseY); ctx.scale(s, s);
  rrect(ctx, -190, -26, 380, 34, 14); fillStroke(ctx, '#3f8fe0', 6);
  for (let i = 0; i < 3; i++) line(ctx, -150 + i * 120 + Math.sin(t * 3 + i) * 14, -8, -90 + i * 120 + Math.sin(t * 3 + i) * 14, -8, 6, 'rgba(255,255,255,.7)');
  rrect(ctx, -130, -70, 300, 40, 10); fillStroke(ctx, '#e9d9b8', 6);
  const shells = [[-100, 130, '#fbf8f2'], [10, 175, '#fff6e2'], [112, 120, '#fbf8f2']];
  for (const [sx, sh, col] of shells) {
    ctx.save(); ctx.translate(sx, -66);
    const shell = () => { ctx.beginPath(); ctx.moveTo(-96, 0); ctx.quadraticCurveTo(-88, -sh * 1.05, 6, -sh); ctx.quadraticCurveTo(96, -sh * .55, 118, 0); ctx.closePath(); };
    shell(); ctx.fillStyle = col; ctx.fill();
    ctx.save(); shell(); ctx.clip();
    ctx.strokeStyle = 'rgba(90,110,150,.35)'; ctx.lineWidth = 5; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-80 + i * 34, 0); ctx.quadraticCurveTo(-50 + i * 26, -sh * .7, 20 + i * 18, -sh * .95); ctx.stroke(); }
    ctx.fillStyle = 'rgba(60,80,130,.16)'; ctx.fillRect(50, -sh, 90, sh); ctx.restore();
    shell(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
function drawAcacia(ctx, x, baseY, s, t) {
  ctx.save(); ctx.translate(x, baseY); ctx.scale(s, s);
  circle(ctx, 76, -214, 76); ctx.fillStyle = '#ffb02e'; ctx.fill();
  ellipse(ctx, 0, -6, 150, 26); fillStroke(ctx, '#f2b52a', 6);
  path(ctx, [[-18, -10], [-8, -160], [-46, -216], [-24, -226], [2, -170], [34, -230], [54, -216], [16, -150], [22, -10]]); fillStroke(ctx, '#8a5a34', 7);
  ellipse(ctx, -52, -232, 66, 30); fillStroke(ctx, '#3f9e58', 7); ellipse(ctx, 54, -238, 72, 32); fillStroke(ctx, '#3f9e58', 7);
  ellipse(ctx, 0, -268, 98, 42); ctx.fillStyle = '#47ab61'; ctx.fill();
  ctx.save(); ellipse(ctx, 0, -268, 98, 42); ctx.clip(); ellipse(ctx, -14, -298, 74, 16); ctx.fillStyle = 'rgba(150,225,125,.7)'; ctx.fill(); ctx.fillStyle = 'rgba(10,60,30,.22)'; ctx.fillRect(-120, -256, 240, 50); ctx.restore();
  ellipse(ctx, 0, -268, 98, 42); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  for (const gx of [-110, -70, 80, 118]) { line(ctx, gx, -8, gx - 8, -28, 6, '#b8861f'); line(ctx, gx, -8, gx + 2, -32, 6, '#b8861f'); line(ctx, gx, -8, gx + 12, -24, 6, '#b8861f'); }
  ctx.restore();
}
function drawFuji(ctx, x, baseY, s, t) {
  ctx.save(); ctx.translate(x, baseY); ctx.scale(s, s);
  const mount = () => { ctx.beginPath(); ctx.moveTo(-330, 0); ctx.quadraticCurveTo(-120, -70, -70, -260); ctx.quadraticCurveTo(-50, -330, 0, -350); ctx.quadraticCurveTo(50, -330, 70, -260); ctx.quadraticCurveTo(120, -70, 330, 0); ctx.closePath(); };
  mount(); ctx.fillStyle = '#4f79d6'; ctx.fill();
  ctx.save(); mount(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.beginPath(); ctx.moveTo(-330, 0); ctx.quadraticCurveTo(-120, -70, -70, -260); ctx.lineTo(-20, -350); ctx.lineTo(-330, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(15,25,90,.22)'; ctx.beginPath(); ctx.moveTo(330, 0); ctx.quadraticCurveTo(120, -70, 70, -260); ctx.lineTo(20, -350); ctx.lineTo(330, 0); ctx.closePath(); ctx.fill();
  ctx.restore();
  mount(); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-76, -250); ctx.lineTo(-48, -224); ctx.lineTo(-30, -262); ctx.lineTo(-8, -236); ctx.lineTo(12, -280); ctx.lineTo(34, -240); ctx.lineTo(54, -262); ctx.lineTo(76, -250); ctx.quadraticCurveTo(50, -330, 0, -350); ctx.quadraticCurveTo(-50, -330, -76, -250); ctx.closePath(); fillStroke(ctx, '#fbf8f2', 8);
  ctx.restore();
}
function drawTorii(ctx, x, baseY, s) {
  ctx.save(); ctx.translate(x, baseY); ctx.scale(s, s);
  const red = '#e0392f';
  for (const px of [-92, 92]) { rrect(ctx, px - 15, -250, 30, 250, 6); fillStroke(ctx, red, 7); rrect(ctx, px - 22, -22, 44, 22, 4); fillStroke(ctx, '#2b2733', 5); }
  rrect(ctx, -130, -160, 260, 22, 6); fillStroke(ctx, red, 7);
  ctx.beginPath(); ctx.moveTo(-160, -270); ctx.quadraticCurveTo(0, -242, 160, -270); ctx.lineTo(152, -232); ctx.quadraticCurveTo(0, -208, -152, -232); ctx.closePath(); fillStroke(ctx, red, 7);
  rrect(ctx, -138, -246, 276, 20, 6); fillStroke(ctx, red, 7);
  rrect(ctx, -22, -220, 44, 46, 6); fillStroke(ctx, '#2b2733', 6); line(ctx, 0, -210, 0, -184, 5, '#ffd23a'); line(ctx, -10, -200, 10, -200, 5, '#ffd23a');
  ctx.restore();
}
function drawPine(ctx, x, baseY, s, snow = true) {
  ctx.save(); ctx.translate(x, baseY); ctx.scale(s, s);
  rrect(ctx, -12, -50, 24, 52, 5); fillStroke(ctx, '#7a4a2c', 6);
  const tiers = [[-40, -150, 78], [-84, -250, 62], [-130, -330, 46]];
  const green = ['#2f8f5b', '#349b62', '#3ea86b'];
  tiers.forEach(([by, ty, hw], i) => {
    const tier = () => { ctx.beginPath(); ctx.moveTo(-hw, by); ctx.quadraticCurveTo(-hw * .4, by - 6, 0, ty); ctx.quadraticCurveTo(hw * .4, by - 6, hw, by); ctx.closePath(); };
    tier(); ctx.fillStyle = green[i]; ctx.fill();
    ctx.save(); tier(); ctx.clip(); ctx.fillStyle = 'rgba(10,50,30,.2)'; ctx.fillRect(hw * .2, ty - 10, hw, by - ty + 20); ctx.restore();
    tier(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    if (snow) { ctx.beginPath(); ctx.moveTo(-hw * .55, ty + (by - ty) * .42); ctx.quadraticCurveTo(-hw * .25, ty + (by - ty) * .34, 0, ty + 2); ctx.quadraticCurveTo(hw * .25, ty + (by - ty) * .34, hw * .55, ty + (by - ty) * .42); ctx.quadraticCurveTo(hw * .25, ty + (by - ty) * .56, 0, ty + (by - ty) * .5); ctx.quadraticCurveTo(-hw * .25, ty + (by - ty) * .56, -hw * .55, ty + (by - ty) * .42); ctx.closePath(); fillStroke(ctx, '#fbfdff', 5); }
  });
  ctx.restore();
}
function drawCastle(ctx, x, baseY, s) {
  ctx.save(); ctx.translate(x, baseY); ctx.scale(s, s);
  const stone = '#c9b7a6';
  rrect(ctx, -130, -120, 260, 120, 4); fillStroke(ctx, stone, 7);
  for (let i = 0; i < 8; i++) { rrect(ctx, -130 + i * 33, -140, 20, 24, 3); fillStroke(ctx, stone, 5); }
  for (const [tx, th, tw] of [[-118, 240, 72], [0, 300, 84], [118, 240, 72]]) {
    rrect(ctx, tx - tw / 2, -th, tw, th, 4); fillStroke(ctx, stone, 7);
    ctx.save(); rrect(ctx, tx - tw / 2, -th, tw, th, 4); ctx.clip(); ctx.fillStyle = 'rgba(40,20,30,.18)'; ctx.fillRect(tx + tw * .15, -th, tw, th); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(tx - tw / 2, -th, tw * .25, th); ctx.restore();
    for (let i = 0; i < 3; i++) { rrect(ctx, tx - tw / 2 - 6 + i * (tw / 2.2), -th - 18, tw / 3.4, 22, 3); fillStroke(ctx, stone, 5); }
    path(ctx, [[tx - tw / 2 - 8, -th - 16], [tx + tw / 2 + 8, -th - 16], [tx, -th - 80]]); fillStroke(ctx, '#b0503c', 7);
    rrect(ctx, tx - 10, -th * .62, 20, 34, 9); fillStroke(ctx, '#3a2b33', 5);
  }
  ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(-28, -62); ctx.quadraticCurveTo(0, -104, 28, -62); ctx.lineTo(28, 0); ctx.closePath(); fillStroke(ctx, '#5a3a2a', 6);
  line(ctx, 0, -78, 0, 0, 4, INK); for (let i = 1; i < 3; i++) line(ctx, -26, -i * 24, 26, -i * 24, 4, INK);
  line(ctx, 0, -380, 0, -440, 6, INK); path(ctx, [[0, -438], [56, -424], [0, -402]]); fillStroke(ctx, '#e0392f', 5);
  ctx.restore();
}
