# Full System Integration Programme

**Programme status:** Authorised for planning and controlled implementation only where the relevant authority and evidence exist. This document does not certify that integration is implemented or operational.

**Governance model:** MK provides supreme governance and institutional coordination under MK Constitution V1.0. Each constituent retains its specialised identity, mandate, internal structure, records, access controls, archive, version history and delegated operational autonomy under MK. The integration model is federated interoperability, not merger or absorption.

## 1. Purpose

Establish secure, auditable and explicitly authorised information exchange across the institutional systems and their supporting technical platform. The programme must preserve independence while enabling compatible identity standards, metadata, interfaces, workflows, provenance and audit.

## 2. Scope register

### 2.1 Current MK constituent directory

The controlling baseline is MK Master Governance and Integration Register V1.5 (MK-MGIR-001, control date 13 December 2026), which lists ten constituents. V1.4 is retained as the historical pre-onboarding baseline:

1. MATRIX 1 — Business, Economics, Finance and Digital Economy Research System (former CODE 6).
2. MATRIX 2 — Content Research, Development and Knowledge Production System.
3. MATRIX 3 — Geographical Research System (former CODE 8).
4. MATRIX 4 — Research Operations Framework (former CODE 7).
5. MATRIX 5 — Technical Research System (former CODE 002).
6. MATRIX 6 — Academic Research System (former CODE 001).
7. MATRIX 7 — Theory Development, Knowledge Innovation and Discipline Formation System (former CODE 5).
8. MATRIX 8 — Universal Knowledge System.
9. OBEJOSEMATRIX — Independent Research Investigation, Intelligence and Archival System. JOSE (investigation and evidence intelligence) and OBE (document registration, preservation and archival custody) are specialist functions within this constituent system, not additional peer constituents.
10. REFERENCING SYSTEM — Independent reference discovery, authentication, verification and reference intelligence system (MK-C10), onboarded by MK decision MK-ONB-RS-001 dated 13 December 2026.

MK is the supreme governance authority under MK Constitution V1.0. Each constituent retains its specialised identity, mandate, internal structure, records, version history and delegated operational autonomy under MK.

### 2.2 REFERENCING SYSTEM — onboarded constituent and implementation boundary

The REFERENCING SYSTEM Constitution V1.0 was ratified on 13 December 2026 under RS-RAT-001. Its Division 02 — Reference Authentication and Verification Charter V1.0 (RS-DIV-02-001) was also ratified/authorised on 13 December 2026. The REFERENCING SYSTEM is a distinct system with its own mandate and governance. It was formally onboarded as MK-C10 by MK decision MK-ONB-RS-001 on 13 December 2026 and entered in MK-MGIR-001 V1.5. Its independent identity and governance remain intact. Onboarding does not imply operational establishment, appointments, completed registers, infrastructure, testing or operational acceptance.

### 2.3 Legacy identifiers and unresolved crosswalk

The following former identifiers are crosswalk entries, not separate peer constituents in addition to the MATRIX systems: CODE 6 → MATRIX 1; CODE 8 → MATRIX 3; CODE 7 → MATRIX 4; CODE 002 → MATRIX 5; CODE 001 → MATRIX 6; CODE 5 → MATRIX 7.

CODE 4 — Global University Academic Investigation Program — is not mapped as a current constituent in V1.4. Its originating instrument, historical status and relationship to the current directory remain unresolved and must be determined through a source-backed crosswalk. Do not assign CODE 4 to a MATRIX system by inference. Preserve the recorded termination history of CODE 3 and the separate namespaces of Frameworks A/B/C. Do not silently reactivate or renumber historical records.

The BOT PROGRAM repository and application are technical infrastructure, not an additional institutional constituent or source of governance authority.

### 2.4 Inventory reconciliation record

The Stage 1 inventory review is documented in `docs/MK/STAGE_1_INSTITUTIONAL_INVENTORY_RECONCILIATION_V1.0.md`. MK-ONB-RS-001 admits the REFERENCING SYSTEM as MK-C10 and MK-MGIR-001 V1.5 records the ten-constituent directory. Other corrective actions, primary-source recovery and formal Stage 1 closure remain open.

## 3. Non-negotiable independence safeguards

