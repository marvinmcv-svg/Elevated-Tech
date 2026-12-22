"""Soundtrack for one film: python3 audio.py cues.json out.wav
Everything is synthesised here (no samples), so there is nothing to license. Music at 125 BPM; effects land on the cue times the film exports."""
import json, subprocess, sys, tempfile, os
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR, BPM = 48000, 125
BEAT = 60 / BPM
rng = np.random.default_rng(7)
info = json.load(open(sys.argv[1])); dur = info["dur"]; N = int((dur + 0.02) * SR); TAIL = 4 * SR
marks, beats, root, style = info["marks"], info["beats"], info["music"]["root"], info["music"]["style"]

hz = lambda m: 440 * 2 ** ((m - 69) / 12)
T = lambda d: np.arange(int(d * SR)) / SR
def filt(x, kind, f, o=2): return sosfilt(butter(o, np.array(f) / (SR / 2), kind, output="sos"), x)
def saw(f, t, ph=0.0): p = (f * t + ph) % 1; dt = f / SR; y = 2 * p - 1; a = p < dt; y[a] -= -((p[a] / dt - 1) ** 2); b = p > 1 - dt; y[b] -= ((p[b] - 1) / dt + 1) ** 2; return y
def env(t, a, d, hold=0.0): return np.minimum(1, t / a) * np.exp(-np.maximum(0, t - a - hold) / d)
def noise(d): return rng.standard_normal(int(d * SR))
def fade(x, n=240): x = x.copy(); n = min(n, len(x)); x[-n:] *= np.linspace(1, 0, n); return x

class Bus:
    def __init__(s): s.b = np.zeros((N + TAIL, 2))
    def add(s, x, t, g=1.0, pan=0.0):
        i = int(t * SR); x = fade(x)
        if i < 0: x, i = x[-i:], 0
        n = min(len(x), len(s.b) - i)
        if n > 0: a = (pan + 1) * np.pi / 4; s.b[i:i + n, 0] += x[:n] * g * np.cos(a) * 1.414; s.b[i:i + n, 1] += x[:n] * g * np.sin(a) * 1.414

drums, bass, music, pads, fx, wet = (Bus() for _ in range(6))

# ── instruments ──
def kick():
    t = T(0.34); f = 47 + 150 * np.exp(-t * 34); y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9.5); y[:240] += noise(0.005) * np.linspace(0.5, 0, 240); return np.tanh(y * 1.9) * 0.8
def clap():
    t = T(0.24); e = sum(np.where(t > d, np.exp(-(t - d) * 190), 0) for d in (0, 0.011, 0.021)) * 0.6 + np.where(t > 0.029, np.exp(-(t - 0.029) * 24), 0); return filt(noise(0.24), "bandpass", [900, 6500]) * e * 0.75
def hat(d): t = T(d * 4); return filt(noise(d * 4), "highpass", 8200, 4) * np.exp(-t / d) * 0.5
def shaker(): t = T(0.09); return filt(noise(0.09), "bandpass", [5200, 11000]) * np.sin(np.pi * t / 0.09) ** 2 * 0.4
def rim(): t = T(0.07); return (np.sin(2 * np.pi * 1720 * t) + 0.6 * np.sin(2 * np.pi * 2480 * t)) * np.exp(-t * 95) * 0.5
def bassn(m, d):
    t = T(d); f = hz(m); y = np.sin(2 * np.pi * f * t) + 0.42 * filt(saw(f, t) + saw(f * 1.004, t, 0.3), "lowpass", 420 + 260 * (style % 3)); return np.tanh(y * 1.25) * np.minimum(1, t / 0.004) * np.minimum(1, np.maximum(0, (d - t)) / 0.03) * 0.62
def pluck(m, d=0.42, bright=1.0):
    t = T(d); f = hz(m); y = np.zeros_like(t)
    if style in (1, 4): y = np.sin(2 * np.pi * f * t + 2.1 * np.exp(-t * 16) * np.sin(2 * np.pi * f * 2 * t)) + 0.22 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 26)   # glassy keys
    elif style == 3: y = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 32) + 0.16 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 60)      # marimba
    else:
        raw = saw(f, t) + saw(f * 1.006, t, 0.4) + 0.5 * saw(f * 0.5, t, 0.2); y = filt(raw, "lowpass", 900) + filt(raw, "lowpass", min(7000, 2600 * bright)) * np.exp(-t * 20)
        y *= 0.5
    return y * env(t, 0.003, d / 3.4) * 0.42
