# MK–MATRIX BOT PROGRAM — Stage 1 Architecture and Implementation Specification

**Document ID:** MKBP-ARCH-001  
**Version:** 1.0  
**Status:** Proposed technical specification; not an institutional approval instrument  
**Stage:** 1 — Architecture and governance-aware requirements  
**Prepared:** 14 December 2026  
**Repository:** `obedokinyi168-lgtm/code2-unified-intelligence-workbench-and-set`  
**Implementation branch:** `stage-1/mk-matrix-bot-architecture`

## 1. Purpose

Develop BOT PROGRAM as the software and operational assistant that helps MK coordinate its constituent systems, conduct evidence-based research, produce controlled knowledge outputs, support academic tutoring, and build sustainable freelance services.

The bot is an enabling platform. It is not MK, a constitutional organ, a constituent system, an appointing authority, or an approval authority. It cannot create or amend mandates, approve constitutions, appoint officers, terminate or reactivate systems, certify archival custody, or make other reserved institutional decisions.

This specification records the approved Stage 1 scope: complete MK and constituent-system coverage, with limited automation. Routine, pre-authorised and reversible tasks may be automated within explicit permissions. Consequential, external, reserved, or authority-sensitive actions require human approval.

## 2. Scope and authoritative system directory

The bot must recognise the current ten-constituent baseline recorded in MK Master Governance and Integration Register V1.5:

1. MATRIX 1 — Business, Economics, Finance and Digital Economy Research System.
2. MATRIX 2 — Content Research, Development and Knowledge Production System.
3. MATRIX 3 — Geographical Research System.
4. MATRIX 4 — Research Operations Framework.
5. MATRIX 5 — Technical Research System.
6. MATRIX 6 — Academic Research System.
7. MATRIX 7 — Theory Development, Knowledge Innovation and Discipline Formation System.
8. MATRIX 8 — Universal Knowledge System.
9. OBEJOSEMATRIX — Independent Research Investigation, Intelligence and Archival System, with JOSE and OBE as specialist functions.
10. REFERENCING SYSTEM — Independent reference discovery, authentication, verification and reference intelligence system (MK-C10).

MK is the supreme governance authority under MK Constitution V1.0. The ten constituents retain their identities, mandates, internal governance, records, access boundaries and delegated autonomy.

The bot must use a version-aware system registry populated from verified source instruments. It must not infer missing mandates or silently rename, merge, renumber or reactivate systems. Legacy identifiers must be represented through explicit, source-backed crosswalks. CODE 3 remains terminated and historical/read-only. CODE 4 remains an independent system whose relationship to the current constituent directory requires source-backed reconciliation; it must not be assigned to a MATRIX by inference. Framework A/B/C remain separate namespaces.

## 3. Operating principles

- **Constitutional supremacy:** MK's valid governance instruments and documented decisions govern institutional matters.
- **Federated autonomy:** integration enables authorised interoperability, not merger, absorption or automatic access.
- **Default deny:** access and cross-system exchange are denied unless a valid permission and purpose are recorded.
- **Evidence before assertion:** research claims must retain source provenance, retrieval status, supporting passages or locations, limitations and confidence.
- **Version awareness:** distinguish proposed, draft, approved, implemented, tested, deployed, independently verified, suspended and terminated.
- **Human accountability:** reserved decisions and consequential actions remain with authorised humans.
- **Least privilege:** each user, agent and integration receives only the minimum scope required.
- **Auditability:** record task, actor, permission, system, data scope, tools, result, approvals and status changes.
- **Safe failure:** uncertainty, missing authority, failed validation or conflicting instructions cause a stop or escalation, not an assumed permission.
- **Data minimisation:** disclose only the minimum necessary context to each specialist or provider.

## 4. Target architecture

### 4.1 Layer A — MK governance and policy control

A read-only governance policy service resolves applicable constitutional instruments, decisions, system mandates, versions, delegations and approval requirements. It exposes verified policy facts to the orchestrator. It cannot itself issue institutional decisions.

### 4.2 Layer B — Identity, access and consent

Supabase Auth identifies users. Scoped role assignments, entity membership, permission checks and referral records determine access. Every authority-sensitive grant must cite a valid appointment or delegation reference. Signup must never confer an institutional or platform-owner role.

### 4.3 Layer C — Central orchestrator

