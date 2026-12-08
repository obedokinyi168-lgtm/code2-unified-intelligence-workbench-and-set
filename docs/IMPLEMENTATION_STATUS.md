# BOT PROGRAM — Implementation Status

**Status date:** 8 December 2026

## Completed
- Supabase project BOT-PROGRAM is ACTIVE_HEALTHY (PostgreSQL 17.12).
- Initial governance/RBAC migration applied: initial_governance_and_rbac (20261208181039).
- Security hardening migration applied: audit_access_and_immutability (20261208181139).
- 19 public application tables created; RLS enabled on all 19.
- 17 role definitions, 32 permissions, 15 entity records and 17 agent definitions seeded.
- No user-role assignments; no agents enabled.
- Authenticated unassigned-user smoke test returned zero visible institutional entities, documents, audit events and enabled agents.
- Integration connection table has no authenticated table grants and a deny-all authenticated policy.
- Audit SELECT is scope-controlled; UPDATE/DELETE are rejected by a database trigger.
- Supabase security advisor returned no current security lint findings after hardening.
- Role matrix, database model and audit hardening documents committed to GitHub.

## Not yet completed
- No Auth signup/invitation configuration or actual user identity has been established.
- No platform owner or institutional officer has been assigned.
- No agent runtime, orchestrator, Edge Function, external integration credential or application UI has been deployed.
- No pgTAP suite or full multi-user integration tests have been run.
- No client-facing Data API exposure has been configured.
- Notion write allowance was exhausted; GitHub is the current editable source of implementation documents.

## Important qualification
The zero-row smoke test confirms default-deny for an authenticated user without role assignments in the tested tables. It does not prove every role combination, approval workflow, referral lifecycle or backend service path. Those require dedicated automated tests.

## Next work
1. Confirm and configure authentication and the initial technical platform owner.
2. Build controlled role-assignment and approval endpoints with authority evidence.
3. Add automated database tests for scope isolation, cross-system referrals, approval separation, audit immutability and integration secrecy.
4. Select the application framework and runtime.
5. Implement the orchestrator only after the access-control and agent-routing contracts are testable.
