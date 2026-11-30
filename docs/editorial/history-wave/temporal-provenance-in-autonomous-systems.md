# Temporal Provenance in Autonomous Systems

> EDITORIAL DRAFT — not approved or published.

> Research status: Source-backed architectural guide; the timelines, records and query results below are synthetic illustrations, not measurements or authenticated receipts.

A robot may observe something at one time, record a description of it later, and revise its interpretation much later. A trustworthy history must distinguish these moments. Otherwise an imported log can appear to contain a measurement that nobody actually made, and a later inference can be presented as knowledge the system already had.

Temporal provenance is the information needed to trace a time-related claim back to the event definition, clock and source, the process that produced the record, and the subsequent steps by which that claim was retained, verified or revised. It asks not just what time a record contains, but what that time means and what evidence supports it.

## Three different temporal dimensions

Temporal databases distinguish the time at which a fact is valid in the modeled reality from the time at which it is current in the database. A robot's unverified source assertion is not automatically a verified fact about that reality. Torp, Jensen and Snodgrass examine how transactions affect the assignment of these values ([P11](https://www.vldb.org/vldb_journal/index.php/component/article_manager/article/685); publisher abstract reviewed). In a robot, the distinction is especially important when data arrives late or is imported from a legacy system.

For an editorial example, separate these dimensions:

| Dimension | Question | Example |
|---|---|---|
| Source event or valid time | When does the source say the event occurred? | 10:00:00, reported by a legacy device |
| Import and committed availability | When was the evidence imported and when did a trusted writer make the record available? | import at 10:00:30, commit at 10:00:31 |
| Interpretation or knowledge time | When did the agent derive an assessment or revision, and when did it become available? | first assessment at 10:00:35, revision at 10:01:10 |

Import and commit may themselves be separate operations, and a claimed interpretation timestamp is not sufficient to establish historical availability. These are conceptual axes, not a new Chronograf wire schema. If their clocks cannot be related with appropriate evidence, the displayed timestamps cannot simply be subtracted.

## Provenance is more than a timestamp

