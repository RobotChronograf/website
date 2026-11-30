# Temporal Reasoning in Embodied AI: Delay, Attention and Context

> EDITORIAL DRAFT — not approved or published.

> Research status: Source-backed engineering guide. All worked timings and policy thresholds below are synthetic; they are not robot measurements or an approved control policy.

A robot can receive a useful image, spend time interpreting it, and obtain an answer that no longer describes the situation in front of it. The computation might be correct for its original input and still be unsuitable for the current context. An embodied agent must therefore reason about the age, applicability and provenance of its observations, not just their content.

Temporal reasoning in embodied AI includes relating observations, predictions, intentions and outcomes across time, checking their ordering and uncertainty, and deciding whether a result remains relevant when it becomes available. This article addresses the engineering problem of temporal validity. It does not claim that a machine experiences time subjectively or that reasoning alone confers permission to act.

## Latency is not the same as observation age

Consider a pipeline that acquires an observation, transports it, queues a model request, produces a result and eventually presents that result to a consumer. Several intervals are relevant:

| Quantity | Definition in an instrumented pipeline |
|---|---|
| Acquisition-to-receipt delay | From the defined acquisition event to receipt at the consumer |
| Queue delay | From receipt or admission to the beginning of the selected computation |
| Inference duration | Time spent between the explicitly defined inference start and finish |
| Observation age | Elapsed time since acquisition, evaluated at the particular decision or use point |
| Result age | Elapsed time since the result was produced; not the age of its input |
| Action age | Time since the relevant action proposal was generated, if defined that way; record its intended execution time separately |

These measurements require compatible clocks or a qualified mapping. A fast inference does not make an old observation fresh. Likewise, assigning a new receipt timestamp to an archived sample does not make it a new physical observation. The distinction between monotonic scheduling and wall-clock event labels is covered in the earlier Time wave.

## Why action chunking introduces temporal trade-offs

