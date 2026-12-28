// node robot.mjs <outdir> [clip…]   → <outdir>/<clip>/0000.webp … (30 fps, transparent)
import { chromium } from "playwright"; import { buildSync } from "esbuild"; import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)), [out, ...only] = process.argv.slice(2);
// clip: outfit, camera, seconds, where he looks (seconds → x, y)
const CLIPS = { ai: [1, "close", 7, (t) => [t < 1.2 ? 0 : -0.75, t < 1.2 ? 0 : 0.1]], aibody: [1, "full", 5, () => [-0.4, 0]], camba: [0, "full", 5, () => [-0.2, 0]], web: [2, "full", 5, () => [-0.6, 0]], teacher: [3, "full", 5, () => [-0.6, 0]], chef: [4, "full", 5, () => [-0.6, 0]] };
const js = buildSync({ entryPoints: [path.join(here, "robot.entry.tsx")], bundle: true, write: false, format: "iife", jsx: "automatic", minify: true, define: { "process.env.NODE_ENV": '"production"' } }).outputFiles[0].text;
const one = async ([name, [outfit, cam, secs, look]]) => {
  let sink; const srv = http.createServer((q, r) => { if (q.method === "POST") { const b = []; q.on("data", (d) => b.push(d)); q.on("end", () => { sink(Buffer.concat(b)); r.end(); }); } else if (q.url === "/a.js") r.setHeader("content-type", "text/javascript"), r.end(js); else r.setHeader("content-type", "text/html"), r.end('<style>body{margin:0}#r{width:100vw;height:100vh}</style><div id=r></div><script src=/a.js></script>'); }).listen(0);
  const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), [w, h] = cam === "close" ? [1300, 1100] : [900, 1060], p = await b.newPage({ viewport: { width: w, height: h } }); p.on("pageerror", (e) => console.error(name, e.message));
  await p.goto(`http://localhost:${srv.address().port}/?outfit=${outfit}&cam=${cam}`); await p.waitForFunction("window.ok", null, { timeout: 40000 }); const dir = path.join(out, name); fs.mkdirSync(dir, { recursive: true });
  for (let i = 0; i < secs * 30; i++) { sink = (d) => fs.writeFileSync(path.join(dir, String(i).padStart(4, "0") + ".webp"), d); const [x, y] = look(i / 30); await p.evaluate(`step(${1 / 30},${x},${y},true)`); }
  await b.close(); srv.close(); console.log(name);
};
const todo = Object.entries(CLIPS).filter(([k]) => !only.length || only.includes(k)); await Promise.all([0, 1, 2, 3].map(async () => { while (todo.length) await one(todo.shift()); }));
