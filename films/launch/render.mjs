// node render.mjs <film> <es|en> <out.mp4> [--scale 2] [--fps 60] [--jobs 4]
// node render.mjs <film> <es|en> <outdir> --stills 0.2,1.5,...      (PNG per time, for review)
// node render.mjs <film> <es|en> <out.wav> --audio               (soundtrack only)
// node render.mjs <film> <es|en> <out.mkv> --from 7 --to 10      (picture only, to patch a scene)
// A finished film also gets <out>.json with its length and chapters. Needs ffmpeg, python3 with numpy + scipy, and the robot frames from robot.mjs.
import { chromium } from "playwright";
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { spawn, execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url"; import { createRequire } from "node:module";
const here = path.dirname(fileURLToPath(import.meta.url)), pub = path.join(here, "../../public"), [film, lang, out, ...rest] = process.argv.slice(2);
const opt = (k, d) => { const i = rest.indexOf("--" + k); return i < 0 ? d : rest[i + 1]; }, scale = +opt("scale", 1), fps = +opt("fps", 60), jobs = +opt("jobs", 4), stills = opt("stills", null);
const fonts = process.env.GEIST_FONTS || path.dirname(createRequire(import.meta.url).resolve("geist/font/sans")) + "/fonts", size = [1920 * scale, 1080 * scale], bot = process.env.ROBOT_FRAMES || path.join(here, "robot");
async function worker(run) {
  let sink; const srv = http.createServer((q, r) => {
    if (q.method === "POST") { const b = []; q.on("data", (d) => b.push(d)); q.on("end", async () => { await sink(Buffer.concat(b)); r.end(); }); return; }
    const u = decodeURIComponent(q.url.split("?")[0]), f = u.startsWith("/fonts/") ? path.join(fonts, u.includes("Mono") ? "geist-mono" : "geist-sans", path.basename(u)) : u.startsWith("/bot/") ? path.join(bot, u.slice(5)) : /^\/(projects|robot)\//.test(u) ? path.join(pub, u) : path.join(here, path.basename(u));
    if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader("content-type", { ".js": "text/javascript", ".html": "text/html" }[path.extname(f)] || "application/octet-stream"); fs.createReadStream(f).pipe(r);
  }).listen(0);
  const b = await chromium.launch({ args: ["--disable-accelerated-2d-canvas", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await b.newPage(); p.on("pageerror", (e) => console.error("page:", e.message)); p.on("console", (m) => m.type() === "error" && !/favicon|404/.test(m.text()) && console.error(m.text()));
  await p.goto(`http://localhost:${srv.address().port}/page.html?film=${film}&lang=${lang}&scale=${scale}`); const info = await p.evaluate("window.ready");
  await run({ info, frames: (a, b) => p.evaluate(`frames(${a},${b},${fps})`), onFrame: (fn) => (sink = fn) }); await b.close(); srv.close(); return info;
}
const ff = (a) => { const c = spawn("ffmpeg", ["-v", "error", "-y", ...a], { stdio: ["pipe", "inherit", "inherit"] }); return { write: (b) => new Promise((r) => (c.stdin.write(b) ? r() : c.stdin.once("drain", r))), end: () => new Promise((r) => { c.on("close", r); c.stdin.end(); }) }; };
const raw = ["-f", "rawvideo", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_range", "tv", "-s", size.join("x"), "-r", fps, "-i", "-"];
if (stills) {
  fs.mkdirSync(out, { recursive: true }); const ts = stills.split(",").map(Number);
  await Promise.all(Array.from({ length: Math.min(jobs, ts.length) }, (_, j) => worker(async ({ frames, onFrame }) => { for (let k = j; k < ts.length; k += jobs) { const f = ff([...raw, "-frames:v", "1", "-vf", "scale=in_color_matrix=bt709:in_range=tv,format=rgb24", path.join(out, `${film}-${String(k).padStart(2, "0")}.png`)]); onFrame(f.write); { const i = Math.round(ts[k] * fps); await frames(i, i + 1); } await f.end(); } })));
} else if (rest.includes("--audio")) {
  await worker(async ({ info }) => fs.writeFileSync(out + ".json", JSON.stringify(info))); execFileSync("python3", [path.join(here, "audio.py"), out + ".json", out], { stdio: "inherit" });
} else if (opt("from", null)) {
  const a = Math.round(opt("from") * fps), b = Math.round(opt("to") * fps), f = ff([...raw, "-c:v", "libx264", "-preset", "veryfast", "-crf", "8", out]);
  await worker(async ({ frames, onFrame }) => { onFrame(f.write); await frames(a, b); }); await f.end();
} else {
  const tmp = fs.mkdtempSync(path.join(path.dirname(path.resolve(out)), ".seg-")); let n, info, next = 0; const CH = 45, t0 = Date.now();
  await Promise.all(Array.from({ length: jobs }, () => worker(async (w) => { info = w.info; n = Math.round(info.dur * fps); while (next * CH < n) { const k = next++, f = ff([...raw, "-c:v", "libx264", "-preset", "veryfast", "-crf", "8", path.join(tmp, `${String(k).padStart(4, "0")}.mkv`)]); w.onFrame(f.write); await w.frames(k * CH, Math.min(n, (k + 1) * CH)); await f.end(); } })));
  fs.writeFileSync(path.join(tmp, "list.txt"), Array.from({ length: Math.ceil(n / CH) }, (_, k) => `file '${String(k).padStart(4, "0")}.mkv'`).join("\n")); fs.writeFileSync(path.join(tmp, "cues.json"), JSON.stringify(info));
  execFileSync("python3", [path.join(here, "audio.py"), path.join(tmp, "cues.json"), path.join(tmp, "a.wav")], { stdio: "inherit" });
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-i", path.join(tmp, "list.txt"), "-i", path.join(tmp, "a.wav"), "-c:v", "libx264", "-preset", "medium", "-crf", "15", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", "-shortest", out], { stdio: "inherit" });
  fs.rmSync(tmp, { recursive: true }); fs.writeFileSync(out.replace(/\.mp4$/, ".json"), JSON.stringify({ duration: +info.dur.toFixed(2), chapters: info.chapters })); console.log(out, ((Date.now() - t0) / 1000).toFixed(0) + "s");
}
