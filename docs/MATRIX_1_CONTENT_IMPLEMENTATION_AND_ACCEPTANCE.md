# MATRIX 1 CONTENT — Technical Implementation and Operational Acceptance Baseline

**Module:** MATRIX 1 CONTENT — Content Development, Academic Notes and Reference Intelligence  
**Record:** M1-CONTENT-ENG-001  
**Version:** 1.0  
**Status:** Approved technical baseline for implementation; not an operational acceptance certificate  
**Effective date:** 11 December 2026  
**Implementation branch:** `feature/matrix1-content-automation-foundation`

## 1. Purpose and authority

This engineering baseline converts the permanent MATRIX 1 CONTENT mandate into a controlled application implementation and release plan. It covers the eight permanently approved workflows: material analysis, lecture-note generation, discussion-note generation, reference-note generation, subtopic analysis, bibliography analysis, paired DOCX/PDF production, and controlled OBE handover.

MATRIX 1 CONTENT is a governed service capability, not a new code and not a replacement for any originating framework. The BOT PROGRAM repository is the software delivery platform; it is not an institutional authority. Software permissions, agent configuration, deployment or test results cannot adopt a framework, approve academic content, appoint a role-holder, approve an investigation finding, or confer OBE custody.

## 2. Verified baseline and implementation boundary

Repository inspection confirms the existing application is a Next.js 15 / React 19 / TypeScript application in `bot-starter/`, with Supabase SSR authentication, a protected dashboard, a governed task-intake API and an agent catalogue. The current task API can create a permission-controlled queued work item. It explicitly does not execute an AI agent. The existing UI has no CONTENT navigation entry or CONTENT workflow screens. The repository has a GitHub Actions type-check/build workflow.

The current Vercel integration context identifies the `bot-program` project as linked to this repository. This linkage alone does not prove a successful current deployment or acceptance of the CONTENT module.

The intended workbench database is the existing BOT-PROGRAM Supabase project `dmqncdikbafplzihvmiq` (Mumbai). The currently connected Supabase account lists only the Edenhazard organisation and the separate National archive project `ykzwjekuvglwhrfdkhmx` (London). A direct lookup of the intended BOT-PROGRAM project returned a permission denial. The National archive project must not be used as the workbench database or as a substitute.

No Supabase schema, RLS policy, Auth role, storage bucket, application environment variable, production deployment or archive record was changed during this baseline inspection. No agent has been enabled by this work.

## 3. Permanent module structure

The CONTENT workspace shall provide the following controlled modules:

1. **Command and status centre:** module health, enabled/disabled workflows, connector state, queue depth, processing failures, release version and current acceptance evidence.
2. **Material library and inventory:** authorised storage connectors, file manifests, source ownership, permission basis, versioning, checksums, duplicates, file integrity, classification and reading state.
3. **Course/project and subtopic map:** originating framework, project, course or work package, topic, subtopic, minitopic, learning/research level, objectives and expected outputs.
4. **Eight workflow workspaces:** one distinct module for each approved workflow, with an explicit mandate-aware output type and processing configuration.
5. **Evidence and provenance register:** source identity, retrieval/access date, reading state, extraction method, precise page/section/table/figure locators, claim links, uncertainty and source limitations.
6. **Processing queue and run history:** intake, validation, queued/running/review/failed/completed states, idempotency key, retries, cancellation, worker version, timing and structured error details.
7. **Quality assurance and human review:** citation checks, factual checks, completeness checks, editorial review, reviewer identity, corrections and approval decision.
8. **Document production centre:** editable DOCX master, matching PDF publication copy, shared document-family ID, version lineage, checksums and validation results.
9. **Output register:** generated content products, originating project/system, output type, status, DOCX/PDF references, review and release state.
10. **OBE handover centre:** transfer package manifest, permission proof, originating-system authority, submitted/pending/accepted/rejected states, OBE accession reference and retrieval confirmation.
11. **Audit and governance centre:** immutable processing history, access decisions, approvals, administrative changes, connector actions and cross-framework access audit.
12. **Configuration and connector register:** approved provider/connector identities, scope, credential status, rate limits, quotas, model or parser version, data-retention policy and last successful test.

