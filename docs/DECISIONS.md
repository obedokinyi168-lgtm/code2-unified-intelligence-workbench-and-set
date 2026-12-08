# BOT PROGRAM — Decision Register

This register separates confirmed project facts, requirements adopted for the software design baseline, proposals, and decisions still open. It does not replace MATRIX 1's institutional registers or approval instruments.

## Confirmed infrastructure facts

| ID | Fact | Status |
|---|---|---|
| FACT-001 | Project name is BOT PROGRAM | Confirmed |
| FACT-002 | Supabase project BOT-PROGRAM exists; ref `dmqncdikbafplzihvmiq` | Provisioned and healthy |
| FACT-003 | Supabase region is Mumbai (`ap-south-1`); PostgreSQL 17 | Confirmed |
| FACT-004 | GitHub repository is `obedokinyi168-lgtm/code2-unified-intelligence-workbench-and-set` | Confirmed |
| FACT-005 | GitHub default branch is `main` | Confirmed |
| FACT-006 | Repository baseline documentation and initial core code are committed | Confirmed |
| FACT-007 | Existing database migrations are `initial_governance_and_rbac` and `audit_access_and_immutability` | Confirmed |
| FACT-008 | Public schema contains 19 application tables; RLS is enabled on all 19 | Inspected; policy semantics still require testing |
| FACT-009 | Next.js App Router, React and TypeScript selected for the first web client | Implemented as initial scaffold |
| FACT-010 | Responsive dashboard, agent catalogue and preview-only task console committed | Implemented; not production tested |
| FACT-011 | GitHub Actions type-check/build workflow committed | Awaiting verified run result |

## Requirements established by user direction

| ID | Requirement | Status |
|---|---|---|
| REQ-001 | BOT PROGRAM must support the work of MATRIX 1 and all codes | User-directed |
| REQ-002 | Preserve MATRIX 1 as one institution with JOSE and OBE divisions | Established institutional baseline |
| REQ-003 | JOSE supports investigation and evidence intelligence | Established institutional baseline |
| REQ-004 | OBE supports information and knowledge management and central document custody | Established institutional baseline |
| REQ-005 | Every code retains its mandate, ownership, version lineage, and approval authority | Mandatory boundary |
| REQ-006 | BOT PROGRAM must not invent code identities or mandates or silently change code status | Mandatory control |
| REQ-007 | Framework A/B/C namespaces remain separate from numbered codes and from one another | Mandatory boundary |
| REQ-008 | CODE 4 V1.2 remains draft pending formal adoption | Confirmed status to preserve |
| REQ-009 | CODE 3 remains terminated unless changed by a new authorised decision | Confirmed status to preserve |

## Recorded institutional status baseline

| System | Recorded position |
|---|---|
| MATRIX 1 | Integrated institution; JOSE and OBE constitutions V1.0 retained; Joint Constitution pending |
| CODE 001 | Version 6 / Release 0.5 recorded; Release 0.5 remains M1, not final |
| CODE 2 | Latest recovered numbered framework V8.0, Sections 79–118; approval, architecture recovery and deployment open |
| CODE 3 | Terminated 8 December 2026; historical records preserved; no functions transferred |
| CODE 4 | Version 1.2 draft; operational control centre and pilot records exist; formal adoption remains open |
| CODE 5 | Recorded as an approved proposed independent system; primary charter and implementation evidence need revalidation |
| CODE 6 | Recorded as an approved proposed independent system; primary charter and implementation evidence need revalidation |
| CODE 7 | Establishment and mobilisation underway; constitution and operating framework approval/implementation gates open |
| Frameworks A/B/C | Separate framework namespaces, not numbered codes or organisational divisions |

## Open technical decisions

| ID | Decision required | Status |
|---|---|---|
| OPEN-001 | Define application user groups, roles, and approval boundaries | Open |
| OPEN-002 | Complete authoritative Notion source inventory and reconcile code register records | Open |
| OPEN-003 | Define data classification, privacy, retention, and deletion rules | Open |
| OPEN-004 | Review exact Supabase policies/grants and approve the application access model | Open |
| OPEN-005 | Select application framework and runtime | Resolved: Next.js App Router, React and TypeScript for first web client |
| OPEN-006 | Select hosting and deployment topology | Open; Vercel not linked or deployed |
| OPEN-007 | Define approved external providers and integration scopes | Open |
| OPEN-008 | Define backup, recovery, monitoring, and availability objectives | Open |
| OPEN-009 | Define independent testing and acceptance authority | Open |
| OPEN-010 | Connect Supabase Auth and implement secure application sessions | Open |
| OPEN-011 | Select approved AI model/provider and configure server-side credentials | Open |
| OPEN-012 | Implement Notion synchronisation and permission-aware retrieval | Open |

## Change record

### 2026-12-08 — Initial Core Application scaffold
- Added a responsive Next.js App Router dashboard and mobile-friendly navigation under `bot-starter/`.
- Added a catalogue of JOSE, OBE, CODE 001, CODE 2, CODE 4, CODE 5, CODE 6, CODE 7 and Framework A/B/C. The catalogue is informational and does not enable agent execution.
- Added a task-console preview and a fail-closed API route returning HTTP 501 until authentication, mandate validation, permissions and an approved AI provider are connected.
- Added a GitHub Actions workflow for type checking and production build. A successful workflow run has not yet been verified.
- Inspected the existing Supabase project, migration history, public schema and RLS enablement. No database schema was changed during this step.
- Updated architecture and status documentation. No institutional constitution, code mandate, or approval status was changed.

## Authentication milestone — 2026-12-08

- Added Supabase SSR 0.12.7 and cookie-based browser/server clients to the Next.js 15 application.
- Added middleware using verified Auth claims to protect the dashboard and refresh sessions.
- Added email/password registration and sign-in, PKCE confirmation callback, sign-out, and authenticated account dashboard.
- Reused the existing `user_profiles` and `user_role_assignments` schema and RLS policies; no database schema or policy changes were made.
- Confirmed the existing `user_profiles.account_status` values are `pending`, `active`, `suspended`, and `closed`, with `pending` as the database default.
- Confirmed zero Auth users and zero active role assignments at inspection time.
- New registrations remain pending and receive no roles. First administrator bootstrap remains a separate approval-controlled task.
- Updated the bot task API to verify identity and active account status, while retaining HTTP 501 to prevent execution before per-agent permission, mandate, audit, approval and model integrations are implemented.
- Runtime build, email confirmation, sign-in and end-to-end tests remain pending; GitHub Actions result must be checked before calling the milestone tested.
