<!-- Source: https://app.notion.com/p/4329787b2ac6813db9dcf37ad01aa7ce?pvs=204 -->
<!-- Notion page ID: 4329787b-2ac6-813d-b9dc-f37ad01aa7ce -->
<!-- Source title: MATRIX 1 — JOSE and OBE Consolidated Adoption and Current Status — M1-JO-OBE-ADOPT-20261210-001 -->
<!-- Verification: not supplied -->
<!-- Last edited: not supplied -->

# MATRIX 1 — JOSE and OBE Consolidated Adoption and Current Status — M1-JO-OBE-ADOPT-20261210-001

> Migrated from Notion as a source-preserving Markdown copy. Formatting may be normalised; source authority/status is unchanged. Check the original Notion page for attachments or omitted blocks.

<b>Record ID:</b> M1-JO-OBE-ADOPT-20261210-001<br /><b>Date:</b> 10 December 2026<br /><b>Parent authority:</b> MATRIX 1 — Master Operating Framework and Activation Register V2.0<br /><b>Decision:</b> Adopt the newly recorded JOSE and OBE user-directed operating requirements into the MATRIX 1 working framework and activation procedure, subject to the authority and implementation boundaries below.<br /><b>Status:</b> Working operating adoption recorded; not a constitutional amendment and not a production deployment approval.

## 1. Decision and constitutional boundary

MATRIX 1 remains one integrated institution with two founding divisions:

- <b>JOSE — Independent Analysis and Investigation System.</b>
- <b>OBE — Archival and Preservation System.</b>

The user-directed integrated architecture is retained. JOSE and OBE remain distinct divisions with separate mandates, internal records, methods, procedures and responsibilities. The original JOSE Constitution V1.0 and OBE Constitution V1.0 remain founding instruments and must be recovered and authenticated before a final joint constitutional text is adopted. The MATRIX 1 Joint Constitution M1-JC-001 Draft 0.1 remains a working draft, not adopted and not in force.

This adoption records requirements and working controls. It does not silently amend either founding constitution, appoint officers, grant institutional authority, approve a statutory/legal interpretation, authorise access to restricted data, or declare software operational.

## 2. Adopted JOSE requirements

### 2.1 Mandate and functions

JOSE is adopted as the investigation, independent analysis and evidence-intelligence division. Its working responsibilities include:

1. Research and investigation planning, intake, scoping and case registration.
2. Source discovery and acquisition through lawful and authorised methods.
3. Source, institution, claim and evidence verification.
4. Evidence assessment, contradiction and discrepancy investigation.
5. Analytical synthesis, confidence assessment, limitations and counter-evidence.
6. Controlled findings, independent review and case closure recommendations.
7. Traceable reporting and a documented handover to OBE.
8. Preservation of investigative independence and separation between evidence, source statements, extracted facts, analyst interpretation and AI-generated suggestions.

### 2.2 Controlled Case, Evidence and Audit Standard

The <b>JOSE Controlled Case, Evidence and Audit Standard — Design Baseline 1.0</b> is adopted as the user-directed JOSE case-control model for implementation. Institutional approval by the competent MATRIX 1 authority remains pending, and the runtime is not deployed or accepted end-to-end.

The standard requires eight controlled registers:

1. Case Register.
2. Evidence-Item Register.
3. Source Register.
4. Acquisition and Preservation Log.
5. Analysis Register.
6. Finding Register.
7. Independent Review Record.
8. Closure Record.

Each record must have stable identifiers, case linkage, creator/time, classification, access category, source/provenance, status, version history and links to the relevant audit events. Corrections must be new or superseding events; evidentiary history must not be silently overwritten.

### 2.3 Evidence integrity and audit

Adopt the following implementation requirements:

