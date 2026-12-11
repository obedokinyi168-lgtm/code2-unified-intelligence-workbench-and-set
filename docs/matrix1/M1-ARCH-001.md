<!-- Source: https://app.notion.com/p/4329787b2ac681d68ac5f51af334c5ca?pvs=204 -->
<!-- Notion page ID: 4329787b-2ac6-81d6-8ac5-f51af334c5ca -->
<!-- Source title: MATRIX 1 System Architecture Description — M1-ARCH-001 — Draft 0.1 -->
<!-- Verification: not supplied -->
<!-- Last edited: not supplied -->

# MATRIX 1 System Architecture Description — M1-ARCH-001 — Draft 0.1

> Migrated from Notion as a source-preserving Markdown copy. Formatting may be normalised; source authority/status is unchanged. Check the original Notion page for attachments or omitted blocks.

<b>Document ID:</b> M1-ARCH-001<br /><b>Version:</b> Draft 0.1<br /><b>Issue date:</b> 10 December 2026<br /><b>Status:</b> Proposed target architecture — NOT APPROVED<br /><b>Parent requirements:</b> <mention url="https://app.notion.com/p/4329787b2ac6810d8ffedd3631744038">MATRIX 1 Software and Systems Engineering Requirements Specification — M1-SSE-REQ-001 — Draft 0.1</mention><br /><b>Related technical baseline:</b> <mention url="https://app.notion.com/p/4309787b2ac68197bd22f7be1a29ef88">CODE 2 — Software Architecture and Infrastructure Register (CODE2-ARC-001) — Draft 0.1 — 2026-12-08</mention>

## 1. Executive architecture decision

Adopt a modular, API-first, domain-separated architecture as the preferred target. Begin with a modular application core and well-defined service boundaries. Do not begin with a fleet of microservices. Use managed relational persistence, private object storage, individual identity, policy-enforced interfaces, durable asynchronous processing where needed, and independently deployable system workspaces only when justified by ownership, security or lifecycle needs.

This is a logical design recommendation. It does not authorise procurement, account changes, database creation, hosting selection, production deployment, data transfer or system integration.

## 2. Scope and system context

MATRIX 1 is modelled as a coordination and resource environment for authorised projects, technical research, education evaluation, evidence review and system improvement. It is not the parent authority of the independent codes. Each system remains accountable for its own mandate, internal architecture, records, source registers, versions, approvals and outputs.

The system boundary includes project intake and routing; system registry and instrument status; explicit service grants; controlled metadata and artefact references; cross-system interface enforcement; audit and evaluation.

The boundary excludes taking over independent code decisions; silently adopting instruments; unrestricted data pooling; automatic institutional approval; operating mission hardware or licensed spectrum; and autonomous agent execution.

## 3. Stakeholders and concerns

- Project initiator: clear intake, status, responsible owner and deliverables.
- Independent code owner: mandate protection, control of internal data and decisions, and explicit service requests.
- Code2 technical contributor: traceable requirements, architecture decisions, safe implementation boundaries and testability.
- JOSE: evidence integrity, investigation independence and review access limited to authorised cases.
- OBE: document identity, archival metadata, custody, preservation and retrieval evidence.
- Researcher or tutor: accessible resources, reproducible outputs and transparent evaluation.
- Security/privacy reviewer: least privilege, data minimisation, audit, retention and incident controls.
- System evaluator: measurable acceptance criteria, version traceability and corrective-action evidence.

## 4. Architecture principles

1. <b>Independence by design:</b> no system is represented as a subordinate module of MATRIX 1. Separate mandates, ownership, records and decision rights.
2. <b>Explicit authorisation:</b> every cross-system request is purpose-bound, scoped, approved by the data/service owner and auditable.
3. <b>Default deny:</b> no access is granted by MATRIX 1 membership, shared hosting, shared application code or a common login alone.
4. <b>Modular first:</b> use clear domain modules and contracts; split into independently deployed services only for a demonstrated reason.
5. <b>Evidence before status:</b> a record, deployment, green health check or successful request is not proof of full operational acceptance.
6. <b>Human accountability:</b> institutional approvals, research ethics decisions, mission authority and high-impact actions require designated human authority.
7. <b>Reproducibility:</b> research outputs retain source provenance, method/configuration version, inputs, processing history and validation result.
8. <b>Provider portability:</b> keep domain logic independent of hosting, identity, storage and model vendors through adapters and documented export paths.

