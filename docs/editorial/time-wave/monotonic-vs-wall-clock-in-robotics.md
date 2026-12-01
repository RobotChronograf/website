# Monotonic vs Wall Clock in Robotics

> EDITORIAL DRAFT — not approved or published.

> Research status: Source-backed engineering guide; the clock-step example is synthetic.

A robot needs to answer two different questions: when did an event occur, and how much time has elapsed? A wall clock is useful for associating an event with a date and time. A monotonic clock is useful for local durations and deadlines. Using a single timestamp for both can lead to incorrect timeout decisions when a system clock is corrected.

The distinction also matters when a robot restarts, replays a recorded experiment or operates in simulation.

## Which clock should a robot use?

| Requirement | Appropriate time basis | Important limitation |
|---|---|---|
| Human-readable event date | Wall-clock timestamp with declared scale and source | May be corrected; not proof of accurate UTC |
| Local timeout or elapsed processing time | Monotonic clock with defined continuity | Does not establish a date or cross-host order |
| Timeout that includes system suspend on Linux | A deliberately chosen suspend-aware clock | Confirm application and platform semantics |
| Simulation or recorded scenario progress | Simulation/ROS time | Can pause, change rate or jump |
| CPU resource accounting | CPU time | Does not measure end-to-end response latency |

The Linux clock API is an instructive example. CLOCK_REALTIME represents epoch-relative wall time and may jump. CLOCK_MONOTONIC is nondecreasing across reads, although consecutive values may be equal; it is affected by gradual frequency corrections and excludes suspended time. CLOCK_MONOTONIC_RAW is not subject to the same discipline adjustments, and CLOCK_BOOTTIME includes suspension ([P03](https://man7.org/linux/man-pages/man3/clock_gettime.3.html)). Do not assume that a monotonic reading is raw hardware time, that it is strictly increasing, or that its origin is a universally shared epoch.

In Python, time.monotonic_ns() is a convenient integer-valued duration clock and time.time_ns() gives an epoch-relative wall-clock reading. Python exposes clock properties through time.get_clock_info() ([P16](https://docs.python.org/3.10/library/time.html)). Integer nanoseconds are a representation, not a promise of nanosecond measurement accuracy. Verify actual platform behavior; the linked documentation covers Python 3.10, a historical version relevant to the OpenRGD laboratory, not a recommendation to deploy an unsupported interpreter.

## A clock-step example

Assume a software operation starts with a 100 ms timeout. During the operation, the system wall clock is corrected backwards by 5 seconds.

| Reading (ms) | Start | End |
|---|---:|---:|
| Wall clock | 10000 | 5100 |
| Monotonic clock | 5000 | 5100 |

The wall-clock difference is -4900 ms, while the monotonic difference is 100 ms. A timeout based on subtraction of wall-clock readings would not expire at the intended point in this simplified example. A monotonic deadline would expire.

The following pure JavaScript example accepts readings from a single declared local domain. It checks a deadline; it does not schedule an operation or control a robot.

```js
function expired(startMs, nowMs, budgetMs) {
  if (![startMs, nowMs, budgetMs].every(Number.isSafeInteger) ||
      startMs < 0 || nowMs < startMs || budgetMs < 0) {
    throw new RangeError('Invalid or regressed local clock reading');
  }
  return nowMs - startMs >= budgetMs;
}
```

With start 5000, end 5100 and budget 100, the function returns true. With end 5099 it returns false. Callers must also ensure the readings belong to the same continuous clock domain. A numeric range check cannot authenticate a domain, detect every reboot or ensure that a process gets scheduled before its deadline.

For a real implementation, obtain both monotonic readings from the selected platform clock. Store the deadline as a local value, and separately record the wall-clock observation and its timing quality when a record needs a date. Do not copy raw monotonic values to another host and compare them as though they shared an epoch.

## ROS time, simulation and replay

ROS 2 describes SystemTime, SteadyTime and ROSTime as distinct abstractions. A simulated or replayed clock can stop or jump, and code using it must handle these transitions. The design describes keeping hardware-facing timeout logic isolated from the ROS time used in external interfaces ([P01](https://design.ros2.org/articles/clock_and_time.html)). A ROS node that changes simulation time should not thereby change the physical device's validated watchdog behavior.

This article uses the ROS 2 design document, not a version-specific implementation tutorial. Confirm the selected ROS distribution and client library before integrating time-jump callbacks, /clock or use_sim_time in production.

## Time across a restart

A monotonic value is meaningful within the declared continuous clock domain that produced it. On Linux a monotonic clock can be shared by processes in the same relevant clock context; this does not establish a common origin across boots, hosts or different clock namespaces. A durable record should preserve the clock domain, origin or epoch, and a boot or session reference where appropriate. A local elapsed-time deadline cannot be recovered across an arbitrary reboot simply by saving its numerical value.

If an operation needs recovery, define a recovery policy that explicitly checks new identity and time context. A restart is not proof that the old session, work or authority remains valid.

## The OpenRGD perspective

The Temporal/Chronon profile proposes a ClockDomainRef that distinguishes wall, monotonic, simulation and other clock kinds ([I09](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)). The historical Chronograf TimeAtom captures a structured coordinate and quality information ([I01](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_kernel.rcg)).

A relevant implementation candidate already exists in COG-RUNTIME-01C: the finite synthetic service uses local monotonic time floored to a 1 ms contract for session arithmetic, while its service and worker deadlines use full available monotonic readings ([I16](https://github.com/OpenRGD/rgd-cognition/blob/2612703c7a13efc474dab376c9fa689662183c25/docs/COG-RUNTIME-01C.md)). Source timestamps in that rehearsal are synthetic. The associated systemd CI run succeeded ([E04](https://github.com/OpenRGD/rgd-cognition/actions/runs/45992038098)); it does not establish a qualified Chronograf time service, real sensor alignment or end-to-end inference latency.

The broader architectural principle is to give each time coordinate a clear role and context. This keeps local scheduling, simulation progress and historical event claims from being conflated.

## Primary sources and project references

- [P01 — ROS 2 design: Clock and Time, time abstractions and jump behavior](https://design.ros2.org/articles/clock_and_time.html)
- [P03 — Linux clock_gettime(3), supported clock identifiers](https://man7.org/linux/man-pages/man3/clock_gettime.3.html)
- [P16 — Python 3.10 time module, monotonic_ns, time_ns, get_clock_info](https://docs.python.org/3.10/library/time.html)
- [I01 — Chronograf time kernel, historical draft](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_kernel.rcg)
- [I09 — Temporal/Chronon interoperability profile, candidate](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)
- [I16 — COG-RUNTIME-01C, exact candidate design](https://github.com/OpenRGD/rgd-cognition/blob/2612703c7a13efc474dab376c9fa689662183c25/docs/COG-RUNTIME-01C.md)
- [E04 — COG isolated synthetic runtime CI](https://github.com/OpenRGD/rgd-cognition/actions/runs/45992038098)