- Preserve original evidence where lawfully possible; analyse verified working copies.
- Calculate SHA-256 on acquisition and after transfer; mismatches trigger quarantine and incident review.
- Capture acquisition method, collector, timestamp/time zone, source/destination, tool/version, authority and exceptions.
- Maintain append-only audit events for material actions, restricted access, exports, downloads, permission changes, transfers, integrity checks, legal holds, redactions and disposal.
- Use previous-event hash links and separately controlled signed hash manifests where technically implemented.
- Do not claim absolute immutability or WORM storage until privileged-tampering and restore tests pass.
- Require separation of duties: analysts do not approve their own material findings; reviewers do not approve their own work; case closure requires independent review and authorised approval.
- Roles remain inactive until a documented appointment/delegation and verified permission assignment exist.

### 2.4 Legal, privacy and access safeguards

Adopt purpose limitation, lawful acquisition, least privilege, case-specific access, MFA where available, time-limited grants, access logging, retention review, legal-hold controls, privacy review and controlled redaction. Do not invent universal retention periods. Where no approved schedule exists, mark retention as undetermined, securely retain and escalate for competent records/legal review. Preserve an unaltered restricted master when producing a redacted derivative.

The standard references Kenyan legal and records frameworks, ODPC research guidance and relevant digital-evidence/records standards as design inputs. Their applicability, retention rules and admissibility must be validated by competent Kenyan legal and institutional authorities; this record is not a legal opinion.

## 3. Adopted OBE requirements

### 3.1 Mandate and functions

OBE is adopted as the archival, preservation, information and knowledge-management division. Its working responsibilities include:

1. Controlled registration and identification of documents, records and research artefacts.
2. Document metadata, originating-system attribution, project linkage and provenance.
3. Version lineage, duplicate detection and lifecycle-state control.
4. Custody transfer, preservation, access management, retrieval and archival assurance.
5. Preservation of original files and controlled working copies.
6. Accurate source links, publisher/repository references and direct access links to PDFs and online books where access is lawful and available.
7. Creation and editing workflows for Office-compatible documents, especially editable DOCX.
8. PDF creation as a derivative of an approved DOCX when requested or required; register both formats as linked renditions.
9. OBE custody receipts and successful retrieval evidence.
10. Preservation of the originating system's intellectual ownership, research conclusions and approval authority.

### 3.2 Office document and Word workspace requirements

Adopt the user-directed requirement that OBE support the production, editing, storage and retrieval of Word Office documents. The CODE 8 Word Workspace design is accepted as a technical input and prototype route, not as a transfer of CODE 8's research mandate to OBE.

The document pipeline is:

1. Research systems provide structured content with source and claim identifiers.
2. A document builder maps content to approved templates and styles.
3. Citations are generated from verified source records; missing fields are flagged rather than guessed.
4. An editable DOCX working draft is generated.
5. A compatible editor opens the working copy for human revision.
6. Saving creates a new version with author, timestamp, change summary and checksum.
7. Final status is assigned only after the authorised review/approval.
8. A requested or required PDF is generated from the approved DOCX and separately registered as a linked rendition.

The workspace should preserve headings, styles, page numbering, tables, hyperlinks, images, footnotes/endnotes and reference formatting to the extent supported by the selected editor. Track changes/comments are conditional on editor and licence support. No paid subscription is authorised by the current prototype design.

### 3.3 Existing storage protection

The user's existing storage remains the primary file location selected by the user. Do not create a replacement archive, migrate files, move originals, overwrite originals or sync to a new provider without explicit authorisation.

For Android local storage, use a user-initiated Android Storage Access Framework folder picker. The user selects the existing MATRIX\_1 directory and grants the application access. The app must not scan the device or claim folder access before permission is granted. Use timestamped/versioned working copies and preserve original files.

Notion is the knowledge/control layer for project metadata, registers, source/claim records, workflow state and links; it is not automatically the sole binary archive. OBE remains the custody authority. A local checksum or Notion link alone is not proof of OBE accession.

### 3.4 Custody completion rule

OBE accession is complete only when:

- the authorised upload or transfer succeeds;
- the final storage path/provider/object reference is recorded;
- file identity and checksum are checked;
- access restrictions and metadata are recorded; and
- a later retrieval succeeds and is logged.

