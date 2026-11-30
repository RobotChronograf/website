# Robot Event Logging and Replay: Evidence, Time and Reproducibility

> EDITORIAL DRAFT — not approved or published.

> Research status: Source-backed engineering guide. The worked examples are synthetic; project evidence is identified with its actual scope.

When a robot makes an unexpected movement, a log may tell us which commands were published and which observations arrived. It may not tell us when a sensor acquired those observations, what the robot physically did, or why a controller accepted a particular command. These distinctions determine what an engineer can reproduce from a recording.

Robot event logging captures selected observations, messages, decisions and system transitions. Replay uses a recording to reproduce a chosen stream or to re-execute part of a computation. Neither operation automatically reconstructs the original physical situation.

## Decide what the recording must establish

A log intended for debugging may contain little more than message sequences and error counters. A reproducibility study requires more context: software and configuration revisions, calibration, the initial state, timestamp domains, message schemas, delivery conditions, and the particular result being compared.

For each event, distinguish the source acquisition or observation, the publication of a message, the reception or storage of that message, and the later replay of its data. A controller request and its actual execution are separate events. The absence of an execution record is not proof that the action occurred or that it did not occur.

Three useful classes of recording are:

| Class | Purpose | Important limitation |
|---|---|---|
| Diagnostic trace | Investigate service health, errors and resource usage | Often sampled, aggregated or deliberately redacted |
| Message recording | Preserve selected inputs and outputs for replay | Does not necessarily contain the physical event time or all dependencies |
| Historical evidence | Retain identifiable observations, their context and verification status | Requires explicit provenance, authority, retention and integrity controls |

A diagnostic trace may become an input to a historical record. It does not become an authenticated history simply because it has a timestamp.

## ROS 2 rosbag2: what a bag preserves

