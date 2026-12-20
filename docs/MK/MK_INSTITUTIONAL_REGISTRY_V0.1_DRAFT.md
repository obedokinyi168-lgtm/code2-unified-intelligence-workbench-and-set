# MK Institutional Registry — Master Institutional Record Set

**Registry ID:** MK-IR-001  
**Version:** 0.1  
**Status:** DRAFT — working registry for formal review  
**Prepared:** 21 December 2026  
**Parent authority:** MK Constitution V1.0 (MK-CONST-001), ratified 12 December 2026  
**Current directory source:** MK Master Governance and Integration Register V1.5  
**Related inventory record:** MK-ST1-INV-001, Stage 1 Institutional Inventory Reconciliation V1.0  
**Repository:** `docs/MK/MK_INSTITUTIONAL_REGISTRY_V0.1_DRAFT.md`

## 1. Purpose

This registry provides a controlled, evidence-linked record of MK's institutional identity and its constituent institutional systems. It establishes one consistent record format for institutional identity, constitutional and governance authority, mandate, ownership or competent authority, system relationships, version lineage, evidence completeness, implementation and operational status.

The registry is designed to support the MK Institutional Directory, which will be prepared as a separate presentation and navigation view after the registry's structure and records have been reviewed.

## 2. Authority, precedence and limitations

1. MK Constitution V1.0 is the supreme governing instrument.
2. MK Master Governance and Integration Register V1.5 remains the latest controlled directory located in the repository and is the current directory source for this draft.
3. MK decision MK-ONB-RS-001 admits the REFERENCING SYSTEM as MK-C10. Its admission is recorded in Register V1.5.
4. MK-ST1-INV-001 records the first-pass inventory reconciliation and identifies unresolved evidence and legacy-mapping actions.
5. This draft does not replace or amend any ratified instrument, decision, constituent constitution, charter, mandate or originating repository record.
6. A registry entry records identity and evidence; it does not create an institution, approve a mandate, appoint an office-holder, transfer ownership, grant data access, delegate authority or certify operational readiness.

**Registry control rule:** Where this draft conflicts with a ratified source instrument or an approved decision, the source instrument or decision prevails. Record the discrepancy and refer it for controlled resolution; do not silently rewrite the source.

## 3. Scope and institutional classification

### 3.1 In-scope records

This first registry release covers:
- MK as the parent governing institution;
- the ten constituent systems currently recorded in MK Master Governance and Integration Register V1.5;
- their institutional relationships to MK, without merging their identities or mandates.

### 3.2 Out-of-scope records

The following are not counted as additional MK constituents in this register:
- external universities, colleges, libraries, research centres, government agencies, non-governmental organizations and other partner institutions; these require a separate external-institution register and must not be counted as MK constituent systems;
- software platforms, applications, repositories, databases and infrastructure projects, which belong in technical asset or platform registers;
- specialist functions inside a constituent system, unless a competent MK decision separately admits them as constituents;
- former names, historical codes, draft frameworks and terminated systems, which belong in the historical crosswalk and archival record.

### 3.3 Institutional classes

| Class | Meaning |
|---|---|
| Parent governing institution | MK, exercising constitutional authority over the MK institutional architecture. |
| Constituent research system | An institutionally distinct research, knowledge, methodology or specialist system admitted under MK. |
| Specialist function | A function within a constituent system; it is not a separate constituent unless separately approved. |
| Technical platform / project | Software or infrastructure supporting work; it does not itself create institutional authority. |
| Historical / retired record | A former identity, code or system whose historic status must be preserved and not silently reactivated. |
| External institution | An organization outside MK's constituent structure, recorded separately for research, reference or partnership purposes. |

## 4. Registry identity and record model

### 4.1 Registry keys

