import { amplitudeApiKey, amplitudeConsentCookie } from "./amplitude-config";
import { consentCookie, consentMaxAge, type Locale } from "./model";
import { pageFromPath } from "./paths";

type StoreEvent =
  | { event: "storefront_view" | "add_to_cart" | "begin_checkout" | "checkout_response_received" }
  | { event: "home_view" }
  | { event: "home_section_view"; section_id: string }
  | { event: "cta_click"; cta_id: string }
  | { event: "web_vital"; vital_name: "LCP" | "INP" | "CLS" | "TTFB"; vital_value: number; vital_id: string };

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function cookieValue(name: string) {
  const cookie = document.cookie.split("; ").find((entry) => entry.startsWith(`${name}=`));
  return cookie?.slice(name.length + 1);
}

export function analyticsConsent() {
  const choice = cookieValue(consentCookie);
  return choice === "granted" || choice === "denied" ? choice : null;
}

export function needsAmplitudeConsent() {
  return Boolean(amplitudeApiKey) && cookieValue(amplitudeConsentCookie) !== "granted";
}

function hasAmplitudeConsent() {
  return analyticsConsent() === "granted" && !needsAmplitudeConsent();
}

type Amplitude = typeof import("@amplitude/analytics-browser");
let amplitudeReady: Promise<Amplitude | undefined> | undefined;

function loadAmplitude(apiKey: string) {
  return amplitudeReady ??= import("@amplitude/analytics-browser").then(async (amplitude) => {
    if (!hasAmplitudeConsent()) {
      amplitudeReady = undefined;
      return;
    }

    await amplitude.init(apiKey, {
      serverZone: process.env.NEXT_PUBLIC_AMPLITUDE_SERVER_ZONE === "EU" ? "EU" : "US",
      autocapture: false,
      remoteConfig: { fetchRemoteConfig: false },
      enableDiagnostics: false,
      trackingOptions: { ipAddress: false },
      cookieOptions: { domain: "", expiration: consentMaxAge / 86400, secure: location.protocol === "https:" },
    }).promise;

    return amplitude;
  }).catch(() => {
    // Measurements can retry on the next event if the chunk fails to load.
    amplitudeReady = undefined;
    return undefined;
  });
}

function dataLayer() {
  return window.dataLayer ??= [];
}

function tagArguments(..._args: unknown[]) {
  // The Google tag API expects an arguments object on the data layer.
  return arguments;
}

export function track(locale: Locale, event: StoreEvent) {
  if (analyticsConsent() !== "granted") return;

  const pathname = window.location.pathname;
  const page = pageFromPath(pathname);
  if (!page) return;

  const { event: eventName, ...details } = event;
  const properties = {
    ...details,
    locale,
    page_type: page,
    page_location: window.location.origin + pathname,
  };

  dataLayer().push({ event: eventName, ...properties, cta_id: eventName === "cta_click" ? event.cta_id : null });

  if (!amplitudeApiKey || needsAmplitudeConsent()) return;
  void loadAmplitude(amplitudeApiKey).then((amplitude) => {
    if (amplitude && hasAmplitudeConsent()) return amplitude.track(eventName, properties).promise;
  }).catch(() => {
    // Analytics failures must not interrupt the storefront.
  });
}

export function revokeAnalytics() {
  if (window.dataLayer) {
    dataLayer().push(tagArguments("consent", "update", { analytics_storage: "denied" }));
  }
  if (!amplitudeApiKey) return;

  const keyPrefix = amplitudeApiKey.slice(0, 10);
  function clearAmplitudeStorage(amplitude?: Amplitude) {
    amplitude?.setOptOut(true);
    document.cookie = `AMP_${keyPrefix}=; Path=/; Max-Age=0; SameSite=Lax`;
    try {
      localStorage.removeItem(`AMP_unsent_${keyPrefix}`);
    } catch {
      // The browser can block access to local storage.
    }
  }

  clearAmplitudeStorage();
  void amplitudeReady?.then(clearAmplitudeStorage);
}

export function loadTagManager() {
  const id = process.env.NEXT_PUBLIC_GTM_ID;
  if (!id || !/^GTM-[A-Z0-9]+$/.test(id) || analyticsConsent() !== "granted") return;
  if (document.getElementById("forma-gtm")) return;

  // GTM consumes consent defaults before the gtm.js trigger. The existing
  // queue contains app events emitted while the container was downloading.
  dataLayer().unshift(
    tagArguments("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    }),
    { "gtm.start": Date.now(), event: "gtm.js" },
  );

  const script = document.createElement("script");
  script.id = "forma-gtm";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
  document.head.append(script);
}
