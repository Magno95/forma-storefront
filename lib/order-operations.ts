import type { Line, PaymentMethod } from "./commerce";
import { operationsDb } from "./operations-db";

export const cartKeyCookie = "forma_cart_key";
export const lookupCookie = "forma_order_lookup";

export async function lookupOrder(key: string) {
  const result = await operationsDb().query<{
    id: string; payment: PaymentMethod; total: number; payment_ref: string;
    status: "paid_without_order" | "awaiting_dispatch" | "shipped";
  }>(`SELECT s.order_ref AS id, s.method AS payment, s.cents AS total, s.payment_ref, s.status
      FROM forma_ops.capture p JOIN forma_ops.support s USING (order_ref) WHERE p.cart_key = $1`, [key]);
  return result.rows[0];
}

export async function captureCheckout(key: string, reference: string, method: PaymentMethod, cents: number, cart: Line[]) {
  const db = operationsDb();
  // Separate commits model the provider accepting payment before the order system responds.
  await db.query(`INSERT INTO forma_ops.capture (cart_key, order_ref, method, cents, lines)
    VALUES ($1, $2, $3, $4, $5)
    ON CONFLICT DO NOTHING`, [key, reference, method, cents, JSON.stringify(cart)]);

  const match = await db.query(`SELECT order_ref FROM forma_ops.capture WHERE cart_key = $1
    AND method = $2 AND cents = $3 AND lines = $4::jsonb`, [key, method, cents, JSON.stringify(cart)]);
  if (!match.rowCount) return null;
  if (process.env.FORMA_HOLD_CONFIRMATION !== method) {
    await db.query(`INSERT INTO forma_ops.confirmed_order (order_ref) VALUES ($1)
      ON CONFLICT DO NOTHING`, [match.rows[0].order_ref]);
  }
  return lookupOrder(key);
}
