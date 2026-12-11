# CODE 002 Version 8.0 — Extracted Source Text

> Source: `Code_2_Version_8_0_Advanced_AI_Space_Signal_Analysis.docx` (Library file ID `libfile_f676b2dd31588191be7fd8c4355d1d9e`). Original DOCX: 122,171 bytes; 68 pages. Extracted text is a searchable derivative, not a replacement for the DOCX. Page markers are retained. The source document identifies Version 8.0 as a working release, not institutionally approved or implemented. Its own framework-separation statement preserves CODE 002 as independent from CODE 001.

> Extraction: Files full-text read, 4,147 lines. Text extraction may not preserve all layout, tables, diagrams, equations or images. Check the original DOCX for visual/formula fidelity before formal use.

---

consultation report; gate decisions; conditions and expiry register.
Approval / completion test: The system purpose, affected populations, harms, mitigation and approval
pathway are documented before data collection or deployment; required ethics approvals are in place.
Dependencies: Streams 1, 2, 5, 9, 16, 18 and 23.
Aligned references: [1], [6], [7], [8].

Stream 4. Data protection and privacy
Purpose: Protect personal data and privacy throughout collection, use, sharing, storage, inference and
deletion.
Scope: Personal data processed by or for an institution, including prompts, logs, training data, derived data,
embeddings and vendor-held data.


                                       Code 2 Version 8.0 • 3 December 2026 | Page 16
<PARSED TEXT FOR PAGE: 17 / 68>
                                                                CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


Core controls:
   Identify controller/processor roles, purposes, lawful basis, data subjects, data categories, recipients,
    retention and cross-border transfers.
   Apply data minimisation, purpose limitation, accuracy, transparency, security, privacy by design/default
    and retention limitation.
   Complete a DPIA before high-risk processing as required by Section 31 of the Kenya Data Protection Act;
    consult the ODPC where the statutory conditions require it.
   Do not enter personal, confidential, student, patient, employee or research-participant data into external
    AI tools unless the use is authorised, assessed and contractually protected.
   Provide clear notices and accessible processes for access, correction, objection, erasure or other rights
    applicable to the case.
Required evidence and artefacts: data flow map; processing register; lawful-basis assessment; privacy
notice; DPIA; processor agreement; cross-border transfer assessment; retention and deletion log.
Approval / completion test: A privacy review confirms a lawful and proportionate purpose, the required
transparency and safeguards, and completed DPIA/consultation steps where triggered.
Dependencies: Streams 2, 5, 6, 13, 17, 19 and 22.
Aligned references: [3], [4], [5], [7].

Stream 5. Consent and data-subject rights
Purpose: Ensure that consent and other rights are validly handled and that individuals can exercise
meaningful control and obtain review.
Scope: Research participation, data collection, biometric or sensitive data, profiling, training data, content
submission and AI-mediated decisions.
Core controls:
   Do not treat consent as a universal substitute for identifying an appropriate lawful basis; assess necessity,
    power imbalance and withdrawal consequences.
   Where consent is relied upon, make it informed, specific, freely given, demonstrable and withdrawable
    without inappropriate penalty.
   Provide accessible notices and rights channels in appropriate formats and languages, including disability
    access.
   For significant solely automated decisions, assess the legal restrictions and safeguards, including
    notification and reconsideration rights under Section 35 of the Kenyan Act.
   Keep consent, notice, request, response, appeal and withdrawal records; ensure downstream processors
    can action valid requests.
Required evidence and artefacts: consent records where used; plain-language notices; rights request
workflow; automated-decision review procedure; response and appeal register.
Approval / completion test: A sample rights request can be received, identity-checked proportionately,
routed, answered within applicable timelines and evidenced; automated decisions have a meaningful review
route where required.
Dependencies: Streams 2, 4, 7, 8, 9 and 18.
Aligned references: [3], [4], [5], [7], [11].

Stream 6. Data lifecycle and retention
Purpose: Control data from acquisition through use, sharing, archiving and secure disposal.
Scope: Source data, labels, features, prompts, outputs, logs, model artefacts, backups, research data and
derived datasets.


                                     Code 2 Version 8.0 • 3 December 2026 | Page 17
<PARSED TEXT FOR PAGE: 18 / 68>
                                                                CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


Core controls:
   Record provenance, collection method, permissions, owner, quality, sensitivity, intended use, restrictions
    and retention schedule.
   Define stage-specific controls for acquisition, cleansing, labelling, storage, transfer, access, reuse,
    archiving and destruction.
   Separate data used for model development from live operational data; control secondary use and purpose
    drift.
   Set retention periods and secure disposal procedures for datasets, logs and backups; suspend deletion
    only under a documented legal hold.
   Track data lineage and transformation so results can be traced back to sources and processing steps.
Required evidence and artefacts: data inventory; data dictionary; provenance and lineage record; access
controls; retention schedule; deletion certificate; legal-hold register.
Approval / completion test: Sample data items can be traced to origin, permission, transformations, access,
use and disposal; retention and deletion rules are actually enforced.
Dependencies: Streams 4, 5, 12, 13, 17, 22 and 24.
Aligned references: [3], [4], [8], [9], [10].

Stream 7. Algorithmic transparency
Purpose: Provide accurate and timely information about AI involvement, capabilities, limitations and
consequential use.
Scope: Public-facing tools, institutional decisions, generated content, recommendations, rankings, profiling
and automated workflows.
Core controls:
   Tell users when they are interacting with AI or receiving AI-generated or materially AI-assisted content
    where context or law makes disclosure important.
   Explain the system purpose, operator, broad data categories, major limitations, human involvement and
    available redress.
   Label synthetic media or generated outputs where required by applicable law, policy or risk-based
    transparency rules.
   Provide role-appropriate disclosures to students, staff, research participants, customers and the public.
   Do not make unsupported claims that a model is accurate, unbiased, autonomous, secure or approved.
Required evidence and artefacts: transparency notice; user-facing AI disclosure; system purpose and
limitation statement; content labelling procedure; change history.
Approval / completion test: A reasonable user can identify AI involvement, understand the system’s role and
limitations, and find a route for questions or challenge.
Dependencies: Streams 1, 8, 14, 18, 19 and 22.
Aligned references: [7], [8], [11], [14].

Stream 8. Explainability and interpretability
Purpose: Make outputs and consequential system behaviour sufficiently understandable for the decision
context.
Scope: Predictions, recommendations, scores, rankings, generated explanations and model-assisted
institutional decisions.
Core controls:
   Define the explanation audience and purpose: affected person, operator, decision-maker, auditor,
    regulator or researcher.

                                     Code 2 Version 8.0 • 3 December 2026 | Page 18
<PARSED TEXT FOR PAGE: 19 / 68>
                                                                CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


   Provide explanations that are faithful to system behaviour; distinguish model explanation from a
    plausible narrative generated after the event.
   Document input factors, known limits, uncertainty, model scope and conditions under which explanations
    may be unreliable.
   For high-impact decisions, support case-specific review and access to relevant reasons, subject to lawful
    protections for security, privacy and third-party rights.
   Test whether users can correctly understand explanations; revise when testing reveals confusion or
    misleading confidence.
Required evidence and artefacts: explanation design specification; model and feature documentation; user
comprehension test; case-review record; known-limitations statement.
Approval / completion test: Explanations are technically faithful, audience-tested, and sufficient to support
informed human review rather than merely providing reassuring wording.
Dependencies: Streams 7, 9, 14, 15, 18 and 22.
Aligned references: [7], [8], [11], [14].

Stream 9. Human-in-the-loop design
Purpose: Ensure human participation is real, competent, timely and capable of changing system outcomes.
Scope: Workflows where people review, approve, override, correct or escalate AI outputs.
Core controls:
   Specify which decisions require human approval and which can be automated; prohibit nominal
    oversight that cannot affect the outcome.
   Give reviewers competence, time, information, authority and access to escalation routes.
   Design for automation bias, fatigue, overreliance, confirmation bias and unequal power between operator
    and affected person.
   Record overrides, disagreements, reasons, review outcomes and patterns that may reveal model failure.
   Set safe fallback processes for unavailable systems, low confidence, conflicting evidence and exceptional
    cases.
Required evidence and artefacts: human oversight design; role training record; review interface
specification; override log; fallback workflow; sampled review audit.
Approval / completion test: A reviewer can detect a flawed output, access the evidence needed, pause or
override the decision and record the rationale without unreasonable penalty.
Dependencies: Streams 2, 7, 8, 15, 16 and 18.
Aligned references: [3], [7], [8], [11].

Stream 10. Capacity building and skills
Purpose: Develop the knowledge and practical capability required to design, govern, use, evaluate and
challenge AI systems.
Scope: Leadership, researchers, developers, procurement teams, teaching staff, support staff, students, data
stewards and affected community representatives.
Core controls:
   Conduct a role-based skills needs assessment covering AI literacy, data protection, research integrity,
    cybersecurity, evaluation and human oversight.
   Design differentiated learning pathways: foundational literacy; operational proficiency; advanced
    undergraduate analysis; postgraduate critical synthesis; specialist and doctoral research.
   Use realistic Kenyan and East African cases, local languages and accessibility requirements.



                                     Code 2 Version 8.0 • 3 December 2026 | Page 19
<PARSED TEXT FOR PAGE: 20 / 68>
                                                                CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


   Assess competence through tasks, case studies, simulations and supervised practice rather than
    attendance alone.
   Refresh training when systems, law, risk or staff responsibilities materially change.
Required evidence and artefacts: skills matrix; curriculum map; lesson plans; training materials;
assessment rubrics; competency results; refresher schedule.
Approval / completion test: Each role has defined competence requirements and evidence of assessment;
high-risk system operators receive role-specific training before access.
Dependencies: Streams 1, 3, 7, 9, 17, 18 and 20.
Aligned references: [1], [6], [7], [12], [13].

Stream 11. Infrastructure and compute
Purpose: Ensure the infrastructure supporting AI is secure, resilient, proportionate, accessible and
environmentally responsible.
Scope: Networks, cloud, servers, data centres, edge devices, storage, power, connectivity, compute services
and user access.
Core controls:
   Assess electricity reliability, broadband availability, latency, compute capacity, storage, backup, data
    location and service dependencies.
   Set security architecture, identity controls, encryption, network segmentation, monitoring, resilience and
    recovery requirements.
   Evaluate vendor and cloud arrangements, data residency, service availability, exit options and
    concentration risk.
   Measure energy, water, hardware utilisation and environmental effects for significant workloads; favour
    efficient configurations.
   Provide accessible, equitable user access and support; document infrastructure constraints that may
    create exclusion.
Required evidence and artefacts: architecture diagram; capacity and resilience assessment; cloud/vendor
assessment; security controls; business continuity plan; sustainability metrics.
Approval / completion test: Infrastructure is demonstrably adequate for the approved purpose and risk
class; critical dependencies, recovery arrangements and environmental trade-offs are documented.
Dependencies: Streams 1, 6, 12, 17, 19, 20 and 23.
Aligned references: [1], [6], [10], [12], [13].

Stream 12. Model selection and sourcing
Purpose: Select models and AI services on evidence of suitability, safety, legal permissions and lifecycle
support.
Scope: Open-weight, proprietary, hosted, embedded, fine-tuned, internally developed and third-party models.
Core controls:
   Define intended use, out-of-scope uses, language and population needs, performance requirements,
    constraints and acceptable failure modes.
   Assess provider credibility, model provenance, licensing, training-data claims, update practices, security,
    jurisdiction and support.
   Compare alternatives including non-AI options, smaller models, rules-based systems and human-only
    workflows.
   Assess model dependencies, APIs, fallback, model versioning, service deprecation and provider lock-in.



                                     Code 2 Version 8.0 • 3 December 2026 | Page 20
<PARSED TEXT FOR PAGE: 21 / 68>
                                                                   CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


   Prohibit procurement based solely on marketing claims or benchmark scores unrelated to the local use
    case.
Required evidence and artefacts: model selection report; alternatives analysis; provider due diligence;
licence and terms review; model version record; technical fit assessment.
Approval / completion test: Selection is justified against a documented use case and local test plan; legal,
privacy, security and operational due diligence are complete before acquisition.
Dependencies: Streams 1, 2, 11, 13, 14, 17 and 19.
Aligned references: [8], [9], [10], [11], [19].

Stream 13. Data quality and provenance
Purpose: Establish whether data are fit for purpose, representative enough for the stated use and traceable to
trustworthy origins.
Scope: Training, validation, testing and operational data; labels; synthetic data; scraped or licensed data;
third-party datasets.
Core controls:
   Document origin, collection period, method, population, geography, language, labels, missingness,
    transformations and known biases.
   Test accuracy, completeness, consistency, timeliness, duplication, representativeness and construct
    validity.
   Examine historical and structural exclusion, proxy variables, underrepresented languages and
    populations, and measurement error.
   Keep separate training, validation and test partitions where methodologically required; prevent leakage
    and contamination.
   Do not infer that a dataset is unbiased merely because it is large or publicly accessible.
Required evidence and artefacts: dataset datasheet; data dictionary; quality assessment; sampling and
coverage statement; bias and limitation report; data access permissions.
Approval / completion test: Data quality is matched to intended context; limitations and gaps are quantified
where possible and accepted by a named owner before model training or deployment.
Dependencies: Streams 2, 4, 6, 12, 15 and 16.
Aligned references: [6], [8], [9], [10], [11], [18], [20], [21].

Stream 14. Model documentation and cards
Purpose: Maintain a clear, version-controlled technical and operational record for each model and material
component.
Scope: Model purpose, architecture at an appropriate disclosure level, training and evaluation, constraints,
use conditions and changes.
Core controls:
   Create a model card or equivalent record stating intended use, users, out-of-scope use, version, provider
    and owner.
   Document training/evaluation data provenance, methods, metrics, subgroup testing, known failures and
    uncertainty.
   Record dependencies, configuration, prompts or system instructions where material, integrations and
    safety constraints.
   Disclose external evaluations, limitations, conflicts and unresolved issues; update documentation on
    material changes.
   Link model documentation to the system register, risk assessment, release notes and monitoring records.


                                      Code 2 Version 8.0 • 3 December 2026 | Page 21
<PARSED TEXT FOR PAGE: 22 / 68>
                                                                CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


Required evidence and artefacts: model card; system card or technical dossier; evaluation report; version
and dependency register; release notes; known-issues register.
Approval / completion test: The operational team and independent reviewer can determine what the model
is intended to do, where it fails, what evidence supports it and which version is in use.
Dependencies: Streams 1, 7, 8, 12, 13, 15 and 22.
Aligned references: [8], [9], [10], [11], [19].

Stream 15. Evaluation and benchmarking
Purpose: Test whether systems meet context-specific performance, reliability, safety and usability
requirements.
Scope: Pre-deployment testing, pilot evaluation, subgroup performance, human factors, robustness and post-
deployment validation.
Core controls:
   Define measurable success, failure, harm and stop criteria before testing.
   Use fit-for-purpose datasets, representative local scenarios, independent test sets and domain expert
    review.
   Evaluate accuracy and task performance alongside calibration, robustness, latency, cost, accessibility,
    safety and human factors.
   Report subgroup results, confidence intervals or uncertainty, sample limitations and external-validity
    constraints where relevant.
   Test against baseline alternatives and repeat evaluation after material model, data, prompt or workflow
    changes.
Required evidence and artefacts: test protocol; benchmark rationale; evaluation dataset description; test
results; red-team report; pilot evaluation; release recommendation.
Approval / completion test: The system meets predeclared performance and risk thresholds in the actual or
defensibly simulated context; failures and uncertainties are documented and approved.
Dependencies: Streams 2, 8, 9, 13, 14, 16 and 17.
Aligned references: [7], [8], [9], [10], [11].

Stream 16. Bias and fairness testing
Purpose: Detect, explain and reduce unjustified disparities and exclusion across groups and contexts.
Scope: Data, model outputs, interface design, institutional processes and downstream effects.
Core controls:
   Identify relevant groups and dimensions of potential disadvantage using lawful, ethical and context-
    sensitive methods.
   Choose fairness criteria appropriate to the decision and explain trade-offs; avoid claiming one metric
    proves fairness.
   Test coverage, error rates, calibration, access, false positives/negatives, language performance and
    distribution of harms.
   Include intersectional and qualitative investigation where sample sizes and privacy permit; explain when
    measurement is not feasible.
   Provide mitigation, human review, affected-group consultation, monitoring and a route to challenge
    harmful outcomes.
Required evidence and artefacts: fairness impact assessment; subgroup test report; consultation record;
mitigation plan; ongoing disparity dashboard; challenge and remedy records.



                                     Code 2 Version 8.0 • 3 December 2026 | Page 22
<PARSED TEXT FOR PAGE: 23 / 68>
                                                                 CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


Approval / completion test: Material disparities are investigated and either mitigated or explicitly justified
through a documented, reviewable decision; unresolved severe harms block deployment.
Dependencies: Streams 2, 3, 5, 9, 13, 15 and 18.
Aligned references: [6], [7], [8], [11], [15], [17], [21].

Stream 17. Security and adversarial robustness
Purpose: Protect systems and data against malicious, accidental and adversarial compromise.
Scope: Model, prompts, APIs, software, plugins, data pipelines, infrastructure, credentials, logs and supply
chain.
Core controls:
   Conduct threat modelling for prompt injection, data poisoning, model extraction, sensitive-data leakage,
    malicious plugins, insecure APIs and supply-chain compromise.
   Apply identity and access management, least privilege, secrets management, encryption, patching, secure
    development and network controls.
   Test resistance to adversarial inputs, jailbreaks, exfiltration, unsafe tool actions and abuse of privileged
    workflows.
   Separate untrusted content from system instructions; constrain model permissions and validate tool calls
    and outputs.
   Maintain vulnerability disclosure, incident response, backup, recovery and security testing arrangements.