The user interface must show the difference between governance approval, configuration, implementation, test, deployment, operational verification and archival custody. A green or active UI status must never be inferred merely from a specification entry.

## 4. Reference architecture

The implementation shall use a modular, event-driven processing architecture:

**Authenticated intake → authority and scope validation → material inventory → file validation and extraction → topic/subtopic mapping → workflow orchestration → specialist processing workers → evidence/citation validation → human review → DOCX/PDF generation and verification → output registration → authorised OBE handover → OBE accession and retrieval confirmation.**

Components:

- **Next.js application:** authenticated CONTENT interface, server-side route handlers and status views.
- **Existing Supabase workbench backend:** application identity, project/workspace scope, job records, workflow configuration, evidence metadata, approvals, output metadata and audit events, only after authorised access and schema inspection.
- **Queue/worker layer:** durable job state, bounded concurrency, idempotency, retry/backoff, dead-letter or exception handling, cancellation and run observability. Use the existing task-intake/RBAC design as the starting point; do not bypass it.
- **Storage adapters:** explicit per-source connectors, least-privilege credentials, path/container allow-lists, metadata manifests and integrity checks. No whole-account crawl without specific authority.
- **Extraction layer:** format-specific parsers for supported PDF, DOCX, HTML, text and structured files; preserve layout/locators when available and mark OCR-derived or partial extraction.
- **Research/AI provider adapters:** server-side only, provider-approved credentials, versioned prompts/configuration, source-grounded output, bounded context, privacy/rights checks and cost/quota monitoring. No provider is assumed configured by this baseline.
- **Document renderer:** deterministic DOCX generation followed by PDF rendering from the approved DOCX, followed by integrity, completeness and visual checks.
- **OBE adapter:** separate authenticated transfer boundary; prepare package, send only authorised material, capture acknowledgement and require retrieval evidence. No direct shared-database assumption.

The OBE National archive remains a separate system and project. The workbench records handover metadata and acknowledgement; it does not write to OBE's database except through an explicitly authorised OBE interface.

## 5. Workflow contracts

### 5.1 Material analysis automation
Input: authorised material IDs or approved source scopes.  
Processing: verify source-owner authority; manifest files; check integrity/type/size; detect duplicates and versions; extract text and structural locators; classify subject/topic/subtopic; identify concepts, evidence, references and gaps; state reading coverage.  
Output: material inventory, extracted text/structure where permitted, classification, reading-state record, quality report and processing log.  
Failure conditions: missing access grant, corrupt/unsupported file, unresolvable source identity, unsafe content, or incomplete extraction. Fail closed and log the reason.

### 5.2 Lecture notes generation
Input: approved course/project, topic, subtopic, objectives and selected source set.  
Output: structured teaching notes with definitions, concepts, theories, methods, examples, cases, applications, synthesis, learning checks and subtopic-aligned references. Include an appropriately labelled advanced research extension where required by the originating programme.  
Control: every source-derived claim links to its source and locator; do not infer that a reference was read merely because it appears in a bibliography.

### 5.3 Discussion notes generation
Input: same governed scope plus approved learning/research level.  
Output: arguments, counterarguments, schools of thought, controversies, comparative positions, critiques, implications and discussion questions. Distinguish documented scholarly positions from generated analytical prompts.

### 5.4 Reference notes generation
Input: individually identified bibliographic records and a subtopic/work-package relationship.  
Output: source-specific note recording verified bibliographic identity, scope, questions, concepts, framework, methods, evidence, findings, limitations, contribution and relevant locators. Mark metadata-only, abstract-only, selected-pages and full-text reading separately.

### 5.5 Subtopic analysis
Input: approved subtopic/work-package and traceable evidence set.  
Output: critical conceptual, theoretical, methodological and empirical analysis; context; applications; contradictions; limitations; uncertainty; research gaps and future questions. Identify interpretation separately from source evidence.

### 5.6 Bibliography analysis
Input: bibliography entries and source records.  
Output: citation validation, duplicate/variant reconciliation, DOI/ISBN/URL verification where possible, publication and peer-review status where verifiable, authority, relevance, methods, evidence quality, bias, limitations and source relationships. Unverified fields remain explicitly unverified.

