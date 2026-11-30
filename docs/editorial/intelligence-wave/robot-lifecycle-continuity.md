# Robot Lifecycle Continuity: Life, Agent, Robot and Runtime Identity

> EDITORIAL DRAFT — not approved or published.

> Research status: Source-backed architecture guide. All identity records and lifecycle scenarios below are synthetic. No enrollment, authority, verified Life continuity or physical mutation is asserted.

When a robot restarts, its running process changes. When a new model is installed, its capabilities or behavior may change. When an actuator is replaced, its physical configuration may change. These changes do not necessarily answer the same question about identity.

Robot lifecycle continuity concerns the evidence and governance needed to relate an agent's history and authorized embodiment across runtime restarts, updates, recovery, migration and physical changes. It is not a single device serial number, an application session ID or a claim that a machine has human-like personal identity.

## Separate what persists from what changes

A robot software stack contains identifiers that refer to different things. Reusing the same string for all of them may be convenient, but it does not make the underlying relationships true.

Core-C proposes seven distinct record types ([I11](https://github.com/OpenRGD/openrgd/blob/fa5e8ff713a28b69b7d39b2c18e8c9e0f6c72ee0/contracts/identity/v0.1.0/README.md)). The following is an editorial explanation of their responsibilities, not a replacement schema:

| Candidate record | What it describes |
|---|---|
| LifeIdentity | Claimed durable identity of a particular experiential lineage |
| AgentDescriptor | Software agent and its declared role |
| RobotLifeBinding | Association of Life, physical enrollment and exact RGD source context |
| LifeActivation | Activation epoch of the binding |
| RuntimeInstance | Particular execution instance, boot and session |
| RoleLease | Claimed scoped role ownership with validity and fencing generation |
| ContinuityStatus | State of continuity assessment, including uncertainty or conflict |

The record shapes carry references to proof and issuer, but a shape-valid record does not verify its own truth. Source integrity, issuer authenticity, physical enrollment, Life binding and current ownership are separate verification questions. Core-C specifies that a separate authority and receiver-side checks are needed. A valid role reference is not an authorization to write history or cause physical effects.

For example, the same software agent may run on different physical robots. One hardware instance may execute different runtime sessions. A source tree may describe the intended model without establishing the actual installed body. Those distinctions need their own evidence.

## Reboot, restore, migration and fork

A reboot creates a new runtime or boot context. Under the candidate architecture it may preserve the Life and activation epoch if the external authority verifies continuity, while invalidating stale role ownership. It does not automatically enroll a new Life.

Restore is different. Loading a checkpoint must not reinstate expired privileges or roll back the authoritative history. The receiver would need to reconcile the checkpoint with the current history watermark, policy and current identity/role status. Migration requires its own approved transfer of custody. A fork needs distinct lineage rather than two processes independently claiming the same active identity ([I11](https://github.com/OpenRGD/openrgd/blob/fa5e8ff713a28b69b7d39b2c18e8c9e0f6c72ee0/contracts/identity/v0.1.0/README.md), [I14](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/COMMIT_AND_QUERY.md)).

A model change or calibration update is also not automatically a new Life or physical revision. Changes must be assessed according to the particular object and authority they affect.

## A synthetic example: identity strings are not evidence

Assume an illustrative authority-view fixture declares life-demo, robot-demo, binding-v2, activation 2, runtime-new, boot-new, fence generation 7 and history watermark 42. A candidate request also names those fields.

| Scenario | Review disposition in this example |
|---|---|
| Reboot with all exact current references and fresh external verification assumptions | Eligible for further review, not granted authority |
| Same Life string copied into runtime-clone, without authenticated session evidence | Hold |
| Old runtime presenting fence generation 6 | Hold |
| Restore of checkpoint watermark 37 when current watermark is 42 | Hold |
| Same source root but a new as-built revision not yet associated | Hold |
| Fork claiming the same Life as its parent | Hold; distinct lineage review required |
| Current authority unavailable | Hold |

The fixture test verifies these comparisons in memory. Positive flags in the test stand for assumptions supplied by the test harness, not a way to verify real authority. Even the matching case returns only a review disposition; effect authorization is false for every scenario. The exercise is not a distributed lease service, signature validator or credential protocol.

A fencing generation is useful only when the receiving service consults the real current ownership state. A process cannot declare itself authoritative by incrementing a number. The same applies to a claimed history watermark. A restored local database or copied credential must not automatically revive a previously valid grant.

## A changing robot body and its historical identity

The Evolution project introduces a second question: what if the embodiment changes while the intended robot model or Life remains the same?

The Core-C embodiment-association proposal considers an explicit sidecar linking an exact binding revision and an as-built reference ([I22](https://github.com/OpenRGD/openrgd/blob/4286f632120d94d8f042737fcf5ce92e55adaeb4/contracts/identity/embodiment-association/v0.1.0/README.md)). This is a reference-only candidate; it neither creates a second identity registry nor verifies physical enrollment. A source root can stay unchanged while physical hardware differs. Conversely, a model update alone does not establish a hardware intervention.

Evolution D.3 proposes a declaration of mutation history or inventory correction that preserves references to before/after revisions, reported outcomes and supplied time evidence ([I23](https://github.com/OpenRGD/openrgd/blob/ad58afe7019ecfb02bc0a4dfd37b79805ad689a4/contracts/evolution/v0.2.0/MUTATION_HISTORY.md)). Its local output is blocked from canonical history until the owners agree on a request profile and a real authority. The existing Core-D v0.1 request does not accept the new payload kind. D.4 extends the evidence/provenance review while separating a declared reference, supplied bytes, temporal labels, calibration and authorization ([I24](https://github.com/OpenRGD/openrgd/blob/e1b2440d18f0d177df407b3f7198cf0d839ca5f9/contracts/evolution/v0.2.0/EVIDENCE_PROVENANCE.md)). A matching digest does not certify physical applicability or that an intervention took place. An observation or calibration-only change is not by itself a physical mutation.

These are independently pinned candidates, not a new Chronograf identity authority or an automatic history-writing pipeline. Their exact-head conformance results do not prove an authorized Life binding or a verified robot's physical history.

## Temporal provenance and continuity

A historical account of a body change should preserve when the source reports the change, when evidence was acquired or imported, when the authorized writer committed it, and when its interpretation was updated. The Temporal/Chronon profile supplies the candidate idea of clock-domain-qualified anchors and Chronon predecessor/causal relationships ([I09](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)). Core-D proposes separating an old source-time claim from an actual import-time measurement ([I13](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/TEMPORAL_DELTA.md)).

This makes it possible to represent an uncertain maintenance claim without pretending it was directly witnessed. Rebinding the current embodiment must not rewrite earlier associations. The proposed History writer must verify a separate commit authorization and return an authenticated receipt ([I14](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/COMMIT_AND_QUERY.md)).

W3C PROV-O provides vocabulary for entities, activities, agents and derived or revised entities ([P12](https://www.w3.org/TR/prov-o/)). It is useful for describing lifecycle relationships but does not authenticate a robot, assign Life or verify custody. Provenance representation and identity authority remain separate responsibilities.

## What the laboratory evidence does and does not establish

The Core-C candidate CI ([E01](https://github.com/OpenRGD/openrgd/actions/runs/41288494993)) reports successful schema and cross-record conformance, including synthetic identity scenarios. That result does not verify a real enrollment or solve clone attacks, partition recovery or credential revocation.

The final operator-reported N150 acceptance includes same-artifact A→B→A rollback of the isolated synthetic cognitive service ([E06](https://github.com/OpenRGD/rgd-cognition/pull/16#issuecomment-7259794370)). This demonstrates a bounded operational recovery rehearsal in the reported conditions, not continuity of an enrolled Life. It is not a cross-version migration and does not authorize restoring prior History ownership. Similarly, the Evolution D.4 CI result ([E08](https://github.com/OpenRGD/openrgd/actions/runs/46297285140)) establishes scoped conformance checks, not a live evidence or History service.

The OpenRGD thesis T07 asks whether separately verified Life, Agent, Robot and Runtime relationships improve continuity without inventing identity ([I17](https://github.com/OpenRGD/openrgd.org/blob/bcfafbe83ce8be27aadc3ed7a90fd1f7ea87f664/data/research/theses/registry.v1.json)). A future study should attempt normal reboot, restore, conflicting binding, cloned runtime, physical modification, fork, revocation and loss of authority. It should check both valid recovery and refusal of ambiguous requests using real independent verification, before claiming operational continuity.

The contribution of this architecture is a testable distinction between identity, embodiment, history, execution and authority. Whether the distinction yields a robust operational system remains open.

## Primary sources and project references

- [P12 — W3C PROV-O, W3C Recommendation](https://www.w3.org/TR/prov-o/)
- [I09 — Temporal/Chronon interoperability profile, candidate](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)
- [I11 — Core-C identity and continuity ABI, candidate](https://github.com/OpenRGD/openrgd/blob/fa5e8ff713a28b69b7d39b2c18e8c9e0f6c72ee0/contracts/identity/v0.1.0/README.md)
- [I13 — Core-D temporal delta, proposed correction](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/TEMPORAL_DELTA.md)
- [I14 — Core-D commit and query, candidate](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/COMMIT_AND_QUERY.md)
- [I17 — OpenRGD thesis registry, T07](https://github.com/OpenRGD/openrgd.org/blob/bcfafbe83ce8be27aadc3ed7a90fd1f7ea87f664/data/research/theses/registry.v1.json)
- [I22 — Core-C exact embodiment association, reference-only candidate](https://github.com/OpenRGD/openrgd/blob/4286f632120d94d8f042737fcf5ce92e55adaeb4/contracts/identity/embodiment-association/v0.1.0/README.md)
- [I23 — EVOL D.3 mutation history, offline candidate](https://github.com/OpenRGD/openrgd/blob/ad58afe7019ecfb02bc0a4dfd37b79805ad689a4/contracts/evolution/v0.2.0/MUTATION_HISTORY.md)
- [I24 — EVOL D.4 evidence and provenance, offline candidate](https://github.com/OpenRGD/openrgd/blob/e1b2440d18f0d177df407b3f7198cf0d839ca5f9/contracts/evolution/v0.2.0/EVIDENCE_PROVENANCE.md)
- [E01 — Core-C exact-head CI](https://github.com/OpenRGD/openrgd/actions/runs/41288494993)
- [E06 — N150 scoped final acceptance, operator-reported](https://github.com/OpenRGD/rgd-cognition/pull/16#issuecomment-7259794370)
- [E08 — Evolution D.4 exact-head CI](https://github.com/OpenRGD/openrgd/actions/runs/46297285140)
