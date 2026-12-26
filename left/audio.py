import numpy as np, soundfile as sf
from scipy import signal

SR = 44100
DUR = 38.30
N = int(DUR * SR)
rng = np.random.default_rng(3)

def T(n): return np.arange(n) / SR

def place(buf, x, at, g=1.0):
    i = int(at * SR); j = min(len(buf), i + len(x))
    if i < 0 or i >= len(buf): return
    buf[i:j] += x[:j - i] * g

def bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [lo / (SR / 2), min(hi / (SR / 2), .99)], 'band'); return signal.lfilter(b, a, x)
def lp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'low'); return signal.lfilter(b, a, x)
def hp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'high'); return signal.lfilter(b, a, x)
def midi(m): return 440 * 2 ** ((m - 69) / 12)

# ---------------- SFX ----------------
def whoosh(dur=.4, up=True):
    n = int(dur * SR); x = rng.standard_normal(n); t = T(n)
    lo, hi = bp(x, 250, 1200), bp(x, 1500, 6000); k = np.linspace(0, 1, n) if up else np.linspace(1, 0, n)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5
    return (lo * (1 - k) + hi * k) * e * 1.5

def thud(f0=70, dur=.35, g=1):
    n = int(dur * SR); t = T(n); f = f0 * (1 + 1.5 * np.exp(-t * 30))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12)
    x += lp(rng.standard_normal(n), 900) * np.exp(-t * 40) * .6
    return x * g

def pop(f=600):
    n = int(.12 * SR); t = T(n); fr = f * (1 + 2 * t * 10)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 40)

def boing(f=220, dur=.42):
    n = int(dur * SR); t = T(n); fr = f * (1 + .35 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 3)) * (1 + t)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 5) * .6

def chime(f=1760, dur=.8):
    n = int(dur * SR); t = T(n)
    return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.01 * t) + .3 * np.sin(2 * np.pi * f * 3 * t)) * np.exp(-t * 6) * np.minimum(1, t / .003) * .5

def sparkle_sfx():
    out = np.zeros(int(.7 * SR))
    for i, f in enumerate([2093, 2637, 3136, 4186]):
        place(out, chime(f, .5) * .5, i * .05)
    return out

def tick():
    n = int(.04 * SR); t = T(n)
    return hp(rng.standard_normal(n), 3000) * np.exp(-t * 200) * .6 + np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 150) * .3

def riser(dur=.32):
    n = int(dur * SR); t = T(n)
    f = 260 * (2 ** (t / dur * 1.8))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .25 + bp(rng.standard_normal(n), 900, 5000) * .25 * (t / dur)
    return x * (t / dur) ** 2

def clang(f0=520, dur=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for k, (r, a, d) in enumerate([(1, 1, 5), (2.76, .6, 7), (5.4, .4, 10), (8.9, .25, 14), (1.5, .5, 6)]):
        x += a * np.sin(2 * np.pi * f0 * r * t + k) * np.exp(-t * d)
    x += hp(rng.standard_normal(n), 2000) * np.exp(-t * 60) * .8
    return x * .5 + thud(90, dur, .7)[:n]

def reed(m, dur=.22, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m); ph = (f * t) % 1
    x = lp(np.sign(np.sin(2 * np.pi * ph)) * .6 + (2 * ph - 1) * .4, 900)
    return x * np.minimum(1, t / .015) * np.exp(-t * 6) * np.minimum(1, (dur - t) / .03) * .5 * g

def whistle(dur=.6):
    n = int(dur * SR); t = T(n); e = np.minimum(1, t / .04) * np.minimum(1, (dur - t) / .08)
    x = np.zeros(n)
    for f in (540, 672, 810):
        vib = 1 + .012 * np.sin(2 * np.pi * 6.5 * t + f)
        x += np.sin(2 * np.pi * np.cumsum(f * vib) / SR)
    x = x / 3 + bp(rng.standard_normal(n), 600, 3000) * .22
    return x * e * .55

def chuff():
    n = int(.16 * SR); t = T(n)
    return lp(rng.standard_normal(n), 750) * np.exp(-t * 26) * .8 + bp(rng.standard_normal(n), 300, 1500) * np.exp(-t * 45) * .4

def snap():
    n = int(.1 * SR); t = T(n)
    return bp(rng.standard_normal(n), 1400, 4200) * np.exp(-t * 80) * .8

# ---------------- music building blocks ----------------
_plk = {}
def pluck(f, dur=.45):
    k = (round(f, 2), round(dur, 2))
    if k not in _plk:
        n = int(dur * SR); t = T(n); x = np.zeros(n)
        for h, a, d in [(1, 1.0, 5), (2, .45, 7.5), (3, .22, 10), (4, .1, 13), (5, .05, 17), (6, .025, 22)]:
            x += a * np.sin(2 * np.pi * f * h * t + h * .3) * np.exp(-t * d)
        x *= np.minimum(1, t / .003)
        x += hp(rng.standard_normal(n), 2500) * np.exp(-t * 180) * .12
        _plk[k] = x / (np.max(np.abs(x)) + 1e-9)
    return _plk[k]

def glock(m, dur=1.1):
    n = int(dur * SR); t = T(n); f = midi(m)
    x = (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + .15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 12))
    return x * np.exp(-t * 3.5) * np.minimum(1, t / .002) * .5