1. Technical integration does not merge constituents, transfer ownership, or create an additional hierarchy between constituent systems; MK's constitutional governing authority remains in force.
2. MK governance is exercised through its valid constitutional authority and documented decisions.
3. Each system owns and controls its own records, work products, operational decisions and approvals.
4. Cross-system access and information exchange require explicit authorisation, a defined purpose, minimum necessary data, and an audit record.
5. Shared standards and infrastructure do not create shared ownership or automatic access.
6. Draft, approved, implemented, tested, deployed and independently verified are distinct status values.
7. Software configuration, tests or deployment cannot ratify a constitution, appoint an officer or approve institutional policy.
8. Preserve version lineage, source provenance, evidence quality, retention rules and archival custody.

## 4. Target integration architecture

The target architecture has five layers:

1. **Governance and authority:** authoritative system register, constitutional/version register, decision register, delegation and approval records.
2. **Identity and access:** distinct system identities, authenticated users, scoped roles, least privilege, separation of duties and revocation.
3. **Interoperability:** documented APIs, event/message contracts, common metadata and identifiers, schema versioning, validation and error handling.
4. **Specialist services:** research acquisition and analysis, JOSE investigation, OBE document custody, reference verification, content production and approved AI services.
5. **Assurance:** audit logs, provenance, security monitoring, backups, recovery, testing, incident handling and independent readiness review.

No universal database or shared archive should erase system boundaries. Where shared technical infrastructure is used, enforce tenant/system boundaries in the database and application layers.

## 5. Technical workstreams

- GitHub: source control, protected branches, reviewed changes, migration history and release evidence.
- Supabase: authentication, scoped authorisation, databases, row-level security, audit records and storage boundaries.
- Vercel: controlled application hosting, preview/production separation, deployment checks and rollback.
- Firecrawl: external research acquisition with source URL, retrieval time, provenance and permitted-use metadata.
- Notion: optional shared context layer only for records expressly authorised for exchange.
- JOSE: independent analysis and investigation workflows.
- OBE: document registration, classification, custody, preservation, retrieval and retention.
- REFERENCING SYSTEM: bibliographic discovery, reference authentication, metadata validation, source matching and verification outcomes.
- AI agents: disabled by default until each agent has an approved mandate, scoped tools, access policy, human approval gates, logging, evaluation and rollback.

Credentials and secrets must never be committed to source control. Use server-side secret management and least-privilege credentials.

## 6. Implementation stages and acceptance evidence

| Stage | Work | Minimum completion evidence |
|---|---|---|
| 1 | Institutional inventory | Reconciled master register and discrepancy log |
| 2 | Governance compatibility | Authority matrix, constitutional/version review and decisions |
| 3 | Architecture | Approved architecture, data-flow maps and threat model |
| 4 | Identity and access | System identities, role model, access tests and revocation tests |
| 5 | Data architecture | Data dictionary, ownership map, retention and classification rules |
| 6 | Interfaces | Versioned API/message contracts and contract tests |
| 7 | Reference integration | Verified reference workflow and provenance records |
| 8 | JOSE–OBE workflow | Investigation-to-archive handoff, custody and retrieval tests |
| 9 | Platform integration | GitHub/Supabase/Vercel configuration evidence and environment separation |
| 10 | Research intelligence | Source capture, extraction, traceability and quality evaluation |
| 11 | Security and audit | RLS/permission tests, audit coverage, secrets review and incident plan |
| 12 | Interoperability testing | Positive, negative, isolation and failure-recovery test reports |
| 13 | Controlled pilot | Approved pilot scope, participants, logs and issue register |
| 14 | Independent audit | Findings, remediation evidence and readiness recommendation |
| 15 | Certification and activation | Explicit competent-authority decision and signed activation record |

A stage may be marked complete only when its acceptance evidence is recorded and reviewed. Otherwise mark it proposed, in progress, blocked or not verified.

## 7. Initial dependency order

Start with authoritative register reconciliation and governance boundaries. The Stage 1 first-pass review is recorded, but formal closure remains pending the corrective actions in the Stage 1 report, including implementation of the REFERENCING SYSTEM onboarding decision, primary-source recovery and a source-backed CODE 4 crosswalk. Then approve the architecture and data classification. Implement identity and system isolation before enabling cross-system interfaces. Integrate reference verification and JOSE–OBE workflows after access and custody controls exist. Run security and interoperability tests before any operational pilot. Activate AI agents only after all relevant governance and safety gates pass.

