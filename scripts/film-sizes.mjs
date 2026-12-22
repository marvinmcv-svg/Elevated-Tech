// Writes the byte size of each film for cloudflare/worker.mjs: static assets reach the Worker
// without a content-length, and byte ranges need one. `npm run deploy` runs this first.
import { readdirSync, statSync, writeFileSync } from "node:fs";

const dir = new URL("../public/media/films/", import.meta.url);
const sizes = Object.fromEntries(
  readdirSync(dir)
    .filter((f) => f.endsWith(".mp4"))
    .sort()
    .map((f) => [`/media/films/${f}`, statSync(new URL(f, dir)).size]),
);
writeFileSync(new URL("../cloudflare/film-sizes.json", import.meta.url), JSON.stringify(sizes, null, 2) + "\n");
