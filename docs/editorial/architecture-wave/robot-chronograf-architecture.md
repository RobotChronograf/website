# Robot Chronograf Architecture: From TimeAtom to Chronon

> EDITORIAL DRAFT — not approved or published.

> Research status: Historical and technical synthesis of the Robot Chronograf and OpenRGD research programme. The 2025 documents are historical proposals and the 2026 contracts are candidates. Examples are synthetic. No production timing authority, certified clock, History writer, enrolled Life or physical safety certification is claimed.

A robot's motor controller follows a local deadline, a camera observes the world at a particular instant, an inference engine produces an answer later, and a recording system may retain an interpretation for months. A timestamp alone cannot tell an engineer which of these events it describes, whether two clocks are comparable or whether a record is trustworthy.

Robot Chronograf is a research project investigating temporal infrastructure for embodied artificial agents. Its central idea is to make the meaning, source, uncertainty and provenance of time explicit. Within the proposed OpenRGD architecture it addresses time representation and anchoring; physical state, durable history, identity and cognitive interpretation have separate responsibilities. This is a technical orientation guide, not a release manual.

## The historical formulation

The 2025 draft white paper, A Unified Temporal Architecture for Embodied Artificial Agents, and the Italian and English technical manuals propose a Temporal Operating System (TOS) addressing the temporal fragmentation of control, cognition, distributed interaction and prediction ([I25](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Chronograf%20white-paper.pdf), [I26](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Manuale%20tecnico%20Chronograf.pdf), [I27](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Technical%20Manual.pdf)). They introduce a compact channel word, a Temporal Topology Graph (TTG) and a Temporal Integrity Manifest (TIM).

| Historical term | Engineering interpretation |
|---|---|
| Chronos | Physical clocks, acquisition, device loops and deadlines |
| Kairos | Computational scheduling, attention, inference and retrospective or predictive work |
| Aion | Relationships, communication and distributed ordering |
| Metachronos | Historical exploratory simulation vocabulary; in v0.2 also meta-temporal policies and anomaly control |
| Eschaton | Exceptional lifecycle and shutdown concerns |

The four-layer framing appears in the white paper; the manuals separately describe Eschaton, and the later channel map includes it. Subjective time dilation is a historical design metaphor: an implementation may change scheduling or simulation progression relative to a physical clock, but cannot create extra physical time or guarantee deeper reasoning within a deadline. Neither the terminology nor a simulation establishes subjective experience, quantum cognition or altered physical reality.

Historical claims of priority, patent status and strong safety guarantees are not independently established by those documents. They are not adopted here as current claims. The engineering question is narrower: can heterogeneous timing constraints, measurements and evidence be represented consistently?

## From narrative to a machine-readable profile

The reviewed chronograf-spec snapshot identifies a v0.2.0 draft ([I01](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_kernel.rcg), [I02](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_channels.rcg), [I03](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_topology.rcg), [I04](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/tools/validate_chronograf.py), [I28](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/manifest/chronograf_manifest.rcg), [I33](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/tools/build_chronograf.py)). The historical engine repository retains a distinct v0.1 profile ([I29](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/spec/chronograf/manifest/chronograf_manifest.rcg), [I34](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/spec/chronograf/layers/time_channels.rcg)).

| Artifact | Draft role |
|---|---|
| time_kernel.rcg | TimeAtom, uncertainty and Temporal Barcode |
| time_channels.rcg | Layer identities and event/channel identifiers |
| time_topology.rcg | Loop frequency targets, dependencies and modes |
| chronograf_manifest.rcg | Derived configuration and source commitments |
| Builder and validator | Source intended to generate and check manifest consistency |

The v0.2 channel array contains 23 entries; its four loops declare target rates of 1000, 10, 2 and 1 Hz for physical core, cognition, social coordination and oneiric work respectively. The physical core feeds cognition and oneiric work; cognition feeds social coordination. These are configuration targets and declared dependencies, not measured execution rates or control guarantees.

The historical TTG proposes temporal dependency and expiry checks. A graph can express a stale-input policy, but its existence cannot establish a certified safety halt. The later manifest design proposes precomputing configuration rather than recomputing graph traversal on every tick.