Registration, Library location, transfer, custody verification and long-term preservation are distinct states.

## 4. JOSE–OBE handover contract

JOSE retains the case record, investigative method, evidence analysis and findings. OBE accepts custody of authorised records and files without assuming investigative authority or ownership of the originating research conclusions.

A handover manifest must contain case ID, document/evidence IDs, filenames, versions, hashes, classification, retention rule, legal-hold state, access restrictions, redaction state, source links, transferor, recipient and transfer time. OBE checks manifest completeness, integrity, readability, restrictions and retrieval, then issues a custody receipt. Rejected or incomplete transfers are recorded and returned for correction.

## 5. Adopted technical architecture requirements

The following are adopted as requirements for the implementation design, not as proof of deployment:

- Modular, API-first application core with separate JOSE and OBE service boundaries.
- Separate system ownership and data namespaces; no implicit cross-system visibility.
- Explicit, purpose-bound service grants for all cross-system access.
- Default-deny policy at API, database and object-storage layers.
- Individual identities, least privilege, role/attribute controls and auditable permission changes.
- Relational metadata and workflow records; private object storage for files.
- Durable asynchronous jobs for long-running ingestion, extraction, conversion and archive tasks.
- Provider adapters, exportability and documented migration paths.
- Server-side secrets only; encryption in transit and at rest where supported.
- File-type/size validation, parser isolation, malware scanning where supported, URL/SSRF protections and safe handling of untrusted retrieved content.
- Backups, restore tests, logs, metrics, monitoring, incident response and controlled releases.
- Human review for consequential findings, external publication, approvals and high-impact actions.

The M1-ARCH-001 Architecture Description Draft 0.1 and M1-SSE-REQ-001 Requirements Specification Draft 0.1 remain proposed/draft instruments. Their recommendations do not by themselves select a vendor, authorise provisioning or constitute institutional approval.

## 6. Current evidence-based status

The following is the latest recorded status available in the connected Notion records as of 10 December 2026. Unless explicitly stated, it is not a fresh live inspection of the external service.

| Area | Current recorded position | Status |
| --- | --- | --- |
| JOSE mandate | Investigation, analysis, source/evidence verification and discrepancy review established in the working architecture. | Working mandate recorded; founding constitution authentication pending |
| JOSE case-control standard | Eight-register case/evidence/audit model adopted as user-directed implementation requirement. | Design baseline; competent institutional approval pending |
| JOSE Supabase base | Prior inspection: BOT-PROGRAM ACTIVE\_HEALTHY; 19 public tables with RLS enabled; relevant source/evidence/document/role/audit tables exist. | Base schema recorded; policy correctness not proven |
| JOSE roles | Prior readiness snapshot: zero active role assignments. | No operational case roles certified |
| JOSE dedicated workflow | Eight registers, case-scoped RLS, separation-of-duty controls, append-only/hash-chain audit, legal holds, retention, redaction, disposal, OBE receipt and synthetic E2E test remain unimplemented/test-pending. | Not end-to-end operational |
| JOSE research activity | CGN 301 institutional verification is an initial pass, not completed national coverage. | Research activity exists; coverage/verification incomplete |
| OBE document register | 202 file records: 106 PDF and 96 Word; all recorded as REGISTERED. | Register operational; records are not necessarily unique works |
| OBE custody | Inventory status: “Library location verified; OBE control pending.” Content checks, duplicate/version reconciliation, originating-system attribution and dedicated OBE storage verification remain open. | Archival control incomplete |
| OBE Word workspace | Android source package v0.1.0 prepared; Kotlin DOCX writer compiled; sample DOCX generated; ZIP and OOXML checks passed; sample read with python-docx. | Source-level checks only |
| OBE Android application | No APK build/signing or installation on user's TECNO device; no granted folder permission, device listing, editor round-trip or retrieval test. | Not device-operational |
| OBE editor | Collabora Office recommended for prototype; Microsoft Word can be selected if installed. No paid subscription authorised. | Recommendation only; device test pending |
| OBE live accession | Notion metadata, Firecrawl adapter, cloud sync and live OBE accession workflow not implemented/tested in the CODE 8 Word Workspace record. | Pending |
| Notion workspace | Notion pages/registers connected in ChatGPT; BOT PROGRAM provider configuration remains unconfigured in the dated Stage 1 status. | Workspace connection and app runtime integration are separate |
| BOT PROGRAM / Supabase | Dated Stage 1 baseline: 19 public tables with RLS enabled; security-policy acceptance open; two profiles (one active, one pending); zero active role assignments; 17 agent definitions disabled. | Partially implemented; security/roles pending |
| BOT PROGRAM / Vercel | Dated Stage 1 baseline: deployment READY and homepage HTTP 200; project metadata reported live=false; integrations pending and task intake gated. | Deployment exists; production acceptance not achieved |
| BOT PROGRAM / GitHub | 10 December review records source and status files in the existing main branch. | Repository exists; no fresh repository audit in this adoption |
| Existing user storage | MATRIX\_1 folder and 17 internal folders previously reported created on Android; exact canonical path/provider and granted app permission not verified in this implementation record. | User setup reported; app connection pending |

