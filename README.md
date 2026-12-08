# BOT PROGRAM

BOT PROGRAM is the AI-enabled operational platform intended to support MATRIX 1 and its complete code system. It will coordinate research, investigation, evidence intelligence, technical analysis, information and knowledge management, document production, controlled archiving, retrieval, and workflow automation.

BOT PROGRAM is a software platform, not an institutional authority. MATRIX 1, JOSE, OBE, and each originating code retain their own mandates, governance, ownership, and approval powers.

## Institutional operating model

- **MATRIX 1:** one integrated institution with two specialised divisions.
- **JOSE:** Investigation and Evidence Intelligence — investigation planning, evidence collection, verification, analysis, research assurance, and intelligence outputs.
- **OBE:** Information and Knowledge Management — document registration, controlled records, preservation, retrieval, version control, and central document custody.
- **Originating codes:** retain their own mandates, specialist methods, findings, and approval authority.
- **CODE 4:** provides investigation methodology and evidence standards when authorised and applicable; Version 1.2 is currently a draft pending formal adoption.

## Code-system safeguards

The application must use a verified, version-aware Master Code Register rather than hard-coded assumptions. Current records include CODE 001, CODE 2, CODE 4, CODE 5, CODE 6, and CODE 7, each with distinct maturity and approval states. CODE 3 was terminated by a recorded governance decision on 8 December 2026; preserve its history but do not treat it as active. Frameworks A, B, and C remain separate namespaces, not numbered codes or organisational divisions. See `docs/INSTITUTIONAL_OPERATING_MODEL.md`.

Never invent a missing code title or mandate, silently renumber or rename a code, treat drafts as approved, or infer institutional approval from software tests or deployment.

## Current infrastructure

- Supabase project: `BOT-PROGRAM`
- Supabase project reference: `dmqncdikbafplzihvmiq`
- Supabase region: Mumbai (`ap-south-1`)
- GitHub repository: `obedokinyi168-lgtm/code2-unified-intelligence-workbench-and-set`
- Default branch: `main`

The Supabase project is provisioned and healthy. Application schema, authentication, row-level security policies, and deployment configuration are not yet implemented.

## Engineering and governance principles

1. Preserve institutional and code boundaries; enforce access in application logic and the database.
2. Keep credentials, tokens, database passwords, and service-role keys out of source control.
3. Apply least-privilege access and human approval for reserved institutional decisions.
4. Enable and test row-level security for data exposed through Supabase APIs.
5. Track database changes as reviewed, version-controlled migrations.
6. Separate development, staging, and production configuration.
7. Maintain source provenance, evidence/claim traceability, version lineage, audit history, and honest status reporting.
8. Distinguish proposed, draft, approved, implemented, tested, deployed, independently verified, suspended, and terminated states.
9. Preserve OBE's central document-control role; originating systems retain content and approval ownership.
10. Keep BOT PROGRAM separate from MATRIX 1 as a software project; it supports MATRIX 1 but does not become it.

## Initial build sequence

1. Inventory authoritative Notion records, constitutions, code registers, operating procedures, and archives.
2. Reconcile code identities, mandates, versions, approval status, and dependencies.
3. Define users, roles, and approval boundaries.
4. Design the Supabase data model and row-level security.
5. Select the application runtime, framework, and hosting target.
6. Implement JOSE investigation and evidence workflows, followed by OBE document control.
7. Add code-specific modules, integrations, testing, monitoring, and controlled deployment.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/INSTITUTIONAL_OPERATING_MODEL.md](docs/INSTITUTIONAL_OPERATING_MODEL.md), and [docs/DECISIONS.md](docs/DECISIONS.md).