## 8. Risks and controls

- **Constitutional conflict:** pause affected work; refer to competent governance authority.
- **Unauthorised data access:** deny by default; test system-level isolation and log access.
- **Incorrect or unverified records:** retain provenance and verification state; do not promote uncertain data.
- **Credential exposure:** secret scanning, rotation and restricted server-side storage.
- **AI overreach:** disable agents by default; use scoped tools and human approval.
- **Archive ambiguity:** define originating ownership, OBE custody, retention and retrieval responsibilities.
- **False completion claims:** require evidence, reviewer and date for every status transition.

## 9. Current implementation boundary

This document records the target programme and its acceptance criteria. It does not establish that the listed systems are technically connected, that all registers are reconciled, that APIs or integrations exist, that agents are enabled, or that the programme has passed testing. The existing BOT PROGRAM repository remains a software platform and does not become an institutional authority.

## 10. Change control

All changes to this programme must be committed with a descriptive message, reviewed against the authoritative governance instruments, and linked to evidence. Material changes to institutional mandates, constitutions, appointments or approval authority require the appropriate institutional decision outside the software commit process.

## Stage 4 — MATRIX 2 constituent audit record (13 December 2026)

The first-pass repository-evidence review for MATRIX 2 has been completed under audit ID **MK-ST4-M2-AUD-001**, Version 1.0.

Controlled report:
- `docs/MK/MATRIX_2_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md`
- Status: first-pass repository review completed; primary V2 instrument recovery, 15-division verification, implementation testing and independent assurance remain open.

The review confirms MATRIX 2's current directory identity and the recorded direction to implement V2. It did not locate a complete authoritative V2 instrument, formal constituent approval pack, controlled 15-division register, populated MATRIX 2 registers, representative V2 output evidence or operational test results in the reviewed repository. General MK framework references do not substitute for MATRIX 2's own approved procedures.

**Preliminary result:** AMBER — evidence incomplete, not a finding of institutional failure. MATRIX 2 is not certified fully implemented, deployed, tested or operationally accepted.

Corrective actions MK-M2-01 through MK-M2-10 are recorded in the audit report. The next gate is recovery and verification of the authoritative MATRIX 2 V2 source pack, followed by register/output inspection and workflow testing. Proceed to MATRIX 3 after the MATRIX 2 evidence gate is resolved or formally recorded as blocked.

## Stage 4 — MATRIX 3 constituent audit record (13 December 2026)

The first-pass repository-evidence review for MATRIX 3 has been completed under audit ID **MK-ST4-M3-AUD-001**, Version 1.0.

Controlled report:
- `docs/MK/MATRIX_3_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md`
- Status: first-pass repository review completed; constitutional source recovery, formal verification of the 20-division architecture, operating-instrument recovery and implementation testing remain open.

The review confirms MATRIX 3's identity and former CODE 8 crosswalk. The 20-division architecture remains approved in principle; the reviewed repository did not establish formal constitutional ratification, a controlled current version, approved division mandates, geographical/source registers, archival operations or operational test results.

**Preliminary result:** AMBER — evidence incomplete, not a finding of institutional failure. MATRIX 3 is not certified fully implemented, deployed, tested or operationally accepted.

Corrective actions MK-M3-01 through MK-M3-10 are recorded in the audit report. MATRIX 2's separate audit MK-ST4-M2-AUD-001 remains open; this MATRIX 3 review does not close or waive MATRIX 2 actions. The next constituent review is MATRIX 4.



## Stage 4 — MATRIX 4 constituent audit record (13 December 2026)

The first-pass repository-evidence review for MATRIX 4 has been completed under audit ID **MK-ST4-M4-AUD-001**, Version 1.0.

Controlled report:
- `docs/MK/MATRIX_4_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md`
- Status: first-pass repository review completed; originating CODE 7 instrument recovery, formal lineage/renumbering evidence, current MATRIX 4 charter, governance and operational verification remain open.

