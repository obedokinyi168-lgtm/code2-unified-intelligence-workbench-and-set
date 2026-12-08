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
- Web application: Next.js App Router, React and TypeScript under `bot-starter/`

The existing Supabase project is active and healthy. Its initial governance/RBAC and audit/immutability migrations are present. The public schema contains 19 application tables; row-level security is enabled on all 19. This is an inspected baseline, not a claim that every policy has passed application-level security testing.

## Current application status

- Responsive dashboard, navigation, agent catalogue and task-console preview committed under `bot-starter/`.
- Preview API validates the request and deliberately refuses to execute tasks until authentication, mandate verification, permissions and an approved AI provider are connected.
- GitHub Actions type-check and production-build workflow added; successful execution has not yet been verified.
- Supabase application authentication integration, live database reads, Notion synchronisation, AI execution, automated tests and production deployment remain pending.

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

1. Reconcile authoritative Notion records, constitutions, code registers, operating procedures, and archives.
2. Connect Supabase Auth and implement secure session handling.
3. Read the existing verified entity, role, permission and agent registry through authenticated server-side services.
4. Build task intake, audit recording and approval workflows.
5. Implement JOSE and OBE workflows, then separately configured code workspaces.
6. Add approved AI provider integration, automated tests, monitoring and controlled deployment.

## Authentication milestone — implementation committed

The first Supabase Auth integration is now in the application source:

- Cookie-based Supabase SSR browser and server clients using `@supabase/ssr` 0.12.7.
- Next.js 15 middleware refreshes sessions and protects `/dashboard`.
- Email/password registration and sign-in at `/login`.
- PKCE confirmation callback at `/auth/callback`.
- Sign-out route at `/auth/signout`.
- Account dashboard reads the existing `user_profiles` and `user_role_assignments` tables under their existing RLS policies.
- New registrations are assigned the database's existing `pending` account status. Registration does not assign roles or privileges.
- Task API now verifies the Supabase identity and active account before returning its intentional HTTP 501 non-execution response.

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

**Important:** No user currently exists in Supabase Auth and no role assignments currently exist. The first registration will remain pending. An authorised institutional administrator must approve activation and assign roles with a documented authority reference. Do not self-assign platform_owner or any MATRIX 1 role through public registration.
