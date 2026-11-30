# Causal Ordering in Multi-Robot Systems

> EDITORIAL DRAFT — not approved or published.

> Research status: Source-backed distributed-systems introduction. The two-agent graph is synthetic; it is not a test of robot coordination or swarm control.

Two robots can report different local clock readings for events that are linked by a message. They can also perform unrelated operations whose timestamps appear to impose an order. To debug a distributed system, an engineer needs to know which order is supported by evidence and which is merely a convention for presenting records.

Causal ordering in distributed systems describes dependencies between events. It differs from chronological ordering by measured physical time, and from the sequence in which a storage service commits records.

## Partial order and the happened-before relation

In his 1978 paper, Leslie Lamport describes an ordering based on local process sequence and message communication ([P08](https://lamport.org/pubs/time-clocks.pdf), sections The Partial Ordering and Logical Clocks). In an abstract model, earlier events in one process precede later events, sending a message precedes receipt of that same message, and the relationship is transitive. Two distinct events are concurrent when neither is reachable from the other through these relations.

Concurrency in this model does not mean simultaneous in physical time. It means the modeled dependencies do not establish an order. A robot also interacts with its physical surroundings, so a software communication model alone is not a complete account of possible physical dependencies.

## A worked two-robot example

Let two abstract robot processes A and B have counters initialized to zero. A observes a marker, then publishes a report. B independently samples its own state, receives the report, and evaluates it. These are illustrative logical events, not actual robot commands.

| Event | Process | Meaning | Lamport counter |
|---|---|---|---:|
| a1 | A | local observation | 1 |
| a2 | A | send report m1 | 2 |
| b1 | B | independent local sample | 1 |
| b2 | B | receive report m1 | 3 |
| b3 | B | evaluate received report | 4 |

The recorded dependency edges are a1 to a2, b1 to b2, b2 to b3, and a2 to b2. Therefore a1 precedes b3 through a chain of local and message edges. But a2 and b1 are concurrent in this graph: neither is reachable from the other.

A common integer implementation of Lamport clocks increments the local counter for local or send events. On a receive event it takes the greater of the local counter and the transmitted counter, then increments. Applying that rule to b2 gives max(1, 2) + 1 = 3.

For a graph whose counters satisfy the Lamport condition, a dependency from event x to event y implies L(x) is less than L(y). The converse does not hold. In the example L(b1) = 1 and L(a2) = 2, yet there is no dependency path from b1 to a2.

One deterministic total order sorts events by counter, with process identifier breaking ties. With A before B on ties, it yields a1, b1, a2, b2, b3. Another valid topological ordering is a1, a2, b1, b2, b3. Both respect the recorded dependencies. Choosing either does not add a new causal edge or measure physical time.

The accompanying test constructs the graph, checks dependency reachability and counter constraints, accepts both topological orders, and rejects an order that places receipt before send. It also checks malformed graph cases. This is a test of the editorial example only.

## Physical time and distributed ordering

Network synchronization helps relate physical-time readings across hosts. A protocol such as NTP ([P02](https://datatracker.ietf.org/doc/html/rfc5905)) does not eliminate every uncertainty, and equal timestamps cannot establish the transfer of information between two processes. Clock-domain mappings and documented uncertainty are needed before comparing physical event times.

Conversely, a verified correlation between a send and its corresponding receive event may support an ordering even when the hosts' physical clocks cannot be compared. Neither a logical clock nor a message correlation identifier measures network latency. A causal dependency in the communication model is also not a scientific demonstration of physical causation.

In real logs, a gap in the captured sequence, a repeated message identifier or missing sender information may make the graph incomplete. The absence of a path in that incomplete graph is not proof of real-world independence. Report concurrency relative to the modeled, available graph and mark unknown or unresolved links explicitly.

## Three orders to preserve in a robot history

A distributed robotics evidence system can benefit from recording three separate relationships:

| Order | What it expresses |
|---|---|
| Physical chronology | Event time and the evidence supporting a cross-clock comparison |
| Local commit or append sequence | How a particular recorder or authorized writer ordered its own records |
| Dependency graph | Recorded local or communication links, and separately justified semantic or physical causal claims |

A central recorder can choose a deterministic total order to simplify queries. That order should not be confused with the event dependencies. If the recorder receives a report from A after receiving a message from B, it must not conclude that B's physical observation caused A's.

Missing dependencies, cycles, duplicate identifiers and references that cannot be resolved should be visible to the consumer rather than converted into a plausible-looking timeline. A cycle in a graph intended to describe strict precedence is a reason to reject the graph or investigate its construction, not evidence that time ran backwards.

## How Chronograf and Chronon approach the problem

The historical Chronograf specification includes the Aion temporal layer and channels for distributed coordination and social interaction ([I02](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_channels.rcg)). These are proposals for representation; they do not prove working swarm synchronization.

The OpenRGD Temporal/Chronon profile separates a local Chronon predecessor from causal-parent links and proposes anchor references for cross-system temporal relationships ([I09](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)). An opaque anchor reference contains a namespace, handle and TimeAtom commitment. Its handle is not a globally comparable logical clock or timestamp.

A historical code example in RGD-Physics, Aion128, still extracts a 32-bit timestamp portion of its header ([I07](https://github.com/RGD-Physics/kernel/blob/265d79839fc3f86b4290f65597be38d40e86d97d/src/rgd_physics/chronon/aions/v128.py)). The candidate anchor semantics therefore cannot be assumed to be compatible with every legacy codec. An explicit migration or versioned compatibility assessment is required.

Core-D proposes authenticated History commit and query semantics ([I14](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/COMMIT_AND_QUERY.md)). A valid graph or counter value is not authorization to create a Chronon. The relevant external writer, role and verification rules remain separate from this editorial example.

## What a future experiment should measure

A scoped distributed experiment could exchange identifiable synthetic messages between isolated processes, inject delivery reordering or missing references, and compare reconstructed dependency graphs with known fixture dependencies. Test that local sequence, duplicate detection, unresolved edges and topological presentation remain distinct. Evaluate clock alignment in a separate calibrated experiment, and evaluate physical causality only when a controlled physical hypothesis and corresponding measurements exist.

The value of the proposed architecture is a testable distinction between chronology, dependency and historical authority. No tested robot swarm, real cross-robot Chronon writer, global anchor allocator, or certified causal inference is claimed.

## Primary sources and project references

- [P08 — Leslie Lamport, Time, Clocks, and the Ordering of Events in a Distributed System, Communications of the ACM 21(7), 1978, DOI 10.1145/359545.359563](https://lamport.org/pubs/time-clocks.pdf) (relevant text sections reviewed; scan rendering unavailable in this audit).
- [P02 — RFC 5905, Network Time Protocol v4](https://datatracker.ietf.org/doc/html/rfc5905)
- [I02 — Chronograf time channels, historical draft](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_channels.rcg)
- [I07 — Legacy RGD-Physics Aion128 codec](https://github.com/RGD-Physics/kernel/blob/265d79839fc3f86b4290f65597be38d40e86d97d/src/rgd_physics/chronon/aions/v128.py)
- [I09 — Temporal/Chronon interoperability profile, candidate](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)
- [I14 — Core-D History commit and query, candidate](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/COMMIT_AND_QUERY.md)
