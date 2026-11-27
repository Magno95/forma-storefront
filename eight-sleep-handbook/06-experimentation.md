# 06 — Experimentation & Statistics
## Causalità e protocollo
Un A/B test randomizzato stima l'effetto causale di un trattamento sulla popolazione eleggibile, a condizioni definite. Scrivere ipotesi falsificabile: "Una spiegazione anticipata dell'abbonamento aumenta il purchase CVR perché riduce incertezza". Definire primary metric, guardrails (AOV, refund, LCP, errori), unità randomizzazione (utente/account, non pageview se esperienza persistente), popolazione, durata, MDE, alpha e power prima del lancio. Evitare di modificare variante o metrica a metà test; documentare eccezioni.

## Assignment ed exposure
Hash stabile di experiment ID + subject ID in bucket uniforme; salt separato per esperimenti. Persistenza cross-session; anonymous-to-authenticated identity è una decisione esplicita per non cambiare trattamento. Hash non è sicurezza; serve distribuzione uniforme. Versionare assignment; ramp-up non deve ribucketizzare utenti già assegnati. Assignment non equivale a exposure: traccia quando utente raggiunge superficie eleggibile e trattamento è effettivamente presentato secondo definizione. Analisi intention-to-treat su assegnati eleggibili preserva randomizzazione; filtrare post-treatment può introdurre bias. Exposure logging simmetrico fra gruppi, anche controllo.

```ts
// Node server, schema semplificato 50/50
import {createHash} from 'node:crypto';
function variant(experiment: string, subject: string) {
 const hex = createHash('sha256').update(JSON.stringify([experiment,subject])).digest('hex');
 return parseInt(hex.slice(0,8),16) / 2**32 < .5 ? 'A' : 'B';
}
```

Next.js: assegnazione prima del render evita flicker ma può ridurre cacheability; cache per variante aumenta cardinalità; client-side facilita rollout su pagine statiche ma rischia flicker, mismatch ed esposizioni mancanti. Misurare costi e non contaminare cache condivisa. Mutually exclusive layers per esperimenti interferenti; factorial design se interessa interazione. Flag kill switch per rollback.

## Statistica frequentista
Conversion rate p = converter unici / utenti eleggibili. Absolute uplift = pB-pA in punti percentuali; relative uplift = (pB-pA)/pA. H0: differenza zero. p-value: probabilità sotto H0 (e assunzioni) di risultato almeno altrettanto estremo; non è probabilità che H0 sia vera. Alpha controlla errori tipo I nel protocollo; power 1-beta probabilità di rilevare effetto specificato. Confidence interval frequentista: la procedura copre il parametro nel 95% delle ripetizioni, non probabilità a posteriori del parametro nel singolo intervallo.

Esempio: 10.000 utenti per gruppo, 200 acquisti A e 230 B. pA=2%, pB=2.3%, uplift relativo 15%, assoluto 0.3 pp. Standard error non pooled circa sqrt(.02*.98/10000 + .023*.977/10000) = .00205. Intervallo approssimato 95% della differenza = .003 ± 1.96*.00205 = [-.0010, .0070], ossia [-0.10, +0.70] pp. Include zero: non conclusivo con test bilaterale convenzionale. Un effetto non significativo non dimostra equivalenza.

Sample size per gruppo, approssimazione per due proporzioni, alpha 5%, power 80%: n ≈ [(1.96 sqrt(2 pbar(1-pbar)) + .84 sqrt(pA(1-pA)+pB(1-pB))) / delta]^2. Per 2%→2.3% circa 36.700 utenti/gruppo. Assunzioni: indipendenza, allocation bilanciata, test fisso, un outcome binario per unità. Con clustering o repeated measures serve altro modello. Tempo = traffico eleggibile, non pageviews totali. Includere cicli settimanali e finestra conversione.

## Failure modes
Peeking con stop al primo p<.05 inflaziona falsi positivi; usare durata fissa o metodo sequenziale valido. Multiple comparisons (varianti, metriche, segmenti) richiedono correzioni o dichiarazione esplorativa. SRM: confrontare conteggi osservati con allocation attesa (chi-quadro); indagare bot, cookie, errori, eligibility asimmetrica, tracking loss prima di interpretare. Novelty effect, seasonality, interference, cross-device identity, attrition, delayed conversions. A/A test verifica pipeline e assegnazione, non garantisce tutti i futuri test. Bayesian approach richiede priors, modello e decision rule; non elimina problemi di dati.

## Decisione e comunicazione
Report: ipotesi, eligibility, campione, periodo, effect size + interval, guardrails, SRM, decisione, limiti. Un risultato positivo ma economicamente irrilevante può non giustificare complessità. RPV = revenue / visitors; considerare margine, cancellazioni, costi. Segmenti predefiniti sono più credibili; insight post hoc genera nuovo test. Rollout graduale e monitoraggio post-test.

## Laboratorio
1. Implementa hash assignment e testa distribuzione su 100k ID sintetici, stabilità e namespace.
2. Simula 10k utenti per gruppo e verifica intervalli; cambia MDE e confronta sample size.
3. Simula perdita del 10% degli eventi B e mostra SRM o distorsione; identifica dove osservare assignment vs exposure.
4. Crea report A/A e A/B fittizio, etichetta dati sintetici; non presentarlo come prova di conversione reale.

**Would you ship a 15% uplift after three days?** Not solely on that number. I would check the pre-defined stopping rule, confidence interval, sample ratio, tracking integrity and guardrails. I would assess practical value and avoid treating a non-significant result as proof of no effect.

**How do you prevent flicker?** Decide the treatment before first paint when feasible, keep it stable across navigation and hydration, and isolate shared caches. I would measure the performance trade-off and log exposure consistently.

## Fonti
- https://amplitude.com/docs/feature-experiment
- https://www.microsoft.com/en-us/research/group/experimentation-platform-exp/
- https://www.itl.nist.gov/div898/handbook/
