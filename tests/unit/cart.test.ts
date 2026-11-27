import { describe, expect, it } from "vitest";
import { changeCart } from "../../features/cart/change-cart";
import { maxQuantity, summarize, type Line } from "../../lib/commerce";
import { readCart } from "../../lib/store-server";

const item: Line = { size: "double", climate: "cool", quantity: 1 };
const other: Line = { ...item, climate: "warm" };

describe("cart commands", () => {
  it("adds a new configuration and combines only matching lines", () => {
    expect(changeCart([item], "add", other)).toEqual({ cart: [item, other] });
    expect(changeCart([item, other], "add", item)).toEqual({ cart: [{ ...item, quantity: 2 }, other] });
    expect(item.quantity).toBe(1);
  });

  it("accepts the quantity limit and rejects an addition beyond it", () => {
    expect(changeCart([item], "set", { ...item, quantity: maxQuantity })).toEqual({
      cart: [{ ...item, quantity: maxQuantity }],
    });
    expect(changeCart([{ ...item, quantity: maxQuantity }], "add", item)).toEqual({ error: "quantity_limit" });
  });

  it("removes a line at zero and rejects updates to missing lines", () => {
    expect(changeCart([item, other], "set", { ...item, quantity: 0 })).toEqual({ cart: [other] });
    expect(changeCart([], "set", item)).toEqual({ error: "item_missing" });
  });

  it("reads persisted lines and discards invalid entries", () => {
    expect(readCart(JSON.stringify([item, { ...other, quantity: -1 }]))).toEqual([item]);
    expect(readCart("broken")).toEqual([]);
  });

  it("charges shipping once and only on nonempty orders", () => {
    expect(summarize([item, other])).toEqual({ subtotal: 179800, delivery: 1900, total: 181700 });
    expect(summarize([])).toEqual({ subtotal: 0, delivery: 0, total: 0 });
  });
});
