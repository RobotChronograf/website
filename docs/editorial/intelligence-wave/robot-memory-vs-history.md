# Robot Memory vs History: Evidence and Revisable Interpretation

> EDITORIAL DRAFT — not approved or published.

> Research status: Architectural research guide; the example records are synthetic and do not represent real observations, actual History receipts or a deployed memory store.

A robot may retain an image and a sensor reading, then derive an interpretation of what they mean. Later it may receive new evidence that changes that interpretation. If its memory is simply one mutable record, a revised belief can overwrite the information needed to explain what the system previously knew or why it acted.

Robot memory and robot history solve related but distinct problems. Memory provides useful context, knowledge and skills for current reasoning. History preserves the provenance of events and assessments under the relevant evidence and retention policies. The first is concerned with what the agent can recall and use; the second with the basis on which a claim about its past can be investigated.

## Memory is an active component of cognitive architecture

The ArmarX research by Peller-Konrad and colleagues describes a memory system that mediates between symbolic and sensorimotor processing. It organizes information across distributed memory servers with episodic structures, including time-indexed entity snapshots, working storage and longer-term storage. The authors discuss access, abstraction and data management in the context of their humanoid robotics architecture ([P10](https://publikationen.bibliothek.kit.edu/en/1000157974), [P29](https://h2t.iar.kit.edu/pdf/Peller2023.pdf), §§2, 4.1–4.2).

This is a valuable example of robot memory as an architectural service, rather than a transcript appended to a language model. It does not establish that the specific OpenRGD separation of historical authority and derived projections has been validated. Different cognitive architectures may choose different storage and reasoning models.

In engineering terms, working memory can provide immediate task context, episodic memory can organize selected experiences, semantic memory can represent more general knowledge, and procedural memory can represent reusable skills. These functional categories do not require a claim that a robot has human consciousness or human autobiographical experience.

## The proposed distinction in OpenRGD

The candidate Temporal/Chronon profile and Chronon–Memory contract propose preserving canonical historical evidence separately from its derived cognitive representations ([I09](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md), [I10](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/03_CHRONON_MEMORY_CONTRACT.md)). The distinction is logical; it does not prescribe that every layer must have its own database.

The research work on ML-001, summarized in the Evolution D.3 reconciliation ([I23](https://github.com/OpenRGD/openrgd/blob/ad58afe7019ecfb02bc0a4dfd37b79805ad689a4/contracts/evolution/v0.2.0/MUTATION_HISTORY.md)), describes a layered direction:

| Proposed layer | Responsibility |
|---|---|
| L0 — Volatile | Short-lived working state and intermediate computations |
| L1 — Evidence | Protected source observations and referenced artifacts |
| L2 — History | One canonical Chronon history, subject to authorized commit and evidence policy |
| L3/L4 — Memory | Derived cognitive representations, including autobiographical projections and retrieval indexes |

The exact lifecycle and governance of these layers remain under review. In this direction, an embedding, summary or belief is not a replacement for the source evidence. Conversely, an event record can preserve a claim that is subsequently refuted. Historical integrity does not require the claim to remain accepted forever.

There is also a distinction between an observation, a prediction and an intention. A predicted event must not be stored or presented as a verified observation merely because it was later useful in planning.

## A synthetic example: an unchanged event, a revised belief

Suppose an illustrative input fixture contains a report that a visual classifier produced the label marker. Its original content is kept as a literal source string:

    fixture: camera classification label=marker; physical status=unverified

A first assessment treats the classification as a candidate. A later offline review determines that the fixture contains too little evidence to establish that a physical marker was present.

| Record | Reference | Interpretation | Status |
|---|---|---|---|
| source-e1 | original fixture bytes | classifier reported marker | SYNTHETIC_UNVERIFIED |
| assessment-v1 | source-e1 | marker candidate | PROVISIONAL |
| assessment-v2 | source-e1; supersedes assessment-v1 | insufficient evidence | UNRESOLVED |

The current projection now selects assessment-v2. The original source string and its content commitment have not changed. The previous assessment is retained as a versioned interpretation, rather than rewritten to match the latest result.

This is a fixture-level illustration of revision lineage, not a Chronon schema. The accompanying tests compute a SHA-256 digest of the exact source bytes, validate that both annotations refer to that commitment and the same subject, reject invalid supersession, and check that unavailable evidence is not returned as readable. The digest is not a signature, a physical attestation or proof of a historical commit.

The distinction also connects to W3C PROV: derivation and revision can be expressed as relationships between identifiable entities ([P06](https://www.w3.org/TR/prov-dm/)). That reference provides a provenance vocabulary, not an implementation of our memory authority or an authentication mechanism.

## Why Oneiric does not mean a fabricated history

The OpenRGD Oneiric research direction studies the possibility of reconsidering experiences and hypotheses in bounded offline computation. Synthetic replay, hypothetical scenarios and counterfactual reasoning could help generate lessons or candidate skills. They must be identified as synthetic, not confused with observations of the physical world.

The COG–Core-D candidate exercises genuine local Work and review outputs, projecting ephemeral records such as SalienceHint, MemoryAnnotation, OneiricReview and CognitiveCommitment under the pinned draft schema ([I15](https://github.com/OpenRGD/rgd-cognition/blob/3b78e835ca963ea80ee20885d3552e5f200c2b99/docs/COG-CORE-D.md)). It deliberately maps a fixture-plausible step to UNRESOLVED rather than declaring it physically verified. A completed computation is not the same as a supported hypothesis.

Its knowledge timestamp refers to assembly of a local projection, not a qualified historical time or a reconstructed timestamp for each original interpretation. The history preview stays BLOCKED_NOT_CONNECTED, with the actual HistoryCommitRequest, receipt, Life and Chronon fields absent. This is a tested non-authoritative projection boundary; it is not a deployed autobiographical memory system.

## Rebuilding memory without inventing evidence

A retrieval system may change its summarizer, embedding model or indexing strategy. A principled rebuilding experiment would start from authorized source evidence and the applicable revision records, then compare the rebuilt projection with the previous one. It should report missing evidence and version changes. Rebuilding an index cannot reproduce raw information that has been erased or was never captured.

Separate the historical cutoff question from the current assessment. Temporal database research distinguishes valid-time and transaction-time concerns ([P11](https://www.vldb.org/vldb_journal/index.php/component/article_manager/article/685), publisher abstract reviewed). The earlier History article develops a simplified example of interpretations becoming available at different commit times. Core-D proposes queries distinguished by historical availability and current assessment ([I14](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/COMMIT_AND_QUERY.md)). It requires actual committed chronology, not backdated assertions. A mutable knowledge view can be convenient without granting permission to alter an authoritative history.

## Forgetting, retention and privacy

No robot memory architecture should imply unlimited retention of sensitive data. Removing an item from a search index does not establish that its raw content, replicas, backups or other derived representations have been deleted. A hash can also remain a sensitive correlator.

Core-D explicitly leaves retention, erasure, authorization and independent verification as governance work ([I19](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/PRIVACY_AND_THREATS.md)). EvidenceAvailability describes reported availability, not attested deletion. A consumer must not interpret a missing reference as fabricated evidence or bypass current access constraints to reconstruct a historical answer. The illustrative test withholds source and derived content when the fixture marks evidence unavailable. This conservative fixture behavior is not a universal rule for all summaries or historical metadata; real disclosure depends on the applicable access and retention policy. The test does not implement legal erasure or real authorization.

## What remains a scientific question

The OpenRGD thesis register states hypotheses T06, T08 and T09 concerning history versus memory, reinterpretation and temporal evidence ([I17](https://github.com/OpenRGD/openrgd.org/blob/bcfafbe83ce8be27aadc3ed7a90fd1f7ea87f664/data/research/theses/registry.v1.json)). A useful experiment would preserve original event commitments, generate competing interpretations, simulate missing evidence and reindexing, and test that later revisions cannot overwrite the original record or appear at an earlier historical cutoff. Include an explicit counter-hypothesis: a unified store with suitable versioning and access control might satisfy the same requirements.

The candidate Core-D and COG conformance runs support narrow record-shape and synthetic projection properties. They do not establish persistent memory recovery, real authenticated History receipts, privacy compliance or learning from lived physical experience. The architecture must earn those claims through independent implementation and testing.

## Primary sources and project references

- [P10 — Peller-Konrad et al., A memory system of a robot cognitive architecture and its implementation in ArmarX, Robotics and Autonomous Systems 164, 104415, 2023](https://www.sciencedirect.com/science/article/pii/S0921889023000544) [Accessible reference: KIT publication record (DOI 10.1016/j.robot.2023.104415)](https://publikationen.bibliothek.kit.edu/en/1000157974).
- [P29 — ArmarX author manuscript, KIT, 31 March 2023, §§2 and 4.1–4.2](https://h2t.iar.kit.edu/pdf/Peller2023.pdf)
- [P06 — W3C PROV Data Model](https://www.w3.org/TR/prov-dm/)
- [P11 — Torp, Jensen & Snodgrass, Effective Timestamping in Databases, publisher abstract](https://www.vldb.org/vldb_journal/index.php/component/article_manager/article/685)
- [I09 — Temporal/Chronon profile, candidate](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)
- [I10 — Chronon–Memory contract, candidate](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/03_CHRONON_MEMORY_CONTRACT.md)
- [I14 — Core-D History commit and query, candidate](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/COMMIT_AND_QUERY.md)
- [I15 — COG–Core-D projection, candidate](https://github.com/OpenRGD/rgd-cognition/blob/3b78e835ca963ea80ee20885d3552e5f200c2b99/docs/COG-CORE-D.md)
- [I17 — OpenRGD research thesis registry, hypotheses T06/T08/T09](https://github.com/OpenRGD/openrgd.org/blob/bcfafbe83ce8be27aadc3ed7a90fd1f7ea87f664/data/research/theses/registry.v1.json)
- [I19 — Core-D privacy and threats, open governance](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/PRIVACY_AND_THREATS.md)
- [I23 — EVOL D.3 mutation history reconciliation, including ML-001 layer summary](https://github.com/OpenRGD/openrgd/blob/ad58afe7019ecfb02bc0a4dfd37b79805ad689a4/contracts/evolution/v0.2.0/MUTATION_HISTORY.md)
