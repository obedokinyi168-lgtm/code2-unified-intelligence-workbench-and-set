<!-- Source: https://app.notion.com/p/4329787b2ac681ee8ccdd4dc7f575f07?pvs=204 -->
<!-- Notion page ID: 4329787b-2ac6-81ee-8ccd-d4dc7f575f07 -->
<!-- Source title: JOSE Controlled Case, Evidence and Audit Standard — Design Baseline 1.0 -->
<!-- Verification: not supplied -->
<!-- Last edited: not supplied -->

# JOSE Controlled Case, Evidence and Audit Standard — Design Baseline 1.0

> Migrated from Notion as a source-preserving Markdown copy. Formatting may be normalised; source authority/status is unchanged. Check the original Notion page for attachments or omitted blocks.

<b>User-directed operating standard:</b> Adopted as the required JOSE case-control model for implementation. <b>Institutional approval:</b> pending competent MATRIX 1 authority; this record does not invent an appointment, delegation or constitutional authority. <b>Runtime status:</b> database foundation deployed and negative-path security tests passed; authenticated application workflows and positive end-to-end acceptance remain outstanding. JOSE must not be described as operational until the acceptance test in Section 10 passes.

<b>Scope:</b> JOSE case lifecycle and its controlled handover to OBE. JOSE remains the investigation/evidence-intelligence division; OBE remains the records-custody division. BOT PROGRAM is technical infrastructure only.

## 1. Required controlled registers

Each register must use stable UUIDs, human-readable controlled identifiers, case linkage, creator/time, last event reference, classification, access category, status, source/provenance links and version history. Corrections are new events or superseding records; never silently overwrite the evidentiary history.

1. <b>Case Register</b> — case ID; intake timestamp; referring authority and reference; lawful purpose and scope; allegation/question; jurisdiction; risk/classification; case lead; assigned roles; conflict check; status; legal-hold flag; retention rule; OBE archive reference; closure/approval references.
2. <b>Evidence-Item Register</b> — evidence ID; case ID; item description/type; source/person/system; original/copy status; acquisition method; date/time/time zone; collector; location; original filename/format; size; cryptographic hash (SHA-256 minimum); device/system context; storage object reference; sensitivity; integrity status; custody state; restrictions; related items.
3. <b>Source Register</b> — source ID; source owner/publisher; exact title/URL/identifier; publication/version/date; access/retrieval date; access basis/licence; full/partial/unreadable status; pages/sections reviewed; authenticity/verification checks; source limitations; confidence; linked claims and evidence.
4. <b>Acquisition and Preservation Log</b> — append-only event ID; case/evidence ID; actor and role; action; timestamp/time zone; authority; tool/version; method; source/destination; hash before/after; preservation copy; storage location; transferor/recipient; witness; exception; event hash/previous-event hash.
5. <b>Analysis Register</b> — analysis ID; case/evidence/source links; question/hypothesis; method/tool/version; analyst; analysis date; assumptions; extracted observations; limitations; reproducibility materials; alternative explanations; counterevidence; output hash.
6. <b>Finding Register</b> — finding ID; case ID; claim; supporting evidence/source links; contradictory evidence; reasoning; confidence and basis; limitations; status (draft/reviewed/approved/withdrawn); author; approval/reviewer references.
7. <b>Review Record</b> — review ID; case/finding/version; independent reviewer; independence/conflict declaration; scope; checklist; issues; response; decision; date; sign-off reference. Reviewer must not approve their own material finding or closure.
8. <b>Closure Record</b> — closure ID; case ID; scope completed; unresolved issues; disposition of each evidence item; retention schedule; legal-hold check; access restrictions; redaction/publication decisions; OBE transfer manifest and receipt; final reviewer/approver; closure date; reopen conditions.

## 2. Role separation and access model

Roles are proposed as distinct, individually appointed and scoped to a case: Intake Registrar; Case Lead/Investigator; Evidence Custodian; Analyst; Independent Reviewer; Case Approver; OBE Archivist/Records Custodian; Security Administrator; Data Protection/Privacy Reviewer. A person may hold multiple roles only where a documented authority approves the combination and compensating controls are recorded.

- Intake Registrar can register and route; cannot approve findings or closure.
- Investigator can plan and submit evidence; cannot alter original acquisition events or certify own chain of custody.
- Evidence Custodian controls evidence storage, checksums, transfers and access logs; cannot change findings.
- Analyst can create analysis records; cannot approve own findings.
- Independent Reviewer must be separate from author/analyst for material findings and closure.
- Case Approver authorises scope, significant access and closure; cannot bypass evidence controls.
- OBE Custodian accepts archive transfers and controls retention, retrieval and disposition; cannot rewrite JOSE findings.
- Security Administrator manages infrastructure but cannot grant themselves case access or alter case content.
- Privacy Reviewer evaluates lawful basis, minimisation, sensitive data, disclosure and redaction.

