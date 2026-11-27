# 08 — Web Performance & Accessibility
## Misurare prima di ottimizzare
Core Web Vitals: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 sono soglie good al 75° percentile delle visite reali, segmentate secondo metodologia CrUX. Lighthouse è lab (condizioni controllate), CrUX/RUM sono field; non confrontare score sintetico con conversione senza verifiche. RUM con web-vitals e proprietà route/device/market/release/variant (consenso e minimizzazione). Campionamento, missing data, bot e differenze popolazione possono falsare confronto. TTFB è diagnostica, non CWV; TBT lab è proxy parziale per responsiveness, non INP.

## LCP: quattro fasi
TTFB, resource load delay, resource load duration, element render delay. In una hero video/image: determinare quale elemento è LCP effettivo tramite trace; controllare discovery (CSS background e JS possono ritardare), priorità, dimensione, decoding, CSS e main-thread. Non lazy-loadare elemento LCP, evitare preload di tutte le risorse, usare fetchPriority high solo quando giustificato, responsive `srcset`/`sizes`, formato e dimensioni adeguati. Un preload sbagliato può scaricare due asset. CDN e cache riducono latenza ma non risolvono ritardo di render. Next Image ha API diverse per release: consultare docs della versione per preload/priority. Video hero: poster ottimizzato, preload coerente, streaming/codec compatibili, fallback e reduced motion; evitare autoplay pesante su mobile se non utile.

## INP: interaction latency
INP considera interazioni click/tap/keyboard, suddivise in input delay, processing duration, presentation delay. Long task >50 ms è segnale, non definizione di INP. Analizzare flame chart, event timing, scripting, forced layout, paint. Ridurre bundle e hydration, rinviare lavoro non critico, spezzare task, worker per CPU pura, ridurre DOM, transitions per rendering non urgente. Debounce riduce frequenza ma introduce ritardo; throttle non risolve lavoro troppo pesante. Yield al browser dove supportato, senza assumere che microtask permetta paint. Misurare su dispositivo lento.

## CLS: layout stability
Riservare spazio con aspect-ratio/width/height, placeholder con geometria coerente, font fallback metric-compatible. Banners di consenso, promo sticky, recensioni caricate tardi e variant flicker sono tipici regressori. CLS usa session windows; shift associati a recent input sono esclusi in condizioni specifiche, non tutte le animazioni sono innocue. Usare transform per movimento quando appropriato e rispettare prefers-reduced-motion.

## Bundle, network, media
Code splitting per route/feature; dynamic import per funzionalità non iniziali, non ritardare CTA critica. Tree shaking dipende da moduli ed effetti collaterali; importare SDK multipli può introdurre duplicazioni. Bundle analyzer + coverage + Performance trace per trovare costo reale. Third-party tags possono competere con rendering e privacy; caricarli secondo priorità/consenso, misurare impatto. CDN asset immutable con hash e cache lunga, HTML con policy distinta. Cloudinary-like pipeline: resize/crop per breakpoint, compressione, AVIF/WebP con fallback, evitare original 4K inutili; controllare cache transformations e costo. Preconnect mirato a origin critici, non decine di domini.

## Accessibility
WCAG 2.2 AA come riferimento; native semantics prima di ARIA. Button per azione, anchor per navigazione, label esplicite, focus visibile, heading hierarchy, errori associati ai campi, live regions con moderazione. Dialog gestisce focus iniziale, trap e ritorno al trigger; ESC e keyboard behavior. Test manuale Tab/Shift-Tab, screen reader, zoom, reduced motion e contrast; axe non copre tutto. In configuratore, stato selezione accessibile, prezzo aggiornato comprensibile senza annunci continui. Non usare solo colore per errori o variante selezionata.

## Caso diagnostico
LCP mobile 5 s: segmentare route/market/device e release; riprodurre throttling; identificare LCP element; confrontare TTFB e resource timing; osservare waterfall e main thread; isolare script/asset; implementare singolo intervento e verificare RUM. Se conversione scende dopo deploy, controllare checkout errors e tracking prima di attribuire causalità alla performance. Usare rollout e guardrails.

## Laboratorio
- Crea hero con immagine 4K e lazy load; misura baseline, poi responsive source e priorità. Confronta LCP e bytes.
- Aggiungi script che blocca main thread per 300 ms durante click, misura interaction trace, poi chunk/worker.
- Inserisci banner sopra hero dopo timeout e correggi layout shift.
- Testa una modal con solo tastiera e screen reader; correggi focus.
- Scrivi performance budget per route e regressioni in CI, distinguendo lab da field.

**How would you improve a media-heavy page?** I would identify the actual LCP element and break its timing into server response, discovery, transfer and render delay. Then I would optimize the dominant phase, validate on representative devices and monitor field data after rollout.

**How can third-party analytics hurt performance?** They consume network, parse and execution time, and can block the main thread. I would enforce consent, prioritize critical UI and measure each integration's cost rather than loading everything eagerly.

## Fonti
- https://web.dev/articles/vitals
- https://web.dev/articles/optimize-lcp
- https://web.dev/articles/optimize-inp
- https://web.dev/articles/optimize-cls
- https://www.w3.org/TR/WCAG22/
- https://developer.chrome.com/docs/devtools/performance/
