import { operationsEnabled } from "@/lib/operations-db";
import { captureCheckout, cartKeyCookie, lookupCookie, lookupOrder } from "@/lib/order-operations";
import { NextRequest, NextResponse } from "next/server";
import { mockService } from "@/lib/mock-service";
import { readJson } from "@/lib/request";
import { privateHeaders, requestHasSiteAccess } from "@/lib/site-access";
import { paymentMethods, summarize } from "@/lib/commerce";
import { cartCookie, mockError, noStore, readCart, readReceipt, receiptCookie, setStoreCookie, validId, validateCheckout } from "@/lib/store-server";

export async function GET(request: NextRequest) {
  if (!await requestHasSiteAccess(request)) return new Response(null, { status: 401, headers: privateHeaders });
  try {
    const options = await mockService.run("payment-options", () => ({ methods: paymentMethods }), request.signal);
    return Response.json(options, { headers: noStore });
  } catch (error) {
    return mockError(error);
  }
}

export async function POST(request: NextRequest) {
  if (!await requestHasSiteAccess(request)) return new Response(null, { status: 401, headers: privateHeaders });
  const data = await readJson(request);
  if (!data) return NextResponse.json({ error: "invalid_body" }, { status: 400, headers: noStore });

  const { invalid, payment, id } = validateCheckout(data);
  if (invalid.length || !id || !payment) {
    return NextResponse.json({ error: "invalid_checkout", fields: invalid }, { status: 422, headers: noStore });
  }

  const durable = operationsEnabled();
  const cart = readCart(request.cookies.get(cartCookie)?.value);
  if (durable && !cart.length) {
    const key = request.cookies.get(lookupCookie)?.value;
    const previous = validId(key) && await lookupOrder(key);
    if (previous && previous.id === id) {
      const { id, payment, total, status } = previous;
      return NextResponse.json({ order: { id, payment, total } }, {
        status: status === "paid_without_order" ? 202 : 200, headers: noStore,
      });
    }
  }
  if (!durable) {
    const previous = readReceipt(request.cookies.get(receiptCookie)?.value);
    if (previous?.id === id) return NextResponse.json({ order: previous }, { headers: noStore });
  }
  if (!cart.length) return NextResponse.json({ error: "empty_cart" }, { status: 409, headers: noStore });

  const { total } = summarize(cart);
  if (data.expectedTotal !== total) {
    return NextResponse.json({ error: "cart_changed" }, { status: 409, headers: noStore });
  }

  try {
    const secure = request.nextUrl.protocol === "https:";
    if (durable) {
      const key = request.cookies.get(cartKeyCookie)?.value;
      // Give pre-migration carts a private retry key before accepting a payment.
      if (!validId(key)) {
        const response = NextResponse.redirect(request.nextUrl, { status: 307, headers: noStore });
        response.cookies.set(cartKeyCookie, crypto.randomUUID(), { httpOnly: true, secure, sameSite: "lax", path: "/", maxAge: 86400 * 14 });
        return response;
      }
      const recorded = await mockService.run("checkout",
        () => captureCheckout(key, id, payment, total, cart), request.signal);
      if (!recorded) return NextResponse.json({ error: "cart_changed" }, { status: 409, headers: noStore });
      const response = NextResponse.json({ order: { id: recorded.id, payment, total } }, {
        status: recorded.status === "paid_without_order" ? 202 : 200, headers: noStore,
      });
      response.cookies.set(lookupCookie, key, { httpOnly: true, secure, sameSite: "lax", path: "/", maxAge: 86400 });
      setStoreCookie(response, secure, cartCookie, []);
      return response;
    }
    const order = await mockService.run("checkout", () => ({ id, payment, total }), request.signal);
    const response = NextResponse.json({ order }, { headers: noStore });
    setStoreCookie(response, secure, receiptCookie, order);
    setStoreCookie(response, secure, cartCookie, []);
    return response;
  } catch (error) {
    return mockError(error);
  }
}
