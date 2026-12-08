# BOT PROGRAM — User Roles and Permission Matrix

**Document ID:** BP-IAM-001 | **Version:** 0.1 | **Status:** Design baseline; no role-holder appointments established.

## Governing model
Access is role- and scope-based. A CODE 2 assignment does not grant access to CODE 4, JOSE, OBE or another code. Global technical roles do not confer institutional authority. Platform ownership cannot approve MATRIX 1 decisions, adopt CODE 4 V1.2, certify OBE custody or change an independent code's mandate. Institutional authority roles require documented appointment evidence. No individual is assigned here.

## Role catalogue
| Role | Scope | Responsibility | Limit |
|---|---|---|---|
| platform_owner | Global technical | Infrastructure and technical administration | No institutional approval authority |
| platform_admin | Global technical | Runtime, agent and integration configuration | Cannot grant reserved authority |
| security_admin | Global technical | Security and technical audit | Cannot alter mandates |
| matrix1_governance_authority | MATRIX 1 | Approved governance decisions and delegated appointments | Requires documented authority |
| matrix1_governance_drafter | MATRIX 1 | Draft governance documents | Cannot approve/adopt |
| matrix1_governance_reviewer | MATRIX 1 | Review decision packages | Cannot issue reserved final approval |
| jose_director | JOSE | Direct authorised JOSE operations | No independent-code or OBE custody authority |
| jose_investigator | JOSE | Approved investigations and evidence | No self-approval or mandate changes |
| jose_reviewer | JOSE | Review JOSE evidence and outputs | JOSE scope only |
| obe_custodian | OBE | Document custody verification and records control | Does not approve originating code content |
| obe_records_officer | OBE | Register metadata and handovers | Cannot certify custody |
| entity_authority | One entity | Authority delegated by originating instrument | No cross-entity powers |
| code_owner | One code/framework | Manage workspace and operational assignments | Cannot appoint institutional approvers |
| code_operator | One code/framework | Execute permitted tasks | No approval or cross-entity access |
| code_reviewer | One code/framework | Review within entity scope | No reserved authority |
| code_approver | One code/framework | Approve outputs where charter permits | Not a general institutional approver |
| auditor_readonly | Explicitly appointed scope | Read permitted records/audit history | No writes |

## Reserved decisions
Constitutional adoption/amendment, mandate changes, reserved appointments, termination/reactivation, CODE 4 V1.2 adoption, final OBE custody acceptance and formal release decisions remain with properly authorised human authorities.

## Default-deny controls
1. No user-role assignment seeded; no default admin on signup.
2. Every role assignment requires an authority reference.
3. Self-assignment is not an application capability.
4. Sensitive authority assignments require an authority-scoped grantor.
5. Independent-system exchange requires an explicit approved referral.
6. CODE 3 remains historical/read-only; no active agent.
7. CODE 4 is independent of MATRIX 1.
8. Framework A/B/C remain distinct namespaces.
9. Service-role credentials remain server-side.

## Current role-holder state
All roles remain unassigned pending authentication and appointment evidence. Platform ownership and institutional authority are assigned separately.