## 5. Logical architecture

### Experience layer

Responsive web/PWA for desktop and Android; accessible, low-bandwidth workflows; no privileged policy decisions in the client.

### API and application layer

Versioned API; project intake; system registry; authorisation workflow; artefact catalogue; evaluation; administration functions.

### Identity and policy layer

Individual identity, MFA where supported, session controls, role plus resource attributes, explicit service grants and default-deny policy.

### Domain workspaces

Separate workspaces and ownership boundaries for CODE 001, CODE 002, CODE 4, CODE 5, CODE 6, JOSE and OBE. Additional systems only after registry verification.

### Data layer

Relational metadata and workflow records; separate tenant/system ownership; private object store for files; immutable or versioned object references where supported.

### Asynchronous processing

Job registry, outbox/queue, worker processes, retry/dead-letter handling and idempotent task execution.

### Integration layer

Versioned API adapters and scoped events; external research connectors; Notion publication only after approval; no implicit synchronisation.

### Operations and assurance

Logs, metrics, traces, alerting, backups, restore tests, dependency scanning, CI checks, audit review and release management.

## 6. Context and trust boundaries

- <b>A — Client to application:</b> all client input is untrusted; authenticate and authorise server-side.
- <b>B — MATRIX 1 to independent system:</b> require a service grant containing source owner, requesting project, purpose, data classes, permitted operations, expiry/review date, approver and audit reference.
- <b>C — Application to data stores:</b> server-side credentials only; enforce row/object access at the data layer as well as API layer; segregate secrets by environment.
- <b>D — Application to external providers:</b> outbound allowlists where feasible, URL/IP and redirect validation, quotas, timeouts, secret isolation, response sanitisation and provider-specific failure handling.
- <b>E — Research/AI processing:</b> treat retrieved content and uploaded files as untrusted data, not instructions; sandbox parsers and untrusted code; require human review for consequential outputs.
- <b>F — Archive handover:</b> OBE registration, custody receipt, checksum and successful retrieval are distinct evidence steps. A link or database row alone is not archival proof.

## 7. Core components and responsibilities

- <b>M1 Project Registry:</b> project ID, owner, scope, originating system, status, risk class, dates and linked authorisations.
- <b>Master Code Registry Adapter:</b> reads verified register records and version statuses; flags missing or disputed instruments; does not approve or amend them.
- <b>Authorisation Service:</b> creates and evaluates scoped service grants; records approval, expiry, revocation and permitted operations.
- <b>Evidence and Source Catalogue:</b> source identity, URL/file reference, access date, rights/constraints, checksum where available and provenance.
- <b>Research Run Manager:</b> method, software/model versions, parameters, inputs, outputs, reviewer and reproducibility metadata.
- <b>Artifact Catalogue:</b> document/code/dataset/model identity, version, owner, classification, checksum, retention and archive handover status.
- <b>Evaluation and Corrective Action:</b> acceptance criteria, findings, risk, action owner, evidence, status and closure verification.
- <b>Integration Gateway:</b> versioned contracts, scoped credentials, idempotency, rate limits, request/response audit and adapter isolation.
- <b>Audit and Observability:</b> actor, action, target, timestamp, result, correlation ID, monitoring and alerting.

## 8. Data architecture and separation

Use a relational system of record for project, authorisation, provenance, workflow, audit metadata and references to artefacts. Store file bytes in private object storage rather than database blobs by default. Keep each system's internal source records and research datasets in its own controlled workspace or store. MATRIX 1 should retain only the minimum metadata and authorised copies needed for coordination.

Minimum entities: System; InstrumentVersion; Project; ProjectMembership; ServiceGrant; DataAsset; SourceRecord; ResearchRun; Artifact; Review; Approval; AuditEvent; IntegrationEndpoint; Job; RetentionRule; Incident.

Every record needs a stable ID, owning system, classification, timestamps, provenance, lifecycle state and retention rule. Cross-system foreign references should identify the owner and authorised reference, not expose underlying content automatically.

