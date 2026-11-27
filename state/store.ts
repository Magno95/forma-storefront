import { configureStore } from "@reduxjs/toolkit";
import { consentReducer } from "../features/privacy/consent-slice";
import { storefrontApi } from "./storefront-api";

export function makeStore() {
  return configureStore({
    reducer: { consent: consentReducer, [storefrontApi.reducerPath]: storefrontApi.reducer },
    middleware: (defaults) => defaults().concat(storefrontApi.middleware),
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
