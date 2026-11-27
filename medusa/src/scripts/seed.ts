import type { ExecArgs, LinkDefinition } from "@medusajs/framework/types";
import { ContainerRegistrationKeys, Modules, ProductStatus } from "@medusajs/framework/utils";
import {
  createDefaultsWorkflow, createInventoryLevelsWorkflow, createProductsWorkflow,
  createRegionsWorkflow, createShippingOptionsWorkflow, createShippingProfilesWorkflow,
  createStockLocationsWorkflow, updateStoresWorkflow,
} from "@medusajs/medusa/core-flows";

const prices = { double: 899, queen: 999, king: 1099 };
const climates = ["cool", "balanced", "warm"];
const countries = ["it", "de", "fr", "es", "nl"];
const variants = Object.entries(prices).flatMap(([size, price]) => climates.map(climate => ({
  title: `${size} / ${climate}`,
  sku: `FORMA-${size}-${climate}`.toUpperCase(),
  options: { Size: size, Climate: climate },
  manage_inventory: true,
  prices: [{ currency_code: "eur", amount: price }],
})));

export default async function seed({ container }: ExecArgs) {
  const link = container.resolve(ContainerRegistrationKeys.LINK);
  const fulfillment = container.resolve(Modules.FULFILLMENT);
  const inventory = container.resolve(Modules.INVENTORY);
  async function ensureLink(relation: LinkDefinition) {
    if (!(await link.list(relation)).length) await link.create(relation);
  }

  await createDefaultsWorkflow(container).run();
  const [store] = await container.resolve(Modules.STORE).listStores();
  const channel = store.default_sales_channel_id;
  if (!channel) throw new Error("Missing default sales channel");

  const [region] = await container.resolve(Modules.REGION).listRegions({ name: "Forma Europa" });
  if (!region) {
    await createRegionsWorkflow(container).run({ input: { regions: [{
      name: "Forma Europa", currency_code: "eur", countries, payment_providers: ["pp_system_default"],
    }] } });
  }

  let [location] = await container.resolve(Modules.STOCK_LOCATION).listStockLocations({ name: "Forma Milano" });
  if (!location) {
    const { result } = await createStockLocationsWorkflow(container).run({ input: { locations: [{
      name: "Forma Milano", address: { address_1: "Via Esempio 10", city: "Milano", country_code: "it" },
    }] } });
    location = result[0];
  }
  await updateStoresWorkflow(container).run({ input: { selector: { id: store.id }, update: {
    name: "Forma", default_location_id: location.id,
    supported_currencies: [{ currency_code: "eur", is_default: true }],
  } } });
  const stockLocation = { [Modules.STOCK_LOCATION]: { stock_location_id: location.id } };
  await ensureLink({ [Modules.SALES_CHANNEL]: { sales_channel_id: channel }, ...stockLocation });
  await ensureLink({ ...stockLocation, [Modules.FULFILLMENT]: { fulfillment_provider_id: "manual_manual" } });

  let [profile] = await fulfillment.listShippingProfiles({ type: "default" });
  if (!profile) {
    const { result } = await createShippingProfilesWorkflow(container).run({ input: {
      data: [{ name: "Forma Standard", type: "default" }],
    } });
    profile = result[0];
  }
  let [set] = await fulfillment.listFulfillmentSets({ name: "Forma Europa" }, { relations: ["service_zones"] });
  if (!set) {
    set = await fulfillment.createFulfillmentSets({
      name: "Forma Europa", type: "shipping", service_zones: [{
        name: "Forma Europa", geo_zones: countries.map(country_code => ({ type: "country" as const, country_code })),
      }],
    });
  }
  await ensureLink({ ...stockLocation, [Modules.FULFILLMENT]: { fulfillment_set_id: set.id } });
  const zone = set.service_zones[0].id;
  const options = await fulfillment.listShippingOptions({ name: "Forma Standard" });
  if (!options.some(option => option.service_zone_id === zone)) {
    await createShippingOptionsWorkflow(container).run({ input: [{
      name: "Forma Standard", price_type: "flat", provider_id: "manual_manual",
      service_zone_id: zone, shipping_profile_id: profile.id,
      type: { label: "Standard", description: "Spedizione demo", code: "standard" },
      prices: [{ currency_code: "eur", amount: 19 }],
      rules: [
        { attribute: "enabled_in_store", operator: "eq", value: "true" },
        { attribute: "is_return", operator: "eq", value: "false" },
      ],
    }] });
  }

  const [product] = await container.resolve(Modules.PRODUCT).listProducts({ handle: "forma-cover" });
  if (!product) {
    await createProductsWorkflow(container).run({ input: { products: [{
      title: "Forma Cover", handle: "forma-cover", status: ProductStatus.PUBLISHED,
      shipping_profile_id: profile.id, sales_channels: [{ id: channel }],
      options: [{ title: "Size", values: Object.keys(prices) }, { title: "Climate", values: climates }],
      variants,
    }] } });
  }

  const items = await inventory.listInventoryItems({ sku: variants.map(variant => variant.sku) });
  const levels = await inventory.listInventoryLevels({ location_id: location.id });
  const missing = items.filter(item => !levels.some(level => level.inventory_item_id === item.id));
  if (missing.length) {
    await createInventoryLevelsWorkflow(container).run({ input: { inventory_levels: missing.map(item => ({
      inventory_item_id: item.id, location_id: location.id, stocked_quantity: 20,
    })) } });
  }
}