## 7. Implementation priorities and dependencies

### Priority 1 — Governance and source recovery

- Recover and authenticate JOSE Constitution V1.0, OBE Constitution V1.0 and MATRIX 1 restructuring/integration charter.
- Establish competent approving authority, appointment process, roles and delegations.
- Reconcile the Joint Constitution Draft 0.1 against the founding instruments; do not adopt it until formally reviewed and approved.

### Priority 2 — JOSE controlled case workflow

- Inspect existing Supabase tables, every RLS policy and grants before schema changes.
- Design an additive migration for the eight registers and case-scoped controls.
- Obtain authority references for test roles.
- Implement append-only event controls, hash linkage/manifests and legal-hold/retention/redaction/disposal workflows.
- Implement JOSE-to-OBE manifest, custody receipt and retrieval confirmation.
- Run synthetic-only end-to-end tests and independent acceptance review.

### Priority 3 — OBE records and document custody

- Audit the 202 existing file records for content, identity, duplicate/version groups, originating system, rights, metadata and storage location.
- Do not move or overwrite source files during reconciliation.
- Define canonical storage provider/folder and authority to connect.
- Complete the OBE-controlled storage path, transfer, receipt and retrieval tests.
- Maintain separate states for REGISTERED, TRANSFERRED, CUSTODY VERIFIED, RETRIEVABLE and ARCHIVED.

### Priority 4 — Word workspace

- Build and sign the Android APK from the prepared source.
- Install on the user's TECNO device.
- Obtain user-granted access to the existing MATRIX\_1 folder through Android Storage Access Framework.
- Test folder listing, selected-file retrieval, timestamped working-copy creation, DOCX editor hand-off, save/return, checksum and reopen.
- Integrate metadata and OBE accession only after the local workflow passes.
- Do not create a new storage provider/account or purchase an editor subscription without approval.

### Priority 5 — Platform and release acceptance

- Reconcile the Notion app provider and authenticated health route.
- Complete Supabase security policy, identity and role testing.
- Reconcile Vercel READY versus live=false and verify Preview/Production behavior.
- Keep all 17 agents disabled until mandates, appointments, permissions, safeguards and acceptance tests are complete.
- Run end-to-end activation, handbook generation, DOCX/PDF, OBE archive and retrieval tests.

## 8. Adoption and status interpretation

<b>Adopted now as working requirements:</b> JOSE's eight-register controlled case/evidence/audit model; evidence integrity and append-only audit design; separation of duties; privacy/retention/legal-hold controls; JOSE–OBE manifest and custody receipt; OBE document identity and lifecycle; editable Word/Office document production; accurate lawful source/PDF/online-book links; preservation of existing storage and originals; DOCX-first/PDF-derivative workflow; and evidence-based implementation gates.

