# Forma · storefront demo

Storefront bilingue in Next.js 15.5 App Router, React 19 e Tailwind. Homepage italiana Eight Sleep Black Friday, homepage inglese Forma, pagina prodotto con configuratore, carrello con checkout e conferma.

| Pagina | Italiano | English |
| --- | --- | --- |
| Home | `/it` | `/en` |
| Prodotto | `/it/pod` | `/en/pod` |
| Carrello e checkout | `/it/cart` | `/en/cart` |
| Conferma | `/it/confirmation` | `/en/confirmation` |

La homepage italiana è composta in `features/home/italian-home.tsx`. Le sezioni React sono in `features/home/sections`, con componenti client per le interazioni e media locali in `public/eight-sleep`. Gli eventi `home_view`, `home_section_view` (una volta per sezione) e `cta_click` partono dopo il consenso. Il checkout demo continua a supportare il recupero ordini con PostgreSQL. Il precedente esperimento sulla CTA è disattivato.

## Come orientarsi nel codice

| Se devi… | Parti da qui |
| --- | --- |
| Capire cosa rende una pagina e quali dati riceve al primo caricamento | `app/[locale]/`. Il layout monta il provider e ogni pagina compone la propria vista. |
| Modificare il configuratore | [ProductForm](features/catalog/product-form.tsx) contiene i controlli. [useProductForm](features/catalog/use-product-form.ts) coordina selezione, richiesta e feedback. |
| Cambiare la regola di aggiunta, modifica o rimozione di una riga | [changeCart](features/cart/change-cart.ts) applica il comando a una lista di righe. I [test del carrello](tests/unit/cart.test.ts) mostrano esempi e casi limite. |
| Modificare il checkout | [CartCheckout](features/checkout/cart-checkout.tsx) compone indirizzo, righe e riepilogo. [useCheckout](features/checkout/use-checkout.ts) gestisce invio, errori e aggiornamenti di quantità. |
| Seguire il consenso analytics | [Consent](features/privacy/consent.tsx) salva la scelta via API e aggiorna la [slice Redux](features/privacy/consent-slice.ts). StorefrontAnalytics osserva la scelta e attiva le misurazioni. |
| Aggiungere una lettura API condivisa | [storefrontApi](state/storefront-api.ts) definisce le query tipizzate per catalogo e metodi di pagamento. RTK Query gestisce cache, caricamento, errori e ricaricamento. |
| Trovare prezzi, quantità massime e spedizione | [Regole commerciali](lib/commerce.ts), condivise tra UI e server. |
| Modificare testi bilingui o componenti riutilizzati | [Dizionari](lib/copy.ts) e `components/`. |

### Segui un’aggiunta al carrello

1. In `/it/pod`, ProductForm mostra le configurazioni caricate da RTK Query. Il relativo hook conserva la misura selezionata e impedisce un secondo invio mentre il primo è in corso.
2. [Il client del carrello](features/cart/cart-client.ts) invia configurazione e quantità a [POST /api/cart](app/api/cart/route.ts). La route controlla l’accesso, valida i dati e legge le righe dal cookie.
3. La route applica `changeCart`. Se la quantità supera il limite restituisce HTTP 409. Al successo scrive il cookie HttpOnly e restituisce le righe aggiornate.
4. Aprendo la pagina carrello, il Server Component legge il cookie e passa le righe iniziali al checkout. Al cambio di quantità il checkout visualizza le righe confermate dall’API.

### Dove vive lo stato