Required evidence and artefacts: threat model; security architecture; penetration and red-team test; access
review; vulnerability register; incident playbook; recovery test.
Approval / completion test: Critical vulnerabilities are closed or formally risk-accepted by an authorised
officer; system permissions and security tests match the approved risk class.
Dependencies: Streams 4, 6, 11, 12, 15, 19, 20 and 21.
Aligned references: [3], [8], [9], [10].

Stream 18. Human oversight and escalation
Purpose: Define when, how and by whom AI use is supervised, challenged, paused or referred for higher-
level review.
Scope: Operational decisions, incidents, rights requests, model failures, safety events and contested outputs.
Core controls:
   Create an escalation matrix with severity levels, decision owners, response times, stop authority and
    regulator/ethics referral triggers.
   Ensure affected individuals can request human reconsideration where the law or policy requires or
    where consequential errors arise.
   Train staff to recognise automation bias, discriminatory patterns, hallucination, unsafe outputs and out-
    of-scope use.
   Provide a pause, override or shutdown mechanism proportionate to risk and operational context.
   Track escalations through resolution and report recurrence patterns to governance bodies.
Required evidence and artefacts: oversight policy; escalation matrix; case review form; override and pause
records; complaints log; corrective-action log.
Approval / completion test: A simulated serious failure is escalated to a competent human with authority to
pause use, investigate, communicate and authorise restart only after conditions are met.
Dependencies: Streams 1, 2, 5, 7, 8, 9, 16 and 21.
Aligned references: [3], [7], [8], [11].



                                      Code 2 Version 8.0 • 3 December 2026 | Page 23
<PARSED TEXT FOR PAGE: 24 / 68>
                                                                CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



Stream 19. Procurement and vendor assessment
Purpose: Ensure purchased AI products and services meet institutional, legal, technical, ethical and exit
requirements.
Scope: Cloud AI, foundation models, SaaS, embedded systems, consultants, data providers, integrators and
subcontractors.
Core controls:
   Use risk-tiered due diligence covering provider identity, model/data provenance, security, privacy, bias,
    service performance and subcontracting.
   Contractually define purpose limits, data ownership, confidentiality, permitted reuse, retention/deletion,
    incident notification, audit cooperation and service changes.
   Assess cross-border processing, data location, transfer safeguards, IP, licensing, accessibility and legal
    jurisdiction.
   Require notice and review for material model updates, provider changes, new data uses and service
    termination.
   Secure export, migration, deletion evidence, continuity and exit support; avoid unmanageable vendor
    lock-in.
Required evidence and artefacts: procurement risk assessment; vendor due-diligence record; contract
clauses checklist; subprocessor list; service-level agreement; exit and deletion plan.
Approval / completion test: Procurement approval is withheld until risk, legal, data, security, commercial
and exit checks are completed and any critical terms are resolved.
Dependencies: Streams 1, 4, 6, 11, 12, 17, 20 and 24.
Aligned references: [3], [8], [10], [11], [12].

Stream 20. Deployment readiness and rollback
Purpose: Control the transition from development or pilot to live use and ensure safe withdrawal is possible.
Scope: Production deployment, phased release, user onboarding, integrations, configuration and rollback.
Core controls:
   Require a release dossier with approvals, test results, training, operational procedures, security and
    privacy controls, support and monitoring.
   Deploy through staged environments and limited pilots; define cohort, scope, duration and stop criteria.
   Confirm human fallback, business continuity, backup, rollback, vendor support and data recovery.
   Verify user-facing notices, accessibility, change communications and support channels.
   Prohibit production use where critical risks are unresolved or required approvals are missing.
Required evidence and artefacts: deployment readiness checklist; pilot report; release approval; rollback
test; operations manual; training record; support plan.
Approval / completion test: A controlled rollback or safe-stop test succeeds; operational owners, support
channels and monitoring are active before general release.
Dependencies: Streams 1, 2, 4, 9, 11, 15, 17, 18, 19 and 21.
Aligned references: [1], [8], [9], [10], [14].

Stream 21. Monitoring and incident response
Purpose: Detect changing conditions, failures, harms and security incidents and respond within defined
control times.
Scope: Technical performance, model drift, data changes, complaints, security events, rights impacts and
vendor changes.


                                     Code 2 Version 8.0 • 3 December 2026 | Page 24
<PARSED TEXT FOR PAGE: 25 / 68>
                                                                 CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


Core controls:
   Define ongoing indicators, thresholds, observation windows, reporting channels, alert ownership and
    review frequency.
   Monitor drift, error, bias, unusual outputs, abuse, user complaints, system latency, uptime, data quality
    and provider changes.
   Classify incidents by severity and impact; preserve evidence and notify responsible officers and regulators
    where required.
   Contain, investigate, remedy and communicate; suspend or roll back use when risk exceeds tolerance.
   Use post-incident reviews to update risk assessments, controls, training, contracts and model
    documentation.
Required evidence and artefacts: monitoring plan; dashboard and alerts; incident register; investigation
report; notification decision log; post-incident review; corrective action record.
Approval / completion test: An incident simulation demonstrates detection, escalation, containment,
evidence preservation, required notification assessment, remedy and controlled restart.
Dependencies: Streams 1, 2, 4, 15, 16, 17, 18, 20 and 22.
Aligned references: [3], [5], [7], [8], [9], [10].

Stream 22. Audit, logging and traceability
Purpose: Preserve sufficient records to reconstruct decisions, investigate errors and demonstrate
accountability.
Scope: Prompts, inputs, outputs, model versions, data lineage, human interventions, approvals, configuration,
incidents and changes.
Core controls:
   Define auditable events and minimum metadata while minimising personal data and avoiding
    unnecessary surveillance.
   Use tamper-resistant access-controlled logs with documented retention, access review and deletion rules.
   Link logs to system, model, dataset, version, operator, time, workflow and decision identifiers where
    lawful and proportionate.
   Provide independent audit access and reproducibility without exposing secrets, personal data or
    protected information unnecessarily.
   Review logging gaps, clock synchronisation, data integrity and access misuse.
Required evidence and artefacts: logging standard; event schema; log retention schedule; access log; audit
trail sample; independent audit report.
Approval / completion test: A sampled outcome can be reconstructed sufficiently to identify the
system/model version, inputs or their lawful references, relevant controls, human interventions and decision
path.
Dependencies: Streams 1, 4, 6, 7, 14, 20, 21 and 24.
Aligned references: [3], [7], [8], [10], [11], [16].

Stream 23. Environmental and social impact
Purpose: Assess and manage the distributional, cultural, labour, community and environmental
consequences of AI.
Scope: Energy, water, hardware, e-waste, employment, accessibility, language, cultural heritage, local
livelihoods and social cohesion.
Core controls:



                                      Code 2 Version 8.0 • 3 December 2026 | Page 25
<PARSED TEXT FOR PAGE: 26 / 68>
                                                                             CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


      Assess energy and water consumption, compute intensity, hardware lifecycle, e-waste and supply-chain
       impacts proportionately to scale.
      Identify effects on workers, students, local communities, cultural expression, indigenous/local knowledge
       and access to essential services.
      Assess whether benefits and burdens are distributed fairly across gender, disability, income, geography,
       language and other relevant dimensions.
      Consult affected groups early and at review points; record dissent and how feedback affected decisions.
      Consider lower-impact and non-AI alternatives, local capacity building and benefit-sharing.
Required evidence and artefacts: environmental impact note; social impact assessment; stakeholder
consultation report; sustainability metrics; mitigation and benefit plan.
Approval / completion test: Material social and environmental impacts are assessed and mitigated;
unresolved disproportionate harms are escalated before deployment or expansion.
Dependencies: Streams 2, 3, 10, 11, 16, 18 and 20.
Aligned references: [1], [6], [7], [11], [17].

Stream 24. Decommissioning and knowledge retention
Purpose: Retire systems safely while preserving required knowledge, accountability and lawful records.
Scope: End-of-life systems, replaced models, expired vendors, abandoned pilots, data stores, accounts and
integrations.
Core controls:
      Define retirement triggers such as end of purpose, unacceptable risk, obsolescence, vendor termination,
       legal change or failed monitoring.
      Stop new processing, revoke access and credentials, disable integrations and securely dispose of or
       archive data according to retention duties.
      Assess consequences for users and affected people; provide transition, alternative service and notice
       where appropriate.
      Preserve essential records, model documentation, audit trails, approvals and lessons learned for the
       defined retention period.
      Verify deletion or transfer, close contracts, update inventories and conduct a post-retirement review.
Required evidence and artefacts: decommissioning plan; retirement approval; access revocation record;
data deletion/transfer certificate; archive index; lessons-learned report.
Approval / completion test: The system is removed from active use, access is closed, data are handled
lawfully, dependent services are transitioned and the inventory is updated with retained records.
Dependencies: Streams 1, 4, 6, 19, 20, 21 and 22.
Aligned references: [3], [4], [8], [10].


Part V — New Code 2 operating provisions
Section 53 — Governance architecture and decision rights
Code 2 requires governance at three connected levels: strategic accountability, operational management and
independent assurance. The oversight body must be sufficiently multidisciplinary to challenge legal,
methodological, technical, educational and social assumptions.

    Decision class                                  Minimum decision authority              Required record

    Approve Code 2 charter, risk appetite and       Governing body or delegated executive
                                                                                            Approved charter, minutes and review date
    material policy                                 authority



                                                Code 2 Version 8.0 • 3 December 2026 | Page 26
<PARSED TEXT FOR PAGE: 27 / 68>
                                                                             CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



 Decision class                                 Minimum decision authority                     Required record

                                                Accountable executive with
 Approve high-risk use or accept residual                                                      Risk decision, conditions, rationale and
                                                legal/privacy/technical advice and
 high risk                                                                                     dissent
                                                independent challenge

 Approve research involving human               Competent research ethics committee            Approval / exemption, protocol and
 participants                                   under applicable rules                         conditions

                                                Controller’s authorised governance and
 Approve personal-data processing where
                                                privacy function; consult ODPC when            DPIA, lawful basis, consultation record
 required
                                                legally required

                                                System owner and technical/security
 Approve technical release                                                                     Release dossier and sign-offs
                                                authorities after evidence review

                                                Named accountable officer or incident          Pause decision, reason, scope and review
 Suspend or withdraw a system
                                                commander under emergency rules                trigger

                                                Accountable owner after technical,             Root cause, corrective action and restart
 Close an incident and restart service
                                                legal/privacy and domain review                approval




Section 54 — Research discovery, verification and source appraisal protocol
Every research task must record the research question, scope, inclusion/exclusion criteria, search date,
databases and repositories, search strings, language constraints, screening results and source limitations.
Discovery does not establish correctness. Verification checks identity, date, authority and authenticity.
Appraisal examines methodological quality and relevance.

 Source family                                  What to search                                 Minimum appraisal fields

                                                Official faculties, research centres,          Institution, department, author, date,
 Universities worldwide                         repositories, theses, journals, policy units   repository, research design, funding,
                                                and programme documents.                       relevance and limitations.

                                                National, university, public, specialist,      Catalogue record, edition, holdings/access,
 Libraries and library systems                  parliamentary and digital libraries;           provenance, completeness, rights and
                                                catalogues and digitised collections.          discoverability.

                                                Research councils, laboratories, think
                                                                                               Mandate, methods, funding, independence,
 Research institutes and centres                tanks, policy institutes and centres of
                                                                                               data, peer review and intended audience.
                                                excellence.

                                                Ministries, regulators, statistical offices,   Legal/policy status, definitions, coverage,
 Government and official databases              public datasets, laws, policy documents and    methodology, update cycle, licence and
                                                parliamentary sources.                         limitations.

                                                Advocacy organisations, community              Mission, funding, advocacy position,
 NGOs and civil society                         groups, professional associations and          sampling, transparency, affected-group
                                                development actors.                            representation and evidence base.

                                                Peer-reviewed journals, university presses,    Peer-review status, methods, sample,
 Scholarly publications                         scholarly books, preprints and indexing        analysis, data availability, conflicts, citation
                                                systems.                                       quality and retraction status.



A source appraisal score of 0–3 is recorded for authority, methodological rigour, relevance, currency,
transparency and limitations. Scores support judgement but do not replace it. A weak source may be retained
as evidence of stakeholder claims or historical context if labelled accurately; it must not be presented as
strong empirical confirmation.




                                            Code 2 Version 8.0 • 3 December 2026 | Page 27
<PARSED TEXT FOR PAGE: 28 / 68>
                                                                 CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



Section 55 — Research design and methodological justification
      Frame questions using the intended decision or knowledge gap. State the unit of analysis, population,
       context, time period and expected output.
      Choose qualitative, quantitative, mixed-method, experimental, quasi-experimental, design-science,
       participatory, legal-doctrinal, comparative or systematic review methods as appropriate.
      Justify sampling, sample size, case selection, instruments, measures, validity, reliability, trustworthiness,
       missing-data treatment and analytic approach.
      For AI evaluations, distinguish model-level testing from workflow-level evaluation and real-world impact
       evaluation.
      Predefine success criteria and material failure conditions where feasible; preserve protocol changes and
       reasons.
      Report uncertainty, non-response, selection effects, confounding, measurement error, dataset shift,
       external-validity limits and negative findings.
      Protect research participants and confidential data; obtain ethics approval and permissions where
       required before collection.

Section 56 — Curriculum, training and lesson-delivery standard
Any Code 2 learning or capacity-building programme must follow a structured curriculum map. Training
should distinguish foundational literacy from specialist competence and postgraduate research. Each topic
must be decomposed into subtopics, minitopics, measurable objectives, competencies, teaching methods,
practical exercises, assessment and aligned references.

    Lesson-plan element                                       Minimum requirement

                                                              Programme, course, topic, subtopic, level, duration, date,
    Lesson identity
                                                              facilitator and learner profile.

                                                              Prerequisite knowledge, diagnostic questions, misconceptions and
    Entry knowledge
                                                              access needs.

    Learning outcomes                                         Measurable cognitive, practical, affective and research outcomes.

                                                              Key concepts, definitions, models, controversies, local context and
    Content scope
                                                              boundaries.

                                                              Sequence with time allocation, facilitator actions, learner activity,
    Timed delivery
                                                              resources and checks for understanding.

                                                              Lecture, seminar, case study, practical lab, fieldwork, simulation,
    Learning methods
                                                              debate, project or peer review as appropriate.

                                                              Formative checks, applied task, rubric, feedback and summative
    Assessment
                                                              evidence.

                                                              Undergraduate core; advanced undergraduate;
    Differentiation                                           postgraduate/Master’s critical extension; doctoral research
                                                              direction.

                                                              References placed immediately after the subtopic they support;
    References
                                                              university and library resources aligned with objectives.

                                                              Learner feedback, outcome attainment, teaching reflection and
    Evaluation
                                                              revision record.




                                      Code 2 Version 8.0 • 3 December 2026 | Page 28
<PARSED TEXT FOR PAGE: 29 / 68>
                                                                          CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



Section 57 — Data governance, confidentiality and intellectual property
        Classify information as public, internal, confidential, sensitive personal data, research-restricted, security-
         sensitive or legally privileged, and define handling rules.
        Record data ownership, controller/processor roles, licence, provenance, collection authority, permitted
         uses and restrictions.
        Do not assume publicly accessible data are free of copyright, privacy, contractual or ethical restrictions.
        Assess intellectual property and copyright in training data, prompts, outputs, source materials and
         derivative works; preserve attribution and licences.
        Protect trade secrets, credentials and security details; do not place them in public models or unapproved
         services.
        Use de-identification or anonymisation where appropriate, but do not assume pseudonymised data are
         anonymous.

Section 58 — AI lifecycle and quality stage gates
    Gate                          Stage                               Minimum evidence to pass            Failure response

                                                                      Purpose, owner, non-AI
                                                                                                          Reject, redesign or request
    G0                            Idea and use-case intake            alternatives, context, affected
                                                                                                          further evidence.
                                                                      groups, initial risk screen.

                                                                      Method, source/data plan,
                                                                                                          Do not collect/use restricted
                                                                      legal/ethics screen, risk
    G1                            Research and design approval                                            data or begin high-risk
                                                                      assessment, stakeholder
                                                                                                          development.
                                                                      consultation plan.

                                                                      Provenance, permissions,
                                                                      quality tests, security, model      Quarantine unsuitable
    G2                            Data and model readiness
                                                                      documentation, privacy              data/model; remediate.
                                                                      controls.

                                                                      Predefined test results,
                                                                      fairness/safety review, human
    G3                            Testing and pilot approval                                              Limit pilot, retest or stop.
                                                                      oversight, fallback and incident
                                                                      plans.

                                                                      Complete dossier, required
                                                                      legal/ethics approvals, training,
    G4                            Deployment decision                                                     No production deployment.
                                                                      contracts, rollback, support and
                                                                      monitoring.

                                                                      Monitoring data, incidents,
                                                                                                          Restrict, pause, remediate or
    G5                            Operational review                  complaints, drift, changes,
                                                                                                          withdraw.
                                                                      periodic risk review and audit.

                                                                      Retirement decision, access
                                                                      revocation, data                    Keep controlled state until safe
    G6                            Retirement
                                                                      retention/deletion, service         retirement is verified.
                                                                      transition and archive.




Section 59 — Evaluation, independent assurance and continuous improvement
Code 2 assurance combines document review, interviews, observation, technical testing, sampling of cases,
data analysis, stakeholder feedback and independent review. No single technique is sufficient for high-impact
systems. Assurance must test whether controls operate in practice, not merely whether they exist on paper.

    Assurance dimension                        Questions                                      Examples of evidence

    Governance                                 Are roles active, decisions authorised and     Minutes, approvals, delegation records,



                                          Code 2 Version 8.0 • 3 December 2026 | Page 29
