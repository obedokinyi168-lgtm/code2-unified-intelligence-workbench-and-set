<!-- Source: https://app.notion.com/p/4339787b2ac681d4be91ede6d8d455c4?pvs=204 -->
<!-- Notion page ID: 4339787b-2ac6-81d4-be91-ede6d8d455c4 -->
<!-- Source title: MATRIX 1 — CONTENT Module Specification V1.0 -->
<!-- Verification: not supplied -->
<!-- Last edited: not supplied -->

# MATRIX 1 — CONTENT Module Specification V1.0

> Migrated from Notion as a source-preserving Markdown copy. Formatting may be normalised; source authority/status is unchanged. Check the original Notion page for attachments or omitted blocks.

<b>Parent institution:</b> MATRIX 1<br /><b>Module name:</b> CONTENT — Content Development, Academic Notes and Reference Intelligence<br /><b>Status:</b> ACTIVATED as a governed MATRIX 1 capability on 11 December 2026. Application deployment, database binding, workflow automation and operational acceptance remain pending.<br /><b>Document formats:</b> DOCX and PDF are mandatory supported outputs for every generated content product.

## 1. Mandate

CONTENT provides a controlled, evidence-led service for analysing authorised stored materials and producing structured educational and research content across MATRIX 1 projects. It is a MATRIX 1 capability, not a new independent code and not owned by CODE 8. Each independent code retains its own mandate, governance, source records, approvals and intellectual control.

## 2. Core functions

1. <b>Storage Materials Analysis:</b> inventory and analyse authorised PDFs, DOCX files, books, articles, theses, reports, datasets, lecture materials and other supported formats. Record source identity, owner, access authority, file type, version, reading status, subject, course, topic, subtopic, relevance, quality, duplication and gaps.
2. <b>Lecture Notes Generation:</b> generate comprehensive notes for every specified subtopic, including learning objectives, terminology, definitions, conceptual explanations, theories, methods, examples, cases, diagrams where useful, applications, summaries and aligned references.
3. <b>Discussion Notes Generation:</b> create developed discussion notes for every subtopic, including scholarly debates, arguments, counterarguments, schools of thought, comparisons, critiques, implications and questions for seminars or tutorials.
4. <b>Reference and Bibliography Notes:</b> turn verified references into source-specific notes describing scope, purpose, concepts, theories, arguments, methods, evidence, findings, limitations and contribution to the subtopic.
5. <b>Subtopic Analysis:</b> provide critical analysis of concepts, theory, methodology, empirical evidence, spatial/temporal context where relevant, applications, limitations, contradictions, uncertainty, research gaps and future questions.
6. <b>Reference and Bibliography Analysis:</b> assess bibliographic accuracy, source authority, publication context, peer-review status where verifiable, methodological quality, evidence strength, relevance, bias, limitations, citation usefulness and relationships or contradictions among sources.

## 3. Standard processing workflow

Intake and identify the originating system and project → verify access authority → classify course/topic/subtopic → discover and inventory relevant stored materials → check file integrity and duplicate/version status → determine full-text, partial-text, abstract-only or metadata-only reading state → extract source-grounded evidence → generate each requested content type → perform citation and factual checks → academic and editorial quality review → produce DOCX and PDF → register both versions and their relationship → submit approved archival copies to OBE → verify custody and retrieval.

## 4. Mandatory document production policy

Every content product must be produced in both formats:

- <b>DOCX:</b> editable master, with headings/styles, navigable structure, editable text and references.
- <b>PDF:</b> publication copy rendered from the approved DOCX, with stable pagination and readable layout.

The two files must share a document family ID and record their distinct format, version, generation time and checksum where available. A PDF must not silently replace the editable DOCX. If technical constraints prevent one format from being produced, record the failure and do not mark the output complete. Do not claim that a file is archived until OBE confirms accession and successful retrieval.

Minimum document metadata: unique document ID; title; originating system and project; course/topic/subtopic; content type; authoring/review status; version; creation and revision dates; source list; citation/locator details; reading-state limitations; DOCX file reference; PDF file reference; quality-review result; OBE accession and custody status.

## 5. Evidence integrity and academic standards

- Never fabricate quotations, page numbers, DOIs, ISBNs, authors, publication dates, statistics, methods, findings or references.
- Preserve page, section, table and figure locators for claims whenever the source provides them.
- Distinguish direct quotation, paraphrase, synthesis, interpretation and generated explanation.
- Clearly label whether analysis is based on full text, selected pages, abstract, metadata or a secondary description.
- Record source access date, provenance, version, rights/access constraints and extraction method.
- Identify uncertainty, contradictory evidence and unsupported claims.
- References must be aligned to the specific subtopic and placed with the relevant discussion, with a consolidated bibliography at the end.
- Do not treat a bibliography entry as evidence that the underlying work has been read.
- Require human review before content is designated approved, final, official teaching material or externally published.

## 6. Workspace structure

- Material Library and Inventory
- Course, Topic and Subtopic Map
- Lecture Notes Workspace
- Discussion Notes Workspace
- Reference Notes Workspace
- Subtopic Analysis Workspace
- Reference and Bibliography Analysis Workspace
- Quality Assurance and Review
- DOCX/PDF Output Register
- OBE Handover and Retrieval Register
- Processing History, Errors and Audit Log

## 7. Registers and minimum fields

<b>Material Register:</b> Material ID, title, creator, date, type, source location, owner, originating system, access grant, checksum, version, reading state, subject/topic/subtopic, quality and processing status.

<b>Subtopic Content Register:</b> Content ID, course, topic, subtopic, content type, learning level, source IDs, evidence locators, generation method/version, reviewer, status and output document IDs.

