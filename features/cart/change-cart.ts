import { lineKey, maxQuantity, type Line } from "../../lib/commerce";

export type CartAction = "add" | "set";
type CartChange = { cart: Line[] } | { error: "item_missing" | "quantity_limit" };

/** The API validates the line and its quantity before applying the command. */
export function changeCart(cart: Line[], action: CartAction, line: Line): CartChange {
  const key = lineKey(line);
  const prior = cart.find((entry) => lineKey(entry) === key);
  if (action === "set" && !prior) return { error: "item_missing" };

  const quantity = action === "add" ? (prior?.quantity ?? 0) + line.quantity : line.quantity;
  if (quantity > maxQuantity) return { error: "quantity_limit" };
  if (!prior) return { cart: [...cart, { ...line, quantity }] };
  if (quantity === 0) return { cart: cart.filter((entry) => lineKey(entry) !== key) };
  return { cart: cart.map((entry) => lineKey(entry) === key ? { ...line, quantity } : entry) };
}
