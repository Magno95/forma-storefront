import { useRef, useState, type FormEvent } from "react";
import { useUpdateCart } from "@/features/cart/cart-client";
import { track } from "@/lib/analytics";
import type { Locale } from "@/lib/model";
import { storePath } from "@/lib/paths";
import { summarize, type Line, type PaymentMethod } from "@/lib/commerce";
import { usePaymentOptionsQuery } from "@/state/storefront-api";

export function useCheckout(initialCart: Line[], locale: Locale) {
  const updateCart = useUpdateCart();
  const [cart, setCart] = useState(initialCart);
  const [updating, setUpdating] = useState(false);
  const [cartError, setCartError] = useState(false);
  const paymentOptions = usePaymentOptionsQuery(undefined, { skip: cart.length === 0 });
  const [preferredPayment, setPreferredPayment] = useState<PaymentMethod>("demo-card");
  const [status, setStatus] = useState<"idle" | "pending" | "validation" | "conflict" | "error">("idle");
  const [invalid, setInvalid] = useState<string[]>([]);
  const requestId = useRef<string | null>(null);
  const busy = useRef(false);
  const started = useRef(false);
  const feedback = useRef<HTMLParagraphElement>(null);
  const amounts = summarize(cart);
  const pending = status === "pending";
  const methods = paymentOptions.data?.methods ?? [];
  const payment = methods.includes(preferredPayment) ? preferredPayment : methods[0];
  const hasWallet = methods.includes("demo-apple-pay");
  const hasCard = methods.includes("demo-card");

  function start() {
    if (started.current) return;
    started.current = true;
    track(locale, { event: "begin_checkout" });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || !payment) return;

    const formData = new FormData(event.currentTarget);
    start();
    busy.current = true;
    setStatus("pending");
    setInvalid([]);
    requestId.current ??= crypto.randomUUID();

    let navigating = false;
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(formData), requestId: requestId.current, expectedTotal: amounts.total }),
      });
      if (response.ok) {
        navigating = true;
        track(locale, { event: "checkout_response_received" });
        window.location.assign(storePath(locale, "confirmation"));
      } else if (response.status === 422) {
        const result = await response.json() as { fields: string[] };
        setInvalid(result.fields);
        setStatus("validation");
      } else {
        setStatus(response.status === 409 ? "conflict" : "error");
      }
    } catch {
      setStatus("error");
    } finally {
      if (!navigating) {
        busy.current = false;
        feedback.current?.focus();
      }
    }
  }

  async function update(line: Line, quantity: number) {
    if (busy.current) return;
    busy.current = true;
    setUpdating(true);
    setCartError(false);
    try {
      const result = await updateCart("set", { ...line, quantity });
      if (result.status === "conflict") {
        setCartError(true);
        return;
      }
      setCart(result.cart);
    } catch {
      setCartError(true);
    } finally {
      busy.current = false;
      setUpdating(false);
    }
  }

  return {
    cart, updating, cartError, paymentOptions, setPreferredPayment, status, invalid, feedback,
    amounts, pending, payment, hasWallet, hasCard, start, submit, update,
  };
}