<b>Reference Analysis Register:</b> Reference ID, verified citation, DOI/ISBN/URL, publication type, peer-review status, access/reading state, methods, evidence, findings, limitations, relevance, reliability assessment and claim links.

<b>Output Register:</b> Document family ID, DOCX ID/path, PDF ID/path, version, generation date, review state, checksum, source links, OBE accession and retrieval status.

<b>Audit Register:</b> actor, action, timestamp, project, originating system, records accessed, permission basis, processing run, result, errors and approval/change history.

## 8. Cross-system governance

CONTENT may provide services to MATRIX 1 projects and registered independent codes only through authorised, purpose-limited access. A code's materials remain under that code's ownership and control. MATRIX 1 coordination does not confer permission to read, copy, modify, publish or archive restricted material. Each request records the requesting project/system, source owner, purpose, permitted operations, approval, scope and expiry where applicable. CODE 001 remains responsible for its academic/curriculum mandate; CODE 8 remains responsible for its geographical research mandate; JOSE and OBE retain their independent investigation and archival mandates.

## 9. Integrations and boundaries

Notion may hold specifications, registers and workflow records. Supabase may provide controlled application data, identity and file metadata after security and schema verification. Authorised storage connectors provide source materials. Firecrawl may support external discovery and extraction when available and permitted by the applicable research protocol. GitHub manages application source code. DOCX/PDF generation is a dedicated document-production capability. OBE receives controlled archival handovers. Connector availability, account identity, permissions, quotas, storage paths and successful end-to-end tests must be verified before claiming integration.

## 10. Quality gates and acceptance criteria

- Every generated note is mapped to a named course/topic/subtopic and learning level.
- Every factual claim based on a source is traceable to a source record and locator where available.
- No invented references or locators; reading-state limitations are visible.
- Lecture notes, discussion notes, reference notes, subtopic analysis and reference analysis are distinguishable output types.
- Both DOCX and PDF are generated, opened and checked for content completeness, layout, pagination and readability.
- DOCX remains editable; PDF matches the approved DOCX content.
- Version history and source-to-claim traceability are retained.
- Access-control tests prevent unauthorised cross-system reading or export.
- OBE handover is marked complete only after accession and retrieval evidence.
- Pilot acceptance requires a reproducible processing log, reviewer sign-off and documented defect resolution.

## 11. Implementation stages

A. Register and approve this module specification and nominate the authorised module owner.<br />B. Inspect existing Notion, Supabase, storage, GitHub and document-generation infrastructure before changes.<br />C. Define the data model, access policies, document templates and output registers.<br />D. Implement material inventory and six content workflows.<br />E. Implement paired DOCX/PDF generation and validation.<br />F. Integrate authorised OBE handover and retrieval checks.<br />G. Run a bounded pilot using explicitly selected materials and a defined course/topic.<br />H. Conduct security, academic quality and user acceptance review before operational release.

## 12. Current implementation status

This Notion specification is the first recorded module artefact. It does not prove that an application tab, automated material analysis, DOCX/PDF generation pipeline, storage connector, Supabase schema or OBE archival integration has been implemented. Those components remain pending inspection, build and acceptance testing. No existing records or files are to be moved, overwritten or deleted as part of initial implementation.

## 13. Version control

Version 1.0 — initial proposed module specification. Changes require a recorded amendment, reviewer and version increment. Formal operational status requires MATRIX 1's authorised approval process and successful acceptance evidence.

## 14. Infrastructure inspection record — 11 December 2026

This section records the first infrastructure inspection for the CONTENT module. It is an evidence log, not an approval to alter or merge separate systems.

### 14.1 Application repository

The inspected MATRIX 1 workbench repository is <code>obedokinyi168-lgtm/code2-unified-intelligence-workbench-and-set</code>, branch <code>main</code>. The application source is in <code>bot-starter/</code> and uses Next.js 15, React 19, TypeScript and Supabase SSR. Its current navigation includes Overview, JOSE, OBE, Code workspaces, Frameworks, Approvals and Audit trail. A CONTENT navigation entry and its six workflows were not present in the inspected home-page source.

The repository also contains a separate <code>content-program/</code> project context. That project is not the MATRIX 1 CONTENT module and must not be merged into it or used as its implementation target without a separate explicit decision.

### 14.2 Database identity reconciliation — unresolved

The application implementation records identify a BOT-PROGRAM Supabase project reference <code>dmqncdikbafplzihvmiq</code> in the Mumbai region. The currently inspected Edenhazard organisation exposes a different project, National archive, reference <code>ykzwjekuvglwhrfdkhmx</code>, in the London region. These are distinct project references. Their relationship, intended application binding and authority for CONTENT operations have not been established. No database write or migration has been performed.

### 14.3 National archive schema observation

The inspected National archive project has 16 public tables. All 16 report Row Level Security enabled. Observed tables include workspaces, workspace members, projects, content items, content versions, sources, source assets, editorial reviews, publication records, archive records, audit events, system registry, Notion source records, OBE document register, Notion sync runs and system access grants.

The following four tables were observed with RLS enabled and no policies in the inspected public-policy listing: <code>system_registry</code>, <code>notion_source_records</code>, <code>notion_sync_runs</code> and <code>obe_document_register</code>. This is recorded as a security review item, not as proof of a vulnerability or permission to change policy. The project issue scan also reported a leaked-password-protection warning. Existing policies and access boundaries must be reviewed by the responsible database administrator before any change.

### 14.4 Integration and operational limitations

The repository documentation states that the deployed application has Supabase runtime configuration, while Notion, Firecrawl and AI-provider runtime credentials/adapters are not verified as configured. A ChatGPT-side connector connection does not itself authorise the deployed application to access the same account. Firecrawl runtime use must be separately verified for available credits, credentials and approved scope.

