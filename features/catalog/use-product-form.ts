import { useRef, useState, type FormEvent } from "react";
import { track } from "@/lib/analytics";
import type { Locale } from "@/lib/model";
import { climates, configurations, type Size } from "@/lib/commerce";
import { useCatalogQuery } from "@/state/storefront-api";
import { useUpdateCart } from "@/features/cart/cart-client";

export function useProductForm(locale: Locale) {
  const updateCart = useUpdateCart();
  const catalog = useCatalogQuery();
  const [size, setSize] = useState<Size>();
  const [status, setStatus] = useState<"idle" | "pending" | "added" | "limit" | "error">("idle");
  const busy = useRef(false);
  const selected = catalog.data?.configurations.find(({ id }) => id === size);
  const startingPrice = catalog.data?.configurations[0]?.price ?? configurations[0].price;

  const pending = status === "pending";

  async function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || !selected) return;

    const values = new FormData(event.currentTarget);
    busy.current = true;
    setStatus("pending");
    try {
      const climate = climates.find((option) => option === values.get("climate"));
      if (!climate) {
        setStatus("error");
        return;
      }
      const result = await updateCart("add", { size: selected.id, climate, quantity: 1 });
      if (result.status === "conflict") {
        setStatus("limit");
      } else {
        setStatus("added");
        track(locale, { event: "add_to_cart" });
      }
    } catch {
      setStatus("error");
    } finally {
      busy.current = false;
    }
  }

  return { catalog, size, setSize, status, setStatus, selected, startingPrice, pending, add };
}
