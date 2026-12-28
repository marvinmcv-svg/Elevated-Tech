/* eslint-disable @typescript-eslint/no-require-imports -- plain Node script run outside the app */
/**
 * Captures a real screenshot of every live project in src/content/portfolio*.ts:
 *   public/projects/<key>.webp     desktop, 1440×900 viewport, saved 1200px wide
 *   public/projects/<key>-m.webp   phone, 390×844 @2x, saved 520px wide
 * and writes src/content/screenshots.json (which keys have which shots), so the site only
 * uses images that exist and falls back to the illustrated cover otherwise.
 *
 * Runs in GitHub Actions (.github/workflows/screenshots.yml). Locally:
 *   npm i --no-save playwright sharp && npx playwright install chromium && node scripts/screenshots.cjs [key…]
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const sharp = require("sharp");

const root = path.join(__dirname, "..");
const src = ["portfolio-new.ts", "portfolio-recent.ts", "portfolio.ts"].map((f) => fs.readFileSync(path.join(root, "src/content", f), "utf8")).join("\n");
const all = [...src.matchAll(/key: "([^"]+)",\s*name: "[^"]+",\s*url: "([^"]+)"/g)].map((m) => ({ key: m[1], url: m[2] }));
// `--missing`: only projects that still lack a desktop or phone shot.
const missing = process.argv.includes("--missing");
const only = process.argv.slice(2).filter((a) => a !== "--missing");
const hasShot = (key) => ["", "-m"].every((s) => fs.existsSync(path.join(root, `public/projects/${key}${s}.webp`)));
const list = all.filter((p) => (only.length ? only.includes(p.key) : true) && !(missing && hasShot(p.key)));

const outDir = path.join(root, "public/projects");
const manifestPath = path.join(root, "src/content/screenshots.json");
fs.mkdirSync(outDir, { recursive: true });
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};

const VARIANTS = [
  { id: "desktop", suffix: "", viewport: { width: 1440, height: 900 }, dpr: 1, width: 1200, mobile: false },
  { id: "mobile", suffix: "-m", viewport: { width: 390, height: 844 }, dpr: 2, width: 520, mobile: true },
];

(async () => {
  const browser = await chromium.launch();
  let failures = 0;
  for (const p of list) {
    const got = [];
    for (const v of VARIANTS) {
      const ctx = await browser.newContext({
        viewport: v.viewport,
        deviceScaleFactor: v.dpr,
        isMobile: v.mobile,
        hasTouch: v.mobile,
        locale: "es-BO",
      });
      const page = await ctx.newPage();
      let status = 0;
      page.on("response", (r) => {
        if (r.request().isNavigationRequest() && r.frame() === page.mainFrame()) status = r.status();
      });
      try {
        await page.goto(p.url, { waitUntil: "networkidle", timeout: 45000 }).catch(() => page.waitForLoadState("load"));
        // A paused or broken site must not replace the good screenshot we already have.
        if (status < 200 || status >= 400) throw new Error(`the site answered ${status || "nothing"}, keeping the existing image`);
        // Age gates and cookie notices would hide the page itself.
        await page
          .getByRole("button", { name: /^(s[ií], soy mayor|aceptar|solo lo esencial|entendido)$/i })
          .first()
          .click({ timeout: 1500 })
          .catch(() => {});
        await page.waitForTimeout(5000); // intro animations, fonts, hero video poster
        const text = await page.evaluate(() => document.body.innerText.slice(0, 2000));
        if (/temporarily paused|DEPLOYMENT_PAUSED|Internal Server Error|Application error|setup-required/i.test(text + page.url())) throw new Error("error page, keeping the existing image");
        await page.evaluate(() => window.scrollTo(0, 0));
        const png = await page.screenshot({ type: "png" });
        await sharp(png).resize({ width: v.width }).webp({ quality: 74, effort: 6 }).toFile(path.join(outDir, `${p.key}${v.suffix}.webp`));
        got.push(v.id);
        console.log("✓", p.key, v.id);
      } catch (e) {
        failures++;
        console.warn("✗", p.key, v.id, e.message);
      }
      await ctx.close();
    }
    if (got.length) manifest[p.key] = got;
  }
  await browser.close();
  const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
  fs.writeFileSync(manifestPath, JSON.stringify(sorted, null, 2) + "\n");
  console.log(`Done: ${Object.keys(sorted).length} projects with screenshots, ${failures} failed captures.`);
})();
