import numpy as np, soundfile as sf
from scipy import signal

SR = 44100
DUR = 5.0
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

sfx = np.zeros(N)
# whip transitions between the three setups
for wb in (1.6, 3.2): place(sfx, whoosh(.4), wb - .22, .36)
# A — run steps, stop, wave sparkle
for i in range(6): place(sfx, thud(150 + (i % 2) * 20, .07, .26), .02 + i * .115)
place(sfx, thud(85, .3, .5), .74)
place(sfx, sparkle_sfx(), .92, .34)
# B — figure pop, greeting bubbles, twinkle
place(sfx, pop(520), 1.78, .4); place(sfx, boing(280, .34), 1.8, .28)
place(sfx, pop(540), 1.94, .42); place(sfx, chime(1568, .5) * .5, 1.95, .3)
place(sfx, pop(640), 2.22, .42); place(sfx, chime(1760, .5) * .5, 2.23, .3)
place(sfx, pop(760), 2.50, .42); place(sfx, chime(2093, .5) * .5, 2.51, .3)
for i in range(8): place(sfx, tick(), 1.72 + i * .18, .16)
# C — rise, big impact, friends pop, final sparkle
place(sfx, riser(.36), 3.06, .4)
place(sfx, thud(58, .6, .95), 3.42)
place(sfx, hp(rng.standard_normal(int(.22 * SR)), 1000) * np.exp(-T(int(.22 * SR)) * 30) * .38, 3.42)
place(sfx, chime(1046, 1.2) * .6, 3.44, .4)
place(sfx, sparkle_sfx(), 3.46, .32)
for i, f in enumerate((620, 700, 800)):
    tt = 3.62 + i * .14
    place(sfx, pop(f), tt, .42); place(sfx, boing(250 + i * 40, .32), tt + .01, .26)
place(sfx, sparkle_sfx(), 4.25, .4)
for i in range(11): place(sfx, tick(), 3.5 + i * .08, .13)

# ---------------- bright ukulele + glock underscore (C major, 100 bpm) ----------------
music = np.zeros(N)
BEAT = .30

def midi(m): return 440 * 2 ** ((m - 69) / 12)

def pluck(f, dur=.5):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for h, a, d in [(1, 1.0, 5), (2, .42, 7.5), (3, .2, 10), (4, .09, 13), (5, .04, 17)]:
        x += a * np.sin(2 * np.pi * f * h * t + h * .3) * np.exp(-t * d)
    x *= np.minimum(1, t / .003)
    x += hp(rng.standard_normal(n), 2500) * np.exp(-t * 180) * .1
    return x

def glock(m, dur=1.1):
    n = int(dur * SR); t = T(n); f = midi(m)
    x = (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + .15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 12))
    return x * np.exp(-t * 3.5) * np.minimum(1, t / .002) * .5

chords = [(48, (60, 64, 67)), (43, (59, 62, 67)), (45, (60, 64, 69)), (41, (60, 65, 69))]
melody = [
    72, 76, 79, 76,  # C
    74, 79, 83, 79,  # G
    72, 76, 81, 76,  # Am
    72, 77, 81, 77,  # F
]
bar = 4 * BEAT
for b in range(4):
    t0 = b * bar
    if t0 >= DUR: break
    root, ch = chords[b]
    # bass on 1 and 3
    for bt, g in ((0, .55), (2, .42)):
        place(music, pluck(midi(root), .6), t0 + bt * BEAT, g)
    # little strums on every beat, up-strum offbeat on 2 and 4
    for bt in range(4):
        g = .3 if bt % 2 == 0 else .24
        for k, m in enumerate(ch):
            tt = t0 + bt * BEAT + k * .016
            if tt < DUR: place(music, pluck(midi(m), .45), tt, g)
    for bt in (1.5, 3.5):
        tt = t0 + bt * BEAT
        if tt < DUR:
            for k, m in enumerate(reversed(ch)):
                place(music, pluck(midi(m), .32), tt + k * .012, .16)
    # glock melody
    for bt in range(4):
        m = melody[b * 4 + bt]
        tt = t0 + bt * BEAT
        if tt < DUR: place(music, glock(m, 1.0), tt, .24)
    # soft shaker ticks
    for bt in range(8):
        tt = t0 + bt * BEAT / 2
        if tt < DUR: place(music, tick(), tt, .07)
music = lp(music, 6500)

# gentle fade-in/out on music
tt = T(N)
music *= np.minimum(1, tt / .04) * np.minimum(1, (DUR - tt) / .5)

# ---------------- VO + mix ----------------
vo, vsr = sf.read('audio/vo.wav')
if vo.ndim > 1: vo = vo.mean(1)
vo = signal.resample_poly(vo, SR, vsr)
vo = hp(vo, 90)
envv = np.abs(signal.hilbert(vo)); envv = lp(envv, 20)
gain = np.where(envv > .15, (.15 / np.maximum(envv, 1e-6)) ** .4, 1.0); vo = vo * gain
vo = vo / np.max(np.abs(vo)) * .9
VO = np.zeros(N); VO[:min(N, len(vo))] = vo[:N]
venv = lp(np.abs(VO), 6); vtrack = np.clip(venv / .05, 0, 1)
duck = 1 - .55 * vtrack
L = VO * 1.0 + music * .3 * duck + sfx * .6
out = np.stack([L, L.copy()], 1)
fade = np.ones(N); fl = int(.35 * SR); fade[-fl:] = np.linspace(1, 0, fl); out *= fade[:, None]
pk = np.max(np.abs(out)); out = out / pk * .89
sf.write('audio/mix.wav', out, SR)
print('done', out.shape, 'rms dB', round(20 * np.log10(np.sqrt(np.mean(out ** 2))), 2))
