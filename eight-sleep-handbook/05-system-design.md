# 05 — Frontend System Design
## Scenario: 100 landing page, 20 mercati
Prima di scegliere tecnologia chiarire volume, frequenza aggiornamenti, editor, autonomia marketing, SLA, mercati/valute, SEO, budget performance, esperimenti e rollback. Distinguere requisiti funzionali (composizione, preview, publish) e non funzionali (correttezza pricing, accessibilità, latenza, resilienza). Non proporre microservizi senza ragione: per un team piccolo un modular monolith e servizi gestiti possono essere la scelta più veloce.

```
CMS / versioned config → validation → publication artifact → CDN / Next.js
                                      ↓
                              component registry
catalog / pricing → server composition → public page + client islands
experiment assignment → variant overrides → exposure events
```

## Config-driven architecture
Schema dichiarativo con page metadata, blocchi ordinati, ID stabili, design tokens, localization keys, asset references e tracking metadata. Registro di componenti approvati, non HTML/JS arbitrario. Separare content model e presentational components. Consentire composizione entro vincoli del design system. Evitare config che diventa un linguaggio di programmazione: logica complessa resta nel codice. Versionare schema, validare in CI e al publish, migrare configurazioni, mostrare errori editoriali leggibili.

```json
{"schemaVersion":1,"slug":"recovery","blocks":[
 {"id":"hero-main","type":"hero","titleKey":"recovery.title","assetId":"hero-01"},
 {"id":"buy","type":"cta","labelKey":"shop","target":"/products/pod"}
]}
```

Preview autenticata con draft content, noindex e cache separata; publish atomico del documento, immutable revision ID, audit log. Webhook firmato invalida path/tag dopo pubblicazione. Rollback ripristina una revisione nota, incluso manifest asset. Test visuali per breakpoints e mercati, schema tests e component contract tests. Per campaign urgente, feature flag con kill switch e scadenza.

## Caching e distribuzione
Cache key include host/route/market/locale e dimensioni realmente necessarie. Un valore personalizzato (carrello, cookie, email, entitlement) non deve entrare in risposta condivisa. Separare contenuto stabile da dati volatili. Cache stampede: richieste simultanee a scadenza possono sovraccaricare origin; coalescing, stale-while-revalidate, TTL jitter e prewarming mitigano, se compatibili con correttezza. ETag valida versione, max-age determina freschezza, s-maxage riguarda cache condivise. Test cross-market e cross-user.

## i18n e SEO
Locale non equivale a mercato: `en-GB` e `en-US` hanno valuta, tasse, disponibilità e regole differenti. Definire fallback espliciti, non mostrare prezzi errati in fallback. Intl.NumberFormat e DateTimeFormat; ICU message format per plurali/interpolazioni. Evitare string concatenation per traduzioni; testare espansione testo, RTL se supportato, focus e semantica. URL stabili, canonical coerente, hreflang reciproco con x-default quando appropriato, sitemap con URL canoniche, Product/Offer JSON-LD coerente con contenuto visibile. Robots.txt non è protezione di accesso; noindex richiede crawl per essere visto. Programmatic SEO: evitare pagine sottili e duplicati; indexare solo pagine utili.

## Catalogo e checkout
Prezzi e sconti server-authoritative, importi e currency nel dominio, idempotenza per mutazioni, gestione errori di pagamento. Browser non conferma pagamento definitivamente: webhook verificato e stato ordine autorevole. Retry con backoff e dedup; non ripetere operazioni non idempotenti alla cieca. Correlation ID per tracciare flusso frontend → API → provider. Per errori CMS: fallback a revisione valida o errore controllato; per pricing indisponibile: non mostrare prezzo inventato e non consentire checkout scorretto.

## QA e operabilità
Unit test schema/pricing, integration test API adapters, E2E flussi critici, contract tests eventi, accessibility automated + manual, screenshot regression. Deploy progressivo con monitoraggio error rate, latenza e funnel per release. Rollback non cancella automaticamente mutazioni backend: migrazioni compatibili avanti/indietro. SLO esemplificativi da concordare, non inventare target aziendali. Metriche: lead time to publish, failure rate, cache hit, Web Vitals, purchase CVR; non confondere output con outcome.

## Design exercise (45 min)
5 min chiarire requisiti; 10 min component/data model; 10 min caching e sicurezza; 10 min publish/experiments/analytics; 10 min failure modes e trade-offs. Progetta un sistema che pubblichi 1000 pagine senza rebuild globale. Valuta build-time generation, on-demand rendering, invalidazione mirata e costi. Spiega come un editor vede preview di variante senza contaminare analytics.

**How would you build a scalable landing page platform?** I would start with a constrained, versioned content schema, reusable components and an authenticated preview/publish workflow. Public pages would be cacheable by market, while personalized commerce data stays isolated. I would add experimentation and tracking as cross-cutting contracts, then measure publishing lead time and reliability.

**What would you avoid?** An unrestricted page builder that lets arbitrary code enter production, cache keys that leak personalized content, and premature infrastructure complexity.

## Fonti
- https://nextjs.org/docs/app/guides/internationalization
- https://developers.google.com/search/docs/specialty/international/localized-versions
- https://developers.google.com/search/docs/appearance/structured-data/product
- https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching
