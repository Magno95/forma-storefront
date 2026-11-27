# 03 — JavaScript & Browser Internals
## Runtime, scope e memoria
ECMAScript definisce semantica del linguaggio; browser e Node forniscono host APIs diverse. Il call stack contiene frame di esecuzione, l'heap oggetti e dati allocati. Una closure conserva accesso al lexical environment, non una copia congelata di tutte le variabili. `let`/`const` hanno scope di blocco e temporal dead zone; `var` scope di funzione. `const` impedisce riassegnazione del binding, non mutazione dell'oggetto. `this` dipende dalla forma di invocazione, mentre arrow functions catturano il `this` lessicale. Object equality è per identità; spread è shallow copy.

```js
function makeCounter() {
  let n = 0;
  return () => ++n;
}
const a = makeCounter(), b = makeCounter();
console.log(a(), a(), b()); // 1 2 1
```

GC moderno usa raggiungibilità a partire da roots; dettagli generazionali e incrementali dipendono dal motore. Un listener su window, timer o cache globale può mantenere vivi oggetti e DOM staccato. WeakMap permette che la chiave non sia trattenuta solo dalla mappa, ma non è una cache con TTL. Heap snapshot e allocation instrumentation aiutano a individuare crescita non recuperabile: ripeti azione, forza GC in ambiente di debug, confronta retained size e retaining path. Non confondere crescita temporanea o cache intenzionale con leak.

## Event loop
Un task esegue JS fino al completamento. Le Promise reactions e `queueMicrotask` vengono eseguite nel checkpoint microtask, prima che il browser possa proseguire con il rendering. `setTimeout` programma un task futuro, non una deadline garantita. Il browser può saltare rendering opportunities. Una catena infinita di microtasks può impedire paint e input. Node ha fasi proprie e `process.nextTick`, quindi non generalizzare l'ordine di I/O e timer del browser.

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
queueMicrotask(() => console.log('D'));
console.log('E');
// browser: A E C D B
```

`async` restituisce sempre una Promise; `await` sospende la funzione, non il thread. La parte sincrona antecedente all'await continua a bloccare. `Promise.all` coordina risultati e rifiuta al primo errore, non annulla gli altri task. `allSettled` conserva esiti individuali; `race` non annulla il perdente. Fetch rifiuta su errori di rete, non automaticamente su 404/500. AbortController annulla operazioni compatibili; per evitare race applicative serve anche verificare quale richiesta è ancora rilevante.

```ts
const controller = new AbortController();
const [product, reviews] = await Promise.all([
  fetch('/api/product', {signal: controller.signal}).then(checkResponse),
  fetch('/api/reviews', {signal: controller.signal}).then(checkResponse)
]);
```

## Browser rendering pipeline
Parsing HTML costruisce DOM; CSS costruisce CSSOM. Style calculation, layout (geometria), paint (istruzioni di disegno), raster e compositing (assemblaggio layer) sono fasi distinte. Cambi a width/top possono invalidare layout; transform/opacity spesso sono gestibili dal compositor, ma layer promotion non è garantita e ha costi di memoria. Alternare scritture e letture geometriche può forzare layout sincrono.

```js
// evitare read/write alternati
const heights = [...cards].map(el => el.getBoundingClientRect().height);
requestAnimationFrame(() => {
  cards.forEach((el, i) => el.style.setProperty('--h', `${heights[i]}px`));
});
```

`requestAnimationFrame` è callback pre-paint, non un thread separato; a 60 Hz budget teorico 16.7 ms condiviso con altro lavoro. Worker può eseguire calcoli senza DOM; structured clone ha costo, Transferable può trasferire ownership di buffer. Per un catalogo enorme, virtualizzazione riduce DOM, worker può ridurre CPU sul main thread, server-side search riduce trasferimenti. Valutare costi reali.

## Network e concorrenza
DNS, TCP/QUIC, TLS, HTTP, CDN, origin sono passaggi distinti. HTTP/2 multiplexa stream ma condivide connessione e risorse; HTTP/3 usa QUIC. Cache browser e CDN dipendono da Cache-Control, Vary, ETag e configurazione. CORS è una policy browser, non autenticazione del server; una richiesta cross-origin può avvenire anche quando la risposta non è leggibile. Cookie SameSite, Secure, HttpOnly hanno obiettivi differenti. CSP limita sorgenti e mitigazioni XSS; non sostituisce escaping e validazione.

## Laboratorio e interview
- Prevedi ordine di log con async/await, timer e microtask; verifica nel browser.
- Simula ricerca con risposte in ordine invertito, implementa abort e latest-request guard.
- Registra un'animazione che modifica width vs transform e cerca forced layout.
- Aggiungi listener a window senza cleanup, monta/smonta una UI e ispeziona heap.

**Does async JavaScript run on another thread?** Not necessarily. Await yields execution until a promise settles; synchronous CPU work still blocks the main thread. Workers are a separate execution context.

**Why is a page unresponsive despite fast network requests?** The main thread may be occupied by parsing, script execution, layout or rendering. I would inspect the interaction trace rather than assuming a network bottleneck.

**What is a stale closure?** A callback may retain bindings from an earlier render or lexical environment, so it uses outdated values. I would fix ownership, dependencies or functional updates rather than mutate state arbitrarily.

## Fonti di studio
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Memory_management
- https://developer.mozilla.org/en-US/docs/Web/API/AbortController
- https://web.dev/articles/rendering-performance
