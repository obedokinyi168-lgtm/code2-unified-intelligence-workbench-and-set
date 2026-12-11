<!-- Source: https://app.notion.com/p/4319787b2ac6812d9275c7b1cb9a361d?pvs=204 -->
<!-- Notion ID: 4319787b-2ac6-812d-9275-c7b1cb9a361d -->
<!-- Verification: not supplied -->
<!-- Last edited: not supplied -->

# CODE 2 — CODE2-BOT-001 Telegram Bot Programme — Candidate v0.1 — 2026-12-09

> Source-preserving Markdown migration from Notion. Status and authority are unchanged. Check the original page for attachments or omitted blocks.

<b>Document ID:</b> CODE2-BOT-001<br /><b>Version:</b> 0.1<br /><b>Date:</b> 9 December 2026<br /><b>Status:</b> Implementation candidate; live credentials and operational verification pending<br /><b>Software candidate:</b> Code 2 v1.3.0-dev1<br /><b>Framework baseline:</b> Code 2 V8.0, Sections 79–118 for Framework B.

## Programme purpose

Upgrade the optional Telegram adapter included in Code 2 v1.2.0 into a private command gateway to the Code 2 API. Telegram is an interaction channel, not a new framework, research engine or autonomous division. It reuses the main assistant API, framework registry, task router and work-order store.

## Delivered candidate capabilities

- Private-chat-only operation and explicit numeric Telegram user-ID allowlisting.
- Mandatory one-framework selection using <code>/use A</code>, <code>/use B</code> or <code>/use C</code>.
- Commands: <code>/start</code>, <code>/help</code>, <code>/frameworks</code>, <code>/status</code>, <code>/route TASK_TYPE objective</code>, <code>/ask</code>, and <code>/clear</code>.
- API-connected requests instead of independent direct model calls.
- Shared framework/task routing policy enforced by both the bot and Code 2 API.
- Per-user local rate limiting and message/response size limits.
- HTTPS and strong access-token requirements for remote API endpoints.
- Persisted work-order creation in the current local SQLite workbench store and a <code>GET /api/work-orders</code> list endpoint.
- One-time numeric user-ID helper that reads only the sender ID associated with a private one-time challenge.

## Framework boundaries

Framework A routes academic/institutional research; Framework B routes AI, software, game and space/signal tasks; Framework C routes social/community, spatial and related contextual analysis. Security and quality-assurance routes remain scoped to the selected framework. A mismatched task is rejected by the API. These are task-routing allowlists, not official divisions or proof of independent deployed agents.

## Verification

- Automated suite: <b>25 passed</b>.
- Python compile check: passed.
- Framework separation, allowlist behaviour, private chat enforcement, HTTPS/token requirements, permission-basis validation and work-order persistence are tested.
- The pinned dependency is <code>python-telegram-bot==22.8</code>, aligned with its official release and docs: [https://github.com/python-telegram-bot/python-telegram-bot/releases/tag/v22.8](https://github.com/python-telegram-bot/python-telegram-bot/releases/tag/v22.8) and [https://docs.python-telegram-bot.org/en/v22.8/](https://docs.python-telegram-bot.org/en/v22.8/).
- Package installation was attempted but package-index DNS was unavailable in this execution environment. Telegram SDK import, live Bot API connectivity, polling and end-to-end messaging remain unverified.
- No Telegram bot token or user ID was supplied. No live bot was created, launched or deployed.

## Operating requirements and limits

- Polling requires a persistent host such as Termux or a VPS; a short-lived Vercel Function cannot host a continuous polling loop. Telegram polling and webhooks are mutually exclusive update-delivery modes: [https://core.telegram.org/bots/api#getting-updates](https://core.telegram.org/bots/api#getting-updates).
- Framework selection and rate-limit state are process-local and reset on restart.
- Work-order persistence is SQLite-based in this candidate; production use requires the managed PostgreSQL migration and framework-aware access policies in CODE2-ARC-001.
- Bot-created work orders are recorded only. The bot does not execute jobs, deploy code, run generated code or publish Notion pages.
- The v1.2.0 Notion approval-route defect remains outside this bot increment.
- GitHub repository privacy/source-publication verification remains a separate release gate.

## Release decision

CODE2-BOT-001 is an implementation candidate, not a live/production Telegram bot. Live credentials, allowlist configuration, target-host SDK installation, end-to-end tests, managed database migration, independent security review and operational approval are required before production use.

Full implementation guide and source package are available in the conversation deliverables.
