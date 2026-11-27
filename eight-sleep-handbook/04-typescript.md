# 04 — Advanced TypeScript
## Type system e confini runtime
TS è un type checker strutturale, principalmente erased at runtime. Un valore con più proprietà può essere compatibile con un tipo più piccolo; excess property checks su object literal non equivalgono a validazione runtime. `unknown` obbliga a restringere prima dell'uso; `any` disattiva verifiche; `never` indica assenza di valori raggiungibili. Type assertions non convertono o validano dati. Attiva strict, valuta noUncheckedIndexedAccess ed exactOptionalPropertyTypes per rendere assenze esplicite.

```ts
type Result<T> = {ok: true; data: T} | {ok: false; error: string};
function unwrap<T>(r: Result<T>): T {
  if (!r.ok) throw new Error(r.error);
  return r.data;
}
function assertNever(x: never): never { throw new Error(String(x)); }
```

Discriminated unions modellano stati mutuamente esclusivi ed evitano combinazioni invalide come `loading && success`. Narrowing usa control-flow analysis, typeof, in, instanceof, predicati. Un predicato scritto male può mentire al compilatore. `as const` preserva literal types e readonly sul literal, non congela runtime. `satisfies` verifica compatibilità mantenendo informazione inferita.

## Generics, mapped e conditional types
Generics descrivono relazioni tra input/output; non servono solo a evitare duplicazione. Constraint restringe capacità disponibili. `keyof` e indexed access mantengono correlazione tra chiave e valore.

```ts
function get<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key]; }
type RequiredFields<T> = {[K in keyof T]-?: T[K]};
type Unwrap<T> = T extends Promise<infer U> ? U : T;
type EventName = 'page_view' | 'purchase';
type EventMap = {page_view: {path: string}; purchase: {orderId: string; value: number; currency: string}};
function track<K extends EventName>(name: K, props: EventMap[K]) { /* provider adapter */ }
track('purchase', {orderId: 'o1', value: 2500, currency: 'EUR'});
```

Conditional types distribuiscono su union quando il checked type è un parametro naked; wrapping in tuple può evitare distribuzione. `Pick`, `Omit`, `Partial`, `Record`, `ReturnType`, `Awaited` aiutano a descrivere contratti. `Partial` è shallow e può essere sbagliato per patch con semantiche complesse. Tipi troppo elaborati rallentano build e rendono errori illeggibili; privilegiare API semplici e invarianti di dominio.

## Component registry e correlazione
```tsx
type Block =
 | {type: 'hero'; title: string; image: string}
 | {type: 'cta'; label: string; href: string};
function RenderBlock({block}: {block: Block}) {
 switch(block.type) {
  case 'hero': return <Hero title={block.title} image={block.image}/>;
  case 'cta': return <CTA label={block.label} href={block.href}/>;
  default: return assertNever(block);
 }
}
```

Un registry dinamico può perdere correlazione fra chiave e props quando indicizzato con union. Uno switch esaustivo è spesso più chiaro di cast `as any`. Un registry generico può essere utile se garantisce correlazione via mapped types, ma testare error cases a compile time. Usare `@ts-expect-error` per test di tipo mirati, non `@ts-ignore` permanente.

## Runtime validation e contratti
```ts
import {z} from 'zod';
const Product = z.object({id:z.string(), priceCents:z.number().int().nonnegative(), currency:z.string().length(3)});
type Product = z.infer<typeof Product>;
const parsed = Product.safeParse(await response.json());
if (!parsed.success) throw new Error('Invalid catalog payload');
```

Validare JSON da CMS/API, input utente, webhook e env. Schema versioning per contenuti già pubblicati; migration e fallback per blocchi sconosciuti. Validazione strutturale non dimostra autorizzazione o correttezza commerciale. Denaro in unità minime intere o decimal appropriato, non floating point senza policy di rounding. Non usare type assertions per dati sensibili.

## Laboratorio e interview
- Modella checkout con union idle/loading/success/failure; rendi esaustivo il render.
- Implementa typed tracking API e verifica che eventi con proprietà errate falliscano type check.
- Progetta schema CMS con due versioni e migrazione; prova input sconosciuti.
- Confronta `unknown`, `any`, `satisfies` e assertion su risposta JSON.

**What is the difference between unknown and any?** Unknown represents an unchecked value that must be narrowed before use; any bypasses the checker. Neither validates runtime data.

**Why use discriminated unions?** They encode mutually exclusive states and enable exhaustive checks, making invalid states harder to represent.

**How do you keep analytics events consistent?** I define an event-to-payload mapping, validate untrusted data at boundaries, and version the event taxonomy. Compile-time safety complements runtime validation.

## Fonti
- https://www.typescriptlang.org/docs/handbook/2/narrowing.html
- https://www.typescriptlang.org/docs/handbook/2/generics.html
- https://www.typescriptlang.org/docs/handbook/2/conditional-types.html
- https://www.typescriptlang.org/docs/handbook/2/mapped-types.html
- https://zod.dev/
