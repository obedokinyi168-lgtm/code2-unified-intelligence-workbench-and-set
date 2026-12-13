# MK-UGF-001 — Universal Research Findings and GitHub Preservation Framework

**Instrument ID:** MK-UGF-001  
**Version:** 1.0  
**Issuing authority:** Master Knowledge and Universal Research Model (MK)  
**Status:** Approved for implementation by explicit user authorization, 14 December 2026  
**Scope:** Every project for which MK is the primary research commander  
**Repository:** `obedokinyi168-lgtm/code2-unified-intelligence-workbench-and-set`

## 1. Purpose
This framework establishes a mandatory, traceable process for registering, documenting, quality-checking and preserving research findings generated under MK's primary research command. GitHub is the designated central digital record and version-control location for project research outputs, subject to access, privacy, security, legal and ethical restrictions.

## 2. Governing rule
All research findings produced, commissioned, coordinated, reviewed or adopted in an MK-commanded project must be submitted to the designated GitHub repository. This requirement applies to preliminary, interim, negative, disputed, corrected and final findings. A finding must not be omitted merely because it is inconclusive or does not support an expected conclusion.

A conversation response or an uncommitted draft is not, by itself, evidence of repository preservation. A submission is recorded as preserved only after the relevant file or change is successfully committed and its repository path and commit identifier are recorded.

## 3. Scope and applicability
This framework applies to:
- All existing and future projects in which MK is the primary research commander.
- Projects executed by MATRIX 1–8, OBEJOSEMATRIX, the Referencing System and any other constituent or delegated specialist system, when operating under MK project command.
- Academic, scientific, technical, geographical, educational, business, economic, historical, social-scientific, interdisciplinary and other legitimate research.
- Research plans, source registers, evidence, datasets where safe and lawful, analyses, findings, reports, course and curriculum research, reviews, recommendations, corrections and final outputs.

A project not commanded by MK is outside the mandatory scope unless it is formally brought under MK command or an authorized agreement requires preservation.

## 4. Responsibilities
**MK (primary research commander):** assigns or confirms project identity, scope, responsible systems, repository destination and approval gates; ensures the preservation requirement is applied.

**Responsible MATRIX / specialist system:** creates and validates discipline-specific research records, documents methods and limitations, and submits its findings and supporting evidence.

**MATRIX 4 (research operations and quality assurance):** coordinates workflow compliance, completeness checks, review status, corrective actions and submission tracking. It does not replace disciplinary validation.

**Referencing System:** verifies bibliographic identity, source authenticity and citation metadata within its authorized mandate.

**JOSE functions within OBEJOSEMATRIX:** conduct investigation, source and evidence assessment, provenance checks and discrepancy analysis as delegated.

**OBE functions within OBEJOSEMATRIX:** register, classify, preserve, index and verify retrieval of controlled records, retaining provenance and version lineage.

**Repository custodian / authorized contributor:** commits approved files using authorized access, protects credentials and records commit evidence. No appointment or access grant is implied by this policy.

## 5. Minimum project record
Each MK-commanded project must maintain, proportionate to its size and risk:
1. Project registration: project ID, title, date opened, MK command status, responsible MATRIX, lead and repository path.
2. Research brief: problem, rationale, objectives, questions, scope and exclusions.
3. Method record: design, methods, instruments, sampling or selection logic, analysis procedures and limitations.
4. Source and reference register: source identity, author or issuing body, title, date, publisher or institution, stable URL/identifier, access date where relevant, and verification status.
5. Evidence register: evidence ID, description, provenance, collection date, custodian, permitted access and relation to claims.
6. Findings register: finding ID, statement, supporting evidence, method, confidence or verification status, limitations, reviewer and date.
7. Analysis and outputs: working analyses, reports, learning materials, datasets or code where appropriate and safe.
8. Quality and review record: checks performed, reviewer, issues, decisions and corrective actions.
9. Decision and change log: approvals, amendments, corrections, dissenting views and version history.
10. Preservation record: repository path, commit identifier, commit date, access classification and retrieval-check status.

Small projects may combine registers in one clearly structured document, but must not omit material provenance, findings, limitations or preservation information.

## 6. Research lifecycle and submission gates
**Gate 1 — Register:** create the project record and assign a unique project identifier and repository location.

**Gate 2 — Capture:** record sources, evidence, methods and working material as research proceeds. Preserve source provenance and distinguish primary evidence from interpretation.

