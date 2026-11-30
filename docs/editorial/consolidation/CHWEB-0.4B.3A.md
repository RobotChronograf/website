# CHWEB-0.4B.3A — Scientific & Editorial Consolidation

Status: EDITORIAL REVIEW CANDIDATE / NOT APPROVED / NOT PUBLISHED.

## Consolidated review baseline

Main c0bacb27d76e033c86c38b6c1eade829d0d417ea; previous editorial stack #4–#8 exact head 86b45a6fae42062873fee7ff83788e44b0c5f0a0. The single consolidation PR targets main so the entire corpus can be reviewed atomically. Keep previous PRs open until a single explicit consolidation decision; do not merge both the stack and its aggregate. No application, database, domain, deployment or index policy changes.

Ten articles were reviewed together for distinct intent, technical claims and limitations, source and link coherence, and editorial readability. All original 75 registered source IDs and bibliographic URLs remain preserved. Inline source IDs now link directly to their references; range references expand to individual IDs. Three accessible alternate reference routes have been recorded for P10/P13/P27, including KIT and author manuscripts. This is a targeted source recheck, not a full HTTP verification of 75 URLs or reproduction of experiments. No new scientific line or normative vocabulary was created.

The editorial draft notice is separated from the scientific scope notice. The body retains the latter. Ten original slugs and primary intents unchanged; distinct SEO title and description retained in the review manifest, with four long descriptions tightened and a separate summary for each. Character targets are editorial heuristics only: Google may derive different titles or snippets. A10 has links to the other nine articles; every other article has a reciprocal pillar link. Related links are structured metadata, never live URLs until actual target eligibility. OpenRGD cross-domain targets VLA, Chronograf, time-memory, T06 and T07 returned HTTP 200 and matching canonical in this audit.

## Article dispositions

| Article | Internal editorial/scientific desk review | Remaining gate |
|---|---|---|
| A01 | Offset estimate, delay asymmetry and acquisition-vs-network synchronization separated. | IEEE 1588 public scope only; full standard and exact PTP profile needed for implementation advice; no calibrated robot clock evidence. |
| A02 | Clock domain, reboot and Linux monotonic semantics distinguished; original executable example retained. | ROS design is not a distribution-specific API tutorial; use supported runtime versions in implementation. |
| A03 | Encoding granularity, VIM metrological terminology and statistical versus hard bounds clarified. | Full GUM and measurement model needed for any actual calibration; worked budget synthetic. |
| A04 | Pinned Jazzy receive/send semantics and source evidence limitations kept distinct; replay-order fixture explicitly synthetic. | No ROS binary/physical replay or raw SO-101 dataset and N150 log review; publication of quantitative case study requires owner evidence clearance. |
| A05 | Valid time, source assertion and committed availability separated; RFC timestamping does not prove event truth. | Temporal database paper abstract-only; no operational History, TSA or privacy claim. |
| A06 | Logical order and physical causal evidence separated; no global ordering inferred from handles. | Original Lamport text reviewed in earlier wave; PDF screenshot/full visual review unavailable; no actual distributed robot experiment. |
| A07 | Original capture lifetime is distinct from inference/result duration; accessible primary manuscript links added. | No reproduced RTC/REMAC experiment; relevant text only, not a comprehensive paper evaluation or safety claim. |
| A08 | Provenance and revision lineage remain separate from mutable interpretation; explicit policy-dependent disclosure. | ArmarX selected text/pages only; database abstract-only; real memory persistence and privacy governance remain unverified. |
| A09 | Source integrity, physical enrollment, Life and role authority separated; same-artifact rollback not Life continuity. | Core-C/Evolution/History owner acceptance and real authority tests still open. |
| A10 | Historical source differences preserved, legal declarations neutralized, implementation gaps kept explicit. | Rights and patent wording owner review; original PDF text extracted but not rendered, English manual glyph artifacts; no clock/manifest/anchor runtime execution. |

No independent scientific or editorial approval is inferred. Historical claims of patent status, priority, licensing and fully operational clock infrastructure require owner review; source discrepancies remain in A10's historical reconciliation register. No public raw host data retrieved or external benchmarks reproduced.

## CMS handoff and release boundary

Read the exact shared CMS candidate [PR #9](https://github.com/italiarobotica/italiarobotica/pull/9) at 37d83ea95c2955f320ba12a8fe536a3c156c53b5, including markdown renderer, save patch and published delivery v1 SQL. The CMS supports versioned markdown_v1, separate SEO and source/link arrays. Its current renderer lacks tables and code handling; Chronograf's current disconnected DTO accepts only paragraph, heading and source blocks. Delivery/render parity is a real gate: do not flatten tables, code or formulas. Preserve the published-version metadata.seo, body, source and internal link snapshot; do not introduce a parallel authoring service or new privileged client. Current CMS save defaults omitted verified_at to save time, which must not be presented as scientific verification without agreed semantics.

The read-only local generator `node tools/build-editorial-review-packet.mjs` prints a deterministic candidate packet for human review, never calls an API. It removes only the duplicate external H1 and draft marker, preserves the scientific scope, exact Markdown and source references, computes SHA-256 commitments, proposes separate metadata and planned links and leaves every publication flag false. It creates no real author, date, CMS IDs or source-verification timestamps. No output file is committed as a second content source. Import, rendering, authenticated QA and publishing remain separate approval gates.

## Acceptance and next

CI tests check complete ten-article corpus, source references, distinct metadata, reciprocal architecture hub links, and deterministic private review packet with exact body preservation and locked flags. Prior example tests and frontend Playwright remain unchanged. Tests do not establish scientific truth, independent authorship, source rights, actual CMS compatibility or publication readiness.

Next: CHWEB-0.4B.3B — Author, Research & Trust Pages; then CHWEB-0.4B.4 — authenticated CMS publication acceptance including rendering and SEO snapshot parity. Domain cutover and Google indexing remain gated.
