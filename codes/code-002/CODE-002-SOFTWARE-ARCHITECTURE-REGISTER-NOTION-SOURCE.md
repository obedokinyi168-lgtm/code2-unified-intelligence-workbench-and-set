<!-- Source: https://app.notion.com/p/4309787b2ac68197bd22f7be1a29ef88?pvs=204 -->
<!-- Notion ID: 4309787b-2ac6-8197-bd22-f7be1a29ef88 -->
<!-- Verification: not supplied -->
<!-- Last edited: not supplied -->

# CODE 2 — Software Architecture and Infrastructure Register (CODE2-ARC-001) — Draft 0.1 — 2026-12-08

> Source-preserving Markdown migration from Notion. Status and authority are unchanged. Check the original page for attachments or omitted blocks.

<b>Document ID:</b> CODE2-ARC-001<br /><b>Version:</b> 0.1<br /><b>Date:</b> 8 December 2026<br /><b>Status:</b> DRAFT — design recommendation; not approved<br /><b>Originating system:</b> Code 2<br /><b>Framework baseline:</b> Code 2 V8.0, Sections 79–118 (Framework B technical baseline)<br /><b>Software baseline:</b> Unified Intelligence Workbench v1.2.0<br /><b>Knowledge custodian:</b> OBE for controlled information and knowledge management; Code 2 retains technical ownership and approval authority.

## 1. Purpose and control status

This register specifies the recommended target architecture and infrastructure for the next Code 2 implementation cycle. It records what was found in the v1.2.0 source archive, identifies material defects and limits, proposes target components, and defines decisions and acceptance gates required before cloud deployment.

This is a design proposal. It does not record that a database, storage service, Vercel project, production environment, or external integration has been provisioned or deployed. No architecture decision in this document should be treated as formally approved until the Code 2 owner approves it.

## 2. Evidence base and source integrity

The following v1.2.0 archive was retrieved from the user's Library and inspected directly:

- File: <code>Code2_Integrated_Workbench_v1.2.0_Firecrawl_Notion_Vercel.zip</code>
- Size: 84,684 bytes
- Archive entries: 73 files
- SHA-256: <code>af0b100d70bd9a18b61c7ce91a1117fb361465213befe419e1f06218d9ac8798</code>
- Primary application: FastAPI (<code>code2/main.py</code>) with static PWA assets (<code>code2/static/</code>)
- Serverless entry point: <code>api/index.py</code>
- Deployment configuration: <code>vercel.json</code>
- Local persistence: <code>code2/storage.py</code> and <code>code2/audit.py</code>
- Framework registry: <code>code2/modules/frameworks.py</code>
- External adapters: <code>code2/integrations.py</code>
- Test suite: five test files under <code>tests/</code>

The test suite was independently executed in the extracted package. <b>Result: 16 passed.</b> The successful invocation required <code>PYTHONPATH=.</code> from the project root; a plain <code>pytest -q</code> invocation failed test collection because the package root was not on the import path. This is a test-runner configuration/documentation issue, not a failed application test.

The archive also contains two SQLite database files, <code>.pytest_cache</code> output, and generated workspace/test artifacts. They are not source code and should not be uploaded to GitHub as part of the clean source repository. The archive's <code>.gitignore</code> excludes SQLite files and most generated workspaces, but should also explicitly exclude pytest caches, temporary files, local environment files, generated exports, and test fixtures containing data.

## 3. Current architecture — verified from source

### 3.1 Application layer

- FastAPI application in <code>code2/main.py</code>.
- Static progressive web application mounted from <code>code2/static/</code>.
- API routes cover health/status, project creation, supplied-data analysis, reports, datasets, approvals, audit events, model status, signal analysis, and provider integrations.
- Optional model adapter supports a local Ollama endpoint or a configured OpenAI-compatible endpoint. No model weights or provider credentials are bundled.
- Workbench modules provide project scaffolding, data analysis, research workflows, signal summaries, and task routing.

### 3.2 Framework separation

The registry defines three separate framework identities and namespaces:

