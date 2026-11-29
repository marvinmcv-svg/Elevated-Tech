// Shared helpers for the Elevated Tech videos (from the explainer skills in .claude/skills).
// Every page sets window.VIDEO = {w, h, duration}, window.seek(t) (a pure function of time)
// and window.CUES = [{t, kind}] (sound cues: mixed later by videos/mix.py together with the voice).

function spring(t, w = 14, z = 0.82) {
  if (t <= 0) return 0;
  if (z >= 1) return 1 - Math.exp(-w * t) * (1 + w * t);
  const wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t));
}
const track = (v0, keys) => t => { let v = v0, p = v0; for (const [tk, val, w, z] of keys) { v += (val - p) * spring(t - tk, w, z); p = val; } return v; };
const kf = keys => t => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) { const [a, va] = keys[i - 1], [b, vb, e = ease] = keys[i]; if (t <= b) return lerp(va, vb, e((t - a) / (b - a))); } return keys[keys.length - 1][1]; };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => (x = clamp(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOut = x => (x = clamp(x), 1 - Math.pow(1 - x, 3));
const easeIn = x => (x = clamp(x), x * x * x);
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const rng = s => () => (s = (s + 0x6D2B79F5) | 0, s = Math.imul(s ^ (s >>> 15), 1 | s), s ^= s + Math.imul(s ^ (s >>> 7), 61 | s), ((s ^ (s >>> 14)) >>> 0) / 4294967296);
const $ = (sel, root = document) => root.querySelector(sel);
const params = new URLSearchParams(location.search);
const RENDER = params.has('render');
const LANG = params.get('lang') === 'en' ? 'en' : 'es';
const L = o => (o && typeof o === 'object' && 'es' in o ? o[LANG] : o);

// Set many style props at once
function css(el, o) { for (const k in o) el.style[k] = o[k]; }
function show(el, on) { el.style.visibility = on ? 'visible' : 'hidden'; }

// Grain: a few seeded noise tiles drawn once, cycled per frame
function makeGrain(canvas, seed = 7) {
  const r = rng(seed), tiles = [];
  for (let k = 0; k < 4; k++) {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'), d = g.createImageData(256, 256);
    for (let i = 0; i < d.data.length; i += 4) { const v = r() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 7; }
    g.putImageData(d, 0, 0); tiles.push(c);
  }
  const ctx = canvas.getContext('2d');
  return t => { const tile = tiles[Math.floor(t * 8) % 4]; ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.fillStyle = ctx.createPattern(tile, 'repeat'); ctx.fillRect(0, 0, canvas.width, canvas.height); };
}

// Preview mode: scale the stage to the window, scrubber + play (silent: the soundtrack is mixed offline)
function previewControls() {
  if (RENDER) return;
  const stage = $('#stage');
  const fit = () => { const s = Math.min(innerWidth / VIDEO.w, (innerHeight - 60) / VIDEO.h); stage.style.transform = `scale(${s})`; stage.style.transformOrigin = '0 0'; };
  addEventListener('resize', fit); fit();
  const bar = document.createElement('div');
  bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;height:56px;display:flex;gap:12px;align-items:center;padding:0 16px;background:#111;color:#fff;font:14px Geist Mono,monospace;z-index:99';
  bar.innerHTML = '<button id="pp" style="font:inherit;padding:6px 14px">play</button><input id="sc" type="range" min="0" max="1000" value="0" style="flex:1"><span id="tc"></span>';
  document.body.appendChild(bar);
  let playing = false, t0 = 0, off = 0;
  const now = () => playing ? (off + (performance.now() - t0) / 1000) % VIDEO.duration : off;
  $('#pp').onclick = () => { if (playing) { off = now(); playing = false; } else { t0 = performance.now(); playing = true; } $('#pp').textContent = playing ? 'pause' : 'play'; };
  $('#sc').oninput = e => { off = e.target.value / 1000 * VIDEO.duration; t0 = performance.now(); };
  (function loop() { const t = now(); seek(t); $('#tc').textContent = t.toFixed(2) + 's'; if (playing) $('#sc').value = t / VIDEO.duration * 1000; requestAnimationFrame(loop); })();
}
