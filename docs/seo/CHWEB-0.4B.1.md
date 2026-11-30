# CHWEB-0.4B.1 — Editorial Research & Topical Authority

Date: 2026-11-30. Status: research candidate; no publication authorization.

The machine-readable register `editorial-research.v1.json` is an editorial index over exact source revisions and public evidence. It is NOT a contract, second ontology, CMS taxonomy, or published article corpus. Source-owning projects retain authority. No changes to routes, delivery, indexing or runtime.

## Evidence classes

| Class | Meaning |
|---|---|
| Historical draft / legacy implementation | A declaration or inspected source, not verified metrology or current interoperable runtime. |
| Candidate on main / open PR candidate | Presence on main or passing conformance is not normative adoption. |
| CI synthetic / real OS synthetic workload | Exact head test result; scope limited to exercised scenarios. |
| Operator-reported host | Public summary of operator logs; not independently attested. Raw logs not retrieved here. |
| Research hypothesis | Proposed question and falsification criterion, not a finding. |
| External primary research/standard | Independent prior art, not validation of our implementation. Abstract-level review must be expanded before detailed claims. |

## Ownership and critical reconciliation

Chronograf owns proposed clock-domain identity, time/uncertainty and anchor issuance; RGD-Physics owns Chronon semantics and Aion payload; History owns durable commit and receipts; Core owns shared contracts; external identity authority owns Life issuance; COG/Memory own derived interpretations and bounded work, not the history writer or physical effect authority. This is a candidate architecture, not a deployed chain.

- **C01 — OPEN_OWNER_REVIEW:** Legacy anchors described/extracted as timestamps versus opaque namespaced uint64 candidate. Versioned codec and cross-isotope migration; never claim backward compatibility without test. (I06, I07, I09).
- **C02 — OPEN_OWNER_REVIEW:** Agent v0.1 §11 historical migration suggests TimeAtom from old timestamp; Core-D proposes source assertion plus actual import-time anchor. Use Core-D as labeled correction candidate, not existing normative rule. (I09, I13).
- **C03 — EDITORIAL_BOUNDARY:** Representable tick granularity and default uncertainty versus actual measured accuracy; sync.py updates manifest hashes, not network clocks. Require calibrated measurement and uncertainty budget before accuracy claims. (I01, I04, I05).
- **C04 — OPEN_OWNER_REVIEW:** Aion layer vs payload vs HyperAion; legacy formats not identical. Keep qualified terms; do not invent a normative ontology or encoding. (I02, I07, I08, I09).
- **C05 — OPEN_OWNER_REVIEW:** Chronon append-only semantics versus privacy and actual external writer absence. No durable history claim; availability status not deletion proof; verify authority/retention. (I10, I12, I14, I15).
- **C06 — OPEN_OWNER_REVIEW:** Core-D original COG adapter pin differs from later COG #7 conformance. Keep independent evidence scoped to exact heads; no implicit promotion. (I12, I15, E02, E03).
- **C07 — EDITORIAL_BOUNDARY:** RGC-16 demo and .rcg spec/Temporal Barcode are not interchangeable. Explicit unsigned demo; naming rights and historical manuals review before final architecture article. (I18, I01).

## Evidence ready to cite with limitations

- **V01 — SOURCE_REVIEW:** Historical draft specifies TimeAtom, channels, topology and manifest checks; source tooling exists. **Boundary:** Validator was not executed in this increment; no traceable clock-accuracy measurement, synchronization certificate or production anchor service. (I01, I02, I03, I04, I05).
- **V02 — SOURCE_REVIEW:** Historical packed implementations and opaque-handle candidate coexist. **Boundary:** Aion128 extracts 32-bit timestamp; do not claim cross-isotope binary conformance; versioned codec migration required. (I06, I07, I08, I09).
- **V03 — CI_SYNTHETIC:** Core-C exact-head CI SUCCESS; PR reports 93 distinct identity/parser cases. **Boundary:** Not issuer authentication, verified enrollment or actual restore/fork acceptance. (I11, E01).
- **V04 — CI_SYNTHETIC:** Core-D exact-head CI SUCCESS; PR reports 67 new distinct candidate cases; 516 total across six suites, not all new. **Boundary:** Mock Chronograf/writer; no real History commit, receipt, bitemporal DB or deletion. (I12, I13, I14, E02).
- **V05 — CI_SYNTHETIC:** COG-Core-D exact-head CI SUCCESS; PR reports 18 new producer/consumer cases, 379 distinct across five suites. **Boundary:** Synthetic read-only outputs; History BLOCKED_NOT_CONNECTED. Core-D original consumer pin differs; no silent ABI acceptance. (I15, E03).
- **V06 — CI_REAL_OS_SYNTHETIC_WORKLOAD:** Actual Ubuntu 22.04 systemd isolation run succeeded; PR reports all 15 OS probes passed. **Boundary:** Fixed synthetic workload, not N150, physical robot, live provider, clock certification or generic sandbox proof. (I16, E04).
- **V07 — OPERATOR_REPORTED_HOST:** 29 Nov 2026 public report: N150 8h, 287999/288000 nominal slots, all generated processed, 8/8 admitted workers completed/reaped, 16/16 checks; sampled cgroup peak 18.35 MiB and average sampled CPU 0.407 core. Same-artifact rollback reported PASS. **Boundary:** Raw log not retrieved in this audit; public report cites digest 934da80dd5951732dd5e6159530850d9b33e01b531893110b4d79e217f595ed7. Operator-reported, no independent host attestation. Quota exhausted early; not 8h inference, live sensor, History, actuation, burst performance or production acceptance. (E05, E06).
- **V08 — DEMO_SOURCE:** Historical web demo computes an unsigned XOR word and bounded inspection. **Boundary:** Not synchronization, cryptographic certificate, high-resolution measured clock or attestation. (I18).
- **V09 — HYPOTHESIS:** T06/T07/T08/T09 establish research questions and falsification criteria. **Boundary:** Not scientific findings; actual ledger, retention, recovery and identity experiments required. (I17).