- <b>Framework A:</b> Master Academic Research, Curriculum and Institutional Intelligence.
- <b>Framework B:</b> Advanced AI, Emerging Technology and Space-Signal Analysis. Code 2 V8.0 Sections 79–118 remain its technical baseline.
- <b>Framework C:</b> Location-Based Social Media and WhatsApp Community Research.

The application and orchestration layer is shared. Framework identifiers and data namespaces must remain independent. The existence of shared application code does not authorise cross-framework data access or the merging of framework mandates.

### 3.3 Persistence and files

The source uses local SQLite and local filesystem workspaces:

- <code>code2_workbench.sqlite3</code> stores projects, reports, datasets, a legacy chat table, and an approvals table.
- <code>code2_audit.sqlite3</code> stores audit events and a separate approvals table.
- Generated projects are written beneath <code>workspaces/</code> and downloaded from the application.

This is suitable for a local prototype. It is not a reliable production persistence layer for horizontally scaled or serverless execution. Separate instances may have separate local files, and a generated project or database record may not be available to a later invocation. The two databases also create split ownership for approval and operational records.

### 3.4 Authentication and integrations

The Vercel middleware uses a shared <code>CODE2_ACCESS_TOKEN</code> checked through the <code>x-code2-access-token</code> header. It fails closed if the token is missing or too short. <code>/health</code> and <code>/api/integrations/status</code> are exempt from that check. This is a useful deployment guard but is not a user identity system, role model, or framework-level authorisation system.

The Firecrawl adapter performs server-side search and scrape requests. The Notion adapter supports search and contains a page-creation helper. The API route for Notion page creation currently records an approval request; it does not execute an approved write.

## 4. Material findings and defects

| ID | Finding | Evidence / consequence | Required treatment |
| --- | --- | --- | --- |
| ARC-F01 | Split SQLite persistence | Workbench data and audit/approval data are stored in separate database files. | Consolidate into one managed PostgreSQL system with migrations and backup/restore. |
| ARC-F02 | Duplicate approval stores | Both SQLite databases define approvals tables; the active approval API uses the audit database. | Establish one canonical approval model and remove or migrate the unused duplicate. |
| ARC-F03 | Notion approval route defect | A valid <code>POST /api/integrations/notion/pages</code> reproduced HTTP 500. <code>create_approval()</code> expects a text <code>reason</code>, but the route passes a dictionary; SQLite raises <code>ProgrammingError: Error binding parameter 3: type 'dict' is not supported</code>. | Fix payload serialisation and add an endpoint regression test before claiming Notion write workflow readiness. |
| ARC-F04 | Approval execution incomplete | The route stores only title and body length, not the page body, and no approve-and-execute path calls the Notion page-creation helper. | Store a protected pending-action payload; implement reviewer decision, expiry, idempotency, execution, result capture, and rejection handling. |
| ARC-F05 | Local files are not durable cloud storage | SQLite and <code>workspaces/</code> are local paths. | Store structured data in managed PostgreSQL and files in private object storage. |
| ARC-F06 | Shared-token access model | A single application token does not identify individual users or distinguish investigator, reviewer, operator, and administrator permissions. | Implement individual authentication, role-based access, framework permissions, and short-lived sessions/tokens. |
| ARC-F07 | Framework checks need database enforcement | Framework IDs are represented in application records, but current schema does not establish strong user-to-framework authorisation at the database layer. | Enforce framework membership and row/object access controls at API and data layers. |
| ARC-F08 | Inconsistent retention signals | The workbench database contains a legacy <code>chats</code> table, while current assistant code says it logs request metadata rather than raw conversation text. | Confirm retention policy; migrate no chat text by default; remove or explicitly deprecate unused storage paths. |
| ARC-F09 | External URL validation is minimal | The Firecrawl scrape route checks only for an HTTP(S) prefix before forwarding the URL. | Add destination policy, URL normalisation, hostname/IP validation, redirect controls, quotas, timeouts, and abuse monitoring. Treat as a security hardening requirement. |
| ARC-F10 | Dependency reproducibility is limited | Requirements contain broad version ranges and no lockfile is present in the inspected archive. | Pin production dependencies, commit a lockfile, scan vulnerabilities, and test supported Python versions. |
| ARC-F11 | Vercel request limits affect heavy workloads | The current team was previously verified on Hobby. Long research, document, or AI jobs must not depend on one long synchronous HTTP request. | Keep API calls short; move durable or CPU-heavy work to a separately managed worker/queue. Reconfirm plan limits before deployment. |
| ARC-F12 | Source archive contains runtime artefacts | SQLite databases, pytest cache, generated ZIPs and workspace outputs are included in the archive. | Prepare a source-only release tree; exclude databases, generated exports, caches, secrets, and user datasets. |