Il [provider](state/store-provider.tsx) crea un’istanza dello [store Redux](state/store.ts) per ogni montaggio. Nello store vivono la scelta di consenso letta dal cookie e la cache delle query. Dopo un ricaricamento il consenso viene riletto e la cache si ripopola su richiesta. [Redux con Next.js App Router](https://redux.js.org/usage/nextjs)

Nella modalità predefinita il server conserva carrello e ricevuta nei cookie e ricalcola il totale prima della conferma. Selezione della misura, errori del form e richiesta in corso appartengono agli hook della rispettiva feature. I dati di contatto e consegna vengono letti dal form al momento dell’invio.

## Avvio e collaudo

Node 22, pnpm 9.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Apri `http://localhost:3000/it`. Usa dati fittizi nel checkout, ad esempio Alex Example, `alex@example.test`, Via Esempio 10, Milano, Italia, CAP 20121. Puoi completare l'ordine con **Pagamento demo** o **Apple Pay demo**.

```sh
pnpm typecheck
pnpm exec playwright install chromium
pnpm test
```

Per lavorare su una singola regola, esegui `pnpm test:unit` (Vitest, senza server). Per verificare le pagine e le API esegui `pnpm test:e2e` (Playwright su una build di produzione). `pnpm test` esegue entrambe le suite. La CI controlla anche TypeScript.

Playwright verifica anche accesso, logout e richieste anonime a pagine, API e asset. Per testare una Preview, imposta `TEST_BASE_URL` con il suo URL e `TEST_SITE_ACCESS_KEY` con la chiave dell’ambiente.

## Medusa in locale

Il backend in `medusa/` si avvia accanto alla vetrina Next.js. Nel pannello Admin puoi esplorare il catalogo Forma, le giacenze del magazzino di Milano e gli ordini salvati in PostgreSQL. Il checkout di `/it/cart` usa ancora MockService. Per provare il checkout di Medusa usa la sua Store API come nell'esempio qui sotto.

### Primo avvio

Servono Node 22.22 o successivo, pnpm 9, OpenSSL e i comandi di PostgreSQL (collaudato con la versione 17). Dalla radice del repository:

```sh
cd medusa
pnpm install --frozen-lockfile
pnpm db:up
pnpm migrate
pnpm seed
test -s .local/admin-password || (umask 077 && openssl rand -hex 24 > .local/admin-password)
pnpm exec medusa user -e admin@forma.test -p "$(cat .local/admin-password)"
pnpm dev
```

Apri [Medusa Admin](http://127.0.0.1:9000/app) con `admin@forma.test` e la password in `medusa/.local/admin-password`. I dati restano in `medusa/.local/pgdata` e il database ascolta su `127.0.0.1:55432`. Ai successivi avvii bastano `pnpm db:up` e `pnpm dev` dalla cartella `medusa`. Per fermare entrambi, interrompi Medusa con Ctrl+C ed esegui `pnpm db:down`.

### Segui un ordine

In Admin apri **Settings → Publishable API Keys** e copia la chiave del canale predefinito. In un secondo terminale, dalla cartella `medusa`, esegui:

```sh
MEDUSA_PUBLISHABLE_KEY='pk_…' pnpm demo:order
```

Lo [script dell'ordine demo](medusa/scripts/demo-order.mjs) usa gli stessi endpoint che chiamerebbe una vetrina. Cerca la variante Queen / Balanced, crea un carrello con un indirizzo fittizio a Milano, aggiunge la spedizione e apre una sessione di pagamento con il provider manuale. Ogni esecuzione completa un nuovo ordine locale e stampa il link per aprirlo nell'Admin. Con i dati iniziali, il totale è 1.018 € (999 € per la cover e 19 € di spedizione).

## MockService

I servizi di catalogo, carrello, opzioni di pagamento e checkout usano [MockService](lib/mock-service.ts). Ogni chiamata esegue una funzione dopo un ritardo configurabile, supporta la cancellazione via `AbortSignal` e può simulare un errore 503.

| Impostazione | Effetto |
| --- | --- |
| `MOCK_SCENARIO=normal` | Catalogo 650 ms, carrello 350 ms, opzioni di pagamento 700 ms, checkout 1150 ms |
| `MOCK_SCENARIO=instant` | Risposta senza ritardo intenzionale |
| `MOCK_SCENARIO=slow` | Ritardi triplicati |
| `MOCK_SCENARIO=error` | 503 per l'operazione indicata in `MOCK_FAIL_OPERATION`: `catalog`, `cart`, `payment-options` o `checkout` |

Il server ricalcola prezzi e spedizione e valida il totale mostrato prima di confermare. Nella modalità predefinita il carrello e la ricevuta demo usano cookie HttpOnly. La conferma conserva riferimento, metodo e totale nel browser per 24 ore. I dati di consegna vengono usati per la validazione e scartati. Con il laboratorio attivo la conferma rilegge da PostgreSQL lo stato del pagamento, dell’ordine e della spedizione. I pagamenti sono simulati in entrambe le modalità.

## Deploy su Vercel

| Git | Ambiente Vercel | URL | Variabili |
| --- | --- | --- | --- |
| `staging` | Preview | URL di branch assegnato da Vercel | GTM di test, profilo mock selezionato per QA |
| `main` | Production | `forma.davidemagnoni.it` proposto | GTM di produzione, `MOCK_SCENARIO=normal` |

### Accesso privato

Genera una chiave per ambiente e salvala esclusivamente come variabile server `SITE_ACCESS_KEY` in **Vercel → Settings → Environment Variables**. Usa la stessa procedura per Preview e Production, con chiavi distinte.

```sh
node -p "require('node:crypto').randomBytes(32).toString('base64url')"
```

Dopo il deploy, apri l’URL normale della pagina. Forma chiede la chiave e, dopo la verifica, rilascia un cookie firmato di 24 ore. Il cookie è HttpOnly, SameSite=Lax e Secure su HTTPS. Il link **Esci** nel footer chiude la sessione nel browser. La rotazione della chiave dopo un redeploy invalida tutte le sessioni precedenti.

Le build di Preview e Production richiedono l’accesso anche con chiave assente o malformata. Il middleware protegge pagine, richieste RSC, API e asset del dominio. Per provare l’accesso in locale, aggiungi `SITE_ACCESS_KEY` a `.env.local` e riavvia `pnpm dev`.

### Pubblicazione

1. Importa la repository GitHub in Vercel con preset Next.js e Node 22. Configura `main` come Production Branch. Il lockfile e `packageManager` gestiscono l'installazione. La Git integration genera la Preview al push di `staging`.
2. Dopo i controlli sulla Preview e sulla CI, apri la PR `staging → main`. Il merge avvia la build Production con le variabili del suo ambiente.
3. Imposta `SITE_URL=https://forma.davidemagnoni.it` negli ambienti Vercel. Aggiungi il sottodominio al progetto Vercel in Production. Nel DNS di `davidemagnoni.it` crea il record CNAME di `forma` con il valore indicato da Vercel e attendi la verifica HTTPS.

[Git integration](https://vercel.com/docs/git) · [Configurazione dominio](https://vercel.com/docs/domains/set-up-custom-domain)

### Import dal bundle Git

Il bundle esportato contiene `main` e `staging`. Da questa cartella, con GitHub CLI autenticata sull’account scelto, puoi creare la repository privata e pubblicare entrambi i branch.

```sh
git clone forma-storefront.bundle ../forma-storefront
cd ../forma-storefront
git branch --track staging origin/staging
git remote rename origin bundle
gh repo create forma-storefront --private --source . --remote origin
git push -u origin main staging
```

## Google Tag Manager e GA4

1. Crea container GTM e proprietà GA4 dedicati alla Preview e alla Production. Aggiungi `NEXT_PUBLIC_GTM_ID` per ciascun ambiente e avvia una nuova build. Il container si carica dopo `load` e dopo il consenso.
2. Imposta il Google tag con `send_page_view=false` e `cookie_domain=none`. In GA4 disattiva le page view automatiche da cronologia. Per il trigger GTM con regex `^(home_view|storefront_view)$`, invia il nome GA4 `page_view` e mappa `page_location`, `page_type` e `locale`.
3. Aggiungi un tag evento con trigger Custom Event regex `^(home_section_view|cta_click|add_to_cart|begin_checkout|checkout_response_received)$`. Usa la variabile GTM integrata Event come nome e mappa `page_location`, `page_type` e `locale`. Per `home_section_view` mappa `section_id`. Per `cta_click` aggiungi `cta_id` come dimensione dell'evento. `checkout_response_received` indica che il browser ha ricevuto la risposta al checkout.
4. Per i Web Vitals usa un tag separato `web_vital` con `vital_name`, `vital_value`, `vital_id`, `page_type` e `locale`. La query [BigQuery](analytics/vitals.sql) calcola il p75 per pagina e dispositivo.
5. Controlla Tag Assistant e GA4 DebugView sul container di Preview. Ripeti home → prodotto → carrello → conferma con consenso e verifica `page_view` e i clic delle CTA. Il payload applicativo usa il percorso della pagina e gli ID delle CTA. Il browser espone gli stessi eventi in `window.dataLayer` anche senza container.

[Page view GA4](https://developers.google.com/analytics/devguides/collection/ga4/views) · [Google Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode)

## Amplitude

1. In Amplitude apri **Settings → Organization settings → Projects** e crea `Forma Test` per locale e Preview e `Forma Production` per la produzione. In ogni progetto, copia l’**API Key** dalla pagina **General**. [Creare un progetto](https://amplitude.com/docs/get-started/create-project)
2. Aggiungi `NEXT_PUBLIC_AMPLITUDE_API_KEY` a `.env.local` e riavvia `pnpm dev`. Imposta `NEXT_PUBLIC_AMPLITUDE_SERVER_ZONE=EU` se l’organizzazione usa il data center europeo, oppure `US` se usa quello statunitense. Su Vercel imposta le stesse variabili per Preview e Production con le rispettive chiavi e avvia una nuova build. [Browser SDK 2](https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/get-started)
3. Apri la vetrina con un profilo pulito e controlla in **Network** che non ci siano richieste ad Amplitude prima di accettare. Dopo **Accetta analytics**, apri la scheda prodotto e aggiungi un articolo al carrello. In **Event Explorer** cerca `storefront_view`, `cta_click` e `add_to_cart`. Dal footer puoi revocare il consenso e verificare che le interazioni successive non producano nuovi eventi. [Event Explorer](https://amplitude.com/docs/analytics/charts/event-explorer)

Amplitude riceve gli eventi applicativi già emessi dallo storefront, con `locale`, `page_type` e l’URL senza query string. `cta_click` include `cta_id` e `web_vital` include nome, valore e ID della metrica. Per un primo funnel usa `storefront_view` con `page_type=product`, poi `add_to_cart`, `begin_checkout` e `checkout_response_received`. L’ultimo passo misura la risposta del checkout nel browser. Per gli ordini confermati usa il laboratorio ordini.

## Performance e asset

Home e pagina prodotto sono prerenderizzate per ciascuna lingua nella vetrina base. Con il laboratorio attivo, la home legge i cookie a ogni richiesta e include la CTA assegnata nel primo HTML, anche senza consenso. Anche carrello e conferma leggono i cookie a richiesta. La hero mobile usa un WebP da 21 KB, con priorità alta e dimensioni riservate. Le immagini sotto la piega sono responsive e lazy. I Web Vitals arrivano da un chunk separato dopo il consenso. Gli asset sono originali e generati con ImageGen. Le foto aggiunte mostrano la cover blu in uno studio neutro e un dettaglio ravvicinato delle cuciture.
