# BOT PROGRAM — Architecture Baseline

**Purpose:** AI-enabled operational platform supporting MATRIX 1 and its complete code system.  
**Status:** Requirements baseline plus first responsive web interface scaffold; backend and agent execution remain pending.

## 1. Architectural boundary

BOT PROGRAM is the software platform. MATRIX 1 is the institution. The platform supports institutional work but does not acquire institutional authority. JOSE, OBE, and each originating code retain their own mandates, ownership, and approval rights.

The application must be modular and configurable. Do not encode an assumed code list, mandate, or approval state as permanent business logic. Load those attributes from a verified, version-aware Master Code Register with source provenance and change history.

## 2. Application stack and current status

- Web application: Next.js App Router, React and TypeScript in `bot-starter/`.
- Styling: responsive CSS; initial dashboard and navigation are implemented.
- API: a preview-only POST route validates a selected workspace and task message, then returns HTTP 501 without executing the task. This fail-closed behaviour is intentional.
- Source control: GitHub repository on the `main` branch.
- CI: GitHub Actions workflow added for type-checking and production build; execution result is not yet verified.
- Database: existing Supabase BOT-PROGRAM project in Mumbai (`ap-south-1`), PostgreSQL 17.
- Existing database migrations: `initial_governance_and_rbac` and `audit_access_and_immutability`.
- Existing public application schema: 19 tables. RLS is enabled on each of the 19 public tables. Policy semantics still require review and application-level tests.
- Hosting: Vercel deployment not yet configured or verified.

## 3. Core logical services

### 3.1 Institutional command and control
Project intake, work assignment, task queues, dashboards, review routing, decision records, notifications, escalation, and status monitoring.

### 3.2 Master Code Register
Exact code identity and title, mandate, responsible system, divisions/sections, version lineage, dependencies, approval state, effective dates where evidenced, source records, discrepancies, and audit history. Unverified or missing fields remain explicitly unverified.

### 3.3 JOSE investigation and evidence intelligence
Research protocols, source discovery, source hierarchy, institutional verification, evidence and claim registers, source appraisal, full-text examination, extraction, confidence assessments, discrepancy management, analysis, and quality review.

### 3.4 CODE 4 methodology controls
Configurable research lifecycle and evidence standards: planning, source identification, screening, retrieval, full-text reading, extraction, traceability, confidence, provenance, comparability, quality audits, and acceptance gates. CODE 4 Version 1.2 is currently draft pending formal adoption; software implementation cannot change that status.

### 3.5 Code-specific workspaces
Each active code receives an independent workspace configured from its verified mandate and approved procedures. Code data, permissions, outputs, and versions remain separately attributable. Terminated CODE 3 is preserved as historical/closed; it is not an active workflow unless a new authorised decision changes its status.

### 3.6 Research and reference intelligence
Search logs, source-family coverage, bibliographic metadata, DOI/URL capture, full-text access and reading statuses, source appraisal, page-specific extraction, citation alignment, duplicate detection, and reference verification.

### 3.7 Technical analysis workbench
Controlled datasets, isolated computational execution, analytical tools, test evidence, technical reports, and specialist routing. Framework A/B/C are separate namespaces; shared infrastructure does not authorise cross-framework data access or merge their mandates.

### 3.8 OBE information and document management
Document registration, originating-system attribution, title/creator/type/version, lifecycle status, PDF and editable Word records, archive location, custody state, duplicate/version reconciliation, preservation, retrieval, and handover. OBE remains the central document-control custodian; originating systems retain content and approval ownership.

### 3.9 Content production
Evidence-linked reports, research dossiers, literature reviews, academic handbooks, institutional reports, and Word/PDF outputs. Each output records its source set, version, review status, approval status, and archive handover.

### 3.10 Workflow automation and audit
Scheduled/event-driven tasks, controlled retries, notifications, approval gates, exception queues, audit events, data lineage, reproducibility records, and exportable audit reports. Automation must never bypass reserved approvals or permissions.

## 4. Research lifecycle

1. Intake and mandate validation.
2. Research question, scope, protocol, and review plan.
3. Ethics, privacy, copyright, access, and security checks.
4. Source-family mapping and discovery.
5. Screening, deduplication, and appraisal.
6. Retrieval and explicit reading-status assignment.
7. Full-text examination and structured extraction.
8. Claim-to-source traceability and evidence-confidence assessment.
9. Analysis, counterevidence review, and synthesis.
10. Independent review and correction.
11. Approval by the originating authority.
12. Output release, OBE registration, archive handover, and closure.

Metadata or abstract-only access must never be reported as full-text examination. Claims must map to source locations. Contradictions, limitations, and unresolved gaps must be retained.

## 5. Existing Supabase application data model

The inspected public schema includes institutional entities and versions, agent definitions and runs, application roles and permissions, role assignments, approval requests, audit events, projects, work items, source records, evidence claims, documents, referrals, source links, user profiles, and integration connection metadata.

RLS is enabled on all inspected public tables. Before application access is enabled, inspect the exact policies, grants, ownership model and foreign-key relationships; test each access path as anonymous, authenticated and appropriately scoped users. Do not assume that RLS being enabled alone proves the policies are correct.

Use the existing schema as the starting point. Do not create duplicate tables or replace the existing governance/RBAC model without a reviewed migration and explicit need.

## 6. Integration architecture

