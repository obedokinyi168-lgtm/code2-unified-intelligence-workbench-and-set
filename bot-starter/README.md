# BOT PROGRAM — Core Application

Responsive Next.js web application for BOT PROGRAM, supporting MATRIX 1's controlled institutional workspaces.

## Requirements and local setup

- Node.js 20.9 or later
- npm
- Access to the BOT PROGRAM Supabase project

Run locally from `bot-starter/`:

1. `npm install`
2. Copy `.env.example` to `.env.local`
3. Fill only the configuration needed for the feature being tested.
4. Run `npm run dev`
5. Open `http://localhost:3000`

## Implemented

- Responsive desktop and mobile-browser workbench
- Supabase email/password authentication, PKCE callback, SSR cookie refresh and sign-out
- Protected dashboard and pending-account state
- Governed task-intake API at `POST /api/bot`
- Database-backed task intake with active-account and scoped `work.create` permission checks
- Entity lifecycle and approved/adopted version checks
- Atomic work-item and audit-event writes
- Server-side task actor identity; client cannot set privileged task fields
- Agent execution remains disabled

## Runtime status

Supabase is the only verified application runtime integration. GitHub and Vercel are connected for source control and deployment. A server-side, read-only Notion connectivity preflight and authenticated health endpoint are now implemented in source; the Notion runtime remains unconfigured until its encrypted API token, designated parent-page ID and approved application account are provisioned. ChatGPT-side connections to Notion, Gmail, Firecrawl and OpenAI Developers do not automatically authorise the deployed application to use those accounts.

Latest recorded verification on 9 December 2026: the GitHub Actions core-app workflow completed successfully for the production source commit, and the Vercel production deployment was reported READY. This verifies type checking/build and deployment status only; it does not establish that signup has completed, that an authorised user exists, or that AI execution is operational.

See [Integration and Plugin Register](../docs/INTEGRATION_REGISTER.md) for connection status, intended adapters, required server-side variables and release gates.

## Environment variables

The `.env.example` file lists the Supabase client configuration and optional future provider variables. Only the Supabase URL and publishable key are currently configured in Vercel. Other values must not be represented as active integrations until the relevant adapter and secret provisioning have been completed.

Never expose a Supabase service-role key, AI API key, Notion token, Firecrawl key, mail-provider key or monitoring secret in a `NEXT_PUBLIC_*` variable, browser code or GitHub.

## Governance boundary

The workbench catalogue does not activate agents or establish mandates. Task intake checks the authenticated actor, active account, scoped permission and registry lifecycle/version status. It records a queued task and audit event; it does not execute an AI agent or approve institutional actions.

MATRIX 1, JOSE, OBE and each originating system retain their mandates and approval authorities. Draft or unverified mandates remain disabled. CODE 4 Version 1.2 remains a draft; CODE 3 remains terminated.

## Remaining release gates

- Complete first-user signup and email confirmation; keep the account pending until authorised activation and documented role assignment.
- Run automated negative-permission, cross-entity, lifecycle/version and audit-immutability tests.
- Provision approved provider credentials and implement their server-side adapters.
- Configure and verify the Notion read-only preflight, then implement OBE document ingestion/archive and human approval routing as a separately permissioned, audited stage.
- Enable agent orchestration only after governance and security tests pass.
- Complete native mobile packaging; current mobile support is responsive web.