### 5.7 Paired DOCX/PDF production
Generate the editable DOCX master first. Render the PDF from that approved master. Validate both files, headings, tables/figures, citations, pagination, fonts/layout, page count, text extraction and visual readability. Link both to one document-family ID, record individual file IDs, version, timestamps and checksums. If either format fails validation, the product is incomplete and cannot advance to release or handover.

### 5.8 OBE handover
Build an authorised package containing the approved DOCX/PDF pair, metadata, source/provenance manifest, originating framework, document-family ID, version and checksums where available. Verify authority and recipient endpoint before transfer. Record transfer acknowledgement separately from accession. Only OBE-confirmed accession plus a successful retrieval check establishes custody. On rejection or failure, retain the package in the authorised workbench state and open an exception; do not mark archived.

## 6. Mandatory data concepts and lifecycle

The detailed schema must be derived from the accessible existing project after inspection, not invented or applied against the wrong database. At minimum, the design must represent:

- originating systems, frameworks, projects, owners and scoped grants;
- materials, source versions, assets, checksums, parser/extraction records and reading states;
- topics, subtopics, objectives and mandate-specific output types;
- processing jobs, individual workflow runs, worker/model/parser versions, retries and idempotency;
- evidence items, claim-to-source links, locators, uncertainty and appraisal results;
- generated content, reviews, approval decisions and corrections;
- document families, DOCX/PDF file references, validation reports and checksums;
- OBE transfer packages, acknowledgements, accession references and retrieval tests;
- access events, audit records, connector configuration and operational health.

Every record that contains framework-derived content must retain its originating framework/project identifier. Cross-framework access must be granted for a specified purpose and operation, limited in scope and auditable. No broad shared tenant or automatic permission inheritance is permitted.

Suggested job lifecycle: `draft` → `authorised` → `queued` → `running` → `quality_review` → `human_review` → `approved_for_output` → `documents_validated` → `handover_pending` → `OBE_accessioned` → `retrieval_verified` → `closed`. Failure, cancellation, rejection and superseded-version states must remain explicit and must not be silently converted to completion.

## 7. Permanent security and research-integrity requirements

- Authenticate users and validate active, scoped permissions server-side and in RLS. Authentication alone is not authorisation.
- Never trust user-editable profile metadata for role or authority decisions.
- Keep service-role/secret keys server-side; never put secrets in browser bundles, public environment variables or Git.
- Apply least privilege to storage, connectors, worker identities and output destinations.
- Preserve source materials; never overwrite or delete originals during analysis.
- Do not invent quotations, locators, DOIs, ISBNs, authors, publication dates, methods, statistics, findings or references.
- Distinguish direct quotation, paraphrase, synthesis, interpretation and generated explanation.
- Declare full-text, partial, abstract-only or metadata-only reading state on each source-derived product.
- Record rights, privacy, ethics, retention and access restrictions.
- Require human review before official teaching use, final approval, public release or external publication.
- Do not activate an agent or grant an institutional role as a side effect of registration, deployment or testing.
- Preserve CODE 3 terminated/inactive status; preserve CODE 4 V1.2 draft status; and verify other framework mandates/versions before enabling their specific workflows.
- JOSE retains its investigation authority. OBE alone retains archive accession, custody, preservation and retrieval authority.

## 8. Permanent operational acceptance criteria

The system cannot receive operational acceptance until all mandatory criteria below have evidence attached to a release record.

### A. Environment and architecture
- Correct BOT-PROGRAM workbench Supabase project identity, region and health are independently confirmed.
- Existing schema, migration history, Auth, grants, RLS policies, storage buckets, triggers, functions and backups are inspected.
- OBE archive project identity and boundary are documented and tested as separate from the workbench database.
- Development/test/production environments and deployment target are identified; secrets are present only in the intended server environments.

### B. Identity and access
- Email verification, sign-in, sign-out, session refresh and protected routes pass.
- Pending, suspended, closed, unassigned, expired and revoked-role cases are denied as appropriate.
- Role-based, project-level and originating-framework-level permissions are tested for every read/write/export/handover path.
- Negative tests prove one framework cannot read or transfer another framework's restricted data without explicit authority.
- Administrative actions, grants and approvals are auditable; no self-appointed roles exist.

