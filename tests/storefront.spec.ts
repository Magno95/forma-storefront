import { randomUUID } from "node:crypto";
import { gunzipSync } from "node:zlib";
import { expect, test } from "@playwright/test";
import { signIn, testOrigin } from "./access-fixture";

import { fillAddress } from "./checkout-fixture";

test("checks out with Apple Pay demo, updates quantity, and reloads the receipt", async ({ page }) => {
  await signIn(page.request);
  await page.goto("/en");
  const headerCart = page.getByRole("navigation").getByRole("link", { name: /^Cart\b/ });
  await expect(headerCart).toHaveText("0");
  await expect(page.getByRole("heading", { name: "Let the night take shape." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Designed for the night." })).toBeVisible();
  await page.getByRole("button", { name: "Decline analytics" }).click();
  await expect(page.getByRole("heading", { name: "Optional measurement" })).toHaveCount(0);
  await page.getByRole("link", { name: "Explore Forma" }).click();

  await expect(page.getByRole("heading", { name: "Forma Cover", level: 1 })).toBeVisible();
  const size = page.getByRole("group", { name: "Bed size" });
  const climate = page.getByRole("group", { name: "Preferred climate" });
  await expect(size.getByRole("radio")).toHaveCount(3);
  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(size.getByRole("radio", { name: /Double/ })).toBeFocused();
  await size.getByRole("radio", { name: /Queen.*160 × 200 cm/ }).check();
  await expect(page.getByText("€999.00", { exact: true })).toBeVisible();
  await expect(climate.getByRole("radio", { name: "Balanced" })).toBeChecked();
  await climate.getByRole("radio", { name: "Balanced" }).press("ArrowLeft");
  await expect(climate.getByRole("radio", { name: "Cool" })).toBeChecked();
  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(headerCart).toHaveAccessibleName("Cart, 1 item");
  await page.getByRole("link", { name: "View cart" }).click();
  await expect(page.getByRole("heading", { name: "Cart", exact: true })).toBeVisible();
  const summary = page.getByRole("complementary", { name: "Order summary" });
  await expect(summary.getByRole("heading", { name: "Forma Cover" })).toBeVisible();
  await expect(page.getByRole("group", { name: "Contact details" }).getByLabel("Email")).toBeVisible();
  await expect(page.getByRole("group", { name: "Shipping address" }).getByLabel("Street address")).toBeVisible();

  await page.getByLabel("Quantity").selectOption("2");
  await expect(headerCart).toHaveText("2");
  await expect(summary.getByText("€2,017.00")).toBeVisible();
  await page.reload();
  await expect(page.getByLabel("Quantity")).toHaveValue("2");
  await expect(headerCart).toHaveAccessibleName("Cart, 2 items");

  await fillAddress(page, "abcde");
  await page.getByLabel("Apple Pay demo").check();
  await summary.getByRole("button", { name: "Simulate Apple Pay" }).click();
  await expect(page.getByLabel("Postal code")).toHaveAttribute("aria-invalid", "true");
  await page.getByLabel("Postal code").fill("20121");
  await summary.getByRole("button", { name: "Simulate Apple Pay" }).click();

  await expect(page).toHaveURL(/\/en\/confirmation$/);
  await expect(page.getByRole("heading", { name: "Order confirmed." })).toBeVisible();
  await expect(page.getByText("Apple Pay demo", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText("Order reference")).toBeVisible();
  await expect(headerCart).toHaveText("0");
  await headerCart.click();
  await expect(page.getByText("Your cart is empty.")).toBeVisible();
});

test("server validates the cart, totals, payment and repeated checkout", async ({ request }) => {
  await signIn(request);
  const checkout = {
    name: "Alex Example",
    email: "alex@example.test",
    address: "Via Esempio 10",
    city: "Milano",
    postalCode: "20121",
    country: "IT",
    payment: "demo-card",
    requestId: randomUUID(),
    expectedTotal: 91800,
  };
  expect((await request.post("/api/checkout", { data: checkout })).status()).toBe(409);
  const badItem = await request.post("/api/cart", {
    data: { action: "add", size: "unsupported", climate: "balanced", quantity: 1 },
  });
  expect(badItem.status()).toBe(400);
  const item = { action: "add", size: "double", climate: "balanced", quantity: 1 };
  expect((await request.post("/api/cart", { data: item })).ok()).toBe(true);
  expect((await request.post("/api/cart", { data: { ...item, quantity: 5 } })).status()).toBe(409);
  const invalid = await request.post("/api/checkout", { data: { ...checkout, payment: "card", email: "alex" } });
  expect(invalid.status()).toBe(422);
  expect((await invalid.json()).fields).toEqual(expect.arrayContaining(["payment", "email"]));
  expect((await request.post("/api/checkout", { data: { ...checkout, expectedTotal: 1 } })).status()).toBe(409);
  const response = await request.post("/api/checkout", { data: checkout });
  expect(response.ok()).toBe(true);
  const receipt = await response.json();
  expect(receipt).toEqual({ order: { id: checkout.requestId, total: 91800, payment: "demo-card" } });
  expect(await (await request.post("/api/checkout", { data: checkout })).json()).toEqual(receipt);
});

test("emits visits and clicks after consent", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await signIn(page.request);
  await page.route("https://www.googletagmanager.com/**", (route) =>
    route.fulfill({ contentType: "text/javascript", body: "/* GTM stub */" }),
  );
  if (!process.env.TEST_BASE_URL) {
    await page.route("https://api.eu.amplitude.com/**", (route) => route.abort());
  }
  await page.goto("/it/pod");
  expect(await page.evaluate(() => window.dataLayer)).toBeUndefined();
  await page.getByRole("button", { name: "Accetta analytics" }).click();
  await expect(page.getByRole("heading", { name: "Misurazione facoltativa" })).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => window.dataLayer)).toEqual(expect.arrayContaining([
    expect.objectContaining({ event: "storefront_view", locale: "it", page_type: "product" }),
  ]));
  await page.getByRole("group", { name: "Misura del letto" }).getByRole("radio", { name: /Matrimoniale/ }).check();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await page.getByRole("button", { name: "Aggiungi al carrello" }).click();
  await expect(page.getByText("Aggiunto al carrello.")).toBeVisible();
  const headerCart = page.getByRole("navigation").getByRole("link", { name: /^Carrello\b/ });
  await expect(headerCart).toHaveAccessibleName("Carrello, 1 articolo");
  await expect.poll(() => page.evaluate(() => window.dataLayer)).toEqual(expect.arrayContaining([
    expect.objectContaining({ event: "cta_click", cta_id: "product_add" }),
    expect.objectContaining({ event: "add_to_cart", page_type: "product" }),
  ]));
  await headerCart.click();
  await page.getByRole("button", { name: "Rimuovi" }).click();
  await expect(headerCart).toHaveAccessibleName("Carrello, 0 articoli");
});

test("sends Amplitude events with renewed consent and stops after revocation", async ({ page, context }) => {
  test.skip(Boolean(process.env.TEST_BASE_URL), "Uses the Amplitude configuration of the local test build.");
  await signIn(page.request);
  await context.addCookies([{ name: "forma_analytics", value: "granted", url: testOrigin }]);

  const events: Array<{ event_type: string; device_id: string; event_properties: Record<string, unknown> }> = [];
  await page.route("https://www.googletagmanager.com/**", (route) => route.fulfill({ body: "/* GTM stub */" }));
  await page.route("https://api.eu.amplitude.com/2/httpapi", async (route) => {
    const request = route.request();
    const body = request.postDataBuffer();
    if (body) {
      const decoded = request.headers()["content-encoding"] === "gzip" ? gunzipSync(body) : body;
      events.push(...JSON.parse(decoded.toString()).events);
    }
    await route.fulfill({ json: { code: 200 } });
  });

  await page.goto("/en/pod?debug=private-value");
  await expect(page.getByText(/Google Analytics and Amplitude/)).toBeVisible();
  expect((await context.cookies()).some(({ name }) => name.startsWith("AMP_"))).toBe(false);
  expect(events).toEqual([]);

  await page.getByRole("button", { name: "Allow analytics" }).click();
  await expect.poll(() => events).toEqual(expect.arrayContaining([expect.objectContaining({
    event_type: "storefront_view",
    event_properties: { locale: "en", page_type: "product", page_location: `${testOrigin}/en/pod` },
  })]));
  const deviceId = events[0].device_id;

  await page.getByRole("radio", { name: /Double/ }).check();
  await page.getByRole("button", { name: "Add to cart" }).click();
  await page.getByRole("link", { name: "View cart" }).click();
  await fillAddress(page, "20121");
  await page.getByRole("button", { name: "Place demo order" }).click();
  await expect(page).toHaveURL(/\/en\/confirmation$/);
  await expect.poll(() => events).toEqual(expect.arrayContaining(
    ["add_to_cart", "begin_checkout", "checkout_response_received"].map((event_type) =>
      expect.objectContaining({ event_type, device_id: deviceId }),
    ),
  ));

  await page.getByRole("button", { name: "Analytics preferences" }).click();
  await Promise.all([
    page.waitForEvent("load"),
    page.getByRole("button", { name: "Decline analytics" }).click(),
  ]);
  expect((await context.cookies()).some(({ name }) => name === "forma_amplitude" || name.startsWith("AMP_"))).toBe(false);
  const eventCount = events.length;
  await page.goto("/en/pod");
  await page.getByRole("link", { name: "Forma Home" }).click();
  expect(events).toHaveLength(eventCount);
});

test("recovers the configurator after a catalog request fails", async ({ page }) => {
  await signIn(page.request);
  await page.route("**/api/catalog", (route) => route.fulfill({ status: 503 }), { times: 1 });
  await page.goto("/en/pod");
  const add = page.getByRole("button", { name: "Add to cart" });
  await expect(add).toBeDisabled();
  await page.getByRole("button", { name: /retry|try again/i }).click();
  await expect(page.getByRole("group", { name: "Bed size" }).getByRole("radio")).toHaveCount(3);
  await expect(add).toBeEnabled();
});