Vision-language-action (VLA) policies may predict a sequence of future commands in one inference call. Black, Galliker and Levine discuss the difference between the prediction horizon and the number of commands actually executed before replanning. Their Real-Time Chunking (RTC) method overlaps inference and execution, constraining the next sequence around the portion already committed to execute. The work focuses on flow- and diffusion-based policies and evaluates particular simulated and physical tasks ([P09](https://papers.nips.cc/paper_files/paper/2025/hash/300ccb2187dedd4edcc07f7e76d8e553-Abstract-Conference.html), [P27](https://arxiv.org/html/2506.07339v2), §§1–3). It is not a universal bound on end-to-end delay.

Wang and colleagues identify a related issue in REMAC: a newly computed chunk can be inconsistent with actions inherited from an earlier prediction because the observations and executed actions no longer align. They propose delay-conditioned learning and a sampling strategy to improve continuity ([P13](https://arxiv.org/abs/2601.20130), [P28](https://arxiv.org/html/2601.20130), §§3–4). Their limitations include the need to select a maximum covered inference delay and potential demand for fine-tuning data.

These papers address policy execution and provide evidence from their own experimental settings. They do not demonstrate the proposed Chronograf temporal representation or OpenRGD's cognitive runtime. Nor do they establish a transferable physical safety threshold. For the broader introduction to VLA architecture, see [OpenRGD's VLA reference](https://openrgd.org/vla).

## A synthetic freshness example

Assume one qualified clock mapping, integer milliseconds, and a hard interval for the original acquisition estimate of 1000 ± 5 ms. The earliest possible acquisition is 995 ms. Let a fictional application require an age strictly below 180 ms at use, with a separate Work deadline of 1210 ms. No physical use is involved.

| Event | Clock coordinate (ms) |
|---|---:|
| Acquisition estimate | 1000 |
| Receipt | 1030 |
| Inference start | 1040 |
| Result ready | 1120 |
| First consumer check | 1150 |
| Proposed later use | 1190 |

The inference duration is 80 ms. At the first check the conservative upper bound on observation age is 1150 − 995 = 155 ms. The result is only 30 ms old, but that is not its input's age.

The illustrative exclusive expiry is the earliest of 995 + 180 = 1175 ms and the Work deadline of 1210 ms. At 1150 ms the timing predicate is satisfied. At 1175 ms or later it is not. At 1190 ms the upper bound is 195 ms, even though the result is only 70 ms old. A timing predicate does not validate the observation, authenticate the context or authorize action.

```js
function withinTimeWindow(input) {
  const { earliestCaptureMs, nowMs, maxAgeMs, workDeadlineMs, comparable } = input;
  if (comparable !== true ||
      ![earliestCaptureMs, nowMs, maxAgeMs, workDeadlineMs].every(Number.isSafeInteger) ||
      earliestCaptureMs < 0 || nowMs < earliestCaptureMs ||
      maxAgeMs <= 0 || workDeadlineMs < 0 ||
      !Number.isSafeInteger(earliestCaptureMs + maxAgeMs)) return false;
  return nowMs < Math.min(earliestCaptureMs + maxAgeMs, workDeadlineMs);
}
```

This pure function assumes an independently established hard lower bound on acquisition and a known compatible clock. It is evaluated only after a result is actually available; the predicate does not check whether that result exists. Unknown source timing or availability must not be converted into a positive validity decision. It does not estimate uncertainty from statistical coverage, resolve clock mappings, validate provenance, or authenticate a caller. The threshold is chosen only for this fixture. A real application must derive its own requirements and separately enforce all applicable context and authority checks.

## Attention, work and temporal validity

An attention mechanism can select a potentially useful observation without knowing that it will remain valid indefinitely. A computational task may be admitted with a finite budget, yet its result can become stale as context changes, a deadline expires or the source becomes unavailable. These are separate checks.

The OpenRGD temporal candidate introduces explicit ClockDomainRef and TimeAtom references ([I09](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)). COG-RUNTIME-01C uses a local monotonic clock for bounded synthetic service scheduling ([I16](https://github.com/OpenRGD/rgd-cognition/blob/2612703c7a13efc474dab376c9fa689662183c25/docs/COG-RUNTIME-01C.md)). A more recent candidate, COG-M2.1B.3A, exercises the existing Attention and Work owners with fixture-only authorization, original receipt time, evidence-lifetime coverage and pre/post-operation validity checks. It closes the session on specified invalidation conditions and withholds results after expiry or denial. It does not refresh old receipt times or invent a new authorization ([I21](https://github.com/OpenRGD/rgd-cognition/blob/3e745b3c66698d55f0de0914ad6dfe314e90e4b3/docs/COG-M2-1B3A-SESSION-FENCING.md), [E07](https://github.com/OpenRGD/rgd-cognition/actions/runs/46292987919)).

The candidate's post-operation check is not a claim of externally linearizable revocation. An internal computation may already have completed before a later check withholds its result. Bytes already returned cannot be recalled. The fixture lab has no actual live delivery port, provider, physical execution, or authenticated external authority.

This distinction is especially important when considering retrospective reasoning. The COG–Core-D projection candidate describes synthetic reviews that may alter a provisional assessment but do not certify a physical event ([I15](https://github.com/OpenRGD/rgd-cognition/blob/3b78e835ca963ea80ee20885d3552e5f200c2b99/docs/COG-CORE-D.md)). A result can be computationally complete without being factually established.

## What the N150 laboratory actually established

The public report on the eight-hour synthetic COG service describes a bounded laboratory session in which 287,999 of 288,000 nominal slots produced samples, every generated sample was processed, and all eight admitted workers completed and were reaped ([E05](https://github.com/OpenRGD/rgd-cognition/pull/16#issuecomment-7259517099)). The quota was reached early; the remainder exercised continued bounded attention and heartbeat processing. It was not eight hours of model inference.

The actual Ubuntu systemd isolation CI ([E04](https://github.com/OpenRGD/rgd-cognition/actions/runs/45992038098)) and the operator-reported N150 run have different evidence classes. The raw eight-hour log was not retrieved in this editorial increment. Neither result establishes live sensor freshness, an inference throughput guarantee, a deployed Chronograf clock authority or autonomous physical action.

A future experiment could inject delayed observations, uncertainty, context changes and missing delivery events into an isolated consumer, then record the age distribution at admission, completion and proposed use. Report both correct refusals and missed invalidations, and distinguish processing delay from acquisition-to-use latency. Only a separate calibrated and authorized experiment could justify claims about actual physical timing.

## Primary sources and project references

- [P09 — Black, Galliker & Levine, Real-Time Execution of Action Chunking Flow Policies, NeurIPS 2025](https://papers.nips.cc/paper_files/paper/2025/hash/300ccb2187dedd4edcc07f7e76d8e553-Abstract-Conference.html)
- [P27 — RTC paper, OpenReview PDF, relevant text §§1–3 and scope notes](https://openreview.net/pdf/52bd567545c02ed14e02fa5f6f7556890201bcca.pdf) (text reviewed; screenshot request returned a cache miss). [Accessible reference: RTC author manuscript v2 (HTML)](https://arxiv.org/html/2506.07339v2).
- [P13 — Wang et al., Real-Time Robot Execution with Masked Action Chunking, ICLR 2026](https://proceedings.iclr.cc/paper_files/paper/2026/hash/c35834443b7881e782e52b3519fe27c7-Abstract-Conference.html) [Accessible reference: REMAC author preprint and bibliographic record](https://arxiv.org/abs/2601.20130).
- [P28 — REMAC author manuscript, HTML §§3–4 and Appendix G](https://arxiv.org/html/2601.20130)
- [I09 — Temporal/Chronon profile, formalization candidate](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)
- [I15 — COG–Core-D projection, candidate](https://github.com/OpenRGD/rgd-cognition/blob/3b78e835ca963ea80ee20885d3552e5f200c2b99/docs/COG-CORE-D.md)
- [I16 — COG-RUNTIME-01C, synthetic service design](https://github.com/OpenRGD/rgd-cognition/blob/2612703c7a13efc474dab376c9fa689662183c25/docs/COG-RUNTIME-01C.md)
- [I21 — COG-M2.1B.3A, exact fixture session fencing candidate](https://github.com/OpenRGD/rgd-cognition/blob/3e745b3c66698d55f0de0914ad6dfe314e90e4b3/docs/COG-M2-1B3A-SESSION-FENCING.md)
- [E07 — Fixture session fencing CI, exact candidate](https://github.com/OpenRGD/rgd-cognition/actions/runs/46292987919)
- [E04 — Ubuntu systemd isolation CI](https://github.com/OpenRGD/rgd-cognition/actions/runs/45992038098)
- [E05 — N150 eight-hour public operator report](https://github.com/OpenRGD/rgd-cognition/pull/16#issuecomment-7259517099)
