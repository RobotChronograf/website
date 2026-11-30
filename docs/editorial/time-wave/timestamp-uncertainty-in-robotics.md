# Timestamp Uncertainty in Robotics: Resolution Is Not Accuracy

> EDITORIAL DRAFT — not approved or published.

> Research status: Source-backed metrology introduction; all numerical budgets and event intervals below are synthetic.

A timestamp with nine decimal places can still describe the wrong instant. The granularity of an encoding does not tell us how closely a measurement relates to the event of interest. For robot perception, control and historical evidence, the source of the timestamp and its uncertainty are as important as the numerical value.

Timestamp uncertainty in robotics characterizes the dispersion of values attributable to a defined event time, given the information and measurement method available. An uncertainty statement is not automatically a deterministic error bound. Before assigning a number, define the measurand: for example, the time of a physical trigger at a specified point, relative to a particular reference clock.

## Resolution, precision, accuracy and uncertainty

The International Vocabulary of Metrology (VIM3) gives these terms distinct meanings ([P17](https://jcgm.bipm.org/vim/en/2.13.html), [P18](https://jcgm.bipm.org/vim/en/2.15.html), [P19](https://jcgm.bipm.org/vim/en/2.26.html), [P20](https://jcgm.bipm.org/vim/en/4.14.html)). In engineering shorthand:

| Concept | Question to ask |
|---|---|
| Encoding granularity | What is the smallest interval representable by the chosen number format? |
| Measurement resolution | How small a change can the instrument distinguish? |
| Precision | How closely do repeated measurements agree under specified conditions? |
| Accuracy | How close is a measured value to the true quantity value? |
| Uncertainty | How should the dispersion of attributable values be characterized from the available information? |

Accuracy is a qualitative metrological concept, not a separate numerical quantity in the VIM. Report an estimated error against a stated reference, repeatability statistics and an uncertainty statement instead of claiming an undefined accuracy number. A nanosecond integer representation can reduce arithmetic loss while saying nothing about the measurement chain's error.

## Where timestamp uncertainty originates

A camera frame may have an exposure interval rather than one obvious instant. A sensor may timestamp acquisition, a data-ready signal or packet transmission. A host timestamp might instead correspond to delivery after a queue. Define which stage is observed. Account for residual clock offset, drift since synchronization, timestamping location, transport delay, acquisition latency, quantization and the uncertainty of the reference. Include corrections for known systematic effects and document remaining uncertainty.

If a producer cannot justify an uncertainty estimate or clock relationship, represent that state as unknown rather than inventing a narrow error bar.

## Building an illustrative uncertainty budget

The NIST TN 1297 guidance describes combining uncertainty components and considering covariance ([P21](https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty)). A Type A evaluation uses statistical analysis of observations; a Type B evaluation uses other relevant information, such as a calibration report or a justified probability model. The type of evaluation does not mean that Type A is always random and Type B always systematic.

Consider a corrected event-time estimate with the following assumed, independent standard uncertainty components, each already expressed in microseconds on the same measurand:

| Component | Standard uncertainty (µs) |
|---|---:|
| Reference | 3 |
| Residual synchronization | 4 |
| Timestamping path | 12 |

For an additive model with unit sensitivity coefficients and zero covariance:

    u_c = sqrt(3² + 4² + 12²) = 13 µs
    U = k × u_c = 26 µs when k = 2

The result is a hypothetical combined standard uncertainty of 13 µs; the expanded uncertainty is 26 µs for the chosen factor. A coverage probability near 95% for k = 2 requires appropriate distribution and uncertainty assumptions ([P22](https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-6-expanded-uncertainty)). It is not a universal guarantee. Correlated inputs require covariance terms, and unsuitable linearization or distributions require a justified alternative method.

For a separate illustration, if rounding to the nearest 2 µs gives an error uniformly distributed between -1 and +1 µs, its standard uncertainty is 1/sqrt(3), approximately 0.577 µs ([P23](https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty)). The uniform assumption must be justified and the component must not be double counted. It is not included in the three-component budget above.

These are worked arithmetic examples, not observations, instrument specifications or a calibration certificate.

## Uncertainty and temporal ordering

Consider two event-time estimates of 100 µs and 104 µs, each with a separately established hard error bound of ±3 µs in the same domain. The corresponding ranges are [97, 103] and [101, 107]. They overlap. On those bounds alone, the physical order is not established.

Non-overlapping valid hard bounds can support a strict temporal order, but not a causal relationship. Statistical coverage intervals are not hard bounds; do not use their non-overlap to claim logical certainty. If the event types and acquisition paths are not comparable or the clock domains have no verified mapping, even comparing their numeric intervals is inappropriate.

## What should a robot retain?

For a defensible timestamp, the record should identify the event definition, clock domain and reference, acquisition method, synchronization state, correction method, estimate, unit and uncertainty semantics. The measurement record should also identify the configuration, conditions, reference evidence and interval over which the estimate remains applicable.

For a study, define acceptance criteria beforehand. Compare the timestamping chain against a suitable independent reference, collect repeated observations under representative conditions and report failures, missing observations and drift. Do not infer a quantitative uncertainty from a display's fractional digits or a protocol name.

## The Chronograf approach — a representation candidate

The historical TimeAtom v1 draft declares decimal tick resolution, a timescale, uncertainty, synchronization class and reference chain. It permits tick granularity down to 10^-18 seconds and names a default uncertainty exponent of -6 ([I01](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_kernel.rcg)). Those are representational and proposed default values, not evidence that a physical device measures at attosecond resolution or achieves a microsecond uncertainty.

The OpenRGD Temporal/Chronon profile adds explicit clock-domain references when the domain cannot otherwise be identified and proposes a hash-linked anchor to the full TimeAtom ([I09](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)). A hash commitment is not itself proof of a qualified clock, measurement quality or source authenticity. The candidate must be reconciled with real metrology and authority implementations before making stronger claims.

A useful future Chronograf experiment would pair a defined sensor event with an independent reference, calculate a documented uncertainty budget and test whether the recorded time relationships satisfy the application's requirements. No such calibrated result is claimed here.

## Primary sources and project references

- [P17 — JCGM VIM3 §2.13, measurement accuracy](https://jcgm.bipm.org/vim/en/2.13.html)
- [P18 — JCGM VIM3 §2.15, measurement precision](https://jcgm.bipm.org/vim/en/2.15.html)
- [P19 — JCGM VIM3 §2.26, measurement uncertainty](https://jcgm.bipm.org/vim/en/2.26.html)
- [P20 — JCGM VIM3 §4.14, resolution](https://jcgm.bipm.org/vim/en/4.14.html)
- [P21 — NIST TN 1297 §5, combined standard uncertainty](https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty)
- [P22 — NIST TN 1297 §6, expanded uncertainty](https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-6-expanded-uncertainty)
- [P23 — NIST TN 1297 Appendix A, propagation and Type A/B examples](https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty)
- [I01 — Chronograf time kernel, historical draft](https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_kernel.rcg)
- [I09 — Temporal/Chronon interoperability profile, candidate](https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md)
