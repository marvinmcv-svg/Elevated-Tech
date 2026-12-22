# Launch films

Six films with sound, each in Spanish and English: `brand`, `web`, `ai`, `systems`, `restaurants`, `schools`. Every one follows the same sales script: the problem, what we build shown working, real projects, the offer, and how to reach us.

| File (`films/launch/`) | What it does |
| --- | --- |
| `films.js` | The six scripts: copy (ES + EN), scenes, timing and sound cues. **Edit this to change a film.** |
| `kit.js` | Reusable pieces: headlines, phones, browser windows, chats, cards, scene transitions, closing card |
| `lib.js` | Drawing basics and the frame renderer (real motion blur) |
| `audio.py` | Writes the music (125 BPM) and the effects from each film's cues, mastered to -14 LUFS. No samples, nothing to license |
| `robot.mjs` | Films the site's 3D robot, El Camba, as transparent frames |
| `render.mjs` | Renders a film to MP4 |

## Render

Needs Node 22+, Playwright's Chromium, FFmpeg, Python 3 with `numpy` and `scipy`, and the Geist font files (`npm pack geist`; point `GEIST_FONTS` at its `dist/fonts`).

```bash
cd films/launch
node robot.mjs robot                            # once, or after changing the robot
node render.mjs web es ../out/web-es.mp4        # 1080p60; add --scale 2 for 4K
node render.mjs web es ../out/stills --stills 2,8,14
```

Then make the web version and its poster:

```bash
ffmpeg -i ../out/web-es.mp4 -c:v libx264 -crf 25 -preset slow -c:a aac -b:a 160k -movflags +faststart ../../public/media/films/web-es.mp4
```

Each render also writes `<film>.json` with the length and chapter times. If they change, copy them into `films` in `src/content/portfolio.ts`.
