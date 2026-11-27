import { randomUUID } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { expect, test } from "@playwright/test";
import { Pool } from "pg";
import { signIn } from "./access-fixture";

test("captured payment can be recovered and shipped without campaign attribution", async ({ page }) => {
  const url = process.env.FORMA_TEST_DATABASE_URL!;
  const db = new Pool({ connectionString: url });
  const env = { ...process.env, FORMA_DATABASE_URL: url };
  const cli = (...args: string[]) => execFileSync(process.execPath, ["operations/cli.mjs", ...args], { env, encoding: "utf8" });
  const checkout = {
    name: "Alex Example", email: "alex@example.test", address: "Via Esempio 10", city: "Milano",
    postalCode: "20121", country: "IT", payment: "demo-card", requestId: randomUUID(), expectedTotal: 91800,
  };
  try {
    cli("init");
    await signIn(page.request);
    await page.request.post("/api/cart", { data: { action: "add", size: "double", climate: "balanced", quantity: 1 } });
    const submit = () => page.request.post("/api/checkout", { data: checkout });
    const attempts = await Promise.all([submit(), submit()]);
    for (const attempt of attempts) expect(attempt.status()).toBe(202);
    await page.goto("/en/confirmation");
    await expect(page.getByRole("heading", { name: "Demo payment received." })).toBeVisible();
    const payment = await page.getByText("Payment reference", { exact: true }).locator("+ dd").innerText();
    expect(cli("lookup", payment)).toContain(checkout.requestId);
    const alert = spawnSync(process.execPath, ["operations/cli.mjs", "alerts", "0"], { env, encoding: "utf8" });
    expect(alert.status).toBe(2);
    expect(alert.stdout).toContain(payment);
    cli("reconcile", payment);
    cli("reconcile", checkout.requestId);
    expect((await submit()).status()).toBe(200);
    expect(cli("ship", checkout.requestId)).toContain("shipped");
    await page.reload();
    await expect(page.getByRole("heading", { name: "Order confirmed." })).toBeVisible();
    await expect(page.getByText("Dispatched")).toBeVisible();
    const capture = await db.query("SELECT exposure_id FROM forma_ops.capture WHERE order_ref = $1", [checkout.requestId]);
    expect(capture.rows).toEqual([{ exposure_id: null }]);
  } finally {
    await db.end();
  }
});
