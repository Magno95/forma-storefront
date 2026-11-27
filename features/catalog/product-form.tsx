"use client";

import { ResourceState } from "@/components/resource-state";
import type { Copy } from "@/lib/copy";
import type { Locale } from "@/lib/model";
import { storePath } from "@/lib/paths";
import { money, sizeDimensions, type Climate, type Size } from "@/lib/commerce";
import { useProductForm } from "./use-product-form";

type ProductLabels = Pick<Copy, "from" | "size" | "sizeHint" | "climate" | "coverPrice" | Size | Climate |
  "add" | "adding" | "added" | "quantityLimit" | "viewCart" | "loadingConfig" | "retry" | "error">;

export function ProductForm({ locale, labels }: { locale: Locale; labels: ProductLabels }) {
  const { catalog, size, setSize, status, setStatus, selected, startingPrice, pending, add } = useProductForm(locale);
  const listedPrice = selected ? money(selected.price, locale) : `${labels.from} ${money(startingPrice, locale)}`;

  return (
    <form className="product-form" aria-labelledby="product-heading" method="post" onSubmit={add} onChange={() => setStatus("idle")}>
      {!catalog.data ? (
        <ResourceState state={catalog.isError ? "error" : "loading"} loading={labels.loadingConfig} error={labels.error}
          retry={catalog.refetch} retryLabel={labels.retry} />
      ) : (
        <>
          <fieldset className="product-options" disabled={pending} aria-describedby="size-hint">
            <legend>{labels.size}</legend>
            <p className="option-hint" id="size-hint">{labels.sizeHint}</p>
            <div className="size-options">
              {catalog.data.configurations.map(({ id }) => (
                <label className="choice-card size-option" key={id}>
                  <input type="radio" name="size" value={id} checked={size === id} required onChange={() => setSize(id)} />
                  <span className="option-name">{labels[id]}</span>
                  <span className="option-dimensions">{sizeDimensions[id]}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="product-options" disabled={pending}>
            <legend>{labels.climate}</legend>
            <div className="climate-options">
              {catalog.data.climates.map((climate) => (
                <label className="choice-card climate-option" key={climate}>
                  <input type="radio" name="climate" value={climate} defaultChecked={climate === "balanced"} />
                  <span className="option-name">{labels[climate]}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </>
      )}
      <div className="configuration-summary">
        <p className="configuration-price">
          <span>{labels.coverPrice}</span>
          <strong aria-live="polite" aria-atomic="true">{listedPrice}</strong>
        </p>
        <button type="submit" className="primary-action" disabled={pending || !catalog.data} data-cta="product_add">
          {pending ? labels.adding : labels.add}
        </button>
      </div>
      <div className="form-feedback" role="status">
        {status === "added" && (
          <>
            <span>{labels.added}</span>
            <a href={storePath(locale, "cart")} className="text-action" data-cta="product_view_cart">{labels.viewCart}</a>
          </>
        )}
        {status === "limit" && labels.quantityLimit}
        {status === "error" && labels.error}
      </div>
    </form>
  );
}