The registry uses the existing identifiers recorded in the controlled inventory:
- **MK-ORG-000** — proposed administrative key for the parent MK institutional record. This key is a registry reference only; it does not replace MK-CONST-001 or create a new legal identity.
- **MK-C01 to MK-C10** — constituent identifiers already used in MK Stage 1 and Register V1.5.
- Historical identifiers remain crosswalk attributes. They are not reassigned as current constituent IDs.

### 4.2 Required fields for every institutional record

| Field | Required content |
|---|---|
| Registry key | Unique stable registry reference. |
| Canonical name | Exact current institutional name; do not infer or abbreviate it. |
| Entity class | Parent institution, constituent system, specialist function, platform, historical or external institution. |
| Identity status | Verified, provisional, disputed or historical/retired. |
| Governance status | Ratified, formally admitted/onboarded, approved in principle, draft or not evidenced. |
| Mandate | Concise scope statement linked to the originating mandate instrument. |
| Competent authority / owner | Named authority or office only where supported by authenticated evidence; otherwise mark not evidenced. |
| MK relationship | Parent authority, constituent under MK, independent specialist function, external institution or historical record. |
| Source instruments | Exact constitution, charter, mandate, decisions, ratification and amendment references. |
| Version baseline | Exact current version and effective date, or not verified. |
| Divisions / internal structure | Exact approved structure and supporting evidence, or pending verification. |
| Implementation status | Not started, in progress, evidenced or not verified. |
| Operational status | Not assessed, not accepted, tested pending acceptance, operationally accepted, suspended or terminated. |
| Repository and custody | Originating repository, controlled record location and accountable records custodian, if evidenced. |
| Access / exchange boundary | Explicit permission references; absence of an entry means no access is implied. |
| Evidence quality | Evidence references, date checked, integrity details and outstanding discrepancies. |
| Review history | Change record, reviewer, decision reference and date. |

### 4.3 Separate status dimensions

Institutional identity, governance approval, implementation and operational acceptance are separate dimensions. A ratified constitution does not establish offices or prove working software. A repository record or database row does not prove institutional authority. An AMBER evidence status means evidence is incomplete in the reviewed record set; it is not proof that a system does not exist or is failing.

## 5. Initial institutional register

The entries below are transcribed and reconciled from MK Master Governance and Integration Register V1.5, MK-ST1-INV-001 and the recorded onboarding decision. They are a first-pass registry baseline, not a certification of every institution's completeness.

