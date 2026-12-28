import { expect, test, type Page } from "@playwright/test";
import { projects, screenshotsOf } from "../../src/content/portfolio";
import { services } from "../../src/content/services";

/**
 * End-to-end checks for the whole site: every page renders, navigation works and nothing stays
 * stuck behind a loading state. Freeze/timing budgets live in perf.spec.ts.
 */

const LOCALES = ["es", "en"] as const;
const STATIC = ["", "/servicios", "/proyectos", "/colegios", "/restaurantes", "/nosotros", "/contacto"];
const ALL_PATHS = LOCALES.flatMap((l) => [
  ...STATIC.map((p) => `/${l}${p}`),
  ...services.map((s) => `/${l}/servicios/${s.slug}`),
  ...projects.map((p) => `/${l}/proyectos/${p.key}`),
]);

/** Collects page errors and console errors (ignoring third-party noise). */
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const text = m.text();
    if (/googletagmanager|google-analytics|favicon/i.test(text)) return;
    errors.push(`console: ${text}`);
  });
  return errors;
}

test.describe("every page renders", () => {
  for (const path of ALL_PATHS) {
    test(`${path}`, async ({ page }) => {
      const errors = watchErrors(page);
      const res = await page.goto(path);
      expect(res?.status(), "HTTP status").toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();
      await expect(page.locator("header").first()).toBeVisible();
      await expect(page.locator("footer")).toBeAttached();
      expect(await page.locator("h1").count(), "exactly one h1").toBe(1);
      const lang = await page.getAttribute("html", "lang");
      expect(lang).toBe(path.split("/")[1]);
      expect(errors).toEqual([]);
    });
  }
});

test.describe("no stuck loading states", () => {
  test("content is visible even if scripts fail to boot", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    // (without JS, Chrome also disables native lazy-loading, so don't wait for every image)
    await page.goto("/es/servicios", { waitUntil: "domcontentloaded" });
    const opacity = await page.locator("[data-reveal]").first().evaluate((el) => getComputedStyle(el).opacity);
    expect(opacity).toBe("1");
    await ctx.close();
  });

  test("jumping down the home page shows the contact form right away", async ({ page }) => {
    await page.goto("/es");
    await page.waitForTimeout(1500);
    await page.locator("#contacto").evaluate((el) => el.scrollIntoView());
    await expect(page.locator("#contacto form")).toBeInViewport();
    await expect
      .poll(() => page.locator("#contacto [data-reveal]").last().evaluate((el) => Number(getComputedStyle(el).opacity)), { timeout: 4000 })
      .toBeGreaterThan(0.9);
  });
});

test.describe("navigation", () => {
  test("header links reach every main page", async ({ page }) => {
    await page.goto("/es");
    const nav = page.getByRole("navigation", { name: "Principal" });
    for (const [label, path] of [
      ["Servicios", "/es/servicios"],
      ["Proyectos", "/es/proyectos"],
      ["Colegios", "/es/colegios"],
      ["Restaurantes", "/es/restaurantes"],
      ["Nosotros", "/es/nosotros"],
      ["Contacto", "/es/contacto"],
    ]) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(path);
      await expect(nav.getByRole("link", { name: label, exact: true })).toHaveAttribute("aria-current", "page");
      await expect(page.locator("h1")).toBeVisible();
      expect(await page.evaluate(() => window.scrollY), "new page starts at the top").toBeLessThan(5);
    }
  });

  test("language toggle keeps you on the same page", async ({ page }) => {
    await page.goto("/es/proyectos/restobar-os");
    await page.getByRole("link", { name: "Switch to English" }).first().click();
    await expect(page).toHaveURL("/en/proyectos/restobar-os");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("service page → case study → next project", async ({ page }) => {
    await page.goto("/es/servicios/agentes-ia");
    const cases = page.locator("#casos");
    await expect(cases.getByRole("listitem").first()).toBeVisible();
    const name = (await cases.locator("h3").first().innerText()).trim();
    await cases.locator("h3 a").first().click();
    await expect(page).toHaveURL(/\/es\/proyectos\/[a-z0-9-]+$/);
    await expect(page.locator("h1")).toHaveText(name);
    await page.getByRole("link", { name: /Siguiente proyecto/ }).click();
    await expect(page).toHaveURL(/\/es\/proyectos\/[a-z0-9-]+$/);
  });

  test("every service page lists real case studies", async ({ page }) => {
    for (const s of services) {
      await page.goto(`/es/servicios/${s.slug}`);
      expect(await page.locator("#casos li").count(), s.slug).toBeGreaterThan(0);
    }
  });

  test("mobile menu opens, navigates and closes @mobile", async ({ page }) => {
    await page.goto("/es");
    await page.getByRole("button", { name: "Abrir menú" }).click();
    const menu = page.locator("#mobile-menu");
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: /Proyectos/ }).click();
    await expect(page).toHaveURL("/es/proyectos");
    await expect(menu).toBeHidden();
  });
});

test.describe("projects", () => {
  test("thumbnails are real images or instant covers, never live iframes", async ({ page }) => {
    await page.goto("/es/proyectos");
    const cards = page.locator(".pf-grid > li");
    await expect(cards).toHaveCount(projects.length);
    // Hovering a card must not start loading the live site.
    await cards.first().hover();
    await page.waitForTimeout(600);
    expect(await page.locator(".pf-grid iframe").count()).toBe(0);
    // Every captured screenshot actually loads.
    const withShots = projects.filter((p) => screenshotsOf(p.key).desktop || screenshotsOf(p.key).mobile).length;
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(800);
    const broken = await page.locator(".pf-grid img").evaluateAll((imgs) =>
      (imgs as HTMLImageElement[]).filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
    );
    expect(broken).toEqual([]);
    expect(await page.locator(".pf-grid img").count()).toBeGreaterThanOrEqual(withShots);
  });

  test("filters narrow the grid", async ({ page }) => {
    await page.goto("/es/proyectos");
    await page.getByRole("button", { name: /^Colegios/ }).click();
    await expect(page.locator(".pf-grid > li")).toHaveCount(projects.filter((p) => p.category === "schools").length);
    await page.getByRole("button", { name: /^Todos/ }).click();
    await expect(page.locator(".pf-grid > li")).toHaveCount(projects.length);
  });

  test("live preview window opens and closes", async ({ page }) => {
    await page.goto("/es/proyectos/restobar-os");
    await page.getByRole("button", { name: "Probar en vivo" }).click();
    const dialog = page.locator("dialog.preview-dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { name: "RestoBar OS" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
});

test("lead form opens from the header and closes", async ({ page }) => {
  await page.goto("/es/servicios");
  await page.locator("header").getByRole("button", { name: /Cotiza gratis/ }).first().click();
  const dialog = page.locator("dialog[open]");
  await expect(dialog).toHaveCount(1);
  await expect(dialog.locator("input").first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog[open]")).toHaveCount(0);
});

test("sitemap lists every page", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const path of ALL_PATHS) expect(xml, path).toContain(`${path}</loc>`);
});