The review confirms MATRIX 4's directory identity as the Research Operations Framework (former CODE 7) and its high-level remit of research operations, planning, coordination and process control. The preliminary legacy Master Code Register references a CODE 7 Establishment Charter/Proposed Constitution V1.0, Mobilisation and Action Register V1.0, and Research Operations and Evidence Management Framework Working Draft 1.0. However, the primary instruments and a competent adoption/lineage decision were not located in the reviewed repository. Stage 3 had already warned against automatically transferring legacy CODE 7 approval or mobilisation status to MATRIX 4.

**Preliminary result:** AMBER — evidence incomplete, not a finding of institutional failure. MATRIX 4 is not certified fully implemented, tested, deployed or operationally accepted.

Corrective actions MK-M4-01 through MK-M4-10 are recorded in the audit report. MATRIX 2 and MATRIX 3 corrective actions remain open independently; this review does not close or waive them. The next constituent review is MATRIX 5.


## Stage 4 — remaining constituent first-pass audits (13 December 2026)

First-pass repository-evidence reports have been added for:
- MATRIX 5 — Technical Research System (former CODE 002): `docs/MK/MATRIX_5_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md`, MK-ST4-M5-AUD-001.
- MATRIX 6 — Academic Research System (former CODE 001): `docs/MK/MATRIX_6_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md`, MK-ST4-M6-AUD-001.
- MATRIX 7 — Theory Development, Knowledge Innovation and Discipline Formation System (former CODE 5): `docs/MK/MATRIX_7_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md`, MK-ST4-M7-AUD-001.
- MATRIX 8 — Universal Knowledge System: `docs/MK/MATRIX_8_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md`, MK-ST4-M8-AUD-001.
- OBEJOSEMATRIX — Independent Research Investigation, Intelligence and Archival System: `docs/MK/OBEJOSEMATRIX_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md`, MK-ST4-OBEJOSE-AUD-001.

Each report records identity, mandate context, repository evidence and limitations, governance compatibility requirements, corrective actions and preliminary status. All are first-pass repository reviews only, not independent audits or operational acceptance certificates.

Evidence qualifications:
- MATRIX 5: CODE 002 V7/V8 source instruments and disputed Section 78 require recovery; Framework B remains a separate namespace pending authoritative lineage evidence.
- MATRIX 6: CODE 001 Version 6 / Release 0.5 is recorded as M1/non-final; Framework A attribution remains separate and unverified.
- MATRIX 7: approval and a 15-division design are recorded in project history, but primary charter, approval record and controlled division schedule were not located.
- MATRIX 8: ratification is recorded in project context and MK V1.4; exact Constitution V1.0, five schedules and M8-RAT-001 require repository preservation and verification.
- OBEJOSEMATRIX: JOSE and OBE remain specialist functions within one constituent. Their constitutions, joint governance instrument, current registers, actual archival custody and operational tests require primary evidence.

**Stage 4 first-pass coverage:** MATRIX 1–8 and OBEJOSEMATRIX each have a first-pass audit report on record. This completes initial constituent-by-constituent repository review coverage, not corrective-action closure. All corrective actions remain open independently. The MATRIX 1 audit was prepared against V1.3 and requires refresh against V1.4 during controlled audit-register consolidation.

**Stage 4 disposition:** FIRST-PASS AUDIT COVERAGE COMPLETE — AMBER / NOT CERTIFIED. Primary-source recovery, corrective-action closure, current version/structure verification, implementation testing and independent assurance remain outstanding. The REFERENCING SYSTEM is now onboarded as MK-C10 in MK-MGIR-001 V1.5 under MK-ONB-RS-001. It is included in the MK directory but is not certified operational; its implementation and evidence actions remain open.


## MK onboarding decision — REFERENCING SYSTEM (13 December 2026)

MK decision **MK-ONB-RS-001** admits the REFERENCING SYSTEM as the tenth constituent, **MK-C10**. The decision record is `docs/MK/MK_ONBOARDING_DECISION_MK-ONB-RS-001.md`; the controlling register is MK-MGIR-001 V1.5. Preserve the system's separate constitution, mandate, governance, divisions, registers, archive, version history and delegated autonomy. No merger or automatic data access is authorised. Onboarding is approved; implementation and operational acceptance remain unverified.