Do not store raw conversations, credentials, unnecessary personal data or restricted research data by default. Define retention and deletion policy before collecting such information.

## 9. Interface and integration design

- Use versioned REST/JSON APIs for synchronous operations; document OpenAPI contracts.
- Use asynchronous jobs/events for long-running research, extraction, AI processing and bulk file operations.
- Every cross-system request carries project ID, requesting system, source/target system, purpose, scope, grant ID, correlation ID and idempotency key.
- Events are notifications, not authority grants. Consumers re-check authorisation before acting.
- Use explicit publish/subscribe allowlists; do not broadcast documents or records across all systems.
- Connectors are adapters. Provider failure must not corrupt core project or evidence records.
- All external write actions require distinct approval and execution states; store outcome and provider reference.

## 10. Security and privacy architecture

- Individual user identities; no shared master token as the sole production control.
- Role-based permissions combined with attributes such as system, project, data classification, purpose and grant expiry.
- Default-deny policies at API and database/object layers; negative cross-system tests are mandatory.
- Secrets held only in server-side secret stores; never committed to source or exposed to browser bundles.
- TLS in transit and encryption at rest through managed controls; key rotation and backup protection.
- Audit events are append-only to ordinary application roles; administrative correction is separately logged.
- Validate uploaded file type, size, content and parser behavior; scan where supported; isolate risky formats.
- SSRF controls for URL fetchers: canonicalise URLs, resolve and block private/link-local/reserved IP ranges, re-check redirects, apply egress controls and timeouts.
- Privacy-by-design: minimise collection, document purpose and lawful basis where applicable, set retention, support applicable data-subject rights and assess cross-border processing.
- AI output is labelled as machine-assisted where appropriate; provenance, uncertainty, reviewer and model/version are recorded.

## 11. Deployment topology recommendation

Recommended initial topology: one web/API deployment for the MATRIX 1 coordination surface; one managed relational database; one private object store; one queue/job mechanism only when asynchronous workloads require it; and separately scoped external connectors. Keep independent systems logically separated from the beginning. Use separate projects/deployments later if independent owners need release autonomy or stronger isolation.

Provider-neutral target capabilities: managed PostgreSQL, individual identity, private object storage, backup/restore, queue/worker, secret management, observability, regional configuration and exportability. Supabase, Vercel and GitHub are candidates already present in the technical context, not mandated or newly authorised selections.

Do not deploy heavy scientific computation, long-running AI inference or mission/telemetry workloads as long synchronous web requests. Use bounded worker jobs and a separately assessed compute environment.

## 12. Proposed architecture decisions

| ID | Decision | Proposed disposition |
| --- | --- | --- |
| ADR-001 | Modular monolith first | Preferred; lower operational complexity with clear boundaries |
| ADR-002 | Relational system of record | Preferred; relationships, transactions, migrations and audit metadata |
| ADR-003 | Private object storage | Preferred; file lifecycle and access controls |
| ADR-004 | Default-deny cross-system access | Mandatory architecture principle |
| ADR-005 | API-first integration | Preferred; versioned and testable interfaces |
| ADR-006 | Durable asynchronous processing | Conditional on workload duration, retries and resource needs |
| ADR-007 | Provider choice | Open; requires cost, region, plan, security, access and export review |
| ADR-008 | Data residency and retention | Open; requires data inventory, legal/privacy assessment and owner decisions |
| ADR-009 | Microservices | Deferred; no demonstrated initial need |
| ADR-010 | Agent execution | Out of initial scope; separate mandate and security review required |

## 13. Principal risks and mitigations

- <b>Unresolved governance authority:</b> keep draft; require authority evidence and a decision record.
- <b>Cross-system leakage:</b> separate ownership, default deny, database/object policies and negative tests.
- <b>Legacy Code2 persistence limitations:</b> migration plan, backups, transactional tests and restore drill.
- <b>Shared-token authentication:</b> individual identities, scoped grants and session revocation.
- <b>Incomplete approval execution:</b> explicit approve/execute/reject lifecycle, idempotency and result capture.
- <b>External URL/connector abuse:</b> egress rules, URL/IP/redirect validation, quotas and sandboxing.
- <b>Cost and plan limits:</b> budget envelope, usage monitoring and approval before provisioning.
- <b>Data protection and jurisdiction:</b> data inventory, purpose/lawful-basis review, retention and region review.
- <b>Archive status overclaimed:</b> OBE receipt, checksum, location, retention and retrieval test.
- <b>Scope expansion:</b> one demonstrator, staged release and change control.