- **Notion:** shared knowledge and working-control layer for existing institutional records, registers, decisions, and research archives. Integration must respect workspace permissions and preserve source links.
- **GitHub:** source code, SQL migrations, tests, technical documentation, release history, and reviewed engineering changes.
- **Supabase:** BOT PROGRAM application data, identity integration, and storage metadata. Existing schema is provisioned; application auth integration remains pending.
- **External research providers:** server-side adapters with scoped credentials, retrieval dates, source URLs, query logs, access limitations, and extraction status.
- **Hosting:** Vercel is a candidate deployment platform; no project linkage or live deployment is verified yet.

These systems have distinct responsibilities. GitHub is not OBE's archive, Notion is not a substitute for source evidence, and Supabase is not an institutional authority register unless records are reconciled to their authoritative source.

## 7. Security and governance

- Least privilege and role-based access across platform administration, JOSE investigation/review, OBE custody, originating-code ownership, independent review, and ordinary users.
- Separate code and framework data namespaces; enforce permissions server-side and through database policies.
- Human approval required for mandate changes, code adoption, termination/reactivation, formal findings, final release, and archive custody acceptance.
- Never expose service-role keys, tokens, database passwords, or secrets in client code or Git.
- Keep RLS enabled and test policies for every application table and operation.
- Separate development, test, and production environments.
- Record security-relevant events without logging credentials or unnecessary sensitive content.
- Apply privacy, retention, deletion, ethics, copyright, and access restrictions to source material and outputs.

## 8. Status and provenance model

Keep design, institutional approval, implementation, test, verification, and operational states separate. Examples include proposed, draft, approved, implemented, tested, deployed, independently verified, suspended, and terminated.

Distinguish primary evidence, secondary evidence, analyst interpretation, automated extraction, unresolved discrepancy, provisional record, and human-approved decision. Record exact wording, source, retrieval date, confidence, limitations, and reviewer/approval history.

## 9. Implementation phases

1. **Source-of-truth inventory:** review Notion records, constitutions, code registers, CODE 4 operating records, code-specific procedures, OBE archives, and Code 2 software records.
2. **Identity and access:** connect Supabase Auth; reconcile user profiles, roles, permissions, assignments and approval boundaries.
3. **Existing data integration:** read the current verified institutional entities, versions, agent definitions and approval states; do not hard-code them in the frontend.
4. **JOSE and CODE 4 workflows:** intake, protocols, discovery, verification, extraction, traceability, discrepancies, review, and quality gates.
5. **OBE document control:** registration, metadata, version lineage, PDF/Word control, archive handover, retrieval, preservation, and custody acceptance.
6. **Code-specific modules:** separate active-code workspaces based on verified mandates and approved procedures; preserve framework namespaces.
7. **Integrations and automation:** Notion, GitHub, approved research services, and other approved providers.
8. **Validation and release:** security, permission, migration, workflow, traceability, archive, backup/restore, usability, and independent acceptance tests.

## 10. Current implementation facts

- Supabase BOT-PROGRAM is provisioned and healthy in Mumbai (`ap-south-1`).
- Initial governance/RBAC and audit/immutability migrations are recorded.
- Nineteen public application tables were inspected; RLS is enabled on all nineteen.
- GitHub repository initialized with project documentation, orchestrator and agent contracts.
- Responsive Next.js interface scaffold, agent catalogue, task-console preview and fail-closed API route committed.
- Type-check/build CI workflow committed; run outcome not yet verified.
- Supabase Auth integration, application data reads, Notion synchronisation, AI provider execution, and production deployment are not yet implemented.

## 11. Supabase authentication and identity implementation

The first authentication milestone is committed under `bot-starter/`:

- `src/lib/supabase/client.ts`: browser client.
- `src/lib/supabase/server.ts`: request-scoped server client with cookie access.
- `src/lib/supabase/middleware.ts` and root `middleware.ts`: session refresh through verified JWT claims and protection of `/dashboard` for Next.js 15.
- `src/app/login/`: email/password sign-in and registration.
- `src/app/auth/callback/route.ts`: PKCE confirmation-code exchange and profile creation.
- `src/app/auth/signout/route.ts`: server-side sign-out.
- `src/app/dashboard/page.tsx`: authenticated profile and role-assignment display.
- `src/app/api/bot/route.ts`: requires a verified Supabase identity and active account, then remains fail-closed with HTTP 501 until the agent authorisation and execution layers are ready.

The implementation uses the existing `public.user_profiles` table. Its current account-status constraint allows `pending`, `active`, `suspended`, and `closed`; the default is `pending`. Existing RLS policies permit a user to create/read/update their own profile while role assignments are read according to existing policies.

The current database has zero Auth users and zero active role assignments. The application therefore does not bootstrap an administrator, grant roles on signup, or activate accounts automatically. A first platform-owner bootstrap must be handled through a separately authorised and auditable administrative procedure.

Supabase SSR guidance requires cookie-based sessions for Next.js. The implementation uses `getClaims()` to verify claims server-side and in middleware; it does not treat cookie presence or user-editable metadata as authorisation. Publishable keys may be used in the browser; service-role/secret keys must remain server-side and are not required for this milestone.

### Authentication acceptance gates

1. Configure Supabase Auth Site URL and redirect allow-list for local and production origins, including `/auth/callback`.
2. Configure the application environment with the project URL and publishable key.
3. Verify registration and email confirmation using a controlled test account.
4. Verify sign-in, session refresh, protected-route redirect, sign-out, and expired-session behaviour.
5. Verify that registration creates a `pending` profile and never creates a role assignment.
6. Verify that pending, suspended, and closed accounts cannot submit operational tasks.
7. Verify that active status alone does not bypass entity-specific RLS or per-agent permission checks.
8. Review database policy semantics and run anonymous/authenticated/authorised-role access tests before operational rollout.
