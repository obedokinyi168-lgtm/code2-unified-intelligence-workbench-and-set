# BOT PROGRAM — Implementation Status

**Status date:** 9 December 2026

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
- Governed task intake database function applied. It requires an authenticated active account and scoped `work.create` permission, checks entity lifecycle and an approved/adopted version where version records exist, writes a queued work item and its audit event atomically, and never invokes an agent.
- The privileged implementation resides in the non-exposed `private` schema. The exposed `public.create_bot_work_item` RPC wrapper is SECURITY INVOKER; execution is granted only to authenticated users, and the implementation checks `auth.uid()` independently.
- The bot API at `POST /api/bot` now calls the governed task-intake function. The browser cannot set actor identity, task status, priority, entity UUID, assignment, role, or approval fields.
- Production UI now describes the actual task-intake boundary and explicitly states that AI execution remains disabled.
- Role matrix, database model, audit hardening and task-intake contract documents committed to GitHub.

## Not yet completed
- Supabase Auth signup/sign-in, PKCE callback, cookie-based SSR session refresh, sign-out and protected dashboard routes are implemented in `bot-starter/`.
- Supabase Auth currently contains zero users; `user_profiles` and `user_role_assignments` each contained zero rows at the last verified database check. No platform owner or institutional officer has been assigned.
- No authenticated authorised user can currently submit a task until first-user registration, account activation and documented role assignment are completed.
- No operational agent execution is enabled. The task intake function only queues human-managed work.
- Vercel production deployment and GitHub Actions typecheck/build must pass for the latest application-code commit.
- Vercel environment variables for the Supabase URL and publishable key are configured; an AI runtime key is not confirmed configured.
- The Supabase `integration_connections` table is empty. Notion and other external services are not yet registered as application integrations.
- No pgTAP suite or full multi-user integration/security tests have been run.
- Responsive web UI is deployed; native mobile app packaging has not been completed.
- GitHub is the current editable source for implementation documents; Notion synchronisation remains pending.

## Important qualification
The task-intake implementation does not grant institutional authority. It checks account status, scoped permission and registry lifecycle/version state on the server, then writes the work item and append-only audit event in one database transaction. The task API does not start agents or make approval decisions. Dedicated automated tests remain required for every role combination, pending accounts, expired/revoked roles, cross-entity isolation, lifecycle/version gates and audit immutability.

## Next work
1. Complete a controlled first-user registration and email-confirmation test; keep the account pending until an authorised administrator approves activation and assigns a role with documented authority.
2. Add pgTAP and multi-user integration tests for pending accounts, missing/expired/revoked roles, cross-entity isolation, lifecycle/version gates, audit atomicity and append-only behaviour.
3. Register integrations through server-side credential storage; connect Notion and an approved AI provider without exposing secrets.
4. Implement human approval routing and OBE document storage/archive workflows.
5. Implement the orchestrator only after access-control, mandate/version and approval contracts pass tests.
6. Complete monitoring and native mobile packaging.
