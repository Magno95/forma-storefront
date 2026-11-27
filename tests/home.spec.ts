import { expect, test } from "@playwright/test";
import { signIn } from "./access-fixture";

test("Italian homepage tracks consented sections and interactions without an experiment", async ({ page, context }) => {
  await signIn(page.request);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("https://www.googletagmanager.com/**", (route) => route.fulfill({ body: "" }));
  await page.route("https://api.eu.amplitude.com/**", (route) => route.abort());
  const campaignCalls: string[] = [];
  page.on("request", (request) => {
    if (request.url().endsWith("/api/campaign")) campaignCalls.push(request.url());
  });
  await page.goto("/it");
  await expect(page.locator("section[data-home-section]")).toHaveCount(12);
  await expect(page.getByRole("heading", { name: "Black Friday", exact: true })).toHaveCount(1);
  expect(await page.evaluate(() => window.dataLayer)).toBeUndefined();
  await page.getByRole("button", { name: "Accetta analytics" }).click();
  await expect
    .poll(() => page.evaluate(() => window.dataLayer))
    .toEqual(
      expect.arrayContaining([
        expect.objectContaining({ event: "home_view", locale: "it" }),
        expect.objectContaining({ event: "home_section_view", section_id: "offer" }),
      ]),
    );
  const menu = page.getByRole("button", { name: "Apri menu" });
  await menu.click();
  await expect(page.getByRole("dialog", { name: "Navigazione" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  const tab = page.getByRole("tab", { name: "Monitora sonno e salute" });
  await tab.click();
  await expect(tab).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("heading", { name: "Scopri come hai dormito davvero" })).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => window.dataLayer))
    .toEqual(expect.arrayContaining([expect.objectContaining({ event: "cta_click", cta_id: "home_features_health" })]));
  await tab.press("ArrowRight");
  const autopilot = page.getByRole("tab", { name: "Si regola da solo" });
  await expect(autopilot).toBeFocused();
  await expect(autopilot).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel", { name: "Si regola da solo" })).toBeVisible();
  const couples = page.getByRole("tab", { name: "Coppie" });
  await couples.press("End");
  await expect(page.getByRole("tabpanel", { name: "Russare" })).toContainText("Pensato per notti più tranquille");
  const promotion = page.locator("#promo-bar-click");
  await expect(promotion).not.toBeInViewport();
  await page.evaluate(() => window.scrollBy(0, -64));
  await expect(promotion).toBeInViewport();
  await expect(menu).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  expect(campaignCalls).toEqual([]);
  expect((await context.cookies()).some((cookie) => cookie.name === "forma_campaign_visitor")).toBe(false);
  await page.locator('[data-home-section="offer"] a').click();
  await expect(page).toHaveURL(/\/it\/pod$/);
});

test("desktop offer, Pod details and night carousel work with analytics declined", async ({ page }) => {
  await signIn(page.request);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/it");
  await page.getByRole("button", { name: "Rifiuta analytics" }).click();
  const promotion = page.locator("#promo-bar-click");
  const promoBar = page.locator("#promo_bar");
  const desktopBar = page.locator(".home-navigation-desktop-bar");
  const scrollTo = (position: number) => page.evaluate(async (y) => {
    window.scrollTo(0, y);
    // Check the settled scroll state even when the expected value doesn't change.
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
  }, position);

  await expect(promotion).toBeInViewport();
  await scrollTo(600);
  await expect(promotion).not.toBeInViewport();
  await expect(promoBar).toHaveAttribute("inert", "");
  await expect(desktopBar).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect
    .poll(() => desktopBar.evaluate((bar) => {
      const box = bar.getBoundingClientRect();
      return [Math.round(box.left), Math.round(box.top), Math.round(box.width)];
    }))
    .toEqual([0, 0, 1440]);
  await scrollTo(584);
  await expect(promoBar).toHaveAttribute("inert", "");
  await scrollTo(564);
  await expect(promotion).toBeInViewport();
  await expect(desktopBar).toHaveCSS("border-radius", "0px");
  await scrollTo(580);
  await expect(promoBar).not.toHaveAttribute("inert");
  await scrollTo(596);
  await expect(promotion).not.toBeInViewport();
  await scrollTo(1);
  await expect(promotion).toBeInViewport();
  await expect(desktopBar).toHaveCSS("border-radius", "0px");
  await scrollTo(0);
  await expect(desktopBar).toHaveCSS("border-radius", "10px");
  await expect(promoBar).not.toHaveAttribute("inert");
  await expect(promotion).toBeInViewport();
  await promotion.click();
  const offer = page.getByRole("dialog", { name: "Scopri i nostri Saldi Black Friday" });
  await expect(offer).toBeVisible();
  await offer.getByRole("button", { name: "Salta la domanda" }).click();
  await expect(offer.getByRole("link", { name: "Accedi all’offerta" })).toHaveAttribute("href", "/it/pod");
  await offer.getByRole("button", { name: "Chiudi offerta" }).click();
  await scrollTo(600);
  await expect(promotion).not.toBeInViewport();
  const hub = page.getByRole("button", { name: "Dettagli Hub" });
  await hub.click();
  await expect(hub).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator('[data-pod-card="1"] .grid')).toHaveAttribute("aria-hidden", "false");
  await page.getByRole("button", { name: "Momento successivo" }).click();
  await expect(page.getByRole("button", { name: "Vai al momento 2" })).toHaveAttribute("aria-current", "true");
  const footer = page.locator("#footer");
  await footer.getByRole("button", { name: "Cambia regione" }).click();
  const region = page.getByRole("dialog", { name: "Cambia regione" });
  await expect(region.getByRole("link", { name: "English" })).toHaveAttribute("href", "/en");
  await page.keyboard.press("Escape");
  await footer.getByRole("button", { name: "Impostazioni dei cookie" }).click();
  await expect(page.getByRole("button", { name: "Rifiuta analytics" })).toBeVisible();
  expect(await page.evaluate(() => window.dataLayer)).toBeUndefined();
});
