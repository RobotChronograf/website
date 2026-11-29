# CHWEB-0.4A.1 — SEO Foundation & Editorial Architecture

Status: candidate, noindex lock maintained. Base CHWEB-0.2. CHWEB-0.3 CMS onboarding and authenticated acceptance remain separate. No production promotion, DNS, membership, database or provider change.

## Ownership and editorial boundaries

Robot Chronograf covers temporal infrastructure for embodied intelligence. OpenRGD covers robot-description, embodiment and operational architecture; link to canonical references rather than duplicate their content. The three static topic hubs are presentation-only, not a replacement for historical Chronos/Kairos/Aion/Metachronos vocabulary or a new CMS taxonomy. All three are unapproved editorial previews. English first (en-US site context, UTC editorial timezone); proposed query intents are qualitative, not measured search volumes. No generated article routes or fake posts.

| Planned CMS slug under /articles/ | Intent | Topic | Evidence to verify before review |
|---|---|---|---|
| time-synchronization-in-robotics | time synchronization robotics | time | Primary clock synchronization and robotics middleware docs; distinguish measured offset from guarantees |
| monotonic-vs-wall-clock-in-robotics | monotonic vs wall clock | time | OS clock semantics and ROS time design; clock jumps and elapsed-time use cases |
| timestamp-uncertainty-in-robotics | timestamp uncertainty | time | Clock source, error bounds and measurement method |
| robot-event-logging-and-replay | robot event logging and replay | history | Event schemas and replay evidence; no claim of replay equivalence |
| temporal-provenance-in-autonomous-systems | temporal provenance | history | Provenance models, declared versus independently verified timestamps |
| causal-ordering-in-multi-robot-systems | causal ordering | history | Primary distributed-systems references; distinguish causal from total ordering |
| temporal-reasoning-in-embodied-ai | temporal reasoning | intelligence | Primary embodied-agent research; candidate reasoning model, no benchmark claim |
| robot-memory-vs-history | robot memory and history | intelligence | OpenRGD history-versus-memory thesis; proposals versus measured outcomes |
| robot-lifecycle-continuity | robot lifecycle continuity | intelligence | OpenRGD life-continuity thesis; distinction between runtime and physical identity |
| robot-chronograf-architecture | Robot Chronograf architecture | time | Versioned Chronograf spec and actual implementation inventory; label proposals, historical demo and verified capability separately |

Drafts should use primary sources, clear definition, engineering question, scope, limitations and appropriate cross-links. No fabricated tests, dates, certifications, patent or licensing claims. Authors, publication dates and SEO overrides must come from reviewed published versions. This consumer currently uses normalized title/summary only; map real CMS SEO fields after shared contract acceptance, not by adding a second schema. Proposed article slugs do not create public URLs until publication.

## Release and crawl policy

- One canonical origin, independent of request Host, preview URLs and query strings.
- CHWEB-0.4A.1 has a hard-coded reviewed release lock: even production deployment and enable flag together cannot activate indexing. Hypothetical policy requires code approval, VERCEL_ENV=production and CHWEB_ENABLE_INDEXING=1. Do not change the lock yet.
- Every locked route has X-Robots-Tag and meta noindex/nofollow (Next may additionally emit noindex on 404); robots.txt disallows crawling; sitemap is valid but empty. A preview deployment must not emit production indexability.
- In a future approved release, sitemap may contain only approved static routes, the article hub when at least one indexable publication exists, and normalized, listed, robotsIndex=true, exact canonical published versions. The provider enforces listed/public/version/time/site/domain eligibility; consumer checks are defense in depth. Exclude RGC inspection, unknown routes, duplicate slugs, unapproved topic pages and empty article hub.
- No sitemap lastModified from build time; no invented dateModified. Structured data uses website, organization, breadcrumbs and actual eligible articles, not claims of endorsement. Article fetches and sitemap are dynamic; delivery caching/withdrawal behavior must be audited at integration.
- Before unlocking: verify final domain ownership/HTTPS and actual alias isolation (production aliases must not be indexable), reconcile rights/patent claims, review topic pages, complete CHWEB-0.3 authenticated QA and public-safe delivery acceptance, approve site/domain activation, validate actual CMS SEO fields, confirm domain cutover/redirects, inspect HTTP headers and HTML on canonical and noncanonical hosts. The build environment alone is not a host check. No automatic unlock or DNS work in this PR.
- Search Console property and sitemap submission only after release acceptance. No preview indexing or fake search metrics.

## Acceptance

Run npm test, npm run build, npm run test:e2e using existing CI. Test default closed policy and hypothetical release without changing actual release lock. Browser check topic hub/navigation, exact canonicals, safe structured data, empty sitemap, noindex headers, robots and unknown topic/article routes. Preserve byte-identical legacy archive and non-attesting RGC demo. CMS remains disconnected.
