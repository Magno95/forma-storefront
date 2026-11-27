"use client";

import { ResourceState } from "@/components/resource-state";
import type { Locale } from "@/lib/model";
import { storePath } from "@/lib/paths";
import { money, type Line } from "@/lib/commerce";
import { CartLines } from "./cart-lines";
import { DeliveryFields } from "./delivery-fields";
import type { CartLabels } from "./labels";
import { useCheckout } from "./use-checkout";

export function CartCheckout({ initialCart, locale, labels }: {
  initialCart: Line[]; locale: Locale; labels: CartLabels;
}) {
  const {
    cart, updating, cartError, paymentOptions, setPreferredPayment, status, invalid, feedback,
    amounts, pending, payment, hasWallet, hasCard, start, submit, update,
  } = useCheckout(initialCart, locale);

  if (!cart.length) {
    return (
      <div className="empty-state">
        <p role="status">{labels.emptyCart}</p>
        <a className="primary-action" href={storePath(locale, "product")} data-cta="cart_empty_shop">{labels.shop}</a>
      </div>
    );
  }

  return (
    <form className="cart-grid checkout-form" aria-labelledby="cart-heading" method="post" onSubmit={submit}>
      <div className="checkout-fields" onChange={start}>
        <fieldset className="checkout-section payment-fieldset" disabled={pending || updating}>
          <legend>{labels.payment}</legend>
          {!paymentOptions.data ? (
            <ResourceState state={paymentOptions.isError ? "error" : "loading"} loading={labels.loadingPayments} error={labels.error}
              retry={paymentOptions.refetch} retryLabel={labels.retry} />
          ) : (
            <div className="checkout-payment">
              {hasWallet && (
                <label className="choice-card checkout-wallet">
                  <input type="radio" name="payment" value="demo-apple-pay" checked={payment === "demo-apple-pay"}
                    onChange={() => setPreferredPayment("demo-apple-pay")} />
                  <span>{labels.applePay}</span>
                </label>
              )}
              {hasWallet && hasCard && <p className="checkout-divider">{labels.orPayment}</p>}
              {hasCard && (
                <label className="choice-card checkout-method">
                  <input type="radio" name="payment" value="demo-card" checked={payment === "demo-card"}
                    onChange={() => setPreferredPayment("demo-card")} />
                  {labels.demoCard}
                </label>
              )}
            </div>
          )}
        </fieldset>

        <DeliveryFields labels={labels} pending={pending} invalid={invalid} />

        <section className="checkout-section" aria-labelledby="delivery-heading">
          <h2 id="delivery-heading">{labels.deliveryMethod}</h2>
          <p className="checkout-delivery"><span>{labels.standardDelivery}</span><span>{money(amounts.delivery, locale)}</span></p>
        </section>
      </div>

      <aside className="order-summary" aria-labelledby="summary-heading">
        <h2 id="summary-heading">{labels.summary}</h2>
        <CartLines cart={cart} locale={locale} labels={labels} disabled={updating || pending} update={update} />
        <p className="cart-status" role="status">{updating ? labels.updating : cartError ? labels.error : ""}</p>
        <dl aria-live="polite" aria-atomic="true">
          <div><dt>{labels.subtotal}</dt><dd>{money(amounts.subtotal, locale)}</dd></div>
          <div><dt>{labels.shipping}</dt><dd>{money(amounts.delivery, locale)}</dd></div>
          <div className="summary-total"><dt>{labels.total}</dt><dd>{money(amounts.total, locale)}</dd></div>
        </dl>
        <button type="submit" className="primary-action checkout-submit" disabled={pending || updating || !payment} data-cta="checkout_submit">
          {pending ? labels.ordering : payment === "demo-apple-pay" ? labels.payApple : labels.placeOrder}
        </button>
        <p ref={feedback} className="checkout-feedback" role="status" tabIndex={-1}>
          {pending ? labels.ordering : status === "validation" ? labels.invalidCheckout :
            status === "conflict" ? labels.cartChanged : status === "error" ? labels.error : ""}
        </p>
      </aside>
    </form>
  );
}