The orchestrator:
1. classifies the user's request and requested action;
2. identifies the originating project, constituent and applicable mandate;
3. checks source status, user permission, data classification and action risk;
4. selects the narrowest authorised specialist;
5. provides minimum necessary context;
6. enforces tool and data allowlists;
7. validates outputs, provenance and quality;
8. obtains required human approval;
9. records the result and audit trail;
10. routes approved outputs to their designated records and custody workflow.

If the mandate, system identity, permission or approval status is unclear, the orchestrator must pause and ask for clarification or refer the issue to the competent human authority.

### 4.4 Layer D — Specialist agent services

The specialist catalogue is a design target, not permission to activate existing agents. Candidate roles include:

- MK governance and coordination assistant — policy lookup, decision-package preparation and action tracking; no reserved approval.
- MATRIX 1 business/economics/finance research specialist.
- MATRIX 2 content and knowledge-production specialist.
- MATRIX 3 geographical and spatial research specialist.
- MATRIX 4 operations, project controls and quality workflow specialist.
- MATRIX 5 technical research, data and computational specialist.
- MATRIX 6 academic research, curriculum and pedagogy specialist.
- MATRIX 7 theory development and knowledge innovation specialist.
- MATRIX 8 universal knowledge and cross-domain synthesis specialist.
- OBEJOSEMATRIX JOSE investigation/evidence specialist and OBE document registration/custody specialist.
- REFERENCING SYSTEM bibliographic discovery, metadata authentication and reference-verification specialist.
- Shared research discovery, technical analysis, quality assurance and workflow operations capabilities, subject to explicit scope and data permissions.
- Freelancer and tutor support capabilities, operating as user-directed service workflows and not as new institutional authorities.

Each specialist must have a documented mandate mapping, permitted tools, data scopes, input/output contract, evaluation set, failure behaviour, owner and approval policy before enablement.

### 4.5 Layer E — Records, integrations and delivery

- **GitHub:** source code, versioned specifications, implementation records, tests, decision references and approved research artefacts.
- **Supabase:** identity, scoped permissions, task queues, evidence/claim records, approvals, document metadata and append-only audit events.
- **Vercel:** application hosting with separate development, preview and production environments.
- **Firecrawl:** authorised external source discovery and extraction, with URL, retrieval timestamp, provenance and permitted-use metadata.
- **Notion:** optional shared context and knowledge layer, only for records expressly authorised for synchronisation.
- **Canva and document tools:** controlled production of editable teaching, research, client and publication materials.
- **OBE:** designated document registration, preservation and custody handover, subject to its verified procedures and acceptance.

No connector is assumed operational merely because it appears in the target architecture. Credentials, scopes and live tests must be verified independently.

## 5. Limited-autonomy and approval model

| Tier | Permitted behaviour | Required control |
|---|---|---|
| A0 — Read | Retrieve and summarise records the user is authorised to access | Access checks and source citations |
| A1 — Draft | Prepare research, lessons, reports, proposals, code changes and decision packages in a working area | Label as draft; preserve provenance |
| A2 — Routine operation | Run pre-approved, reversible internal tasks such as classification, metadata validation, reminders and authorised queue updates | Explicit workflow policy, scoped permission and audit event |
| A3 — Consequential action | Publish, send externally, commit to protected branches, modify production data/configuration, spend funds, or share restricted information | Specific human approval immediately before action |
| Reserved authority | Adopt/amend constitutions, change mandates, appoint officers, terminate/reactivate systems, issue formal institutional decisions, certify custody or approve final institutional release | Competent human authority and documentary evidence; bot cannot execute as authority |

A user instruction to automate a category does not override the system's permissions or institutional approval rules. Approval must identify the action, target, content or change set, scope and approving authority. Material changes after approval require renewed approval.

## 6. Core product capabilities

### 6.1 Command centre

Provide a unified dashboard for MK directives, constituent status, active projects, tasks, pending approvals, system health, blocked items, audit events and implementation evidence. Show the source and date behind each status.

### 6.2 Research and evidence workflow

Support question formulation, source discovery, source authentication, extraction, claim/evidence mapping, critical appraisal, counter-evidence, synthesis, citation checking, limitations and reproducible output. Keep the REFERENCING SYSTEM's independent mandate and verification outcomes distinct from the research agent's interpretation.

