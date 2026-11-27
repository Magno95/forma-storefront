# Il cliente ha pagato. Dov’è il suo ordine?

> L’esperimento sulla CTA è stato ritirato. Le istruzioni sulla campagna descrivono la precedente versione della vetrina. Il recupero degli ordini resta disponibile.

Per lo stato attuale del codice e il confronto fra le architetture, vedi [A/B testing nella vetrina Forma](ab-testing.md).

Parti dalla home, mostra una variante della CTA e registra un pagamento demo. Interrompi la conferma dell’ordine, rispondi al cliente usando il riferimento del pagamento e controlla quando l’acquisto entra nel report della campagna.

## Avvio locale

Servono Node 22.22+, pnpm 9 e i binari PostgreSQL indicati nel README. Dalla radice del progetto esegui questi comandi. Il secondo crea le tabelle nello schema dedicato `forma_ops`. Puoi ripeterlo. Per usare un database diverso, imposta `FORMA_DATABASE_URL` nell’ambiente o in `.env.local`.

```sh
pnpm install --frozen-lockfile
pnpm --dir medusa db:up
pnpm ops init
pnpm ops publish campaigns/home-cta-v1.json
FORMA_HOLD_CONFIRMATION=demo-card pnpm ops dev
```

Apri la home su `http://localhost:3000/it` e usa la chiave del sito se richiesta. Il laboratorio riusa PostgreSQL e funziona anche con Medusa Admin spento. Gli ordini di questo checkout sono consultabili con `pnpm ops lookup`. Il provider e la spedizione sono simulati. Per un acquisto con conferma immediata scegli **Apple Pay demo**, oppure avvia `pnpm ops dev` senza la variabile di sospensione. La vetrina base si avvia ancora con `pnpm dev` quando `FORMA_DATABASE_URL` è assente.

## Esercizio di assistenza

1. Accetta le misurazioni sulla home, porta la CTA principale nel viewport e apri il configuratore. Aggiungi un prodotto e completa il checkout con **Pagamento demo** e dati di consegna fittizi.
2. La pagina mostra «Pagamento demo ricevuto» e due riferimenti completi. Copia quello del pagamento. In un secondo terminale esegui i comandi seguenti, sostituendo il valore della variabile con il riferimento copiato.

```sh
ref='UUID-del-pagamento'
pnpm ops lookup "$ref"
pnpm ops alerts 0
pnpm ops report home-cta-v1
```

Nel record di assistenza trovi importo in centesimi di euro, metodo, ora dell’incasso e stato `paid_without_order`. L’ora di conferma è vuota. Al cliente puoi dire che il pagamento demo è registrato e l’ordine attende conferma. Il report include l’esposizione e conta l’acquisto solo dopo la conferma. Un visitatore senza consenso può acquistare e chiedere assistenza allo stesso modo.

3. Recupera l’ordine dal pagamento già registrato. Il comando accetta anche il riferimento ordine. Eseguilo due volte per verificare che l’ora della prima conferma si conservi.

```sh
pnpm ops reconcile "$ref"
pnpm ops reconcile "$ref"
pnpm ops lookup "$ref"
pnpm ops alerts 0
pnpm ops report home-cta-v1
```

Lo stato diventa `awaiting_dispatch`, il riferimento scompare dagli allarmi e il report aggiunge un ordine alla variante vista. Aggiorna la pagina di conferma nel browser del cliente. Infine esegui `pnpm ops ship "$ref"` e aggiorna di nuovo. La data di spedizione compare nell’assistenza e il cliente vede «Spedito».

**Che cosa garantisce il recupero.** Il checkout salva l’incasso demo in un primo commit e la conferma in un secondo. Una chiave privata del carrello impedisce due incassi per lo stesso carrello. La conferma ha un vincolo univoco sul riferimento ordine. Se la risposta HTTP si perde, un nuovo invio con lo stesso carrello recupera l’incasso. L’assistenza può completare la conferma anche a browser chiuso. L’indirizzo e i dati di contatto vengono validati e scartati. Il cookie privato di consultazione dura 24 ore.

**Come usare il segnale operativo.** `pnpm ops alerts` elenca gli incassi in attesa da almeno cinque minuti. `alerts 0` rende immediatamente visibile il guasto nell’esercizio. Il comando termina con codice 0 quando la lista è vuota, 2 quando trova divergenze e 1 per un errore operativo. In questa configurazione il controllo viene eseguito su richiesta. I comandi di assistenza richiedono accesso al database.

## Esercizio growth

L’ipotesi della campagna di esempio è che «Configura la tua cover» porti più visitatori all’acquisto di «Scopri Forma». La metrica primaria è il numero di visitatori esposti con almeno un ordine confermato diviso per i visitatori esposti, per variante.

- **Pubblicazione.** Il file JSON contiene un ID versione e i testi di A e B in italiano e inglese. Per cambiare copy, chiudi la campagna con `pnpm ops stop home-cta-v1`, prepara un file con un nuovo ID e usa `pnpm ops publish percorso/file.json`. L’ID è immutabile e può esserci una sola campagna attiva sulla CTA. Una nuova visita alla home usa la pubblicazione corrente. A campagna chiusa ricompare la CTA predefinita.
- **Assegnazione ed esposizione.** Il server sceglie A o B circa 50/50 e include il testo nel primo HTML, anche prima del consenso o dopo un rifiuto. Se accetti sulla home, il server crea un identificatore per ricordare la variante già visibile. La CTA resta identica e la pagina resta aperta. Con il cookie la variante resta stabile anche cambiando lingua. Senza cookie una nuova visita può ricevere l’altra variante. Dopo il consenso si registra una sola esposizione per campagna e visitatore quando almeno metà del link è nel viewport di una scheda visibile. La revoca cancella l’identificatore e interrompe l’attribuzione successiva.
- **Attribuzione.** Per ciascuna campagna conta la data della prima esposizione. All’incasso, se il consenso è ancora presente, il server sceglie la più recente fra le esposizioni registrate nei sette giorni precedenti. Un pagamento in sospeso entra nel report soltanto quando ha anche un ordine confermato. Il segnale browser `checkout_response_received` serve a misurare la risposta della UI.
- **Lettura del risultato.** Confronta `exposed`, `buyers`, `orders` e `conversion_pct`. Due ordini della stessa persona nello stesso browser valgono un solo acquirente per variante. La percentuale resta vuota se nessuno è stato esposto. Il report descrive browser consenzienti, può cambiare per coorti recenti o conferme tardive e non calcola la significatività. Prima di scegliere il copy su traffico reale, definisci volume minimo e durata, verifica la ripartizione degli esposti e lascia maturare la finestra di attribuzione.

## Verifica automatica

La CI esegue sia la suite della vetrina base sia l’esercizio PostgreSQL su un database dedicato. Playwright esegue una build nella directory Next del checkout di lavoro. Se stai usando il laboratorio in sviluppo, esegui la suite da un checkout separato o ferma il server prima della prova. Per ripetere il test PostgreSQL prepara un database di test vuoto chiamato `forma_ops_test` e passa la sua URL al comando. Il test pubblica una campagna temporanea, la chiude al termine e lascia i record per l’ispezione.

```sh
FORMA_TEST_DATABASE_URL='postgresql://utente:password@localhost:5432/forma_ops_test' pnpm test:e2e
```

Il test verifica consenso, esposizione, lingua, invii concorrenti, allarme, recupero ripetuto, conferma immediata, spedizione e conteggio degli acquisti dopo la revoca. Per chiudere l’esercizio manuale ferma Next con Ctrl+C e, se il database locale non serve ad altri processi, esegui `pnpm --dir medusa db:down`.
