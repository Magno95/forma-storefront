// Cached storefront clients may still post to the retired experiment endpoint.
export function POST() {
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
