# Canva–GitHub Integration Specification
## Version 1.0 — Stage 2A design specification

**Status:** Proposed; specification only  
**Repository:** `obedokinyi168-lgtm/code2-unified-intelligence-workbench-and-set`  
**Default branch inspected:** `main`  
**System boundary:** MK / MATRIX research workflow  
**Prepared:** 2026-12-13

---

## 1. Purpose

Establish a controlled, auditable, two-way workflow between this GitHub repository and the user's Canva workspace. GitHub is the authoritative source and version-history store for research content and approved project artefacts. Canva is the visual composition and document-production workspace used to format that content and produce designed outputs.

This specification does not establish a live connection. Canva Developer Portal registration, OAuth consent, credentials, application code, webhooks, automation, deployment, and production configuration are outside Stage 2A.

## 2. Objectives

1. Import approved research files from GitHub into Canva for document and visual design work.
2. Return approved Canva exports to GitHub with traceable provenance and version history.
3. Preserve source material, citations, research structure, and original files.
4. Prevent silent overwrites, sync loops, duplicate imports, and unapproved publication.
5. Keep credentials and tokens server-side and out of source control.
6. Support a staged rollout with explicit authorization gates and verifiable tests.

## 3. Authority and content lifecycle

### 3.1 Source-of-truth rule

- **GitHub:** canonical repository copy of source research, Markdown, structured project records, and approved final deliverables.
- **Canva:** working/design copy for layout, typography, visual composition, and export generation.
- **Approved return path:** only an explicitly approved Canva export may be committed back to GitHub.
- A Canva edit must not silently replace the original research source. The returned design is a new version or derivative artefact unless a reviewer explicitly authorizes replacement.

### 3.2 MK / MATRIX governance

Each artefact should retain, where applicable:
- project and research-workstream identifier;
- responsible MATRIX / CODE and relevant division;
- topic, block, and subtopic identifiers;
- source file path and source commit SHA;
- Canva design identifier and design title;
- author/reviewer approval status;
- export format, export timestamp, and checksum;
- references/citation status and version number.

The integration transports and records artefacts; it does not independently certify academic accuracy, approve research findings, or override MK governance.

## 4. Proposed integration architecture

1. A server-side integration adapter in the existing Next.js application handles Canva OAuth and API requests.
2. GitHub remains the repository and version-control endpoint.
3. An authenticated application user initiates or approves import/export operations.
4. A synchronization record tracks each source, Canva design, export, status, and commit.
5. Later automation may use GitHub events and Canva-supported webhooks or scheduled reconciliation, subject to API availability and explicit approval.

The existing Notion integration is the local implementation pattern to inspect when coding begins: server-only configuration, authenticated user checks, bounded health checks, and no-store responses.

## 5. Authentication and permissions

### 5.1 Canva

Use Canva's supported OAuth 2.0 authorization-code flow with PKCE for a user-authorized integration, subject to the app configuration and eligibility requirements in Canva's Developer Portal.

Initial scope proposal:
- `design:content:read` — locate/read the designs needed for the workflow and export approved designs.
- `design:content:write` — import/create designs from approved repository files.

Do not request broader scopes unless a later, documented requirement justifies them. Folder, asset, brand, team administration, and other scopes are not included in this initial proposal.

OAuth requirements:
- Register the integration in Canva Developer Portal.
- Configure exact redirect URI(s).
- Validate OAuth state and PKCE verifier.
- Validate token responses and handle expiry/revocation.
- Keep client secret, access tokens, and refresh tokens on the server only.
- Never place credentials in browser bundles, Git commits, logs, screenshots, or public environment variables.
- Do not ask the user to paste secrets into chat.

### 5.2 GitHub

For a future production implementation, prefer a narrowly scoped GitHub App installation or another approved least-privilege server-side mechanism. Limit repository access to the target repository and required contents operations. Avoid broad personal access tokens where a more restricted option is available.

No GitHub token or GitHub App credential is added in Stage 2A.

## 6. Directional workflows

### 6.1 GitHub → Canva

1. Select an approved source file or a defined set of files in the repository.
2. Record the source path, commit SHA, content type, project metadata, and approval state.
3. Validate that the file is eligible for import and that required citations/metadata are present.
4. Submit the file to Canva's supported design import workflow.
5. Track asynchronous import completion and capture the resulting Canva design identifier and URL where returned.
6. Record the mapping without altering the source file in GitHub.

Initial candidate formats should be confirmed against Canva's current import API support and practical fidelity tests before implementation.

### 6.2 Canva → GitHub

1. A user selects a Canva design and explicitly requests an export.
2. The integration verifies the design identity and authorization.
3. Submit an asynchronous Canva export job in an approved format.
4. Poll or receive the supported completion notification; validate the resulting download.
5. Check file type, size, checksum, and metadata.
6. Present the proposed repository path and change summary for approval.
7. Commit the export as a new version or derivative artefact; never overwrite a source file by default.
8. Store the Canva design ID, export details, checksum, and resulting Git commit SHA in the sync record.

Export download URLs may be temporary. The implementation must download and persist the file promptly and must not treat a temporary URL as permanent storage.

## 7. Conflict prevention and synchronization controls

