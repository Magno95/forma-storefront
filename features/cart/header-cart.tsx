"use client";

import type { Locale } from "@/lib/model";
import { storePath } from "@/lib/paths";
import { useCartQuery } from "@/state/storefront-api";

export function HeaderCart({ locale, label }: { locale: Locale; label: string }) {
  const { data } = useCartQuery();
  const count = data?.cart.reduce((total, line) => total + line.quantity, 0);
  const unit = locale === "it" ? (count === 1 ? "articolo" : "articoli") : (count === 1 ? "item" : "items");

  return (
    <a className="header-cart" href={storePath(locale, "cart")} data-cta="nav_cart"
      aria-label={count === undefined ? label : `${label}, ${count} ${unit}`}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 3h3l2.4 11.5a2 2 0 0 0 2 1.5H18M6 6h15l-2 7H7.1" />
        <circle cx="10" cy="20" r="1.2" /><circle cx="18" cy="20" r="1.2" />
      </svg>
      {count !== undefined && <span className="cart-count" aria-hidden="true">{count}</span>}
    </a>
  );
}
