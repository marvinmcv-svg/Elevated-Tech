"""Soundtrack + voice for a rendered video, then the final web MP4.

  python mix.py out/promo-es.mp4            # reads out/promo-es.cues.json written by render.mjs
  python mix.py tts es "Hola" out.wav       # one voice line (cached)

Soundtrack = synthesised music (style from window.MUSIC) + real CC0 one-shots from
.claude/skills/sound-effects/sfx/kit placed on window.CUES + narration from window.VOICE,
spoken locally by Kokoro (open-source TTS, no API key). Music ducks under the voice.
Output: <name>.final.mp4 (H.264 + AAC, loudness -16 LUFS, faststart) and <name>.jpg (poster).
"""
import hashlib, json, os, subprocess, sys
import numpy as np
import soundfile as sf

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
SFX = os.path.join(HERE, '..', '.claude', 'skills', 'sound-effects', 'sfx')
TTS_DIR = os.environ.get('KOKORO_DIR', '/home/user/tts')
CACHE = os.path.join(HERE, '.cache', 'tts')
VOICES = {'es': 'em_alex', 'en': 'am_michael'}
SFX_FILES = {
    'whoosh': 'kit/whoosh.ogg', 'click': 'kit/click.ogg', 'pop': 'kit/pop.ogg', 'riser': 'kit/riser.ogg',
    'impact': 'kit/impact.ogg', 'tick': 'kit/tick.ogg', 'ding': 'ding/kenney-interface-confirmation-001.ogg',
}
_kokoro = None


def tts(lang, text, voice=None, speed=1.0):
    """Speak one line with Kokoro; cached by (voice, speed, text). Returns mono float32 at SR."""
    global _kokoro
    voice = voice or VOICES[lang]
    os.makedirs(CACHE, exist_ok=True)
    key = hashlib.sha1(f'{voice}|{speed}|{lang}|{text}'.encode()).hexdigest()[:16]
    path = os.path.join(CACHE, key + '.wav')
    if not os.path.exists(path):
        if _kokoro is None:
            from kokoro_onnx import Kokoro
            _kokoro = Kokoro(os.path.join(TTS_DIR, 'kokoro.onnx'), os.path.join(TTS_DIR, 'voices.bin'))
        kl = 'es' if lang == 'es' else 'en-us'
        samples, sr = _kokoro.create(text, voice=voice, speed=speed, lang=kl)
        sf.write(path, samples, sr)
    data, sr = sf.read(path, dtype='float32')
    return resample(data, sr)


def resample(x, sr):
    if x.ndim > 1:
        x = x.mean(axis=1)
    if sr == SR:
        return x.astype(np.float32)
    n = int(len(x) * SR / sr)
    return np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x).astype(np.float32)


def load_sfx(kind):
    data, sr = sf.read(os.path.join(SFX, SFX_FILES[kind]), dtype='float32')
    return resample(data, sr)


def env(n, a=0.002, d=0.2):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / d)


def place(buf, x, t, g=1.0):
    i = int(t * SR)
    if i >= len(buf) or i + len(x) <= 0:
        return
    j = min(len(buf), i + len(x))
    buf[max(0, i):j] += g * x[max(0, -i):j - i]