### RGC-16 is not one interchangeable representation

The historical documents describe a 16-bit channel word divided into layer, function and low-byte channel information. The white paper's explanatory numbering and its example differ, and the manuals list example ranges 0x1xxx, 0x3xxx, 0x5xxx and 0x9xxx, with Eschaton 0xFB00 ([I25](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Chronograf%20white-paper.pdf), [I26](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Manuale%20tecnico%20Chronograf.pdf), [I27](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Technical%20Manual.pdf)).

The actual v0.2 draft map instead uses nibbles 1, 2, 3, 4 and F for Chronos, Kairos, Aion, Metachronos and Eschaton. CHR_CORE is 0x1101, KAI_BASE is 0x2101, AIO_INTERACTION is 0x3101 and MCH_ALETHEIA is 0x4201. Its Eschaton entries are 0xF000 and 0xF101–0xF103 ([I02](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_channels.rcg)). The older v0.1 map contains 21 entries ([I34](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/spec/chronograf/layers/time_channels.rcg)). These are observed values at identified revisions, not a newly adopted universal encoding.

The website also uses the label RGC-16 for an XOR-derived illustrative timeword rather than a channel identifier ([I18](https://github.com/RobotChronograf/website/blob/c0bacb27d76e033c86c38b6c1eade829d0d417ea/lib/temporal/demo.mjs)). The .rcg extension denotes temporal profile documents. These representations must not be conflated. Owner-reviewed versioned compatibility is necessary before interpreting historical records with newer mappings.

## ClockDomainRef, TimeAtom and Temporal Barcode

The v0.2 draft describes TimeAtom as a structured time coordinate. The candidate OpenRGD Temporal/Chronon profile adds explicit clock-domain context ([I01](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_kernel.rcg), [I09](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)).

ClockDomainRef identifies the clock instance, kind, origin or epoch, timescale and, where needed, boot context or parent domain references. A local monotonic coordinate may be suitable for scheduling without being comparable with UTC or a different machine's monotonic clock. Simulation and logical clocks have different meanings. The ROS 2 time design independently illustrates why this distinction matters ([P01](https://design.ros2.org/articles/clock_and_time.html)).

The TimeAtom candidate carries epoch seconds, fractional ticks, a decimal resolution exponent, timescale, uncertainty, synchronization class and reference chain. The reference chain is not a substitute for an unambiguous clock-domain identity.

The historical draft permits representable tick granularity down to 10^-18 seconds, recommends 10^-9 seconds for runtime representation and declares a default uncertainty exponent of -6. None establishes actual measurement accuracy or a calibrated uncertainty. A justified uncertainty estimate must follow the measurement method and clock reference; unknown quality must remain explicit.

Temporal Barcode adds event context. Its five required fields in the reviewed draft are time_atom_obj, channel_code_str, loop_id_str, primary_domain_enum_str and event_kind_enum_str. Recommended fields include uncertainty and source, target, context and payload references or descriptors. The envelope represents an event; it does not authenticate the producer or commit the event to History.

The historical website inspection omits the original subtick and returns an unsigned UNVERIFIED snapshot. It is not a cryptographic certificate or a network synchronization method ([I18](https://github.com/RobotChronograf/website/blob/c0bacb27d76e033c86c38b6c1eade829d0d417ea/lib/temporal/demo.mjs)).

## AnchorRef64 and the Chronon

A full TimeAtom contains more information than the 64-bit anchor field in historical Physics layouts. The 2026 interoperability profile proposes an opaque ChronografAnchorRef64: a namespace, a nonzero uint64 handle and a SHA-256 commitment to the complete TimeAtom ([I09](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)).

A handle identifies a record within its allocation namespace, not a timestamp. The proposed AnchorRecord binds the richer temporal measurement, clock-domain reference, previous-anchor and causal-parent references, and integrity commitments. External attestations need their own verification.

Consider a synthetic lookup:

| Namespace | Handle | Committed coordinate |
|---|---:|---|
| boot-A | 1 | local time claim A |
| boot-B | 1 | local time claim B |

The repeated integer is not a collision across distinct namespaces. It establishes neither simultaneity nor physical order. The editorial fixture hashes exact UTF-8 strings standing in for TimeAtom bytes, resolves matching namespace/handle/digest combinations, rejects invalid handles or altered commitments and refuses to infer cross-domain ordering. It uses no canonical TimeAtom serialization, actual issuer, signature or persistence.

The historical RGD-Physics interface describes an anchor as carrying time and entity information; Aion128 extracts a 32-bit timestamp portion of its header ([I06](https://github.com/RGD-Physics/kernel/blob/265d79839fc3f86b4290f65597be38d40e86d97d/src/rgd_physics/chronon/interfaces.py), [I07](https://github.com/RGD-Physics/kernel/blob/265d79839fc3f86b4290f65597be38d40e86d97d/src/rgd_physics/chronon/aions/v128.py)). The opaque-handle proposal must not be assumed wire-compatible with these layouts.

Chronon is the proposed historical envelope associated with an anchor: identity references, state/metric and law information, Aion payloads, typed facets, a predecessor and causal-parent references. Aion as the Physics payload/isotope is distinct from the temporal layer Aion. HyperAion is a historical vector container prototype, not proof of a functioning semantic encoder ([I08](https://github.com/RGD-Physics/hyperkernel/blob/8a6d6dbf0f533e2ed2cd1eb966e680920d999703/src/rgd_hyper/aions/vector.py)).

The predecessor of a historical record describes a local append sequence; a causal-parent link describes a separately claimed dependency. Lamport's work illustrates why a total order selected for presentation does not establish a dependency between every pair of events ([P08](https://lamport.org/pubs/time-clocks.pdf)).

## From a temporal measurement to authorized history

A measurement, a state envelope and a historical append are distinct operations.

| Responsibility | Proposed owner |
|---|---|
| Time measurement, clock domains, uncertainty, anchors | Chronograf |
| Chronon and Aion semantics, metric/law representation | RGD-Physics |
| Canonical historical append, durable authenticated receipt, watermark | History |
| Identity issuance, custody, binding and current role | External Identity/Life authority; Core defines contracts |
| Proposals, finite work, derived projections and recall | Cognition and Memory |
| Physical/configuration change declarations | Evolution, with separate evidence and calibration owners |

This conceptual ownership map is not a connected deployment. A source hash, a valid schema and an authenticated grant have different meanings. A valid measurement does not authorize a history append or physical action.

Section 11 of the earlier profile risks confusing a legacy source timestamp with a newly witnessed measurement. Core-D proposes preserving the original bytes and historical assertion, measuring the actual import operation, and linking them without backdating the measurement ([I12](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/STATUS.json), [I13](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/TEMPORAL_DELTA.md)).

For example, consider an event reported at t=10, imported at t=30, committed at t=32 and interpreted at t=40 on an illustrative common timeline. A later interpretation at t=90 can supersede an earlier assessment without changing the source assertion. In a real system these coordinates may belong to different domains. They must not be subtracted without a qualified mapping.

Core-D also proposes a separate HistoryCommitRequest and an authenticated durable receipt. If acknowledgement is lost, the requester remains unconfirmed until the same idempotency key is resolved ([I14](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/COMMIT_AND_QUERY.md)). A second arbitrary key must not be generated because the acknowledgement did not arrive. There is no live History authority in the reviewed candidate.

## Memory, Cognition, Life and Evolution

The proposed Chronon–Memory boundary distinguishes canonical history from revisable cognitive projections ([I10](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/03_CHRONON_MEMORY_CONTRACT.md)). A belief, episode index or skill candidate can change without rewriting its source evidence. W3C PROV provides vocabulary for derivation and revisions; it does not establish truth or authority ([P06](https://www.w3.org/TR/prov-dm/)).

COG–Core-D projects synthetic, session-scoped Oneiric and Memory records and leaves History blocked ([I15](https://github.com/OpenRGD/rgd-cognition/blob/3b78e835ca963ea80ee20885d3552e5f200c2b99/docs/COG-CORE-D.md)). COG-M2.1B.3A tests original observation lifetime, pre/post-operation checks and session fencing with a synthetic authority fixture ([I21](https://github.com/OpenRGD/rgd-cognition/blob/3e745b3c66698d55f0de0914ad6dfe314e90e4b3/docs/COG-M2-1B3A-SESSION-FENCING.md), [E07](https://github.com/OpenRGD/rgd-cognition/actions/runs/46292987919)). The original evidence is not refreshed merely because computation finishes. This local conformance is not a live-data service or an externally linearizable revocation guarantee.

Core-C distinguishes Life, Agent, physical enrollment/binding and Runtime. A reboot or model change does not itself verify continuity or create a new Life. The embodiment-association proposal binds exact source, binding and as-built references without minting another identity ([I11](https://github.com/OpenRGD/openrgd/blob/fa5e8ff713a28b69b7d39b2c18e8c9e0f6c72ee0/contracts/identity/v0.1.0/README.md), [I22](https://github.com/OpenRGD/openrgd/blob/4286f632120d94d8f042737fcf5ce92e55adaeb4/contracts/identity/embodiment-association/v0.1.0/README.md)).

Evolution D.3/D.4 extends declared mutations, inventory corrections and evidence links. An identical source root need not describe identical installed hardware; an observation or calibration update is not by itself a physical mutation. The proposed EVOLUTION_DECLARATION payload is not accepted by the existing v0.1 HistoryCommitRequest, and the real writer remains blocked ([I23](https://github.com/OpenRGD/openrgd/blob/ad58afe7019ecfb02bc0a4dfd37b79805ad689a4/contracts/evolution/v0.2.0/MUTATION_HISTORY.md), [I24](https://github.com/OpenRGD/openrgd/blob/e1b2440d18f0d177df407b3f7198cf0d839ca5f9/contracts/evolution/v0.2.0/EVIDENCE_PROVENANCE.md), [E08](https://github.com/OpenRGD/openrgd/actions/runs/46297285140)). These responsibilities preserve changing interpretations and embodiments without inventing time, identity or authority.

Retention, access and erasure remain governance concerns. The proposal does not imply indefinite retention; an EvidenceAvailability report is not deletion certification, and a historical view must obey current access policy ([I19](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/PRIVACY_AND_THREATS.md)).

## What exists at the reviewed revisions?

The historical white paper and manuals describe a signed TIM. The inspected v0.2 manifest is a narrower configuration template: its three source hash entries and generated timestamp are placeholders. Builder and validator sources describe integrity and consistency checks but were not executed here ([I28](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/manifest/chronograf_manifest.rcg), [I33](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/tools/build_chronograf.py), [I04](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/tools/validate_chronograf.py)). A matching hash against a trusted expected value is a content-integrity property, not publisher authentication or a signed timestamp.

The historical engine README describes runtime APIs ([I32](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/README.md)), but the inspected source is much smaller. Its sync.py updates manifest information, not a network or physical clock; the reviewed v0.1 manifest has nested source entries and lacks the maintenance_group expected by sync.py ([I05](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/src/robotchronograf/sync.py), [I29](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/spec/chronograf/manifest/chronograf_manifest.rcg)). This is a source-level compatibility issue requiring owner testing. The wheel target declared in metadata differs from the observed package directory ([I30](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/pyproject.toml)). No build or API execution is claimed. Runtime and server repository metadata report zero size ([I37](https://github.com/RobotChronograf/chronograf-runtime), [I38](https://github.com/RobotChronograf/chronograf-server)).

The actual COG Ubuntu isolation CI and operator-reported N150 eight-hour session provide evidence about bounded synthetic runtime behavior ([I16](https://github.com/OpenRGD/rgd-cognition/blob/2612703c7a13efc474dab376c9fa689662183c25/docs/COG-RUNTIME-01C.md), [E04](https://github.com/OpenRGD/rgd-cognition/actions/runs/45992038098), [E05](https://github.com/OpenRGD/rgd-cognition/pull/16#issuecomment-7259517099)), not Chronograf synchronization or history persistence. Verified COG and EVOL candidate CI ([E07](https://github.com/OpenRGD/rgd-cognition/actions/runs/46292987919), [E08](https://github.com/OpenRGD/openrgd/actions/runs/46297285140)) is limited to exercised conformance paths. The original host log was not retrieved in this editorial increment.

The historical sources contain differing rights declarations and incomplete license-file evidence ([I01](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_kernel.rcg), [I25](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Chronograf%20white-paper.pdf), [I30](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/pyproject.toml), [I31](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/README.md), [I32](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/README.md), [I36](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/LICENSE)). Licensing and any patent-related status require explicit owner review. This article does not make a current legal, redistribution or patent claim.

## A research programme, not a finished claim

The OpenRGD thesis registry ([I17](https://github.com/OpenRGD/openrgd.org/blob/bcfafbe83ce8be27aadc3ed7a90fd1f7ea87f664/data/research/theses/registry.v1.json)) gives the architectural questions testable boundaries. Before claiming that this architecture works end to end, independent experiments should qualify actual clocks and uncertainty, verify temporal anchor issuance and resolution, resolve legacy codec incompatibilities, exercise authenticated historical commit and ambiguous-ack recovery, test memory revision and evidence availability, and assess identity recovery and embodiment change under real external authority. Physical performance and safety require their own measured evidence.

The purpose of this site is to explain those problems, proposed representations and evidence without merging them into one unsupported claim. For the shorter ecosystem research overview see [Robot Chronograf on OpenRGD](https://openrgd.org/research/robot-chronograf) ([I35](https://github.com/OpenRGD/openrgd.org/blob/bcfafbe83ce8be27aadc3ed7a90fd1f7ea87f664/app/research/robot-chronograf/page.tsx)).

## Primary sources and project references

- [I25 — Chronograf white-paper.pdf](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Chronograf%20white-paper.pdf) — 3 pages; 2025 v1.0 draft. Text extracted from pinned PDF bytes; no rendered page review. Historical priority/patent claims not verified.
- [I26 — Manuale tecnico Chronograf.pdf](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Manuale%20tecnico%20Chronograf.pdf) — 4 pages; Italian technical manual Vol. 1. Text recovered, copyright footer partially garbled; no rendered page review.
- [I27 — Technical Manual.pdf](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Technical%20Manual.pdf) — 3 pages; English manual. Readable prose with unmapped glyphs/control artifacts, crosschecked against Italian version; no rendered review.
- [I01 — spec/chronograf/layers/time_kernel.rcg](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_kernel.rcg) — v0.2.0 TimeAtom, uncertainty, barcode; declared precision and defaults are not metrology.
- [I02 — spec/chronograf/layers/time_channels.rcg](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_channels.rcg) — Chronos/Kairos/Aion/Metachronos/Eschaton channel taxonomy; not measured scheduling.
- [I03 — spec/chronograf/layers/time_topology.rcg](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_topology.rcg) — Proposed loop topology; no runtime timing guarantee.
- [I28 — spec/chronograf/manifest/chronograf_manifest.rcg](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/manifest/chronograf_manifest.rcg) — v0.2 draft template; 3 placeholder source hashes and placeholder generation time.
- [I33 — spec/chronograf/tools/build_chronograf.py](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/tools/build_chronograf.py) — Manifest generation source, not executed in editorial audit.
- [I04 — spec/chronograf/tools/validate_chronograf.py](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/tools/validate_chronograf.py) — Manifest integrity, bounds and consistency checks; not executed here or a clock calibration.
- [I05 — src/robotchronograf/sync.py](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/src/robotchronograf/sync.py) — Manifest hash update script, not network clock discipline.
- [I29 — spec/chronograf/manifest/chronograf_manifest.rcg](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/spec/chronograf/manifest/chronograf_manifest.rcg) — v0.1 template with nested source entries, no maintenance_group.
- [I30 — pyproject.toml](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/pyproject.toml) — Alpha 0.1.0; declared Polyform Noncommercial; wheel target differs from observed source directory.
- [I31 — README.md](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/README.md) — References LICENSE_SPEC, absent at inspected tree; claims of stable normative specification do not override draft status.
- [I32 — README.md](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/README.md) — Historical conceptual runtime API examples and license wording, not execution evidence.
- [I34 — spec/chronograf/layers/time_channels.rcg](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/spec/chronograf/layers/time_channels.rcg) — Historical v0.1 array of 21 channels, distinct from v0.2 map.
- [I36 — LICENSE](https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/LICENSE) — Zero-byte LICENSE at this pin; no legal or redistribution conclusion.
- [I37 — RobotChronograf/chronograf-runtime](https://github.com/RobotChronograf/chronograf-runtime) — Reported size 0, no main revision in earlier lookup; no source or operational runtime claimed.
- [I38 — RobotChronograf/chronograf-server](https://github.com/RobotChronograf/chronograf-server) — Reported size 0, no main revision in earlier lookup; no source or operational server claimed.
- [I06 — src/rgd_physics/chronon/interfaces.py](https://github.com/RGD-Physics/kernel/blob/265d79839fc3f86b4290f65597be38d40e86d97d/src/rgd_physics/chronon/interfaces.py) — 64-bit anchor described as timestamp/entity combination; conflicts with candidate opaque anchor semantics.
- [I07 — src/rgd_physics/chronon/aions/v128.py](https://github.com/RGD-Physics/kernel/blob/265d79839fc3f86b4290f65597be38d40e86d97d/src/rgd_physics/chronon/aions/v128.py) — Aion128 extracts upper 32 bits of header; do not claim every legacy isotope supports AnchorRef64.
- [I08 — src/rgd_hyper/aions/vector.py](https://github.com/RGD-Physics/hyperkernel/blob/8a6d6dbf0f533e2ed2cd1eb966e680920d999703/src/rgd_hyper/aions/vector.py) — Vector container docstring describes 512 dimensions; inspected class converts input array, does not enforce full semantic-vector conformance.
- [I09 — contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md) — Formalization Candidate; ownership, TimeAtom/ClockDomainRef, opaque AnchorRef64, Chronon, Aion and memory; section 11 subject to proposed correction.
- [I10 — contracts/agent/v0.1.0/contracts/03_CHRONON_MEMORY_CONTRACT.md](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/03_CHRONON_MEMORY_CONTRACT.md) — Canonical history versus derived memory, synthetic provenance, unresolved legal erasure.
- [I11 — contracts/identity/v0.1.0/README.md](https://github.com/OpenRGD/openrgd/blob/fa5e8ff713a28b69b7d39b2c18e8c9e0f6c72ee0/contracts/identity/v0.1.0/README.md) — Core-C PR #13, seven record types, identity and lifecycle claims separate from trusted issuance.
- [I12 — contracts/temporal-memory/v0.1.0/STATUS.json](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/STATUS.json) — Core-D PR #14 not normative, accepted or runtime implemented; authority not provided.
- [I13 — contracts/temporal-memory/v0.1.0/TEMPORAL_DELTA.md](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/TEMPORAL_DELTA.md) — Legacy event assertion distinct from measured import anchor and later knowledge time.
- [I14 — contracts/temporal-memory/v0.1.0/COMMIT_AND_QUERY.md](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/COMMIT_AND_QUERY.md) — Separate History authority, idempotency, ambiguous ACK and bitemporal projections.
- [I15 — docs/COG-CORE-D.md](https://github.com/OpenRGD/rgd-cognition/blob/3b78e835ca963ea80ee20885d3552e5f200c2b99/docs/COG-CORE-D.md) — COG PR #7 synthetic read-only projection; History boundary remains disconnected (PR evidence reviewed).
- [I16 — docs/COG-RUNTIME-01C.md](https://github.com/OpenRGD/rgd-cognition/blob/2612703c7a13efc474dab376c9fa689662183c25/docs/COG-RUNTIME-01C.md) — Finite non-actuating service; real monotonic scheduling, synthetic source timestamps, local diagnostics not history.
- [I17 — data/research/theses/registry.v1.json](https://github.com/OpenRGD/openrgd.org/blob/bcfafbe83ce8be27aadc3ed7a90fd1f7ea87f664/data/research/theses/registry.v1.json) — T06/T07/T08/T09: distinct history/memory, life continuity, reinterpretation and bitemporal evidence; hypotheses, not findings.
- [I18 — lib/temporal/demo.mjs](https://github.com/RobotChronograf/website/blob/c0bacb27d76e033c86c38b6c1eade829d0d417ea/lib/temporal/demo.mjs) — Browser epoch/XOR/8-byte illustrative snapshot; no signature, no certified clock; legacy inspection omits subtick.
- [I19 — Core-D privacy and threats](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/PRIVACY_AND_THREATS.md) — Open governance; availability reported, not attested erasure.
- [I21 — COG-M2.1B.3A session fencing candidate](https://github.com/OpenRGD/rgd-cognition/blob/3e745b3c66698d55f0de0914ad6dfe314e90e4b3/docs/COG-M2-1B3A-SESSION-FENCING.md) — Fixture only; current pre/post checks, no restamping, terminal session closure; no actual authority, live transport or distributed linearizability.
- [I22 — Core-C embodiment association candidate](https://github.com/OpenRGD/openrgd/blob/4286f632120d94d8f042737fcf5ce92e55adaeb4/contracts/identity/embodiment-association/v0.1.0/README.md) — Exact source/binding/as-built reference-only sidecar; no issuer or positive identity.
- [I23 — EVOL D.3 mutation history](https://github.com/OpenRGD/openrgd/blob/ad58afe7019ecfb02bc0a4dfd37b79805ad689a4/contracts/evolution/v0.2.0/MUTATION_HISTORY.md) — ML-001 layers, declared mutation/correction, owner payload-only candidate; History blocked.
- [I24 — EVOL D.4 evidence and provenance](https://github.com/OpenRGD/openrgd/blob/e1b2440d18f0d177df407b3f7198cf0d839ca5f9/contracts/evolution/v0.2.0/EVIDENCE_PROVENANCE.md) — Supplied exact bytes and selected metadata/owner validations; no physical applicability, accepted identity, time or writer authority.
- [I35 — app/research/robot-chronograf/page.tsx](https://github.com/OpenRGD/openrgd.org/blob/bcfafbe83ce8be27aadc3ed7a90fd1f7ea87f664/app/research/robot-chronograf/page.tsx) — Existing concise OpenRGD overview; A10 is complementary architectural synthesis.
- [E04 — OpenRGD/rgd-cognition](https://github.com/OpenRGD/rgd-cognition/actions/runs/45992038098) — Ubuntu 22.04 actual systemd CI, synthetic service and fixed scope. PR reports 15 OS probe checks.
- [E05 — OpenRGD/rgd-cognition](https://github.com/OpenRGD/rgd-cognition/pull/16#issuecomment-7259517099) — Eight-hour N150 operator-supplied logs; public report reviewed, not independently attested; full raw log not published.
- [E07 — COG M2.1B.3A fixture session fencing CI](https://github.com/OpenRGD/rgd-cognition/actions/runs/46292987919) — Workflow success read back; synthetic consumer lab only.
- [E08 — EVOL D.4 conformance CI](https://github.com/OpenRGD/openrgd/actions/runs/46297285140) — Workflow success read back; no accepted provenance, physical mutation or History writer.
- [P01 — ROS 2 design — Clock and Time](https://design.ros2.org/articles/clock_and_time.html) — System/steady/ROS time; jumps and simulated time. Check target ROS version before implementation advice.
- [P06 — W3C PROV-DM](https://www.w3.org/TR/prov-dm/) — Entities, activities, agents and provenance; representation does not authenticate source.
- [P08 — Lamport (1978) — Time, Clocks, and the Ordering of Events in a Distributed System](https://lamport.org/pubs/time-clocks.pdf) — Original paper, DOI 10.1145/359545.359563; bibliographic record/abstract reviewed; full-text review required before detailed claims.
