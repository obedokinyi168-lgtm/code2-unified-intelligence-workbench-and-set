# BOT PROGRAM — Core Application

This is the responsive Next.js web application for BOT PROGRAM. Authentication is implemented and deployed; operational agent execution remains disabled until the governance, permissions, audit, integration and AI runtime gates are completed.

## Requirements

- Node.js 20.9 or later
- npm
- Access to the BOT PROGRAM Supabase project for the later backend integration

## Run locally

1. Open a terminal in the bot-starter folder.
2. Run npm install.
3. Copy .env.example to .env.local.
4. Run npm run dev.
5. Open http://localhost:3000.

## Current implementation

- Responsive desktop and mobile dashboard
- MATRIX 1 navigation and governance overview
- JOSE, OBE, code and framework workspace catalogue
- Task-console interface
- API route that validates preview requests and deliberately refuses execution until security and provider integrations exist

## Not yet implemented

- Per-agent role/permission enforcement and verified mandate/version checks
- Task intake persistence, audit trail and human approval routing
- Approved AI provider runtime and real agent execution
- Notion synchronisation and service-connection registry
- File/document storage and OBE archive workflows
- Automated database/security/integration test suites
- Native mobile packaging (the responsive web interface supports mobile browsers)

## Environment variables

Copy .env.example to .env.local. Use only a Supabase publishable key in browser-exposed configuration. Never expose a Supabase service-role key or AI provider secret in a NEXT_PUBLIC_ variable or commit secrets to GitHub.

## Governance boundary

The UI catalogue does not activate agents or establish their mandates. Before execution, the server must load the authoritative code record, confirm its exact mandate/version/approval state, authenticate the actor, enforce permissions, record an audit event and apply any required human approval. Draft or unverified mandates remain disabled.


## Authentication implementation

Routes:
- `/login` — email/password sign-in and registration.
- `/auth/callback` — Supabase PKCE email-confirmation callback.
- `/auth/signout` — server-side sign-out.
- `/dashboard` — authenticated account and role-status page.

Supabase SSR clients live in `src/lib/supabase/`; Next.js 15 session refresh and protected-route handling are in `middleware.ts`.

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local` before running locally. Configure the Supabase Auth Site URL and redirect allow-list to include the application origin and `/auth/callback`.

Registration creates or preserves a profile with `account_status = pending`. It does not assign any role. Role assignments and activation require a separately authorised administrator action. The task API verifies identity and active account status but deliberately returns HTTP 501 until per-agent permissions, approved mandates, audit/approval workflows and an AI provider are implemented.
