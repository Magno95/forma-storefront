import { Pool } from "pg";

export function operationsEnabled() {
  return Boolean(process.env.FORMA_DATABASE_URL);
}

let pool: Pool | undefined;
export function operationsDb() {
  if (!operationsEnabled()) throw new Error("FORMA_DATABASE_URL is required");
  if (pool) return pool;
  pool = new Pool({
    connectionString: process.env.FORMA_DATABASE_URL,
    max: 4,
    connectionTimeoutMillis: 3000,
    statement_timeout: 5000,
  });
  // Idle connections can be closed by PostgreSQL between requests.
  pool.on("error", err => console.error("forma_ops: idle database connection closed", err.name));
  return pool;
}
