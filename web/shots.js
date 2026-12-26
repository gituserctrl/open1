const SHOTS = [];
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
const walkArms = (t, sp = 9, amp = .6) => ({ L: [.3 - Math.sin(t * sp) * amp, -.3], R: [.3 + Math.sin(t * sp) * amp, -.3] });

// A — a sunny hill: run in and wave hello (0.0 to 1.6 s)
SHOTS.push({ start: 0, end: 1.6, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 935 + hh[1] - lt * 14, z: 1.0 + lt * .055, r: Math.sin(t * .5) * .006 };
  applyCam(ctx, cam, .05); drawSky(ctx, '#3aa8ee', '#dcf5ff', -300, 1200);
  applyCam(ctx, cam, .08); drawSun(ctx, 835, 345, 96, t, 1.1);
  applyCam(ctx, cam, .16);
  drawCloud(ctx, 165 + t * 10, 400, 95, 2); drawCloud(ctx, 885 - t * 7, 625, 70, 5, .95); drawCloud(ctx, 70 + t * 6, 720, 55, 8, .85);
  applyCam(ctx, cam, .4); drawHill(ctx, 1065, 46, 1.4, '#95de88');
  applyCam(ctx, cam, .7); drawHill(ctx, 1185, 40, 3.2, '#6ecb6b');
  applyCam(ctx, cam, 1); drawHill(ctx, 1310, 42, .8, '#4fbc5e');
  const gy = x => hillY(x, 1310, 42, .8);

  // flowers on the front hill
  drawFlower(ctx, 158, gy(158) + 6, 1.12, '#ff7da8', t, 1);
  drawFlower(ctx, 842, gy(842) + 6, 1.0, '#ffd23a', t, 2);
  drawFlower(ctx, 965, gy(965) + 8, 1.15, '#9a6be8', t, 3);
  drawFlower(ctx, 46, gy(46) + 8, .92, '#ff6a5a', t, 4);

  const stopT = .72;
  const rx = lt < stopT ? lerp(95, 505, easeOut(clamp(lt / stopT))) : 505 + Math.sin((lt - stopT) * 14) * 13 * Math.exp(-(lt - stopT) * 8);
  const ground = gy(rx) + 8;
  const running = lt < stopT;
  const wt = lt - stopT;
  const waving = wt > .1;
  let legs, arms, face, lean, bob = 0;
  if (running) {
    legs = walkLegs(lt, 17, .8);
    arms = walkArms(lt, 17, .85);
    face = { eyes: 'normal', look: [.5, 0], mouth: 'grin', browOne: -1 };
    lean = .16;
  } else {
    const wv = Math.sin((wt - .1) * 13);
    legs = { L: [.12 + Math.sin(wt * 10) * .02, -.05], R: [.12, -.05] };
    arms = { L: [.45, -.5], R: waving ? [2.5 + wv * .34, .3 + wv * .08] : [.9, -.4] };
    face = { eyes: waving ? 'happy' : 'wide', mouth: 'grin', browOne: -1 };
    lean = Math.sin(wt * 9) * .025 * Math.exp(-wt * 3);
    bob = -Math.abs(Math.sin(Math.max(0, wt - .05) * 5.4)) * .06 * clamp((wt - .05) * 4);
  }

  // little dust puffs behind the running feet
  for (let i = 0; i < 4; i++) {
    const t0 = .04 + i * .16, age = lt - t0;
    if (age > 0 && age < .42) {
      const a = clamp(1 - age / .42);
      const px = 95 + i * 100 - age * 95;
      puff(ctx, px, gy(px) - 20 - age * 28, 24 + age * 58, t, '#f4f0e6', 3 + i, a * .92);
    }
  }
  if (wt > 0 && wt < .32) puff(ctx, rx - 120, ground - 22, 34 + wt * 80, t, '#f4f0e6', 9, clamp(1 - wt / .32));

  drawStick(ctx, {
    x: rx, y: ground, s: 430, cols: PAL.red, hat: 'bandana', hatCol: '#f2b52a', dotCol: '#fff',
    legs, arms, face, lean, bob, headTilt: waving ? Math.sin(wt * 5) * .05 : -.04,
  });

  // sparkle around the waving hand
  if (waving) {
    const sa = clamp((wt - .12) * 5);
    const tw = .55 + .45 * Math.sin(t * 9);
    sparkle(ctx, rx + 165, ground - 480, 42 * sa * (.7 + tw * .3), sa);
    sparkle(ctx, rx + 250, ground - 390, 28 * sa * (.6 + (1 - tw) * .4), sa);
    sparkle(ctx, rx - 130, ground - 440, 24 * sa * (.6 + tw * .4), sa * .9);
  }
} });