def music(dur, style='hype', bpm=128, seed=3):
    """Synthesised bed. hype: kick every beat, clap 2&4, hats, sub bass. groove: softer, pluck bass and pad."""
    r = np.random.default_rng(seed)
    n = int(dur * SR) + SR
    L = np.zeros(n, np.float32)
    beat = 60 / bpm
    noise = r.standard_normal(SR).astype(np.float32)

    def kick(g):
        m = int(0.35 * SR); t = np.arange(m) / SR
        f = 45 + 110 * np.exp(-t * 28)
        return g * np.sin(2 * np.pi * np.cumsum(f) / SR) * env(m, 0.001, 0.12)

    def hat(g, d=0.03):
        m = int(0.08 * SR); x = noise[:m] - np.convolve(noise[:m], np.ones(4) / 4, 'same')
        return g * x * env(m, 0.0005, d)

    def clap(g):
        m = int(0.2 * SR); x = noise[1000:1000 + m] * env(m, 0.001, 0.06)
        return g * (x - np.convolve(x, np.ones(12) / 12, 'same'))

    def tone(freq, d, g, kind='sub'):
        m = int(d * SR); t = np.arange(m) / SR
        if kind == 'sub':
            x = np.sin(2 * np.pi * freq * t) + 0.25 * np.sin(4 * np.pi * freq * t)
            return g * x * np.minimum(1, t / 0.01) * np.minimum(1, (d - t) / 0.05).clip(0)
        if kind == 'pluck':
            x = np.sign(np.sin(2 * np.pi * freq * t)) * 0.5 + np.sin(2 * np.pi * freq * t)
            return g * x * env(m, 0.003, 0.18)
        x = sum(np.sin(2 * np.pi * freq * k * t * (1 + 0.003 * k)) / k for k in (1, 2, 3))  # pad
        return g * x * np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 0.5).clip(0)

    roots = [55.0, 43.65, 65.41, 49.0]  # A, F, C, G (Am - F - C - G)
    nbeats = int(dur / beat) + 1
    for b in range(nbeats):
        t = b * beat
        bar = b // 4
        root = roots[bar % 4]
        if style == 'hype':
            place(L, kick(0.9), t)
            if b % 4 in (1, 3): place(L, clap(0.35), t)
            place(L, hat(0.12), t + beat / 2)
            place(L, hat(0.06), t + beat / 4); place(L, hat(0.06), t + 3 * beat / 4)
            place(L, tone(root, beat * 0.9, 0.35), t)
        else:
            if b % 2 == 0: place(L, kick(0.55), t)
            if b % 4 == 2: place(L, clap(0.14), t)
            place(L, hat(0.05, 0.02), t + beat / 2)
            place(L, tone(root * 2, beat * 0.8, 0.12, 'pluck'), t)
            if b % 2 == 1: place(L, tone(root * 3, beat * 0.4, 0.06, 'pluck'), t + beat / 2)
            if b % 4 == 0:
                for k, mult in enumerate((4, 5, 6)):
                    place(L, tone(root * mult / 1.0 if k else root * 4, beat * 4, 0.035, 'pad'), t)
    return L[:int(dur * SR)]


def main(mp4):
    base = mp4[:-4]
    meta = json.load(open(base + '.cues.json'))
    dur = meta['video']['duration']
    lang = meta.get('lang', 'es')
    m = meta.get('music') or {}
    n = int(dur * SR)
    bed = music(dur, m.get('style', 'hype'), m.get('bpm', 128)) * m.get('gain', 0.55)
    fx = np.zeros(n, np.float32)
    cache = {}
    for c in meta['cues']:
        k = c['kind']
        if k not in SFX_FILES: continue
        cache.setdefault(k, load_sfx(k))
        place(fx, cache[k], c['t'], 0.5 * c.get('gain', 1))
    vo = np.zeros(n, np.float32)
    voice = m.get('voice', {}).get(lang) if isinstance(m.get('voice'), dict) else None
    speed = m.get('speed', 1.0)
    for v in meta.get('voice', []):
        if not v.get('text'): continue
        place(vo, tts(lang, v['text'], v.get('voice') or voice, v.get('speed', speed)), v['t'], 1.0)
    # duck the music (and a little of the effects) under the voice
    act = (np.abs(vo) > 0.01).astype(np.float32)
    win = int(0.25 * SR)
    act = np.convolve(act, np.ones(win) / win, 'same').clip(0, 1)
    act = np.maximum(act, np.convolve(act, np.ones(win) / win, 'same'))
    duck = 1 - 0.68 * act.clip(0, 1)
    mixl = bed * duck + fx * (1 - 0.3 * act) + vo * 1.15
    # gentle fades at both ends
    f = int(0.03 * SR); mixl[:f] *= np.linspace(0, 1, f); fe = int(0.4 * SR); mixl[-fe:] *= np.linspace(1, 0, fe)
    peak = np.abs(mixl).max() or 1
    mixl = mixl / peak * 0.89
    wav = base + '.mix.wav'
    sf.write(wav, np.stack([mixl, mixl], 1), SR)
    final = base + '.final.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp4, '-i', wav, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11',
                    '-c:v', 'libx264', '-crf', '26', '-preset', 'slow', '-maxrate', '3M', '-bufsize', '6M', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
                    '-c:a', 'aac', '-b:a', '128k', '-shortest', final], check=True)
    poster_t = m.get('poster', dur * 0.5)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(poster_t), '-i', mp4, '-frames:v', '1', '-vf', 'scale=1280:-2', '-q:v', '4', base + '.jpg'], check=True)
    os.remove(wav)
    print('final ->', final, f'{os.path.getsize(final) / 1e6:.1f} MB')


if __name__ == '__main__':
    if sys.argv[1] == 'tts':
        x = tts(sys.argv[2], sys.argv[3])
        sf.write(sys.argv[4], x, SR)
        print(sys.argv[4], round(len(x) / SR, 2), 's')
    else:
        main(sys.argv[1])
