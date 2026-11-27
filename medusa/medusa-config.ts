import { defineConfig, loadEnv } from "@medusajs/framework/utils";

loadEnv(process.env.NODE_ENV || "development", process.cwd());

function required(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}. Run pnpm db:up or configure medusa/.env.`);
  return value;
}

export default defineConfig({
  projectConfig: {
    databaseUrl: required("DATABASE_URL"),
    http: {
      storeCors: "http://localhost:3000,http://127.0.0.1:3000",
      adminCors: "http://localhost:9000,http://127.0.0.1:9000",
      authCors: "http://localhost:9000,http://127.0.0.1:9000",
      jwtSecret: required("JWT_SECRET"),
      cookieSecret: required("COOKIE_SECRET"),
    },
  },
});
