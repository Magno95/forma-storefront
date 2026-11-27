import type { Locale } from "@/lib/model";
import { lineKey, maxQuantity, money, sizeDimensions, unitPrice, type Line } from "@/lib/commerce";
import type { CartLabels } from "./labels";

export function CartLines({ cart, locale, labels, disabled, update }: {
  cart: Line[];
  locale: Locale;
  labels: CartLabels;
  disabled: boolean;
  update: (line: Line, quantity: number) => void;
}) {
  return (
    <ul className="cart-lines">
      {cart.map((line) => {
        const key = lineKey(line);
        return (
          <li className="cart-line" key={key}>
            <img src="/images/forma-product-small.webp" width={720} height={540} alt="" />
            <div className="cart-line-copy">
              <h3>{labels.product}</h3>
              <p>{labels[line.size]} · {sizeDimensions[line.size]} · {labels[line.climate]}</p>
              <strong>{money(unitPrice(line.size) * line.quantity, locale)}</strong>
              <div className="cart-line-controls">
                <label htmlFor={`qty-${key}`}>{labels.quantity}</label>
                <span className="select-control">
                  <select id={`qty-${key}`} value={line.quantity} disabled={disabled}
                    onChange={(event) => void update(line, Number(event.target.value))}>
                    {Array.from({ length: maxQuantity }, (_, index) => index + 1).map((quantity) => (
                      <option key={quantity} value={quantity}>{quantity}</option>
                    ))}
                  </select>
                </span>
                <button className="text-action" type="button" disabled={disabled}
                  onClick={() => void update(line, 0)} data-cta="cart_remove">
                  {labels.remove}
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
