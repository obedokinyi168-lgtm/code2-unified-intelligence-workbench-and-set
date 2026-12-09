# BOT PROGRAM — Implementation Status

**Status date:** 9 December 2026

## Verified infrastructure
- Supabase project BOT-PROGRAM is ACTIVE_HEALTHY (PostgreSQL 17.12, Mumbai region).
- Vercel project `bot-program` is connected to the GitHub repository and the `main` branch. The most recently inspected production deployment was READY; the deployment after the documentation sync must be checked separately.
- GitHub Actions core-app typecheck/build workflow is configured.

## Completed backend foundation
- Governance/RBAC, audit/immutability, governed task intake, task-intake function hardening, foreign-key indexes, active-profile permission enforcement, and Auth profile auto-provisioning migrations are applied.
- The database contains 19 public application tables, all with RLS enabled; 17 role definitions, 32 permissions, 15 institutional entity records and 17 agent definitions are seeded.
- The governed task-intake function requires an authenticated active account and scoped `work.create` permission, validates entity lifecycle/version state, writes a queued work item and audit event atomically, and never invokes an agent.
- The privileged task-intake implementation is in the non-exposed `private` schema. The public RPC wrapper is SECURITY INVOKER and separately checks the authenticated actor.
- Audit reads are scope-controlled; audit UPDATE/DELETE are rejected by a database trigger.
- Integration connection records are backend-only and the authenticated table policy denies direct client access.
- All 19 public tables have RLS enabled. This is not a substitute for application-level, multi-user security tests.

## Authentication and account state — live database check
- Supabase Auth contains 2 user accounts and `public.user_profiles` contains 2 corresponding profiles.
- Profile coverage check: 0 Auth users are missing profiles.
- Account profile states: 1 active and 1 pending.
- Active user-role assignments: 0. No platform-owner or institutional authority role has been appointed.
- The migration `20261209181936_auto_provision_user_profiles_on_auth_signup` creates a default pending profile for each new Auth user, backfills accounts that pre-date the trigger, and does not assign roles.
- The profile trigger function uses SECURITY DEFINER with an empty search path; direct EXECUTE is revoked from PUBLIC, anon and authenticated.
- Supabase SSR email/password signup and sign-in, PKCE callback, cookie session refresh, sign-out and protected dashboard routes are implemented in `bot-starter/`. A controlled live signup/email-confirmation test and full authenticated access tests remain outstanding.

## Agent and task execution state
- 17 agent definitions are registered; 0 are enabled.
- No agent runs have been recorded.
- Task intake is a governed queue operation only. It is not AI execution, and no production agent is enabled.
- With zero role assignments, neither active account currently has an application role grant for scoped operational work.

## Security and deployment checks
- The latest Supabase issue scan completed security, performance and health checks. The only warning reported was disabled leaked-password protection.
- Supabase organization is on the Free plan. Supabase documents server-side leaked-password protection as a Pro-plan-and-above feature; no SQL migration can enable that Auth service setting on the current plan.
- Vercel production runtime error scan for the inspected 24-hour range returned no clustered errors. The shorter runtime-log query returned no matching error/fatal logs. Hobby runtime-log retention is limited, so this is not a comprehensive long-term observability review.
- The latest inspected Vercel deployment was READY. Recheck after the source-of-truth documentation commit.

## Outstanding release gates
1. Verify the live registration, email-confirmation, sign-in, session-refresh, sign-out and protected-dashboard flows with a controlled test account.
2. Do not activate a pending profile or assign a role until the competent authority and documented appointment/authority reference are established.
3. Add pgTAP and multi-user integration tests for pending/suspended/closed accounts, missing/expired/revoked roles, cross-entity isolation, lifecycle/version gates, audit atomicity and append-only behaviour.
4. Complete a server-side integration credential design; configure Notion and an approved AI provider only after their credentials and permissions are explicitly authorised.
5. Implement human approval routing and OBE document registration, custody and archive workflows.
6. Enable orchestration only after governance, access-control, provider, approval and test gates pass.
7. Complete monitoring and native mobile packaging; current mobile support is responsive web.

## Governance qualification
BOT PROGRAM is a software platform, not an institutional authority. MATRIX 1, JOSE, OBE and each originating code retain their mandates, ownership and approval powers. Software deployment does not approve a mandate or appoint a role-holder. CODE 4 Version 1.2 remains a draft pending formal adoption; CODE 3 remains terminated. The task-intake API does not execute agents or make reserved institutional decisions.