<PARSED TEXT FOR PAGE: 30 / 68>
                                                                   CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



    Assurance dimension                 Questions                                     Examples of evidence

                                        exceptions controlled?                        exception logs.

                                        Are applicable duties identified and rights   Legal register, DPIA, notices, rights
    Legal and rights
                                        safeguards working?                           requests, appeal outcomes.

                                        Are sources and models fit for purpose and    Data lineage, model cards, quality and
    Data and model
                                        traceable?                                    evaluation reports.

                                        Can people understand, challenge and          Usability tests, review records, override
    Human factors
                                        override outputs?                             analysis and user interviews.

                                        Does the system resist foreseeable failures   Red-team tests, vulnerability closure,
    Technical safety/security
                                        and attacks?                                  monitoring and incident records.

                                        Who benefits, who bears risks and are         Subgroup metrics, qualitative evidence,
    Impact and equity
                                        impacts changing?                             social/environmental measures.

                                        Can the system be safely stopped,             Rollback test, business continuity exercise,
    Operational resilience
                                        recovered or retired?                         decommissioning proof.




Section 60 — Procurement and third-party lifecycle assurance
Procurement must begin with a defined need and alternatives analysis, not a vendor demonstration. Vendors
must disclose material information needed to assess intended use, data processing, security, model updates,
service dependencies, intellectual-property terms and exit. Contractual allocation of responsibility does not
remove an institution’s own statutory or governance duties.

Section 61 — Complaints, incidents, redress and stakeholder participation
      Provide accessible channels to ask questions, report harm, request correction, challenge an outcome and
       seek human reconsideration.
      Use clear receipt, triage, investigation, remedy, appeal and closure steps with accountable owners and
       response targets.
      Protect complainants and whistle-blowers from retaliation, and collect only information necessary to
       investigate.
      In incidents, prioritise containment and safety; preserve evidence; assess legal notification duties;
       communicate honestly; remediate and review.
      Consult affected communities and representative groups when a system may change access to education,
       employment, public services, livelihoods or other material interests.

Section 62 — Monitoring indicators and performance review
    Indicator group                     Example measures                              Review frequency

                                        % systems inventoried; % with named
    Governance                          owner; overdue approvals; unresolved          Quarterly and after material change.
                                        exceptions.

                                        % material claims traceable; source
    Research/evidence                   verification rate; appraisal completeness;    Per project and quarterly portfolio review.
                                        review exceptions.

                                        DPIAs completed when required; rights
                                                                                      Monthly operational review; quarterly
    Privacy/rights                      requests; response timeliness; complaints
                                                                                      governance.
                                        and remedies.

                                        Task performance; subgroup error; drift;
    Technical quality                                                                 Continuous monitoring with risk-based
                                        uptime; critical vulnerabilities; rollback



                                    Code 2 Version 8.0 • 3 December 2026 | Page 30
<PARSED TEXT FOR PAGE: 31 / 68>
                                                                    CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



 Indicator group                         Example measures                               Review frequency

                                         readiness.                                     formal reviews.

                                         Human review rate; override reasons;
 Human oversight                         escalation response time; reviewer             Monthly or per use-case risk.
                                         competence.

                                         Access disparities; affected-group feedback;
 Impact/sustainability                                                                  At baseline, periodic review and expansion.
                                         compute/energy/water; workforce effects.

                                         Milestone delivery; budget variance;
 Implementation                          training attainment; corrective-action         Monthly programme review.
                                         closure.



Thresholds must be set by the accountable owner and approved for each use case. Code 2 does not prescribe
universal performance thresholds because suitable thresholds depend on the task, harms, population,
measurement method and legal context.

Section 63 — Implementation risk management and escalation
 Risk level                              Indicative condition                           Required action

                                         Credible risk of serious rights violation,     Stop or do not start; notify accountable
                                         unlawful processing, severe security           authority; obtain specialist/legal review;
 Critical
                                         compromise, unsafe consequential decision      consider regulator and affected-person
                                         or irreversible harm.                          notification duties.

                                         Material harm likely without further           No general release; time-bound mitigation,
 High                                    controls, significant group disparity, weak    independent review and documented
                                         oversight or critical evidence gap.            approval of any restricted pilot.

                                         Manageable harm with established               Proceed only with owner, controls,
 Moderate
                                         safeguards and active monitoring.              monitoring and review date.

                                         Limited foreseeable impact and reversible      Routine controls, documentation and
 Low
                                         consequences.                                  periodic review.



These bands are proposed internal governance categories, not a substitute for a statutory risk classification.
Any applicable legal or regulator-defined category takes precedence. Where uncertainty is high, escalate
rather than score down.

Provisional scoring method for initial triage
For consistent first-pass triage, rate likelihood and impact from 1 to 5 and multiply them (L × I). Record
separate scores for rights, privacy, safety, security, operational, social and environmental dimensions; do not
average away a severe rights or safety impact. The highest credible material dimension governs escalation.

 Score                                   Likelihood                                     Impact

                                         Rare: exceptional, with no known pathway       Negligible: minimal, readily reversible
 1
                                         in the assessed context.                       inconvenience or operational effect.

                                         Unlikely: plausible but not expected under     Minor: limited and readily remediable
 2
                                         normal controls.                               effect.

                                         Possible: credible pathway or evidence of      Moderate: material but bounded effect
 3
                                         occurrence in comparable contexts.             requiring planned intervention.

                                         Likely: expected to occur in some operating
                                                                                        Major: serious effect on rights, access,
 4                                       conditions or supported by relevant
                                                                                        safety, services or institutional operations.
                                         evidence.




                                     Code 2 Version 8.0 • 3 December 2026 | Page 31
<PARSED TEXT FOR PAGE: 32 / 68>
                                                                           CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



 Score                                          Likelihood                                     Impact

                                                Almost certain / recurrent: observed
                                                                                               Severe / catastrophic: serious, widespread,
 5                                              repeatedly or inherent in the design or
                                                                                               persistent or difficult-to-reverse harm.
                                                context.



Provisional internal bands: 1–4 low; 5–9 moderate; 10–16 high; 17–25 critical. These cut-offs are screening aids
only and must be calibrated during institutional piloting. A statutory DPIA trigger, prohibited practice,
credible severe harm or regulator direction overrides the numerical score and requires escalation.

Section 64 — Registers, templates and mandatory records
 Register / artefact                                                   Minimum fields

                                                                       ID; objective; work package; owner; status; dependencies;
 Master work and milestone register
                                                                       milestone; due date; evidence; reviewer; blockers.

                                                                       Source ID; title; author/institution; source family; provenance;
 Source register                                                       publication/update date; URL/repository; jurisdiction; verification
                                                                       status; appraisal; limitations; linked claim.

                                                                       Research question; databases; query strings; search date; filters;
 Research search log
                                                                       inclusion/exclusion; screened count; reasons; researcher.

                                                                       System ID; name; provider; purpose; users; impacted groups;
 AI system inventory                                                   owner; data; model/version; jurisdictions; risk class; lifecycle stage;
                                                                       approvals.

                                                                       Risk ID; hazard; affected group; cause; likelihood; severity;
 Risk and impact register
                                                                       exposure; reversibility; mitigation; residual risk; owner; due date.

                                                                       Dataset ID; source; provenance; permissions; personal-data
 Data register
                                                                       category; quality; access; lineage; retention; deletion.

                                                                       Gate; submission; evidence; reviewers; decision; conditions; date;
 Approval / gate register
                                                                       expiry; next review.

                                                                       Event ID; date; type; severity; affected persons; containment;
 Incident and complaint register
                                                                       notification assessment; remedy; root cause; closure.

                                                                       Change ID; old/new text or version; reason; impact; consultation;
 Change register
                                                                       approver; deployment date; verification.

                                                                       Role; required skills; learning pathway; training completed;
 Training and competency register
                                                                       assessment; competence gap; refresher date.

                                                                       Finding; risk; evidence; owner; action; deadline; validation;
 Audit and corrective action register
                                                                       closure decision.




Part VI — Implementation and validation roadmap
Section 65 — Phased implementation plan
 Phase                              Indicative period                  Work packages                        Exit evidence

                                                                       Appoint sponsor and
                                                                       programme lead; approve              Signed mandate; scope
 Phase 0 — Mandate and scope        Weeks 1–2                          scope; define institution and        statement; owner list; initial
                                                                       systems in scope; confirm legal      plan.
                                                                       review route.




                                          Code 2 Version 8.0 • 3 December 2026 | Page 32
<PARSED TEXT FOR PAGE: 33 / 68>
                                                                         CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



    Phase                           Indicative period                 Work packages                      Exit evidence

                                                                      Inventory systems and data;
                                                                      map vendors; identify affected     Validated inventory; baseline
    Phase 1 — Discovery and
                                    Weeks 3–6                         groups; collect policies; open     maturity assessment; gap
    baseline
                                                                      source, risk and change            register.
                                                                      registers.

                                                                      Classify systems; prioritise
    Phase 2 — Risk and control                                        high-risk uses; complete           Risk-ranked portfolio; approved
                                    Weeks 7–10
    design                                                            required DPIAs/ethics reviews;     control plans; gate conditions.
                                                                      map controls to the 24 streams.

                                                                      Select representative pilot;
                                                                      complete data/model tests; train
                                                                                                         Pilot report; independent
    Phase 3 — Pilot and assurance   Weeks 11–16                       operators; test human review,
                                                                                                         review; release or stop decision.
                                                                      security, rollback and incident
                                                                      response.

                                                                      Deploy only approved systems;
                                                                      activate monitoring; publish       Release dossiers; live
    Phase 4 — Controlled
                                    Weeks 17–24                       notices; open rights and           dashboards; support and
    deployment
                                                                      complaint channels; monitor        escalation evidence.
                                                                      outcomes.

                                                                      Audit controls; review metrics
                                                                      and complaints; reassess risks;    Quarterly assurance report;
    Phase 5 — Review and
                                    Quarterly thereafter              update training, contracts and     corrective-action closure;
    improvement
                                                                      documentation; retire systems      updated version register.
                                                                      where needed.



These are indicative planning windows, not promises about completion time. Actual duration depends on
portfolio size, legal review, procurement, technical complexity, data access, ethics processes, staffing and
consultation requirements.

Section 66 — Minimum readiness checklist for any AI deployment
      A named accountable owner and valid use-case statement exist.
      The system and provider are recorded in the AI inventory.
      Applicable laws, policies, contracts and jurisdictional requirements are identified.
      Risk classification and required impact assessments are complete.
      Data provenance, permissions, quality, privacy, security and retention are documented.
      Model selection and alternatives analysis are justified.
      Testing covers the intended context, relevant subgroups, known failure modes and human workflow.
      Human oversight, escalation, complaint, reconsideration and fallback paths are operational.
      Procurement terms, vendor dependencies, updates and exit provisions are approved.
      Users and operators are trained and informed; appropriate transparency notices are active.
      Monitoring, incident response, logs, rollback and continuity procedures have been tested.
      Residual risks are accepted by an authorised person and recorded with a review date.

Section 67 — Review cadence and institutional learning
    Review                                      Minimum cycle                                Focus

                                                                                             System performance, incidents, user
    Operational                                 Continuous / monthly depending on risk
                                                                                             feedback, drift, service changes.

                                                                                             Inventory, risk posture, exceptions,
    Governance portfolio                        Quarterly
                                                                                             approvals, capacity and corrective actions.




                                          Code 2 Version 8.0 • 3 December 2026 | Page 33
<PARSED TEXT FOR PAGE: 34 / 68>
                                                                    CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



    Review                               Minimum cycle                                Focus

                                                                                      Search coverage, source currency,
                                         At each milestone and annually for active
    Research and evidence                                                             reproducibility, evidence gaps and
                                         programmes
                                                                                      research priorities.

                                         At least quarterly and on legal/regulatory   New legislation, regulations, guidance,
    Policy and legal register
                                         change                                       standards and jurisdictional changes.

                                         Annually or after a major incident or        Purpose, scope, stream adequacy, metrics,
    Full framework review
                                         strategic change                             resourcing and version release.




Part VII — Kenya, East Africa, Africa and global alignment
Section 68 — Kenyan legal and policy baseline
The initial Kenyan baseline for Code 2 is the Data Protection Act, 2019, the Data Protection (General)
Regulations, 2021 and relevant ODPC guidance, together with the Kenya AI Strategy 2025–2030. The AI
Strategy identifies AI digital infrastructure, data and AI governance, and AI research, innovation and
commercialisation as core pillars. It is policy direction, not a substitute for legislation.
For higher-education settings, the CUE Universities Standards and Guidelines and the Commission’s academic
programme standards are relevant institutional benchmarks. A CUE page also publishes draft Universities
(General) Regulations 2026 and a regulatory impact statement for public consultation; the draft must be
treated as draft text unless its enactment and commencement are confirmed.

    Legal and regulatory monitoring note — 3 December 2026
    The CUE 2026 general regulations were published as draft instruments for consultation in the sources checked.
    This framework does not treat them as enacted law. The live legal register must verify final publication,
    commencement and amendments before reliance.




Section 69 — East African and African contextualisation
      Prioritise locally relevant evidence on connectivity, electricity reliability, language resources, public-
       sector capacity, education systems, labour markets, agriculture, health, financial inclusion and access to
       justice.
      Assess whether system performance generalises across urban/rural settings, counties, languages,
       disability contexts and different levels of digital access.
      Use African Union policy as regional strategic context; check domestic legal effect separately in each
       country.
      Build participatory links with universities, libraries, public institutions, research organisations, civil
       society and affected communities.
      Do not import external benchmark thresholds without local validation or a transparent transferability
       argument.




                                     Code 2 Version 8.0 • 3 December 2026 | Page 34
<PARSED TEXT FOR PAGE: 35 / 68>
                                                                           CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



Section 70 — International benchmarks and applicability caveats
 Instrument / benchmark                         What it contributes                          Status and use limitation

                                                Human dignity and rights, proportionality,
                                                                                             International recommendation; use as
 UNESCO Recommendation on the Ethics of         privacy, accountability, transparency,
                                                                                             ethical and policy guidance, not as a stand-
 AI (2021)                                      human oversight, sustainability and
                                                                                             alone domestic statute.
                                                inclusive governance.

                                                Africa-centric, development-oriented         Regional strategy endorsed by AU;
 African Union Continental AI Strategy
                                                approach; capability, risk mitigation,       domestic implementation and legal effect
 (2024)
                                                investment and cooperation.                  vary.

                                                Trustworthy AI, human rights,
                                                                                             Intergovernmental principles; benchmark,
 OECD AI Principles (updated 2024)              transparency, robustness, accountability
                                                                                             not a universal binding law.
                                                and policy cooperation.

                                                Continuous AI risk management through
 NIST AI RMF 1.0 (2023) and GenAI Profile                                                    Voluntary framework; NIST states AI RMF
                                                Govern, Map, Measure and Manage;
 (2024)                                                                                      1.0 is being revised. Monitor updates.
                                                additional generative AI risk profile.

                                                                                             Published international standard;
                                                Requirements for an organisational AI        certification and compliance claims require
 ISO/IEC 42001:2023
                                                management system.                           proper assessment and cannot be inferred
                                                                                             from alignment alone.

                                                                                             EU law; only apply where the
                                                Risk-based legal obligations for relevant    territorial/material scope is met. Monitor
 EU AI Act implementation schedule
                                                actors and systems within the Act’s scope.   subsequent amendments and
                                                                                             implementation dates.




Section 71 — Scholarly foundations and critical debates
Official strategies and standards establish policy and governance direction; peer-reviewed scholarship helps
test the assumptions behind them. Code 2 therefore requires both normative alignment and critical
engagement with empirical and theoretical literature.

 Debate / research contribution                 Critical synthesis                           Operational implication for Code 2

                                                Fairness cannot be reduced to a model        Assess the full decision system, including
                                                metric or isolated technical intervention.   policy, workflow, human actors, access and
 Fairness as a sociotechnical problem —
                                                Abstraction can hide institutional           downstream consequences; use technical
 Selbst et al. (2019) [15]
                                                processes, affected social actors and the    metrics as partial evidence, not a complete
                                                context in which decisions operate.          fairness verdict.

                                                Internal accountability requires lifecycle
                                                documentation and auditing; issues           Connect design records, approvals, testing,
 End-to-end algorithmic accountability —
                                                become difficult to trace when               release, monitoring and incident evidence
 Raji et al. (2020) [16]
                                                development and deployment decisions are     into one traceable audit trail.
                                                poorly recorded.

                                                Dataset documentation makes collection,      Use dataset datasheets and lineage records;
 Data documentation and provenance —
                                                composition, intended use and limitations    require provenance and quality review
 Gebru et al. (2021) [18]
                                                visible to dataset creators and users.       before training or reuse.

                                                Model cards make intended use, evaluation    Maintain versioned model cards and
 Model documentation — Mitchell et al.
                                                context and performance characteristics      subgroup evaluations; avoid claims beyond
 (2019) [19]
                                                visible, reducing unsuitable reuse.          tested use conditions.

                                                Harm can enter through data collection,
                                                                                             Use lifecycle impact assessment rather than
 Sources of harm across the lifecycle —         model development and deployment;
                                                                                             treating fairness or safety as a final pre-
 Suresh and Guttag (2021) [20]                  downstream impacts may arise from
                                                                                             release check only.
                                                earlier methodological decisions.




                                            Code 2 Version 8.0 • 3 December 2026 | Page 35
<PARSED TEXT FOR PAGE: 36 / 68>
                                                                       CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



 Debate / research contribution             Critical synthesis                           Operational implication for Code 2

                                            Interviews with 53 practitioners in India,
                                            East and West African countries and the      Invest in data stewardship, annotation
                                            United States documented how data            quality, local domain expertise and dataset
 Data cascades and under-valued data work
                                            problems can cascade into high-stakes        monitoring. Conduct Kenya-specific
 — Sambasivan et al. (2021) [21]
                                            system failures. The study is valuable       investigation rather than generalising the
                                            regional comparative evidence, not a         study’s prevalence figure to Kenya.
                                            nationally representative Kenya estimate.

                                            Decolonial theory asks how power,
                                                                                         Include epistemic justice, local knowledge,
                                            histories, cultural assumptions and whose
 Decolonial and contextual AI — Mohamed,                                                 language and community participation;
                                            knowledge counts shape AI development
 Png and Isaac (2020) [17]                                                               examine who defines the problem and who
                                            and use. It challenges universal designs
                                                                                         captures benefits.
                                            that disregard local contexts.