**Gate 3 — Document findings:** register preliminary and interim findings promptly; label them clearly as provisional, disputed, unverified or negative where appropriate.

**Gate 4 — Validate:** conduct disciplinary review and proportionate source, methodological, ethical and quality checks. Record unresolved issues rather than presenting them as settled.

**Gate 5 — Commit:** submit the record to GitHub using a descriptive path, meaningful commit message and version history. Do not overwrite history or silently replace a prior finding.

**Gate 6 — Verify preservation:** confirm the committed file can be retrieved; record its path, commit identifier and review status in the project preservation log.

**Gate 7 — Maintain:** update records when new evidence, corrections, reviews or decisions arise. Preserve prior versions and explain material changes.

## 7. Findings integrity and status labels
Every material finding must be assigned a clear status, such as:
- **Preliminary:** early interpretation; not yet adequately reviewed.
- **Under verification:** evidence or source authentication remains in progress.
- **Verified within stated scope:** supporting evidence and method have been checked to the documented standard.
- **Contested:** credible disagreement or conflicting evidence remains.
- **Inconclusive:** available evidence does not support a determinate conclusion.
- **Superseded / corrected:** retained for audit, with a link to the later record and explanation.
- **Final project finding:** accepted for the stated project output after required review.

Do not describe a finding as verified, peer-reviewed, independently audited, approved or final unless the relevant process occurred and evidence is recorded. Distinguish observed facts, source claims, interpretation, inference and recommendation.

## 8. Repository organization
Use the existing MK repository and a consistent project-centred structure. A recommended pattern is:

```text
docs/
  projects/
    <PROJECT_ID>_<SHORT_NAME>/
      README.md
      01_project_registration.md
      02_research_brief.md
      03_methodology.md
      04_source_and_reference_register.md
      05_evidence_register.md
      06_findings_register.md
      07_analysis_and_reports/
      08_quality_assurance_and_review.md
      09_decisions_and_change_log.md
      10_preservation_log.md
```

Adapt the structure to existing repository conventions rather than creating duplicate project roots. Use stable project IDs and descriptive filenames. Keep a project index linking to all active and completed MK-commanded projects.

## 9. Security, privacy and responsible preservation
GitHub preservation does not authorize public disclosure. Before committing, classify material and assess privacy, consent, confidentiality, intellectual property, copyright, research ethics, contractual obligations and applicable law. Do not commit passwords, API keys, access tokens, private keys, security answers or other secrets. Do not place identifiable personal data, confidential records or restricted datasets in a public repository. Use an appropriately restricted repository or approved secure storage for sensitive material, and commit a non-sensitive metadata record or pointer where appropriate. Apply data minimization, access controls, retention limits and backup requirements.

## 10. Quality assurance and audit
MATRIX 4 coordinates checks that:
- The project is registered and linked to MK command.
- Findings are traceable to evidence and sources.
- Methods, assumptions, limitations and uncertainty are documented.
- References are sufficiently identified and verified for the claim.
- Preliminary and final conclusions are distinguished.
- Corrections and dissenting evidence are retained.
- The committed files are retrievable and version history is intact.
- Sensitive information and credentials are not improperly exposed.

Audit reports must distinguish missing repository evidence from proof that work did not occur. No system is certified operational merely because this policy has been approved.

## 11. Exceptions and non-compliance
If immediate commitment is impossible, the responsible lead must record the reason, custodian, secure interim location, risk and target submission date in the project log. The exception must be resolved as soon as practicable. Security, ethics or legal restrictions require safe alternative preservation, not unsafe publication. Material omissions, failed commits, inaccessible records and unresolved exceptions must be reported to MK and tracked to closure.

## 12. Implementation and review
Implementation is effective upon approval of this instrument. Each active MK-commanded project must be inventoried and assigned a repository path. New projects must apply the framework at registration. Existing project records should be migrated or indexed in a controlled sequence, preserving source files and historical versions. The framework should be reviewed periodically and whenever MK governance, repository architecture, security requirements or applicable law materially changes.

## 13. Approval and control
**Approval:** Explicit user authorization in the MK project conversation, 14 December 2026.  
**Instrument:** MK-UGF-001, Version 1.0.  
**Repository record:** This file.  
**Implementation state:** Approved; project-by-project rollout and compliance verification remain to be completed.  
**Amendments:** Controlled versioned updates only; retain prior versions and commit history.