### 14.5 Next implementation gates

1. Resolve and document the authorised Supabase project binding for the MATRIX 1 workbench and CONTENT module.
2. Confirm the authorised application owner and access model before adding or changing database structures.
3. Inspect the complete application tree, deployment target and current production commit before code changes.
4. Design the CONTENT interface as a MATRIX 1 workbench capability, preserving independent code ownership and scoped permissions.
5. Build and test the six workflows against explicitly authorised sample materials.
6. Implement paired editable DOCX and PDF generation, validation and output registration.
7. Integrate OBE handover only through an authorised, tested process; do not record an archive accession before OBE confirms custody and retrieval.

<b>Change record:</b> Inspection only. No GitHub files, Supabase schemas, RLS policies, user accounts, storage objects or production deployments were changed by this inspection.

## 15. Activation record — 11 December 2026

<b>Decision recorded:</b> CONTENT is activated as a governed capability under MATRIX 1. It is not a new independent code and does not absorb, replace or subordinate CODE 001, CODE 2, CODE 8, JOSE, OBE or any other registered system.

<b>Activated scope:</b> The six approved functions are now the authorised CONTENT service scope: (1) storage-material analysis; (2) lecture notes for every subtopic; (3) discussion notes for every subtopic; (4) notes derived from references and bibliographies; (5) subtopic analysis; and (6) reference and bibliography analysis. Every completed content product must have an editable DOCX master and matching PDF publication copy, with shared document-family identity and linked version records.

<b>Operating controls:</b> Work must begin with project and originating-system identification, owner/access-authority checks, material inventory and reading-state declaration. Evidence and citations must be traceable. Human review is required before approval or publication. OBE custody must not be claimed until accession and retrieval are confirmed.

<b>Activation boundary:</b> This record activates the capability, scope and governance. It does not represent that the application tab, automated workflows, storage access, DOCX/PDF pipeline, Supabase integration or OBE handover has been deployed or passed acceptance testing.

<b>Outstanding release gate:</b> The MATRIX 1 workbench Supabase target must be explicitly selected between the repository-documented BOT-PROGRAM project (<code>dmqncdikbafplzihvmiq</code>, Mumbai) and the inspected National archive project (<code>ykzwjekuvglwhrfdkhmx</code>, London). These are distinct projects. No database binding, migration, RLS-policy change, production deployment or archive transfer is authorised by this activation record.

<b>Next execution sequence:</b> (1) confirm the authorised database target and application access model; (2) inspect the current repository tree and deployment commit; (3) implement the CONTENT navigation and workspace; (4) implement the six workflows with source/evidence tracking; (5) implement paired DOCX/PDF generation and validation; (6) test permissions, audit logging and output registration; (7) conduct a bounded pilot; and (8) enable OBE handover only after end-to-end custody and retrieval tests.

<b>Status:</b> Capability activated; technical implementation and production release remain in progress/pending. No code, database, user, storage or production configuration was changed by this activation record.

## 16. Architecture decision and execution checkpoint — 11 December 2026

<b>User decision:</b> The user confirmed the recommended separation: the MATRIX 1 workbench application database must remain separate from the OBE National archive database. OBE is to receive controlled, authorised handovers; it is not to serve as the workbench's operational application database.

<b>Intended application backend:</b> Repository documentation identifies the existing BOT-PROGRAM Supabase project (<code>dmqncdikbafplzihvmiq</code>, Mumbai) as the workbench backend. This is the preferred existing target; do not substitute the National archive project or create a duplicate project without a further documented decision.

<b>Live connection check:</b> The currently connected Supabase context exposes the Edenhazard organisation and the <code>National archive</code> project (<code>ykzwjekuvglwhrfdkhmx</code>, London) only. A direct access check for the documented BOT-PROGRAM project returned a permission error. The repository itself is accessible and its README, implementation status and application source confirm the BOT-PROGRAM architecture, existing Next.js application, and absence of the CONTENT navigation entry in the inspected home-page navigation. The repository's documentation states that BOT-PROGRAM is the workbench platform and not an institutional authority.

<b>Implementation consequence:</b> The database separation decision is accepted. The workbench backend cannot yet be operated or verified from the currently connected Supabase context. Reconnect/authorise the Supabase organisation/account that owns project <code>dmqncdikbafplzihvmiq</code>, then verify project identity and health before any schema or application environment change. Do not use <code>ykzwjekuvglwhrfdkhmx</code> for CONTENT application records; reserve it for National archive custody and authorised archive records.

<b>Current CONTENT status:</b> Governance and six-function capability scope activated in MATRIX 1. The deployed application CONTENT tab, six operational processing workflows, file-storage integration, paired DOCX/PDF generation, audit/output registers and OBE handover remain unimplemented or unverified. No source code, Supabase schema, RLS policy, user account, credential, storage object or production deployment was changed in this checkpoint.

<b>Next controlled actions:</b> (1) restore authorised access to the existing BOT-PROGRAM Supabase project; (2) inspect its current schema and migrations against the repository; (3) implement the CONTENT interface on a feature branch; (4) add governed content workflow records and source provenance; (5) implement and test DOCX master/PDF publication generation; (6) test the six workflows and access controls; and (7) test OBE handover and retrieval separately. Do not enable production CONTENT processing until these acceptance gates pass.

## 17. Current implementation re-check — 11 December 2026

This checkpoint refreshes the implementation status from live GitHub and Supabase reads. It does not amend the approved CONTENT mandate or authorise production changes.

### 17.1 GitHub repository and application source