<b>Not adopted as constitutional amendments:</b> any change to the separate JOSE or OBE founding constitutions; the MATRIX 1 Joint Constitution Draft 0.1; officer appointments, delegations or reserved approval powers.

<b>Not claimed as implemented:</b> JOSE case runtime; eight live registers; case-scoped RLS acceptance; append-only hash-chain; legal-hold/retention/redaction/disposal automation; OBE custody receipt automation; Android APK/device installation; Word editor round-trip; live OBE storage integration; or end-to-end platform acceptance.

## 9. Change and source register

This record consolidates the following current source instruments and status records:

- <mention url="https://app.notion.com/p/4329787b2ac681ee8ccdd4dc7f575f07">JOSE Controlled Case, Evidence and Audit Standard — Design Baseline 1.0</mention>
- <mention url="https://app.notion.com/p/4329787b2ac681d68ac5f51af334c5ca">MATRIX 1 System Architecture Description — M1-ARCH-001 — Draft 0.1</mention>
- <mention url="https://app.notion.com/p/4329787b2ac6810d8ffedd3631744038">MATRIX 1 Software and Systems Engineering Requirements Specification — M1-SSE-REQ-001 — Draft 0.1</mention>
- <mention url="https://app.notion.com/p/4329787b2ac6814594cdfaf89f9da811">CODE 8 — Word Workspace and Existing Storage Integration Design v0.1</mention>
- <mention url="https://app.notion.com/p/42f9787b2ac681978646dc5b88d73339" type="database">OBE — Master PDF and Editable Word Document Register</mention>
- [Daily Knowledge Review — 10 December 2026](https://app.notion.com/p/4329787b2ac6812a8534e934396a27d)
- <mention url="https://app.notion.com/p/4329787b2ac681939f57e32572931c7a">MATRIX 1 Joint Constitution — Draft 0.1 — 10 December 2026</mention>
- <mention url="https://app.notion.com/p/42e9787b2ac6810fbbbbe914ae7eae2d">Research Systems and Archives Index</mention>

## 10. Approval and revision control

This record captures the user's instruction to adopt the JOSE and OBE inputs into MATRIX 1's working system. It does not manufacture approval by an institutional body whose authority and appointment records remain unverified.

<b>Revision:</b> 1.0 — 10 December 2026.<br /><b>Change:</b> Consolidated user-directed JOSE and OBE requirements, current recorded status, boundaries and implementation gates.<br /><b>Next review:</b> after recovery/authentication of founding instruments and completion of Stage 1 security/role verification.

## 11. Additional user-directed constraints preserved

- <b>Premium research:</b> JOSE may investigate premium or subscription research content only through access the user or institution is lawfully authorised to use, including valid subscriptions, licensed institutional access, user-supplied lawful copies and permitted APIs. It must not bypass paywalls, DRM, authentication or access controls. Record full-text, partial-text, abstract-only and inaccessible states distinctly.
- <b>Direct research access:</b> OBE records should preserve accurate, tested source URLs and direct links to referenced PDFs, online books, publisher pages and institutional repositories where lawful access is available. A link must not be described as a downloadable full-text copy unless that access has been tested.
- <b>Hybrid storage:</b> Preserve the user's previously selected hybrid model of independent cloud storage plus local Android storage. The Android MATRIX\_1 directory remains an existing local store; a cloud provider and exact canonical cloud folder must be confirmed before any sync/write operation. Do not assume Microsoft SharePoint: the recorded Microsoft account is personal, not an organisational Microsoft 365 account, and the user asked to work without requiring Microsoft storage. No Box, Dropbox, Nextcloud or other provider is treated as selected or connected without an explicit decision.
- <b>Local folder protection:</b> The user previously reported creation of the MATRIX\_1 main folder and 17 internal folders using the Android built-in file manager. Their exact names and app access permissions still require device-level verification. Preserve the directory and its contents; do not scan the whole device or move/overwrite originals.
