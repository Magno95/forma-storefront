import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Climate, Line, PaymentMethod, Size } from "@/lib/commerce";

type Catalog = { configurations: { id: Size; price: number }[]; climates: Climate[] };

export const storefrontApi = createApi({
  reducerPath: "storefrontApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api/" }),
  tagTypes: ["Cart"],
  endpoints: (build) => ({
    cart: build.query<{ cart: Line[] }, void>({
      query: () => "cart",
      providesTags: ["Cart"],
    }),
    catalog: build.query<Catalog, void>({ query: () => "catalog" }),
    paymentOptions: build.query<{ methods: PaymentMethod[] }, void>({ query: () => "checkout" }),
  }),
});

export const { useCartQuery, useCatalogQuery, usePaymentOptionsQuery } = storefrontApi;