The connected GitHub account currently lists the MATRIX 1 workbench repository <code>obedokinyi168-lgtm/code2-unified-intelligence-workbench-and-set</code> (public; default branch <code>main</code>) and a separate private repository, <code>obedokinyi168-lgtm/bot-program</code>. Both are distinct GitHub repositories. Their simultaneous visibility does not establish that they share a database, deployment, or project mandate. The separate CONTENT PROGRAM workstream must remain distinct from the MATRIX 1 CONTENT module.

The current <code>main</code> version of <code>bot-starter/src/app/page.tsx</code> still lists Overview, JOSE, OBE, Code workspaces, Frameworks, Approvals and Audit trail; no CONTENT navigation entry is present. The application package manifest confirms Next.js 15, React 19, TypeScript and Supabase SSR dependencies. The task console states that tasks are queued for human-managed work and that AI agent execution remains disabled. The current screen also labels service integrations as pending. These observations confirm that the six CONTENT workflows are not yet exposed as operational application workflows.

### 17.2 Supabase access re-check

The connected Supabase account lists the Edenhazard organisation and one project: National archive, reference <code>ykzwjekuvglwhrfdkhmx</code>, region London (<code>eu-west-2</code>), status <code>ACTIVE_HEALTHY</code>. The documented workbench backend, BOT-PROGRAM project reference <code>dmqncdikbafplzihvmiq</code>, does not appear in the connected project's list. A direct project access check again returned a permission denial.

The National archive project remains a separate archive destination and must not be repurposed as the MATRIX 1 workbench database. Its healthy project status does not establish that the workbench backend is accessible or that CONTENT can use the archive as its operational database.

### 17.3 Verified status after this re-check

- Governance and the six-function CONTENT capability remain activated under MATRIX 1.
- The module specification and architecture separation decision are recorded in this page.
- The inspected application source still has no CONTENT tab or implemented CONTENT workflow screens.
- Automated material analysis, the six content-processing workflows, file-storage integration, paired DOCX/PDF production and validation, output/audit registers, and OBE handover have not been demonstrated by a successful end-to-end test.
- The workbench Supabase project remains inaccessible from the currently connected Supabase context.
- No GitHub source files, Supabase schemas, RLS policies, application environment variables, credentials, storage objects or production deployments were changed during this re-check.

### 17.4 Next controlled implementation sequence

1. Restore authorised Supabase access to the existing BOT-PROGRAM project <code>dmqncdikbafplzihvmiq</code>; verify project identity, health, schema, migrations, authentication, RLS and storage before binding the application.
2. Inspect the complete current application structure and deployment configuration. Keep MATRIX 1 CONTENT separate from the private <code>bot-program</code> repository and its independent CONTENT PROGRAM scope.
3. Implement the CONTENT workspace on a feature branch, with project ownership, originating-system permissions, evidence provenance, reading-state declarations, review controls and audit records.
4. Implement and test the six approved workflows against explicitly authorised sample materials.
5. Generate the editable DOCX master and matching PDF publication copy under one document-family ID; validate both files, version links and output metadata.
6. Test permissions, audit records, failure handling and retrieval. Conduct a bounded pilot with human review.
7. Enable OBE handover only after the separate archive process confirms accession and successful retrieval.

<b>Checkpoint outcome:</b> CONTENT remains governance-activated but not technically operational. The current blocker is authorised access to the existing workbench Supabase project and completion of the implementation and acceptance gates. No production-readiness claim is made by this record.

## 17. Universal CONTENT activation across all registered frameworks — 11 December 2026

<b>Activation decision:</b> By the user's direction, the CONTENT capability and its governance are to apply across all registered MATRIX 1 frameworks and systems, subject to each framework's mandate, authority, source ownership, version status and access permissions. This is a universal service activation, not a merger of frameworks and not an amendment or adoption of any framework's constitution.

### 17.1 Framework coverage and independence

CONTENT is available as a shared, governed content-development and evidence-processing capability for the following registered systems:

- <b>MATRIX 1:</b> coordination, activation control, cross-framework applicability, records and oversight. MATRIX 1 does not take ownership of independent framework content.
- <b>CODE 001 — Academic Research System:</b> academic research, curriculum, course, topic and subtopic notes; lecture and discussion materials; reference intelligence and academic analysis.
- <b>CODE 002 — Technical Research System:</b> technical documentation, software/IT research notes, system and architecture analysis, technical references, implementation and evaluation records.
- <b>CODE 3 — Operational Records System:</b> CONTENT support is conditional on recovery and verification of its authoritative mandate, instruments and current status. This activation does not reactivate or complete CODE 3.
- <b>CODE 4 — Global University Academic Investigation Program:</b> university, programme and curriculum investigation records, evidence summaries and comparative analysis. Version 1.2 remains a draft unless separately approved.
- <b>CODE 5 — Theory Development, Knowledge Innovation and Discipline Formation System:</b> concept, theory, school-of-thought, literature, argument, critique and discipline-development content, under CODE 5's own approved scope.
- <b>CODE 6 — Business, Economics, Finance and Digital Economy Research System:</b> business/economic/financial and digital-economy research content, source analysis, datasets and evidence-based reports.
- <b>CODE 7:</b> CONTENT support is limited to the work and source material already authorised under its verified records. This entry does not constitute formal adoption or activation of CODE 7 as an independent framework.
- <b>CODE 8:</b> geographical research and geographical literature-intelligence content, subject to verification of its current specification and approval status. This CONTENT record does not independently approve CODE 8.
- <b>JOSE — Independent Analysis and Investigation System:</b> investigation narratives, case analysis, evidence summaries and analytical reports only within JOSE's authority and case controls. CONTENT does not replace JOSE's evidence, audit or review procedures.
- <b>OBE — Archival and Preservation System:</b> document descriptions, metadata, catalogues, reference aids and preservation documentation. CONTENT may prepare handover packages; OBE alone controls accession, custody, preservation and retrieval decisions.

