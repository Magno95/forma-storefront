import { readFile } from "node:fs/promises";
import { parseEnv } from "node:util";
import { spawn } from "node:child_process";
import pg from "pg";

const [command, arg, ...extra] = process.argv.slice(2);
const usage = "pnpm ops init | dev | publish <file.json> | stop <campagna> | report <campagna> | lookup <riferimento> | alerts [minuti] | reconcile <riferimento> | ship <riferimento>";
const needsArg = ["publish", "stop", "report", "lookup", "reconcile", "ship"];
let db;

async function run() {
  if (extra.length || (!command || command === "help")) {
    if (extra.length) throw new Error(usage);
    console.log(usage);
    return;
  }
  if (needsArg.includes(command) ? !arg : !["init", "dev", "alerts"].includes(command) || (command !== "alerts" && arg)) {
    throw new Error(usage);
  }
  let url = process.env.FORMA_DATABASE_URL;
  if (!url) {
    const env = parseEnv(await readFile(new URL("../medusa/.env", import.meta.url), "utf8"));
    url = env.DATABASE_URL;
    if (!url || !["localhost", "127.0.0.1"].includes(new URL(url).hostname)) {
      throw new Error("Per un database esterno imposta FORMA_DATABASE_URL esplicitamente.");
    }
  }
  if (command === "dev") {
    const child = spawn("pnpm", ["dev"], { stdio: "inherit", env: { ...process.env, FORMA_DATABASE_URL: url } });
    child.on("exit", code => { process.exitCode = code ?? 1; });
    return;
  }
  db = new pg.Client({ connectionString: url, connectionTimeoutMillis: 5000 });
  await db.connect();
  if (command === "init") {
    await db.query(await readFile(new URL("./schema.sql", import.meta.url), "utf8"));
    console.log("Schema forma_ops pronto.");
    return;
  }
  if (command === "publish") {
    const { id, A, B } = JSON.parse(await readFile(arg, "utf8"));
    if (typeof id !== "string" || !/^[a-z0-9][a-z0-9-]{0,79}$/.test(id)) throw new Error("ID campagna non valido.");
    for (const copy of [A, B]) {
      for (const lang of ["it", "en"]) {
        if (typeof copy?.[lang] !== "string" || !copy[lang].trim() || copy[lang].length > 80) {
          throw new Error("Servono testi CTA per A e B in it/en, da 1 a 80 caratteri.");
        }
      }
    }
    await db.query("INSERT INTO forma_ops.campaign (id, copy) VALUES ($1, $2)", [id, { A, B }]);
    console.log("Campagna attiva:", id);
    return;
  }
  if (command === "stop") {
    const result = await db.query("UPDATE forma_ops.campaign SET stopped_at = now() WHERE id = $1 AND stopped_at IS NULL", [arg]);
    if (!result.rowCount) throw new Error("Campagna attiva non trovata.");
    console.log("Campagna conclusa:", arg);
    return;
  }
  if (command === "report") {
    const result = await db.query(await readFile(new URL("./campaign-report.sql", import.meta.url), "utf8"), [arg]);
    if (!result.rowCount) throw new Error("Campagna non trovata.");
    console.table(result.rows);
    return;
  }
  if (command === "alerts") {
    const minutes = Number(arg ?? 5);
    if (!Number.isInteger(minutes) || minutes < 0 || minutes > 525600) throw new Error("Soglia in minuti non valida.");
    const result = await db.query(`SELECT * FROM forma_ops.support WHERE status = 'paid_without_order'
      AND captured_at <= now() - $1 * interval '1 minute' ORDER BY captured_at`, [minutes]);
    console.table(result.rows);
    if (result.rowCount) process.exitCode = 2;
    return;
  }
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(arg)) throw new Error("Serve il riferimento completo del pagamento o dell’ordine.");
  const find = "SELECT * FROM forma_ops.support WHERE payment_ref = $1 OR order_ref = $1";
  const { rows: [record] } = await db.query(find, [arg]);
  if (!record) throw new Error("Riferimento non trovato.");
  if (command === "reconcile") {
    await db.query("INSERT INTO forma_ops.confirmed_order (order_ref) VALUES ($1) ON CONFLICT DO NOTHING", [record.order_ref]);
  }
  if (command === "ship") {
    const result = await db.query("UPDATE forma_ops.confirmed_order SET shipped_at = COALESCE(shipped_at, now()) WHERE order_ref = $1", [record.order_ref]);
    if (!result.rowCount) throw new Error("Ordine ancora da confermare.");
  }
  console.table((await db.query(find, [arg])).rows);
}

try {
  await run();
} catch (error) {
  console.error(error.code === "23505" ? "ID già pubblicato o campagna ancora attiva." : error.message);
  process.exitCode = 1;
} finally {
  await db?.end();
}