### 6.3 Academic and tutor workspace

Support course and curriculum design, weekly teaching plans, lesson notes, learning outcomes, teaching methods, assessment design, marking rubrics, reading lists and topic-by-topic tutoring. Support Kenyan university and CUE-related research where appropriate, but never claim institutional compliance without checking the applicable authoritative standards. Attach references to the specific claims, topics and learning outcomes they support.

### 6.4 Freelancer workspace

Help the user identify marketable services, build evidence-backed portfolios, define service packages, prepare proposals and quotations, develop client briefs, produce deliverables, track revisions and maintain a work log. Candidate service lines include academic research support, curriculum and lesson development, geography/GIS research support, reference verification, educational content, technical documentation and knowledge management. The bot must not fabricate qualifications, client history, testimonials, credentials or completed work.

### 6.5 Content and document production

Generate structured drafts and editable artefacts with version history, source register, author/reviewer status and intended destination. Maintain separate draft, reviewed, approved and archived states. Canva or another publishing integration must not be described as complete until tested.

### 6.6 Quality assurance

Check source validity, citation-to-claim fit, factual consistency, duplication, method transparency, missing sections, version conflicts, data permissions, accessibility and output completeness. QA recommendations must distinguish machine checks from human scholarly or institutional review.

### 6.7 System health and improvement

Maintain a controlled problem register with severity, evidence, owner, remediation, due date, dependency, test and closure evidence. Detect missing mandates, incomplete registers, inactive integrations, failed jobs, stale sources, security weaknesses and untested workflows. Never mark a gap closed without evidence.

## 7. Key data objects

The implementation should extend the existing data model only after a schema and migration review. Required logical objects include:

- system and mandate registry, source instrument and version;
- governance decision, delegation and appointment reference;
- user, role assignment, permission and system scope;
- project, task, workflow and approval request;
- agent definition, agent version, tool permission and agent run;
- source, retrieval event, evidence item, claim and citation link;
- document, document version, review and custody handover;
- cross-system referral, data-sharing scope and expiry;
- integration connection metadata (never plaintext secrets);
- quality finding, risk, remediation and test evidence;
- freelancer service, portfolio item, client brief, proposal and deliverable;
- tutor workspace, course, lesson, learning outcome and assessment.

Every object must have stable identifiers, ownership, lifecycle status, timestamps and relevant provenance. Sensitive data must be classified and access-controlled. Do not store passwords, API secrets, service-role keys or provider tokens in GitHub or user-visible records.

## 8. User experience requirements

The first application release should be mobile-responsive and usable on an Android phone, with clear navigation for:
1. MK Command Centre;
2. MATRIX and constituent workspaces;
3. Research and sources;
4. Academic Tutor;
5. Freelancer Studio;
6. Documents and OBE handover;
7. Approvals;
8. System health and audit.

Use plain language, visible task states, readable source links, low-bandwidth-friendly pages and resumable workflows. Native mobile packaging is a later milestone; responsive web is the initial delivery target.

## 9. Current infrastructure baseline and constraints

The existing repository README and implementation status record the following inspected baseline:

- GitHub repository: `obedokinyi168-lgtm/code2-unified-intelligence-workbench-and-set`, default branch `main`.
- Application: Next.js App Router, React and TypeScript in `bot-starter/`.
- Supabase project: `BOT-PROGRAM`, reference `dmqncdikbafplzihvmiq`, Mumbai region.
- Vercel project: `bot-program`, linked to the repository and production branch `main`.
- Existing authentication routes and protected dashboard are implemented, with controlled live-flow tests outstanding.
- Supabase has 19 public application tables with RLS enabled; RLS presence is not proof of complete security.
- 17 agent definitions are registered and disabled; no agent runs are recorded.
- No active user-role assignments are recorded; two profiles were reported, one active and one pending.
- The governed task API queues permitted work and records an audit event; it does not execute AI agents.
- Human approval routing, OBE custody workflows, an approved AI provider runtime, comprehensive multi-user tests, Notion runtime integration and native mobile packaging remain outstanding.
- Leaked-password protection was reported disabled under the current Supabase Free-plan limitation.

These facts are a dated baseline from repository implementation records, not a fresh live certification. Recheck before implementation or operational decisions.

## 10. Implementation roadmap and gates