Research synthesis and unresolved questions. The literature points to a tension between standardised
technical assurance and context-specific social legitimacy. Code 2 resolves this not by rejecting technical
measurement, but by joining it to institutional, legal, participatory and longitudinal evidence. Priority local
research should test how these controls work in Kenyan universities, public services, agriculture, health,
finance and community settings; compare outcomes across languages and counties; and investigate data,
compute and power asymmetries. The presence or absence of local studies must be established through a
recorded systematic search before any claim is made.


Part VIII — Source register and aligned references
The following source register records the principal external sources checked for this development release.
They are not exhaustive. Each must be rechecked for current status, amendments, publication updates and
jurisdictional relevance when Code 2 is adopted or applied to a specific system.
[1] Ministry of Information, Communications and the Digital Economy, Kenya. Kenya AI Strategy 2025–
2030. Official strategy document (2025). National policy; Kenya. Core pillars and governance objectives.
https://www.ict.go.ke/sites/default/files/2025-03/Kenya%20AI%20Strategy%202025%20-%202030.pdf
[2] Ministry of Information, Communications and the Digital Economy, Kenya. Kenya National AI
Strategy 2025–2030 Implementation Roadmap. Implementation roadmap; national policy implementation
context. https://www.ict.go.ke/sites/default/files/2025-12/Kenya%20National%20AI%20Strategy%202025-
2030%20Implementation%20Roadmap.pdf
[3] Republic of Kenya. Data Protection Act, No. 24 of 2019. Kenya Law. Binding Kenyan statute. Particularly
Sections 31 and 35, and relevant data protection principles. https://kenyalaw.org/akn/ke/act/2019/24/
[4] Republic of Kenya. Data Protection (General) Regulations, 2021. Kenya Subsidiary Legislation.
Binding subsidiary legislation; includes DPIA-related requirements and examples of high-risk processing.
https://www.odpc.go.ke/wp-content/uploads/2024/03/THE-DATA-PROTECTION-GENERAL-REGULATIONS-2021-
1.pdf
[5] Office of the Data Protection Commissioner, Kenya. Guidance Note on Data Protection Impact
Assessment. Regulatory guidance; clarifies DPIA approach and high-risk processing considerations.
https://www.odpc.go.ke/wp-content/uploads/2024/02/ODPC-Guidance-Note-on-Data-Protection-Impact-
assessment-1.pdf
[6] African Union. Continental Artificial Intelligence Strategy. July 2024. Regional strategy; five focus areas
and fifteen policy recommendations. https://au.int/en/documents/20240809/continental-artificial-intelligence-
strategy




                                        Code 2 Version 8.0 • 3 December 2026 | Page 36
<PARSED TEXT FOR PAGE: 37 / 68>
                                                               CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


[7] UNESCO. Recommendation on the Ethics of Artificial Intelligence. Adopted 2021. International
recommendation; human-rights-based ethical framework.
https://www.unesco.org/ethics-ai/en/recommendation
[8] National Institute of Standards and Technology. Artificial Intelligence Risk Management Framework
(AI RMF 1.0). NIST AI 100-1, 2023. Voluntary risk-management framework; Govern, Map, Measure and
Manage. https://www.nist.gov/itl/ai-risk-management-framework
[9] Autio, C. et al. (2024). Artificial Intelligence Risk Management Framework: Generative Artificial
Intelligence Profile. NIST AI 600-1. Generative AI risk profile; companion to NIST AI RMF.
https://doi.org/10.6028/NIST.AI.600-1
[10] International Organization for Standardization / International Electrotechnical Commission.
ISO/IEC 42001:2023 — Artificial intelligence management system. Published international management-
system standard. https://www.iso.org/standard/42001
[11] OECD. OECD AI Principles, updated 2024. Intergovernmental principles; updated for general-purpose and
generative AI risks. https://www.oecd.org/en/about/news/press-releases/2024/05/oecd-updates-ai-principles-to-
stay-abreast-of-rapid-technological-developments.html
[12] Commission for University Education, Kenya. Universities Standards and Guidelines, including
Information Resources and ICT Resources standards. Higher-education standards and institutional
benchmark; verify current versions. https://www.cue.or.ke/index.php?Itemid=238&download=7%3Auniversity-
standards-guidelines&id=8%3Auniversity-standards-guidelines&option=com_phocadownload&view=category
[13] Commission for University Education, Kenya. Draft Universities (General) Regulations 2026 and
Regulatory Impact Statement; public consultation notice. Draft material, not treated as enacted law in this
release. https://www.cue.or.ke/index.php?Itemid=187&id=95%3Apublic-notice-and-draft-university-
regulations-2026&option=com_phocadownload&view=category
[14] European Commission. AI Act Service Desk: Timeline for Implementation of the EU AI Act.
Jurisdiction-specific legal timeline; recheck amendments and applicability before relying on dates. https://ai-act-
service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act
[15] Selbst, A. D., Boyd, D., Friedler, S. A., Venkatasubramanian, S. and Vertesi, J. (2019). Fairness and
Abstraction in Sociotechnical Systems. Proceedings of FAT* 2019, 59–68. Peer-reviewed conference paper;
sociotechnical critique of fairness abstraction. https://doi.org/10.1145/3287560.3287598
[16] Raji, I. D. et al. (2020). Closing the AI Accountability Gap: Defining an End-to-End Framework for
Internal Algorithmic Auditing. Proceedings of FAT* 2020, 33–44. Peer-reviewed open-access conference
paper; end-to-end internal algorithmic auditing. https://doi.org/10.1145/3351095.3372873
[17] Mohamed, S., Png, M.-T. and Isaac, W. (2020). Decolonial AI: Decolonial Theory as Sociotechnical
Foresight in Artificial Intelligence. Philosophy & Technology, 33, 659–684. Peer-reviewed scholarly article;
coloniality, power and contextual AI. https://doi.org/10.1007/s13347-020-00405-8
[18] Gebru, T. et al. (2021). Datasheets for Datasets. Communications of the ACM, 64(12), 86–92. Peer-
reviewed scholarly article; dataset motivation, composition, collection and use documentation.
https://doi.org/10.1145/3458723
[19] Mitchell, M. et al. (2019). Model Cards for Model Reporting. Proceedings of FAT* 2019, 220–229. Peer-
reviewed conference paper; model reporting and intended-use disclosure.
https://doi.org/10.1145/3287560.3287596
[20] Suresh, H. and Guttag, J. (2021). A Framework for Understanding Sources of Harm throughout the
Machine Learning Life Cycle. EAAMO 2021. Peer-reviewed conference paper; harm pathways across data,
development and deployment. https://doi.org/10.1145/3465416.3483305



                                    Code 2 Version 8.0 • 3 December 2026 | Page 37
<PARSED TEXT FOR PAGE: 38 / 68>
                                                                               CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


[21] Sambasivan, N. et al. (2021). “Everyone wants to do the model work, not the data work”: Data
Cascades in High-Stakes AI. Proceedings of CHI 2021. Peer-reviewed empirical study with interviews in India,
East and West Africa and the United States; use as comparative evidence, not as a Kenya-representative estimate.
https://doi.org/10.1145/3411764.3445518


Part IX — Outstanding verification and research agenda
Section 72 — Historical archive recovery
      Retrieve the original detailed text for Sections 1–47 from earlier Code 2 versions or source documents,
       especially itemised Sections 16–23, 24–35 and 36–47.
      Compare recovered sections against this Version 7 release to identify duplication, contradiction, omissions
       and dependencies.
      Create a section-level crosswalk showing original wording, current wording, status, changes and evidence
       of approval.
      Do not mark historical recovery complete until the source files and comparison records are logged.

Section 73 — Priority research questions
Suggested applied case contexts for research and training (not claims that these incidents have occurred):
university admissions, student assessment and academic integrity; scholarship or financial-aid allocation;
clinical decision support; agricultural extension and crop advisory systems; county-level service delivery;
climate and flood-risk communication; conservation monitoring; credit and insurance assessment; and local-
language public information systems.
      How do Kenyan universities currently inventory, procure, govern and monitor AI systems across
       teaching, assessment, research and administration?
      What locally validated approaches can measure fairness and performance across Kenyan languages,
       disability contexts, counties and connectivity conditions?
      What institutional capacity, compute, library, repository and data-governance constraints shape
       responsible AI adoption in East African universities?
      How are students, staff and communities informed of AI use and enabled to challenge consequential AI-
       assisted decisions?
      What are the actual environmental and lifecycle costs of AI infrastructure in Kenyan institutional
       settings?
      Which controls are consistently implemented by vendors and which remain unverifiable without
       contractual, technical or independent audit access?

Section 74 — Evidence gaps and safeguards
    Gap to resolve                                  Why material                               Required follow-up

    No detailed source archive for Sections 16–     Historical continuity and exact section-   Recover prior working files; build source-
    47 in uploaded file                             level preservation cannot be assured.      to-version crosswalk.

                                                    Cannot identify live risk exposure or      Conduct controlled discovery with
    No institution-specific system inventory
                                                    owners.                                    institutional authority.

    No local pilot or independent technical         Control design has not been empirically    Pilot selected low/moderate risk use cases,
    testing                                         validated.                                 then test high-risk controls separately.

                                                    Applicability varies by data, purpose,     Obtain legal/privacy review before
    No current legal opinion on each use case
                                                    institution, users and jurisdiction.       adoption or deployment.

    No costed resourcing baseline                   Implementation may exceed capacity.        Prepare budget, roles, procurement and




                                                Code 2 Version 8.0 • 3 December 2026 | Page 38
<PARSED TEXT FOR PAGE: 39 / 68>
                                                                     CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



Gap to resolve                              Why material                              Required follow-up

                                                                                      staged scope.

                                                                                      Consult affected learners, staff, researchers,
No formal stakeholder consultation under    The framework draft has not been
                                                                                      regulators and communities as
this release                                institutionally deliberated.
                                                                                      appropriate.




Part X — Version, change and approval record
Section 75 — Version history
Version                                     Date                                      Record

                                                                                      Original cumulative architecture,
                                                                                      summarised in the uploaded baseline.
Versions 1–5                                Before 2 December 2026
                                                                                      Detailed texts are not fully preserved in
                                                                                      the uploaded DOCX.

                                                                                      Baseline release containing Sections 1–
                                                                                      52, including Sections 48–52 and the 24-
Version 6                                   2 December 2026
                                                                                      stream scaffold. Uploaded file contains
                                                                                      duplication and truncated text.

                                                                                      Code 2 identity established; Code 001
                                                                                      applied as development method;
                                                                                      baseline audit completed; historical gaps
                                                                                      disclosed; 24 AI streams operationally
Version 7                                   3 December 2026
                                                                                      specified; Sections 53–77 added;
                                                                                      implementation, research and assurance
                                                                                      controls expanded; current source
                                                                                      register added.

Version 8.0                                 3 December 2026                           Advanced AI and emerging-
                                                                                      technology technical architecture;
                                                                                      space-signal analysis, DSP, RF and
                                                                                      spectrum science, satellite/deep-
                                                                                      space communications, telemetry
                                                                                      AI, radio science, SAR, optical
                                                                                      links, GNSS/PNT, radio astronomy,
                                                                                      advanced labs, validation and
                                                                                      technical extensions across all 24
                                                                                      streams.



Section 76 — Version 7 change register
Change ID                        Change                          Reason                           Status

                                 Separate Code 2 identity from   Prevent framework and archive
C2-V7-001                                                                                         Applied
                                 Code 001.                       conflation.

                                 Clean duplicate and obsolete
                                                                 Improve document integrity       Applied; source retained as
C2-V7-002                        document artefacts in the
                                                                 and navigation.                  audit baseline
                                 developed copy.

C2-V7-003                        Add source integrity and        Prevent fabricated               Applied




                                       Code 2 Version 8.0 • 3 December 2026 | Page 39
<PARSED TEXT FOR PAGE: 40 / 68>
                                                 CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



Change ID   Change                            Reason                           Status

                                              reconstruction of missing
            historical archive limitations.
                                              sections.

            Expand all 24 Section 43
                                              Complete the scaffold recorded   Drafted; institution-level
C2-V7-004   streams into operational
                                              in Version 6.                    validation required
            specifications.

            Add governance, research,
                                              Apply Code 001 methods to
C2-V7-005   methodology, lesson design,                                        Drafted
                                              operationalise Code 2.
            data and lifecycle controls.

            Add Kenya/Africa/global
                                              Improve legal accuracy and       Sources checked on 3 December
C2-V7-006   normative hierarchy and
                                              contextual transferability.      2026; recheck at adoption
            source register.

            Add implementation roadmap,
                                                                               Drafted; needs local costing and
C2-V7-007   KPIs, registers and readiness     Make execution measurable.
                                                                               approval
            checklist.

C2-V8-001   Add Sections 79–111 for           Set a deeper technical           Drafted; requires
            advanced signal and               target spanning signal           institutional review and
            space-system AI                   physics, DSP,                    resourcing
            capability.                       communications,
                                              telemetry, remote
                                              sensing and AI.
C2-V8-002   Add technical extensions          Connect governance               Drafted
            for each of the 24 AI             controls to signal-
            streams.                          engineering and space-
                                              system evidence.
C2-V8-003   Add laboratory,                   Create a practical               Drafted; equipment and
            benchmark, project and            pathway from                     data access not yet
            doctoral research                 simulation to                    established
            programme.                        independently validated
                                              research.
C2-V8-004   Add technical standards,          Strengthen technical             Sources checked 3
            public datasets and               traceability and                 December 2026; recheck
            mathematical reference            advanced study depth.            before use
            annex.




                   Code 2 Version 8.0 • 3 December 2026 | Page 40
<PARSED TEXT FOR PAGE: 41 / 68>
                                                                   CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



Section 77 — Approval and adoption record
This version is ready for structured review, not automatic institutional adoption. Before adoption, the
responsible institution should identify the approving authority, complete local legal and privacy review,
consult affected stakeholders, allocate resources, approve the risk classification approach, appoint owners
and set implementation dates. Record approval below only when it has actually occurred.

 Approval field                                                 Record

 Sponsoring institution / unit                                  To be completed by adopting institution

 Executive sponsor                                              To be appointed

 Code 2 programme lead                                          To be appointed

 Legal / privacy reviewer                                       To be appointed

 Technical / security reviewer                                  To be appointed

 Stakeholder consultation completed                             Not yet evidenced

 Approval body and decision reference                           Not yet approved

 Approval date and effective date                               To be completed

 Next scheduled review                                          Set by adopting authority



 Code 2 Version 8.0 conclusion
 Code 2 now has operational specifications for all 24 governance streams and their technical extensions,
 with a dedicated pathway into advanced signal analysis, satellite and deep-space systems, radio science,
 telemetry AI, optical communications, remote sensing and reproducible research. The next maturity step
 is institutional review, technical staffing, facility planning, data permissions, controlled testing and
 independent validation.




Section 78 — Completeness, adoption and release conditions
Code 2 Version 7.1 was complete for its stated scope as a developed working framework for the scope stated in
this release: it contains the operating architecture, 24 AI stream specifications, governance and research
controls, implementation roadmap, source register, and change and approval records. It is not complete as a
historical reconstruction of every earlier Code 2 section because the uploaded Version 6 does not contain the
full detailed text of Sections 16–47. That archive-recovery task remains open under Section 72. Version 8.0
extends the framework with a dedicated advanced AI and space-signal analysis capability architecture
(Sections 79–117 and associated technical stream extensions). This remains a development framework, not an
operational facility or mission certification.
Before institutional adoption, the adopting body must: (1) identify the legal entity and approving authority; (2)
appoint accountable owners and reviewers; (3) complete jurisdiction-specific legal, privacy, cybersecurity,
research-ethics and procurement reviews; (4) inventory relevant systems and use cases; (5) consult affected
stakeholders; (6) allocate resources; (7) pilot controls and calibrate thresholds; (8) independently assess
implementation evidence; and (9) approve a controlled release with signed change and version records.
Release status: developed working framework; ready for structured review and piloting; not yet
independently validated, institutionally adopted, or certified as legally compliant.




                                        Code 2 Version 8.0 • 3 December 2026 | Page 41
<PARSED TEXT FOR PAGE: 42 / 68>
                                                               CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



PART XI — ADVANCED AI, EMERGING TECHNOLOGIES AND SPACE-
SIGNAL ANALYSIS CAPABILITY ARCHITECTURE
Status: newly developed technical expansion in Code 2 Version 8.0. It supplements, rather than replaces, the
original 24 governance streams and Sections 1–78. It establishes a research, education, engineering and
assurance architecture from signal acquisition to validated analytical decision-support.
Interpretation of “space-signal analysis level”: advanced capability to understand, model, measure, process
and scientifically interpret authorised, public, synthetic or institutionally approved signals and telemetry
associated with satellite systems, deep-space links, remote sensing, navigation, radar, optical communications
and radio astronomy. This includes advanced mathematics, signal processing, AI, systems engineering,
uncertainty analysis and independent validation. It does not authorise interception of private
communications, access to restricted spacecraft links, unauthorised transmission, jamming, spoofing,
interference, command injection or circumvention of encryption.

