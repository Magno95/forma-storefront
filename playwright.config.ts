import { defineConfig } from "@playwright/test";
import { localTestAccessKey } from "./tests/access-fixture";

const external = process.env.TEST_BASE_URL;
const database = process.env.FORMA_TEST_DATABASE_URL;
if (database && (external || new URL(database).pathname !== "/forma_ops_test")) {
  throw new Error("Operations tests require a local storefront and a dedicated forma_ops_test database.");
}
const baseURL = external || "http://localhost:4173";

export default defineConfig({
  testDir: "tests",
  testMatch: database ? "**/operations.spec.ts" : "**/*.spec.ts",
  testIgnore: database ? [] : ["**/operations.spec.ts"],
  workers: 2,
  use: { baseURL, trace: external ? "off" : "retain-on-failure" },
  webServer: external ? undefined : {
    command: "pnpm build && pnpm start --port 4173",
    url: new URL("/access", baseURL).href,
    timeout: 180_000,
    env: {
      FORMA_DATABASE_URL: database || "",
      FORMA_HOLD_CONFIRMATION: database ? "demo-card" : "",
      MOCK_SCENARIO: database ? "instant" : "normal",
      NEXT_PUBLIC_AMPLITUDE_API_KEY: database ? "" : "forma-playwright-test-key",
      NEXT_PUBLIC_AMPLITUDE_SERVER_ZONE: "EU",
      NEXT_PUBLIC_GTM_ID: "GTM-FORMATEST",
      SITE_ACCESS_KEY: localTestAccessKey,
    },
  },
});
