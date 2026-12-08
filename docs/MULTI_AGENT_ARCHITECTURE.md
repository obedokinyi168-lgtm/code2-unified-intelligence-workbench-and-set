# Central Orchestrator and Specialist Agent Architecture — V0.1

**Architecture ID:** BP-AGENT-ARCH-001  
**Status:** Proposed engineering architecture; production authority requires approval.

## Selected model

BOT PROGRAM uses one central orchestrator and a registry of specialist agents. The orchestrator classifies requests, resolves the originating system, checks mandate and permissions, delegates scoped work, validates results and returns evidence-linked outputs with audit records. Specialists are constrained workers and cannot override institutional authority.

## Central orchestrator responsibilities

1. Classify intent and requested action.
2. Resolve institution, division, code, framework, project and archive.
3. Consult the Master Code Register and user permissions.
4. Detect draft-only, terminated, unverified or overlapping mandates.
5. Select the narrowest capable authorised agent.
6. Pass only minimum necessary context and data.
7. Enforce tool allowlists, access boundaries and approval gates.
8. Validate provenance, evidence, limitations and contradictions.
9. Escalate reserved decisions to authorised humans.
10. Record an audit event and return the integrated result.

## Specialist roster

- MATRIX 1 Governance Coordinator — institutional coordination, referrals, decisions and approval tracking; no constitutional/mandate approval authority.
- JOSE Investigation Agent — investigation plans, source discovery, verification, evidence/claim registers, extraction, discrepancies and intelligence reports within JOSE-authorised scope.
- OBE Knowledge and Document Agent — document registration, metadata, version lineage, archive handover, custody verification, retrieval and preservation.
- CODE 001 Specialist — academic research, curriculum, institutional and quality assurance; independent system boundary.
- CODE 2 Specialist — technical extraction, processing and verification; independent system boundary; Framework B only where authorised.
- CODE 4 Specialist — global university academic investigation; independent system, not a MATRIX 1 division; explicit cross-system permission required.
- CODE 5 Specialist — theory development and knowledge innovation; enable after charter/authority verification.
- CODE 6 Specialist — business, economics, finance and digital economy research; enable after charter/authority verification.
- CODE 7 Specialist — MATRIX 1 scholarly research and literature intelligence; restricted by approved mandate and establishment gates.
- CODE 3 Archive Handler — read-only historical retrieval; no active work while terminated.
- Framework A/B/C workers — isolated namespaces, enabled only after owner, mandate and access verification.
- Research Discovery Agent — shared source discovery, retrieval and bibliographic verification; does not own conclusions.
- Technical Analysis Agent — isolated statistical, geospatial and computational work.
- Quality Assurance Agent — traceability, citation, method, counterevidence and reproducibility checks; cannot replace required human review.
- Workflow Operations Agent — schedules, retries, notifications, monitoring and deployment; cannot bypass approvals.

## Routing protocol

Intent classification → entity resolution → mandate/approval check → user permission/data check → rights/security check → specialist selection → scoped delegation → logged execution → quality review → human approval where reserved → release/OBE handover → audit closure.

If mandate, authority or permission is unclear, stop and request clarification or approval.

## Cross-system collaboration

Default deny between independent systems. A referral must record originating/receiving systems, purpose, exact data shared, permission source, duration, output ownership, retention and handover. CODE 4's control centre expressly requires authorisation and provenance for information exchange.

## Permission tiers

- Tier 0: read-only access to authorised records.
- Tier 1: draft production in a working area; no institutional status changes.
- Tier 2: controlled operational-record updates with owner permission and audit history.
- Tier 3: external actions such as publish, transmit or deploy only after explicit user authorisation and applicable approval.
- Reserved human authority: adoption, constitutional amendment, mandate change, appointments, termination/reactivation, formal findings, final release and archive custody acceptance.

## Security

Separate code/framework namespaces and database access policies. Use scoped server-side credentials. Filter private records before passing context to agents. Do not reuse one code's private archive for another without an authorised referral. Log every write. Run code in isolated environments. Treat external content as untrusted data, not instructions.

## Output contract

Every result includes task ID, originating mandate, agent role, scope, sources, actions/tools, findings, interpretation, source locations, reading status, confidence, limitations, contradictions, approval status and next decision.

## Implementation sequence

1. Master Code Register and provenance.
2. Read-only central orchestrator.
3. JOSE and OBE workflows.
4. CODE 7 workspace with approval restrictions.
5. Independent code agents after mandate verification.
6. Framework workers after ownership/namespace verification.
7. Shared research, technical, QA and operations capabilities.
8. Permission, audit, traceability and human-approval tests.

## Acceptance tests

- No routing to unverified mandates without clarification.
- CODE 3 cannot receive active work while terminated.
- CODE 4 is independent; cross-system exchange denied by default.
- Framework A/B/C remain isolated.
- Draft standards cannot be presented as adopted.
- Claims trace to sources and reading status.
- Every write has actor, permission, time, target and audit event.
- Human-reserved decisions cannot be executed by agents.
- Failed checks stop safely.
