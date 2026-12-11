<!-- Source: https://app.notion.com/p/42f9787b2ac6813fb182fd99b6032531?pvs=204 -->
<!-- Notion ID: 42f9787b-2ac6-813f-b182-fd99b6032531 -->
<!-- Verification: not supplied -->
<!-- Last edited: not supplied -->

# CODE 2 — Firecrawl / Vercel / Notion Integration Assessment — 2026-12-07

> Source-preserving Markdown migration from Notion. Status and authority are unchanged. Check the original page for attachments or omitted blocks.

## Code 2 — Firecrawl / Vercel / Notion operational integration assessment

<b>Assessment date:</b> 7 December 2026<br /><b>Record status:</b> Operational assessment and proposed integration design; not an approval to deploy or alter production resources.

### 1. Executive finding

The three services are independently connected to this ChatGPT session, but the Code 2 application is not yet connected to them as a deployed application.

- Firecrawl: authenticated account check succeeded. Initial balance was 687 credits against a 1,000-credit plan allocation.
- Vercel: authenticated team is visible. A full project listing returned zero projects, including no project matching Code2. No Code 2 deployment or project-level connector binding was found in this check.
- Notion: authenticated workspace access succeeded. Search and fetch worked; page creation and page updates are available. Advanced connected-app search and some database-query features are restricted by the current workspace entitlement.
- Existing Notion archive index was found and read. It is an orientation/index record and explicitly does not replace source archives or assert that all source files have been migrated.

### 2. Recommended responsibility boundaries

| System | Proposed Code 2 role | Control boundary |
| --- | --- | --- |
| Firecrawl | External web discovery, page scraping, structured extraction and research evidence acquisition | Store source URL, capture date, extracted content, provenance and retrieval limitations. Do not treat search snippets as verified evidence. |
| Vercel | Application hosting, deployment pipeline, environment-scoped runtime, project-level integration credentials and operational monitoring | No production project, deployment, domain, secret or billing change is authorised by this assessment. |
| Notion | Human-readable knowledge catalogue, decision records, implementation specifications, linked research findings and project status | Preserve the existing Code 2 archive and distinguish proposal, draft, approval, implementation and verification. Notion is not a substitute for source-file storage or a complete evidence archive. |

### 3. Integration architecture proposed for Code 2

1. Code 2 workbench remains the application and orchestration layer. Preserve the existing A/B/C framework namespaces and the recovered Framework B technical baseline. Do not merge Code 001 or assign Framework A/C to other systems without primary evidence.
2. Firecrawl is invoked through a server-side research adapter. Search and scrape operations return normalized evidence objects containing source URL, source title, capture time, retrieval method, content hash where implemented, excerpt/full-text status, and confidence/verification notes.
3. The Vercel runtime hosts the application only after the source repository and deployment target are identified. Environment variables and connector credentials must be managed through Vercel's environment/connection facilities, never hard-coded or committed to source.
4. Notion receives durable research records and implementation decisions through its API/MCP integration. A record should link to the underlying source document or Library item rather than copying away its only authoritative version.
5. Human review gates remain in place before external actions, production deployment, dataset publication, or any action that changes access or permissions.

### 4. Official integration evidence checked

