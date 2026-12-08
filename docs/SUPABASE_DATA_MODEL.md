# BOT PROGRAM — Supabase Data Model and Security Baseline

**Architecture ID:** BP-DB-001  
**Version:** 0.1  
**Target:** Supabase project dmqncdikbafplzihvmiq, PostgreSQL 17.12  
**Status:** Initial database foundation; no production client or agent service is connected.

## 1. Data domains

| Domain | Main objects | Security boundary |
|---|---|---|
| Institutional registry | Entities, entity versions, source records, entity-source links | Scoped read; controlled version/registry actions |
| Identity and RBAC | User profiles, roles, permissions, role-permission mappings, user-role assignments | No default role; scope-aware granting |
| Work management | Projects, work items | Entity-scoped |
| Evidence intelligence | Sources, evidence claims | Entity-scoped; source-to-claim traceability |
| Document management | Documents and custody metadata | Originating entity and OBE custodian scope |
| Governance | Approval requests, entity referrals | Request/decision split; no self-approval |
| Agent operations | Agent definitions and run records | Entity-scoped; all agents initially disabled |
| Integrations | Provider connection metadata and secret references | No secret values stored in database tables |
| Audit | Append-only operational events | Read by authorised auditors; no user update/delete |

## 2. RLS and API exposure

All application tables are created in public with Row Level Security enabled. No privileges are granted to anon. Authenticated users receive only the table-level privileges needed for policy-governed operations; policies check role permissions and entity scope.

A private schema holds security-definer helper functions. Functions use fully-qualified object names, an empty search path, and explicit EXECUTE grants. Authorization does not trust user-editable JWT user metadata.

The current Supabase 2026 Data API change means newly created public tables are not automatically exposed to the Data API. Do not enable all tables or expose RBAC/audit tables broadly. Configure only the required API exposure after the application runtime and client access design have been selected.

## 3. Bootstrap boundary

The migration seeds entity catalog records, role definitions, permission definitions, role-permission mappings, version records, source metadata and disabled agent definitions. It does not create any user-role assignment. This avoids inventing appointments and prevents the first registered user from receiving administrator rights automatically.

The first technical platform owner is assigned later through a privileged, documented bootstrap operation using the authenticated user's actual UUID. MATRIX 1 and independent-system authorities must be assigned separately using appointment/approval evidence. No service-role key is embedded in source control.

## 4. Initial migration tables

- institutional_entities
- source_records
- entity_source_links
- entity_versions
- app_roles
- app_permissions
- role_permissions
- user_profiles
- user_role_assignments
- projects
- work_items
- evidence_claims
- documents
- approval_requests
- entity_referrals
- agent_definitions
- agent_runs
- integration_connections
- audit_events

## 5. Initial safety gates

- All 19 tables have RLS enabled.
- No anonymous table access.
- No delete grants for authenticated users.
- Role assignments require an evidenced authority reference and cannot self-assign through the API.
- Platform-owner permissions are technical only.
- Independent-code authority roles are scope-bound.
- Approval decisions cannot be made by the requestor.
- CODE 3 has no active agent.
- All agent definitions start disabled.
- Integration records contain a secret reference, never a token or password.
- Audit rows cannot be updated or deleted by authenticated clients.

## 6. Verification plan

After migration, verify table inventory, RLS flags, grants, role catalog, code/framework seed records, absence of role assignments, disabled agent catalog, unauthenticated denial, authenticated unassigned-user denial, non-self-approval constraints and Supabase security advisor results.