No role is active until an appointment/delegation reference is recorded and independently verified. Existing BOT PROGRAM baseline reports zero active role assignments; therefore no case-user permissions are presently certified.

## 3. Append-only audit and integrity controls

Record every create, view of restricted material, export, download, change, failed/denied access, permission change, transfer, hash check, legal-hold action, redaction, retention review and disposal. Audit events include actor, role, case, target, event type, timestamp, reason, outcome, request/session reference and before/after hashes where applicable.

Use database permissions and triggers to deny UPDATE/DELETE on audit events to application roles. Link events with previous-event hashes and periodic signed hash manifests; export manifests to separately controlled OBE storage. Database append-only controls are not absolute immutability against database superusers or infrastructure administrators. Independent backup, restricted administrative access, external signed manifests and periodic verification are required. No claim of immutable/WORM storage until tested against privileged tampering and restore scenarios.

## 4. Retention, legal hold and disposal

- Adopt a formally approved case-class retention schedule before production use. Do not invent a universal retention period. The schedule must specify trigger event, period, review date, authority, disposition and any statutory/contractual minimum.
- Default for unscheduled records: retain securely, mark <b>retention undetermined</b>, prohibit routine deletion and escalate for records/legal review.
- Legal hold: authorised legal/case authority issues a written hold with scope, reason, date, custodian, affected items and review cadence. Suspend deletion, alteration, routine expiry and destructive migration for in-scope material. Record hold release by the same or higher competent authority.
- Access: least privilege, case-specific need-to-know, MFA, time-limited grants, periodic recertification, separate production/admin accounts and logged emergency access.
- Redaction: preserve an unaltered restricted master; create a derivative copy; record legal basis, reviewer, fields/pages redacted, method, date and derivative hash. Test that hidden text, metadata, OCR layers and embedded files do not disclose redacted content.
- Secure disposal: only after retention expiry, legal-hold clearance, approval by authorised records/legal authority and verified backup disposition. Use cryptographic erasure or approved secure deletion for digital media; record what, why, authority, method, date, operator, witness and verification. Preserve disposal certificate/audit event. No deletion by case investigators acting alone.
- Personal data: apply Kenya Data Protection Act, 2019 and ODPC research guidance as applicable; document lawful basis, purpose, minimisation, accuracy, security, data-subject rights, retention and any transfer safeguards. Research exemptions are conditional, not blanket permission.

## 5. Evidence handling and source verification

Preserve the original where lawfully possible; work from verified copies. Capture provenance at intake. Calculate SHA-256 on acquisition and after transfer; mismatch triggers quarantine and incident review. Record clock source/time zone, acquisition tool/version, method, operator, witness and errors. Separate source author statements, extracted facts, JOSE analysis, external context and AI-generated suggestions. AI output is not evidence without independently verifiable underlying sources. Respect access controls, licences, privacy and lawful acquisition; no bypass of paywalls, DRM or authentication.

## 6. OBE handover contract

JOSE sends a signed/hashed manifest containing case ID, record/evidence IDs, filenames, versions, hashes, classification, retention rule, legal-hold state, access restrictions, redaction state, source links, transferor, recipient and transfer time. OBE checks manifest completeness, hash integrity, storage readability, access restrictions and retrieval. OBE issues a custody receipt with archive IDs and locations. JOSE retains its case record; OBE does not assume investigative authority.

## 7. Data model and implementation mapping

Existing BOT PROGRAM database includes institutional\_entities, projects, source\_records, evidence\_claims, documents, approval\_requests, user\_role\_assignments, audit\_events and related tables. Existing tables have RLS enabled, but this alone does not prove correct policies. Current baseline indicates zero role assignments. Before adding JOSE tables, inspect existing columns, policies and grants to avoid duplicate or unsafe parallel structures.

Required logical entities: jose\_cases; jose\_evidence\_items; jose\_source\_register; jose\_acquisition\_events; jose\_analysis\_records; jose\_findings; jose\_review\_records; jose\_closure\_records; case\_access\_grants; legal\_holds; retention\_rules; archive\_transfers. Use foreign keys and case-scoped RLS. Deny access by default until authorised role assignments and policy tests pass. Append-only event tables must reject UPDATE/DELETE for application roles. Do not put evidence payloads or secrets in audit metadata.

## 8. Sample-case test design (synthetic data only)

Use a clearly marked synthetic training case with no real personal data, no real allegations and no external person named. Test:

1. Intake by registrar; scope and authority validation; case ID generation.
2. Assignment of separate investigator, evidence custodian, analyst, reviewer and approver test identities.
3. Register one synthetic source and two synthetic evidence items; capture SHA-256 and acquisition metadata.
4. Preserve originals; create working copies; verify hashes.
5. Record an analysis with method/version and limitations; create a finding linked to supporting and contradictory material.
6. Independent review; reject self-review and demonstrate role-denial tests.
7. Apply a legal hold; attempt scheduled deletion and confirm it is blocked; release hold with authorised event.
8. Create a redacted derivative and verify original remains unchanged and hidden data is not recoverable from derivative.
9. Close the case with authorised approval; create OBE manifest and receipt.
10. Retrieve from OBE using case/evidence ID; verify file opens, hash matches, access restrictions persist and complete audit trail is readable.
11. Test denied unauthorised access, attempted audit UPDATE/DELETE, backup restore, hash-chain verification and disposal workflow on a separate expired synthetic item.

Acceptance requires 100% of required workflow steps passed; zero unauthorised reads/writes; zero hash mismatches; successful OBE retrieval; verified legal-hold block; successful independent review; append-only audit checks; tested backup/restore. Any failure blocks operational status.

## 9. Retention schedule — initial control pending legal approval

Create categories rather than arbitrary periods: (A) active case and evidence; (B) closed case/evidence; (C) source copies/licensed materials; (D) personal/sensitive data; (E) audit/security events; (F) legal holds; (G) superseded working copies; (H) disposal certificates. Each category requires a period and trigger approved by competent authority after Kenyan legal, contractual, research-ethics and licensing review. Until then, no automated destruction. Keep only necessary copies; review duplicates and working copies without destroying originals or held records.

## 10. Current status and next implementation gates

<b>Verified:</b> BOT-PROGRAM Supabase project is ACTIVE\_HEALTHY; inspected public schema has 19 tables and RLS enabled on all 19 (readiness baseline); source\_records, evidence\_claims, documents, user\_role\_assignments and audit\_events already exist; role assignment table currently has zero rows in the prior readiness snapshot. Current inspection confirms relevant existing entities and audit\_events table, but does not establish the correctness of policies or immutability.

<b>Not yet implemented/tested:</b> authenticated case-level RPC/API access and tested user policies; positive role-separated case lifecycle; actual OBE file ingestion/custody and archive retrieval; independently verified external signed audit manifests; backup/restore and privileged-tampering tests; approved retention and disposal schedule; complete positive synthetic end-to-end acceptance.

<b>Next implementation order:</b> (1) inspect every existing RLS policy and grant; (2) obtain competent authority appointments for test roles; (3) design and review additive migration; (4) deploy tables and append-only controls; (5) test RLS/role separation; (6) implement OBE transfer receipt; (7) run synthetic end-to-end test; (8) independent acceptance review; (9) only then describe JOSE as end-to-end operational.

## 11. Standards and legal references

