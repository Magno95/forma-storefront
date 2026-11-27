const key = process.env.MEDUSA_PUBLISHABLE_KEY;
if (!key) throw new Error("Imposta MEDUSA_PUBLISHABLE_KEY con la chiave del canale Forma.");

async function store(path, body) {
  const response = await fetch(`http://127.0.0.1:9000/store/${path}`, {
    method: body === undefined ? "GET" : "POST",
    headers: { "Content-Type": "application/json", "x-publishable-api-key": key },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(`${path} (HTTP ${response.status}): ${data.message}`);
  return data;
}

// Ogni esecuzione crea un ordine nel database locale.
const { regions } = await store("regions");
const region = regions.find(region => region.name === "Forma Europa");
if (!region) throw new Error("Regione Forma assente. Esegui pnpm seed.");
const { products } = await store(`products?handle=forma-cover&region_id=${region.id}&fields=*variants`);
const variant = products[0]?.variants.find(variant => variant.sku === "FORMA-QUEEN-BALANCED");
if (!variant) throw new Error("Variante Forma assente dal canale di vendita.");

const { cart } = await store("carts", {
  region_id: region.id,
  email: "alex@example.test",
  shipping_address: {
    first_name: "Alex", last_name: "Example", address_1: "Via Esempio 10",
    city: "Milano", postal_code: "20121", country_code: "it",
  },
  items: [{ variant_id: variant.id, quantity: 1 }],
});
const { shipping_options } = await store(`shipping-options?cart_id=${cart.id}`);
const shipping = shipping_options.find(option => option.name === "Forma Standard");
if (!shipping) throw new Error("Spedizione Forma Standard assente per questo carrello.");
await store(`carts/${cart.id}/shipping-methods`, { option_id: shipping.id });
const { payment_collection } = await store("payment-collections", { cart_id: cart.id });
await store(`payment-collections/${payment_collection.id}/payment-sessions`, { provider_id: "pp_system_default" });
const result = await store(`carts/${cart.id}/complete`, {});
if (result.type !== "order") throw new Error(result.error?.message || "Ordine non completato");
const order = result.order;
console.log(`Ordine #${order.display_id} · ${order.total} ${order.currency_code.toUpperCase()}\nhttp://127.0.0.1:9000/app/orders/${order.id}`);
