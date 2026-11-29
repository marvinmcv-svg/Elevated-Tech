# Narrated videos

The home promo and the eight service explainers on the site (`public/media/videos/<name>-<es|en>.{mp4,jpg}`) are rendered from code in this folder, using the motion-graphics skills in `.claude/skills/` (`explainer-high-energy` for the promo, `explainer-engaging` for the service explainers, `sound-effects` for the effect kit).

| File | What it is |
| --- | --- |
| `promo.html` | 15 s hype promo at 128 BPM. `?lang=es\|en`. |
| `service.html` | One-take explainer engine: a glowing orb travels through five steps; the camera follows, then pulls back to show the whole route, then the end card. `?svc=web&lang=es`. |
| `services.js` | The scripts: for each service, five steps (scene type, label, UI content, narration line) and the closing call to action. All claims come from `src/content/services.ts`. |
| `widgets.js` | The step scenes (chat, browser, checklist, flow, dashboard, booking app, receipt…). |
| `kit/` | Shared helpers (`kit.js`, from the skills) and the embedded fonts (Geist, Geist Mono, Instrument Serif italic). |
| `render.mjs` | Renders a page to a silent MP4 (Playwright + ffmpeg, optional motion blur) and writes its sound cues. |
| `mix.py` | Soundtrack: synthesised music + the CC0 effects from `.claude/skills/sound-effects/sfx` on the page's cues + the narration, with the music ducked under the voice. Writes `<name>.final.mp4` (−16 LUFS) and a poster. |
| `make.py` | Runs everything. |

## Voices

The narration is spoken locally by [Kokoro](https://github.com/thewh1teagle/kokoro-onnx) (open-source TTS, Apache 2.0): no API key, nothing sent to a third party. Spanish uses `ef_dora` (explainers) and `em_alex` (promo); English uses `af_heart` and `am_michael`.

Setup (once, outside the repo; ~350 MB):

```bash
python3 -m venv ~/tts/venv && ~/tts/venv/bin/pip install kokoro-onnx soundfile numpy
curl -L -o ~/tts/kokoro.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
curl -L -o ~/tts/voices.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
```

Point `KOKORO_DIR` at that folder (default `/home/user/tts`). ffmpeg and Playwright's Chromium are also needed.

## Make the videos

```bash
cd videos
KOKORO_DIR=~/tts ~/tts/venv/bin/python make.py timing        # speak every line, write data/timing.js
KOKORO_DIR=~/tts ~/tts/venv/bin/python make.py render web es  # one video → out/web-es.final.mp4
KOKORO_DIR=~/tts ~/tts/venv/bin/python make.py all 30 3       # all 18 (30 fps, 3-sample motion blur)
```

Then copy `out/<name>.final.mp4` → `public/media/videos/<name>.mp4` and `out/<name>.jpg` → `public/media/videos/<name>.jpg`.

To preview a page, open it in a browser (`service.html?svc=ai&lang=en`): it has a scrubber (silent; sound is mixed offline). `node stills.mjs ai en` writes a contact sheet of each step to `out/`.

After changing a narration line in `services.js`, run `make.py timing` again so the visuals re-time to the new voice.
