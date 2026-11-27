# 07 — Product Analytics, Tracking & Privacy
## Tracking plan prima del codice
Definire eventi da domande business: quali utenti vedono prodotto, configurano, aggiungono al carrello, iniziano checkout e acquistano? Eventi con nome stabile e proprietà tipizzate, owner, trigger, identity, consent category, versione e regole dedup. Non confondere pageview con impression di componente o click con successo della mutazione. Purchase è ordine confermato secondo definizione del business, non click sul pulsante.

| Evento canonico | Trigger | Proprietà |
|---|---|---|
| product_viewed | pagina prodotto effettivamente vista | product_id, market, currency |
| experiment_exposed | superficie eleggibile mostrata | experiment_id, variant, assignment_id |
| add_to_cart | mutazione carrello confermata | sku, quantity, value, currency |
| checkout_started | ingresso checkout | cart_id, value |
| purchase | ordine confermato | transaction_id, value, currency |

Definire valuta e revenue (lordo/netto, tasse, shipping, refund), timestamp, anonymous ID e user ID. Evitare PII nei payload e URL; non inviare email in analytics ordinaria. Hashing non rende automaticamente dati anonimi. Distinguere event properties da user properties; proprietà mutabili possono causare ambiguità storica.

## Architettura provider-independent
```
UI/business action → typed domain event → consent gate → adapters
                                     ├→ GTM dataLayer → GA4/ads
                                     ├→ Amplitude SDK
                                     └→ backend order events → approved server destinations
```

```ts
type Purchase = {transaction_id:string; value:number; currency:string};
function trackPurchase(p: Purchase) {
 if (!analyticsConsentGranted()) return;
 window.dataLayer?.push({ecommerce: null});
 window.dataLayer?.push({event:'purchase', ecommerce:{...p}});
 amplitude.track('purchase', p);
}
```

Snippet concettuale: GA4 richiede schema ecommerce completo per item reporting, inclusi `items` pertinenti; non inviare anche via gtag/SDK se GTM già spedisce stesso evento. Inizializzare SDK una sola volta, gestire revoca consenso, adapter errors e ambienti test/prod separati. Browser API key Amplitude identifica progetto, non usare secret server nel bundle. In App Router verificare page tracking su navigazione SPA e autocapture per evitare duplicazioni manuali.

## GTM / GA4
GTM container contiene tag, trigger, variables. dataLayer è coda di eventi e dati; push evento atomico con proprietà rilevanti, evitare stale ecommerce state. Preview/Tag Assistant verifica firing e variabili; GA4 DebugView verifica ingest; Network verifica request ma non garantisce report finale. GA4 eventi, parameters, dimensions, metrics, key events; custom dimensions per parametri non automaticamente esposti, attenzione cardinalità. GA4 ecommerce convenzioni `view_item`, `add_to_cart`, `begin_checkout`, `purchase`, `refund`. `transaction_id` per dedup acquisti secondo regole GA4; non usare stringhe vuote o riutilizzate. Cross-domain linker e referral exclusions da valutare con checkout separato. UTM per acquisizione, attribution model e window influenzano risultati.

## Amplitude
SDK invia eventi al progetto, con device ID, user ID e session information. Identità anonima e autenticata: policy di merge e reset al logout, considerare shared devices. Funnel seleziona eventi, order e conversion window; verificare unique users vs totals, exclusions, segment filtering e time zone. Cohort è gruppo con proprietà/comportamento; retention confronta ritorno a evento definito. Funnel A: product_viewed → add_to_cart → purchase, entro 7 giorni; segmenta per variant e market. Non interpretare coorte osservazionale come causalità. Report GA4 e Amplitude possono divergere per identità, definizioni sessione, consenso, ad blockers e attribution.

## Server-side tracking e affidabilità
Browser perde eventi per navigazione, blockers, crash, connessione. Server conosce ordine effettivo; webhook firmato → idempotent consumer → outbox → destination adapters. Retry backoff con dead-letter e monitoring; at-least-once delivery richiede dedup. Per Meta Pixel/CAPI usare stesso event_name ed event_id per stesso evento, secondo finestra e regole provider. GA4 Measurement Protocol richiede campi di identity/session e secret server, non sostituisce integralmente tracking browser. Non presumere dedup tra provider o tra tutti gli eventi GA4.

## Consent e data governance
GDPR/ePrivacy richiedono valutazione di finalità, base giuridica, minimizzazione, retention e diritti; non è consulenza legale. CMP raccoglie e aggiorna preferenze. Google Consent Mode distingue segnali come analytics_storage, ad_storage, ad_user_data, ad_personalization; modalità basic/advanced hanno implicazioni diverse. Il consenso va rispettato anche lato server; server-side tagging non è bypass. Evitare caricamento di tag non consentiti secondo policy aziendale; test default, accept, reject, revoke e navigation. Data deletion e accesso limitato, audit degli SDK.

## Laboratorio end-to-end
Crea progetto Amplitude test, installa `@amplitude/analytics-browser`, configura key pubblica e region endpoint corretti secondo docs. Implementa 5 eventi con consent toggle, identity e variant. Genera 20 sessioni manuali e utenti sintetici chiaramente marcati. Costruisci funnel con conversion window e coorte non convertiti; confronta risultati previsti con osservati. Integra GTM e GA4 test property, preview e DebugView. Simula doppio click e retry webhook, verifica una sola conversione. Disabilita consenso, verifica assenza di tracking non autorizzato. Documenta differenze di conteggio. Non usare dati personali o proprietà di produzione.

**How would you design a multi-provider tracking layer?** I would define domain events independently of vendors, map them through typed adapters, enforce consent and identity rules centrally, and validate data quality through automated tests and reconciliation with authoritative orders.

**Why might GA4 and Amplitude disagree?** Identity resolution, session definitions, consent, attribution windows, time zones and ingestion failures can differ. I would compare equivalent definitions and reconcile against backend truth before diagnosing an implementation bug.

## Fonti
- https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2
- https://amplitude.com/docs/analytics
- https://developers.google.com/analytics/devguides/collection/ga4/ecommerce
- https://developers.google.com/tag-platform/tag-manager/datalayer
- https://developers.google.com/tag-platform/security/guides/consent
- https://developers.google.com/analytics/devguides/collection/protocol/ga4
- https://developers.facebook.com/docs/marketing-api/conversions-api/
