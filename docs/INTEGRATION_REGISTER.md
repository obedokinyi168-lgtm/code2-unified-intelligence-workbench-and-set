# BOT PROGRAM — Integration and Plugin Register

**Register version:** 1.0  
**Status date:** 9 December 2026  
**Owner:** BOT PROGRAM technical implementation  
**Governance boundary:** This register records technical connection state only. It does not grant MATRIX 1, JOSE, OBE, code or agent authority.

## 1. Current platform connections

| Service | ChatGPT development connection | BOT PROGRAM runtime state | Purpose |
|---|---|---|---|
| GitHub | Connected | Source repository connected to CI/deploy | Source control and reviews |
| Supabase | Connected | Active database and authentication backend | Identity, RBAC, records, audit |
| Vercel | Connected | Production deployment available | Hosting and deployment |
| Notion | Connected | Not registered as a runtime integration | Knowledge/document synchronisation |
| Gmail | Connected | No server-side mail adapter configured | Potential notifications |
| OpenAI Developers | Connected | No verified runtime API key | Developer guidance; separate from model API credentials |
| Firecrawl | Authenticated tool connection | No runtime adapter/key verified; current connected Firecrawl credit balance is zero | External research and extraction |

A ChatGPT connector connection authorises ChatGPT to work with that service in ChatGPT. It does not automatically give the deployed BOT PROGRAM application an OAuth token, API key, webhook, or permission to access the same account.

## 2. Runtime integration status

Only Supabase is configured as a BOT PROGRAM runtime service. Vercel production currently has the Supabase project URL and publishable key configured for production, preview and development. No other runtime secrets are verified.

The Supabase `integration_connections` table is intentionally not populated by the browser. Its current design grants no authenticated user table access; integration credentials and status must be administered through a trusted server-side process. Never store raw API keys in `secret_reference`; store a reference to a managed secret instead.

| Runtime adapter | Intended use | Required server-side configuration | State |
|---|---|---|---|
| Supabase Auth/Database | Sign-in, permissions, task intake, audit | Existing Supabase URL and publishable key; privileged operations remain server-side | Configured |
| OpenAI API | Approved model inference after governance gates | `AI_PROVIDER`, `OPENAI_API_KEY`, `OPENAI_MODEL` | Not configured / key unverified |
| Firecrawl | External research, extraction and source capture | `FIRECRAWL_API_KEY` or an approved OAuth service connection | Not configured; connected Firecrawl account reports 0 credits |
| Notion API | OBE-approved knowledge and document synchronisation | `NOTION_API_KEY`, `NOTION_PARENT_PAGE_ID` | Not configured |
| Transactional email | Verification and system notifications | `RESEND_API_KEY`, `EMAIL_FROM` (or another approved mail provider) | Not configured |
| Error monitoring | Application exceptions and deployment diagnostics | `SENTRY_DSN` | Not configured |
| Product analytics | Consent-aware usage and reliability metrics | `POSTHOG_KEY`, `POSTHOG_HOST` | Not configured |
| Slack / Teams | Optional human notifications and approval alerts | Provider OAuth/bot credentials and explicit channel scopes | Not configured |

These names are planned server-side variables, not evidence that the adapters have been implemented or the credentials created. Do not create empty or dummy secrets in production.

## 3. Recommended implementation order

1. Finish the first-user authentication and institutional account activation process.
2. Configure the approved OpenAI API credential through the secure Platform flow and add it to Vercel as an encrypted server-only variable. Do not paste it into chat, GitHub, client code or a `NEXT_PUBLIC_*` variable.
3. Implement a provider-neutral server integration registry that stores secret references, least-privilege scopes, health-check timestamps and connection status. Keep credentials in a managed secret store.
4. Implement Notion sync for OBE-controlled document workflows, with explicit source ownership and approval metadata.
5. Implement transactional email for account verification and system notices; sending must be separately authorised.
6. Add Firecrawl only after the runtime account has usable credits and the integration is approved for the research data it will process.
7. Add Sentry and consent-aware PostHog telemetry. Add Slack/Teams only if MATRIX 1 requires them for human notifications.

## 4. ChatGPT plugin availability notes

The following are ChatGPT-side capabilities, not automatically BOT PROGRAM runtime adapters:

- Already connected for development: GitHub, Supabase, Vercel, Notion, Gmail and OpenAI Developers.
- Firecrawl tool connection is available, but the current credit balance is zero.
- Context7 and PostHog have been discovered and previously suggested; neither is confirmed installed. They are optional ChatGPT-side developer documentation and analytics tools.
- Google Drive and Google Contacts were returned as disabled by administrator and are not currently installable through the available directory.
- No eligible Sentry or Resend plugin was found in the current plugin search. Their server-side APIs can still be integrated directly after credential setup and implementation.
- Avoid adding overlapping CRM/project-management plugins merely to increase plugin count. BOT PROGRAM's authoritative task queue and MATRIX 1 governance remain in its own backend.

## 5. Security and governance rules

- Keep all provider credentials server-side; never expose them through browser bundles or `NEXT_PUBLIC_*` variables.
- Grant each integration only the scopes required for its stated purpose.
- Record provider, owner, scope, secret reference, verification date, status and revocation history.
- Fail closed when a credential, scope, workspace, source mandate or approval is missing.
- External connectors cannot approve institutional decisions or change code status.
- JOSE retains investigation/evidence ownership; OBE retains information/document custody; originating systems retain their content and approval authority.
- CODE 4 Version 1.2 remains draft; CODE 3 remains terminated.
- Agent execution remains disabled until governance, permissions, audit, approval and provider tests pass.

## 6. Release gate

A provider is not "connected" merely because a plugin is installed in ChatGPT or an environment-variable name appears in a sample file. Mark a runtime connection active only after: credential provisioning; least-privilege scope review; server-side secret storage; successful health check; audit record; negative permission tests; and a production deployment verification.
