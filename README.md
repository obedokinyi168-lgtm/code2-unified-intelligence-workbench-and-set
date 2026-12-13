# BOT PROGRAM

BOT PROGRAM is the AI-enabled operational platform intended to support MATRIX 1 and its complete code system. It will coordinate research, investigation, evidence intelligence, technical analysis, information and knowledge management, document production, controlled archiving, retrieval, and workflow automation.

BOT PROGRAM is a software platform, not an institutional authority. MATRIX 1, JOSE, OBE, and each originating code retain their own mandates, governance, ownership, and approval powers.

## Institutional operating model

- **MATRIX 1:** one integrated institution with two specialised divisions.
- **JOSE:** Investigation and Evidence Intelligence.
- **OBE:** Information and Knowledge Management and central document custody.
- **Originating codes:** retain their own mandates, specialist methods, findings, and approval authority.
- **CODE 4:** Version 1.2 is a draft pending formal adoption; software implementation cannot change that status.

## Code-system safeguards

The application must use a verified, version-aware Master Code Register rather than hard-coded assumptions. Current records include CODE 001, CODE 2, CODE 4, CODE 5, CODE 6, and CODE 7, each with distinct maturity and approval states. CODE 3 was terminated by a recorded governance decision on 8 December 2026; preserve its history but do not treat it as active. Frameworks A/B/C remain separate namespaces, not numbered codes or organisational divisions.

Never invent a missing code title or mandate, silently renumber or rename a code, treat drafts as approved, or infer institutional approval from software tests or deployment.

## Infrastructure

- Supabase project: `BOT-PROGRAM`
- Supabase project reference: `dmqncdikbafplzihvmiq`
- Supabase region: Mumbai (`ap-south-1`)
- GitHub repository: `obedokinyi168-lgtm/code2-unified-intelligence-workbench-and-set`
- Default branch: `main`
- Vercel project: `bot-program`
- Web application: Next.js App Router, React and TypeScript under `bot-starter/`

The Supabase project is active and healthy. The public schema contains 19 application tables; RLS is enabled on all 19. This is an inspected baseline, not a claim that every policy has passed application-level security testing.

## Current application status

- Responsive dashboard, navigation, agent catalogue and task console are committed under `bot-starter/`.
- Supabase SSR authentication routes are implemented: registration/sign-in, PKCE callback, session refresh, sign-out and protected dashboard.
- The task API verifies identity and calls a governed database function to record a queued work item only when the actor has an active account and scoped work-creation permission. It does not execute an AI agent.
- GitHub Actions workflow `BOT PROGRAM core app checks` is configured for type-checking and production build.
- The Vercel project is Git-linked to the repository and production branch `main`.
- Supabase Auth currently has 2 user accounts and 2 corresponding profiles: 1 active profile and 1 pending profile. There are 0 active role assignments, so no account has been appointed to an application role.
- An Auth database trigger now provisions a default pending profile for every new Auth user and backfills profiles for existing users. It does not grant roles.
- 17 agent definitions are registered and all 17 remain disabled. No agent execution is enabled.
- Notion runtime credentials and page access, live document synchronisation, approved AI provider runtime, automated security/integration tests and native mobile packaging remain pending.

## Engineering and governance principles

1. Preserve institutional and code boundaries; enforce access in application logic and the database.
2. Keep credentials, tokens, database passwords, and service-role keys out of source control.
3. Apply least-privilege access and human approval for reserved institutional decisions.
4. Keep row-level security enabled and test policies against the actual user and role model.
5. Track database changes as reviewed, version-controlled migrations.
6. Separate development, staging, and production configuration.
7. Maintain source provenance, evidence/claim traceability, version lineage, audit history, and honest status reporting.
8. Distinguish proposed, draft, approved, implemented, tested, deployed, independently verified, suspended, and terminated states.
9. Preserve OBE's central document-control role; originating systems retain content and approval ownership.
10. Keep BOT PROGRAM separate from MATRIX 1 as a software project; it supports MATRIX 1 but does not become it.

## Next implementation sequence

1. Complete a controlled live registration, confirmation and session test; preserve pending status until documented authority permits activation and role assignment.
2. Add pgTAP and multi-user tests for profile, role, RLS, lifecycle/version, audit and cross-entity controls.
3. Reconcile authoritative Notion records, constitutions, code registers, operating procedures and archives.
4. Implement approval routing and OBE document registration, archive and custody workflows.
5. Configure authorised server-side integrations and an approved AI provider.
6. Enable agent orchestration only after governance and security acceptance gates pass; complete monitoring and native mobile packaging.

## Authentication and account provisioning

- Cookie-based Supabase SSR browser and server clients use `@supabase/ssr` 0.12.7.
- Next.js 15 middleware refreshes sessions and protects `/dashboard`.
- Email/password registration and sign-in are available at `/login`.
- PKCE confirmation callback is at `/auth/callback`; sign-out route is at `/auth/signout`.
- The dashboard reads `user_profiles` and `user_role_assignments` under their RLS policies.
- New users receive a `pending` profile. Registration does not assign roles or privileges.
- The database trigger is implemented by migration `20261209181936_auto_provision_user_profiles_on_auth_signup`, stored in `supabase/migrations/`.
- The governed task API writes a queued work item and audit event when all server-side permission and lifecycle checks pass. It never starts an agent.