def pad(ms, d):
    t = T(d); y = np.zeros((len(t), 2))
    for m in ms:
        for k, dt in enumerate((-0.0045, 0.0, 0.005)): y[:, k % 2] += saw(hz(m) * (1 + dt), t, rng.random()); y[:, (k + 1) % 2] += 0.5 * saw(hz(m) * (1 - dt), t, rng.random())
    y = np.stack([filt(y[:, i], "lowpass", 1250, 2) for i in (0, 1)], 1); e = np.minimum(1, t / 0.25) * np.minimum(1, (d - t) / 0.35); return y * e[:, None] * 0.05

# ── arrangement ──
maj = {0: [0, 4, 7, 11], -3: [-3, 0, 4, 7], 5: [5, 9, 12, 16], 7: [7, 11, 14, 17], 2: [2, 5, 9, 12], -5: [-5, -1, 2, 5]}
PROG = [[-3, 5, 0, 7], [2, -5, 0, -3], [-3, 0, 5, 7], [5, 7, -3, 0], [0, 5, -3, 7], [-3, 5, 0, -5]][style]
total = int(round(sum(beats))); scene_of = np.concatenate([[i] * int(b) for i, b in enumerate(beats)]); last = len(beats) - 1
K, C, HO, HC, SH, RM = kick(), clap(), hat(0.055), hat(0.016), shaker(), rim()
ARP = [[0, 2, 1, 3, 2, 1, 3, 2], [0, 3, 2, 1, 3, 1, 2, 3], [0, 1, 2, 3, 2, 3, 1, 2], [0, 2, 3, 0, 2, 3, 1, 3], [3, 2, 1, 0, 1, 2, 3, 1], [0, 2, 3, 2, 1, 3, 2, 3]][style]
kicks = []
for b in range(total):
    t = b * BEAT; sc = scene_of[b]; ch = PROG[(b // 4) % 4]; notes = maj[ch]; prob, end, offer = sc == 0, sc == last, sc == last - 1; into = b - int(round(marks[sc] / BEAT)); left = beats[sc] - into; final = end and into >= 4
    if b % 4 == 0: d = min(4 * BEAT + 0.35, dur - t + 1.5); y = pad([root + n + (0 if n > -1 else 12) for n in notes], d); i = int(t * SR); n = min(len(y), len(pads.b) - i); pads.b[i:i + n] += y[:n] * (0.75 if prob else 1.15)
    if prob:                                                        # tension: pulse, no drums until the turn
        for h in (0, 0.5): bass.add(bassn(root - 24 + ch, 0.17), t + h * BEAT, 0.5 + 0.2 * (h == 0))
        if b >= 2: drums.add(RM, t, 0.32, 0.3)
        if b % 2 == 0: music.add(pluck(root + notes[(b // 2) % 4], 0.7), t, 0.42, -0.25)
        if left <= 2:
            for h in (0, 0.25, 0.5, 0.75): drums.add(C, t + h * BEAT, 0.12 + 0.12 * (2 - left) + 0.05 * h)
        continue
    if not final:
        if not (left == 1 and sc % 2 == 0): drums.add(K, t, 0.95); kicks.append(t)
        if b % 2: drums.add(C, t, 0.5)
        drums.add(HO, t + 0.5 * BEAT, 0.36, 0.18)
        for q in range(4): drums.add(HC if q % 2 == 0 else SH, t + q * BEAT / 4, (0.2, 0.26, 0.12, 0.3)[q], -0.25 + 0.15 * q)
        if style in (0, 3, 5) and b % 4 == 3: drums.add(RM, t + 0.75 * BEAT, 0.3, 0.4)
    if end and into == 4: drums.add(K, t, 1.0); drums.add(C, t, 0.35); bass.add(bassn(root - 24, 1.6), t, 1.0); [music.add(pluck(root + n, 2.4), t + k * 0.012, 0.8, (k - 1.5) * 0.3) for k, n in enumerate(maj[0] + [16])]
    if final: continue
    bl = root - 24 + ch; pat = [[0.5, 0.75], [0, 0.75], [0.25, 0.5, 0.75], [0, 0.5, 0.75], [0, 0.5], [0.5, 0.75]][style]
    for h in pat: bass.add(bassn(bl + (12 if h == 0.75 and b % 2 else 0), 0.25 * BEAT * 1.5), t + h * BEAT, 0.88)
    for h in (0, 1): k = (b * 2 + h) % 8; music.add(pluck(root + 12 + notes[ARP[k]], 0.42, 1.2 if sc >= 2 else 0.8), t + h * BEAT / 2, 0.42 if offer else 0.56, 0.45 * (-1) ** k)
    if b % 4 in (0, 3) and not offer:                               # chord stabs give each bar its hook
        at = t + (0 if b % 4 == 0 else 0.5) * BEAT; [music.add(pluck(root + n, 0.5), at, 0.4, (j - 1.5) * 0.35) for j, n in enumerate(notes)]

# ── effects ──
P = [0, 4, 7, 12, 16, 19]
def tone(m, d, a=0.003, dec=None, h2=0.2): t = T(d); return (np.sin(2 * np.pi * hz(m) * t) + h2 * np.sin(4 * np.pi * hz(m) * t)) * env(t, a, dec or d / 5)
def sweepn(d, f0, f1, shape):                                       # moving band-pass noise
    n = noise(d); y = np.zeros_like(n); S = 24; L = len(n) // S; w = np.hanning(2 * L)
    for i in range(S - 1): f = f0 * (f1 / f0) ** (i / S); seg = n[i * L:(i + 2) * L]; y[i * L:i * L + len(seg)] += filt(seg, "bandpass", [f * 0.7, min(f * 1.5, 20000)]) * w[:len(seg)]
    return y * shape(np.linspace(0, 1, len(y)))
def sub(d=0.9, f0=95, f1=36): t = T(d); f = f1 + (f0 - f1) * np.exp(-t * 9); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.4)
pops = 0
for q in info["cues"]:
    k, t, v = q["type"], q["t"], q.get("v", 1); pan = float(np.clip(rng.normal(0, 0.18), -0.4, 0.4)); send = 0.25
    def put(x, g, dt=0.0, p=None, s=None): fx.add(x, t + dt, g, pan if p is None else p); wet.add(x, t + dt, g * (send if s is None else s), pan if p is None else p)
    if k == "whoosh": put(sweepn(0.62, 380, 3600, lambda u: np.sin(np.pi * u ** 0.85) ** 2.2), 0.42 * v, -0.08); put(sub(0.4, 80, 45), 0.2 * v, 0.2)
    elif k == "lift": put(sweepn(0.5, 700, 5200, lambda u: np.sin(np.pi * u) ** 2), 0.24 * v)
    elif k == "sweep": put(sweepn(0.7, 300, 7000, lambda u: np.sin(np.pi * u ** 0.8) ** 2), 0.42 * v, -0.05); put(sub(), 0.55 * v, 0.22); [put(tone(root + 12 + n, 0.9), 0.05, 0.22 + i * 0.04) for i, n in enumerate(P[:4])]
    elif k == "riser": put(sweepn(0.88, 300, 6000, lambda u: u ** 2.4 * np.minimum(1, (1 - u) * 25)), 0.38 * v)
    elif k == "impact": put(sub(1.1, 130, 34), 0.8 * v, s=0.35); put(filt(noise(0.25), "lowpass", 1600) * np.exp(-T(0.25) * 26), 0.4 * v)
    elif k == "pop":
        m = root + 12 + P[pops % 5]; pops += 1; tt = T(0.12); f = hz(m) * (1 + 0.55 * np.exp(-tt * 75)); put(np.sin(2 * np.pi * np.cumsum(f) / SR) * env(tt, 0.002, 0.028), 0.36 * v); put(filt(noise(0.012), "highpass", 3000), 0.05 * v)
    elif k == "blip": m = root + 12 + P[int(v) % 6]; put(tone(m, 0.55, h2=0.35), 0.2); put(tone(m + 12, 0.4), 0.07, 0.03)
    elif k == "recv": put(tone(root + 19, 0.22, dec=0.045), 0.24); put(tone(root + 24, 0.3, dec=0.06), 0.24, 0.075)
    elif k == "send": put(sweepn(0.16, 900, 4200, lambda u: np.sin(np.pi * u) ** 2), 0.22); put(tone(root + 16, 0.2, dec=0.04), 0.2, 0.05)
    elif k == "tick": put(rim(), 0.3 * v); put(tone(96, 0.05, dec=0.01), 0.08 * v)
    elif k == "click": put(filt(noise(0.02), "bandpass", [1800, 6000]) * np.exp(-T(0.02) * 260), 0.5 * v); put(filt(noise(0.02), "bandpass", [1200, 4000]) * np.exp(-T(0.02) * 300), 0.28 * v, 0.07)
    elif k == "slap": put(filt(noise(0.13), "bandpass", [500, 5000]) * np.exp(-T(0.13) * 45), 0.36 * v); put(sub(0.22, 150, 70), 0.45 * v)
    elif k == "error": [put(filt(np.sign(np.sin(2 * np.pi * hz(root - 12 + n) * T(0.15))) * env(T(0.15), 0.004, 0.09), "lowpass", 1500), 0.2 * v, dt) for n, dt in ((3, 0), (-2, 0.14))]
    elif k == "success": [put(tone(root + 12 + n, 0.8, h2=0.3), 0.17 * v, i * 0.065, (i - 1.5) * 0.3, 0.5) for i, n in enumerate((0, 4, 7, 12))]
    elif k == "fill": [put(tone(root + 12 + P[i % 6], 0.06, dec=0.012), 0.1 + 0.008 * i, (i / 17) ** 1.5 * 1.1) for i in range(17)]
    elif k == "logo": put(sub(1.6, 110, 33), 0.8 * v, s=0.4); [put(tone(root + n, 2.6, 0.004, 0.7, 0.35), 0.13 * v, 0.02 + i * 0.05, (i - 2) * 0.3, 0.7) for i, n in enumerate((0, 7, 12, 16, 19, 24))]; put(filt(noise(1.4), "highpass", 7000) * np.exp(-T(1.4) * 3.2), 0.07 * v, s=0.5)

# ── mix ──
def verb(x, d, lp, pre=0.018):
    t = T(d); out = []
    for i in (0, 1): ir = filt(noise(d) * np.exp(-t * 6.9 / d), "lowpass", lp); ir = filt(ir, "highpass", 260); ir /= np.sqrt((ir ** 2).sum()); out.append(np.concatenate([np.zeros(int(pre * SR)), fftconvolve(x[:, i], ir)])[:len(x)])
    return np.stack(out, 1)
duck = np.ones(N + TAIL); sh = 1 - 0.72 * np.exp(-T(0.34) * 11)
for t in kicks: i = int(t * SR); n = min(len(sh), len(duck) - i); duck[i:i + n] = np.minimum(duck[i:i + n], sh[:n])
D = duck[:, None]; dly = np.zeros_like(music.b); d = int(0.75 * BEAT * SR)
for k, g in ((1, 0.3), (2, 0.15), (3, 0.07)): dly[d * k:] += music.b[:-d * k][:, ::-1 if k % 2 else 1] * g
bed = drums.b * 0.8 + bass.b * D * 0.62 + (music.b + dly) * (0.35 + 0.65 * D) * 0.62 + pads.b * (0.25 + 0.75 * D) * 1.5 + verb(music.b * 0.5 + pads.b * 0.4, 1.9, 6500) * D * 0.3
talk = np.abs(fx.b).max(1); L = int(0.09 * SR); talk = fftconvolve(talk, np.hanning(L) / (L / 2))[:len(talk)]          # effects gently push the music down
mix = bed * (1 - 0.3 * np.clip(talk * 5, 0, 1))[:, None] + fx.b * 1.15 + verb(wet.b, 1.5, 8000) * 0.9
mix = np.stack([filt(mix[:, i], "highpass", 28) for i in (0, 1)], 1)[:N]
f = int(0.75 * SR); mix[-f:] *= (np.cos(np.linspace(0, np.pi, f)) * 0.5 + 0.5)[:, None]; mix[:200] *= np.linspace(0, 1, 200)[:, None]
mix = np.tanh(mix / np.percentile(np.abs(mix), 99.7) * 0.95)

# ── loudness: two passes to -14 LUFS, -1.2 dBTP ──
raw = tempfile.mktemp(".wav"); wavfile.write(raw, SR, (mix * 0.9).astype(np.float32))
ff = ["ffmpeg", "-hide_banner", "-nostats", "-y", "-i", raw]; ln = "loudnorm=I=-14:TP=-1.2:LRA=11"
out = subprocess.run(ff + ["-af", ln + ":print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr; m = json.loads(out[out.rindex("{"):])
subprocess.run(ff + ["-af", f"volume={-14 - float(m['input_i'])}dB,alimiter=limit=0.75:level=false:attack=2:release=60:latency=1", "-ar", str(SR), "-c:a", "pcm_s24le", sys.argv[2]], check=True, capture_output=True); os.remove(raw)