The framework list is a routing and applicability register, not evidence that every underlying framework instrument has been recovered, approved, adopted or technically implemented. Any additional registered framework discovered in the authoritative master register must be assessed and added through a controlled amendment, without silently creating a new code.

### 17.2 Universal CONTENT service functions

Across each framework, CONTENT may perform the six approved functions where they fit the framework's mandate and authorised project:

1. Analyse authorised materials in storage.
2. Generate lecture or instructional notes for each applicable subtopic.
3. Generate developed discussion notes for each applicable subtopic.
4. Generate notes from verified references and bibliographies.
5. Generate critical analysis for each applicable subtopic, research object or work package.
6. Analyse references and bibliographies for accuracy, relevance, evidence quality, methods, limitations and contribution.

Where lecture or discussion notes are not appropriate to a framework's mandate, CONTENT must not force an academic format. It must use the equivalent mandate-appropriate content product, such as technical notes, investigation analysis, theory dossiers, business/economic research briefs, geographical literature reviews, operational records or archival metadata. The requested output type and reason for adaptation must be recorded.

### 17.3 Mandatory cross-framework controls

- Preserve each framework's separate identity, constitution, mandate, governance, owner, source directory, registers, database, archive, versions, roadmap and audit trail.
- Identify the originating framework and project on every intake, processing run and output.
- Obtain or verify the source owner's authority before reading, copying, transforming, exporting or transferring material.
- Apply purpose-limited access; no blanket cross-framework access is created by this activation.
- Maintain source provenance, reading state, claim-to-source traceability, locators, uncertainty, version history and human review.
- Apply the paired DOCX editable master and matching PDF publication copy requirement to every completed CONTENT document product. Link both formats under one document-family ID and validate both before completion.
- Route archival copies to OBE only through a controlled handover. Do not claim accession or custody until OBE confirms storage and successful retrieval.
- Record framework-specific exceptions, non-applicability, missing instruments, conflicting versions and unavailable integrations rather than silently omitting them.
- Preserve independent JOSE investigation controls and OBE custody controls; CONTENT does not supersede either system.

### 17.4 Activation status and implementation boundary

<b>Governance status:</b> Universal CONTENT applicability is activated as a MATRIX 1 governed service direction across the registered framework set, subject to the conditions and status qualifications above.

<b>Technical status:</b> This Notion amendment does not deploy a universal CONTENT application, grant cross-framework permissions, connect databases, enable automated workflows, or complete document production and OBE handover. The CONTENT application tab, six automated workflows, authorised storage connectors, paired DOCX/PDF pipeline, output/audit registers and end-to-end acceptance remain pending implementation and testing.

<b>Existing infrastructure boundary:</b> The MATRIX 1 workbench backend remains the repository-documented BOT-PROGRAM Supabase project dmqncdikbafplzihvmiq (Mumbai), whose access must be restored and verified. The OBE National archive project ykzwjekuvglwhrfdkhmx (London) remains separate and must not be substituted as the operational workbench database. No database, RLS, account, repository or production changes are authorised by this activation record.

<b>Release rule:</b> Each framework's CONTENT workflow becomes operational only after its source permissions, framework-specific mapping, technical access controls, audit trail, output validation and human acceptance tests pass. Universal governance activation must not be reported as universal technical deployment.

<b>Change record:</b> Amendment 17 records the user's direction to apply CONTENT across all frameworks while preserving independent system governance. It does not adopt pending drafts, reactivate incomplete systems, appoint administrators or certify operational readiness.

## 18. CONTENT workflow approval and activation order — 11 December 2026

<b>User decision:</b> The user expressly approves and directs activation of the eight CONTENT workflows listed below across applicable MATRIX 1 frameworks, subject to each framework's mandate, source-owner authority, independent governance, and technical release controls. This section is the formal approval to proceed with implementation; it does not falsely certify that software has already been deployed or passed testing.

### 18.1 Approved workflows

1. <b>Material Analysis Automation — APPROVED.</b> Intake authorised stored materials; verify ownership and access; inventory files; extract and classify content; identify topics/subtopics, evidence, quality, duplicates, versions, gaps and reading state; preserve provenance and processing logs.
2. <b>Lecture Notes Generation Workflow — APPROVED.</b> Generate comprehensive, source-grounded lecture notes for every applicable subtopic, with objectives, concepts, explanations, theories, methods, examples, applications, summaries and aligned references. Use an appropriate equivalent where a framework is not instructional.
3. <b>Discussion Notes Generation Workflow — APPROVED.</b> Generate developed subtopic discussion material covering debates, arguments, counterarguments, schools of thought, comparisons, critiques, implications and seminar questions.
4. <b>Reference Notes Generation Workflow — APPROVED.</b> Produce individual, verified-source notes recording bibliographic identity, scope, concepts, arguments, theories, methods, evidence, findings, limitations and relevance to the specific subtopic. A bibliography entry alone is not proof that a source was read.
5. <b>Subtopic Analysis Workflow — APPROVED.</b> Produce critical analysis of concepts, theories, methods, empirical evidence, context, applications, contradictions, uncertainty, limitations, research gaps and future questions.
6. <b>Bibliography Analysis Workflow — APPROVED.</b> Check bibliographic accuracy and assess authority, publication context, peer-review status where verifiable, relevance, methods, evidence quality, bias, limitations, citation value and relationships or contradictions among sources.
7. <b>DOCX/PDF Automated Production — APPROVED.</b> Produce an editable DOCX master and matching PDF publication copy for every completed document product. Link both under one document-family ID; validate content, layout, references, file integrity and version relationship. A failed or missing format means the product is incomplete.
8. <b>OBE Automated Handover — APPROVED.</b> Prepare and transmit authorised archival packages to OBE through a controlled, authenticated interface; include metadata, provenance, both document formats, checksums where available and originating-framework details. Record a handover as pending until OBE confirms accession; record custody only after successful retrieval is verified by OBE. OBE retains exclusive authority over accession, custody, preservation and retrieval.

