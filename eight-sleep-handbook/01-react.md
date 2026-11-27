# 01 — React internals
## Modello mentale
React calcola una descrizione dell'interfaccia a partire da props, state e context. Un render è esecuzione di codice, non necessariamente una mutazione del DOM. La fase render deve essere pura e può essere interrotta o ripetuta; la fase commit applica le modifiche necessarie e gestisce gli effetti. Il browser esegue poi style, layout, paint e compositing secondo necessità. Un render del padre normalmente comporta la valutazione dei figli, salvo bailout; non implica che ogni nodo DOM cambi.

Fiber è la rappresentazione interna delle unità di lavoro, con informazioni su identità, stato e priorità. React può preparare un albero di lavoro separato da quello attualmente committed. Non confondere concurrency con parallelismo su più thread: la capacità di sospendere e riprendere lavoro non implica che i componenti girino simultaneamente. Le lanes sono un dettaglio implementativo per raggruppare priorità, non un'API applicativa.

## Reconciliation e identità
React confronta elementi per tipo, posizione e key. Cambiare tipo o key può smontare un sottoalbero e azzerarne lo stato. Le key devono essere stabili tra fratelli: usare l'indice in una lista riordinabile può associare lo stato al prodotto sbagliato. Una key non è una prop ordinaria.

```tsx
function Catalog({items}: {items: Product[]}) {
  return items.map(p => <ProductCard key={p.id} product={p}/>);
}
```

Un aggiornamento di stato accoda lavoro. Lo state è uno snapshot del render corrente; una closure cattura quello snapshot. Tre chiamate `setCount(count + 1)` non equivalgono a tre incrementi; usare `setCount(c => c + 1)` per aggiornamenti dipendenti dal valore precedente. Batching riduce commit intermedi, non è una garanzia che qualsiasi aggiornamento asincrono abbia un solo commit.

## Hooks, effetti e sincronizzazione
Gli hook seguono un ordine stabile. `useEffect` sincronizza sistemi esterni dopo il commit; non è il posto predefinito per calcolare dati derivati. Cleanup prima del nuovo setup e all'unmount. `useLayoutEffect` viene eseguito prima del repaint e può bloccarlo: riservarlo a misure DOM essenziali. Strict Mode in sviluppo può ripetere render e setup/cleanup per esporre impurità; non assumere che un effect venga eseguito una sola volta.

```tsx
useEffect(() => {
  const controller = new AbortController();
  fetch(`/api/products/${id}`, {signal: controller.signal})
    .then(r => { if (!r.ok) throw Error('HTTP'); return r.json(); })
    .then(setProduct).catch(e => {
      if (e.name !== 'AbortError') setError(e);
    });
  return () => controller.abort();
}, [id]);
```

Questo esempio illustra cleanup; in produzione considera cache, stato loading, races e validazione del payload. Se possibile usa il data fetching del framework. Una richiesta POST causata da un click appartiene all'handler, non a un effect legato a un flag di stato. Evita doppie conversioni da effect di mount.

## Memoization e performance
`React.memo` può saltare un render del figlio se le props risultano uguali (confronto Object.is per prop di default); state locale e context possono comunque causarlo. `useMemo` conserva un risultato tra render compatibili, `useCallback` conserva una funzione. Sono ottimizzazioni, non garanzie semantiche. Un nuovo oggetto inline rompe spesso il bailout. Un custom comparator può costare più del render e introdurre stale closures se ignora funzioni.

```tsx
const visible = useMemo(() => products.filter(p => p.category === filter), [products, filter]);
const List = memo(function List({items}: {items: Product[]}) {
  return items.map(p => <ProductCard key={p.id} product={p}/>);
});
```

Trade-off CPU/RAM: confronto dipendenze, retention di oggetti e complessità contro calcolo evitato e stabilità referenziale. Misura con React Profiler e Chrome Performance su build rappresentativa. Non basta il numero di render: conta il tempo, il lavoro DOM, il device e la frequenza. Prima di memoizzare prova a localizzare lo state, comporre componenti con children e ridurre context troppo ampi. React Compiler, se abilitato e compatibile, può automatizzare parte della memoization; non presumere che sia attivo.

## Concurrent UI e Suspense
`startTransition`/`useTransition` marcano aggiornamenti non urgenti; non spostano un calcolo pesante su un worker. Input controllato deve restare urgente. `useDeferredValue` permette a una vista costosa di seguire un valore in ritardo; non è debounce di rete. Suspense mostra un fallback quando una sorgente compatibile sospende; un fetch in useEffect non attiva automaticamente Suspense. Error boundaries e Suspense risolvono problemi diversi. Le transizioni aiutano a evitare fallback invasivi su contenuti già visibili.

## Caso Growth: configuratore
Separare prezzo/stock autorevoli dal server da state temporaneo di UI; mantenere variant assignment stabile; calcolare totali derivati senza effect; inviare evento add-to-cart dopo conferma operazione e non ad ogni render. Testare cambi rapidi di SKU, back navigation, errori rete, tastiera e aggiornamenti concorrenti.

## Laboratorio
1. Costruisci una lista con 2000 prodotti, filtro e contatore indipendente. Registra commit e durata prima/dopo memo; cambia riferimento delle props e osserva il risultato.
2. Riproduci stale closure con interval; correggi con functional updater e cleanup.
3. Riordina una lista di input usando index key e poi ID; osserva lo stato.
4. Introduci una ricerca lenta e confronta risposta input con una transition; verifica che il lavoro CPU non sparisca.

## Interview (EN)
**What happens during a re-render?** React evaluates components to compute the next UI tree, reconciles it with the previous tree, and commits necessary changes. A render may produce no DOM changes. Browser layout and painting are separate stages.

**When would you use memoization?** After profiling identifies repeated expensive work or unstable props that defeat a meaningful bailout. I would measure the end-to-end interaction cost and avoid relying on memoization for correctness.

**How do you avoid duplicate analytics events?** Track meaningful business actions at the correct lifecycle boundary, use a stable event identifier for retries, and validate effect cleanup and route transitions. A render is not a business event.

## Riferimenti da consultare
- https://react.dev/learn/render-and-commit
- https://react.dev/learn/preserving-and-resetting-state
- https://react.dev/learn/synchronizing-with-effects
- https://react.dev/reference/react/memo
- https://react.dev/reference/react/useTransition