## 5. Recommended target architecture

### 5.1 Architecture decision proposal

The recommended design is a modular Python application with a thin request/response API on Vercel, a managed PostgreSQL control and evidence store, private object storage, and a separately scalable worker for long-running research and analysis tasks.

| Layer | Recommended component | Function | Status |
| --- | --- | --- | --- |
| Source control | Private GitHub repository | Versioned source, review, releases | Existing repository identified; privacy/access must be re-verified before upload |
| Web/API | Vercel Python Functions with FastAPI | Stateless API and PWA delivery | Compatible target; no Code 2 project deployed |
| Identity | Supabase Auth or an equivalent standards-based identity provider | Individual login, sessions, role claims | Proposed; not provisioned |
| Primary database | Supabase-managed PostgreSQL | Projects, framework registry, evidence metadata, reports, jobs, approvals, audit records | Preferred option; no Code 2 project exists in either connected Supabase account at the time of inspection |
| File/object store | Private Supabase Storage | Uploaded evidence, generated project files, reports and attachments | Proposed; not provisioned |
| Background execution | Dedicated worker service plus durable job queue/outbox | Long tasks, retries, batch extraction, AI workflows | Required before heavy workloads; provider not selected |
| Web research | Firecrawl API adapter | Search and page extraction | Adapter implemented; credentials and live tests pending |
| Knowledge layer | Notion API adapter | Search and approved knowledge publication | Search adapter present; write workflow incomplete and requires API-version review |
| Model layer | Provider abstraction for local or hosted models | LLM inference without coupling core code to one provider | Basic adapter exists; model/provider not connected |
| Observability | Structured application logs, metrics, tracing and alerts | Health, errors, latency, job outcomes and security events | To be implemented |

Supabase is recommended because one service can supply PostgreSQL, identity, and private object storage, while retaining a conventional relational data model for research provenance and approvals. This is a recommended selection, not a completed provisioning action. The connected Supabase accounts were checked and returned no existing projects; the intended account, region, plan, and data-residency choice remain to be confirmed before creating a project.

### 5.2 Logical architecture

```txt
Users / Desktop / Android PWA
           |
           v
     Vercel Web/API
       FastAPI
           |
    Authentication + RBAC
           |
  Framework policy enforcement
      /        |        \
     v         v         v
 Framework A  Framework B  Framework C
 workspace    workspace    workspace
      \        |        /
       \       |       /
        v      v      v
      Managed PostgreSQL
   (core, evidence, approvals,
       jobs, audit metadata)
             |
       Private object storage
             |
      Durable queue / outbox
             |
       Background workers
       /       |        \
  Firecrawl  AI models   Analysis jobs
       |
       v
     Evidence validation
       |
       v
 Approved Notion publication
```

The diagram is a target design, not a description of the currently deployed environment.

## 6. Data architecture and framework isolation

### 6.1 Core data model

The initial PostgreSQL model should include the following logical entities:

- <code>users</code>, <code>roles</code>, <code>memberships</code>, and <code>framework_permissions</code>.
- <code>framework_registry</code> with immutable A/B/C identifiers and approved names.
- <code>projects</code> with owner, framework scope, status, and timestamps.
- <code>datasets</code>, <code>source_records</code>, and <code>evidence_items</code> with source URL, source name, retrieval timestamp, content hash, access classification, permission basis, extraction status, and verification status.
- <code>analysis_runs</code> and <code>reports</code> linked to the exact input dataset and code/model version.
- <code>artifacts</code> with private object-storage keys, media type, size, checksum, and retention classification.
- <code>jobs</code> and <code>job_attempts</code> with idempotency keys, status, retry count, timestamps, and error classification.
- <code>approvals</code> with requester, reviewer, action type, protected payload reference, expiry, decision, and execution result.
- <code>audit_events</code> with actor, event, resource, framework, timestamp, correlation ID, and non-sensitive metadata.

