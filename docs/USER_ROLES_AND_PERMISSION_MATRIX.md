# BOT PROGRAM — User Roles and Permission Matrix

**Document ID:** BP-IAM-001  
**Version:** 0.1  
**Status:** Initial access-control design; role-holder appointments are not established by this document.

## 1. Governing model

Access is granted by both role and scope. A role assignment is either global (technical platform scope only) or scoped to one institutional entity. A user assigned to CODE 2 does not thereby gain access to CODE 4, JOSE, OBE or another code.

Technical platform administration is separate from institutional authority. A platform owner can operate the software infrastructure but cannot, by virtue of that role, approve a MATRIX 1 decision, adopt CODE 4 Version 1.2, certify OBE custody or make an independent code's reserved decisions.

All institutional authority roles require a documented appointment or authority reference. No real people are assigned by this initial matrix.

## 2. Role catalogue

| Role key | Scope | Purpose | Limits |
|---|---|---|---|
| platform_owner | Global technical | Project configuration, technical system administration, technical role administration | No institutional approval or code mandate powers |
| platform_admin | Global technical | Runtime, agent configuration, integration configuration | Cannot grant reserved institutional authority |
| security_admin | Global technical | Security review, audit access, technical role administration | Cannot alter code mandates or approve institutional decisions |
| matrix1_governance_authority | MATRIX 1 | Authorised governance, decision and delegated appointment workflows | Only where a documented MATRIX 1 authority exists |
| matrix1_governance_drafter | MATRIX 1 | Prepare governance drafts and maintain working records | Cannot approve or adopt |
| matrix1_governance_reviewer | MATRIX 1 | Review governance documents and decision packages | Cannot issue reserved final approval |
| jose_director | JOSE | Direct authorised JOSE investigation and assign operational JOSE roles | No authority over independent codes or OBE custody |
| jose_investigator | JOSE | Conduct approved investigations, source work and evidence records | No approval of own work or mandate changes |
| jose_reviewer | JOSE | Review evidence, claims and investigation outputs | Only within assigned JOSE scope |
| obe_custodian | OBE | Control document register, custody verification and OBE records operations | Does not own originating content or code approvals |
| obe_records_officer | OBE | Register and update document metadata and handovers | Cannot certify archive custody |
| entity_authority | One independent system/code/framework | Delegated authority for that originating entity, if supported by its governing instrument | No cross-entity powers |
| code_owner | One code/framework | Manage assigned code workspace and appoint operational users | Cannot appoint institutional approvers or change formal mandate |
| code_operator | One code/framework | Execute permitted work within the assigned entity | No approvals or cross-entity access |
| code_reviewer | One code/framework | Review evidence and outputs within assigned entity | No reserved constitutional/mandate authority |
| code_approver | One code/framework | Approve scoped code outputs only where the originating instrument grants that power | Not a general institutional approver |
| auditor_readonly | One entity or global by explicit appointment | Read permitted records and audit history | No writes or operational actions |

platform_owner, platform_admin and security_admin are global technical roles. Other roles are scoped to the relevant entity. A scoped role assignment does not imply access to all projects or information held by another entity.

## 3. Permission groups

- Registry: read catalogue, propose metadata/version changes, and approve a version only when the originating authority permits it.
- Projects/work: read, create, update, assign and manage work items within entity scope.
- Sources/evidence: discover, register, read, update and review sources/claims.
- Documents: register and update document metadata; verify custody only as OBE custodian.
- Approvals: request, read and decide only the approval type within the user's assigned authority.
- Referrals: initiate and decide explicit cross-system data-sharing requests.
- Agents/integrations: configure technical agent profiles and integration references; credentials themselves remain in managed secrets.
- Identity: read role catalogue and assign/revoke roles only through scope- and authority-aware controls.
- Audit: append operational events and read audit records within permitted scope.

## 4. Reserved decisions

The following are never inferred from platform ownership or general administrative access:
- MATRIX 1 constitutional adoption/amendment and institutional mandate decisions.
- Appointment to reserved MATRIX 1, JOSE or OBE authorities.
- Independent-code adoption, mandate change, termination/reactivation or reserved approval.
- CODE 4 methodology adoption.
- Final OBE custody acceptance.
- Formal release of outputs where the originating system requires approval.

Such actions require a human approver with an evidenced appointment, an approval record, and a non-self-approval check.

## 5. Default-deny and separation controls

1. No user-role assignment is seeded during this migration.
2. No authenticated user receives a default administrator role.
3. Role assignments require a non-empty authority reference.
4. A user cannot assign a role to themselves through the application.
5. Sensitive authority roles require an authority-scoped assigner.
6. Cross-system access is denied unless an explicit referral is recorded and approved.
7. CODE 3 remains read-only historical; no active agent route.
8. CODE 4 remains independent of MATRIX 1; any exchange requires explicit permission and provenance.
9. Framework A/B/C namespaces are separate from numbered codes and from one another.
10. Service-role credentials remain server-side; never expose them in a browser.

## 6. Initial role-holder state

All role-holder assignments are **unassigned / pending appointment evidence**. No individual has been assigned by this document. The first technical platform owner must be linked to a verified Supabase Auth user ID through a privileged bootstrap procedure. Institutional authority roles must be assigned separately from documented appointments; software ownership is not enough.

## 7. Review and acceptance

Before production, validate this matrix against JOSE and OBE founding constitutions, MATRIX 1 governance instruments, and each independent system's charter/approval records. Test role grants, revocations, entity-scope denial, cross-system denial, non-self-approval and audit recording.