### Stage 1 — Architecture and requirements
Deliver this specification, system directory, autonomy model, product capability map, baseline and open-gap register. Record in GitHub. No production changes or agent activation.

### Stage 2 — Governance and data reconciliation
Verify MK Constitution V1.0, MK Master Governance and Integration Register V1.5, constituent instruments, Referencing System onboarding, legacy crosswalks and unresolved CODE 4 records. Produce a source-backed authority and data-classification matrix. No inferred mandate.

### Stage 3 — Security and identity assurance
Test signup, confirmation, login, refresh, logout, pending/suspended/closed states, role assignment, revocation, system isolation, RLS and audit immutability. Establish authorised technical administration without confusing technical and institutional authority.

### Stage 4 — Read-only command centre
Implement system registry retrieval, mandate-aware routing previews, task visibility, source links and gap reporting. No agent execution.

### Stage 5 — Controlled workflow and approval engine
Implement approval requests, explicit approval scope, expiry, rejection, cancellation, re-approval on material change, audit trail and safe retries.

### Stage 6 — Research and referencing pilot
Pilot source discovery, provenance, claim/evidence mapping, reference verification and QA in a non-production environment with an approved test scope.

### Stage 7 — Academic tutor and freelancer workspaces
Build course/lesson workflows, tutoring resources, service catalogue, portfolio evidence, proposal and deliverable tracking. Prevent false claims about qualifications or completed work.

### Stage 8 — OBE document workflow
Implement registration, metadata, version lineage, handover, custody acceptance, retrieval and retention only after OBE procedures and responsible roles are verified.

### Stage 9 — Specialist agent pilots
Enable only individually approved agents in isolated scopes after evaluation, security review, tool allowlisting, rollback and human oversight tests.

### Stage 10 — Integrations and controlled release
Configure authorised GitHub, Supabase, Vercel, Firecrawl, Notion and Canva integrations. Test each connector independently. Production release requires a separate approval and release checklist.

## 11. Stage 1 acceptance criteria

Stage 1 is accepted as a documentation milestone only when:
- this specification is committed to the existing repository on a non-production branch;
- the current ten-constituent directory is represented without collapsing independent identities;
- unresolved and historical identifiers are explicitly protected against inference;
- the bot's non-authority status and reserved human decisions are explicit;
- limited-autonomy tiers and approval requirements are defined;
- research, academic tutor and freelancer capabilities are included;
- the inspected implementation baseline and known limitations are recorded;
- no production deployment, production configuration change, database migration, agent activation or external publication has occurred.

## 12. Open risks and corrective actions

| Risk / gap | Required action | Gate |
|---|---|---|
| Source instruments and system registers may be incomplete or inconsistent | Reconcile primary sources and preserve discrepancies | Stage 2 |
| No active role assignments in the inspected baseline | Verify authority and appointment evidence; test grants and revocation | Stage 3 |
| Agent execution is not implemented and all definitions are disabled | Design controlled runtime, tool scopes, evaluation and kill switch | Stages 5 and 9 |
| Task intake is queue-only | Build execution only after approval and security controls | Stages 5 and 9 |
| Approval and OBE custody workflows incomplete | Verify procedures, roles and acceptance evidence before implementation | Stages 5 and 8 |
| AI provider and integration credentials not configured | Select provider and approve least-privilege scopes; keep secrets server-side | Stage 10 |
| RLS has not been fully validated with multi-user tests | Add pgTAP and integration tests, including negative isolation tests | Stage 3 |
| Notion/Canva and research connector runtime unverified | Configure and test in non-production after consent and scope approval | Stage 10 |
| Freelancer work may overstate experience or outcomes | Require evidence-backed portfolio items and truthful claims | Continuous |
| Research output may contain unsupported claims | Require traceability, source review and explicit uncertainty | Continuous |

## 13. Change control and release boundary

This document is a proposed engineering specification. A Git commit records a software artefact; it does not approve institutional policy or authorise deployment. Material scope, security, data-sharing or production changes require review and the relevant approval. All migrations must be reviewed, version-controlled and tested outside production before any separately authorised release.

**Stage 1 disposition:** Architecture and requirements documented for review. Production deployment: not authorised. Production infrastructure changes: not authorised. Agent activation: not authorised. Operational readiness: not certified.