| Registry key | Canonical institution | Class | MK relationship | Governance / identity evidence | Implementation and operational evidence |
|---|---|---|---|---|---|
| MK-ORG-000 | **MK — Master Knowledge and Universal Research Model** | Parent governing institution | Supreme MK governing authority | MK Constitution V1.0 ratified 12 Dec 2026; central governance structure ratified. | Constitutional authority is evidenced. Establishment of offices, staffing, operational registers, technical workflows and operational readiness require separate evidence; not certified by this registry. |
| MK-C01 | **MATRIX 1 — Business, Economics, Finance and Digital Economy Research System** | Constituent research system | Under MK; former CODE 6 | Current identity is recorded in Register V1.5. The primary mandate, exact approved charter and historical lineage require source recovery. | AMBER. First-pass audit MK-ST4-M1-AUD-001 identifies primary mandate, charter, divisions, version lineage, appointments, registers, procedures, implementation and independent verification gaps. |
| MK-C02 | **MATRIX 2 — Content Research, Development and Knowledge Production System** | Constituent research system | Under MK | Identity recorded in Register V1.5. User-directed V2 implementation is referenced; primary V2 instrument and approval evidence require verification. | AMBER. Verify delivered V2 artifacts, division structure, registers, workflow tests and operational evidence. |
| MK-C03 | **MATRIX 3 — Geographical Research System** | Constituent research system | Under MK; former CODE 8 | Identity recorded in Register V1.5. A 20-division structure is recorded as approved in principle; formal constitutional ratification and current primary instruments require verification. | AMBER. Divisions, specialist procedures, geographical registers, archive and implementation evidence require verification. |
| MK-C04 | **MATRIX 4 — Research Operations Framework** | Constituent research system | Under MK; former CODE 7 | Identity recorded in Register V1.5. Prior establishment/mobilisation records are referenced; current charter, lineage and approval evidence require reconciliation. | AMBER. Current implementation, registers, operating procedures and test evidence are not yet established by the reviewed records. |
| MK-C05 | **MATRIX 5 — Technical Research System** | Constituent research system | Under MK; former CODE 002 | Identity recorded in Register V1.5. Current master instrument, approved version and lineage require verification. | AMBER. Technical research mandate, divisions, source registers, security, deployment and system-specific tests require evidence. |
| MK-C06 | **MATRIX 6 — Academic Research System** | Constituent research system | Under MK; former CODE 001 | Identity recorded in Register V1.5. Current charter, authoritative version and lineage require verification; legacy CODE 001 records must remain historical evidence until reconciled. | AMBER. Academic procedures, divisions, curriculum and scholarly-source registers, archive, implementation and tests require evidence. |
| MK-C07 | **MATRIX 7 — Theory Development, Knowledge Innovation and Discipline Formation System** | Constituent research system | Under MK; former CODE 5 | Identity recorded in Register V1.5; approval context is noted. The originating approval, current charter and 15-division structure require source verification. | AMBER. Theory/concept registers, review criteria, archival evidence and implementation status require verification. |
| MK-C08 | **MATRIX 8 — Universal Knowledge System** | Constituent research system | Under MK | Register V1.5 records Constitution V1.0 ratification on 12 Dec 2026. Exact primary source pack and ratification evidence must remain preserved and retrievable. | AMBER. Ratification is not operational establishment. Verify the primary constitution, schedules, divisions, governance offices, proposed registers, appointments, implementation and tests. |
| MK-C09 | **OBEJOSEMATRIX — Independent Research Investigation, Intelligence and Archival System** | Constituent specialist research system | Under MK; internal specialist functions remain distinct | Identity recorded in Register V1.5. JOSE and OBE are specialist functions within this constituent, not additional peer constituents in the current directory. | AMBER. Verify the current integrated mandate, source lineage, JOSE investigation workflows, OBE document custody, archive controls, exchange permissions and test evidence. |
| MK-C10 | **REFERENCING SYSTEM — Independent Reference Discovery, Authentication, Verification and Reference Intelligence System** | Constituent specialist research system | Under MK; independent institutional identity and governance retained | Constitution V1.0 and Division 02 Charter V1.0 ratifications are recorded under RS-RAT-001 / RS-DIV-02-001. Onboarding to MK as MK-C10 is approved under MK-ONB-RS-001 dated 13 Dec 2026. | AMBER — onboarding authorised; primary-source preservation, owner/authority and division verification, controlled registers, archive, implementation and operational acceptance remain open. |

## 6. Historical identities and classification safeguards

The following classifications must be applied consistently when creating, updating or reviewing registry entries:

| Historical or related item | Current registry treatment |
|---|---|
| CODE 6 | Former identifier mapped to MATRIX 1; preserve historical source records. |
| CODE 8 | Former identifier mapped to MATRIX 3; preserve historical source records. |
| CODE 7 | Former identifier mapped to MATRIX 4; preserve historical source records. |
| CODE 002 | Former identifier mapped to MATRIX 5; preserve historical source records. |
| CODE 001 | Former identifier mapped to MATRIX 6; preserve historical source records and do not assume legacy version records are current. |
| CODE 5 | Former identifier mapped to MATRIX 7; preserve historical source records. |
| CODE 4 — Global University Academic Investigation Program | Unresolved historical identity and status. Do not assign it to a current MATRIX system until its originating instrument and competent decision are recovered. |
| CODE 3 | Historical termination is recorded as 8 Dec 2026. Retain as terminated; do not reactivate without a new competent decision. |
| JOSE | Investigation, source verification, evidence assessment, analysis and research intelligence function within OBEJOSEMATRIX. |
| OBE | Document registration, classification, preservation, version control, retrieval and archival audit function within OBEJOSEMATRIX. |
| Frameworks A, B and C | Separate framework namespaces unless an approved decision changes their classification; do not count as numbered MATRIX constituents by inference. |
| BOT PROGRAM | Software/platform project. It may support institutional workflows but is not itself an MK constituent or source of constitutional authority. |
| MATRIX 9 | Referenced in the authorised MK-CIRP audit universe, but its institutional identity and originating instrument are not established in the reviewed Constitution / Register V1.5 directory. Do not create a constituent record or infer a mandate until competent evidence is found. |

