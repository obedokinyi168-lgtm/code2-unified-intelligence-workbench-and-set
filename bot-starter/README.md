# BOT PROGRAM — Core Application

This is the first responsive Next.js interface scaffold for BOT PROGRAM. It is a development preview, not an operational AI system.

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

- Supabase authentication or database connectivity
- Role and permission enforcement
- Approved mandate registry lookup
- AI provider integration and real agent execution
- Notion synchronisation
- File/document storage and OBE archive workflows
- Automated tests, production deployment and mobile app packaging

## Environment variables

Copy .env.example to .env.local. Use only a Supabase publishable key in browser-exposed configuration. Never expose a Supabase service-role key or AI provider secret in a NEXT_PUBLIC_ variable or commit secrets to GitHub.

## Governance boundary

The UI catalogue does not activate agents or establish their mandates. Before execution, the server must load the authoritative code record, confirm its exact mandate/version/approval state, authenticate the actor, enforce permissions, record an audit event and apply any required human approval. Draft or unverified mandates remain disabled.