Section 79 — Technical mission, purpose and intended capability
Code 2 shall support a technically serious programme in which AI is not limited to text generation or
administrative automation. The programme shall cover the mathematical, physical, computational and
engineering foundations required to analyse complex signals, time series, imagery, telemetry and sensor
streams; construct AI systems; evaluate uncertainty; and establish whether a result is scientifically and
operationally defensible.
Core capability domains: digital signal processing; RF and spectrum measurement; satellite and deep-space
communications; telemetry, tracking and command systems; radio science; antenna arrays and
interferometry; radar and SAR; optical and laser communications; Earth observation; GNSS/PNT integrity;
radio astronomy; anomaly detection; edge AI; simulation and digital twins; secure data engineering; and AI
assurance.
Target output: a competent research and engineering capability that can reproduce analyses on approved
datasets, design controlled experiments, benchmark models, document limitations and produce evidence
suitable for peer review and technical review. Operational use in a live mission requires separate system,
spectrum, safety, security and mission-authority approval.
Non-claim: the framework does not itself provide a radio telescope, satellite ground station, antenna array,
flight-qualified software, spectrum licence, telemetry entitlement, mission partnership or access to
classified/proprietary data.

Section 80 — Capability maturity model for space-signal and AI work
No project may describe itself as “space-grade”, “mission-ready” or “operational” merely because it uses
advanced algorithms. Capability must be demonstrated against progressively stronger evidence gates.
                                                            Minimum demonstrated
 Level                       Name                                                           Evidence required
                                                            capability
                                                            Conceptual understanding of
                                                                                            Learning record; concept
 L0                          Awareness                      AI, signal types, systems and
                                                                                            map; source register.
                                                            safety boundaries.
                                                            Reproducible analysis of
                                                                                            Versioned notebooks/code;
                                                            textbook, synthetic or public
 L1                          Computational foundations                                      unit tests; documented
                                                            datasets; baseline DSP and
                                                                                            assumptions.
                                                            ML workflows.
                                                            Calibrated test equipment or    Calibration records; test
 L2                          Controlled laboratory          validated simulation;           protocol; uncertainty budget;
                                                            repeatable measurements;        repeatability report.


                                    Code 2 Version 8.0 • 3 December 2026 | Page 42
<PARSED TEXT FOR PAGE: 43 / 68>
                                                                    CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


                                                                 Minimum demonstrated
    Level                         Name                                                            Evidence required
                                                                 capability
                                                                 known test signals.
                                                                 Benchmark comparisons,
                                                                                                  Peer/independent review;
                                  Independent research           independent test sets,
    L3                                                                                            reproducible package;
                                  validation                     ablation studies, uncertainty
                                                                                                  data/model cards.
                                                                 and failure analysis.
                                                                 Integration into a controlled
                                                                 environment under an             Safety case; security review;
    L4                            Authorised pilot environment   authorised operator, with        integration test; pilot
                                                                 human supervision, rollback      approval; incident drills.
                                                                 and monitoring.
                                                                 Flight/mission-specific
                                                                 qualification, system            Formal mission acceptance;
                                  Mission-authorised             assurance, operational           configuration baseline;
    L5
                                  operational capability         approvals and demonstrated       operational safety case;
                                                                 reliability appropriate to the   regulator/mission approvals.
                                                                 mission.



Code 2 is a framework and development roadmap. It does not claim that the user, institution or document has
attained any maturity level. Each capability must be rated individually; one laboratory result does not confer
mission readiness on the entire programme.

Section 81 — Advanced mathematical, scientific and computational foundations
Advanced signal analysis requires mathematical fluency and physical interpretation. Training and research
must not jump directly to neural networks without establishing the signal model and measurement
assumptions.

81.1 Mathematics and statistics
        Linear algebra: vector spaces, complex-valued vectors and matrices, eigenvalues/eigenvectors, singular-
         value decomposition, matrix conditioning, covariance matrices and matrix factorizations.
        Calculus and differential equations: continuous-time system models, differential equations, numerical
         integration, stability and approximation error.
        Complex analysis and phasors: complex exponentials, amplitude/phase representation, analytic signals,
         quadrature components and complex baseband representations.
        Probability and stochastic processes: random variables, distributions, conditional probability, expectation,
         covariance, stationary and non-stationary processes, random walks and point processes.
        Estimation and inference: least squares, maximum likelihood, Bayesian inference, Kalman filtering,
         particle filtering, confidence intervals, hypothesis tests and multiple-comparison control.
        Information theory: entropy, mutual information, channel capacity, coding gain, information loss and
         rate-distortion concepts.
        Numerical methods and optimisation: gradient methods, constrained optimisation, regularisation,
         numerical stability, Monte Carlo simulation and sensitivity analysis.
        Geometric and orbital foundations: coordinate frames, time systems, reference frames, Doppler geometry,
         orbit-state uncertainty and geospatial transformations where relevant.

81.2 Competency tests
        Derive and explain the sampling requirements for a stated band-limited measurement, including practical
         guard bands and anti-alias filtering.
        Quantify measurement uncertainty and propagate calibration, timing, quantisation and estimator
         uncertainty into a reported result.



                                         Code 2 Version 8.0 • 3 December 2026 | Page 43
<PARSED TEXT FOR PAGE: 44 / 68>
                                                                  CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


      Demonstrate when assumptions such as stationarity, Gaussian noise, linearity or independent samples are
       violated and explain the consequence.
      Compare analytical, numerical and learned estimators against a known synthetic truth and a separate
       public or independently generated test dataset.

Section 82 — End-to-end authorised signal-to-decision architecture
Every advanced project must describe the complete chain. A model output detached from the measurement
chain is not sufficient evidence.
    Layer                                Engineering question                       Required record
                                         What physical or operational question is   Use case; measurable hypothesis;
    Mission/question definition
                                         being measured?                            authorised data basis.
                                         What instrument generated the data         Sensor/receiver metadata; permission;
    Source and sensor
                                         and under what conditions?                 instrument configuration.
                                         How were samples captured, clocked         Sampling rate; time standard;
    Acquisition and timing
                                         and synchronised?                          timestamp quality; capture conditions.
                                         What offsets, gain, phase, noise and       Calibration reference; correction record;
    Calibration and quality
                                         uncertainty affect the data?               uncertainty budget.
                                         Which filters, transformations, masks      Versioned pipeline; parameters;
    Pre-processing
                                         and quality exclusions were applied?       exclusion log.
                                         Which time, frequency, time-frequency,
                                                                                    Feature specification; unit tests; physical
    Signal representation                spatial or feature representation is
                                                                                    interpretation.
                                         used?
                                         What model or estimator is used and        Baseline; model card; training and
    AI/statistical inference
                                         why?                                       validation record.
                                         What does the result mean and who is       Confidence/uncertainty; human review;
    Decision and human review
                                         authorised to act?                         action boundary.
                                         Can the outcome be reproduced and          Logs; immutable identifiers; retained
    Monitoring and archive
                                         audited?                                   artefacts; review record.




Section 83 — Signal acquisition, instrumentation and metrology
This section applies to laboratory receivers, scientific instruments, public mission datasets and authorised
telemetry feeds. Projects must identify whether their data are raw analogue measurements, digitised samples,
decoded public products, engineering telemetry, images or derived features.
      Instrument chain: antenna or sensor; feed and pre-selector; low-noise amplifier or optical front end;
       filtering; frequency conversion where applicable; gain control; analogue-to-digital conversion; clock and
       trigger; storage and metadata.
      Metrology: gain/linearity; noise figure or equivalent sensitivity; dynamic range; bandwidth; phase
       response; group delay; quantisation; temperature drift; clock stability; saturation and spurious responses.
      Timing: record the time scale and epoch; clock source; synchronisation method; drift; latency;
       uncertainty; leap-second handling where applicable; and conversion history.
      Calibration: use traceable references where available; preserve calibration dates, configuration,
       uncertainty and environmental conditions; recalibrate after instrument changes or evidence of drift.
      Data integrity: distinguish raw immutable captures from corrected, filtered, resampled, compressed or
       model-ready derivatives. Never overwrite the raw source.
Acceptance: the measurement chain and calibration status are sufficiently documented that an independent
analyst can determine what the recorded numbers represent and what uncertainties remain.




                                     Code 2 Version 8.0 • 3 December 2026 | Page 44
<PARSED TEXT FOR PAGE: 45 / 68>
                                                                CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



Section 84 — Signal theory and advanced digital signal processing
The technical programme shall teach both continuous-time and discrete-time models, including the practical
difference between a physical waveform and a sampled numerical record.

84.1 Core signal classes
   Deterministic and stochastic signals; periodic, quasi-periodic, transient and burst signals.
   Continuous-time, discrete-time, sampled and quantised signals.
   Real-valued and complex-valued signals; in-phase/quadrature (I/Q) representation.
   Stationary, cyclostationary and non-stationary processes.
   Narrowband, wideband, baseband and passband representations.
   Scalar time series, multichannel sensor arrays, images, point clouds and event streams.

84.2 Required analysis methods
   Time-domain analysis: mean, variance, higher moments, autocorrelation, cross-correlation, impulse
    response and transient morphology.
   Frequency-domain analysis: discrete Fourier transform and FFT; power spectral density; windowing;
    spectral leakage; resolution bandwidth; zero-padding limits; harmonic and sideband analysis.
   Time-frequency analysis: short-time Fourier transform, spectrograms, wavelet transforms and multi-
    resolution representations for transient and non-stationary signals.
   Filtering: finite- and infinite-impulse-response filters, anti-alias filters, matched filters, adaptive filtering
    and robust filtering. Filter design must include stability, phase distortion and transient effects.
   Synchronisation and estimation: frequency/phase offset estimation, timing offset, clock drift, Doppler
    estimation and uncertainty quantification using approved known signals or public data.
   Multi-channel analysis: cross-spectral density, coherence, covariance structure, array calibration and
    sensor fusion.
   Event detection: change-point detection, thresholding with calibrated false-alarm rates, likelihood-ratio
    approaches and learned detectors.
Mathematical minimum: students and researchers must be able to explain the Fourier transform and its
discrete implementation, sampling and aliasing, the time-frequency trade-off, filter effects, estimator bias and
variance, and the physical meaning of spectral peaks.

Section 85 — RF measurement, spectrum science and regulatory context
RF and spectrum analysis shall be conducted only under applicable law, licence, observatory rules and
source-owner permissions. The ITU Radio Regulations, 2024 edition, form the international regulatory
baseline for radio services, frequency allocation and satellite-orbit use; national licensing and jurisdiction-
specific rules must also be checked [26].
   Characterise centre frequency, occupied bandwidth, spectral density, dynamic range, harmonics, spurious
    emissions, phase noise and measurement uncertainty using calibrated instruments or approved datasets.
   Distinguish receiver noise, instrument artefacts, local laboratory emissions, environmental interference
    and source-signal characteristics; do not label a signal as anomalous before ruling out instrument faults.
   Assess frequency references, reference-clock stability, frequency accuracy, resolution bandwidth, video
    bandwidth, detector mode and antenna/cable losses.
   Use shielded or conducted laboratory test arrangements for generated signals unless a valid transmission
    authorisation and approved site plan exist.
   Maintain a spectrum-compliance record, including band, jurisdiction, service, licensing status, emission
    limits, test configuration and authorisation.
Boundary: Code 2 does not direct users to monitor private communications, identify unlicensed private users,
intercept protected traffic, defeat access controls or transmit into operational satellite or navigation bands.


                                     Code 2 Version 8.0 • 3 December 2026 | Page 45
<PARSED TEXT FOR PAGE: 46 / 68>
                                                              CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



Section 86 — Satellite and space communications engineering
The programme shall include the physical and protocol layers of space communications and shall distinguish
uplink, downlink, crosslink, ground network, user link and optical link. CCSDS publications provide the
principal international technical standards family for interoperable space data systems. The active catalogue
includes the AOS Space Data Link Protocol (CCSDS 732.0-B-5, October 2025), Unified Space Data Link Protocol
(CCSDS 732.1-B-3, June 2024) and a non-coherent optical communications physical-layer standard (CCSDS
141.0-B-2, March 2026) [22–25].
   Link engineering: identify the mission geometry and authorised link assumptions; calculate free-space
    path loss, antenna gains, system temperature, noise power, received power, C/N0, Eb/N0 and link margin
    using published or simulated parameters.
   Channel effects: path loss, atmospheric attenuation, rain fade where relevant, scintillation, polarisation
    mismatch, pointing loss, thermal noise, phase noise, Doppler dynamics and propagation delay.
   Waveform concepts: modulation, symbol timing, coding, framing, synchronisation, interleaving and
    forward-error correction taught using standards, public documentation and synthetic or lab-generated
    test signals.
   Performance: bit-error rate, packet-error rate, frame loss, throughput, latency, jitter, link availability and
    margin; report results with confidence intervals and test conditions.
   Protocol engineering: space packet concepts, transfer frames, packetisation, data-link services, reliability
    and delay/disruption-tolerant networking; standards compliance is tested in a controlled simulator or
    interoperable testbed.
   AI use: link-quality prediction, optical-link availability forecasting, fault diagnosis, data-volume
    forecasting and anomaly detection; never allow an unvalidated model to issue mission commands.

Section 87 — Spacecraft telemetry, tracking and command analytics
Telemetry, tracking and command (TT&C) is a safety-critical space-system domain. Code 2 training shall use
published standards, simulator data, public benchmark datasets or expressly authorised operational datasets.
It shall not attempt to connect to, command or interrogate an unauthorised spacecraft.
   Telemetry data models: engineering parameters, event logs, subsystem states, sensor channels, status
    words and time-aligned command/event history where authorised.
   Health monitoring: power, thermal, attitude, propulsion, payload and onboard-computing indicators;
    model relationships across channels rather than treating each measurement in isolation.
   Engineering analytics: trend analysis, limit checking, state estimation, change-point detection, residual
    analysis, fault signatures and prognostics.
   Telecommand safety: command authority, authentication, sequencing, preconditions, inhibits, two-person
    review where required, independent verification and safe-mode principles are discussed at systems-
    assurance level; no live command procedure is provided.
   Operational handover: every anomaly report must separate observed measurement, statistical indication,
    engineering hypothesis, confirmed fault and recommended human review.

Section 88 — Deep-space tracking, radiometric measurements and radio science
Deep-space analysis expands beyond communications performance to the use of radio links as precision
scientific measurement systems. NASA’s Deep Space Network radio-science record describes spacecraft
communication, command and telemetry, radio astronomy and very long baseline interferometry, as well as
measurements relevant to gravity fields and celestial-body properties [27].
   Doppler observables: understand received frequency variation, line-of-sight relative velocity, oscillator
    stability, coherent and non-coherent measurement assumptions, and uncertainty sources.




                                   Code 2 Version 8.0 • 3 December 2026 | Page 46
<PARSED TEXT FOR PAGE: 47 / 68>
                                                             CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


   Range and timing: distinguish signal travel time, clock bias, hardware delay, turnaround ratio where
    applicable, measurement noise and geometric modelling uncertainty.
   Radio occultation: investigate how propagation through planetary or terrestrial atmospheres changes
    phase, delay, amplitude and frequency; connect measurements to atmospheric retrieval models and
    uncertainty.
   VLBI/interferometric concepts: baseline geometry, phase referencing, time and frequency standards,
    correlation, fringe fitting and systematic calibration using public or simulated data.
   Inference: connect observables to the scientific parameter of interest while propagating model
    assumptions, nuisance parameters and covariance.

Section 89 — Antenna arrays, beamforming and interferometric signal analysis
The programme shall teach array processing from first principles, including sensor geometry, calibration and
the limits imposed by finite aperture, sampling, mutual coupling and environmental conditions.
   Array models: element coordinates, steering vectors, phase centres, array factor, grating lobes and
    calibration errors.
   Beamforming concepts: delay-and-sum, conventional beamforming, adaptive methods and spatial
    covariance estimation, studied in simulation or authorised laboratory settings.
   Interferometry: correlation between stations, baseline geometry, phase stability, visibility concepts and
    image reconstruction at a research level.
   AI applications: automated quality flagging, calibration support, source morphology classification in
    public scientific data and instrument-health monitoring.
   Limitations: distinguish spatial resolution from localisation certainty; report calibration, geometry,
    sidelobe and model uncertainties. Any real-world observation must follow the observatory access and
    spectrum conditions.

Section 90 — Radar, synthetic-aperture radar and advanced sensing
This section focuses on scientific and civil applications such as Earth observation, maritime safety from
approved products, geoscience, flood mapping, agriculture, infrastructure and environmental monitoring.
Active radar transmission or operation requires the relevant licensed facility and safety approval.
   Radar foundations: range, resolution, pulse concepts, Doppler, clutter, noise, geometry and ambiguity at a
    conceptual and mathematical level.
   SAR processing: range compression, azimuth processing, focusing, phase preservation, speckle,
    radiometric calibration, terrain correction and geocoding, using open mission data and established
    toolchains.
   Interferometric SAR: phase coherence, baseline, deformation estimation, atmospheric artefacts,
    unwrapping error and uncertainty.
   Polarimetric and multi-temporal analysis: scattering mechanisms, change detection, land-cover dynamics
    and time-series quality control.
   AI methods: segmentation, classification, object detection, change detection, anomaly screening and
    uncertainty-aware mapping; labels must be independently checked and class imbalance reported.

Section 91 — Optical, laser and photonic communications
Optical and laser links form a core emerging-technology stream. The CCSDS 141.0-B-2 standard published in
March 2026 defines a non-coherent optical communications physical layer for space data systems, including
technical parameters for optical beacons and data transmission [25]. CCSDS 141.1-M-1 and CCSDS 140.1-G-2
address atmospheric characterisation and forecasting relevant to optical-link operation [35, 36].
   Optical link physics: wavelength, beam divergence, aperture, pointing loss, atmospheric attenuation,
    scintillation, background light, detector sensitivity and link margin.

                                  Code 2 Version 8.0 • 3 December 2026 | Page 47
<PARSED TEXT FOR PAGE: 48 / 68>
                                                             CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


   Physical-layer concepts: optical beacon acquisition, modulation concepts, photodetection, photon noise,
    timing, coding and symbol decisions, studied against standards and laboratory-safe setups.
   Atmospheric effects: cloud availability, turbulence and weather-dependent link forecasting; CCSDS 141.1-
    M-1 and 140.1-G-2 are relevant standards/practices for atmospheric characterisation [35, 36].
   AI applications: optical link availability prediction, adaptive resource planning, fault diagnosis and
    detector quality monitoring with human-approved control boundaries.
   Laboratory safety: eye-safe laser classification, controlled beam paths, interlocks, trained supervision and
    documented risk assessment are mandatory.