The W3C PROV Data Model describes provenance through entities, activities, agents and relationships including derivation and revision ([P06](https://www.w3.org/TR/prov-dm/)). A robot's source observation can be treated as an entity, an import or analysis as an activity, and a software or human operator as an agent. A derived interpretation can reference the observation from which it was produced.

This is an explanatory mapping, not a claim that OpenRGD implements PROV-DM. A well-formed provenance graph can still contain incorrect assertions. It helps express relationships but does not by itself authenticate the parties, establish clock accuracy or prove that a sensor observed a particular physical event.

The exact bytes retained, their origin, the applicable configuration, the acquisition method, the clock domain, uncertainty and relevant verification results all contribute to the strength of the claim. A SHA-256 digest can bind a record to bytes if checked against a trusted commitment; a digest alone does not identify their author or establish when they were created.

## What trusted timestamping can prove

RFC 3161 defines a protocol in which a Time-Stamp Authority returns a signed token associated with a message imprint ([P07](https://www.rfc-editor.org/info/rfc3161/)). When the token, message imprint, policy, trust chain and relevant validation conditions are satisfied, it provides evidence that the committed data existed by the asserted time, subject to the applicable timing quality and cryptographic assumptions. The token creation time is not necessarily the event time encoded inside the data.

For example, obtaining a timestamp token today for a file claiming that a robot observed an obstacle yesterday does not establish that the obstacle was observed yesterday. The token addresses existence of the committed data, not truth of its embedded statement.

RFC 5816 updates RFC 3161 to permit ESSCertIDv2 when identifying the signer's certificate using a hash other than SHA-1 ([P26](https://datatracker.ietf.org/doc/html/rfc5816)). Any production implementation must assess current algorithms, policies, certificate validity and relevant updates; this article does not implement a timestamp authority or propose a cryptographic profile.

## A synthetic historical query

Suppose a legacy record says that a sensor saw a marker at second 0. Its source-clock quality is unknown. The system imports the bytes at second 30 and, in this illustrative scenario, commits their reference at second 31. It then records two interpretations of the same subject.

| Record | Source event (s) | Claimed interpretation (s) | Committed availability (s) | Assessment |
|---|---:|---:|---:|---|
| annotation-v1 | 0 | 35 | 36 | marker candidate |
| annotation-v2 | 0 | 70 | 72 | insufficient evidence |

Use a simplified same-clock fixture and a cutoff representing verified commit availability. At cutoff 60, the first assessment is visible. At cutoff 80, the second is visible and supersedes the first. Even if the second assessment carried an earlier claimed knowledge timestamp, it must not appear in a historical view before its committed availability.

The editorial test checks this behavior with in-memory data. It does not model access control, distributed commit, legal retention, signatures or real bitemporal database semantics. The label of the original observation remains unchanged. The later assessment can change its interpretation without altering the source claim.

## The Chronograf and Core-D proposal

The historical Temporal/Chronon profile defines an opaque AnchorRef64 proposal that binds a namespace, a nonzero 64-bit handle and a digest of a full TimeAtom ([I09](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)). Handles are references, not timestamp encodings. Comparing handle numbers in different namespaces cannot establish global time order.

There is an important version boundary. Section 11 of the earlier candidate profile describes creating a TimeAtom during legacy migration from an old event timestamp. Core-D proposes correcting that ambiguity: preserve the original bytes and historical assertion, measure the actual import operation, and link its evidence without suggesting the old event was witnessed again ([I13](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/TEMPORAL_DELTA.md)). This is a proposed correction in an open candidate, not an accepted normative change.

In the proposed History contract, a separate authorized writer validates a commit request and returns an authenticated durable receipt. If acknowledgement is lost, the requester's result remains unconfirmed until the same idempotency key is resolved ([I14](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/COMMIT_AND_QUERY.md)). Generating a new key and assuming the first request failed could create an unintended duplicate.

The Chronon–Memory contract likewise treats memory as derived interpretation and keeps synthetic experiences distinct from physical events ([I10](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/03_CHRONON_MEMORY_CONTRACT.md)). A later correction or superseding annotation should preserve its relationship to the original evidence.

## When evidence is no longer available

Historical integrity does not require unlimited public retention. Personal or sensitive data may need restrictions, redaction or deletion according to applicable policy. Core-D defines availability reports but explicitly leaves legal erasure, retention, caches, backups and independent verification as unresolved governance work ([I19](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/PRIVACY_AND_THREATS.md)). A reported deletion state is not a deletion certificate. Nor is a hash necessarily free of privacy implications.

A historical query must respect current access and evidence-availability policies. The synthetic example above assumes unrestricted fixture access; a real service must not expose restricted content simply because it existed at an earlier time.

## Research question and publication boundary

The research opportunity is to test whether independently recorded time evidence, durable receipts and revision-linked interpretations can support auditable queries after import, delayed verification and recovery. A controlled study could inject stale assertions, lost acknowledgements and delayed reinterpretation, then check whether the original commitments and the available-at-cutoff view remain consistent.

Core-D is explicitly candidate, unaccepted and not runtime implemented ([I12](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/STATUS.json)). No operational Chronograf authority, live History writer, signed receipt, enrolled Life or proven erasure workflow is established by this article. The experimental question must remain open until the owner contracts and real implementations are independently assessed.

## Primary sources and project references

- [P06 — W3C PROV-DM, 30 April 2013, especially §§2.1 and 5.2](https://www.w3.org/TR/prov-dm/)
- [P07 — RFC 3161 Time-Stamp Protocol](https://www.rfc-editor.org/info/rfc3161/)
- [P26 — RFC 5816, ESSCertIDv2 update](https://datatracker.ietf.org/doc/html/rfc5816)
- [P11 — Torp, Jensen & Snodgrass, Effective Timestamping in Databases, publisher abstract](https://www.vldb.org/vldb_journal/index.php/component/article_manager/article/685)
- [I09 — Temporal/Chronon profile, formalization candidate](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)
- [I10 — Chronon–Memory contract, candidate](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/03_CHRONON_MEMORY_CONTRACT.md)
- [I12 — Core-D status](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/STATUS.json)
- [I13 — Core-D temporal delta, proposed legacy-import correction](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/TEMPORAL_DELTA.md)
- [I14 — History commit and query, candidate](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/COMMIT_AND_QUERY.md)
- [I19 — Core-D privacy and threats, open governance](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/PRIVACY_AND_THREATS.md)