## Configure local or hosted environment

Set these variables in the local `.env.local` file or the hosting provider's server environment:

```env
NEXT_PUBLIC_SUPABASE_URL=https://dmqncdikbafplzihvmiq.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<copy the project's publishable key from Supabase>
```

Use the publishable key only. Never use a service-role or secret key in browser-exposed configuration or commit secrets to GitHub.

Install and run from the `bot-starter/` directory:

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

Open `/login`. Configure the Supabase Auth site URL and redirect allow-list to include the deployed application origin and `/auth/callback`. For local development, include `http://localhost:3000/auth/callback`.

**Important:** No user-role assignments currently exist. A pending profile must not be activated and no role may be assigned without a competent authority and documented appointment/authority reference. Do not self-assign `platform_owner` or any MATRIX 1 role through public registration.

## Security-plan limitation

Supabase reports leaked-password protection as disabled. Supabase documents this service-side feature as available on Pro and above; this project’s organization is currently on the Free plan. This warning remains open unless the plan is upgraded and the Auth setting is enabled. No database SQL or application release can independently switch on the provider-level setting.

See `docs/IMPLEMENTATION_STATUS.md` for the latest verified implementation state and outstanding release gates.


## Full system integration programme

The federated Full System Integration Programme is documented in [docs/FULL_SYSTEM_INTEGRATION_PROGRAM.md](docs/FULL_SYSTEM_INTEGRATION_PROGRAM.md). It defines the integration scope, independence safeguards, target architecture, technical workstreams, 15 implementation stages, acceptance evidence, risks and change control.

Integration means explicitly authorised interoperability. It does not merge systems, transfer ownership, grant automatic access, alter constitutional authority or certify operational completion. Each stage requires documented evidence and review before its status can be advanced.


## MK integration — Stage 1 inventory reconciliation

The first-pass inventory reconciliation is recorded in [docs/MK/STAGE_1_INSTITUTIONAL_INVENTORY_RECONCILIATION_V1.0.md](docs/MK/STAGE_1_INSTITUTIONAL_INVENTORY_RECONCILIATION_V1.0.md). It uses MK Master Governance and Integration Register V1.5 as the current ten-constituent baseline. MK decision MK-ONB-RS-001 onboarded the separately ratified REFERENCING SYSTEM as MK-C10 on 13 December 2026; its independent identity is preserved and implementation remains unverified. Legacy-code crosswalk and primary-evidence actions remain open.

The integration programme has been corrected to remove duplicate peer entries for former CODE identifiers and to classify JOSE and OBE as specialist functions within OBEJOSEMATRIX. Stage 1 first-pass review is complete; the onboarding register amendment is recorded in V1.5; other corrective actions, primary-source recovery and formal Stage 1 closure remain pending.


## MK Stage 4 constituent audit reports

First-pass repository-evidence audits are recorded for all nine constituents in the current MK Master Governance and Integration Register V1.4:

- [MATRIX 1 — Business, Economics, Finance and Digital Economy Research System](docs/MK/MATRIX_1_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md)
- [MATRIX 2 — Content Research, Development and Knowledge Production System](docs/MK/MATRIX_2_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md)
- [MATRIX 3 — Geographical Research System](docs/MK/MATRIX_3_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md)
- [MATRIX 4 — Research Operations Framework](docs/MK/MATRIX_4_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md)
- [MATRIX 5 — Technical Research System](docs/MK/MATRIX_5_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md)
- [MATRIX 6 — Academic Research System](docs/MK/MATRIX_6_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md)
- [MATRIX 7 — Theory Development, Knowledge Innovation and Discipline Formation System](docs/MK/MATRIX_7_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md)
- [MATRIX 8 — Universal Knowledge System](docs/MK/MATRIX_8_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md)
- [OBEJOSEMATRIX — Independent Research Investigation, Intelligence and Archival System](docs/MK/OBEJOSEMATRIX_CONSTITUENT_SYSTEM_EVIDENCE_AND_COMPLIANCE_AUDIT_V1.0.md)

These are first-pass repository reviews, not independent audits or operational acceptance certificates. Corrective actions, primary-source recovery, implementation testing and independent assurance remain open. See the [Full System Integration Programme](docs/FULL_SYSTEM_INTEGRATION_PROGRAM.md) for the consolidated Stage 4 disposition. The separately ratified REFERENCING SYSTEM remains a distinct system pending competent MK onboarding and register amendment; it is not counted as a MATRIX constituent in V1.4.


## REFERENCING SYSTEM — MK constituent MK-C10

The REFERENCING SYSTEM was onboarded into MK by decision [MK-ONB-RS-001](docs/MK/MK_ONBOARDING_DECISION_MK-ONB-RS-001.md) on 13 December 2026. Its admission is recorded in [MK Master Governance and Integration Register V1.5](docs/MK/MASTER_GOVERNANCE_AND_INTEGRATION_REGISTER_V1.5.md). It remains an independent constituent with its own constitution, mandate, governance, divisions, registers, archive and version history. Onboarding does not certify implementation or operational readiness.