## 7. Relationships, authority and information exchange

1. MK retains the supreme constitutional authority specified in MK Constitution V1.0.
2. Each constituent retains its distinct identity, originating instruments, mandate, internal governance, records, version history and approved delegated operational autonomy.
3. Registry inclusion does not merge, absorb, rename or transfer ownership of a constituent system.
4. A system may act for another system only where a written, purpose-limited delegation or exchange approval exists.
5. No automatic data access, repository access, records custody, API connection or permission to use another system's outputs is created by registry inclusion.
6. The registry must record the source owner, receiving institution, purpose, data or records scope, approval authority, access method, retention, review date and revocation route for every approved exchange.
7. An institution's external legal, regulatory, university, professional and ethics obligations remain in force.

## 8. Registration and change-control procedure

A new institutional record or material amendment must follow this sequence:

1. **Intake:** record the proposed name, purpose, entity class, requester and originating source.
2. **Classification:** determine whether the record is a parent institution, MK constituent, specialist function, platform, historical item or external institution.
3. **Identity verification:** inspect the originating constitution, charter, mandate, official decision and version history.
4. **Authority check:** identify the competent approving authority and verify the approval evidence. A user instruction to prepare a record is not automatically a formal constitutional decision.
5. **Overlap and relationship review:** check for duplicate identities, former codes, conflicting names, mandate overlap, dependency and ownership boundaries.
6. **Evidence assessment:** record what is verified, what is reported, what is missing and what remains disputed.
7. **Decision:** admit, amend, defer, reject, suspend or retire only through the competent authority and the required instrument.
8. **Register update:** issue a new version, preserve the previous version, record the change and link the decision and source evidence.
9. **Directory synchronisation:** update the separate MK Institutional Directory only after the registry change is approved and recorded.
10. **Periodic review:** recheck identity, authority, mandate, version, custodian, exchange permissions and status at a defined review interval.

No record may be upgraded to **OPERATIONALLY ACCEPTED** without defined tests, evidence, accountable acceptance and independent assurance where required.

## 9. Controlled status vocabulary

Use separate fields rather than one ambiguous overall status.

### 9.1 Identity status
- **VERIFIED:** canonical identity is supported by an originating instrument or competent decision.
- **PROVISIONAL:** identity appears in an approved project directory but source verification is incomplete.
- **DISPUTED:** conflicting identity or lineage evidence remains unresolved.
- **HISTORICAL / RETIRED:** no longer current; kept for historical integrity.

### 9.2 Governance status
- **RATIFIED:** a constitution or governing instrument is formally ratified with evidence.
- **ONBOARDED:** formally admitted to MK by an approved onboarding decision.
- **APPROVED IN PRINCIPLE:** an arrangement is approved in principle; formal adoption or implementation remains pending.
- **DRAFT:** proposed but not formally adopted.
- **NOT EVIDENCED:** the reviewed record set does not establish the governance status.

### 9.3 Implementation status
- **NOT STARTED**
- **IN PROGRESS**
- **IMPLEMENTATION EVIDENCED**
- **NOT VERIFIED**

### 9.4 Operational status
- **NOT ASSESSED**
- **NOT ACCEPTED**
- **TESTED — ACCEPTANCE PENDING**
- **OPERATIONALLY ACCEPTED**
- **SUSPENDED**
- **TERMINATED**