Section 92 — Earth observation, multispectral and hyperspectral signal analytics
Satellite remote sensing is treated as a scientific measurement domain, not merely image labelling. Code 2
shall integrate radiometry, sensor characteristics, atmospheric effects, spatial resolution, revisit time,
geolocation and uncertainty.
   Optical imagery: radiometric calibration, atmospheric correction, reflectance products, cloud masking,
    BRDF considerations, spatial resampling and georeferencing.
   Hyperspectral analysis: spectral signatures, dimensionality reduction, spectral unmixing, mixed pixels,
    atmospheric absorption and field validation.
   Thermal and microwave products: emissivity, brightness temperature, backscatter, polarisation and
    sensor-specific physical interpretation.
   Multimodal fusion: align optical, SAR, thermal, LiDAR, weather and ground observations with explicit
    time/space uncertainty and provenance.
   Kenyan/East African applications: drought, vegetation stress, land degradation, flood exposure, crop
    condition, water resources, urban expansion, coastal systems and ecosystem monitoring; model
    transferability must be field-checked.

Section 93 — GNSS, positioning, navigation and timing integrity
GNSS/PNT research shall focus on lawful receiver integrity, public datasets, controlled simulators and
defensive resilience. The framework does not authorise transmitting interference or creating deception
against operational receivers.
   Understand satellite geometry, pseudorange, carrier phase, clock bias, ephemerides, dilution of precision,
    multipath, atmospheric delay and uncertainty.
   Assess data integrity using residual monitoring, consistency checks, receiver-quality indicators, multi-
    constellation comparisons and independent reference truth.
   Study detection of anomalous signal-quality conditions using simulated and authorised test vectors;
    distinguish detection, classification, attribution and proof.
   Assess resilient PNT architectures, timing holdover, inertial aiding, map/terrain aiding where applicable
    and fail-safe user notification.
   Report false alerts, missed detections, time to detection and spatial/temporal validity; do not claim
    operational protection from a benchmark result alone.

Section 94 — Radio astronomy, transient detection and scientific interference control
Radio astronomy provides a demanding scientific signal-analysis setting because weak astronomical signals
may coexist with instrumental and human-generated interference. The programme shall use observatory-
approved data and practices. NRAO guidance documents the impact of radio-frequency interference and the
role of sampling, flagging and post-processing in scientific data quality [31]. A January 2026 study reports a
semi-supervised U-Net approach for radio-frequency-interference detection; it is a research method to
benchmark independently, not a universal solution [34].



                                  Code 2 Version 8.0 • 3 December 2026 | Page 48
<PARSED TEXT FOR PAGE: 49 / 68>
                                                              CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


   Radio astronomy data forms: spectra, filterbank data, time series, visibilities and image cubes; record
    instrument, beam, polarisation, integration and calibration metadata.
   Interference assessment: identify instrument-generated artefacts and external RFI; preserve flags/masks
    and document every excision or mitigation decision.
   Transient detection: search for short-duration events in time-frequency representations; quantify
    completeness, false positives, sensitivity and selection effects.
   Machine learning: supervised and semi-supervised RFI classification, autoencoder-based quality
    screening and anomaly scoring; evaluate generalisation across instruments and observing conditions.
   Scientific discipline: an unusual candidate is not evidence of an extraterrestrial signal. Independent
    confirmation, repeat observations, instrument checks and peer review are required.

Section 95 — AI and machine learning for signal and sensor data
Model selection must follow the data-generating process and the operational or scientific question. Deep
learning is not automatically superior to classical signal processing or statistical models.

95.1 Model families
   Classical baselines: linear regression, logistic regression, support vector machines, random forests,
    gradient boosting, Gaussian processes, robust statistics and Bayesian filters.
   Time-series models: autoregressive/state-space models, temporal convolutional networks, recurrent
    models, attention/transformer models and sequence-to-sequence approaches.
   Signal/image models: one-dimensional and two-dimensional convolutional networks, U-Net-style
    segmentation, spectrogram classifiers, vision transformers and multi-scale architectures.
   Unsupervised and self-supervised learning: clustering, representation learning, contrastive learning,
    masked reconstruction and autoencoders for limited-label domains.
   Graph models: relationships among channels, subsystems, stations, sensors and events; graph neural
    models must be compared with simpler multivariate baselines.
   Physics-informed and hybrid approaches: combine physical constraints, state-space models, simulators
    and learned residuals; document when physics assumptions may fail.

95.2 Mandatory modelling discipline
   Create a baseline before training a complex model; record why the selected model is justified.
   Split data by mission, time, instrument or operational episode where appropriate to prevent leakage from
    adjacent or repeated signal segments.
   Use nested validation or a strictly held-out test set for model selection; do not repeatedly tune on the final
    test data.
   Quantify uncertainty and calibration; report confidence intervals and the performance distribution across
    scenarios, not only a single score.
   Conduct ablation, stress, sensitivity and failure-case analyses; include negative results and cases where
    the model should abstain.

Section 96 — Spacecraft telemetry anomaly detection and predictive health
Telemetry anomaly detection is a central research area with current open benchmarks and peer-reviewed
literature. The 2025 review by Fejjari and colleagues surveys spacecraft telemetry anomaly-detection methods
and evaluation challenges [28]. The OPS-SAT benchmark in Scientific Data (2025) provides curated, publicly
available telemetry and annotated anomalies for reproducible comparison [29].
   Define anomaly taxonomy: point anomaly, contextual anomaly, collective anomaly, drift, missing
    segment, stuck sensor, spike, unexpected state transition and cross-channel inconsistency.
   Use baselines such as robust limits, exponentially weighted statistics, change-point methods, isolation
    forests and one-class approaches before deep sequence models.


                                   Code 2 Version 8.0 • 3 December 2026 | Page 49
<PARSED TEXT FOR PAGE: 50 / 68>
                                                              CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


   Compare temporal convolution, recurrent, attention-based and graph approaches where justified by
    channel structure and event dynamics.
   Use metrics appropriate to rare events: event-level precision/recall, false alarms per operational time,
    detection delay, missed-event rate, segment overlap and operator workload.
   Create an explainable review packet: relevant channels, time window, expected envelope, observed
    residual, model uncertainty, comparable historical episodes and analyst disposition.
   Predictive maintenance claims require longitudinal evidence, calibrated remaining-life estimates and
    cost-sensitive evaluation; correlation alone is not causal fault diagnosis.

Section 97 — Physics-informed AI, sensor fusion and digital twins
   Develop a system model describing relevant physics, engineering constraints, measurement equations
    and state transitions before creating a digital twin.
   Fuse multiple streams only after temporal synchronisation, coordinate alignment, uncertainty matching
    and missing-data analysis.
   Use data assimilation, Kalman and particle filters, Bayesian state estimation or physics-informed neural
    networks where their assumptions are appropriate.
   Validate digital-twin predictions against held-out real or approved test data across nominal, boundary and
    failure conditions.
   Keep the digital twin distinct from the physical asset; no automated control loop may be enabled without
    a safety case and authorised system owner.

Section 98 — Edge AI, onboard inference and autonomous operations
Onboard AI is constrained by radiation, power, thermal envelope, memory, processor capacity, intermittent
communication, limited update opportunities and fail-safe requirements. Code 2 shall progress from
simulation to hardware-in-the-loop and controlled pilot evidence before any mission integration.
   Assess model size, inference latency, memory, energy per inference, thermal impact, fault tolerance and
    graceful degradation.
   Consider quantisation, pruning, distillation and hardware acceleration only after checking accuracy,
    calibration and stability impacts.
   Design safe fallback states, deterministic limits, watchdog behaviour, model rollback, authenticated
    updates and human escalation.
   Use runtime assurance: a verified safety monitor constrains the outputs of a learned component; AI
    cannot override protected constraints.
   Keep autonomous decision scope narrow, observable, reversible where possible and approved by the
    mission authority.

Section 99 — Cybersecurity, resilience and adversarial testing for space AI
The defensive programme shall assess the confidentiality, integrity, availability and authenticity of datasets,
models, software, telemetry interfaces, ground-segment infrastructure and vendor dependencies. Testing
must take place in an isolated laboratory, simulation or explicitly authorised environment.
   Threat model assets, trust boundaries, attack surfaces, safety consequences, third-party dependencies and
    recovery objectives.
   Protect model and dataset supply chains with signed artefacts, provenance, dependency inventories,
    access control, secure build pipelines and reproducible releases.
   Test defensive robustness against noisy, missing, delayed, shifted, corrupted or out-of-distribution
    samples using controlled test vectors.
   Assess data poisoning and adversarial sensitivity at a defensive evaluation level; do not publish
    operational attack recipes or deploy test traffic against third-party systems.


                                   Code 2 Version 8.0 • 3 December 2026 | Page 50
<PARSED TEXT FOR PAGE: 51 / 68>
                                                                   CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


      Implement secure configuration, patch governance, key management, log integrity, backup and recovery,
       vulnerability handling and incident drills.
      For critical systems, require independent penetration testing and safety/security review by appropriately
       authorised professionals.

Section 100 — Data engineering, scientific computing and reproducibility
      Use machine-readable metadata for units, coordinate frames, sensor configuration, sample rates, time
       standards, calibration, licence, source, processing lineage and uncertainty.
      Preserve immutable raw data and create versioned derived datasets; maintain checksums and access logs.
      Build reproducible pipelines with controlled environments, dependency lockfiles, automated tests,
       continuous integration and documented compute requirements.
      Use suitable scientific formats and catalogues; preserve time-series, waveform, image and geospatial
       structures without lossy conversion unless the consequences are explicit.
      Adopt FAIR principles where rights and security allow: findable, accessible, interoperable and reusable
       data; do not confuse FAIR with unrestricted access.
      Archive code, parameters, model weights where permitted, evaluation outputs, random seeds and
       execution environment so results can be reproduced.

Section 101 — Validation metrics and scientific acceptance
A result is not valid merely because a model achieves high accuracy. Metrics must fit the scientific question,
event prevalence, measurement chain, cost of errors and operating conditions.
    Task                                 Metrics / tests to consider                  Required interpretation
                                         Bias, variance, RMSE, MAE, confidence        Does the estimate recover known truth
    Signal estimation
                                         interval, residual diagnostics.              within uncertainty?
                                         Probability of detection, false-alarm
                                                                                      What is the missed-event and false-alert
    Detection                            probability/rate, ROC/PR curves,
                                                                                      burden at the selected threshold?
                                         detection delay.
                                         Per-class precision/recall/F1, confusion     Which classes fail, and how does
    Classification
                                         matrix, balanced accuracy, calibration.      prevalence affect the result?
                                         BER, PER, frame loss, throughput,            Are comparisons made under the same
    Communications simulation
                                         latency, jitter, link margin.                channel, coding and SNR assumptions?
                                         Event-level recall, false alarms per time,
                                                                                      Can the model identify actionable events
    Telemetry anomaly                    time-to-detect, segment overlap,
                                                                                      without overwhelming operators?
                                         operator burden.
                                         IoU, Dice, per-class F1, area bias,          Do mapped results transfer across
    Remote sensing                       positional error, calibration and field      geography, season, sensor and
                                         validation.                                  resolution?
                                         MAE/RMSE, coverage of prediction
                                                                                      Are uncertainty intervals reliable under
    Forecasting                          intervals, calibration, baseline-relative
                                                                                      distribution shift?
                                         skill.
                                         Performance under controlled noise,
                                                                                      What happens outside training
    Robustness                           missingness, drift, OOD samples and
                                                                                      conditions?
                                         sensor changes.



Every publication or deployment dossier must include data split logic, leakage controls, baseline, uncertainty,
ablation, failure cases, independent replication status, known limitations and conditions under which the
method must abstain.




                                     Code 2 Version 8.0 • 3 December 2026 | Page 51
<PARSED TEXT FOR PAGE: 52 / 68>
                                                                  CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



Section 102 — Advanced software and computing environment
Tool selection shall follow research needs, licence, safety, reproducibility, local support and compute
availability. No single software stack is mandatory for every project.
    Layer                                Examples of tools / environments          Expected competence
                                         Python, Julia, MATLAB/Octave, R,          Numerical computing, visualisation,
    Scientific programming
                                         Jupyter.                                  testing and reproducible analysis.
                                                                                   Simulation, filtering, transforms,
                                         GNU Radio, GNU Octave signal packages,
    DSP and communications                                                         synchronisation and controlled
                                         MATLAB toolboxes, SciPy, liquid-dsp.
                                                                                   testbench work.
                                         PyTorch, TensorFlow, scikit-learn, JAX,   Model development, evaluation,
    ML and AI
                                         XGBoost.                                  profiling, calibration and model cards.
                                         CASA, Astropy, SIGPROC/compatible
                                                                                   Scientific data handling, calibration,
    Radio astronomy                      tools and observatory-approved
                                                                                   flagging and reproducible analysis.
                                         pipelines.
                                                                                   Radiometric processing, spatial analysis,
                                         ESA SNAP, QGIS, GDAL, rasterio, xarray,
    Remote sensing and GIS                                                         validation and geospatial
                                         Earth Engine subject to terms.
                                                                                   reproducibility.
                                         Git, DVC or equivalent, containers,       Versioning, traceability, reproducible
    Data and MLOps
                                         workflow orchestration, object storage.   builds and data lineage.
                                         C/C++, Rust where appropriate,            Resource-aware inference, testing and
    Embedded and edge
                                         FPGA/SoC toolchains, embedded Linux.      fail-safe integration.
                                         STK or equivalent where licensed,
                                                                                   System modelling, geometry, mission
    Simulation and systems               GMAT, Orekit, Simulink, open physics
                                                                                   context and scenario generation.
                                         simulators.



Tool availability, licence conditions, version numbers and support must be checked at project start. This list is
illustrative, not a procurement approval or endorsement.

Section 103 — Laboratory architecture and minimum facility requirements
The facility may begin as a computational laboratory and progress towards calibrated, shielded and
institutionally approved instrumentation. Each stage must have a safety case and a defined authorised data
source.
      Computational signal laboratory: workstations, version-controlled notebooks, synthetic signal generators,
       public datasets, numerical analysis tools and controlled storage.
      RF measurement laboratory: calibrated spectrum analyser, oscilloscope, signal generator, receiver or
       software-defined radio used in conducted or shielded configurations, attenuators, filters, reference clock
       and calibration standards.
      Communications testbed: link simulator, channel emulator or software channel models, coding/framing
       test tools and a documented protocol conformance environment.
      Telemetry analytics laboratory: curated public benchmarks, time-series store, visual analytics, model
       evaluation harness and incident annotation workflow.
      Optical laboratory: appropriate optical source/detector, alignment equipment, controlled beam enclosure,
       interlocks, eye protection and trained supervision.
      Remote-sensing laboratory: geospatial compute, field-validation protocols, GNSS reference data under
       permitted conditions and public Earth-observation archives.
      Cyber-resilience laboratory: isolated network, simulated assets, synthetic traffic, defensive monitoring
       and resettable systems; no third-party operational target.
      Metrology and safety: documented inventory, calibration calendar, equipment training, risk assessments,
       electrical/laser/RF safety procedures and incident reporting.



                                     Code 2 Version 8.0 • 3 December 2026 | Page 52
<PARSED TEXT FOR PAGE: 53 / 68>
                                                              CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



Section 104 — Standard research workflow for advanced signal-AI projects
1.  Define the scientific or engineering question, intended decision, system boundary and non-goals.
2.  Confirm legal authority, spectrum permissions, data licence, ethics requirements and owner approval
    before any acquisition or access.
3. Write a signal and measurement model; specify instrument, units, timing, geometry, expected noise and
    uncertainty.
4. Create a data-management plan and immutable source capture; record calibration, metadata, data lineage
    and quality flags.
5. Perform exploratory and classical baseline analysis before selecting AI methods.
6. Design a leakage-resistant experiment with training, validation, held-out test and, where possible,
    independent domain transfer.
7. Compare candidate models; quantify uncertainty, calibration, false alerts, robustness, fairness across
    instruments/locations and computational cost.
8. Carry out independent review, reproduce the analysis from a clean environment and record failure cases.
9. Publish a technical report with methods, data/code availability restrictions, limitations and evidence
    register.
10. For a pilot, complete safety/security/privacy/legal review, human oversight, rollback and monitoring
    before deployment.

Section 105 — Emerging technology frontier and horizon scanning
The framework shall monitor emerging technology without treating speculation as mature capability. Each
frontier topic is classified as research-stage, experimental, pilot, established practice or operationally
deployed, with evidence and date recorded.
    Quantum sensing and quantum communications: evaluate physical principles, noise, coherence, security
     assumptions and maturity; distinguish quantum key distribution from general claims of “quantum-
     secure” communication.
    Photonic computing and integrated photonics: assess device maturity, energy, precision, programmability,
     reliability and integration limits.
    Neuromorphic and event-based processing: investigate low-power time-series/event processing and
     compare with conventional embedded accelerators.
    Intersatellite networking and delay/disruption-tolerant networking: model intermittent links, contact
     plans, routing, buffering and end-to-end reliability.
    Integrated sensing and communications: investigate shared hardware, spectrum, estimation and
     interference-management trade-offs under legal and spectrum constraints.
    Onboard foundation models and autonomous agents: restrict to bounded, observable and human-
     authorised tasks with explicit abstention, deterministic safety monitors and no self-authorising command
     authority.
    Digital twins and model-based systems engineering: couple physics, telemetry and learned components
     with configuration control and validation against real measurements.
    Advanced radar, LiDAR, hyperspectral and distributed sensing: evaluate sensor physics, calibration, data
     volume, fusion uncertainty and real-world validation.
    Space traffic and space-domain situational awareness: focus on public, approved tracking products,
     collision-risk uncertainty, sustainability and civil safety; avoid unsupported attribution or operationally
     sensitive targeting.

