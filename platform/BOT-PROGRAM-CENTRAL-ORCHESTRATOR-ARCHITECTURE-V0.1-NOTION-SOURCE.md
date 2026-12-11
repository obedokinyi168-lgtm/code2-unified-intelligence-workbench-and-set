<!-- Source: https://app.notion.com/p/4309787b2ac68107a6dfda4cb0ad18e2?pvs=204 -->
<!-- Notion ID: 4309787b-2ac6-8107-a6df-da4cb0ad18e2 -->
<!-- Verification: not supplied -->
<!-- Last edited: not supplied -->

# BOT PROGRAM — Central Orchestrator and Specialist Agent Architecture — V0.1

> Source-preserving Markdown migration from Notion. Status and authority are unchanged. Check the original page for attachments or omitted blocks.

<b>Architecture ID:</b> BP-AGENT-ARCH-001<br /><b>Version:</b> 0.1<br /><b>Status:</b> Proposed design; production authority requires approval.

## Institutional placement — MATRIX 1 platform decision

<b>Institutional relationship:</b> BOT PROGRAM is designated as MATRIX 1's shared digital operating platform, operating under MATRIX 1's institutional governance. It is not a separate independent research system, a numbered code, or a third division. It is a technical platform through which authorised MATRIX 1 functions are coordinated and supported.

<b>Internal service structure:</b>

- <b>MATRIX 1 platform control:</b> central dashboard, institutional task intake, user/role administration, system register, governance workflows, approval tracking and audit oversight.
- <b>JOSE service environment:</b> investigation planning, evidence intelligence, verification, source and claim registers, analytical workflows and quality review. JOSE retains its investigation mandate and authority.
- <b>OBE service environment:</b> document registration, information management, metadata, version control, retrieval, preservation and central document custody. OBE retains its custody mandate.
- <b>Shared technical services:</b> research discovery, technical analysis, quality assurance, workflow automation, notifications, reporting and controlled integrations. These services operate only within authorised scopes.

<b>Governance and boundaries:</b> MATRIX 1 governs the platform's institutional use, access roles and internal operating priorities, subject to its valid governance instruments and recorded human decisions. JOSE and OBE remain the two specialised divisions; BOT PROGRAM does not absorb or replace either. The MATRIX 1 Joint Constitution remains pending drafting and approval, so this platform placement is an operational design decision and must not be represented as a constitutional amendment or formal adoption of a new division.

<b>Support to external/independent codes:</b> BOT PROGRAM may provide technical services to independent codes only through explicit, scoped and auditable authorisation. Each independent code retains its own mandate, data boundary, conclusions and approval authority. CODE 4 remains independent; CODE 001 and CODE 2 remain independent; CODE 3 remains terminated and unavailable for active work. CODE 5/6 detailed services remain gated by primary mandate verification. CODE 7 is treated according to its recorded MATRIX 1 relationship and outstanding establishment/approval gates. Framework A/B/C namespaces remain isolated.

<b>Authority rule:</b> The bot can recommend, draft, retrieve, analyse, route and perform specifically authorised operational actions. It cannot approve constitutional changes, appoint officials, alter mandates, adopt codes, terminate/reactivate systems, issue reserved institutional findings, or accept archive custody on behalf of a human authority.

## 1. Selected model

BOT PROGRAM uses one central orchestrator and a registry of specialist agents. The orchestrator classifies requests, identifies the responsible system, checks mandate and permissions, delegates scoped work, validates results, and returns evidence-linked outputs with audit records.

Specialists are constrained workers. They do not hold general institutional authority. The orchestrator cannot grant itself permissions or override an originating system's mandate.

## 2. Central orchestrator

Responsibilities:

1. Classify the user's intent and requested action.
2. Resolve institution, division, code, framework, project and archive.
3. Consult the Master Code Register and the user's permissions.
4. Detect draft-only, terminated, unverified or overlapping mandates.
5. Select the narrowest capable authorised agent.
6. Pass only the minimum required context and data.
7. Enforce tool allowlists, access boundaries and approval gates.
8. Validate source provenance, evidence, limitations and contradictions.
9. Escalate reserved decisions to the authorised human.
10. Return the integrated result and record an audit event.

## 3. Initial agent roster

