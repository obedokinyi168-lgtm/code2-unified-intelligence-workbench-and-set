# BOT PROGRAM — Architecture Baseline

**Purpose:** AI-enabled operational platform supporting MATRIX 1 and its complete code system.  
**Status:** Requirements and architecture baseline; implementation not yet started.

## 1. Architectural boundary

BOT PROGRAM is the software platform. MATRIX 1 is the institution. The platform supports institutional work but does not acquire institutional authority. JOSE, OBE, and each originating code retain their own mandates, ownership, and approval rights.

The application must be modular and configurable. Do not encode an assumed code list, mandate, or approval state as permanent business logic. Load those attributes from a verified, version-aware Master Code Register with source provenance and change history.

## 2. Core logical services

### 2.1 Institutional command and control
Project intake, work assignment, task queues, dashboards, review routing, decision records, notifications, escalation, and status monitoring.

### 2.2 Master Code Register
Exact code identity and title, mandate, responsible system, divisions/sections, version lineage, dependencies, approval state, effective dates where evidenced, source records, discrepancies, and audit history. Unverified or missing fields remain explicitly unverified.

### 2.3 JOSE investigation and evidence intelligence
Research protocols, source discovery, source hierarchy, institutional verification, evidence and claim registers, source appraisal, full-text examination, extraction, confidence assessments, discrepancy management, analysis, and quality review.

### 2.4 CODE 4 methodology controls
Configurable research lifecycle and evidence standards: planning, source identification, screening, retrieval, full-text reading, extraction, traceability, confidence, provenance, comparability, quality audits, and acceptance gates. CODE 4 Version 1.2 is currently draft pending formal adoption; software implementation cannot change that status.

### 2.5 Code-specific workspaces
Each active code receives an independent workspace configured from its verified mandate and approved procedures. Code data, permissions, outputs, and versions remain separately attributable. Terminated CODE 3 is preserved as historical/closed; it is not an active workflow unless a new authorised decision changes its status.

### 2.6 Research and reference intelligence
Search logs, source-family coverage, bibliographic metadata, DOI/URL capture, full-text access and reading statuses, source appraisal, page-specific extraction, citation alignment, duplicate detection, and reference verification.

### 2.7 Technical analysis workbench
Controlled datasets, isolated computational execution, analytical tools, test evidence, technical reports, and specialist routing. Framework A/B/C are separate namespaces; shared infrastructure does not authorise cross-framework data access or merge their mandates.

### 2.8 OBE information and document management
Document registration, originating-system attribution, title/creator/type/version, lifecycle status, PDF and editable Word records, archive location, custody state, duplicate/version reconciliation, preservation, retrieval, and handover. OBE remains the central document-control custodian; originating systems retain content and approval ownership.

### 2.9 Content production
Evidence-linked reports, research dossiers, literature reviews, academic handbooks, institutional reports, and Word/PDF outputs. Each output records its source set, version, review status, approval status, and archive handover.

### 2.10 Workflow automation and audit
Scheduled/event-driven tasks, controlled retries, notifications, approval gates, exception queues, audit events, data lineage, reproducibility records, and exportable audit reports. Automation must never bypass reserved approvals or permissions.

## 3. Research lifecycle

1. Intake and mandate validation.
2. Research question, scope, protocol, and review plan.
3. Ethics, privacy, copyright, access, and security checks.
4. Source-family mapping and discovery.
5. Screening, deduplication, and appraisal.
6. Retrieval and explicit reading-status assignment.
7. Full-text examination and structured extraction.
8. Claim-to-source traceability and evidence-confidence assessment.
9. Analysis, counterevidence review, and synthesis.
10. Independent review and correction.
11. Approval by the originating authority.
12. Output release, OBE registration, archive handover, and closure.

Metadata or abstract-only access must never be reported as full-text examination. Claims must map to source locations. Contradictions, limitations, and unresolved gaps must be retained.

## 4. Data and integration architecture

- **Notion:** shared knowledge and working-control layer for existing institutional records, registers, decisions, and research archives. Integration must respect workspace permissions and preserve source links.
- **GitHub:** source code, SQL migrations, tests, technical documentation, release history, and reviewed engineering changes.
- **Supabase:** BOT PROGRAM application data, identity integration, and storage metadata after domain and access models are approved. Project is provisioned; schema and policies are not implemented.
- **External research providers:** server-side adapters with scoped credentials, retrieval dates, source URLs, query logs, access limitations, and extraction status.
- **Application hosting:** not selected. Do not assume a previous Code 2 hosting proposal automatically applies to BOT PROGRAM.

These systems have distinct responsibilities. GitHub is not OBE's archive, Notion is not a substitute for source evidence, and Supabase is not an institutional authority register unless records are reconciled to their authoritative source.

## 5. Security and governance

- Least privilege and role-based access across platform administration, JOSE investigation/review, OBE custody, originating-code ownership, independent review, and ordinary users.
- Separate code and framework data namespaces; enforce permissions server-side and through database policies.
- Human approval required for mandate changes, code adoption, termination/reactivation, formal findings, final release, and archive custody acceptance.
- Never expose service-role keys, tokens, database passwords, or secrets in client code or Git.
- Enable and test Supabase row-level security for all API-exposed tables.
- Separate development, test, and production environments.
- Record security-relevant events without logging credentials or unnecessary sensitive content.
- Apply privacy, retention, deletion, ethics, copyright, and access restrictions to source material and outputs.

## 6. Status and provenance model

Keep design, institutional approval, implementation, test, verification, and operational states separate. Examples include proposed, draft, approved, implemented, tested, deployed, independently verified, suspended, and terminated.

Distinguish primary evidence, secondary evidence, analyst interpretation, automated extraction, unresolved discrepancy, provisional record, and human-approved decision. Record exact wording, source, retrieval date, confidence, limitations, and reviewer/approval history.

## 7. Implementation phases

1. **Source-of-truth inventory:** review Notion records, constitutions, code registers, CODE 4 operating records, code-specific procedures, OBE archives, and Code 2 software records.
2. **Core data model:** identity, roles, projects, code registry, source registry, evidence/claim records, tasks, approvals, audit events, document records, and storage metadata.
3. **JOSE and CODE 4 workflows:** intake, protocols, discovery, verification, extraction, traceability, discrepancies, review, and quality gates.
4. **OBE document control:** registration, metadata, version lineage, PDF/Word control, archive handover, retrieval, preservation, and custody acceptance.
5. **Code-specific modules:** separate active-code workspaces based on verified mandates and approved procedures; preserve framework namespaces.
6. **Integrations and automation:** Notion, GitHub, approved research services, and other approved providers.
7. **Validation and release:** security, permission, migration, workflow, traceability, archive, backup/restore, usability, and independent acceptance tests.

## 8. Current implementation facts

- Supabase BOT-PROGRAM is provisioned and healthy in Mumbai (`ap-south-1`).
- GitHub repository initialized with project documentation.
- Relevant MATRIX 1, code, CODE 4, CODE 7, Code 2, and research archive records have been located in Notion.
- Application code, Supabase application schema, authentication, and row-level security are not yet implemented.
- Notion live application synchronisation is not yet implemented.
- Runtime, hosting, and production deployment are not selected or implemented.