// B — hand-drawn globe with greetings around it (1.6 to 3.2 s)
SHOTS.push({ start: 1.6, end: 3.2, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 940 + hh[1] - lt * 10, z: 1.0 + lt * .07, r: Math.sin(t * .45) * .007 };
  applyCam(ctx, cam, .05); drawSky(ctx, '#2d98e6', '#e8f7ff', -300, 1200);
  applyCam(ctx, cam, .1); drawSun(ctx, 170, 330, 82, t, 1.05);
  applyCam(ctx, cam, .17);
  drawCloud(ctx, 830 + t * 8, 350, 86, 4); drawCloud(ctx, 175 + t * 5, 650, 62, 9, .9); drawCloud(ctx, 990 + t * 4, 760, 52, 6, .85);

  applyCam(ctx, cam, 1);
  // clouds carrying the globe
  drawCloud(ctx, 245, 1570, 140, 11, .96); drawCloud(ctx, 885, 1600, 118, 12, .94);
  const bx = 520, by = 1105 + Math.sin(t * 1.9) * 12;
  drawGlobe(ctx, bx, by, 282, .06 + lt * .30, t);

  // twinkles around the globe
  const tw = [[140, 1055, 30, 0], [925, 965, 36, 1.7], [905, 1400, 26, 3.1], [125, 1350, 24, 4.4]];
  for (const [x, y, r, ph] of tw) sparkle(ctx, x, y, r, .45 + .45 * Math.sin(t * 6 + ph));

  // figure standing on top of the world
  const sp = kf(lt, [[.06, 0], [.34, 1, backOut]]);
  if (sp > 0.01) {
    const wv = Math.sin(t * 12) * .34;
    drawStick(ctx, {
      x: bx, y: by - 282 + 16, s: 250 * sp, cols: PAL.red, hat: 'bandana', hatCol: '#f2b52a', dotCol: '#fff',
      legs: { L: [.12, -.05], R: [.12, -.05] },
      arms: { L: [.4, -.35], R: [2.48 + wv, .3 + wv * .1] },
      face: { eyes: 'happy', mouth: 'grin', browOne: -1 }, headTilt: Math.sin(t * 2.1) * .05, shadow: false,
      bob: -Math.abs(Math.sin((lt - .05) * 4.2)) * .045,
    });
  }

  // greetings popping up around the globe
  const b1 = kf(lt, [[.34, 0], [.58, 1, backOut]]);
  const b2 = kf(lt, [[.62, 0], [.86, 1, backOut]]);
  const b3 = kf(lt, [[.90, 0], [1.14, 1, backOut]]);
  drawBubble(ctx, 238, 830, 200, 96, 'hola', b1, 34, 48);
  drawBubble(ctx, 818, 755, 268, 96, 'bonjour', b2, -40, 48);
  drawBubble(ctx, 808, 1255, 200, 92, 'ciao', b3, -36, 40);
} });