- Vercel's Firecrawl Connect guide describes creating a Firecrawl connector, then obtaining a runtime token with <code>getToken('firecrawl/<connection-name>', ...)</code>. It describes credential-on-demand, user-authorized or app-scoped access, and project/environment binding: [https://vercel.com/connect/firecrawl](https://vercel.com/connect/firecrawl)
- Vercel's Notion Connect guide describes a corresponding Notion connector and runtime token exchange: [https://vercel.com/connect/notion](https://vercel.com/connect/notion)
- Firecrawl's official documentation supports MCP, CLI, SDK and API routes; its core operations include search, scrape and interact: [https://docs.firecrawl.dev/](https://docs.firecrawl.dev/)
- Vercel's Firecrawl Marketplace page describes the integration's environment variable setup and SDK use: [https://vercel.com/marketplace/firecrawl](https://vercel.com/marketplace/firecrawl)

These pages document available integration patterns. They do not prove that connectors have been created or bound to a Code 2 Vercel project.

### 5. Current verification register

| Check | Result | Evidence / limitation |
| --- | --- | --- |
| Firecrawl account authentication | Verified | Current credit-usage request succeeded. |
| Firecrawl external search | Verified | Search request succeeded; 2 credits used. |
| Firecrawl official page retrieval | Verified | Official Firecrawl/Vercel pages retrieved; scrape calls report individual usage. |
| Vercel team authentication | Verified | One team returned: <code>obedokinyi168-4600</code>. |
| Vercel Code2 project | Not found | Full project list returned zero projects. |
| Vercel deployment | Not verified | No Code 2 project was available to inspect. |
| Vercel Firecrawl connector | Not configured / not verified | Official procedure documented; no connector binding was created. |
| Vercel Notion connector | Not configured / not verified | Official procedure documented; no connector binding was created. |
| Notion workspace authentication | Verified | Search and fetch succeeded. |
| Notion write capability | Available and exercised | This assessment was created in the Documents database and linked from the Research Systems and Archives Index. |
| Notion connected-app search | Restricted | Connector search requires a higher plan entitlement; standard Notion page search remains available. |

### 6. Required implementation sequence

<b>Gate A — Identify the source code and owner</b>

- Locate the authoritative Code 2 repository and confirm the branch and release baseline.
- Confirm whether the existing FastAPI/PWA workbench is the intended deployable application or whether a separate frontend/backend repository exists.
- Do not create a blank Vercel project as a substitute for source-code identification.

<b>Gate B — Create and bind Vercel project</b>

- Link the authoritative repository to a new or existing Vercel project.
- Select the correct framework/runtime and root directory from the repository itself.
- Configure preview and production environments separately.
- Run a preview deployment and verify build logs, health checks, application routes and access controls before production promotion.

<b>Gate C — Connect external services</b>

- Create Vercel Connect entries for Firecrawl and Notion from the Vercel project/team.
- Bind only the environments that require each connector.
- Use runtime credential exchange; avoid copying credentials into source files, browser code, or public build output.
- Keep Firecrawl and Notion permissions least-privilege and separate by application/user needs.

<b>Gate D — Implement and test adapters</b>

- Firecrawl adapter: bounded search/scrape calls, credit tracking, retries, source provenance, response-size limits and error states.
- Notion adapter: page search/fetch/create/update, source links, idempotent writes and preservation of unrelated page content.
- Add tests for authentication failure, rate/credit limits, malformed responses, duplicate ingestion, permission denial and service unavailability.

<b>Gate E — Release control</b>

- Keep preview deployment as the acceptance environment.
- Record test results and a release decision.
- Promote to production only after explicit approval and successful verification.

### 7. Unresolved items / blockers

1. Authoritative Code 2 Git repository URL and branch are not yet established in the current Vercel account context.
2. The account's Vercel project list currently returns no projects; no existing deployment can be audited.
3. No Vercel Connect entries for Firecrawl or Notion have been confirmed.
4. Notion connected-app search is restricted by workspace plan; the Notion workspace itself is accessible.
5. The exact Code 2 application target must be confirmed against recovered source packages before selecting a deployment architecture.
6. No production resources, domains, environment variables, connector credentials or access permissions were changed.

### 8. Phase V control conclusion

<b>Status: Partially completed — service access verified; application integration not yet implemented.</b>

The next executable step is repository identification and source-baseline validation. Once the authoritative repository is identified, the project can be linked to Vercel, Firecrawl and Notion connectors can be bound to the correct environments, and the integration can be tested in preview. Until then, Code 2 should not be described as deployed or fully integrated with these services.

### 9. Source links

- [https://vercel.com/connect/firecrawl](https://vercel.com/connect/firecrawl)
- [https://vercel.com/connect/notion](https://vercel.com/connect/notion)
- [https://vercel.com/marketplace/firecrawl](https://vercel.com/marketplace/firecrawl)
- [https://docs.firecrawl.dev/](https://docs.firecrawl.dev/)
- Existing Notion archive index: <mention url="https://app.notion.com/p/42e9787b2ac6810fbbbbe914ae7eae2d">Research Systems and Archives Index</mention>
