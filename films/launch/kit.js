// Product pieces the films are built from: devices, chats, cards, robot staging, and the scene sequencer.
import * as K from "./lib.js";
export const { W, H, B, clamp, mix, prog, outExpo, outCubic, inCubic, inOut, inOutSoft, spring, rnd, mixCol, rgba, at, rr, disc, txt, sprite, put, width, persp, robot, tick } = K;
export const BG = "#060a08", CARD = "#101a15", CARD2 = "#18251e", LINE = "rgba(255,255,255,.10)", GREEN = "#19e36b", WHITE = "#f4f6f1", MUTE = "#93a39a", DIM = "#5b6b62", INK = "#07100b", MINT = "#9df5c0", RED = "#ff6b57";
export const L = (es, en) => ({ es, en });

/* ── stage ── */
let bg;
export const stage = (c, t, gx = 1300, gy = 420, a = 0.3) => K.perFrame(c, [gx, gy, a].join(), (q) => backdrop(q, t, gx, gy, a));
/** Near-black with a green glow and a faint dot grid. Worked out per pixel with grain, so the gradient never bands. */
function backdrop(c, t, gx, gy, a) {
  const w = c.canvas.width, h = c.canvas.height, k = W / w;
  if (!bg) { bg = { im: new ImageData(w, h), fall: new Float32Array(1025), n: new Float32Array(65536 + w), dots: sprite(W + 60, H + 60, 1, (q) => { q.fillStyle = "rgba(255,255,255,.055)"; for (let x = 10; x < W + 60; x += 40) for (let y = 10; y < H + 60; y += 40) q.fillRect(x, y, 2.4, 2.4); }) }; for (let i = 0; i < 1025; i++) bg.fall[i] = (1 - Math.sqrt(i / 1024)) ** 2.4; for (let i = 0; i < bg.n.length; i++) bg.n[i] = rnd(i * 1.37 + 0.11) * 1.5 - 0.25; }
  const px = new Uint32Array(bg.im.data.buffer), X = gx + Math.sin(t * 0.7) * 50, Y = gy + Math.cos(t * 0.6) * 36, f = Math.round(t * 60);
  for (let y = 0; y < h; y++) { const dy = (y * k - Y) ** 2, o = y * w, q = (Math.imul(y + 1, 7919) + Math.imul(f, 15731)) & 65535; for (let x = 0; x < w; x++) { const dx = x * k - X, d = (dx * dx + dy) * 0.001024, g = d < 1024 ? bg.fall[d | 0] * a : 0, n = bg.n[q + x]; px[o + x] = 0xff000000 | ((8 + 99 * g + n) << 16) | ((10 + 217 * g + n) << 8) | (6 + 19 * g + n); } }
  c.putImageData(bg.im, 0, 0); put(c, bg.dots, -30 + Math.sin(t * 0.3) * 14, -30 + Math.cos(t * 0.25) * 10);
}
export const box = (c, x, y, w, h, r, bg = CARD, line = LINE, lw = 2) => { rr(c, x, y, w, h, r); c.fillStyle = bg; c.fill(); if (line) { c.lineWidth = lw; c.strokeStyle = line; c.stroke(); } };
const shadows = new Map();
export function shadow(c, x, y, w, h, r = 40, a = 0.55) { const k = [w, h, r, a].map(Math.round).join() + a; if (!shadows.has(k)) shadows.set(k, K.shadowSprite(w, h, r, 46, a, 34, "#000000")); put(c, shadows.get(k), x, y); }