## Wave 1 — research briefs, not public article URLs

| ID | Topic | Slug | Primary query | Priority |
|---|---|---|---|---|
| A01 | time | `time-synchronization-in-robotics` | time synchronization in robotics | P0 |
| A02 | time | `monotonic-vs-wall-clock-in-robotics` | monotonic vs wall clock | P0 |
| A03 | time | `timestamp-uncertainty-in-robotics` | timestamp uncertainty in robotics | P0 |
| A04 | history | `robot-event-logging-and-replay` | robot event logging and replay | P0 |
| A05 | history | `temporal-provenance-in-autonomous-systems` | temporal provenance | P0 |
| A06 | history | `causal-ordering-in-multi-robot-systems` | causal ordering in distributed systems | P1 |
| A07 | intelligence | `temporal-reasoning-in-embodied-ai` | temporal reasoning in embodied AI | P0 |
| A08 | intelligence | `robot-memory-vs-history` | robot memory vs history | P0 |
| A09 | intelligence | `robot-lifecycle-continuity` | robot lifecycle continuity | P1 |
| A10 | time | `robot-chronograf-architecture` | robot chronograf architecture | P0 |

The ten slugs are unchanged from CHWEB-0.4A.1. English first; qualitative research intent, no volume, difficulty or rank estimates. All articles will use one intent each; preserve the three hub roles, link to OpenRGD's time-memory architecture and T06/T07 dossiers instead of duplicating them. Existing OpenRGD VLA, LeRobot and robot-description pages remain their canonical subject owners. A10 is brand architecture, A01 synchronization, A03 metrology, A05 provenance, A08 memory versus history, A09 identity continuity. No mass production or fabricated examples.

## Article acceptance checklist (applies to every brief)

1. Pin project sources to exact SHA, distinguish open candidate from main; resolve discrepancies with owning team.
2. Review full primary texts where only abstract/catalogue was consulted; cite version, section and DOI. Respect source rights; never copy raw private logs.
3. State an engineering question, independent prior art, definitions and explicitly qualified original contribution. Use synthetic examples clearly labeled; report measurement setup, sample counts, limits and falsification when relevant.
4. Map each technical claim to source IDs and evidence class. A hash or schema-valid record is not a signature or authority; CI is not physical validation. Do not promote a candidate to normative or invent deployment, credentials, patent or license claims.
5. Review SEO intent and link targets, title, description and canonical; record metrics only when measured. Keep publication status blocked until editor and relevant scientific owner approve, and shared CMS delivery acceptance passes.

## Open work

- Chronograf white paper and technical manuals (binary PDFs not reviewed; obtain accessible owner copy and reconcile versions/rights).
- chronograf-runtime and chronograf-server repository metadata show empty; separate History repository not located; verify ownership with Core-D owners.
- Review full texts for abstract-only prior art, current NTP updates, exact PTP edition and OS/ROS versions before final technical guidance.
- Validate candidate terms with Chronograf, Physics, Core-C/D, History and COG owners. No normative promotion.
- Review raw host evidence/publication permission before publishing quantitative case study; no private logs in public repo.
- CMS authenticated QA/consumer activation, topic review, domain/alias protection, rights and indexing gates unchanged.

Read register for 37 source entries, 16 definitions, 9 evidence entries, 7 reconciliation entries and 10 research briefs. CI checks structural references, consistency with 0.4A.1, and publication lock; it cannot certify scientific truth or external link availability.