## 14. Verification and acceptance strategy

1. Architecture review confirms each system has an owner and distinct trust boundary.
2. An unauthorised user from System A cannot read, search, export or mutate System B data through UI, API, database or object storage.
3. Expired, revoked and out-of-scope service grants fail closed.
4. Events without valid grant references cannot trigger cross-system reads or writes.
5. External provider failure leaves source records and project state consistent.
6. A research run can be reconstructed from recorded source, input hashes, code/model versions and parameters to the extent permitted by source rights.
7. Backup restoration is tested, not merely configured.
8. OBE handover has a stable document ID, checksum, custody location and successful retrieval evidence.
9. Security tests include SSRF redirects, unsafe uploads, secret exposure, IDOR, role escalation and audit tampering.
10. Performance and low-bandwidth acceptance thresholds are set from real pilot usage before production approval.

## 15. Implementation sequence

- <b>A0 — Governance gate:</b> confirm authority, owners, code registry, instrument status and service-grant model.
- <b>A1 — Architecture baseline:</b> review and approve M1-ARCH-001; decide open ADRs; map requirements to components.
- <b>A2 — Core foundation:</b> build project registry, identity integration, policy enforcement, audit and artifact metadata.
- <b>A3 — First service interfaces:</b> implement one read-only code service and one controlled document handover interface; test revocation.
- <b>A4 — Demonstrator:</b> run a public/synthetic research item through provenance, bounded Code2 work, JOSE review if authorised, and OBE receipt/retrieval.
- <b>A5 — Pilot and assurance:</b> independent security, privacy, reliability and user-acceptance review; resolve critical findings.
- <b>A6 — Controlled expansion:</b> add further systems, connectors and workflows only after acceptance and explicit owner approval.

## 16. Required engineering artefacts

Approved architecture description and viewpoint catalogue; system context, component, deployment, data-flow and trust-boundary diagrams; Architecture Decision Records; interface catalogue and versioned OpenAPI specifications; data dictionary, classification scheme, retention schedule and migration plan; threat model and security/privacy assessment; requirements-to-components-to-tests traceability matrix; CI pipeline, dependency lock, test suite, release manifest and rollback procedure; backup/restore and incident-response runbooks; pilot report and independent acceptance record.

## 17. Standards and reference baseline

- ISO/IEC/IEEE 42010:2022 — architecture description structure and viewpoints.
- ISO/IEC/IEEE 15288:2023 — system life-cycle process framework.
- ISO/IEC 25010:2023 — product quality model.
- ISO/IEC/IEEE 12207:2026 — software life-cycle processes; verify applicability and edition in the project standards register.
- ISO/IEC/IEEE 29148:2018 — requirements engineering reference; verify current revision status before contractual use.
- NIST Cybersecurity Framework 2.0 and selected NIST SP 800-53 controls as tailored security references.
- OWASP Application Security Verification Standard and API Security Top 10 as application/API test references.

Standards are references for tailoring, not a claim of certification or conformance. Implementation teams must use authorised copies.

## 18. Open decisions and approval

Identify the competent MATRIX 1 architecture approval authority and evidence its mandate; confirm each independent system's authorised interface owner; confirm data classification, privacy, retention and cross-border processing requirements; choose provider, region, plan and budget only after documented comparison and explicit approval; confirm the first demonstrator uses a separate synthetic-data environment; approve the service-grant schema and revocation authority; and approve the architecture baseline and accepted/deferred/rejected ADRs.

<b>Approval status: NOT APPROVED.</b> Until formally approved, this document is a design proposal and may be used for review and planning only.

<b>Document handling:</b> Notion working record created. OBE accession and custody verification have not been recorded. Editable Word export remains outstanding.
