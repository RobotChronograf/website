// Versioned institutional copy, not a CMS, new source authority or publication approval.
// Keep per-page approval false until exact copy, attribution and rights are accepted.
export const trustPages=[
  {
    "path": "/about",
    "label": "About",
    "title": "About Robot Chronograf",
    "description": "Learn the origins of Robot Chronograf, its temporal research questions, its relationship with OpenRGD and the boundaries of the project.",
    "lead": "Robot Chronograf is a research project investigating how embodied agents represent, compare and preserve temporal information across hardware, cognition and distributed systems.",
    "kind": "AboutPage",
    "sections": [
      {
        "heading": "Origins and direction",
        "paragraphs": [
          "The 2025 white paper and technical manuals introduced the idea of a Temporal Operating System for embodied artificial agents. They proposed distinct temporal regimes for physical processes, cognition, interaction and simulation. The historical documents attribute the original formulation to Pasquale Ranieri.",
          "The later .rcg drafts turn parts of that vocabulary into explicit proposals for clock coordinates, uncertainty, event channels and temporal dependencies. The 2026 OpenRGD candidate contracts extend the discussion toward qualified clock domains, anchors, historical records and memory. This is a research programme, not an announcement of a finished runtime."
        ],
        "references": [
          {
            "label": "2025 white paper — v1.0 draft",
            "href": "https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Chronograf%20white-paper.pdf"
          },
          {
            "label": "2025 technical manual — Italian original",
            "href": "https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Manuale%20tecnico%20Chronograf.pdf"
          },
          {
            "label": "Chronograf time kernel — v0.2.0 draft",
            "href": "https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_kernel.rcg"
          },
          {
            "label": "OpenRGD Temporal/Chronon interoperability profile — candidate",
            "href": "https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md"
          }
        ]
      },
      {
        "heading": "A complementary role within OpenRGD",
        "paragraphs": [
          "OpenRGD develops shared descriptions and contracts for embodied systems, including structural, operational and identity context. Chronograf addresses the temporal part of that context: which clock produced a reading, what its uncertainty means, and how a time-related claim can refer to retained evidence.",
          "The proposed separation keeps time measurement distinct from RGD-Physics state representation, History commit authority, Identity/Life authority and derived cognition or memory. Chronograf does not confer authorization to move a robot or assert that an event is physically verified."
        ],
        "references": [
          {
            "label": "OpenRGD — project website",
            "href": "https://openrgd.org/"
          },
          {
            "label": "OpenRGD — Robot Chronograf research",
            "href": "https://openrgd.org/research/robot-chronograf"
          },
          {
            "label": "OpenRGD Temporal/Chronon interoperability profile — candidate",
            "href": "https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md"
          }
        ]
      },
      {
        "heading": "Three research tracks",
        "paragraphs": [
          "The journal organizes its work around Time, History and Intelligence. These are editorial themes, not replacements for the historical layer vocabulary."
        ],
        "items": [
          "Time: clock domains, synchronization, local deadlines and uncertainty.",
          "History: recording, temporal provenance, causal relationships and historical availability.",
          "Intelligence: observation validity, revisable interpretation and identity continuity."
        ]
      },
      {
        "heading": "What this site is for",
        "paragraphs": [
          "The site explains engineering questions, source-backed architectural proposals and scoped evidence. It is not a certification service, a commercial license offer or an independently peer-reviewed scientific journal. Historical licensing and patent-related claims require separate owner review."
        ]
      }
    ],
    "extraLinks": [
      {
        "label": "Explore the research topics",
        "href": "/topics"
      },
      {
        "label": "Research journal",
        "href": "/articles"
      }
    ],
    "approved": false,
    "related": [
      "/authors/pasquale-ranieri",
      "/research-methodology",
      "/editorial-policy",
      "/research-status"
    ]
  },
  {
    "path": "/authors/pasquale-ranieri",
    "label": "Author profile",
    "title": "Pasquale Ranieri — project originator",
    "description": "Documented attribution for Pasquale Ranieri, the named author of the 2025 Robot Chronograf white paper and technical manuals.",
    "lead": "Pasquale Ranieri is credited with the concept and architecture of Robot Chronograf in the historical project repository and is named as author in its 2025 white paper and technical manuals.",
    "kind": "ProfilePage",
    "person": {
      "name": "Pasquale Ranieri",
      "description": "Named author of the 2025 Robot Chronograf white paper and technical manuals; credited with the original project concept and architecture."
    },
    "sections": [
      {
        "heading": "Documented contribution",
        "paragraphs": [
          "The 2025 materials describe the original temporal ontology, channel-encoding proposal, topology and integrity-manifest concepts. The historical Python project metadata also names Pasquale Ranieri. These artifacts establish attribution within the project record; they are not proof of academic qualifications, independently reviewed discoveries or the operation of the proposed system."
        ],
        "references": [
          {
            "label": "2025 white paper — v1.0 draft",
            "href": "https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Chronograf%20white-paper.pdf"
          },
          {
            "label": "2025 technical manual — Italian original",
            "href": "https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Manuale%20tecnico%20Chronograf.pdf"
          },
          {
            "label": "2025 technical manual — English edition",
            "href": "https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Technical%20Manual.pdf"
          },
          {
            "label": "Historical engine repository — concept attribution",
            "href": "https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/README.md"
          },
          {
            "label": "Historical package metadata — named author",
            "href": "https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/pyproject.toml"
          }
        ]
      },
      {
        "heading": "Research areas",
        "paragraphs": [
          "The documented project interests include explicit clock-domain semantics, temporal dependencies between physical and cognitive processes, uncertainty, and the relation between temporal evidence and embodied history. Subsequent OpenRGD work is versioned in the respective source-owning repositories, which remain responsible for their own contracts and contributions."
        ],
        "references": [
          {
            "label": "Chronograf time kernel — v0.2.0 draft",
            "href": "https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_kernel.rcg"
          },
          {
            "label": "OpenRGD Temporal/Chronon interoperability profile — candidate",
            "href": "https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md"
          },
          {
            "label": "OpenRGD — Robot Chronograf research",
            "href": "https://openrgd.org/research/robot-chronograf"
          }
        ]
      },
      {
        "heading": "Attribution of new publications",
        "paragraphs": [
          "Originating a project does not automatically make someone the author or reviewer of every subsequent article. Individual journal bylines and contributor roles will be assigned only when the relevant people have accepted the attribution and reviewed the exact publication version. The first editorial corpus was prepared with AI assistance; its preparation must not be presented as independently reviewed human-authored research.",
          "This profile records the documented historical attribution. It does not assert an institutional appointment, degree, ORCID, current job title, publication count or endorsement that the reviewed sources do not establish."
        ]
      }
    ],
    "extraLinks": [
      {
        "label": "Research journal",
        "href": "/articles"
      }
    ],
    "approved": false,
    "related": [
      "/about",
      "/research-methodology",
      "/editorial-policy",
      "/research-status"
    ]
  },
  {
    "path": "/research-methodology",
    "label": "Research methodology",
    "title": "Research Methodology",
    "description": "How Robot Chronograf distinguishes hypotheses, source review, synthetic conformance and physical measurements, and documents uncertainty and reproducibility.",
    "lead": "A claim is useful only when its scope, evidence and limitations are clear. Our proposed research method keeps design intent, executed tests and physical observations separate.",
    "kind": "WebPage",
    "sections": [
      {
        "heading": "Begin with a question that can fail",
        "paragraphs": [
          "State a specific engineering question and define the claim under examination. Identify the owner of the proposed contract, the conditions under which the claim should hold, alternative explanations and observations that would refute it. A design document or a schema-valid record is not an experimental result."
        ],
        "references": [
          {
            "label": "OpenRGD research thesis register",
            "href": "https://github.com/OpenRGD/openrgd.org/blob/bcfafbe83ce8be27aadc3ed7a90fd1f7ea87f664/data/research/theses/registry.v1.json"
          }
        ]
      },
      {
        "heading": "Classify the evidence",
        "paragraphs": [
          "Evidence classes identify what was actually examined. They are not a universal ranking or a numerical confidence score. Several classes can apply to one project, but evidence from one class does not automatically support a claim in another."
        ],
        "statuses": [
          {
            "label": "Research hypothesis",
            "classification": "HYPOTHESIS",
            "summary": "A proposed relationship or design question with a test plan.",
            "limit": "Not an established result.",
            "references": [
              {
                "label": "OpenRGD research thesis register",
                "href": "https://github.com/OpenRGD/openrgd.org/blob/bcfafbe83ce8be27aadc3ed7a90fd1f7ea87f664/data/research/theses/registry.v1.json"
              }
            ]
          },
          {
            "label": "Historical or candidate specification",
            "classification": "SPECIFICATION",
            "summary": "A versioned declaration of intended representation or behavior.",
            "limit": "Does not establish implemented capability or normative adoption.",
            "references": [
              {
                "label": "Chronograf time kernel — v0.2.0 draft",
                "href": "https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_kernel.rcg"
              },
              {
                "label": "OpenRGD Temporal/Chronon interoperability profile — candidate",
                "href": "https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md"
              }
            ]
          },
          {
            "label": "Source inspection",
            "classification": "SOURCE REVIEW",
            "summary": "Examination of a pinned implementation, configuration or manifest.",
            "limit": "Does not show that the inspected code ran successfully.",
            "references": [
              {
                "label": "Historical engine — manifest update source",
                "href": "https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/src/robotchronograf/sync.py"
              },
              {
                "label": "Chronograf manifest — draft template",
                "href": "https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/manifest/chronograf_manifest.rcg"
              }
            ]
          },
          {
            "label": "Synthetic conformance",
            "classification": "CI / SYNTHETIC",
            "summary": "A recorded test of specified fixtures, invariants or interfaces.",
            "limit": "Does not prove physical timing, deployed identity or actuation.",
            "references": [
              {
                "label": "Core-D exact-head conformance CI",
                "href": "https://github.com/OpenRGD/openrgd/actions/runs/41352618059"
              }
            ]
          },
          {
            "label": "Real host, synthetic workload",
            "classification": "CI / REAL OS",
            "summary": "Execution of a defined workload under a real operating system.",
            "limit": "Scope remains bounded by the workload, host and configuration.",
            "references": [
              {
                "label": "COG isolated service rehearsal — Ubuntu CI",
                "href": "https://github.com/OpenRGD/rgd-cognition/actions/runs/45992038098"
              }
            ]
          },
          {
            "label": "Operator-reported laboratory observation",
            "classification": "OPERATOR REPORT",
            "summary": "A report describing a particular host or experiment.",
            "limit": "Not independently attested when raw evidence and replication are absent.",
            "references": [
              {
                "label": "N150 eight-hour synthetic service — operator report",
                "href": "https://github.com/OpenRGD/rgd-cognition/pull/16#issuecomment-7259517099"
              }
            ]
          },
          {
            "label": "Calibrated physical experiment",
            "classification": "MEASUREMENT REQUIREMENT",
            "summary": "Defined physical measurand, reference, uncertainty, setup and retained results.",
            "limit": "This class requires actual evidence; this page does not claim a qualified Chronograf clock or certification.",
            "references": [
              {
                "label": "JCGM/BIPM — VIM and GUM publications",
                "href": "https://www.bipm.org/en/committees/jc/jcgm/publications"
              }
            ]
          }
        ]
      },
      {
        "heading": "Record enough to reproduce the claim",
        "paragraphs": [
          "A reproducibility record should identify the exact software and contract revisions, hardware and configuration, clock domain and reference, acquisition method, assumptions, fixture or raw-data availability, test conditions, failures and limitations. Retain the relevant report or artifact commitment rather than relying on an unversioned label. A hash can establish a byte match against a trusted expected value; it is not itself proof of origin, authority or event truth."
        ],
        "references": [
          {
            "label": "W3C PROV Data Model",
            "href": "https://www.w3.org/TR/prov-dm/"
          },
          {
            "label": "ROS 2 — Clock and Time design",
            "href": "https://design.ros2.org/articles/clock_and_time.html"
          }
        ]
      },
      {
        "heading": "Measure time, rather than infer accuracy from its format",
        "paragraphs": [
          "Separate the resolution of a representation from the behavior of a clock or acquisition chain. Define the event being timed, reference and uncertainty semantics. Distinguish source, receipt, import, commit and interpretation time; do not treat unrelated clock coordinates as comparable. Statistical coverage and deterministic error bounds require different reasoning."
        ],
        "references": [
          {
            "label": "JCGM/BIPM — VIM and GUM publications",
            "href": "https://www.bipm.org/en/committees/jc/jcgm/publications"
          },
          {
            "label": "Core-D temporal delta — proposed legacy-import correction",
            "href": "https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/TEMPORAL_DELTA.md"
          }
        ]
      },
      {
        "heading": "Review, reproduce and correct",
        "paragraphs": [
          "Review the source and example separately from the publication decision. Where physical claims are made, require an appropriate independent test or clearly describe the limits of operator evidence. Record contradictory results and missing artifacts. Preserve corrections and version history, subject to privacy, retention and access restrictions."
        ]
      }
    ],
    "extraLinks": [
      {
        "label": "Research topics",
        "href": "/topics"
      }
    ],
    "approved": false,
    "related": [
      "/about",
      "/authors/pasquale-ranieri",
      "/editorial-policy",
      "/research-status"
    ]
  },
  {
    "path": "/editorial-policy",
    "label": "Editorial policy",
    "title": "Editorial Policy",
    "description": "Robot Chronograf's proposed editorial rules for sources, authorship, AI-assisted preparation, research claims, review, corrections and evidence privacy.",
    "lead": "The journal is designed for technical readers who need traceable explanations rather than unsupported performance or authority claims. This policy sets the proposed publication and correction process.",
    "kind": "WebPage",
    "sections": [
      {
        "heading": "Source selection and attribution",
        "paragraphs": [
          "Prefer primary standards, original research publications, upstream technical documentation and exact repository revisions. Identify when a paper is available only through an abstract, when a historical document has incomplete extraction, and when a source is an operator report. Do not copy material without permission or replace the source owner's terminology with invented normative definitions.",
          "Each article should identify its relevant sources and include the limits of the claims. A link to a paper is not evidence that the paper's experiments have been replicated."
        ]
      },
      {
        "heading": "Authors, contributors and AI-assisted preparation",
        "paragraphs": [
          "The initial ten-article corpus was prepared with AI assistance, including drafting, organization of source material, editing and synthetic example tests. AI output is not an independent scientific reviewer, a licensed professional or an author to whom human credentials can be attributed.",
          "Before publication, an accountable human editor and the relevant scientific owners must review the exact version, verify attribution and decide which claims are suitable for release. Bylines, contributor roles and any independent review statements must reflect actual participation and approval. Do not assign all new articles to the historical project originator by default."
        ]
      },
      {
        "heading": "Publication states",
        "paragraphs": [
          "Drafts and internal review candidates are not public publications. Editorial approval, scientific-owner approval where required, rights clearance and versioned delivery checks precede publication. A successful software build or test run is not an approval to publish or a scientific peer review. This site is not currently claiming an independent peer-review process."
        ],
        "items": [
          "Draft: content is being written or revised.",
          "Review candidate: sources, scope and presentation are ready for a decision.",
          "Approved publication: an authorized editor has approved an exact version and required reviews.",
          "Correction or withdrawal: a documented change to publication and availability, preserving relevant permitted revision information."
        ]
      },
      {
        "heading": "Corrections and disagreements",
        "paragraphs": [
          "Readers may report an error through the project contact or, for appropriate public technical issues, the relevant source repository. Include the article URL or title, the affected claim, the cited revision and supporting evidence. Do not submit confidential logs or personal information to public issue trackers.",
          "The proposed workflow is to assess the report, distinguish technical errors from competing hypotheses, prepare a traceable correction and review the revised version before release. Material changes should be disclosed with an actual revision date; do not alter dates merely to make content appear fresh. If a serious error cannot be corrected promptly, withdrawal or restriction should be considered by the editor."
        ],
        "references": [
          {
            "label": "Versioned website source and editorial review",
            "href": "https://github.com/RobotChronograf/website"
          }
        ]
      },
      {
        "heading": "Rights, privacy and competing interests",
        "paragraphs": [
          "Access to a public page does not establish a license for all linked specifications, engines or research material. Respect the applicable terms and obtain approval before reproducing protected artifacts. Disclose relevant funding, commercial interests or other conflicts when they are established; do not fabricate independence or affiliations.",
          "Evidence access, retention and erasure remain separate owner and governance responsibilities. An availability label or digest is not a legal deletion certificate. Do not disclose private host logs or sensitive identity and calibration material without appropriate permission."
        ],
        "references": [
          {
            "label": "Core-D privacy and threats — open governance",
            "href": "https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/PRIVACY_AND_THREATS.md"
          }
        ]
      },
      {
        "heading": "Search visibility",
        "paragraphs": [
          "Use clear titles, descriptive summaries, relevant links and truthful authorship to help readers discover the work. Search-engine optimization must not change scientific conclusions, invent keyword metrics, produce artificial credentials or create pages solely to manipulate ranking. Only approved public content is eligible for the launch sitemap."
        ]
      }
    ],
    "extraLinks": [
      {
        "label": "Research journal",
        "href": "/articles"
      }
    ],
    "approved": false,
    "related": [
      "/about",
      "/authors/pasquale-ranieri",
      "/research-methodology",
      "/research-status"
    ]
  },
  {
    "path": "/research-status",
    "label": "Research status",
    "title": "Research Status",
    "description": "A source-pinned snapshot of Robot Chronograf and related OpenRGD research: historical drafts, candidate contracts, prototypes, scoped tests and open gates.",
    "lead": "This is a scoped research inventory, not a live operational dashboard. The source review snapshot is dated 30 November 2026; later changes must be reconciled against the owning projects.",
    "kind": "WebPage",
    "sections": [
      {
        "heading": "Temporal infrastructure",
        "paragraphs": [
          "The historical specification, engine sources and candidate interoperability profile represent different stages of the research. A declaration of a loop target, tick granularity or uncertainty default does not establish measured performance."
        ],
        "statuses": [
          {
            "label": "2025 formulation and .rcg v0.2",
            "classification": "HISTORICAL DRAFT",
            "summary": "White paper, manuals, TimeAtom, Temporal Barcode and channel/topology declarations exist in versioned sources.",
            "limit": "Historical encodings and rights statements differ; owner reconciliation is open.",
            "references": [
              {
                "label": "2025 white paper — v1.0 draft",
                "href": "https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/Chronograf%20white-paper.pdf"
              },
              {
                "label": "Chronograf time kernel — v0.2.0 draft",
                "href": "https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_kernel.rcg"
              },
              {
                "label": "Chronograf channel map — v0.2.0 draft",
                "href": "https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/layers/time_channels.rcg"
              }
            ]
          },
          {
            "label": "Engine and integrity manifest",
            "classification": "SOURCE REVIEW",
            "summary": "Historical source contains manifest hash-update logic; the reviewed v0.2 manifest contains placeholders.",
            "limit": "No qualified synchronization runtime, signed TIM or calibrated timing is demonstrated by these sources.",
            "references": [
              {
                "label": "Historical engine — manifest update source",
                "href": "https://github.com/RobotChronograf/chronograf/blob/80dc9cc3dd0cf16a94a0c6b08ce4c8c5a37ae6b5/src/robotchronograf/sync.py"
              },
              {
                "label": "Chronograf manifest — draft template",
                "href": "https://github.com/RobotChronograf/chronograf-spec/blob/423c5d7a5b0ba645de6703c5789646eeb9186002/spec/chronograf/manifest/chronograf_manifest.rcg"
              }
            ]
          },
          {
            "label": "RGC-16 web snapshot",
            "classification": "ILLUSTRATIVE DEMO",
            "summary": "The website contains an unsigned historical snapshot demonstrator.",
            "limit": "Not a signed certificate, traceable time reference, or clock authority.",
            "references": [
              {
                "label": "Website historical snapshot implementation",
                "href": "https://github.com/RobotChronograf/website/blob/c0bacb27d76e033c86c38b6c1eade829d0d417ea/lib/temporal/demo.mjs"
              }
            ]
          },
          {
            "label": "Temporal/Chronon profile",
            "classification": "CANDIDATE",
            "summary": "Explicit clock domains, opaque anchor handles and state/history responsibilities are proposed.",
            "limit": "Legacy codec reconciliation, qualified anchor issuance and physical metrology remain open.",
            "references": [
              {
                "label": "OpenRGD Temporal/Chronon interoperability profile — candidate",
                "href": "https://github.com/OpenRGD/openrgd/blob/afe1a831b950a4e6560f0285a0103fc4eaa343b7/contracts/agent/v0.1.0/contracts/00_TEMPORAL_CHRONON_PROFILE.md"
              },
              {
                "label": "Core-D temporal delta — proposed legacy-import correction",
                "href": "https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/TEMPORAL_DELTA.md"
              }
            ]
          }
        ]
      },
      {
        "heading": "History, cognition and embodiment",
        "paragraphs": [
          "The related research projects own their respective contracts. The status below records narrow evidence, not adoption of a complete end-to-end system."
        ],
        "statuses": [
          {
            "label": "Core-C and Core-D",
            "classification": "CANDIDATE / SYNTHETIC CI",
            "summary": "Candidate identity, temporal and History request/receipt boundaries; Core-D conformance run succeeded at its recorded head.",
            "limit": "No verified Life enrollment, real History writer, durable authenticated receipt or deployed bitemporal memory service.",
            "references": [
              {
                "label": "Core-C identity proposal",
                "href": "https://github.com/OpenRGD/openrgd/blob/fa5e8ff713a28b69b7d39b2c18e8c9e0f6c72ee0/contracts/identity/v0.1.0/README.md"
              },
              {
                "label": "Core-D History commit and query — candidate",
                "href": "https://github.com/OpenRGD/openrgd/blob/7b15fda5c825f9359ce0045377ec38364de19efb/contracts/temporal-memory/v0.1.0/COMMIT_AND_QUERY.md"
              },
              {
                "label": "Core-D exact-head conformance CI",
                "href": "https://github.com/OpenRGD/openrgd/actions/runs/41352618059"
              }
            ]
          },
          {
            "label": "COG–Core-D",
            "classification": "SYNTHETIC CI",
            "summary": "A read-only synthetic projection into candidate Oneiric and Memory shapes was exercised.",
            "limit": "History remains blocked; no physical verification or durable autobiographical memory is established.",
            "references": [
              {
                "label": "COG–Core-D — synthetic read-only projection",
                "href": "https://github.com/OpenRGD/rgd-cognition/blob/3b78e835ca963ea80ee20885d3552e5f200c2b99/docs/COG-CORE-D.md"
              },
              {
                "label": "COG–Core-D exact-head conformance CI",
                "href": "https://github.com/OpenRGD/rgd-cognition/actions/runs/41363469534"
              }
            ]
          },
          {
            "label": "COG host laboratory",
            "classification": "REAL OS CI / OPERATOR REPORT",
            "summary": "The isolated synthetic workload has an Ubuntu CI result; the N150 eight-hour rehearsal is separately reported by the operator.",
            "limit": "No raw host-log review here, sustained model inference, sensor timing qualification or independent host attestation.",
            "references": [
              {
                "label": "COG isolated service rehearsal — Ubuntu CI",
                "href": "https://github.com/OpenRGD/rgd-cognition/actions/runs/45992038098"
              },
              {
                "label": "N150 eight-hour synthetic service — operator report",
                "href": "https://github.com/OpenRGD/rgd-cognition/pull/16#issuecomment-7259517099"
              }
            ]
          },
          {
            "label": "Evolution D.4",
            "classification": "CANDIDATE / SCOPED CI",
            "summary": "Pinned candidate evidence/provenance checks and a successful recorded conformance run.",
            "limit": "No accepted physical mutation, calibrated applicability, identity authority or History commit follows.",
            "references": [
              {
                "label": "EVOL D.4 — evidence and provenance candidate",
                "href": "https://github.com/OpenRGD/openrgd/blob/e1b2440d18f0d177df407b3f7198cf0d839ca5f9/contracts/evolution/v0.2.0/EVIDENCE_PROVENANCE.md"
              },
              {
                "label": "EVOL D.4 — exact-head conformance CI",
                "href": "https://github.com/OpenRGD/openrgd/actions/runs/46297285140"
              }
            ]
          }
        ]
      },
      {
        "heading": "Research questions still open",
        "paragraphs": [
          "The thesis registry includes hypotheses about separate history and memory, identity continuity, retrospective interpretation and temporal evidence. They remain open until the relevant experiments and authority integrations establish the specific claims."
        ],
        "references": [
          {
            "label": "OpenRGD research thesis register",
            "href": "https://github.com/OpenRGD/openrgd.org/blob/bcfafbe83ce8be27aadc3ed7a90fd1f7ea87f664/data/research/theses/registry.v1.json"
          }
        ],
        "items": [
          "Qualify clocks, uncertainty and holdover under defined physical conditions.",
          "Resolve historical channel and anchor encoding compatibility.",
          "Test real authenticated anchor resolution and History commit/receipt recovery.",
          "Assess memory projection recovery and evidence availability under approved governance.",
          "Verify identity continuity and embodiment changes with actual independent authority."
        ]
      },
      {
        "heading": "Editorial and release status",
        "paragraphs": [
          "The first ten articles have been prepared as a review candidate, with source-linked synthetic examples. Human attribution, scientific and editorial approval, rights review and CMS delivery acceptance remain separate gates. The current preview is deliberately not indexable; the research inventory does not imply publication, certification or a commercial release."
        ]
      }
    ],
    "extraLinks": [
      {
        "label": "Research journal",
        "href": "/articles"
      },
      {
        "label": "Research topics",
        "href": "/topics"
      }
    ],
    "approved": false,
    "related": [
      "/about",
      "/authors/pasquale-ranieri",
      "/research-methodology",
      "/editorial-policy"
    ]
  }
]
export const getTrustPage=path=>trustPages.find(p=>p.path===path)??null
export function approvedTrustPaths(pages=trustPages){return pages.filter(p=>p.approved===true).map(p=>p.path)}
