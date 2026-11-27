# 09 — Engineering Portfolio
## Posizionamento
Senior Creative Developer con forte specializzazione frontend ed esperienze global ecommerce, progressivamente più orientato a architettura, automazione, ownership e crescita del team. Non presentarti come esperto di experimentation in produzione se non lo sei. Distingui contributo personale da risultato collettivo. Usa solo numeri verificabili e dettagli condivisibili; non mostrare codice, credenziali, dati o architetture aziendali riservate.

## Caso 1: Boilerplate multibrand
Problema: sviluppo e localizzazione ripetitivi delle landing page. Architettura nota: Vite, Handlebars, SCSS brand, YAML per dati master/locali, GitHub Actions e deployment Akamai. Prepara schema input → template composition → build per mercato → QA → deploy. Spiega perché templating statico era coerente con ambiente host, perché non React per ogni pagina, come gestisci fallback traduzioni e versioni, e dove introdurresti schema validation. Trade-off: velocità e portabilità vs interattività e riuso runtime. Evoluzione Next.js: registry React, RSC per content blocks, client boundaries per interazione, cache mercato/locale e preview CMS. Recupera tempo setup prima/dopo, numero pagine/mercati, errori deployment; non usare target come risultati.

**Pitch EN:** I identified repeated work in how we built and localized ecommerce campaigns. I developed a reusable framework that separates content, templates and brand styling, with an automated delivery pipeline. The architecture was driven by our deployment constraints. At Eight Sleep, I would apply the same principles using typed React components, a validated content schema and a deliberate caching strategy.

Follow-ups: How did you prevent abstraction from becoming too rigid? How did you validate localization? What would you change if marketing needed to publish independently? Rispondi con un caso reale e alternative scartate, non solo stack.

## Caso 2: SWITCH26
Contesto noto: installazioni touch 4K e parete 4K, NFC, comunicazione WebSocket LAN, Chrome kiosk, orchestrazione processi, bridge OSC/QLab e camera. Prepara una rappresentazione generica: input hardware → adapter → event/state machine → client UI → output esterno. Discuti riconnessione, heartbeat, ordering, idempotenza, graceful degradation e operator recovery; specifica quali hai realmente implementato e quali introdurresti oggi. Test a risoluzione nativa, errori dispositivo e restart. Misura timeline, numero installazioni consegnate e problemi risolti solo dopo verifica. Parallelismo con House of Sleep di Ryan: sviluppo oltre stack abituale e integrazione sistemi per retail.

**Pitch EN:** One of my most challenging projects involved interactive installations rather than a traditional website. I worked across the browser, local networking and hardware integrations. The key engineering challenge was making several systems behave as a coherent experience under a fixed event deadline. I can explain the architecture, the failure modes we considered and what I would improve for a reusable platform.

Follow-ups: What happens if the WebSocket connection drops? How would you make initialization idempotent? What was the hardest bug? How did you decide what to cut before the deadline?

## Caso 3: Ray-Ban Meta Display / Hypernova
Contesto: Vite/TS/Handlebars/YAML, animazioni e rendering media-heavy, compatibilità Safari iOS e moduli di selezione. Focus su trade-off visual fidelity vs performance, loading e asset pipeline, cross-browser QA, responsive and accessible interactions. Ricostruisci un bug reale Safari: symptoms, minimal reproduction, tools, root cause, fix, regression tests. Non inventare causa o metriche. Se non hai conversion data, spiega che valuteresti LCP/INP/CLS e funnel con team growth.

**Pitch EN:** My work on global ecommerce launches has taught me to balance premium visual experiences with reliability across browsers, devices and markets. I focus on diagnosing the actual bottleneck rather than applying generic optimizations, and I would like to connect that work more directly to measurable product outcomes.

## Caso 4: Sedico Dashboard
Pipeline nota: CSV → Power Automate/SharePoint → endpoint → visualizzazione HTML/TS/CSS e Three.js. Prepara flusso dati generico, schema e validazione, refresh, stale data, retry, logging e access control. Spiega chi possedeva ogni parte, cosa hai deciso tu, come riconoscevi dati vecchi o errore ingestion. Possibili miglioramenti: versioned schema, observability, last successful update e contract tests. Non descrivere miglioramenti ipotetici come già conseguiti.

## Caso 5: Leadership e AI
Gestisci due junior: seleziona un esempio di delega progressiva, feedback tecnico e autonomia ottenuta. Descrivi standard, docs, code review e criterio di successo. AI: task specification, context files, plan, review diff, test, browser QA, threat model e verifica dipendenze. Porta un caso reale in cui AI ha ridotto ciclo di lavoro e uno in cui hai rifiutato o corretto output. Non dichiarare percentuali di risparmio senza baseline.

## Worksheet da compilare per ogni caso
- Result (una frase, numero verificato se disponibile): ...
- Problem e constraints: ...
- My contribution: ...
- Architecture (diagramma da 5 blocchi): ...
- Alternative rejected / trade-off: ...
- Failure / recovery / QA: ...
- Evidence: ...
- What I'd change today: ...

## Interview strategy
Apri con risultato, poi problema, decisione, evidenza e limite. 60–90 secondi prima di approfondire. Se non sai: dichiara assunzione, ragiona da principi e spiega come verificheresti. Non improvvisare dettagli di Next.js o tracking. Prepara diagrammi a mano e un esempio di debugging. Chiedi a Ryan come funziona realmente l'architettura config-driven, come gestiscono esperimenti e cache, e cosa si aspettano nei primi 90 giorni.