/* ── type ── */
/** Words in *stars* come out green. Each word rises out of its own line, one after the other. */
export function head(c, lines, x, y, size, t, { align = "left", lh = 1.02, stagger = 0.075, col = WHITE, hi = GREEN, w = 600 } = {}) {
  let n = 0, on = false;
  lines.forEach((ln, li) => {
    const parts = ln.split(" ").map((s) => { if (s.startsWith("*")) on = true; const o = { s: s.replaceAll("*", ""), on }; if (s.endsWith("*")) on = false; return o; });
    const full = parts.map((p) => p.s).join(" "), x0 = align === "center" ? x - width(c, full, size, w) / 2 : x, by = y + li * size * lh; let pre = "";
    parts.forEach((p) => {
      const lt = t - n++ * stagger; if (lt > 0) { const e = outExpo(clamp(lt / 0.75)); c.save(); c.beginPath(); c.rect(-200, by - size * 0.98, W + 400, size * 1.3); c.clip(); c.globalAlpha = clamp(lt / 0.12); at(c, x0 + width(c, pre, size, w), by + (1 - e) * size * 1.15, (1 - e) * 0.05, 1, () => { K.font(c, size, w); c.textAlign = "left"; c.fillStyle = p.on ? hi : col; c.fillText(p.s, 0, 0); }); c.restore(); }
      pre += p.s + " ";
    });
  });
}
export const fitHead = (c, lines, max, want) => Math.min(want, max / Math.max(...lines.map((l) => width(c, l.replaceAll("*", ""), 1))));
export function para(c, lines, x, y, size, t, { col = MUTE, lh = 1.4, align = "left", w = 500 } = {}) { lines.forEach((s, i) => { const p = outExpo(prog(t, i * 0.08, 0.7 + i * 0.08)); c.save(); c.globalAlpha = p; txt(c, s, x, y + i * size * lh + (1 - p) * 30, size, { col, w, align, ls: -0.015 }); c.restore(); }); }
export function eyebrow(c, s, x, y, t) { const p = outExpo(prog(t, 0, 0.6)); c.save(); c.globalAlpha = p; c.fillStyle = GREEN; c.fillRect(x, y - 11, 46 * p, 4); txt(c, s, x + 64, y, 27, { col: GREEN, w: 600, ls: -0.005 }); c.restore(); }
export function wrap(c, s, size, max, w = 500) { const out = []; let cur = ""; for (const x of s.split(" ")) { if (cur && width(c, cur + " " + x, size, w, -0.015) > max) { out.push(cur); cur = x; } else cur = cur ? cur + " " + x : x; } out.push(cur); return out; }
/** Tick list that lands line by line. */
export function checks(c, items, x, y, t, { size = 46, gap = 96, step = 0.32 } = {}) { items.forEach((s, i) => { const lt = t - i * step, p = spring(lt, 2, 0.6); if (p <= 0) return; at(c, x + 28, y + i * gap, 0, p, () => { disc(c, 0, 0, 28, GREEN); tick(c, 0, 0, 24, outCubic(prog(lt, 0.1, 0.35)), INK, 0.27); }); const q = outExpo(prog(lt, 0.04, 0.7)); c.save(); c.globalAlpha = q; txt(c, s, x + 84 + (1 - q) * 50, y + i * gap + size * 0.35, size, { col: WHITE, w: 600, ls: -0.03 }); c.restore(); }); }