def pad(ms, dur, g=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for m in ms:
        for d in (-.004, 0, .005):
            ph = (midi(m) * (1 + d) * t + .3 * np.sin(2 * np.pi * 4.5 * t + m)) % 1
            x += 2 * ph - 1
    x = lp(x / (len(ms) * 3), 1000)
    e = np.minimum(1, t / .25) * np.minimum(1, (dur - t) / .3)
    return x * e * g

# ---------------- bright bouncy underscore (C major, 100 bpm) ----------------
music = np.zeros(N)
BEAT = .30
BAR = 4 * BEAT
prog = [
    (36, (60, 64, 67)),  # C
    (43, (59, 62, 67)),  # G
    (45, (57, 60, 64)),  # Am
    (41, (57, 60, 65)),  # F
    (36, (60, 64, 67)),  # C
    (43, (59, 62, 67)),  # G
    (41, (57, 60, 65)),  # F
    (43, (59, 62, 67)),  # G
]
melody = [
    [76, 79, 84, 79, 76, None, 79, None],
    [74, 79, 83, 79, 74, None, 79, None],
    [76, 81, 84, 81, 76, None, 81, None],
    [77, 81, 84, 81, 77, None, 84, None],
    [79, 84, 88, 84, 79, None, 76, None],
    [74, 79, 86, 83, 79, None, 74, None],
    [81, 84, 89, 84, 81, None, 77, None],
    [83, 86, 88, 86, 83, None, 79, None],
]

def play_bar(t0, pi, g=1.0, glock_on=True, full=True):
    root, ch = prog[pi % 8]
    mel = melody[pi % 8]
    # bass on 1 and 3 + pickup
    place(music, pluck(midi(root), .55), t0, .55 * g)
    place(music, pluck(midi(root + 7), .45), t0 + 2 * BEAT, .42 * g)
    place(music, pluck(midi(root), .4), t0 + 3.5 * BEAT, .26 * g)
    # ukulele strums: down on beats, light up-strums on offbeats
    for bt in range(4):
        gg = .27 if bt % 2 == 0 else .23
        for k, m in enumerate(ch):
            tt = t0 + bt * BEAT + k * .015
            place(music, pluck(midi(m), .42), tt, gg * g)
    for bt in (0.5, 1.5, 2.5, 3.5):
        for k, m in enumerate(reversed(ch)):
            place(music, pluck(midi(m), .28), t0 + bt * BEAT + k * .012, .12 * g)
    # soft kick + snap groove
    if full:
        for bt in (0, 2): place(music, thud(95, .18, .5), t0 + bt * BEAT, .36 * g)
        for bt in (1, 3): place(music, snap(), t0 + bt * BEAT, .16 * g)
    # shaker 8ths
    for i in range(8):
        place(music, tick(), t0 + i * BEAT / 2, (.055 if i % 2 else .075) * g)
    # glock melody
    if glock_on:
        for i, m in enumerate(mel):
            if m is not None:
                place(music, glock(m, 1.0), t0 + i * BEAT / 2, .22 * g)
    # pad underneath
    place(music, pad((ch[0], ch[1], ch[2]), BAR + .15, .085 * g), t0)

t0 = 0.0; pi = 0
while t0 < 37.14:
    in_mystery = 28.55 <= t0 < 30.6
    near_pause = 30.6 <= t0 < 32.05
    if not in_mystery and not near_pause:
        gsec = 1.0; glock_on = True; full = True
        if 11.8 <= t0 < 13.8:
            gsec = .82; glock_on = False
        if 27.06 <= t0 < 28.4:
            gsec = .9
        play_bar(t0, pi, gsec, glock_on, full)
        pi += 1
    t0 += BAR

# midnight mystery section (28.66 - 30.6): low pad + sparse bell
place(music, pad((45, 52, 57, 60), 1.95, .2), 28.66, 1.0)
place(music, pluck(midi(45), .7), 28.66, .36)
for tt, m in [(28.9, 76), (29.5, 81), (30.0, 84)]:
    place(music, glock(m, 1.2), tt, .2)

# pickup when Sweden's traffic switches (32.02)
for k, m in enumerate((60, 64, 67, 72)):
    place(music, pluck(midi(m), .6), 32.02 + k * .012, .3)
place(music, pluck(midi(36), .6), 32.02, .5)
place(music, thud(95, .2, .6), 32.02, .4)

# final title hit at 37.15
place(music, pluck(midi(36), .9), 37.15, .62)
for k, m in enumerate((60, 64, 67, 72)): place(music, pluck(midi(m), 1.1), 37.15 + k * .012, .3)
place(music, pad((48, 55, 60, 64, 67, 72), 1.1, .32), 37.15, 1.0)
for k, m in enumerate([72, 76, 79, 84, 88, 91, 96]):
    place(music, glock(m, 1.2), 37.15 + k * .055, .27 - k * .015)
for k, m in enumerate((72, 76, 79, 84)):
    place(music, pluck(midi(m), .8), 37.15, .22)

music = lp(music, 6500)

# gate: cut music during "traffic stopped" and just before the 1967 reveal
tt = T(N)
gate = np.ones(N)
for (a, b, fa, fb) in [(28.27, 28.65, .08, .06), (30.62, 32.04, .08, .05)]:
    gate[int(a * SR):int(b * SR)] = 0
    i0, i1 = int((a - fa) * SR), int(a * SR); gate[i0:i1] = np.minimum(gate[i0:i1], np.linspace(1, 0, i1 - i0))
    i0, i1 = int(b * SR), int((b + fb) * SR); gate[i0:i1] = np.minimum(gate[i0:i1], np.linspace(0, 1, i1 - i0))
music *= gate

# ---------------- SFX timeline ----------------
sfx = np.zeros(N)

# whip whoosh on every shot cut
cuts = [1.55, 3.25, 4.75, 5.95, 7.80, 9.70, 11.80, 13.80, 15.55, 17.70, 20.10, 23.05, 24.10, 27.05, 28.55, 30.55, 32.55, 34.20, 35.15]
for k, tb in enumerate(cuts):
    place(sfx, whoosh(.40, up=(k % 2 == 0)), tb - .19, .32 if k % 4 else .36)

# shot 1 — run in, hop into the cab, land jingle
for i in range(8): place(sfx, thud(150 + (i % 2) * 20, .06, .26), .05 + i * .09)
place(sfx, whoosh(.3, True), .78, .24)
place(sfx, thud(100, .24, .5), 1.24)
place(sfx, sparkle_sfx(), 1.27, .34)

# shot 2 — steering wheel + "wrong side?"
place(sfx, pop(520), 1.60, .4)
place(sfx, pop(600), 2.41, .42); place(sfx, boing(300, .32), 2.42, .3)
place(sfx, pop(760), 2.44, .42); place(sfx, chime(1568, .55), 2.47, .25); place(sfx, sparkle_sfx(), 2.50, .24)
place(sfx, thud(120, .18, .35), 2.46)

# shot 3 — keep left board + check
place(sfx, pop(560), 3.36, .38)
place(sfx, chime(1568, .6), 3.78, .28); place(sfx, sparkle_sfx(), 3.80, .30)

# shot 4 — 1/3 of the world
place(sfx, pop(480), 4.85, .42); place(sfx, boing(250, .4), 4.86, .28)
place(sfx, chime(1760, .7), 5.42, .30); place(sfx, sparkle_sfx(), 5.44, .34)

# shot 5 — years roll back
for i in range(15): place(sfx, tick(), 6.05 + i * .075, .2 * (1 - i / 19))
place(sfx, pop(520), 6.42, .4)
place(sfx, pop(620), 6.84, .36); place(sfx, pop(680), 7.19, .36); place(sfx, sparkle_sfx(), 7.22, .26)
place(sfx, whoosh(.35, False), 5.97, .18)

# shot 6 — one theory, keep left, check + soft hoof clops
place(sfx, pop(560), 7.86, .38)
place(sfx, pop(600), 8.82, .36)
place(sfx, chime(1568, .6), 9.14, .28); place(sfx, sparkle_sfx(), 9.16, .30)
for i in range(26):
    th = 7.9 + i * .16
    if th < 11.36: place(sfx, thud(175 + (i % 2) * 45, .045, .13), th, 1.0)

# shot 7 — sword arm, CLANG!
place(sfx, pop(520), 9.99, .32)
place(sfx, riser(.3), 10.92, .26)
place(sfx, clang(520, 1.1), 11.22, .52)
place(sfx, thud(70, .4, .6), 11.22)
place(sfx, sparkle_sfx(), 11.26, .30)

# shot 8 — historians "not sure"
place(sfx, pop(420), 12.40, .38); place(sfx, boing(220, .3), 12.42, .24)
place(sfx, pop(540), 12.64, .40)
place(sfx, reed(67, .22), 12.74, .22); place(sfx, reed(66, .3), 13.00, .22); place(sfx, reed(64, .42), 13.28, .24)

# shot 9 — British Empire map
place(sfx, pop(540), 13.86, .38); place(sfx, pop(600), 14.14, .34); place(sfx, sparkle_sfx(), 14.22, .26)
place(sfx, chime(1318, .45), 14.76, .20); place(sfx, chime(1568, .45), 14.94, .20); place(sfx, chime(1760, .45), 15.10, .20)
place(sfx, sparkle_sfx(), 15.14, .22)

# shot 10 — India, Australia, East Africa cards
for k, tm in enumerate((15.58, 16.04, 16.80)): place(sfx, pop(480 + k * 70), tm, .40)
for k, tm in enumerate((15.90, 16.36, 17.12)):
    place(sfx, chime([1568, 1760, 2093][k], .55), tm, .26); place(sfx, sparkle_sfx(), tm + .02, .24)

# shot 11 — Japan
place(sfx, pop(560), 17.76, .38)
place(sfx, pop(520), 18.32, .36); place(sfx, boing(300, .3), 18.34, .22)
place(sfx, pop(620), 18.40, .40); place(sfx, thud(110, .16, .35), 18.42)
place(sfx, pop(560), 19.06, .38)
place(sfx, chime(1760, .65), 19.34, .28); place(sfx, sparkle_sfx(), 19.36, .32)

# shot 12 — 1872 railway, steam train
place(sfx, whistle(.7), 20.44, .50)
for i in range(30): place(sfx, chuff(), 20.25 + i * .09, .12)
place(sfx, pop(480), 20.60, .42); place(sfx, boing(260, .34), 20.62, .24)
place(sfx, pop(620), 21.62, .38); place(sfx, sparkle_sfx(), 21.66, .26)
place(sfx, whistle(.5), 22.46, .32)

# shot 13 — France goes right
place(sfx, pop(560), 23.10, .38)
place(sfx, pop(600), 23.29, .38); place(sfx, chime(1318, .4), 23.34, .20)

# shot 14 — America's first turnpike, 1792
place(sfx, pop(540), 24.52, .38)
place(sfx, pop(600), 24.82, .38); place(sfx, chime(1318, .4), 24.86, .20)
place(sfx, pop(480), 25.48, .42); place(sfx, boing(250, .36), 25.50, .24)
place(sfx, sparkle_sfx(), 25.56, .26)

# shot 15 — Sweden, the odd one out
place(sfx, pop(560), 27.10, .38)
place(sfx, pop(580), 27.56, .34)
place(sfx, pop(640), 27.82, .40); place(sfx, boing(280, .3), 27.84, .22)
place(sfx, pop(700), 28.08, .40); place(sfx, chime(1480, .5), 28.10, .24)

# shot 16 — 3 September 1967, 4:50 am
place(sfx, pop(540), 28.65, .40); place(sfx, boing(260, .32), 28.66, .24)
for i in range(6): place(sfx, tick(), 29.18 + i * .06, .14)
place(sfx, pop(560), 29.48, .40)
place(sfx, pop(620), 29.70, .36); place(sfx, chime(1568, .5), 29.72, .22)
place(sfx, pop(600), 29.98, .38)
for tt in (29.10, 29.60, 30.10, 30.28): place(sfx, tick(), tt, .16)
place(sfx, riser(.45), 30.08, .24)

# shot 17 — traffic stops, slides across, switches sides
place(sfx, pop(480), 30.66, .40); place(sfx, thud(105, .22, .4), 30.68)
for tt in (30.85, 31.05): place(sfx, tick(), tt, .14)
place(sfx, whoosh(.58, True), 31.30, .46)
place(sfx, thud(90, .24, .5), 31.88)
place(sfx, pop(620), 31.72, .4); place(sfx, chime(1568, .5), 31.74, .25); place(sfx, sparkle_sfx(), 31.76, .30)
place(sfx, pop(560), 32.12, .36)

# shot 18 — it worked!
place(sfx, pop(600), 32.77, .42); place(sfx, pop(700), 32.90, .38)
place(sfx, chime(1760, .65), 32.86, .28); place(sfx, sparkle_sfx(), 32.90, .34)
place(sfx, pop(560), 33.14, .34)

# shot 19 — Britain & Japan both left
place(sfx, pop(560), 34.26, .38); place(sfx, pop(620), 34.32, .38)
place(sfx, pop(560), 34.52, .30)
place(sfx, chime(1568, .55), 34.68, .26); place(sfx, sparkle_sfx(), 34.70, .28)
place(sfx, chime(1760, .55), 34.76, .26); place(sfx, sparkle_sfx(), 34.78, .28)

# shot 20 — habit loop, older than the engine, old habits
place(sfx, pop(520), 35.48, .40); place(sfx, boing(280, .38), 35.50, .24)
place(sfx, tick(), 35.72, .16); place(sfx, tick(), 36.02, .16); place(sfx, tick(), 36.32, .16)
place(sfx, pop(600), 36.67, .38); place(sfx, chime(1318, .5), 36.70, .22)
place(sfx, riser(.72), 36.44, .32)
# title hit
place(sfx, thud(62, .6, .95), 37.15, .72)
place(sfx, hp(rng.standard_normal(int(.24 * SR)), 1000) * np.exp(-T(int(.24 * SR)) * 28) * .36, 37.15)
place(sfx, chime(1046, 1.2) * .6, 37.17, .36)
for i, f in enumerate((2093, 2637, 3136, 4186)): place(sfx, chime(f, .5) * .5, 37.18 + i * .04, .40)
for i in range(8):
    place(sfx, pop(560 + i * 40), 37.22 + i * .07, .22 - i * .018)
    place(sfx, tick(), 37.21 + i * .075, .15)
place(sfx, sparkle_sfx(), 37.58, .34)

# ---------------- VO + mix ----------------
vo, vsr = sf.read('audio/vo.wav')
if vo.ndim > 1: vo = vo.mean(1)
vo = signal.resample_poly(vo, SR, vsr)
vo = hp(vo, 90)
envv = np.abs(signal.hilbert(vo)); envv = lp(envv, 20)
gain = np.where(envv > .08, (.08 / np.maximum(envv, 1e-6)) ** .42, 1.0); vo = vo * gain
vo = vo / np.max(np.abs(vo)) * .92
VO = np.zeros(N); VO[:min(N, len(vo))] = vo[:N]
venv = lp(np.abs(VO), 6); vtrack = np.clip(venv / .05, 0, 1)
duck = 1 - .55 * vtrack

# subtle stereo widening for music only
sh = int(.010 * SR)
mL = music.copy(); mR = music.copy()
mR[sh:] = .55 * music[sh:] + .45 * music[:-sh]

mixL = VO * 1.12 + mL * .40 * duck + sfx * .70
mixR = VO * 1.12 + mR * .40 * duck + sfx * .70
out = np.stack([mixL, mixR], 1)

# gentle fade-in / fade-out
fade = np.ones(N)
fi = int(.03 * SR); fade[:fi] = np.linspace(0, 1, fi)
fo = int(.5 * SR); fade[-fo:] = np.linspace(1, 0, fo)
out *= fade[:, None]
# soft-knee bus limiter: lifts average loudness, tames transient peaks
raw_pk = float(np.max(np.abs(out)))
drive = 1.65
out = np.tanh(out * drive) / drive
pk = float(np.max(np.abs(out))); out = out / pk * .89
sf.write('audio/mix.wav', out, SR)

def rms_db(x): return round(float(20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)), 2)
print('done', out.shape, 'dur', round(len(out) / SR, 3), 'raw_pk', round(raw_pk, 3), 'rms', rms_db(out))
print('VO rms', rms_db(VO * 1.12), 'music rms', rms_db(music * .40 * duck), 'sfx rms', rms_db(sfx * .70), 'max sfx', round(float(np.max(np.abs(sfx * .70))), 2))