// C — big hello world title with confetti and three friends (3.2 to 5.0 s)
SHOTS.push({ start: 3.2, end: 5.0, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const ts = lt - .22;
  const sk = ts > 0 ? shake(ts, 22 * Math.exp(-ts * 10), 2.2, 4) : [0, 0];
  const cam = { x: 540 + hh[0] + sk[0], y: 945 + hh[1] + sk[1] - lt * 10, z: kf(lt, [[0, 1.0], [.22, 1.0], [.36, 1.045, easeOut], [.85, 1.0], [1.8, 1.05]]), r: Math.sin(t * .5) * .005 };
  applyCam(ctx, cam, .05); drawSky(ctx, '#36a3eb', '#e4f6ff', -300, 1200);
  applyCam(ctx, cam, .09); drawSun(ctx, 855, 315, 84, t, 1.05);
  applyCam(ctx, cam, .16);
  drawCloud(ctx, 150 + t * 8, 365, 86, 2); drawCloud(ctx, 900 - t * 6, 600, 68, 5, .95);

  applyCam(ctx, cam, .45); drawHill(ctx, 1380, 40, 1.3, '#95de88');
  applyCam(ctx, cam, 1); drawHill(ctx, 1470, 30, 2.1, '#4fbc5e');
  const gy = x => hillY(x, 1470, 30, 2.1) + 8;
  drawFlower(ctx, 105, gy(105) + 4, 1.05, '#ff7da8', t, 1);
  drawFlower(ctx, 372, gy(372) + 2, .86, '#ffd23a', t, 2);
  drawFlower(ctx, 706, gy(706) + 2, .86, '#9a6be8', t, 3);
  drawFlower(ctx, 975, gy(975) + 4, 1.05, '#ff6a5a', t, 4);

  if (ts > 0) {
    // sunburst behind the title
    const bp = clamp(ts / .28);
    const bs = backOut(bp);
    sunburst(ctx, 540, 835, 400 * Math.max(.02, bs), .1 + ts * .22, 14, '#ffd23a');
    // title slams in
    const t1 = kf(ts, [[0, 0], [.16, 1, backOut]]);
    const t2 = kf(ts - .05, [[0, 0], [.16, 1, backOut]]);
    if (ts > 0) titleLine(ctx, 'hello', 540, 735, 188, lerp(2.4, 1, t1), '#ffffff');
    if (ts > .05) titleLine(ctx, 'world!', 540, 928, 205, lerp(2.4, 1, t2), '#ffe14d');
    drawConfetti(ctx, ts - .02, 540, 840);
  }

  // three friends pop up and wave
  const figs = [
    { x: 215, cols: PAL.blue, hat: 'sailor', pop: .42, ph: 0 },
    { x: 540, cols: PAL.red, hat: 'bandana', hatCol: '#f2b52a', dotCol: '#fff', pop: .56, ph: 1.3 },
    { x: 865, cols: PAL.yellow, hat: 'captain', pop: .70, ph: 2.4 },
  ];
  for (const f of figs) {
    const sp = kf(lt, [[f.pop, 0], [f.pop + .22, 1, backOut]]);
    if (sp <= 0.01) continue;
    const wv = Math.sin(t * 11 + f.ph) * .34;
    const hop = -Math.abs(Math.sin((lt - f.pop) * 5.6 + f.ph * .4)) * .055 * clamp((lt - f.pop) / .2);
    drawStick(ctx, {
      x: f.x, y: gy(f.x), s: 300 * sp, cols: f.cols, hat: f.hat, hatCol: f.hatCol, dotCol: f.dotCol,
      legs: { L: [.12, -.05], R: [.12, -.05] },
      arms: { L: [.36, -.3], R: [2.5 + wv, .3 + wv * .1] },
      face: { eyes: 'happy', mouth: 'grin', browOne: -1 },
      headTilt: Math.sin(t * 2.4 + f.ph) * .05, bob: hop,
    });
  }

  // final twinkles
  if (ts > .25) {
    const tw = [[175, 585, 34, 0], [920, 590, 38, 1.6], [155, 1015, 26, 3.0], [935, 1065, 28, 4.3]];
    for (const [x, y, r, ph] of tw) sparkle(ctx, x, y, r, (.4 + .5 * Math.sin(t * 7 + ph)) * clamp((ts - .25) * 4));
  }

  screenFlash(ctx, ts > 0 ? Math.max(0, 1 - ts / .22) * .85 : 0);
} });