/* ── icons (24-unit strokes) ── */
const I = {
  wa: "M4 20l1.3-4.2A8 8 0 1 1 8.3 18.9ZM9 8.5c0 3.5 3 6.5 6.5 6.5l.8-1.8-2-1-1 .9c-1.2-.5-2-1.3-2.5-2.5l.9-1-1-2Z", cal: "M4 6h16v14H4ZM4 10.5h16M8 3.5v4M16 3.5v4M9 15.5l2 2 4-4", doc: "M6 3h8l4 4v14H6ZM14 3v4h4M9 12h6M9 16h6", boxi: "M4 8l8-4 8 4v8.5l-8 4-8-4ZM4 8l8 4 8-4M12 12v8.5", chart: "M4 20h16M7 16v-4M12 16V7M17 16v-7", bell: "M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15ZM10 20.5h4", clock: "M12 3.5a8.5 8.5 0 1 0 .01 0ZM12 7.5V12l3 2", cart: "M3 4h3l2 11h10l2-7.5H7M9.5 19.5h.01M16.5 19.5h.01", bot: "M5 8h14v11H5ZM12 8V4.5M9 13h.01M15 13h.01M2.5 12v3M21.5 12v3", user: "M12 4a4 4 0 1 0 .01 0ZM4.5 20.5c.5-4 3.5-6 7.5-6s7 2 7.5 6", search: "M10.5 4a6.5 6.5 0 1 0 .01 0ZM15.5 15.5 20.5 20.5", bolt: "M13 3 5 13.5h6L10 21l8-10.5h-6Z", fire: "M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.5 1 2 1.5 2C11 8.5 10.5 6 12 3Z", globe: "M12 3.5a8.5 8.5 0 1 0 .01 0ZM3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17",
};
const paths = Object.fromEntries(Object.entries(I).map(([k, d]) => [k, new Path2D(d)]));
export function icon(c, k, x, y, s, col = GREEN, lw = 1.9) { at(c, x - s / 2, y - s / 2, 0, s / 24, () => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = c.lineJoin = "round"; c.stroke(paths[k]); }); }
export const badge = (c, k, x, y, s, bg = GREEN, fg = INK) => { rr(c, x - s / 2, y - s / 2, s, s, s * 0.3); c.fillStyle = bg; c.fill(); icon(c, k, x, y, s * 0.6, fg, 2.1); };

/* ── devices ── */
export const browserSprite = (img, url, w = 1120, h = 740) => sprite(w, h, 1.15, (c) => { box(c, 0, 0, w, h, 24, "#0d1411", "rgba(255,255,255,.18)", 2.5);[RED, "#f0c14b", GREEN].forEach((q, i) => disc(c, 32 + i * 26, 28, 8, q)); rr(c, w / 2 - 210, 11, 420, 34, 17); c.fillStyle = "rgba(255,255,255,.08)"; c.fill(); txt(c, url, w / 2, 35, 18, { col: MUTE, w: 500, align: "center", ls: 0 }); K.image(c, img, 3, 56, w - 6, h - 59, [0, 0, 22, 22], true); }, 4);
export const phoneShot = (img) => sprite(300, 632, 1.2, (c) => { box(c, 0, 0, 300, 632, 48, "#020403", "rgba(255,255,255,.28)", 3); K.image(c, img, 10, 10, 280, 612, 39, true); }, 4);
/** A phone at (x, y) = centre whose screen is drawn live in a 430×880 space. */
export function phone(c, x, y, k, rot, draw) { at(c, x, y, rot, k, () => { shadow(c, -227, -452, 454, 904, 70, 0.6); box(c, -227, -452, 454, 904, 70, "#020403", "rgba(255,255,255,.3)", 3); c.save(); rr(c, -215, -440, 430, 880, 58); c.clip(); c.translate(-215, -440); draw(c); c.restore(); rr(c, -58, -426, 116, 32, 16); c.fillStyle = "#000"; c.fill(); }); }