Section 106 — Legal, spectrum, research-ethics, safety and dual-use safeguards
    Check ITU Radio Regulations and current national telecommunications/spectrum requirements before
     any RF transmission, reception arrangement subject to restrictions or experimental test.


                                   Code 2 Version 8.0 • 3 December 2026 | Page 53
<PARSED TEXT FOR PAGE: 54 / 68>
                                                                   CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


      Check national space, aviation, remote-sensing, privacy, cybersecurity, research ethics, export-control and
       procurement requirements according to the project and jurisdiction.
      Use only public, licensed, synthetic or expressly authorised data; verify data terms, redistribution
       conditions and third-party rights.
      Do not intercept private communications, access non-public satellite networks, issue spacecraft
       commands, obtain credentials, bypass encryption, jam, spoof or interfere with navigation or
       communications services.
      Classify dual-use risk before publication. For sensitive findings, seek institutional review and publish
       defensive, reproducible results without enabling misuse.
      For human-related remote sensing or location data, assess privacy and foreseeable harm even where the
       raw source appears publicly accessible.

Section 107 — Advanced curriculum, skills and academic progression
    Level                                Core learning and performance                Research extension
                                         Calculus, linear algebra, probability,
                                                                                      Reproduce a classical DSP workflow on a
                                         programming, physics, electronics,
    Undergraduate foundation                                                          synthetic or public dataset; document
                                         signals, data science, GIS/remote
                                                                                      assumptions and uncertainty.
                                         sensing, responsible AI.
                                         Digital communications, statistical
                                                                                      Compare classical and machine-learning
                                         signal processing, time-series ML,
    Advanced undergraduate                                                            detectors using leakage-resistant
                                         remote sensing, RF metrology,
                                                                                      evaluation.
                                         spacecraft systems fundamentals.
                                         Advanced estimation, array processing,
                                                                                      Develop and independently validate a
                                         telemetry analytics, SAR, radio science,
    Postgraduate / Master’s                                                           novel method, with domain-specific
                                         edge AI, systems assurance and research
                                                                                      benchmark and failure analysis.
                                         design.
                                         Original contribution to signal theory, AI   Demonstrate methodological originality,
                                         methods, sensor fusion, autonomy,            rigorous uncertainty, reproducibility,
    Doctoral
                                         system assurance or science                  external review and defensible
                                         applications.                                generalisation.



Every teaching unit must identify entry knowledge, measurable learning outcomes, mathematics and
programming prerequisites, laboratory activity, safety conditions, assessment rubric, aligned references and a
Kenyan/East African application where technically appropriate. Postgraduate extensions must be visibly
distinguished from undergraduate core learning.

Section 108 — Research portfolio and advanced project requirements
A mature programme should develop a sequenced portfolio rather than disconnected demonstrations.
Projects must use open or authorised data and be scoped to available competence, compute and facilities.
      Project A: comparative analysis of FFT, STFT and wavelet representations on synthetic chirp, burst and
       non-stationary signals.
      Project B: link-budget sensitivity and uncertainty simulator for a hypothetical satellite-to-ground link
       using public standards and stated assumptions.
      Project C: anomaly detection benchmark on the public OPS-SAT telemetry dataset with classical and deep-
       learning baselines.
      Project D: explainable multivariate telemetry analysis with event-level false-alarm and detection-delay
       reporting.
      Project E: SAR time-series change detection for a documented Kenyan environmental case, with field or
       authoritative validation where available.




                                     Code 2 Version 8.0 • 3 December 2026 | Page 54
<PARSED TEXT FOR PAGE: 55 / 68>
                                                                   CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


      Project F: radio-astronomy RFI flagging on an observatory-approved public dataset, including comparison
       of manual, threshold and ML methods.
      Project G: optical-link availability prediction using approved atmospheric data and a published CCSDS
       model context.
      Project H: physics-informed digital twin for a simulated satellite subsystem, validated against a separately
       generated reference scenario.
      Project I: edge inference benchmark comparing latency, power, memory, robustness and model
       uncertainty under hardware constraints.
      Project J: reproducible multi-sensor fusion for a Kenyan environmental hazard using satellite, weather
       and ground datasets.
Mandatory project dossier: proposal; literature review; conceptual/system model; permissions; ethics and
risk screening; data-management plan; source register; code and model documentation; experimental
protocol; validation report; uncertainty analysis; limitations; reproducibility package; and final independent
review.

Section 109 — Kenya and East Africa implementation strategy
A Kenya-centred programme should begin with accessible public data, simulation and university laboratory
capability before attempting expensive hardware acquisition or mission partnerships. The Kenya AI Strategy
and national ICT/space-sector policy context should be rechecked at each formal programme review;
international standards are technical comparators, not substitutes for Kenyan legal approval.
      Use Kenyan universities, public research bodies, the Kenya Space Agency, relevant regulators,
       observatories, meteorological and geospatial institutions as prospective research stakeholders; confirm
       current mandates, collaboration opportunities and data access directly.
      Build local projects around drought, flood risk, agriculture, coastal monitoring, urban growth, ecosystem
       change, climate variability, communications resilience and scientific capacity.
      Prioritise open-source workflows and locally supportable infrastructure; record import, maintenance,
       connectivity, energy and compute constraints.
      Use East African comparative evidence for regional climate, ecology, satellite data and digital
       infrastructure while clearly identifying non-Kenyan samples and transferability limits.
      Develop partnerships in stages: public datasets and seminars; joint student projects; shared computational
       testbeds; supervised laboratory access; formal research MoUs; and only then any mission or operational
       integration.

Section 110 — Implementation roadmap and capability gates
    Phase                                Work packages                               Gate to proceed
                                         Governance, skills audit, legal review,
                                                                                     Named owners, approved scope,
    1. Foundation                        data-source register, computing
                                                                                     training plan, data and safety rules.
                                         environment, curriculum mapping.
                                         DSP simulation, public datasets,
                                                                                     Independent reproduction of at least
    2. Computational research            benchmark pipelines, reproducibility
                                                                                     two baseline projects.
                                         and mathematical foundations.
                                         Equipment specification, procurement,       Facility risk assessment, inventory,
    3. Laboratory establishment          calibration, shielded/controlled test       calibration and test procedures
                                         conditions, safety training.                approved.
                                         Telemetry, SAR, radio science, optical      Peer/independent review, robust
    4. Advanced research                 links, time-frequency AI, physics-          external validation and evidence of
                                         informed modelling.                         technical competence.
                                         Authorised test environment, human
                                                                                     Formal pilot approval and successful
    5. Controlled pilot                  oversight, rollback, logging, monitoring,
                                                                                     stop/rollback and incident exercises.
                                         incident response.



                                     Code 2 Version 8.0 • 3 December 2026 | Page 55
<PARSED TEXT FOR PAGE: 56 / 68>
                                                                   CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


    Phase                                 Work packages                            Gate to proceed
                                          Interoperability, mission-specific
                                                                                   Written partner authority, mission
    6. External/mission partnership       assurance, data licences, security and
                                                                                   assurance and operational acceptance.
                                          legal review.




Section 111 — Technical completeness, audit and update requirements
A technical capability may be marked complete only when its system boundary, data authority, scientific
model, instruments, calibration, code, evaluation, uncertainty, safety controls, independent review and
reproducibility package are evidenced. A heading, curriculum outline, software installation or model
demonstration is not sufficient.
      Review technical standards at least annually and before each project using a standard; verify issue
       number, status, corrigenda and applicability directly with the standards body.
      Review spectrum and licensing constraints before every new RF activity or jurisdictional change.
      Review AI models after new data, hardware, firmware, environment, mission profile or provider change.
      Preserve superseded standards, models and configurations for traceability while clearly marking them
       obsolete or superseded.
      Use independent technical reviewers for claims about measurement accuracy, anomaly-detection
       performance, mission safety or operational readiness.




                                      Code 2 Version 8.0 • 3 December 2026 | Page 56
<PARSED TEXT FOR PAGE: 57 / 68>
                                                             CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



PART XII — TECHNICAL EXTENSIONS TO THE 24 AI AND
EMERGING-TECHNOLOGY STREAMS
This crosswalk links the original governance streams in Section 43 to the advanced signal, space-system and
scientific computing domains in Part XI. It does not replace the governance controls already specified under
Streams 1–24; it defines the additional technical evidence expected when a project operates in a signal-
intensive or space-related domain.

1. AI governance and accountability
Technical extension: Create a technical ownership map naming the mission/domain engineer, signal-
processing lead, data steward, model owner, cybersecurity lead and independent verifier. Separate model
authority from spacecraft/ground-system command authority.
Minimum evidence: Approved system boundary; role matrix; technical decision log; mission-authority
boundary.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

2. Risk classification and impact assessment
Technical extension: Assess false detections, missed anomalies, unsafe control recommendations, spectrum
interference, corrupted telemetry, navigation integrity and scientific false positives. Distinguish advisory
analytics from control functions.
Minimum evidence: Hazard analysis; signal/data failure modes; consequence matrix; residual-risk sign-off.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

3. Ethics review and approval gates
Technical extension: Review scientific integrity, community consequences of remote sensing, observatory
data obligations, dual-use risk and potential misuse of signal-derived information.
Minimum evidence: Data authority; ethics/dual-use screening; approval of each acquisition and deployment
stage.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

4. Data protection and privacy
Technical extension: Assess geolocation, imagery of people/property, operator identifiers, access logs,
telemetry that could reveal human activity and location-linked datasets.
Minimum evidence: Privacy assessment; minimisation plan; controlled access and retention rules.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

5. Consent and data-subject rights
Technical extension: Where personal data are present, verify lawful basis, notices, consent where used,
rights routes and downstream data-subject request handling.
Minimum evidence: Notices; consent/rights records; deletion propagation and review evidence.



                                  Code 2 Version 8.0 • 3 December 2026 | Page 57
<PARSED TEXT FOR PAGE: 58 / 68>
                                                             CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

6. Data lifecycle and retention
Technical extension: Preserve raw I/Q or sensor captures, calibration data, time metadata, derived features,
labels, model artefacts and analysis lineage without overwriting source material.
Minimum evidence: Checksums; immutable raw store; data lineage; licence and retention schedule.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

7. Algorithmic transparency
Technical extension: Disclose signal assumptions, sensor limits, sampling rate, frequency/time coverage,
quality masks, model scope, confidence and unsupported conditions.
Minimum evidence: Technical model card; measurement context; limitations and intended-use statement.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

8. Explainability and interpretability
Technical extension: Explain which time windows, frequency bands, channels, spatial regions or telemetry
variables contributed to a model result; test explanations for stability.
Minimum evidence: Attribution/feature report; expert review; counterfactual or perturbation sensitivity test.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

9. Human-in-the-loop design
Technical extension: Keep a qualified analyst or authorised operator responsible for consequential
interpretation and any operational response. Provide review, abstention, pause and escalation.
Minimum evidence: Human review log; abstention policy; simulated override and safe-stop test.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

10. Capacity building and skills
Technical extension: Train teams in physics, complex signals, DSP, statistics, RF safety, coding, spacecraft
systems, ML, GIS, metrology and research reproducibility.
Minimum evidence: Competency matrix; assessed practicals; safety training and continuing development.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

11. Infrastructure and compute
Technical extension: Specify sensor and receiver capability, time/frequency references, data storage,
GPU/HPC/edge resources, calibration, secure networking and energy resilience.
Minimum evidence: Infrastructure design; capacity and latency benchmark; calibration and security records.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.



                                  Code 2 Version 8.0 • 3 December 2026 | Page 58
<PARSED TEXT FOR PAGE: 59 / 68>
                                                              CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



12. Model selection and sourcing
Technical extension: Compare classical estimators and ML alternatives; assess temporal CNNs, transformers,
graph models, self-supervised methods and physics-informed models only where justified.
Minimum evidence: Baseline comparison; model provenance; licence and independent test results.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

13. Data quality and provenance
Technical extension: Check clipping, aliasing, missing samples, timing drift, phase discontinuities, calibration
changes, mislabeled events, sensor ageing and distribution shift.
Minimum evidence: Signal-quality report; calibration history; label adjudication; provenance record.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

14. Model documentation and cards
Technical extension: Record data modalities, frequencies/bandwidths or sensor ranges, operating conditions,
training coverage, thresholds, calibration, compute profile and known failure modes.
Minimum evidence: Model card; dataset datasheet; versioned parameter and runtime specification.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

15. Evaluation and benchmarking
Technical extension: Use event-level and signal-level metrics, false-alarm rates, detection delay, calibration,
uncertainty, baseline comparisons and independent datasets.
Minimum evidence: Benchmark protocol; locked test set; statistical analysis; independent reproduction.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

16. Bias and fairness testing
Technical extension: Measure performance variation across sensors, geographic regions, orbital/seasonal
conditions, hardware revisions, population coverage and data availability.
Minimum evidence: Stratified error analysis; representativeness statement; transferability caveats.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

17. Security and adversarial robustness
Technical extension: Test defensive robustness to controlled noise, missingness, corruption, replay-like
artefacts and out-of-distribution inputs in an isolated environment.
Minimum evidence: Threat model; isolated test report; integrity controls; recovery evidence.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.




                                   Code 2 Version 8.0 • 3 December 2026 | Page 59
<PARSED TEXT FOR PAGE: 60 / 68>
                                                             CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



18. Human oversight and escalation
Technical extension: Define who validates alerts, decides whether an anomaly is real, communicates
uncertainty and may stop a pilot; no model self-authorises mission commands.
Minimum evidence: Escalation matrix; analyst decision trail; safe-stop exercise.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

19. Procurement and vendor assessment
Technical extension: Check sensor/SDR/antenna/optical equipment specifications, calibration support,
licences, firmware provenance, SDK dependencies, data export and maintenance.
Minimum evidence: Technical due diligence; interoperability tests; software bill of materials; exit plan.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

20. Deployment readiness and rollback
Technical extension: Verify that an AI service can be disabled without disrupting safe system operation; test
model rollback and fallback to approved deterministic or human procedure.
Minimum evidence: Release dossier; hardware-in-loop or simulation tests; rollback and fail-safe report.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

21. Monitoring and incident response
Technical extension: Monitor sensor drift, noise floor, changing spectrum, model drift, calibration expiry,
data gaps, latency, compute health and operator complaints.
Minimum evidence: Monitoring dashboard; alert thresholds; incident drills; corrective action log.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

22. Audit, logging and traceability
Technical extension: Log dataset version, sensor configuration, clock/timebase, calibration, filter parameters,
code commit, model version, thresholds and human intervention.
Minimum evidence: Reconstructable analysis record; log integrity check; independent audit sample.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.

23. Environmental and social impact
Technical extension: Assess compute energy, hardware lifecycle, e-waste, RF/optical safety, orbital
sustainability, remote-sensing impacts and unequal access to derived services.
Minimum evidence: Lifecycle and impact assessment; mitigation; community engagement record.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.




                                  Code 2 Version 8.0 • 3 December 2026 | Page 60
<PARSED TEXT FOR PAGE: 61 / 68>
                                                            CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



24. Decommissioning and knowledge retention
Technical extension: Archive mission-approved datasets and documentation; revoke credentials; retire
models and hardware safely; preserve configuration and lessons learned.
Minimum evidence: Archive index; data disposition record; access revocation; retirement review.
Completion test: The technical extension is documented, independently checked where risk warrants it,
linked to the system register and reflected in the applicable risk, data, model and lifecycle records.




                                 Code 2 Version 8.0 • 3 December 2026 | Page 61
<PARSED TEXT FOR PAGE: 62 / 68>
                                                                     CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



PART XIII — ADVANCED LABORATORY, BENCHMARK AND
RESEARCH PROGRAMME
Section 112 — Laboratory work packages
 Laboratory                    Core experiment                    Primary outputs                Control condition
                               Generate synthetic tones,
                                                                  Notebooks; spectral/time-
 A. DSP and time-frequency     chirps, bursts and non-                                           Simulation or lawful public
                                                                  frequency plots; estimator
 laboratory                    stationary signals; compare                                       data.
                                                                  error analysis.
                               FFT, STFT and wavelets.
                               Measure approved conducted
                                                                  Instrument report;
                               test signals; characterise gain,                                  Shielded/conducted test setup
 B. RF metrology laboratory                                       uncertainty budget;
                               noise, bandwidth and                                              unless licensed.
                                                                  calibration certificate/log.
                               calibration uncertainty.
                               Model propagation, link
                               margin, Doppler, coding            Link budget; Monte Carlo       Simulation and published
 C. Space-link simulator
                               assumptions and link               results; sensitivity study.    standards.
                               availability.
                               Benchmark anomaly
 D. Telemetry analytics                                           Reproducible baseline and      Public dataset licence and
                               detection on public OPS-
 laboratory                                                       advanced model comparison.     source record.
                               SAT/ESA data.
                               Analyse public or synthetic        Parameter estimate;
 E. Deep-space radio-science                                                                     Public mission data or
                               Doppler/range/occultation          uncertainty propagation;
 laboratory                                                                                      simulation.
                               observables.                       residual report.
                               Use synthetic sensor arrays to
 F. Array/interferometry                                          Array model; beam response;    Simulated or observatory-
                               study beam patterns,
 laboratory                                                       calibration sensitivity.       authorised data.
                               covariance and calibration.
                               Process public                     Calibrated products;
                                                                                                 Public/authorised products
 G. SAR and EO laboratory      Sentinel-1/Sentinel-2 or other     classification/change map;
                                                                                                 and field checks.
                               approved products.                 validation.
                               Characterise a supervised
                               eye-safe optical bench or          Link availability and error    Laser safety approval and
 H. Optical link laboratory
                               simulate atmospheric link          analysis.                      interlocks.
                               effects.
                               Use simulated and approved
 I. GNSS/PNT integrity         receiver data to test              Integrity indicators; alert    Shielded simulator or public
 laboratory                    consistency and anomaly            performance and limitations.   data; no live spoofing.
                               detection.
                               Flag and analyse public or
 J. Radio astronomy                                               RFI masks; candidate list;     Observatory terms and
                               observatory-authorised
 laboratory                                                       false-positive assessment.     scientific review.
                               spectra/time-frequency data.
                               Profile model latency,
                               memory, energy and                 Resource-performance trade-
 K. Edge-AI laboratory                                                                           No live mission integration.
                               robustness on embedded             off; safe fallback tests.
                               hardware.
                               Run isolated defensive
 L. Assurance and security                                        Threat model; test evidence;
                               robustness and incident-                                          Isolated, authorised lab only.
 laboratory                                                       remediation and recovery.
                               response exercises.




