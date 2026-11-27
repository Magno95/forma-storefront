# 02 — Next.js architecture
## Rendering: separare luogo, momento e cache
CSR: il browser esegue JS e genera UI; SSR: HTML generato sul server per richiesta; SSG: HTML generato anticipatamente; ISR: rigenerazione di output statico con politiche di invalidazione. Queste categorie descrivono strategia di rendering, non il tipo React del componente. Un Client Component può contribuire all'HTML iniziale sul server; un Server Component non implica rendering dinamico. Una pagina può mescolare strategie.

App Router usa segmenti, layout, page, loading ed error boundaries. React Server Components eseguono codice sul server, accedono a servizi e segreti senza includerli nel bundle client (attenzione a non serializzare dati sensibili). L'output Flight/RSC descrive l'albero e riferimenti ai moduli client; il browser riceve anche HTML iniziale per first paint. Hydration rende interattivi i Client Components, collegando React alla UI esistente. Nelle navigazioni successive il router può ottenere payload RSC e aggiornare segmenti senza ricaricare tutto il documento.

```tsx
// app/[locale]/products/[slug]/page.tsx (esempio App Router moderno)
import BuyButton from './buy-button';
export default async function Page({params}: {
  params: Promise<{locale:string;slug:string}>
}) {
  const {locale, slug} = await params;
  const product = await getProduct(locale, slug); // funzione server-only
  return <><h1>{product.name}</h1><BuyButton id={product.id}/></>;
}
// buy-button.tsx
'use client';
export default function BuyButton({id}: {id:string}) {
  return <button onClick={() => addProduct(id)}>Add to cart</button>;
}
```

`'use client'` crea una boundary nel grafo dei moduli: le dipendenze client importate finiscono nel grafo client. Passare un Server Component come children da un parent server è diverso dall'importarlo direttamente nel modulo client. Props alla boundary devono essere serializzabili secondo React. Server Actions sono riferimenti server supportati, non funzioni arbitrarie serializzabili.

## Hydration e streaming
Markup iniziale e primo render client devono concordare. Date, random, locale del browser, window e HTML invalido causano mismatch. Per una variante A/B determina il valore sul server quando necessario e passa lo stesso valore al client; non ricalcolarla al mount. Per dati browser-only usa una boundary coerente o aggiorna dopo il mount senza spostare il layout. `suppressHydrationWarning` non risolve la causa. Suspense e streaming consentono di inviare shell e contenuti progressivamente; evita waterfall iniziando fetch indipendenti in parallelo.

## Cache: modello stratificato
- Request memoization: deduplica fetch GET compatibili nel render React corrente, non persiste tra richieste.
- Data Cache: riuso di dati server secondo policy del framework.
- Full Route Cache: riuso dell'output statico (HTML/RSC) dove applicabile.
- Client Router Cache: segmenti conservati dal router nel browser; distinta dalla cache HTTP.
- CDN/browser: cache HTTP con chiavi, TTL e direttive separate.

Next 14, 15 e 16 differiscono. In particolare Next 15 cambia i default di fetch e GET route handlers verso non-cached, e i page segment non sono riusati di default come prima nel client router. Next 16 introduce un modello Cache Components opt-in con `use cache`, `cacheLife`, `cacheTag`; non mescolare automaticamente quel modello con le regole legacy. `middleware` viene rinominato `proxy` in Next 16 con differenze di runtime rispetto alle versioni precedenti. Verifica sempre package.json, configurazione e documentazione della versione; non dedurre la versione di Eight Sleep dall'annuncio.

```ts
// Modello App Router tradizionale, policy esplicita
const res = await fetch(`${API}/catalog?locale=${locale}`, {
  next: {revalidate: 300, tags: [`catalog:${locale}`]}
});
if (!res.ok) throw new Error('Catalog unavailable');
```

Un TTL non è una promessa di freschezza assoluta. Invalidation on demand tramite tag/path richiede autorizzazione del webhook e verifica della semantica specifica di versione (es. revalidateTag con profilo max, updateTag nelle versioni che lo supportano). `router.refresh()` richiede nuovo payload ma non è una invalidazione universale dei dati persistenti. Un fetch no-store non significa necessariamente che ogni asset della pagina sia uncached.

## Caso: storefront globale
Contenuti marketing pubblici: pre-render per mercati importanti, rendering on-demand per long tail. Prezzi/promozioni: chiave cache per mercato, valuta, prodotto e versione; evitare caching condiviso di dati individuali. Cart e checkout: dati autenticati e dinamici; validare prezzo e stock server-side. A/B: scelta fra cache per variante (cardinalità), request-time personalization (TTFB), client assignment (flicker e misure distorte). Non usare cookie utente come chiave indiscriminata della CDN. Verificare Vary e comportamento reale della cache con due identità diverse. Non affidare autenticazione soltanto al routing middleware.

## Mutations e API
Route Handlers offrono endpoint HTTP; Server Actions eseguono mutazioni invocate dall'app, ma richiedono autenticazione, autorizzazione e validazione come qualsiasi endpoint. Un ordine richiede idempotency key, prezzo autorevole, retry controllati e conferma pagamento tramite webhook verificato. Non fidarsi del client. Secret mai con prefisso NEXT_PUBLIC. Usare `server-only` per moduli sensibili. Error boundaries gestiscono errori di rendering, non sostituiscono gestione errori degli handler.

## Laboratorio
- Crea due route: catalogo pubblico con revalidation e carrello personalizzato. Ispeziona Network, HTML e payload RSC; prova con JS disabilitato.
- Cambia dato catalogo e confronta navigazione client, reload, invalidazione e richieste da sessione differente.
- Riproduci mismatch con Math.random durante render, poi passa variante stabile dal server.
- Misura TTFB e LCP con fetch seriali/paralleli, Suspense e asset hero.

## Interview (EN)
**Are Server Components the same as SSR?** No. RSC describes where component code runs and what is shipped to the browser; SSR describes when and where HTML is generated. A Client Component can be server-rendered initially, then hydrated.

**How would you cache localized promotions?** I would separate public content from personalized cart data, key the shared cache by market and relevant promotion version, and invalidate on publication. I would verify correctness across markets before optimizing hit rate.

**How do you avoid experiment flicker?** Assign the variant before the first meaningful render, persist it consistently, pass it through the server/client boundary, and ensure cache isolation. Track exposure only when the treatment is actually delivered under the experiment definition.

## Riferimenti (verificare versione installata)
- https://nextjs.org/docs/app/getting-started/server-and-client-components
- https://nextjs.org/docs/app/guides/caching
- https://nextjs.org/docs/app/guides/upgrading/version-15
- https://nextjs.org/docs/app/guides/upgrading/version-16
- https://nextjs.org/docs/app/getting-started/cache-components