/* ── conversations ── */
export function bubble(c, s, x, y, max, p, { me = false, size = 27, bg, fg, time } = {}) {
  const ls = wrap(c, s, size, max - 48), w = Math.max(...ls.map((l) => width(c, l, size, 500, -0.015))) + 48, h = ls.length * size * 1.28 + 30 + (time ? 20 : 0); if (p <= 0) return h;
  at(c, me ? x + max : x, y + h, 0, p, () => { rr(c, me ? -w : 0, -h, w, h, me ? [24, 24, 6, 24] : [24, 24, 24, 6]); c.fillStyle = bg || (me ? GREEN : "#22312a"); c.fill(); ls.forEach((l, i) => txt(c, l, (me ? -w : 0) + 24, -h + 42 + i * size * 1.28 - (27 - size) * 0.5, size, { col: fg || (me ? INK : WHITE), w: 500, ls: -0.015 })); if (time) txt(c, time, me ? -18 : w - 18, -12, 16, { col: rgba(me ? "#07100b" : "#f4f6f1", 0.6), w: 500, align: "right", ls: 0 }); }); return h;
}
export function typing(c, x, y, t, col = "#22312a") { rr(c, x, y, 104, 54, 27); c.fillStyle = col; c.fill(); for (let i = 0; i < 3; i++) disc(c, x + 28 + i * 24, y + 27 - Math.max(0, Math.sin(t * 13 - i * 0.9)) * 9, 7, MINT); }
/** WhatsApp-style thread. msgs: {at, s, me, type (seconds of typing dots first)} — older ones slide up as new ones arrive. */
export function thread(c, lt, { name, status, avatar, msgs, w = 430, h = 880 }) {
  c.fillStyle = "#0b120e"; c.fillRect(0, 0, w, h); const M = 18, iw = w - M * 2, hs = msgs.map((m) => bubble(c, m.s, 0, 0, iw * 0.88, 0) + 14), bottom = h - 104; let total = 0;
  msgs.forEach((m, i) => (total += hs[i] * outCubic(prog(lt, m.at - (m.type ? m.type : 0.02), m.at + 0.22 - (m.type || 0))))); let y = Math.min(150, bottom - total);
  c.save(); c.beginPath(); c.rect(0, 122, w, bottom - 118); c.clip();
  msgs.forEach((m, i) => { const bw = iw * 0.88, x = m.me ? w - M - bw : M; if (m.type && lt > m.at - m.type && lt < m.at) typing(c, m.me ? w - M - 104 : M, y, lt, m.me ? "#145c36" : "#22312a"); bubble(c, m.s, x, y, bw, lt > m.at ? spring(lt - m.at, 2.2, 0.62) : 0, { me: m.me }); y += hs[i]; }); c.restore();
  c.fillStyle = "#131e18"; c.fillRect(0, 0, w, 122); if (avatar) K.image(c, avatar, 22, 54, 56, 56, 28); else { disc(c, 50, 82, 28, "#22312a"); icon(c, "user", 50, 82, 32, MINT); } txt(c, name, 94, 78, 27, { col: WHITE }); txt(c, status, 94, 104, 18, { col: GREEN, w: 500, ls: 0 });
  c.fillStyle = "#0b120e"; c.fillRect(0, bottom + 8, w, 110); rr(c, M, h - 80, iw - 66, 52, 26); c.fillStyle = "#1a2720"; c.fill(); disc(c, w - M - 26, h - 54, 26, GREEN); icon(c, "bolt", w - M - 26, h - 54, 28, INK);
}
export function notif(c, x, y, w, p, ic, title, body, { bg = "rgba(28,42,34,.97)", tint = GREEN, time, h = 108 } = {}) { if (p <= 0) return; at(c, x + w / 2, y + h / 2, 0, 0.7 + 0.3 * p, () => { c.save(); c.globalAlpha = clamp(p * 1.6); box(c, -w / 2, -h / 2, w, h, 28, bg, LINE); badge(c, ic, -w / 2 + 56, 0, 64, tint); txt(c, title, -w / 2 + 106, -9, 26, { col: WHITE }); txt(c, body, -w / 2 + 106, 27, 23, { col: MUTE, w: 500, ls: -0.01 }); if (time) txt(c, time, w / 2 - 24, -9, 19, { col: DIM, w: 500, align: "right", ls: 0 }); c.restore(); }); }

/* ── sequencer ── */
/** scenes: [{b: beats, draw(c, t, X), into: how it arrives, cues(t0)}]. */
export function film(id, music, scenes) {
  let t0 = 0; const S = scenes.map((s) => { const o = { ...s, t0, t1: t0 + s.b * B }; t0 = o.t1; return o; }), X = {}, D = 0.42;
  return {
    id, dur: t0, init(lang, img) { Object.assign(X, { lang, img, s: (o) => (o && o[lang] !== undefined ? o[lang] : o), cache: {}, memo(k, f) { return (this.cache[k] ??= f()); } }); },
    draw(c, t) {
      const i = Math.max(0, S.findLastIndex((s) => t >= s.t0 - D / 2)), s = S[i], p = i ? prog(t, s.t0 - D / 2, s.t0 + D / 2) : 1, lt = t - s.t0 + D / 2; const play = (q, u) => { const z = 1 + 0.0085 * u; c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2); q.draw(c, u, X); c.restore(); }; // a slow camera push keeps settled scenes alive
      if (p >= 1) return play(s, lt); const o = S[i - 1], ot = t - o.t0 + D / 2, e = inOut(p), k = s.into || "push";
      if (k === "push" || k === "side") { const d = k === "push" ? [0, H] : [W, 0]; for (const [q, u, f] of [[o, ot, -e], [s, lt, 1 - e]]) { c.save(); c.translate(d[0] * f, d[1] * f); c.beginPath(); c.rect(0, 0, W, H); c.clip(); play(q, u); c.restore(); } }
      else if (k === "dive") { c.save(); if (p < 0.5) { const z = 1 + inCubic(p * 2) * 1.8; c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2); play(o, ot); } else { const z = 0.62 + 0.38 * outCubic(p * 2 - 1); c.fillStyle = BG; c.fillRect(0, 0, W, H); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2); play(s, lt); } c.restore(); const f = 1 - Math.abs(p * 2 - 1); c.fillStyle = rgba(BG, f * f * 0.9); c.fillRect(0, 0, W, H); }
      else { play(o, ot); const r = (g) => outCubic(clamp(p * 1.25 - g)) * 1250; [[0, MINT], [0.1, GREEN]].forEach(([g, col]) => disc(c, W / 2, H / 2, r(g), col)); c.save(); c.beginPath(); c.arc(W / 2, H / 2, Math.max(0.01, r(0.2)), 0, 7); c.clip(); play(s, lt); c.restore(); }
    },
    info() { const cues = []; S.forEach((s, i) => { if (i) cues.push({ type: s.into === "ring" ? "sweep" : "whoosh", t: s.t0 - D / 2, v: 1 }); (s.cues || []).forEach(([type, at, v = 1]) => cues.push({ type, t: s.t0 - D / 2 + at, v })); }); return { dur: t0, cues, music, marks: S.map((s) => s.t0), beats: scenes.map((s) => s.b), chapters: S.filter((s) => s.ch).map((s) => ({ at: +(s.t0 + (s.t0 ? 0.3 : 0)).toFixed(2), label: s.ch })) }; },
  };
}
/** Closing card, the same in every film: logo, the offer, how to reach us. */
export const closing = (line) => ({ b: 8, into: "ring", cues: [["logo", 0.35], ["pop", 1.5, 0.6]], draw(c, t, X) {
  c.fillStyle = BG; c.fillRect(0, 0, W, H); stage(c, t, W / 2, 1000, 0.42); at(c, W / 2, H / 2, 0, 1 + 0.02 * outCubic(prog(t, 0, 4)), () => { c.translate(-W / 2, -H / 2);
    K.lockup(c, W / 2, 330, 104, t - 0.2, GREEN, WHITE); const ls = X.s(line); head(c, ls, W / 2, 545, fitHead(c, ls, 1500, 96), t - 0.6, { align: "center" });
    const p = spring(t - 1.45, 1.9, 0.6); if (p > 0) at(c, W / 2, 800, 0, p * (1 + 0.012 * Math.sin(t * 6)), () => { rr(c, -300, -58, 600, 116, 58); c.fillStyle = GREEN; c.fill(); icon(c, "wa", -222, 0, 60, INK, 2); txt(c, "+591 77165787", -170, 17, 52, { col: INK }); });
    para(c, [X.s(L("Llamada gratis de 20 minutos. Sales con un plan.", "Free 20-minute call. You leave with a plan."))], W / 2, 930, 34, t - 1.7, { align: "center" }); });
} });
