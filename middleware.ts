import { NextResponse, type NextRequest } from "next/server";
import { pageFromPath } from "@/lib/paths";
import { isSiteAccessRequired, privateHeaders, requestHasSiteAccess } from "@/lib/site-access";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/access") return NextResponse.next();

  const gated = isSiteAccessRequired();
  if (!gated || await requestHasSiteAccess(request)) {
    return NextResponse.next(gated ? { headers: privateHeaders } : undefined);
  }

  // Next strips internal RSC headers before invoking middleware.
  const wantsDocument = request.headers.get("accept")?.includes("text/html");
  if (request.method === "GET" && wantsDocument && (pathname === "/" || pageFromPath(pathname))) {
    const login = new URL("/access", request.url);
    login.searchParams.set("next", pathname === "/" ? "/it" : pathname);
    return NextResponse.redirect(login, { headers: privateHeaders });
  }
  return new NextResponse(null, { status: 401, headers: privateHeaders });
}

export const config = { matcher: ["/:path*"] };