AMBER is an evidence-completeness indicator and must not be used as a substitute for these status dimensions.

## 10. Registry governance and custody

Before the registry is declared formally controlled and operational, the competent MK authority must approve:
- the registry owner and accountable custodian;
- the authority allowed to create or approve registry entries;
- the review and appeal route for disputed entries;
- access classifications and read/write permissions;
- document retention, backups, recovery and integrity checks;
- the authoritative repository and any technical database mirror;
- versioning, audit-log and change-notification procedures;
- the relationship between this registry, the Master Governance and Integration Register, constituent registers and the future Institutional Directory.

An electronic database or user interface may mirror the approved registry, but a technical record must not override the approved documentary source or create institutional authority.

## 11. Initial evidence and reconciliation actions

| Action ID | Required action | Priority | Closure evidence |
|---|---|---|---|
| MK-IR-01 | Review and approve the institutional record schema and status vocabulary | High | Competent review and recorded adoption decision |
| MK-IR-02 | Reconcile all ten constituent records against each originating constitution, charter, mandate and decision | High | Ten verified constituent evidence packs and source links |
| MK-IR-03 | Verify named owners / competent authorities and accountable records custodians | High | Authenticated authority and custody records; unknowns explicitly retained |
| MK-IR-04 | Recover exact primary source packs for MATRIX 1–8 and OBEJOSEMATRIX | High | Source files, version references and integrity evidence |
| MK-IR-05 | Complete REFERENCING SYSTEM primary-source preservation and internal register verification | High | Ratified source pack, register inventory, owner confirmation and evidence links |
| MK-IR-06 | Resolve CODE 4 identity and complete the legacy crosswalk | High | Originating instrument and competent status decision |
| MK-IR-07 | Reconcile JOSE / OBE function boundaries and OBE archival custody | High | Approved boundary crosswalk and custody test evidence |
| MK-IR-08 | Decide how external institutions will be registered without confusing them with MK constituents | Moderate | Approved external-institution record schema and namespace |
| MK-IR-09 | Establish registry custody, access controls, backup, recovery and audit log | High | Configuration record and successful control tests |
| MK-IR-10 | Build the separate Institutional Directory from approved registry records | Moderate | Directory generated from controlled registry version; no independent or conflicting identity data |

## 12. Initial disposition

**Registry schema:** Prepared as Draft V0.1.  
**Initial institutional scope:** MK plus ten current constituent systems listed in Register V1.5.  
**Directory source:** Register V1.5 remains the current controlled directory source.  
**External institutions:** Excluded from this internal registry release; separate register to be designed.  
**Historical crosswalk:** Known mapping and unresolved identities recorded; full formal closure remains open.  
**Primary evidence completeness:** Incomplete.  
**Registry approval:** Not yet recorded.  
**Registry technical implementation:** Not assessed or claimed.  
**Institutional Directory build:** Deferred until registry review and approval.  
**Operational acceptance:** Not claimed.

## 13. Approval and change record

**Competent approving authority:** [TO BE IDENTIFIED / VERIFIED]  
**Authorized approver:** [TO BE COMPLETED]  
**Decision reference:** [TO BE COMPLETED]  
**Approval date:** [TO BE COMPLETED]  
**Registry custodian:** [TO BE APPOINTED / VERIFIED]  
**Effective version:** [PENDING FORMAL APPROVAL]

### Change history

| Version | Date | Change | Status |
|---|---|---|---|
| 0.1 | 21 Dec 2026 | Initial schema and first-pass records prepared from MK Register V1.5, Stage 1 inventory reconciliation and MK-ONB-RS-001. Outstanding evidence and authority gaps explicitly retained. | Draft — formal review pending |

**Control statement:** This document is a working institutional registry draft. It does not amend MK Constitution V1.0, Register V1.5, MK-ONB-RS-001 or any constituent instrument. It does not establish or activate any office, institution, delegation, data-sharing permission or operational capability.