### C. Workflow execution
- Each of the eight workflows passes a representative positive test, negative test, malformed-input test and failure/retry test.
- Processing is reproducible from retained input versions, configuration versions and logs.
- Idempotent resubmission does not create uncontrolled duplicate outputs or transfers.
- Cancellation, timeout, rate limit, provider outage, unsupported file and partial extraction paths are handled safely.
- Source-to-claim traceability, reading-state declaration and citation validation pass reviewer sampling.

### D. Document products
- DOCX is editable and opens without repair warnings.
- PDF opens and is rendered from the approved DOCX version.
- Both contain the same approved substantive content, with intentional format differences recorded.
- Pagination, headings, references, tables/figures and readability are checked.
- Shared document-family identity, version links and checksums are present.
- Failure of either format prevents completion.

### E. OBE custody
- Handover is limited to approved archival copies and uses an authenticated, authorised route.
- Package manifest and transfer acknowledgement are retained.
- OBE confirms accession with a durable accession reference.
- A retrieval test returns the expected files and validates integrity.
- Only then may the record state OBE custody/retrieval verified.

### F. Operations and governance
- Audit trail records actor, action, scope, source, job, versions, approval and result.
- Queue health, worker health, error rate, retries, provider costs/quotas and storage capacity are observable.
- Backup/restore and recovery procedures are exercised.
- Human reviewer signs off academic/editorial quality and originating authority signs off release.
- A bounded pilot has no unresolved critical/high security or integrity defects.
- Release notes, rollback plan, support owner, incident procedure and current system status are recorded.

Acceptance requires evidence for all applicable criteria. A documentation-only review, successful build, connected account, healthy database, preview deployment, or task queued in the current task console is not by itself operational acceptance.

## 9. Release gates and standing approval

The user's permanent approval authorises engineering implementation, feature-branch changes, controlled migrations after database access and design review, provider/connector configuration within existing permissions, bounded testing, and preparation of an operational release.

Release sequence:
1. restore authorised access to the existing workbench database;
2. inspect and reconcile the live environment and existing schema;
3. approve detailed data model and security design;
4. implement on a feature branch with reviewed migrations and tests;
5. integrate authorised storage and AI/provider services;
6. run automated and manual acceptance tests;
7. conduct a bounded pilot with selected materials;
8. obtain reviewer and originating-authority sign-off;
9. deploy to a non-production environment and verify;
10. authorise production release under the normal MATRIX 1 approval process;
11. verify production smoke tests, monitoring, DOCX/PDF output and OBE transfer/retrieval;
12. record the release and operational acceptance evidence.

The standing approval is permanent. The operational acceptance result is evidence-dependent: it becomes **ACCEPTED** only when the acceptance record lists each passed test, build/commit, deployed version, reviewer, date, outstanding limitations and explicit sign-off. Until then the status must remain **IMPLEMENTATION AUTHORISED — ACCEPTANCE PENDING**. This is not a withdrawal of approval; it prevents an untested system from being represented as production-ready.

## 10. Current execution checkpoint — 11 December 2026

- GitHub repository access and write permission: verified.
- Main branch head inspected; a dedicated feature branch has been created for this work.
- Existing app structure and task API inspected; CONTENT workflow screens are absent from the inspected home-page source.
- Existing task API is a queue-only operation and does not run AI agents.
- Current Vercel context confirms a Git-linked `bot-program` project; no new deployment or production release has been made by this checkpoint.
- Intended workbench Supabase project is not accessible from the currently connected Supabase account; direct lookup returned a permission denial.
- Separate OBE National archive project is visible and healthy but is not an acceptable substitute.
- No schema, RLS, Auth role, storage object, environment secret or production setting has been modified.
- Technical automation and end-to-end acceptance remain pending.

**Checkpoint status:** PERMANENT GOVERNANCE APPROVAL IN FORCE; TECHNICAL IMPLEMENTATION AUTHORISED; FEATURE BRANCH ESTABLISHED; WORKBENCH BACKEND ACCESS BLOCKED; OPERATIONAL ACCEPTANCE NOT YET EVIDENCED.
