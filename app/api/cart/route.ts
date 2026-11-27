import { operationsEnabled } from "@/lib/operations-db";
import { cartKeyCookie } from "@/lib/order-operations";
import { NextRequest, NextResponse } from "next/server";
import { mockService } from "@/lib/mock-service";
import { readJson } from "@/lib/request";
import { privateHeaders, requestHasSiteAccess } from "@/lib/site-access";
import { changeCart } from "@/features/cart/change-cart";
import { cartCookie, mockError, noStore, parseLine, readCart, setStoreCookie } from "@/lib/store-server";

export async function GET(request: NextRequest) {
  if (!await requestHasSiteAccess(request)) return new Response(null, { status: 401, headers: privateHeaders });
  const cart = readCart(request.cookies.get(cartCookie)?.value);
  return NextResponse.json({ cart }, { headers: noStore });
}

export async function POST(request: NextRequest) {
  if (!await requestHasSiteAccess(request)) return new Response(null, { status: 401, headers: privateHeaders });
  const data = await readJson(request);
  const action = data?.action;
  const line = parseLine(data, action === "set" ? 0 : 1);
  if (!line || (action !== "add" && action !== "set")) {
    return NextResponse.json({ error: "invalid_item" }, { status: 400, headers: noStore });
  }

  const cart = readCart(request.cookies.get(cartCookie)?.value);
  const change = changeCart(cart, action, line);
  if ("error" in change) {
    return NextResponse.json(change, { status: 409, headers: noStore });
  }

  try {
    const next = await mockService.run("cart", () => change.cart, request.signal);
    const response = NextResponse.json({ cart: next }, { headers: noStore });
    if (operationsEnabled() && next.length && (!cart.length || !request.cookies.has(cartKeyCookie))) {
      response.cookies.set(cartKeyCookie, crypto.randomUUID(), { httpOnly: true, path: "/", sameSite: "lax",
        secure: request.nextUrl.protocol === "https:", maxAge: 86400 * 14 });
    }
    setStoreCookie(response, request.nextUrl.protocol === "https:", cartCookie, next);
    return response;
  } catch (error) {
    return mockError(error);
  }
}