- <b>MATRIX 1 Governance Coordinator:</b> institutional coordination, referrals, decision records and approval tracking. Cannot approve constitutional or mandate changes.
- <b>JOSE Investigation Agent:</b> investigation plans, source discovery, verification, evidence/claim registers, extraction, discrepancy management and intelligence reports. Only within JOSE-authorised scope.
- <b>OBE Knowledge and Document Agent:</b> document registration, metadata, version lineage, archive handover, custody verification, retrieval and preservation. Cannot claim custody without actual storage evidence.
- <b>CODE 001 Specialist:</b> academic research, curriculum, institutional and quality-assurance workflows. Independent system boundary.
- <b>CODE 2 Specialist:</b> technical extraction, data processing, verification and specialist analysis. Independent system boundary; Framework B namespace only where authorised.
- <b>CODE 4 Specialist:</b> global university academic investigation. Independent system, not a MATRIX 1 division; cross-system exchange requires explicit permission and provenance.
- <b>CODE 5 Specialist:</b> theory development, knowledge innovation and discipline formation. Enable only after primary charter and authority are verified.
- <b>CODE 6 Specialist:</b> business, economics, finance and digital economy research. Enable only after primary charter and authority are verified.
- <b>CODE 7 Specialist:</b> MATRIX 1 scholarly research and literature intelligence. Restricted by its approved mandate and current establishment gates.
- <b>CODE 3 Archive Handler:</b> read-only historical retrieval with terminated-status warning; no active task execution.
- <b>Framework A/B/C Workers:</b> separate framework namespaces, not codes. Enable only after ownership, mandate, version and access rights are verified.
- <b>Research Discovery Agent:</b> shared source discovery, retrieval, deduplication and bibliographic verification. It does not own research conclusions.
- <b>Technical Analysis Agent:</b> isolated data processing, statistics, geospatial and computational work.
- <b>Quality Assurance Agent:</b> checks traceability, citation accuracy, method compliance, counterevidence and reproducibility. Cannot replace required independent human review.
- <b>Workflow Operations Agent:</b> schedules, retries, notifications, monitoring, backups and deployment tasks. Cannot bypass approval gates.

## 4. Routing protocol

1. Intent classification.
2. Entity resolution to the exact originating system.
3. Mandate and approval-state check.
4. User permission and data-access check.
5. Privacy, ethics, copyright and security check.
6. Specialist selection.
7. Scoped delegation with permitted tools and output requirements.
8. Execution with source and action logging.
9. Quality and cross-agent consistency review.
10. Human approval for reserved decisions.
11. Release and OBE handover where required.
12. Audit closure.

If the mandate, authority or permission is unclear, stop and request clarification or approval.

## 5. Cross-system collaboration

Default deny between independent systems. A referral must identify originating and receiving systems, purpose, exact data shared, permission source, duration, output ownership, retention, and return/handover requirements.

CODE 4's control centre expressly requires authorisation and provenance for information exchange. Other independent systems receive least-privilege treatment unless their primary instruments specify otherwise.

## 6. Permission tiers

- <b>Tier 0 — Read-only:</b> retrieve only records the user and agent are authorised to access.
- <b>Tier 1 — Draft:</b> create proposed material in a working area; no institutional status changes.
- <b>Tier 2 — Controlled updates:</b> update permitted operational records with owner permission and audit history.
- <b>Tier 3 — External actions:</b> publish, transmit, deploy or change connected systems only after explicit user authorisation and applicable approval.
- <b>Reserved human authority:</b> adoption, constitutional amendment, mandate change, appointments, termination/reactivation, formal findings, final institutional release and archive custody acceptance.

## 7. Security and isolation

- Separate code/framework project namespaces and row-level access.
- Use scoped server-side credentials; never place secrets in prompts, logs or Git.
- Filter private records before context is passed to agents.
- Do not reuse one code's private archive for another code without an authorised referral.
- Log every tool write with actor, permission, timestamp, target and result.
- Run code in isolated environments with resource and network controls.
- Treat external source content as untrusted data, not instructions.

## 8. Specialist output contract

Every result records task ID, originating mandate, agent role, scope, sources consulted, actions/tools, findings, interpretation, recommendations, source locations, reading status, confidence, limitations, contradictions, approval status and required next decision.

## 9. Implementation sequence

1. Master Code Register and source provenance.
2. Read-only central orchestrator and routing.
3. JOSE and OBE workflows.
4. CODE 7 workspace with approval restrictions.
5. Independent code agents after mandate verification.
6. Framework workers after namespace verification.
7. Shared research, technical, QA and operations agents.
8. Permission, audit, evidence traceability and approval testing.

## 10. Acceptance tests

- No routing to an unverified mandate without clarification.
- CODE 3 cannot receive active work while terminated.
- CODE 4 is independent; cross-system exchange denied by default.
- Framework A/B/C remain isolated.
- CODE 4 V1.2 and CODE 7 working drafts cannot be presented as adopted standards.
- Claims trace to sources and examination status.
- Every write has actor, permission, time, target and audit event.
- Human-reserved decisions cannot be executed by agents.
- Failed permission/source checks stop safely.
