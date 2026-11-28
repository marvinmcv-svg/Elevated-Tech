import { expect, test, type Page } from "@playwright/test";

/**
 * Lead funnel (leak calculator, /[locale]/diagnostico): the 3 steps, the free estimate,
 * the qualification gate and both routes (qualified → priority review, unqualified → self-serve).
 */

async function answerSteps(page: Page) {
  // Step 1: required fields are enforced
  await page.getByRole("button", { name: "Siguiente" }).click();
  await expect(page.getByText("Completa este dato").first()).toBeVisible();

  await page.getByLabel("Restaurante o café").check();
  await page.getByLabel("¿Cuántas personas te escriben o llaman por semana?").fill("60");
  await page.getByLabel("¿Cuánto te deja una venta promedio? (Bs)").fill("150");
  await page.getByRole("button", { name: "Siguiente" }).click();

  // Step 2
  await page.getByLabel("Al día siguiente o más").check();
  await page.getByLabel("A veces").check();
  await page.getByLabel("Tengo una, pero es lenta o vieja").check();
  await page.getByRole("button", { name: "Siguiente" }).click();

  // Step 3 (close rate stays at the default 3/10)
  await page.getByLabel("¿Cuántas horas por semana se van en tareas repetidas?").fill("12");
  await page.getByRole("button", { name: "Ver cuánto pierdo" }).click();

  // Free value first: the monthly number before any contact details
  await expect(page.getByText("Bs 6.812").first()).toBeVisible();
}

async function unlock(page: Page, role: string, timeline: string, budget: string) {
  const tool = page.locator("#calculadora");
  await tool.getByLabel("Tu nombre").fill("Ana");
  await tool.getByLabel("Nombre de tu negocio").fill("Café Prueba");
  await tool.getByLabel("Tu WhatsApp").fill("77123456");
  await tool.getByLabel("¿Cuál es tu rol?").selectOption(role);
  await tool.getByLabel("¿Cuándo quieres cerrar esta fuga?").selectOption(timeline);
  await tool.getByLabel("Si la solución se paga sola, ¿cuánto podrías invertir?").selectOption(budget);
  const capture = page.waitForResponse("**/api/funnel-capture");
  await tool.getByRole("button", { name: "Ver mi desglose completo" }).click();
  return (await capture).json();
}

test("qualified lead gets the priority review on WhatsApp", async ({ page }) => {
  await page.goto("/es/diagnostico");
  await answerSteps(page);
  const res = await unlock(page, "owner", "now", "10to30k");
  expect(res.qualified).toBe(true);

  const route = page.locator('[data-route="qualified"]');
  await expect(route).toBeVisible();
  await expect(page.getByText("Mensajes que responden tarde").first()).toBeVisible();
  const href = await route.getByRole("link", { name: /Reclamar mi revisión gratis/ }).getAttribute("href");
  expect(href).toContain("wa.me/59177165787");
  expect(decodeURIComponent(href ?? "")).toContain("Café Prueba");
  await expect(page.locator('[data-route="self-serve"]')).toHaveCount(0);
});

test("unqualified lead gets the self-serve fixes, not a sales call", async ({ page }) => {
  await page.goto("/es/diagnostico");
  await answerSteps(page);
  const res = await unlock(page, "employee", "browsing", "lt3k");
  expect(res.qualified).toBe(false);
  await expect(page.locator('[data-route="self-serve"]')).toBeVisible();
  await expect(page.locator('[data-route="qualified"]')).toHaveCount(0);
});

test("the server recomputes qualification instead of trusting the browser", async ({ request }) => {
  const res = await request.post("/api/funnel-capture", {
    data: {
      contact: { name: "X", business: "Y", phone: "7" },
      qualification: { role: "owner", timeline: "now", budget: "not-a-budget" },
      inputs: { inquiriesPerWeek: 1, ticketBs: 1, replySpeed: "instant", afterHours: "always", website: "good", manualHoursPerWeek: 0 },
    },
  });
  expect((await res.json()).qualified).toBe(false);
});

test("home, hero and inner pages link to the calculator", async ({ page }) => {
  await page.goto("/es");
  await page.getByRole("link", { name: "Calcular mi fuga gratis" }).first().click();
  await expect(page).toHaveURL(/\/es\/diagnostico$/);
  await expect(page.locator("h1")).toContainText("¿Cuánta plata pierde tu negocio cada mes?");

  await page.goto("/en/servicios");
  await page.getByRole("link", { name: /Calculate for free what waiting costs you/ }).click();
  await expect(page).toHaveURL(/\/en\/diagnostico$/);
});

test("headline variants can be split-tested with ?h=", async ({ page }) => {
  await page.goto("/es/diagnostico?h=3");
  await expect(page.locator("h1")).toContainText("El diagnóstico flojo");
});

test("calculator works on a phone @mobile", async ({ page }) => {
  await page.goto("/es/diagnostico");
  await answerSteps(page);
  const width = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(width, "no horizontal scroll").toBeLessThanOrEqual(0);
});