### 18.2 Required workflow controls

All workflows must enforce: originating framework/project identification; verified source-owner permission; least-privilege access; no blanket cross-framework access; source provenance and claim-to-source traceability; explicit full-text/partial/abstract/metadata-only reading state; citation and factual validation; human review before content becomes approved, official or published; versioning; audit logs; error handling; and retention of independent framework governance.

Automated generation does not grant authority to publish, alter source materials, transfer restricted records, or bypass human approval. OBE handover must use an explicit authorised transfer and OBE confirmation; it must never silently write into or repurpose the OBE National archive as the MATRIX 1 workbench database.

### 18.3 Activation and release status

<b>Governance approval:</b> All eight workflows are APPROVED and ACTIVATED as the authorised CONTENT implementation scope, effective 11 December 2026.

<b>Implementation authorisation:</b> Proceed with technical design, repository implementation, integration work, bounded testing and acceptance preparation using the existing MATRIX 1 workbench repository and its intended BOT-PROGRAM backend. Preserve the separation between the workbench backend and OBE National archive.

<b>Operational status:</b> The eight workflows are NOT YET VERIFIED AS RUNNING AUTOMATIONS. They may be marked operational only after implementation, permission/security review, representative end-to-end tests, failure/retry tests, audit verification and documented human acceptance. DOCX/PDF production requires successful validation of both outputs. OBE handover requires a successful authorised transfer, OBE accession confirmation and retrieval test.

<b>Blocking dependency:</b> Restore authorised access to the existing BOT-PROGRAM Supabase project <code>dmqncdikbafplzihvmiq</code> and verify its identity, health, schema, migrations, authentication, RLS and storage before binding or changing the application. The OBE National archive project <code>ykzwjekuvglwhrfdkhmx</code> remains separate and must not be substituted. No database or production deployment change is represented as completed by this approval.

<b>Decision outcome:</b> Approved for implementation and controlled activation. Technical production release remains gated by verified implementation and acceptance evidence.

## 19. Permanent amendment and standing activation — 11 December 2026

<b>Permanent decision:</b> The user confirms that the eight CONTENT workflows approved in Section 18 are a permanent amendment to the MATRIX 1 CONTENT mandate and standing operating requirements. They are not a temporary pilot scope, one-time instruction or optional future proposal.

<b>Standing approved workflow set:</b>

1. Material analysis automation.
2. Lecture notes generation workflow.
3. Discussion notes generation workflow.
4. Reference notes generation workflow.
5. Subtopic analysis workflow.
6. Bibliography analysis workflow.
7. DOCX/PDF automated production.
8. OBE automated handover.

<b>Continuing effect:</b> These eight workflows must remain part of the CONTENT specification, implementation backlog, release criteria, testing plan and operational governance. They apply to every relevant CONTENT work cycle and to applicable registered frameworks, subject to framework mandate, source-owner authority, least-privilege permissions and each framework's independent governance. Future CONTENT revisions must preserve these functions unless the user expressly authorises a superseding amendment. No later implementation note may silently downgrade, omit or remove an approved workflow.

<b>Permanent document rule:</b> Every completed CONTENT document product requires a validated editable DOCX master and matching PDF publication copy, linked by a shared document-family ID. A product is incomplete if either required format is missing or invalid.

<b>Permanent OBE rule:</b> OBE handover is a required controlled workflow for materials approved for archival transfer. Handover, accession and custody are distinct states. Only OBE's confirmed accession and successful retrieval establish archival custody. OBE's archive remains independent of the MATRIX 1 workbench database.

<b>Activation boundary:</b> This permanent amendment activates the mandate, governance, implementation priority and standing requirement to maintain all eight workflows. It does not by itself mean that the software has been deployed, scheduled jobs are running, permissions have been granted, files have been transferred, or end-to-end tests have passed. Technical operational status must be reported separately and supported by test evidence.

<b>Implementation direction:</b> Continue implementation in the existing MATRIX 1 workbench repository and intended BOT-PROGRAM Supabase backend after authorised access is restored and the backend is inspected. Keep the OBE National archive database separate. No substitution of databases, weakening of security, blanket cross-framework access or unverified production change is authorised by this permanent amendment.

<b>Record status:</b> PERMANENT AMENDMENT RECORDED; GOVERNANCE ACTIVATION IN FORCE; TECHNICAL OPERATIONAL ACCEPTANCE PENDING.

## 20. Permanent technical implementation, automation and operational acceptance order — 11 December 2026

<b>User decision:</b> The user expressly approves full technical implementation of MATRIX 1 CONTENT, automation of all eight permanently approved workflows, controlled integration with authorised workbench infrastructure, end-to-end testing, a bounded pilot, production-readiness review and operational acceptance once the evidence gates below pass. This is a permanent amendment and standing implementation authority. It supersedes any interpretation that the workflows are conceptual, optional, temporary or awaiting another scope approval.

### 20.1 Permanent activation states

These states must always be reported separately:

1. <b>Governance activation — IN FORCE:</b> mandate, eight workflows, cross-framework applicability, DOCX/PDF rule and OBE rule are approved.
2. <b>Technical implementation authority — APPROVED:</b> feature-branch engineering, reviewed data-model and migration design, authorised provider integration, tests and release preparation are approved.
3. <b>Technical implementation — IN PROGRESS:</b> completion requires repository commits, migration records, configuration evidence and implemented components.
4. <b>Automation execution — NOT ACCEPTED UNTIL TESTED:</b> a workflow is automated only when an authorised job is processed by a real worker, logged, safely failed/retried and produces validated output.
5. <b>Operational acceptance — CONDITIONALLY APPROVED:</b> the user approves the acceptance process and authorises operational release when all applicable criteria have evidence and sign-off. This amendment does not certify tests or deployment that have not happened.
6. <b>Production operation — PENDING RELEASE EVIDENCE.</b>
7. <b>OBE custody — EVENT-SPECIFIC:</b> each transfer remains pending until OBE confirms accession and successful retrieval.

### 20.2 Permanent CONTENT workspace structure

The application must provide: (1) command/status centre; (2) material library, storage connectors and inventory; (3) project/course/topic/subtopic/minitopic/objective map; (4) material analysis; (5) lecture/instructional notes; (6) discussion/debate notes; (7) reference notes; (8) subtopic/work-package analysis; (9) bibliography analysis; (10) workflow queue, event triggers/scheduler, worker execution, retry and exception handling; (11) source provenance, extraction and claim-to-source evidence register; (12) quality assurance, human review and approvals; (13) paired DOCX/PDF generation and validation; (14) output and version register; (15) OBE handover, accession and retrieval register; (16) audit, permissions and governance register; and (17) connector/provider/model/parser/quota/operational-health register.

All framework-specific source records and projects remain independently owned and permissioned. The UI must distinguish governance approval, configuration, implementation, testing, deployment, operational verification and archival custody.

### 20.3 Permanent automation architecture

Target pipeline:

Authorised intake → identity, source-owner and framework-scope validation → material inventory and integrity checks → extraction and reading-state declaration → project/topic/subtopic mapping → durable job queue → workflow-specific processing worker → evidence/citation validation → quality assurance → human review/approval → editable DOCX generation → matching PDF rendering → file/content/layout validation → output registration → authorised OBE handover → OBE accession acknowledgement → successful retrieval verification.

Use event-driven or explicitly scheduled processing only for authorised source scopes. Require durable job states, unique/idempotent job keys, bounded retries/backoff, cancellation, exception/dead-letter handling, structured logs, rate-limit/cost monitoring and versioned worker/prompt/parser configurations. No broad storage crawl or external transfer is authorised merely because an account is connected.

AI/provider execution remains server-side and disabled until provider identity, credentials, terms, permitted data use, model/version, cost limits, output handling and security controls are verified. Never place secrets in Git or browser-exposed configuration.

### 20.4 Permanent operating contracts for the eight workflows

1. <b>Material analysis:</b> authorised inventory; file integrity/type checks; duplicate/version detection; extraction; topic classification; material quality and gaps; reading-state declaration; processing log.
2. <b>Lecture notes:</b> comprehensive source-grounded notes for each applicable subtopic/objective, with concepts, definitions, theory, methods, cases, applications, synthesis, learning checks and aligned references.
3. <b>Discussion notes:</b> scholarly positions, arguments, counterarguments, schools of thought, debates, comparisons, critique, implications and discussion questions.
4. <b>Reference notes:</b> source-specific notes with verified bibliographic identity, scope, concepts, arguments, methods, evidence, findings, limitations, contribution and relevance.
5. <b>Subtopic analysis:</b> critical conceptual, theoretical, methodological and empirical analysis, context, applications, contradictions, limitations, uncertainty, gaps and future questions.
6. <b>Bibliography analysis:</b> citation accuracy, authority, publication context, peer-review status where verifiable, relevance, methods, evidence strength, bias, limitations, duplicates and source relationships.
7. <b>DOCX/PDF production:</b> create editable DOCX first; render matching PDF from the approved DOCX; assign shared document-family ID; retain versions and file IDs; validate integrity, completeness, references, pagination and visual readability. Failure of either file means the product is incomplete.
8. <b>OBE handover:</b> permission-check the package containing approved DOCX/PDF and provenance metadata; authenticate transfer; capture acknowledgement; distinguish handover from accession; record custody only after OBE confirmation and successful retrieval.

### 20.5 Permanent security, academic and institutional controls

- Authenticate and authorise every operation. Apply least privilege, server-side permission checks and tested database RLS; authentication alone is not authorisation.
- Keep every originating code/framework's identity, mandate, version, source ownership, database, archive, approvals and audit history independent.
- Use explicit purpose-limited cross-framework grants. This amendment creates no blanket access.
- Preserve original material and provenance. Never fabricate quotations, citations, locators, DOI/ISBNs, authors, dates, methods, statistics, findings or references.
- Distinguish direct evidence, paraphrase, synthesis, interpretation and generated explanation. Declare full-text, partial, selected-page, abstract-only or metadata-only reading state.
- Require human review before official teaching use, final research approval, formal findings, public release or external publication.
- Preserve CODE 3 terminated/inactive status, CODE 4 V1.2 draft status and all other framework-specific adoption gates.
- JOSE retains independent investigation authority and controls. OBE retains exclusive archive accession, custody, preservation and retrieval authority.
- The OBE National archive project remains separate from the MATRIX 1 workbench database and must never be repurposed as the operational application database.

### 20.6 Permanent operational acceptance criteria

Operational acceptance requires evidence for every applicable area:

<b>Environment and architecture:</b> correct workbench project identity, region and health; inspected schema, migration history, Auth, grants, RLS, storage, functions, triggers and backups; separated development/test/production environments; tested OBE archive boundary.

