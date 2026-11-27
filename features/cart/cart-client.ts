import type { Line } from "@/lib/commerce";
import { useAppDispatch } from "@/state/hooks";
import { storefrontApi } from "@/state/storefront-api";
import type { CartAction } from "./change-cart";

export function useUpdateCart() {
  const dispatch = useAppDispatch();
  return async function updateCart(action: CartAction, line: Line) {
    const response = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, ...line }),
    });
    if (response.status === 409) return { status: "conflict" } as const;
    if (!response.ok) throw new Error("Cart update failed");
    const { cart } = await response.json() as { cart: Line[] };
    dispatch((dispatch, getState) => {
      const readingCart = storefrontApi.endpoints.cart.select()(getState()).isLoading;
      dispatch(storefrontApi.util.upsertQueryEntries([{ endpointName: "cart", arg: undefined, value: { cart } }]));
      // Reconcile an earlier read that may still return the pre-update cookie.
      if (readingCart) dispatch(storefrontApi.util.invalidateTags(["Cart"]));
    });
    return { status: "updated", cart } as const;
  };
}