### 6.2 Namespace policy

- Framework A, B, and C must be separately addressable and permission-checked.
- Every framework-owned record must have a non-null <code>framework_id</code> constrained to the registry.
- Database policies and application authorization must prevent a user or worker from reading or mutating records outside its assigned framework scope.
- Cross-framework analysis must be an explicit, auditable operation with a declared set of source framework IDs and an approved purpose. It must not arise from a default query or broad model context.
- Object-storage keys and access policies must preserve the same framework boundary.

A practical first implementation may use shared PostgreSQL tables with mandatory <code>framework_id</code> and tested row-level security. If independent administrative or data-residency boundaries later require it, move selected frameworks into separate schemas or projects through a documented migration; do not create physical separation before the access model and operational cost are assessed.

### 6.3 Data classification

Expand the current <code>public</code> and <code>user_authorised</code> labels into a controlled classification model:

1. Public — lawfully accessible public material.
2. User-authorised — material supplied or accessed with explicit authority and documented basis.
3. Confidential — non-public organisational or project material with restricted membership.
4. Restricted/sensitive — material requiring additional review, purpose limitation, and stricter handling.

Classification must be paired with purpose, retention period, deletion rules, permitted model/provider processing, and disclosure restrictions. Private WhatsApp exports or personal social content must not be treated as public merely because they are supplied to the application.

## 7. Security and trust architecture

1. Replace the shared <code>CODE2_ACCESS_TOKEN</code> as the normal user access mechanism with individual identity, session validation, role checks, and framework-scoped permissions. Retain a separate high-entropy service credential only for narrowly scoped machine-to-machine use if required.
2. Keep all provider and database secrets server-side in environment/secret management. Never place privileged credentials in PWA JavaScript, project downloads, Git history, logs, or Notion pages.
3. Use least-privilege database roles. Enable and test row-level security for every exposed table. Do not use user-editable profile metadata for authorisation; roles must come from trusted application-controlled claims or tables.
4. Use private object-storage buckets by default, with short-lived signed access and per-framework/project path controls.
5. Harden URL ingestion: allow only expected protocols; reject loopback, private, link-local, multicast, and reserved IP destinations; resolve and validate DNS; revalidate redirects; impose request, size and timeout limits; and log rejected attempts without recording secrets.
6. Treat scraped text, uploaded files, model output and generated code as untrusted input. Do not execute generated code in the API process. Use an isolated sandbox for any later execution or build feature.
7. Encrypt transport, protect secrets at rest, rotate credentials, and define a breach/credential-revocation procedure.
8. Audit approvals, data exports, cross-framework operations, privileged changes, provider writes, and release actions. Application users must not be able to edit or delete audit history.

## 8. Runtime, jobs, and storage policy

### 8.1 Vercel request path

Use Vercel Python Functions and FastAPI for authenticated request/response work: user interaction, validation, small analyses, job submission, status retrieval, and signed download authorisation. Vercel announced Python as generally available in October 2026 and documents FastAPI support. The existing Vercel team was previously assessed as Hobby; published Hobby limits with Fluid Compute are up to 300 seconds per function invocation. Keep that as the working upper bound until the actual project configuration and plan are rechecked.

Do not put full-corpus crawling, large PDF extraction, multi-stage AI research, or large dataset processing inside one synchronous request. Submit a job, persist its state, and return a job identifier. A separate worker should claim jobs, checkpoint progress, retry safely, and write results back to PostgreSQL and object storage.

### 8.2 Durable files

Do not treat local <code>workspaces/</code>, application directories, or SQLite files as production persistence. Store file bytes in private object storage and store metadata, checksums, ownership, classification, framework, and object keys in PostgreSQL. Downloads must pass an authorization check and use a short-lived signed URL or authenticated proxy.

### 8.3 Database migration