<b>Identity and permissions:</b> email confirmation, sign-in/out, session refresh and protected routes pass; pending/suspended/closed accounts and missing/expired/revoked roles are denied; project/framework permission tests pass; negative tests prove restricted information cannot cross framework boundaries without an explicit grant.

<b>Workflow execution:</b> each of the eight workflows passes representative success, denied-access, malformed-input, partial-source, provider-outage, failure/retry and duplicate/idempotency tests. Logs preserve worker/configuration versions and allow reproducibility. Source-to-claim links, reading-state declarations and citations pass human sampling.

<b>Document products:</b> DOCX opens and remains editable; PDF opens and matches the approved DOCX; content, page count, layout, references, tables/figures and readability pass inspection; shared family ID, version links and integrity metadata are recorded.

<b>OBE custody:</b> transfer is authorised; package manifest and acknowledgement are retained; OBE accession reference is recorded; expected files are retrieved and integrity checked. Only accession plus retrieval establishes custody.

<b>Operations and governance:</b> audit events, queue/worker health, alerts, quotas/costs, backup recovery, incident and rollback procedures, reviewer sign-off, originating-authority approval and release notes are complete. No unresolved critical/high security or evidence-integrity defects remain.

A successful build, healthy database, connected account, Git branch, visible UI, or queued task does not by itself constitute operational acceptance.

### 20.7 Mandatory implementation and release sequence

1. Restore authorised access to the existing BOT-PROGRAM workbench Supabase project dmqncdikbafplzihvmiq.
2. Verify project identity, ownership, region and health; inspect schema, migrations, Auth, roles, RLS, grants, storage, functions, triggers and data before any binding or change.
3. Reconcile the current application architecture and deployment configuration.
4. Approve detailed data-model and security design; reuse existing governance/RBAC structures and avoid duplicate tables.
5. Implement the CONTENT workspace and eight workflows on a dedicated feature branch.
6. Implement durable processing, authorised storage adapters, provenance capture, human review and audit records.
7. Implement paired DOCX/PDF production and validation.
8. Integrate OBE through a separate authenticated and authorised handover boundary.
9. Run security, workflow, document, recovery and retrieval tests; resolve defects.
10. Conduct a bounded pilot with expressly authorised materials; obtain reviewer and originating-system sign-off.
11. Deploy and verify in non-production, then record production release approval under MATRIX 1 governance.
12. Run production smoke tests and monitoring; issue an operational acceptance record containing build/commit, deployed version, passed/failed tests, reviewers, date, limitations and sign-offs.

This is permanent authority to perform the engineering sequence and acceptance process within approved scope. It does not authorise bypassing account controls, appointing roles, weakening RLS, incurring unapproved paid services, transferring restricted data, altering the archive database or changing production before inspection and release review.

### 20.8 Verified technical checkpoint — 11 December 2026

- GitHub repository access and write permission are verified.
- The inspected main branch contains a Next.js 15 / React 19 / TypeScript application under bot-starter; no CONTENT navigation entry or workflow screens were present in the inspected home-page source.
- The existing bot API validates identity and submits a governed work item through the existing database RPC. Its response explicitly says no AI agent was executed.
- The existing implementation status reports 17 registered agents and zero enabled.
- The Vercel account context identifies a Git-linked bot-program project for this repository; this does not certify a current CONTENT deployment.
- A dedicated branch, feature/matrix1-content-automation-foundation, was created from the inspected main branch. Main was not changed.
- Engineering baseline M1-CONTENT-ENG-001 was committed to that branch at commit 15d340b10c43cefb622fc940b7f2b66f175e9ba2 in docs/MATRIX\_1\_CONTENT\_IMPLEMENTATION\_AND\_[ACCEPTANCE.md](http://ACCEPTANCE.md).
- The connected Supabase account lists the Edenhazard organisation and separate National archive project ykzwjekuvglwhrfdkhmx (London). Direct lookup of the intended workbench project dmqncdikbafplzihvmiq returned a permission denial.
- No Supabase schema, RLS policy, user role, storage object, credential, application environment variable or production deployment was changed.
- No running CONTENT worker, AI execution, paired document automation or OBE transfer has yet been demonstrated by an end-to-end test.

### 20.9 Binding status declaration

<b>PERMANENT CONTENT MANDATE AND EIGHT-WORKFLOW APPROVAL: IN FORCE.</b><br /><b>TECHNICAL IMPLEMENTATION AUTHORITY: APPROVED.</b><br /><b>ENGINEERING BASELINE: COMMITTED TO FEATURE BRANCH.</b><br /><b>WORKBENCH SUPABASE ACCESS: BLOCKED — AUTHORISED CONNECTION REQUIRED.</b><br /><b>AUTOMATED EXECUTION: NOT YET VERIFIED.</b><br /><b>OPERATIONAL ACCEPTANCE: APPROVED AS A RELEASE PROCESS; FINAL ACCEPTANCE PENDING TEST EVIDENCE AND SIGN-OFF.</b><br /><b>PRODUCTION RELEASE: PENDING.</b><br /><b>OBE CUSTODY: EVENT-SPECIFIC; NOT CLAIMED WITHOUT ACCESSION AND RETRIEVAL PROOF.</b>

Section 20 is a permanent amendment to Sections 18–19 and the CONTENT engineering baseline. It remains in the specification, implementation backlog, security model, test plan, release checklist and ongoing operational governance. It may be changed only by a later express user-approved superseding amendment.

<page url="https://app.notion.com/p/4339787b2ac6818a8ce4effbdede2948">
CGN 402 Topic One — CONTENT RUN 001 Execution Record
</page>