Section 113 — Benchmark datasets and reference evidence
Initial benchmark candidates below are not endorsements of any one algorithm. Each project must confirm
current version, terms, citation requirements, known annotation limitations and suitability for the research
question before use.


                                     Code 2 Version 8.0 • 3 December 2026 | Page 62
<PARSED TEXT FOR PAGE: 63 / 68>
                                                             CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


   OPS-SAT anomaly-detection dataset (OPSSAT-AD): public telemetry benchmark associated with ESA OPS-
    SAT. The published dataset descriptor in Scientific Data (2025) documents telemetry segments, expert-
    curated labels and baseline evaluation; it supports reproducible anomaly detection research [29].
   ESA Anomaly Detection Benchmark (ESA-ADB): curated satellite telemetry from three ESA missions,
    publicly documented with dataset/code resources. Check the current dataset version and access conditions
    at the official project and Zenodo landing pages [30].
   NASA Planetary Data System and Deep Space Network radio-science instrument records: use public
    mission-science products and published instrument context; respect each dataset record and product-
    specific documentation [27].
   NASA Space Physics Data Facility/CDAWeb: public heliophysics datasets in standard scientific formats for
    space-physics and time-series research; verify each mission instrument’s metadata and caveats [32].
   Public Sentinel and other Earth-observation products: select products with published processing baselines
    and metadata; document product level, orbit geometry, calibration and licence.
   Public radio-astronomy data: use observatory-approved release data and relevant calibration/flagging
    guidance; retain observatory conditions and limitations [31].

Section 114 — Advanced evaluation and reporting template
11. Project identity: title, research question, version, domain, owner, reviewer, intended use and excluded
    use.
12. Data authority: source, licence, access approval, geography, time coverage, modality, unit, sensor/mission,
    provenance and consent/privacy status where applicable.
13. Measurement chain: sensor, calibration, sampling, timebase, geometry, preprocessing, uncertainty and
    quality flags.
14. Method: mathematical model, baseline, feature construction, architecture, optimisation, hyperparameters
    and compute profile.
15. Experiment: split strategy, data leakage controls, random seeds, test protocol, negative controls, ablation
    and robustness tests.
16. Results: task-aligned metrics, uncertainty intervals, calibration, stratified performance, failure cases,
    resource cost and comparison to baseline.
17. Interpretation: scientific meaning, competing explanations, limitations, transferability, human review and
    abstention conditions.
18. Reproducibility: code version, dependencies, data reference, environment, configuration, logs and
    independent rerun status.
19. Governance: risks, safety/security/privacy/ethics approvals, spectrum/operational permissions and
    residual-risk owner.

Section 115 — Doctoral and frontier research agenda
Doctoral-level work must contribute original knowledge, not merely apply a known neural network to
another dataset. Possible research directions include:
   Uncertainty-aware anomaly detection under non-stationary telemetry and rare-event conditions.
   Physics-informed signal reconstruction and robust estimation when observations are sparse, noisy or
    partially missing.
   Cross-mission transfer learning with strict domain-shift analysis and calibrated abstention.
   Low-power onboard inference with runtime assurance and measurable safety properties.
   Joint signal-quality assessment and scientific transient detection in radio astronomy with transparent
    false-discovery control.
   Interpretable multi-sensor fusion for SAR, optical, thermal and ground observations in African
    environmental monitoring.



                                  Code 2 Version 8.0 • 3 December 2026 | Page 63
<PARSED TEXT FOR PAGE: 64 / 68>
                                                                  CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


      Optical-link availability prediction under atmospheric uncertainty and realistic link constraints.
      Robust PNT integrity monitoring using authorised, simulated and public datasets.
      Human-AI teaming for spacecraft health monitoring: alert burden, operator trust, explanation usefulness
       and decision quality.
      Benchmark design that measures reproducibility, data leakage, label uncertainty, cross-instrument
       transfer and rare-event performance.
Doctoral completion standard: a defended research gap; justified theory and methods; transparent data
authority; rigorous baselines; valid uncertainty analysis; independent reproduction; original contribution;
peer-reviewed dissemination; and an explicit statement of limits.

Section 116 — Technical programme governance and resource plan
A programme of this depth needs an interdisciplinary team. One person may initially cover more than one
role in a small project, but critical review and safety decisions must not be self-approved where independent
approval is required.
    Role                                 Core responsibility                        Minimum competence evidence
                                         Scope, partnerships, resource allocation   Approved programme charter and
    Programme director
                                         and governance.                            annual plan.
                                                                                    Relevant engineering/science
                                         Measurement model, DSP, calibration
    Signal-processing lead                                                          qualifications or equivalent assessed
                                         and technical methods.
                                                                                    competence.
                                         Model selection, training, evaluation      Reproducible portfolio and independent
    AI/ML lead
                                         and deployment controls.                   validation.
                                         Mission architecture, TT&C, link           Relevant professional or research
    Space systems advisor
                                         engineering and safety context.            experience.
                                         Data rights, metadata, provenance,         Approved data management and
    Data steward
                                         retention and reproducibility.             records practice.
                                                                                    Formal training and institutional
    RF/laser safety officer              Test environment and equipment safety.
                                                                                    appointment.
                                         Threat modelling, secure infrastructure    Relevant security competence and
    Cybersecurity lead
                                         and incident response.                     authorised testing practice.
                                         Challenge assumptions, methods, safety     Documented independence and subject
    Independent reviewer
                                         and evidence.                              expertise.




Section 117 — Completion and readiness rules for the advanced capability
A subdomain is complete at a stated maturity level only when its evidence register contains all applicable
items below:
      Approved scope, intended use, non-goals and legal/data permissions.
      Competency map and assessed personnel capability.
      Documentation of signal physics, measurement system and calibration.
      Versioned data, model, code and experiment records.
      Baseline methods and justified model selection.
      Leakage-resistant validation, uncertainty, robustness and failure analysis.
      Human oversight, safety, security, privacy and incident response proportionate to risk.
      Independent technical review and reproducible rerun.
      Clear maturity rating from L0 to L5, including unresolved gaps and next gate.
No section can be marked “operationally complete” solely because the framework describes it. Completion
applies to a defined project, institution, instrument, dataset and use case, supported by evidence.




                                     Code 2 Version 8.0 • 3 December 2026 | Page 64
<PARSED TEXT FOR PAGE: 65 / 68>
                                                               CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK



PART XIV — SUPPLEMENTAL TECHNICAL SOURCES AND
STANDARDS
The following references supplement the source register in Part VIII. They are aligned to Part XI–XIII topics.
Check the issuing body for the latest revision and applicable corrigenda before using a standard to design or
certify a system. “Technical reference” does not mean that the document has legal force in every jurisdiction.
[22] Consultative Committee for Space Data Systems (CCSDS). All Active Publications and Blue Books catalogue.
Official standards catalogue; use to verify current issue, book type and status.
https://ccsds.org/publications/allpubs/
[23] CCSDS. CCSDS 732.0-B-5, Advanced Orbiting Systems (AOS) Space Data Link Protocol, Blue Book, Issue 5,
October 2025. Official space data-link recommended standard. https://ccsds.org/publications/newbooks/
[24] CCSDS. CCSDS 732.1-B-3, Unified Space Data Link Protocol (USLP), Blue Book, Issue 3, June 2024. Official
space data-link recommended standard. https://ccsds.org/publications/bluebooks/
[25] CCSDS. CCSDS 141.0-B-2, Non-Coherent Optical Communications Physical Layer, Blue Book, Issue 2, March
2026. Official optical communications physical-layer recommended standard.
https://ccsds.org/publications/bluebooks/entry/4662/
[26] International Telecommunication Union (ITU). Radio Regulations, Edition of 2024. International treaty
text governing radio-frequency spectrum and satellite-orbit use; the 2024 edition entered into force on 1
January 2025. https://www.itu.int/pub/R-REG-RR-2024/
[27] NASA Planetary Data System. Deep Space Network Radio Science instrument context record, updated July
2026. Describes DSN communication, telemetry, radio science, radio astronomy and VLBI roles.
https://pds.nasa.gov/ds-view/pds/viewContext.jsp?identifier=urn:nasa:pds:context:instrument:dsn.rss
[28] Fejjari, A., Delavault, A., Camilleri, R. and Valentino, G. (2025). A Review of Anomaly Detection in
Spacecraft Telemetry Data. Applied Sciences, 15(10), 5653. https://doi.org/10.3390/app15105653
[29] Ruszczak, B. et al. (2025). The OPS-SAT benchmark for detecting anomalies in satellite telemetry. Scientific
Data, 12, Article 710. https://www.nature.com/articles/s41597-025-05035-3
[30] European Space Agency / ESA-ADB. European Space Agency Anomaly Detection Benchmark: dataset, code
and documentation. Public benchmark resources; confirm current version and terms. https://ai4gs.space-
codev.org/esa-adb/materials/
[31] National Radio Astronomy Observatory (NRAO). Radio Frequency Interference guidance for VLA
observations. Technical guidance on interference, sampling, flagging and post-processing.
https://science.nrao.edu/facilities/vla/docs/manuals/obsguide/rfi
[32] NASA Goddard Space Flight Center, Space Physics Data Facility (SPDF). CDAWeb and related public
heliophysics data services. https://spdf.gsfc.nasa.gov/
[33] Cuéllar, S., Santos, M., Alonso, F., Fabregas, E. and Farias, G. (2024). Explainable anomaly detection in
spacecraft telemetry. Engineering Applications of Artificial Intelligence, 133, Part A, 108083.
https://doi.org/10.1016/j.engappai.2024.108083
[34] Li, J., Liang, B., Feng, S., Dai, W. and Wei, S. (2026). RFI detection based on semi-supervised learning with
improved U-Net. Astronomy and Computing, 54, 101020. https://doi.org/10.1016/j.ascom.2025.101020
[35] CCSDS. CCSDS 140.1-G-2, Real-Time Weather and Atmospheric Characterization Data, Green Book, April
2024. Informational report for atmospheric data affecting optical communication links.
https://ccsds.org/view/sls/




                                    Code 2 Version 8.0 • 3 December 2026 | Page 65
<PARSED TEXT FOR PAGE: 66 / 68>
                                                              CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


[36] CCSDS. CCSDS 141.1-M-1, Atmospheric Characterization and Forecasting for Optical Link Operations,
Magenta Book, January 2022. Recommended practice for atmospheric characterisation supporting optical
links. https://ccsds.org/view/sls/
[37] National Institute of Standards and Technology (NIST). Artificial Intelligence Risk Management
Framework (AI RMF) and related profiles. Voluntary framework; use alongside domain-specific safety and
engineering standards. https://www.nist.gov/itl/ai-risk-management-framework

Source alignment and evidence caveats
CCSDS and ITU documents establish technical or regulatory frameworks within their respective mandates.
NASA PDS, NRAO, ESA and SPDF pages describe instruments, data or operational/scientific practices. Peer-
reviewed articles provide research evidence but do not certify a model for flight or mission use. Public
datasets are useful for reproducible research but may not represent every mission, sensor, geography or
operational hazard. Code 2 therefore requires independent validation and explicit transferability caveats.




PART XV — MATHEMATICAL FORMULA AND TECHNICAL
DEFINITION REGISTER
This annex is a compact technical reference. Equations are presented with simplified assumptions for
learning and controlled analysis. A real mission or instrument requires the applicable detailed model, units,
reference frames, calibration constants, link convention and standards revision.

Section 118 — Core equations and interpretation for advanced space-signal analysis
118.1 Sampling and Nyquist condition
For an ideal real-valued baseband signal band-limited to B Hz, a theoretical sampling condition is fs >= 2B.
Practical acquisition requires an analogue anti-alias filter, transition band, clock-quality assessment and
margin. Bandpass sampling requires a separate derivation based on the occupied band and permitted alias
zones.

118.2 Discrete Fourier transform
X[k] = sum(n=0 to N-1) x[n] exp(-j 2 pi k n/N). The DFT represents a finite sampled record in discrete frequency
bins. Its interpretation depends on sample rate, record length, windowing and the assumptions made about
periodic extension.

118.3 Frequency-bin spacing
Delta-f = fs/N = 1/T, where fs is sample rate, N is sample count and T is record duration. Zero-padding
interpolates the plotted spectrum but does not create additional physical resolving power.

118.4 Power spectral density
A periodogram-type estimate is proportional to |X[k]|^2 after a normalisation determined by sample rate,
window energy and one-sided/two-sided convention. State the exact convention, units (for example power/Hz)
and window correction in every report.

118.5 Doppler approximation
For radial relative speed much smaller than the speed of light, magnitude of Doppler shift is approximately |
Delta-f| = fc |vr|/c. The sign depends on the adopted approaching/receding convention. Precision work must
use the correct relativistic, geometric, clock and propagation model.


                                   Code 2 Version 8.0 • 3 December 2026 | Page 66
<PARSED TEXT FOR PAGE: 67 / 68>
                                                                CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


118.6 Free-space path loss
Lfs(dB) = 20 log10(4 pi R/lambda), for ideal far-field free-space propagation. R is path length and lambda is
wavelength. Real links also require atmospheric, pointing, polarisation, feeder, implementation and other
losses.

118.7 Simplified link budget
Pr (dBW) = EIRP (dBW) + Gr (dBi) - Lfs (dB) - Lother (dB), provided all terms use consistent reference planes
and gain/loss conventions. A complete link budget must define antenna gain conventions, system
temperature, bandwidth, modulation/coding, implementation losses and margin.

118.8 Carrier-to-noise density and energy per bit
C/N0 is commonly expressed in dB-Hz. Under consistent definitions, Eb/N0(dB) = C/N0(dB-Hz) - 10 log10(Rb in
bit/s). The relation must use the information bit rate and the adopted coding/modulation convention.

118.9 Ideal radar range resolution
For a suitably processed bandwidth B, ideal range resolution is approximately Delta-R = c/(2B). Actual
performance depends on waveform, weighting, signal-to-noise ratio, geometry, ambiguity and processing
losses.

118.10 Interferometric phase and line-of-sight displacement
For a simple two-way radar phase model, a line-of-sight displacement magnitude is related to phase change by
|Delta-r| = lambda |Delta-phi|/(4 pi). Sign, projection, phase wrapping, atmosphere and processing
convention must be stated.

118.11 Linear Kalman filter prediction and update
Prediction: x(k|k-1)=F x(k-1|k-1)+B u(k); P(k|k-1)=F P(k-1|k-1) F^T+Q. Innovation: y=z-Hx; S=H P H^T+R; K=P
H^T S^-1. Update: x(k|k)=x(k|k-1)+K y; P(k|k)=(I-KH)P(k|k-1). These equations rely on a linear
state/measurement model and noise assumptions; variants are needed when those assumptions fail.

118.12 Detection threshold and false-alarm control
A detector threshold is selected against a defined null distribution or validated empirical background to
control false-alarm probability. Report P_FA, detection probability, observation duration, multiple-testing
treatment and threshold stability under changing noise conditions.

118.13 Range, frequency and time uncertainty
If an output is estimated from multiple uncertain inputs, propagate their covariance through the
measurement model. For a scalar y=f(x), first-order uncertainty is approximately u_y^2 = J Sigma_x J^T, where
J is the Jacobian at the estimate and Sigma_x is the input covariance matrix.

118.14 Model calibration and probabilistic forecast
For probabilistic outputs, compare stated confidence with empirical coverage on independent data. Reliability
diagrams, Brier score or log score may complement accuracy metrics; calibration can degrade under
distribution shift.

Technical equation-use rules
   Every equation must be accompanied by symbol definitions, SI units, assumptions and sign/reference
    conventions.
   Distinguish a simplified teaching formula from a standard-specific flight or operational equation.
   Perform dimensional analysis and independent numerical checks; record software precision and
    rounding.
   Carry uncertainty through calibration, geometry, timing, sensor noise and model estimation.


                                     Code 2 Version 8.0 • 3 December 2026 | Page 67
<PARSED TEXT FOR PAGE: 68 / 68>
                                                              CODE 2 | CONSOLIDATED DEVELOPMENT FRAMEWORK


   Use standards and domain experts to review any equation used in safety-critical or mission-related
    engineering.


VERSION 8.0 — RELEASE AND CHANGE RECORD
Date: 3 December 2026. Change: Added Part XI Sections 79–111 for advanced AI, emerging technologies and
space-signal analysis; Part XII technical extensions across all 24 AI streams; Part XIII Sections 112–117 for
laboratory architecture, benchmark programme, evaluation templates, doctoral agenda and readiness rules;
Part XIV supplemental technical references [22]–[37]; and Part XV Section 118 with core mathematical
equations and interpretation requirements. The prior Version 7.1 content, sections and historical limitations
are retained as the baseline.
Release status: advanced technical development framework; suitable for structured academic, technical and
institutional review. It is not a radio/spectrum licence, operational satellite capability, mission qualification,
independent certification, or evidence that laboratories or partnerships already exist. Actual implementation
requires funding, competent personnel, authorised facilities, current standards review, legal approvals,
calibration, independent validation and mission-specific acceptance where relevant.




                                   Code 2 Version 8.0 • 3 December 2026 | Page 68