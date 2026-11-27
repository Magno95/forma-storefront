import type { Page } from "@playwright/test";

export async function fillAddress(page: Page, postcode = "20121") {
  await page.getByLabel("Full name").fill("Alex Example");
  await page.getByLabel("Email").fill("alex@example.test");
  await page.getByLabel("Street address").fill("Via Esempio 10");
  await page.getByLabel("City").fill("Milano");
  await page.getByLabel("Postal code").fill(postcode);
  await page.getByLabel("Country").selectOption("IT");
}
