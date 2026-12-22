// Motion engine for the launch films. Everything is a pure function of time, so any frame renders alone.
export const W = 1920, H = 1080, B = 0.48; // 125 BPM: one beat = 0.48 s
export const INK = "#07100b", GREEN = "#19e36b", WHITE = "#f4f6f1", LIME = "#c8ff4d", MINT = "#9df5c0", DEEP = "#04562a", FOREST = "#0b3a20";
export const MARK_TOP = new Path2D("M8 36L50 6L92 36V58L50 28L8 58Z"), MARK_LOW = new Path2D("M8 67.5L50 37.5V59.5L29.7 74H92V94H8Z");

export let SS = 1; // output scale (1 = 1080p, 2 = 4K)
export const setScale = (s) => { SS = s; };

/* ── time and easing ── */
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, p) => a + (b - a) * p;
export const prog = (t, a, b) => clamp((t - a) / (b - a));
export const outExpo = (p) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));
export const outCubic = (p) => 1 - Math.pow(1 - p, 3);
export const inCubic = (p) => p * p * p;
export const inOut = (p) => (p < 0.5 ? 16 * p ** 5 : 1 - Math.pow(-2 * p + 2, 5) / 2);
export const inOutSoft = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const spring = (x, f = 2.1, z = 0.55) => {
  if (x <= 0) return 0;
  const w = f * 2 * Math.PI, d = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * x) * (Math.cos(d * x) + ((z * w) / d) * Math.sin(d * x));
};
export const rnd = (i, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mixCol = (a, b, p) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], clamp(p)))).join()})`; };
export const rgba = (h, a) => `rgba(${hex(h).join()},${a})`;

/* ── canvas helpers ── */
export const at = (c, x, y, r, s, fn) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (s !== 1) c.scale(s, s); fn(c); c.restore(); };
export const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
export const disc = (c, x, y, r, col) => { if (r <= 0) return; c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const wc = new Map();
export function font(c, size, w = 600, ls = -0.045, fam = "Geist") { c.font = `${w} ${size}px ${fam}`; c.letterSpacing = `${ls * size}px`; }
export function txt(c, s, x, y, size, { w = 600, col = INK, align = "left", ls = -0.035, mono = false } = {}) {
  font(c, size, w, mono ? 0.04 : ls, mono ? "GeistMono" : "Geist"); c.fillStyle = col; c.textAlign = align; c.fillText(s, x, y);
}
export function width(c, s, size, w = 600, ls = -0.045) {
  const k = s + "|" + w + ls; if (!wc.has(k)) { font(c, 100, w, ls); wc.set(k, c.measureText(s).width / 100); } return wc.get(k) * size;
}
/** Letters swing up from below, one after the other, each on its own spring. */
export function kinetic(c, s, x, y, size, t, { col = INK, stagger = 0.045, align = "left", w = 600, f = 2, z = 0.6, from = 0.75 } = {}) {
  if (t < 0) return;
  const total = width(c, s, size, w), x0 = align === "center" ? x - total / 2 : x;
  [...s].forEach((ch, i) => {
    const lt = t - i * stagger; if (lt <= 0 || ch === " ") return;
    const p = spring(lt, f, z), px = x0 + width(c, s.slice(0, i + 1), size, w) - width(c, ch, size, w);
    c.globalAlpha = clamp(lt / 0.16);
    at(c, px, y + (1 - p) * size * from, (1 - p) * 0.16, 1, () => { font(c, size, w, 0); c.fillStyle = col; c.textAlign = "left"; c.fillText(ch, 0, 0); });
  });
  c.globalAlpha = 1;
}
/** Pre-rendered bitmap in logical units, sharp up to `k`× zoom. */
export function sprite(w, h, k, draw, pad = 0) {
  const q = k * SS, cv = new OffscreenCanvas(Math.ceil((w + pad * 2) * q), Math.ceil((h + pad * 2) * q)), c = cv.getContext("2d", { willReadFrequently: true });
  c.scale(q, q); c.translate(pad, pad); draw(c); return { cv, w, h, pad };
}
export const put = (c, s, x = 0, y = 0, k = 1) => c.drawImage(s.cv, x - s.pad * k, y - s.pad * k, (s.w + s.pad * 2) * k, (s.h + s.pad * 2) * k);
export const shadowSprite = (w, h, r, blur, a = 0.28, dy = 0, col = INK) => sprite(w, h, 0.5, (c) => { c.filter = `blur(${blur * 0.5 * SS}px)`; c.fillStyle = rgba(col, a); rr(c, 0, dy, w, h, r); c.fill(); }, blur * 2.5 + Math.abs(dy));
export function image(c, img, x, y, w, h, r = 0, top = false) {
  const k = Math.max(w / img.width, h / img.height), sw = w / k, sh = h / k;
  c.save(); rr(c, x, y, w, h, r); c.clip(); c.imageSmoothingQuality = "high"; c.drawImage(img, (img.width - sw) / 2, top ? 0 : (img.height - sh) / 2, sw, sh, x, y, w, h); c.restore();
}
export function tick(c, x, y, r, p, col, lw = 0.2) {
  if (p <= 0) return; const P = [[-0.42, 0.04], [-0.12, 0.33], [0.45, -0.32]], a = 0.417, b = 0.867, tot = a + b, d = p * tot;
  c.beginPath(); c.moveTo(x + P[0][0] * r, y + P[0][1] * r); const q = Math.min(1, d / a); c.lineTo(x + mix(P[0][0], P[1][0], q) * r, y + mix(P[0][1], P[1][1], q) * r);
  if (d > a) { const k = (d - a) / b; c.lineTo(x + mix(P[1][0], P[2][0], k) * r, y + mix(P[1][1], P[2][1], k) * r); }
  c.strokeStyle = col; c.lineWidth = lw * r; c.lineCap = c.lineJoin = "round"; c.stroke();
}
/** Logo lockup: the roof lands on the base, then the name swings in. */
export function lockup(c, x, y, size, t, mark, text, { align = "center" } = {}) {
  if (t < 0) return; const tw = width(c, "Elevated Tech", size), m = size * 1.32, g = size * 0.3, x0 = align === "center" ? x - (m + g + tw) / 2 : x;
  const p = spring(t, 1.9, 0.6), q = spring(t - 0.1, 2.1, 0.5);
  at(c, x0, y - m * 0.77, 0, m / 100, () => {
    c.fillStyle = mark; c.save(); c.globalAlpha = clamp(t / 0.12); c.translate(0, (1 - p) * 90); c.fill(MARK_LOW); c.restore();
    c.save(); c.globalAlpha = clamp((t - 0.1) / 0.12); c.translate(0, (1 - q) * 150); c.fill(MARK_TOP); c.restore();
  });
  kinetic(c, "Elevated Tech", x0 + m + g, y, size, t - 0.16, { col: text, stagger: 0.03 });
}

/** Bitmap turned in space around its vertical axis (true perspective, drawn in strips). */
export function persp(c, s, x, y, k, ry, rz = 0, f = 2200) {
  if (Math.abs(ry) < 0.004) return at(c, x, y, rz, k, () => put(c, s, -s.w / 2, -s.h / 2));
  const N = 180, w = s.w + s.pad * 2, h = s.h + s.pad * 2, q = s.cv.width / N, cs = Math.cos(ry), sn = Math.sin(ry), pt = (i) => { const u = (i / N - 0.5) * w * k, z = f / (f + u * sn); return [u * cs * z, z * k]; };
  at(c, x, y, rz, 1, () => { for (let i = 0; i < N; i++) { const [x0, a] = pt(i), [x1, b] = pt(i + 1), m = (a + b) / 2; c.drawImage(s.cv, i * q, 0, q, s.cv.height, x0, (-h * m) / 2, x1 - x0 + 0.6, h * m); } });
}
/* ── El Camba, pre-filmed by robot.mjs: frames load on demand ── */
const frames = new Map(), wanted = new Set(), CLIP = { ai: [1300, 1100, 210], aibody: [900, 1060, 150], camba: [900, 1060, 150], web: [900, 1060, 150], teacher: [900, 1060, 150], chef: [900, 1060, 150] };
let frameT = 0, drawT = 0;
export function robot(c, clip, lt, x, y, h) {
  const [w, H0, n] = CLIP[clip]; let i = Math.floor(Math.max(0, lt - (drawT - frameT)) * 30); const lap = 2 * n - 2; i %= lap; if (i >= n) i = lap - i;
  const key = `${clip}/${String(i).padStart(4, "0")}`, im = frames.get(key); if (!im) { wanted.add(key); return; } const k = h / H0; c.drawImage(im, x - (w * k) / 2, y - h, w * k, h);
}
/* ── frame renderer with real shutter blur ── */
let rb, ga, noise, fcv, fc;
export async function renderFrame(film, t, fps) {
  const w = W * SS, h = H * SS, n = w * h; if (!fcv) { fcv = new OffscreenCanvas(w, h); fc = fcv.getContext("2d", { willReadFrequently: true, alpha: false }); rb = new Uint32Array(n); ga = new Uint32Array(n); }
  frameT = t; const shot = (tt) => { drawT = tt; fc.setTransform(SS, 0, 0, SS, 0, 0); fc.globalAlpha = 1; fc.imageSmoothingEnabled = true; fc.imageSmoothingQuality = "medium"; film.draw(fc, tt); return new Uint32Array(fc.getImageData(0, 0, w, h).data.buffer); };
  // Two 16-bit lanes per word: red+blue together, green alone. Room for 257 sub-frames.
  const add = (d) => { for (let i = 0; i < n; i++) { const p = d[i]; rb[i] += p & 0xff00ff; ga[i] += (p >>> 8) & 0xff; } };
  wanted.clear(); let a = shot(t); if (wanted.size) { frames.clear(); await Promise.all([...wanted].map(async (k) => frames.set(k, await createImageBitmap(await (await fetch(`/bot/${k}.webp`)).blob())))); a = shot(t); }
  const shutter = 0.8 / fps, z = shot(t + shutter); let big = 0, any = 0, m = 0;
  for (let i = 0; i < n; i += 7) { const d = Math.abs(((a[i] >>> 8) & 255) - ((z[i] >>> 8) & 255)); m++; if (d > 3) any++; if (d > 48) big++; }
  const K = any < m * 0.00005 ? 1 : big < m * 0.0006 ? 4 : big < m * 0.01 ? 9 : 16;
  rb.fill(0); ga.fill(0); add(a); if (K > 1) add(z); for (let k = 1; k < K - 1; k++) add(shot(t + (shutter * k) / (K - 1)));
  return yuv(w, h, K, (t * 6e4) | 0);
}
/** Averaged frame as dithered BT.709 limited-range 4:2:0 planes. */
function yuv(w, h, K, seed) {
  if (!noise) { noise = new Float32Array(65536 + w); let s = 7; for (let i = 0; i < noise.length; i++) { s = (Math.imul(s, 1664525) + 1013904223) | 0; noise[i] = (s >>> 24) / 256 + 0.002; } }
  const out = new Uint8Array((w * h * 3) / 2), k = 219 / 255 / K, c = 224 / 255 / K / 4, uo = w * h, vo = uo + uo / 4;
  for (let y = 0; y < h; y++) { const o = y * w, q = (Math.imul(y + 1, 7919) + Math.imul(seed, 104729)) & 65535; for (let x = 0; x < w; x++) { const p = rb[o + x]; out[o + x] = 16 + k * (0.2126 * (p & 0xffff) + 0.7152 * ga[o + x] + 0.0722 * (p >>> 16)) + noise[q + x]; } }
  for (let y = 0; y < h; y += 2) { const q = (Math.imul(y + 3, 6007) + Math.imul(seed, 7723)) & 65535; for (let x = 0; x < w; x += 2) { const i = y * w + x, a = rb[i], b = rb[i + 1], d = rb[i + w], e = rb[i + w + 1], r = (a & 0xffff) + (b & 0xffff) + (d & 0xffff) + (e & 0xffff), l = (a >>> 16) + (b >>> 16) + (d >>> 16) + (e >>> 16), g = ga[i] + ga[i + 1] + ga[i + w] + ga[i + w + 1], j = (y >> 1) * (w >> 1) + (x >> 1); out[uo + j] = 128 + c * (-0.11457 * r - 0.38543 * g + 0.5 * l) + noise[q + x]; out[vo + j] = 128 + c * (0.5 * r - 0.45415 * g - 0.04585 * l) + noise[q + x + 1]; } }
  return out;
}
/** Something that only changes slowly: drawn once per output frame, then reused by every sub-frame. */
let slow = new Map(), slowT = -1;
export function perFrame(c, key, draw) {
  if (slowT !== frameT) { slow.clear(); slowT = frameT; }
  if (!slow.has(key)) { const cv = new OffscreenCanvas(W * SS, H * SS), q = cv.getContext("2d", { willReadFrequently: true, alpha: false }); q.scale(SS, SS); draw(q); slow.set(key, cv); }
  c.drawImage(slow.get(key), 0, 0, W, H);
}