1. Freeze a copy of both SQLite files and calculate checksums.
2. Inventory and classify each table and record; identify seed/test content and unused tables.
3. Approve a field-by-field target schema and migration mapping.
4. Run migration into a non-production database.
5. Compare row counts, keys, relationships, timestamps, framework IDs, and content hashes.
6. Run application acceptance tests against PostgreSQL.
7. Obtain approval before switching the production read/write path.
8. Preserve the original SQLite snapshots as controlled read-only source artefacts until retention and reconciliation are complete.

Do not migrate legacy chat text or unclassified user data by default. Migrate the minimum necessary metadata and records after the data owner has approved retention and purpose.

## 9. Provider and knowledge integrations

### 9.1 Firecrawl

The adapter should return a source-capture object, not a verified finding. Persist query/URL, provider, retrieval timestamp, response metadata, page content hash, extraction method, and an explicit evidence state such as <code>provider_returned_unverified</code>. Subsequent verification must establish source identity, author/issuer, date, version, relevance, and corroboration before a finding is marked verified.

### 9.2 Notion

Notion should be treated as a knowledge publication and navigation layer, not the sole primary database for jobs, evidence, approvals, or audit logs. The corrected Notion workflow must preserve the complete intended page payload securely, require an authorised reviewer, execute only after approval, use idempotency, and record the returned page ID and URL. The inspected adapter currently sends <code>Notion-Version: 2022-06-28</code>; current Notion reference documentation advertises <code>2026-03-11</code> as the latest API version for at least the referenced view endpoint. Revalidate search and page-creation compatibility before changing the adapter version.

### 9.3 AI model providers

Retain a provider-neutral model interface. Local Ollama and hosted compatible providers should be configuration choices. Model version, system prompt/template version, input dataset references, processing location, and output hash should be recorded with each analysis run. Sensitive data must not be sent to a hosted provider without an explicit approved policy and lawful basis.

## 10. Delivery, testing, and release controls

### 10.1 Repository hygiene

Before source publication:

- Verify the GitHub repository is private and the connected GitHub installation has access.
- Upload a cleaned source tree, not the Library ZIP with its local databases and generated artefacts.
- Add <code>.pytest_cache/</code>, <code>.mypy_cache/</code>, <code>.ruff_cache/</code>, <code>.coverage</code>, <code>*.sqlite3</code>, <code>.env*</code> (except safe examples), <code>workspaces/*</code>, generated reports, test output, and temporary build directories to the ignore policy.
- Keep only sanitised fixtures; remove embedded user data and test artefacts.
- Add a dependency lock file and a documented supported Python version.
- Protect <code>main</code>, require reviewed pull requests, and use signed/tagged release artefacts where feasible.

### 10.2 CI/CD

Proposed branch flow: feature branch → pull request → lint/type checks → unit and integration tests → secret/dependency scan → Vercel Preview → end-to-end acceptance → explicit production approval.

Preview and production must use separate secrets, databases, storage buckets, and integration permissions. Production promotion must be a deliberate approved step, not an automatic side effect of a successful build.

### 10.3 Minimum acceptance tests

- Identity: unauthenticated access denied; invalid/expired token denied; role and framework permission checks pass.
- Namespace: A cannot read B/C data without explicit authorised cross-framework operation; same checks apply to files and background jobs.
- Persistence: records and files remain available across separate function invocations and deployments.
- Migration: source counts and checksums reconcile; rollback path is tested.
- Approval: pending → approved/rejected → execution/result; replay does not duplicate Notion page creation; expired approvals cannot execute.
- Firecrawl: valid URL succeeds; prohibited/private destination and oversized requests are rejected; timeouts and provider errors are handled.
- Audit: sensitive content and secrets are not written to logs; events include actor/resource/framework/correlation identifiers.
- Recovery: restore database and files from backup to a test environment and verify application operation.
- Quality: all automated release tests pass; security review has no open critical/high findings.

## 11. Implementation order

| Sequence | Work package | Key output | Exit condition |
| --- | --- | --- | --- |
| 1 | Clean source and repository control | Source-only repository and reproducible test workflow | Private status and access verified; source audit clear |
| 2 | Repair v1.2 defects | Notion approval route fixed; regression tests | Valid request queues; approval execution path tested |
| 3 | Data model and migration design | PostgreSQL schema, migration scripts, RLS policy plan | Schema and A/B/C access model reviewed |
| 4 | Provision managed data services | Supabase project, database, Auth, private storage | Region/plan/owner approved; security defaults verified |
| 5 | Implement persistence adapters | PostgreSQL and object-store adapters | No authoritative runtime data remains on local filesystem |
| 6 | Identity and permission system | User, role, framework and reviewer permissions | Negative and positive access tests pass |
| 7 | Jobs and worker runtime | Durable background execution | Retry, idempotency, cancellation, and recovery verified |
| 8 | Live integrations | Firecrawl and Notion provider tests | Credentials, scope, limits and error handling verified |
| 9 | Preview and independent QA | Verification dossier | All critical acceptance gates passed |
| 10 | Production release | Approved deployment and runbook | Written release approval and rollback readiness |

## 12. Proposed v1.3.0 release boundary

The next software release should be scoped to the first production-hardening increment, not to every future capability in the target design. Proposed v1.3.0 candidates are:

- source-tree cleanup and pinned dependencies;
- regression repair for Notion approval request handling;
- canonical approval schema and explicit execution state machine;
- storage adapter interface separating local development from cloud persistence;
- PostgreSQL schema/migration foundation;
- individual identity and framework-authorisation foundation;
- durable object-storage interface;
- structured logs and correlation IDs;
- integration tests and CI gates.

A release tag should be created only after implementation and verification. The architecture itself remains draft until formally approved.

## 13. Decisions required before provisioning

1. Confirm the Supabase account/organisation that should own the Code 2 project. The two connected Supabase account links returned no existing projects in this review.
2. Approve the project region and data-residency requirements.
3. Confirm the permitted service budget and whether Vercel Hobby remains suitable. Published Hobby terms describe personal, non-commercial use; institutional or commercial deployment may require a different plan or hosting arrangement.
4. Approve the classification and retention rules for Framework C content, user-authorised datasets, and research exports.
5. Select the external worker/queue host after defining expected job duration, volume, and cost.
6. Approve whether Supabase Auth is the identity provider or an existing identity system must be retained.

## 14. Official technical references reviewed

- Vercel, “Python on Vercel is now generally available” (15 October 2026): [https://vercel.com/changelog/python-on-vercel-is-now-generally-available](https://vercel.com/changelog/python-on-vercel-is-now-generally-available)
- Vercel, “What is FastAPI?”: [https://vercel.com/i/what-is-fastapi](https://vercel.com/i/what-is-fastapi)
- Vercel, “Configuring Maximum Duration for Vercel Functions”: [https://vercel.com/docs/functions/configuring-functions/duration](https://vercel.com/docs/functions/configuring-functions/duration)
- Vercel, “Private Storage” (Vercel Blob): [https://vercel.com/docs/vercel-blob/private-storage](https://vercel.com/docs/vercel-blob/private-storage)
- Vercel, “Hobby Plan”: [https://vercel.com/docs/plans/hobby](https://vercel.com/docs/plans/hobby)
- Supabase, “Database overview”: [https://supabase.com/docs/guides/database/overview](https://supabase.com/docs/guides/database/overview)
- Supabase, “Row Level Security”: [https://supabase.com/docs/guides/database/postgres/row-level-security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- Supabase, “Storage Access Control”: [https://supabase.com/docs/guides/storage/security/access-control](https://supabase.com/docs/guides/storage/security/access-control)
- Supabase, “Python: Installing”: [https://supabase.com/docs/reference/python/installing](https://supabase.com/docs/reference/python/installing)
- Notion Developers, API reference (current version advertised by the reference page): [https://developers.notion.com/reference/create-view](https://developers.notion.com/reference/create-view)

## 15. Approval and change history

| Version | Date | Change | Status |
| --- | --- | --- | --- |
| 0.1 | 8 Dec 2026 | Initial architecture and infrastructure register prepared from v1.2.0 source inspection and current vendor documentation | Draft; approval pending |

<b>Approval statement:</b> No infrastructure is provisioned and no production release is approved by this document. Approval must identify the decision-maker, date, selected provider/account, region, cost constraints, and authorised implementation scope.