- No blind bidirectional overwrite.
- Use source commit SHA and export checksum to detect unchanged or changed content.
- Use idempotency keys or stable operation identifiers to prevent duplicate imports/commits.
- Detect when the GitHub source changed after the Canva design was created; flag a conflict for review.
- Detect when a Canva design has changed since the last recorded export; require a fresh export and approval.
- Use separate paths for source files and Canva-generated deliverables.
- Preserve prior versions through Git history.
- Do not automatically sync a returned export back into Canva as a new source without loop detection.
- Failed, partial, expired, or ambiguous operations must be visible and retryable without duplicating artefacts.

## 8. Proposed repository conventions

Proposed paths (final paths to be confirmed during implementation):

- `research/` — canonical research source material (existing project conventions take precedence).
- `deliverables/canva/` — approved Canva-generated deliverables, organized by project.
- `docs/integrations/` — integration specifications and operational documentation.
- A future sync ledger may be implemented in the application database or as repository metadata only after its data model, retention, and access controls are approved.

Do not move or rename existing project files as part of integration setup.

## 9. Proposed application components (not implemented)

Potential server-side components:
- Canva OAuth start/callback and token lifecycle handler.
- Canva API client with typed request/response validation.
- Authenticated import and export endpoints.
- Import/export job status handler.
- GitHub repository adapter.
- Sync ledger and conflict detection.
- Audit logging with secrets and token values redacted.

Potential user-facing controls:
- Connect Canva / connection health.
- Select GitHub source for Canva import.
- Select Canva design for GitHub export.
- Review destination path and change summary.
- Approve or cancel each repository write.
- View sync history, conflicts, and failures.

Endpoint names, database schema, UI, and implementation details remain subject to Stage 2B+ design and authorization.

## 10. Security, privacy, and reliability

- All secrets must be server-side and supplied through the hosting environment's encrypted secret manager.
- Never commit `.env`, local credentials, OAuth tokens, or exported private user data.
- Keep `.env.example` limited to blank variable names and explanatory comments.
- Require an authenticated application user for sensitive operations.
- Enforce authorization for the target repository and Canva account.
- Validate redirect URIs, OAuth state, PKCE, webhook authenticity where supported, file types, file sizes, and API response schemas.
- Redact authorization headers, tokens, client secrets, and sensitive file contents from logs.
- Apply timeouts, bounded retries with backoff, rate-limit handling, and job status tracking.
- Use no-store responses for credential and connection-status endpoints.
- Record audit events for user approvals, imports, exports, commits, conflicts, and failures.
- Provide a disconnect/revocation procedure and token deletion/rotation procedure.

## 11. Testing and acceptance criteria

Before activation, verify in a non-production environment:

1. OAuth state and PKCE validation reject invalid callbacks.
2. No secret appears in client-side bundles, logs, repository history, or API responses.
3. An approved test file imports into Canva and retains acceptable content fidelity.
4. An approved Canva design exports in the chosen format and is committed to a new GitHub path.
5. The original source file remains unchanged.
6. Repeating the same operation does not create duplicate artefacts.
7. Concurrent source/design changes are detected and routed to review.
8. Unauthorized users cannot initiate or approve operations.
9. Expired/revoked tokens and API errors fail safely.
10. Audit records identify the user, action, source/design identifiers, outcome, and resulting commit where applicable.

Activation requires a separate authorization after testing evidence is presented.

## 12. Phased implementation and approval gates

| Stage | Scope | Approval gate |
|---|---|---|
| 2A | This specification and safe environment placeholders | Authorized; repository documentation only |
| 2B | Canva Developer Portal setup and OAuth design/configuration | Separate approval; user completes Canva consent |
| 2C | GitHub → Canva import adapter and controlled test | Separate approval |
| 2D | Canva → GitHub export and approved commit workflow | Separate approval |
| 2E | Optional webhooks/automation and conflict reconciliation | Separate approval |
| 2F | Security, integration, and user-acceptance testing | Evidence review and separate activation approval |

No stage is implicitly authorized by approval of an earlier stage.

## 13. Stage 2A completion boundary

Stage 2A permits only:
- adding this specification;
- adding blank Canva environment placeholders to the existing example environment file;
- preserving all existing settings and application behavior.

Stage 2A does not permit:
- application source-code changes;
- live Canva or GitHub API calls for synchronization;
- Canva app registration or OAuth consent;
- database migrations or schema changes;
- GitHub Actions/workflow changes;
- deployment or production environment changes;
- storing or rotating credentials;
- moving, renaming, or overwriting research files.

## 14. Official technical references

- Canva Developers: https://www.canva.dev/
- Canva Connect / REST API documentation: https://www.canva.dev/docs/connect/
- Canva authentication: https://www.canva.dev/docs/connect/authentication/
- Canva design import: https://www.canva.dev/docs/connect/api-reference/design-imports/
- Canva design export: https://www.canva.dev/docs/connect/api-reference/exports/
- GitHub Contents API: https://docs.github.com/en/rest/repos/contents

**Document control:** CANVA-GITHUB-SPEC-001 · Version 1.0 · Stage 2A · Proposed, not an operational integration.
