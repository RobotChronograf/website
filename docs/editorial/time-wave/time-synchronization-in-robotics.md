# Time Synchronization in Robotics: Clock Domains, Offset and Uncertainty

> EDITORIAL DRAFT — not approved or published.

> Research status: Source-backed engineering guide; all numerical examples are synthetic.

A camera captures an image, an IMU measures angular velocity, and a controller records a joint position. To reconstruct the robot's state at a given moment, the three measurements must refer to comparable times. The difficulty is that each device may use a different clock, timestamp a different stage of the acquisition path, and deliver its data at a different speed.

Time synchronization in robotics is the process of establishing and maintaining a relationship between clocks so that measurements can be compared within a known uncertainty. It is not simply setting every device to display the same date.

## Why synchronization is a measurement problem

Imagine a camera and a joint encoder on a moving arm. A mismatch between their effective measurement times can associate a frame with the wrong joint configuration. A fusion algorithm may then interpret a timing error as a spatial calibration error. A robot can also receive a valid observation too late to use it for the intended decision.

For each sensor, distinguish at least three stages: the physical acquisition, the timestamping point, and the arrival at the application. Camera exposure, sensor processing, transport and buffering may place them at different instants. Synchronizing the receiving computers cannot retrospectively recover an acquisition time that was never measured.

ROS 2's time design is useful context: it separates real-time progression from deterministic computing deadlines and supports a time abstraction for simulation and playback ([P01](https://design.ros2.org/articles/clock_and_time.html)). Clock agreement is necessary for many distributed comparisons, but it does not guarantee a predictable control-loop execution time.

## Clock domains, offset and frequency error

A clock domain identifies the context in which a reading is meaningful: its source, reference or epoch, scale and continuity. Two clocks displaying nanoseconds are not necessarily in the same domain. In a simplified local model, the reading of clock B can be represented as a scaled and shifted reading of clock A. The shift is the offset; a difference in the rate of advance produces a changing offset.

A frequency error of 20 parts per million (ppm) would accumulate 1.2 milliseconds in 60 seconds if left uncompensated and constant. This is a hypothetical calculation, not a measured characteristic of a particular robot. Delay variation and oscillator behavior may make a real mapping time dependent.

Jitter is a context-dependent description of variability, such as variation in packet delay or control-loop periods. State which quantity is varying, rather than reporting one undifferentiated jitter number.

## A four-timestamp example

The conventional NTP exchange illustrates why network timing cannot establish an exact offset from a single round trip ([P02](https://datatracker.ietf.org/doc/html/rfc5905), RFC 5905 §8). Let A be the requesting clock and B the responding clock:

| Timestamp | Meaning | Illustrative value (ms) |
|---|---|---:|
| t1 | A sends request | 1000 |
| t2 | B receives request | 1008 |
| t3 | B sends reply | 1010 |
| t4 | A receives reply | 1010 |

For a short exchange with negligible relative rate error, the conventional estimator below uses the sign convention B minus A. It estimates offset rather than proving the true offset:

    offset(B relative to A) = ((t2 - t1) + (t3 - t4)) / 2
    round-trip network delay = (t4 - t1) - (t3 - t2)

Here the estimates are +4 ms and 8 ms, respectively. If the forward and reverse delays are both 4 ms, the true offset in this model is +4 ms. But exactly the same timestamp readings also arise with a +2 ms true offset, a 6 ms forward delay and a 2 ms reverse delay. The offset estimate is then biased by +2 ms.

These two synthetic scenarios are deliberately indistinguishable from their four readings alone. Repeated sampling, appropriate filtering, calibration of timestamp paths and additional timing evidence matter. The example is not an NTP client implementation; consult the RFC and its current updates for the complete protocol.

## NTP, PTP and sensor-level synchronization

NTP is a general-purpose network clock synchronization protocol. IEEE 1588-2019 defines the Precision Time Protocol (PTP) for networked measurement and control, including profiles for different environments ([P14](https://standards.ieee.org/ieee/1588/6825/)). Selecting a protocol depends on the network, available clock hardware, required timing relationship, maintenance and failure behavior.

Hardware timestamping can move a measurement closer to the packet's actual passage through a network adapter. Linux documents the distinction between adapter and software-generated timestamps ([P15](https://docs.kernel.org/networking/timestamping.html)). This may reduce particular sources of delay variability, but it does not automatically synchronize a camera's exposure clock, remove path asymmetry, or validate the system's accuracy.

A dedicated physical trigger or a shared acquisition clock is another option when sensors support it. Validate the trigger path and device latency rather than assuming that a shared trigger makes every measurement simultaneous. Network clock synchronization and acquisition synchronization are complementary engineering problems.

## How to qualify a robot's timing

Start with the maximum timing mismatch the application can tolerate and derive a testable requirement. Record the source and domain of each timestamp; distinguish acquisition from receipt. Compare against an appropriate independent reference or controlled common event. Measure under representative CPU/network loads, after startup, during loss of the reference and during recovery. Report the duration, sample count, offset distribution, uncertainty and unavailable observations. Include the method and assumptions, not only a headline statistic.

If comparable timing cannot be established, the consuming algorithm should declare that limitation and avoid treating the observations as simultaneous. The correct response depends on the application and its validated safety policy.

## Where Robot Chronograf fits

The historical Chronograf v0.2.0 draft introduces TimeAtom, temporal channels and a parametric uncertainty representation ([I01](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_kernel.rcg)). The OpenRGD Temporal/Chronon interoperability profile proposes ClockDomainRef, an explicit association between time and its domain, and references to temporal evidence ([I09](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)). Together they address how timing information can be represented and carried between components.

This is a candidate representation, not a replacement for NTP or PTP. No calibrated timing performance, functioning production anchor service, or verified synchronization between Paky-01 sensors is established by these documents. A future experiment would need a real time source, a documented acquisition path, a reference measurement and an uncertainty budget.

## Primary sources and project references

- [P01 — ROS 2 design: Clock and Time](https://design.ros2.org/articles/clock_and_time.html)
- [P02 — RFC 5905, especially §8; consult listed updates and errata](https://datatracker.ietf.org/doc/html/rfc5905)
- [P14 — IEEE 1588-2019, official scope and amendment listing](https://standards.ieee.org/ieee/1588/6825/) (public summary reviewed, not complete normative text).
- [P15 — Linux kernel: Timestamping, §§1.3.1 and 2.1](https://docs.kernel.org/networking/timestamping.html)
- [I01 — Chronograf time kernel, historical draft](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_kernel.rcg)
- [I09 — OpenRGD Temporal/Chronon profile, formalization candidate](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)