- Kenya Evidence Act, Cap. 80, latest version shown by Kenya Law as 11 December 2023: [https://kenyalaw.org/akn/ke/act/1963/46](https://kenyalaw.org/akn/ke/act/1963/46)
- Public Archives and Documentation Service Act, Cap. 19: [https://kenyalaw.org/akn/ke/act/1965/32](https://kenyalaw.org/akn/ke/act/1965/32)
- ODPC, Guidance Notes — Processing for Research Purpose (2025): [https://www.odpc.go.ke/wp-content/uploads/2025/11/ODPC-%E2%80%93-GUIDANCE-NOTES-Processing-for-Research-Purpose.pdf](https://www.odpc.go.ke/wp-content/uploads/2025/11/ODPC-%E2%80%93-GUIDANCE-NOTES-Processing-for-Research-Purpose.pdf)
- SEKU Records Management Policy (2026): [https://www.seku.ac.ke/images/Downloads/University\_Policies/2026/Seku%20Records%20Management%20Policy.pdf](https://www.seku.ac.ke/images/Downloads/University_Policies/2026/Seku%20Records%20Management%20Policy.pdf)
- ISO 15489-1:2016 Records management — concepts and principles.
- ISO/IEC 27037:2012 Guidelines for identification, collection, acquisition and preservation of digital evidence.
- ISO 14721:2025 OAIS Reference Model.
- NISTIR 8387, Digital Evidence Preservation: Considerations for Evidence Handlers.

These references inform system design; Kenyan legal applicability, retention periods and admissibility must be validated by a qualified Kenyan legal professional and competent institutional authority.

## 12. Adoption and release decision

This standard is adopted as the user-directed JOSE operating requirement and design baseline. It is <b>not</b> a constitutional amendment, statutory legal opinion, staff appointment, database deployment, or proof of operational capability. Production release remains blocked until the acceptance gates pass and competent authority records approval.

## 13. Implementation and verification update — 10 December 2026

<b>Database deployment:</b> The additive JOSE foundation has been applied to the existing BOT PROGRAM Supabase project. Existing public application tables and records were not replaced or modified by the JOSE migrations.

<b>Deployed structure:</b> 16 private <code>jose</code> tables are present: <code>case_register</code>, <code>case_access_grants</code>, <code>source_register</code>, <code>evidence_item_register</code>, <code>acquisition_preservation_log</code>, <code>analysis_register</code>, <code>finding_register</code>, <code>finding_evidence_links</code>, <code>review_records</code>, <code>closure_records</code>, <code>legal_hold_records</code>, <code>retention_rule_register</code>, <code>archive_transfer_register</code>, <code>audit_events</code>, <code>redaction_records</code>, and <code>audit_manifest_exports</code>. The eight required primary registers are therefore represented, with supporting control registers.

<b>Access boundary:</b> All 16 tables have RLS enabled and forced. There are no RLS policies and no schema/table grants to PUBLIC, anon, authenticated or service\_role. This is deliberately fail-closed. It also means the deployed application cannot yet read or write JOSE records. A narrow authenticated RPC/API layer and role tests must be completed before operational use.

<b>Audit and evidence integrity:</b> Register insert/update/delete operations are captured by database triggers in the JOSE audit ledger. Audit events and acquisition/preservation events have SHA-256 hash chaining. Audit event UPDATE, DELETE and TRUNCATE are rejected by triggers. Acquisition/preservation records reject UPDATE, DELETE and TRUNCATE. Controlled register tables have TRUNCATE guards. Legal-hold records reject deletion; hold-scope fields are protected by transition validation. These are database controls, not absolute immutability against a privileged database owner/superuser or infrastructure operator.

<b>Legal holds, redaction and retention:</b> Legal-hold placement requires role checks, separate placer/approver identities, and recorded authority references. The database blocks changes/deletes to supported held records. Redaction records link an unchanged source evidence master to a derivative and record authority, basis, method, review and derivative hash. Twelve retention categories are marked undetermined and destruction remains disabled; no automated disposal is configured.

<b>OBE transfer validation:</b> Archive transfers now check the canonical manifest hash and require recorded signer, independent signature verification, appointed JOSE sender, OBE custodian, OBE receipt and verification, manifest verification, and a separate passing retrieval test with matching expected/observed hashes and readable content. Signature verification still depends on evidence supplied by an authorised external verifier; the database does not itself implement a cryptographic signature-verification service.

<b>Synthetic tests:</b> Rollback-only tests passed for audit hash-chain predecessor linkage, audit hash self-verification, automatic audit capture, audit UPDATE/DELETE/TRUNCATE rejection, denial of legal-hold insertion when no required role appointments exist, manifest-hash mismatch rejection, and rejection of archive progression without complete signature/role prerequisites. All test data was rolled back; no synthetic case remains. A positive end-to-end case-to-OBE retrieval test has not been run because there are no active role assignments or runtime application API.

<b>Current identity and application state:</b> The inspected database has two user profiles (one active and one pending) and zero active role assignments. JOSE and OBE role definitions exist but no person has been appointed through the role-assignment table. The BOT PROGRAM repository currently documents task intake, not JOSE case APIs or OBE archive-ingestion. Its deployed Vercel production deployment is marked READY, but project metadata shows <code>live=false</code>; this does not establish the JOSE/OBE application workflow.

<b>Migrations:</b> <code>20261210181737_establish_jose_controlled_registers_and_append_only_ledger</code>; <code>20261210181954_add_jose_register_change_audit_capture</code>; <code>20261210182224_enforce_jose_legal_holds_and_register_truncate_controls</code>; <code>20261210182303_correct_jose_legal_hold_target_resolution</code>; <code>20261210182400_complete_jose_hold_redaction_archive_transfer_controls</code>; <code>20261210182425_correct_jose_audit_target_identifiers</code>; <code>20261210182511_harden_jose_legal_hold_authority_and_release</code>; <code>20261210182757_require_verified_roles_and_evidence_for_obe_archive_transfers</code>; <code>20261210182902_authorise_legal_holds_and_protect_external_audit_checkpoints</code>; <code>20261210183058_harden_jose_role_scope_and_hold_archive_validation</code>; <code>20261210183251_enforce_exact_jose_role_scope_matching</code>; and <code>20261210183443_make_jose_legal_hold_records_non_deletable</code>.

<b>Remaining release gates:</b> (1) competent authority records and verifies named JOSE/OBE/security/privacy appointments; (2) implement narrow authenticated API/RPC entry points with case-level authorisation and negative tests; (3) enable least-privilege client access only through approved paths; (4) provision and independently verify signed external audit manifests and backup/restore controls; (5) configure the OBE application custody workflow; (6) test a complete synthetic case through OBE retrieval with distinct appointed users; (7) obtain independent acceptance and institutional release approval. Until these pass, classify JOSE as <b>database foundation deployed — operational release blocked</b>, and OBE as <b>custody integration not yet deployed</b>.
