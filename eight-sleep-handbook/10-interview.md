# 10 — Technical Interview in English
## Modalità di simulazione
Rispondi in 60–90 secondi: lead with the answer, explain mechanism, state trade-off, give example, explain validation. Le risposte seguenti sono modelli da adattare, non dichiarazioni di esperienze non avute. Ripeti ad alta voce senza leggere; prepara un follow-up in 30 secondi. Non conosciamo il formato reale del colloquio.

## React / Next.js
**What happens when a parent component re-renders?** React generally evaluates its children as part of rendering unless a bailout applies. This is distinct from committing DOM changes. I would profile expensive work, colocate state and consider memoization only where it produces a meaningful improvement.
Follow-up: Can context bypass memo? Yes, a consumer may re-render when context changes even with stable props. Split context or narrow subscriptions where appropriate.

**How do you choose a Server Component versus a Client Component?** I default to server components for non-interactive content and server data access, then introduce client boundaries for browser APIs, event handlers and state. I consider serialization, bundle size and hydration cost. Rendering strategy and component type are separate decisions.
Follow-up: Can a client component be SSR'd? Yes, initial HTML may be generated on the server and hydrated on the client.

**How would you cache localized content?** I would distinguish market, language and currency, cache public content with explicit keys and invalidation, and isolate personalized cart data. I would verify framework-version semantics and test two users across different markets to catch leakage or stale prices.
Follow-up: Does router.refresh invalidate everything? No; it requests a fresh RSC payload, and persistent data caches may still return cached data.

## JavaScript / TypeScript
**Explain the event loop.** Synchronous code runs to completion. Promise reactions are microtasks, generally drained before the browser's next rendering opportunity; timers schedule future tasks. Await yields the function but does not move CPU work to another thread.
Follow-up: Why can recursive microtasks freeze the UI? The queue may never drain, delaying rendering and input.

**How do you prevent stale network responses?** I cancel superseded requests with AbortController where possible and ensure only the latest relevant response can update state. I also handle HTTP status, loading and cleanup.

**Why is TypeScript insufficient for CMS data?** Types are erased at runtime. I would validate external JSON with a schema, version contracts, and use discriminated unions for exhaustive rendering of known blocks.
Follow-up: What is the difference between unknown and any? Unknown requires narrowing before use; any bypasses checking.

## Growth / Analytics
**Design an A/B test for a new CTA.** I would define a falsifiable hypothesis and primary metric, choose user-level randomization, specify MDE, power and guardrails, and implement stable assignment before render when feasible. I would track exposure consistently and verify SRM before reading results. I would use a pre-defined stopping rule.
Follow-up: Conversion improves but revenue per visitor falls? Investigate order mix, discounting and uncertainty; do not ship based solely on conversion.

**What does a p-value mean?** Under the null hypothesis and model assumptions, it is the probability of observing a result at least as extreme as the one obtained. It is not the probability that the null is true.

**How do you track purchases reliably?** I would use authoritative confirmed order events on the backend, stable transaction/event IDs, retry-safe delivery and vendor-specific deduplication. I would reconcile analytics counts with orders and enforce consent in every destination.
Follow-up: What if a browser event is blocked? Backend delivery can improve reliability for eligible events, but it cannot bypass consent and may lack browser attribution context.

**How would you investigate a conversion drop?** First validate tracking integrity and compare against backend orders. Segment by release, device, market, channel and funnel step. Check errors, payment failures, performance and experiment allocation. If a release is implicated, mitigate or roll back, then verify recovery and root cause.

## System design / performance
**How would you let marketing launch pages without engineering?** Use a constrained versioned schema, component registry, preview/publish workflow, localization and SEO metadata. Cache public content by market, validate configs, integrate analytics and experiments centrally, and provide rollback. Avoid unrestricted custom code and overengineering.
Follow-up: How would you handle an unsupported component type? Reject at publish, retain last valid revision and surface clear validation errors.

**LCP is five seconds. What do you do?** Identify the actual LCP element and decompose the timing into TTFB, discovery delay, transfer and render delay. Optimize the dominant phase, verify lab and field measurements, and monitor business guardrails after rollout.

**How do you ship fast without sacrificing quality?** I reduce repeated work through reusable systems, use small scoped changes, automate critical tests and add observability and rollback. For experiments, I prefer reversible changes and a clear measurement plan over premature abstraction.

## AI and experience
**How do you use coding agents?** I provide explicit requirements, repository context and constraints; I ask for a plan when the change is complex and review the resulting diff. I validate with tests, runtime behavior and security checks. I remain responsible for architecture and outcomes.

**Why do you want to move from creative development to growth engineering?** My experience is already grounded in global ecommerce and reusable frontend systems. I want to take more ownership of the complete loop from engineering decisions to experimentation and measurable outcomes, while deepening my software architecture skills.

**What is an area you want to improve?** My production experience is stronger in ecommerce frontend and delivery systems than in owning product experimentation end-to-end. I am building practical experience with event instrumentation, funnels and experiment design, and I can explain how I would integrate those responsibly into a storefront.

## Live coding drills
1. Typed event dispatcher with two adapters, consent gate and dedup IDs. Test invalid payloads and disabled consent.
2. Product list with async search, cancellation, loading and error states. Explain accessibility and race conditions.
3. Pure deterministic assignment function; test distribution, stability, experiment namespace and ramp-up policy.
4. Render CMS discriminated union with exhaustive switch, runtime validation and fallback.
5. Given a waterfall, identify likely LCP bottleneck and propose measurable fix.

## Useful interview phrases
- My first assumption would be..., but I would validate it by...
- The main trade-off is between cacheability and personalization.
- I would separate the rendering concern from the data freshness concern.
- I haven't used that particular API in production, but my understanding is...
- Before drawing a conclusion, I would check the integrity of the data.
- I would start with the simplest architecture that meets the requirements.
- Could you clarify whether we are optimizing for conversion rate or revenue per visitor?

## Questions for Ryan
- How is your declarative growth architecture implemented today?
- Which parts of experimentation are in-house versus vendor-managed?
- How do you handle cache isolation across markets and variants?
- What is the biggest engineering bottleneck in the growth team today?
- What would you expect me to own independently in the first 90 days?
- How do you evaluate AI-generated code and balance velocity with maintainability?
