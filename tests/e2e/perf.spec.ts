import { expect, test, type Page } from "@playwright/test";

/**
 * Freeze budgets: no page blocks the main thread long enough to feel stuck.
 * Timing-sensitive, so the "perf" project runs this file on its own, one test at a time (workers: 1),
 * after the functional tests (see playwright.config.ts): parallel browsers on the same
 * machine would otherwise slow each other down and skew the numbers.
 */
/** Records long tasks (main-thread blocks) from the very start of the page. */
async function recordLongTasks(page: Page) {
  await page.addInitScript(() => {
    (window as unknown as { __lt: number[] }).__lt = [];
    try {
      new PerformanceObserver((list) =>
        list.getEntries().forEach((e) => (window as unknown as { __lt: number[] }).__lt.push(Math.round(e.duration))),
      ).observe({ type: "longtask", buffered: true });
    } catch {}
  });
}
const longTasks = (page: Page) => page.evaluate(() => (window as unknown as { __lt: number[] }).__lt ?? []);

/** Scrolls the whole page in steps, then reports reveal targets that never became visible. */
async function scrollThrough(page: Page) {
  return page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    await new Promise((r) => setTimeout(r, 1600));
    return [...document.querySelectorAll<HTMLElement>("[data-reveal]")]
      .filter((el) => el.offsetParent !== null && Number(getComputedStyle(el).opacity) < 0.5)
      .map((el) => el.outerHTML.slice(0, 120));
  });
}

test.describe("no stuck loading states, no freezes", () => {
  // WebGL is covered separately below; here we check the page itself (the hero shows its stills).
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      const get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
        if (/webgl/.test(type)) return null;
        return (get as (...a: unknown[]) => unknown).call(this, type, ...rest);
      } as typeof get;
    });
  });

  for (const path of ["/es", "/es/servicios", "/es/proyectos", "/es/proyectos/restobar-os", "/es/servicios/paginas-web", "/es/colegios", "/es/restaurantes", "/es/nosotros", "/es/contacto"]) {
    test(`${path} scrolls smoothly and reveals all content`, async ({ page }) => {
      await recordLongTasks(page);
      await page.goto(path, { waitUntil: "load" });
      await page.waitForTimeout(500);
      // Start-up (hydration, first animations) and scrolling are budgeted separately: a long
      // start-up is slow, but a block while scrolling is the "freeze" visitors feel.
      const boot = await longTasks(page);
      expect(Math.max(0, ...boot), "longest block while starting up (ms)").toBeLessThan(800);
      await page.evaluate(() => ((window as unknown as { __lt: number[] }).__lt.length = 0));
      const hidden = await scrollThrough(page);
      expect(hidden, "content still hidden after scrolling").toEqual([]);
      const scroll = await longTasks(page);
      expect(Math.max(0, ...scroll), "longest block while scrolling (ms)").toBeLessThan(250);
    });
  }
});

test("hero 3D never blocks slide changes", async ({ page }) => {
  await recordLongTasks(page);
  await page.goto("/es", { waitUntil: "load" });
  // Give the scene time to warm up (or fall back to the stills on a slow GPU)…
  await page.waitForTimeout(9000);
  await page.evaluate(() => ((window as unknown as { __lt: number[] }).__lt.length = 0));
  // …then sit through two automatic slide changes (7.5 s each) and click through the rest.
  await page.waitForTimeout(8000);
  const tabs = page.getByRole("tab");
  const n = await tabs.count();
  for (let i = 0; i < n; i++) {
    await tabs.nth(i).click();
    await page.waitForTimeout(900);
  }
  const lt = await longTasks(page);
  expect(Math.max(0, ...lt), "longest block during slide changes (ms)").toBeLessThan(400);
});

