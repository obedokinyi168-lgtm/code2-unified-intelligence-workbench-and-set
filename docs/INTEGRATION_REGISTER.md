# BOT PROGRAM — Integration and Plugin Register

**Register version:** 1.2  
**Status date:** 9 December 2026  
**Owner:** BOT PROGRAM technical implementation  
**Governance boundary:** This register records technical connection state only. It does not grant MATRIX 1, JOSE, OBE, code or agent authority.

## 1. Current platform connections

| Service | ChatGPT development connection | BOT PROGRAM runtime state | Purpose |
|---|---|---|---|
| GitHub | Connected | Source repository connected to CI/deploy | Source control and reviews |
| Supabase | Connected | Active database and authentication backend | Identity, RBAC, records, audit |
| Vercel | Connected | Production deployment available | Hosting and deployment |
| Notion | Connected | Not registered as a runtime integration | OBE-approved knowledge/document synchronisation |
| Gmail | Connected | No server-side mail adapter configured | Optional notifications and correspondence workflows |
| OpenAI Developers | Connected | No verified runtime API key | Developer guidance; separate from model API credentials |
| Firecrawl | Connected ChatGPT tool | No runtime adapter/key verified; connected Firecrawl credit balance was reported as zero | External research, extraction and source capture |
| Context7 | Available; connection not confirmed | No runtime adapter | Current developer documentation during implementation |
| PostHog | Available; connection not confirmed | No runtime adapter or project key | Consent-aware product analytics and error insights |

A ChatGPT connector connection authorises ChatGPT to work with that service in ChatGPT. It does not automatically give the deployed BOT PROGRAM application an OAuth token, API key, webhook, or permission to access the same account. A plugin being offered for connection is not proof it has been connected.

## 2. Runtime integration status

Only Supabase is configured as a BOT PROGRAM runtime service. Vercel production has the Supabase project URL and publishable key configured for production, preview and development. No other runtime secrets are verified.

The Supabase `integration_connections` table is intentionally not populated by the browser. Its current design grants no authenticated user table access; integration credentials and status must be administered through a trusted server-side process. Never store raw API keys in `secret_reference`; store a reference to a managed secret instead.

| Runtime adapter | Intended use | Required server-side configuration | State |
|---|---|---|---|
| Supabase Auth/Database | Sign-in, permissions, task intake, audit | Existing Supabase URL and publishable key; privileged operations remain server-side | Configured |
| OpenAI API | Approved model inference after governance gates | `AI_PROVIDER`, `OPENAI_API_KEY`, `OPENAI_MODEL` | Not configured / key unverified |
| Firecrawl | External research, extraction and source capture | `FIRECRAWL_API_KEY` or an approved OAuth service connection | Not configured; connected Firecrawl account previously reported 0 credits |
| Notion API | OBE-approved knowledge and document synchronisation | `NOTION_API_KEY`, `NOTION_PARENT_PAGE_ID` | Not configured |
| Transactional email | Verification and system notifications | `RESEND_API_KEY`, `EMAIL_FROM` (or another approved mail provider) | Not configured |
| Error monitoring | Application exceptions and deployment diagnostics | `SENTRY_DSN` | Not configured |
| Product analytics | Consent-aware usage and reliability metrics | `POSTHOG_KEY`, `POSTHOG_HOST` | Not configured; ChatGPT-side PostHog connection not confirmed |
| Slack / Teams | Optional human notifications and approval alerts | Provider OAuth/bot credentials and explicit channel scopes | Not configured |

These names are planned server-side variables, not evidence that adapters have been implemented or credentials created. Do not create empty or dummy secrets in production.

## 3. Implementation sequence

1. Complete first-user authentication and institutional account activation without granting automatic administrator privileges.
2. Configure the approved OpenAI API credential through a secure provider flow and add it to Vercel as an encrypted server-only variable. Do not paste it into chat, GitHub, client code or a `NEXT_PUBLIC_*` variable.
3. Implement a provider-neutral server integration registry that stores secret references, least-privilege scopes, health-check timestamps and connection status. Keep credentials in a managed secret store.
4. Implement Notion synchronisation for OBE-controlled document workflows, preserving source ownership, document IDs, approval metadata and OBE custody records.
5. Implement transactional email for account verification and system notices; sending must be separately authorised and audited.
6. Add Firecrawl only after the runtime account has usable credits and the integration is approved for the research data it will process.
7. Add Sentry and consent-aware PostHog telemetry. Do not send document contents, credentials, personal research data or confidential institutional records to analytics.
8. Add Slack/Teams only if MATRIX 1 formally requires them for human notifications.

## 4. ChatGPT plugin availability notes

- Connected for ChatGPT-side development work: GitHub, Supabase, Vercel, Notion, Gmail and OpenAI Developers.
- Firecrawl is available as a ChatGPT tool connection; its last reported connected-account credit balance was zero.
- Context7 and PostHog were offered as additional connections; their connection status is not confirmed. Their absence does not block independent implementation work.
- Google Drive and Google Contacts were previously returned as disabled by administrator and are not currently installable through the available directory.
- No eligible Sentry or Resend plugin was found in the plugin search. Their server-side APIs can still be integrated directly after credential setup and implementation.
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

## 6. Runtime release gate

A provider is not "connected" merely because a plugin is installed in ChatGPT or an environment-variable name appears in a sample file. Mark a runtime connection active only after credential provisioning; least-privilege scope review; server-side secret storage; successful health check; audit record; negative permission tests; and production deployment verification.

## 7. Verified implementation findings — 9 December 2026

- Production deployment for commit `e194f56eaf3335ed50eca4e4c0c64c5c4b329932` reached Vercel state `READY`. The production alias `https://bot-program-eta.vercel.app` is attached to that deployment.
- The database contains an `integration_connections` table with provider key, display name, optional entity scope, status, secret reference, scopes and last verification timestamp. It does not contain a raw-secret column.
- The current `integration_connections_backend_only` RLS policy denies all table operations to the `authenticated` role (`USING false`, `WITH CHECK false`). This is a security boundary and must not be weakened to make a browser settings page work.
- The RBAC catalogue contains `integration.configure` for `platform_admin` and `platform_owner`. That permission does not by itself bypass the table's RLS policy.
- The application currently has no verified managed-secret-store adapter or verified Supabase service-role runtime secret. Therefore, do not add a browser-write path, do not store provider tokens in this table, and do not claim integration administration is operational.
- The next engineering gate is to select and configure a managed secret store or a narrowly scoped server-side administrative path, then implement an audited integration-management service that checks the actor's active `integration.configure` permission and entity scope before any registry mutation. Add negative tests proving ordinary users and cross-entity actors cannot view or alter connections.
- Until that gate is satisfied, keep provider entries unconfigured and agent execution disabled.
