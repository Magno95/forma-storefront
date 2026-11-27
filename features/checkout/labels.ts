import type { Copy } from "@/lib/copy";
import type { Climate, countries, Size } from "@/lib/commerce";

export type CartLabels = Pick<Copy, Size | Climate | (typeof countries)[number] | "product" | "emptyCart" | "shop" |
  "summary" | "subtotal" | "shipping" | "total" | "quantity" | "remove" | "updating" |
  "checkoutDescription" | "contacts" | "shippingAddress" | "deliveryMethod" | "standardDelivery" | "orPayment" |
  "name" | "email" | "address" | "city" | "postalCode" |
  "country" | "countryPrompt" | "payment" | "demoCard" | "applePay" | "payApple" | "placeOrder" |
  "loadingPayments" | "ordering" | "invalidCheckout" | "invalidField" | "cartChanged" | "error" | "retry">;