The ROS 2 rosbag2 project records and replays communications ([P05](https://github.com/ros2/rosbag2)). In the reviewed Jazzy source revision, the README describes playback of multiple bags using recording reception timestamps, and a recording option that uses the latest received simulation clock value ([P24](https://github.com/ros2/rosbag2/blob/12b5e8ba4eb5665501a16f0d9e050552a1149f56/README.md)). The storage message structure distinguishes a reception timestamp from an initial publication timestamp; when the latter is unavailable it can fall back to the former ([P25](https://github.com/ros2/rosbag2/blob/12b5e8ba4eb5665501a16f0d9e050552a1149f56/rosbag2_storage/include/rosbag2_storage/serialized_bag_message.hpp)). A message's own acquisition timestamp, if present, is still a separate field with application-defined meaning.

This matters even when all values are expressed in nanoseconds. A bag may faithfully preserve a received message while its source time remains unknown. Transport behavior, QoS, recording configuration, storage plugins and software version can affect what is captured and how it is subsequently presented. Inspect the selected release and configuration rather than generalizing the behavior of one branch to all ROS 2 distributions.

ROS time can also be paused or moved during a simulation or replay ([P01](https://design.ros2.org/articles/clock_and_time.html)). A recording timeline should not silently replace a physical device's monotonic watchdog clock. In an offline analysis, replay into isolated consumers or a simulator. Do not feed archived commands into a live actuator interface; physical execution requires a separate validated procedure and authorization.

## A synthetic example: the order changed in transit

Consider two observation messages from different sensors. Assume that the listed acquisition and reception coordinates have already been mapped to the same illustrative clock scale.

| Message | Acquisition (ms) | Reception (ms) | Transport and processing elapsed (ms) |
|---|---:|---:|---:|
| camera-1 | 100 | 130 | 30 |
| imu-1 | 110 | 115 | 5 |

The camera observation was acquired first in this example. The IMU message arrived first. In this synthetic example, sorting the messages for replay by reception time yields imu-1 then camera-1; sorting by acquisition time yields the opposite sequence. Neither sequence should be labeled as a complete causal history.

If acquisition time is unavailable, the acquisition ordering cannot be inferred merely by sorting reception times. If the observations are on different unaligned clocks, subtracting them is not justified. A recorder should preserve missing or uncertain fields rather than synthesizing an apparently precise value.

The arithmetic and both orderings are checked using a synthetic fixture in this editorial repository. No rosbag2 instance or device was used to generate those values.

## Reproducibility requires more than replay

Before a study, define the outcome that will be compared: a state transition, a trajectory error, a perception result or the timing distribution of an operation. Retain the selected input stream and identify the exact executable, configuration, model, calibration, dependencies and output comparison method. Record gaps, sampling policy, dropped messages, resets and clock changes. If data has been transformed, identify the transformation and preserve a verifiable reference to the source.

A deterministic computation may produce repeatable results under controlled inputs and execution conditions. Replaying a physical experiment does not guarantee that the environment, contact forces, hardware response or unrecorded conditions are identical. Treat these as separate experimental questions.

## Evidence from the OpenRGD laboratories

The published SO-101 laboratory evidence registry reports a local smoke recording of one non-video episode, 448 samples over a reported 15-second window, followed by an operator-confirmed replay ([I20](https://github.com/OpenRGD/openrgd.org/blob/bcfafbe83ce8be27aadc3ed7a90fd1f7ea87f664/data/research/so101/evidence.json)). No raw dataset, independently reconstructed sampling timeline or quantitative trajectory error is published in that registry. This is a useful commissioning observation, not a validated replay benchmark.

In a different scope, the COG-RUNTIME-01C service candidate deliberately stores bounded diagnostic snapshots and excludes sample payloads, private reasoning and canonical history ([I16](https://github.com/OpenRGD/rgd-cognition/blob/2612703c7a13efc474dab376c9fa689662183c25/docs/COG-RUNTIME-01C.md)). The later eight-hour N150 public report documents an operator-run synthetic session ([E05](https://github.com/OpenRGD/rgd-cognition/pull/16#issuecomment-7259517099)). It does not demonstrate a durable Chronon ledger, sensor alignment or sustained model inference. A diagnostic health snapshot is not independent proof of the underlying physical state.

These two projects illustrate why the recording's evidence class should travel with the data.

## Where Chronon and History fit

The OpenRGD Temporal/Chronon profile proposes Temporal Barcode as an event-time envelope and Chronon as an immutable historical object with links to time, payload commitments and dependencies ([I09](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)). The related memory contract separates historical evidence from revisable cognitive projections ([I10](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/03_CHRONON_MEMORY_CONTRACT.md)).

Core-D subsequently proposes a distinction between an imported event's declared historical time and an actual measurement of the import operation ([I13](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/TEMPORAL_DELTA.md)). Its History boundary requires a separately authorized writer and a durable authenticated receipt ([I14](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/COMMIT_AND_QUERY.md)). A replay or a successful cognitive task does not grant History authority. These are candidate contracts, not an operational ledger implementation.

For a future experiment, we would preserve the original authorized capture, document clock-domain mapping and sample loss, perform isolated replay, and compare a predefined result against an independently retained measurement. The History integration would be assessed separately, including receipt verification and recovery from ambiguous commit outcomes.

## Primary sources and project references

- [P01 — ROS 2 Clock and Time](https://design.ros2.org/articles/clock_and_time.html)
- [P05 — ROS 2 rosbag2 project](https://github.com/ros2/rosbag2)
- [P24 — rosbag2 Jazzy README, exact reviewed revision](https://github.com/ros2/rosbag2/blob/12b5e8ba4eb5665501a16f0d9e050552a1149f56/README.md)
- [P25 — SerializedBagMessage, exact reviewed revision](https://github.com/ros2/rosbag2/blob/12b5e8ba4eb5665501a16f0d9e050552a1149f56/rosbag2_storage/include/rosbag2_storage/serialized_bag_message.hpp)
- [I09 — Temporal/Chronon interoperability profile, candidate](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)
- [I10 — Chronon–Memory contract, candidate](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/03_CHRONON_MEMORY_CONTRACT.md)
- [I13 — Core-D temporal delta, proposal](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/TEMPORAL_DELTA.md)
- [I14 — Core-D History commit and query, candidate](https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/COMMIT_AND_QUERY.md)
- [I16 — COG-RUNTIME-01C, synthetic service design](https://github.com/OpenRGD/rgd-cognition/blob/2612703c7a13efc474dab376c9fa689662183c25/docs/COG-RUNTIME-01C.md)
- [I20 — SO-101 laboratory evidence registry, operator-reported baseline](https://github.com/OpenRGD/openrgd.org/blob/bcfafbe83ce8be27aadc3ed7a90fd1f7ea87f664/data/research/so101/evidence.json)
- [E05 — N150 eight-hour public report, operator evidence](https://github.com/OpenRGD/rgd-cognition/pull/16#issuecomment-7259517099)
