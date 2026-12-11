# MATRIX 1 — Supabase National Archive Inspection

**Inspection date:** 11 December 2026  
**Record type:** Infrastructure inspection and implementation decision  
**Status:** Inspection verified; MATRIX 1 installation not yet performed  
**System:** MATRIX 1 and its independently governed codes, JOSE and OBE  
**Repository:** `obedokinyi168-lgtm/code2-unified-intelligence-workbench-and-set`

## 1. Purpose

This record preserves the Supabase inspection and architecture decision made for MATRIX 1. It is documentation of observed infrastructure state, not evidence that the MATRIX 1 schema, records, authentication configuration, or application integration have already been deployed.

## 2. Supabase project inspected

| Attribute | Observed value |
|---|---|
| Organization | Edenhazard |
| Project name | National archive |
| Project reference | `ykzwjekuvglwhrfdkhmx` |
| Project status | Active and healthy |
| Database engine | PostgreSQL 17 |
| Region | London (`eu-west-2`) |
| Subscription | Free |
| Existing migrations | 3 |

### Important project boundary

The repository's existing BOT-PROGRAM documentation identifies a separate Supabase project:

- BOT-PROGRAM project reference: `dmqncdikbafplzihvmiq`
- BOT-PROGRAM region: Mumbai (`ap-south-1`)

The inspected **National archive** project (`ykzwjekuvglwhrfdkhmx`) and the documented **BOT-PROGRAM** project (`dmqncdikbafplzihvmiq`) are distinct projects. Do not silently substitute one for the other, migrate data between them, or change application environment variables. Any future integration must explicitly identify which project owns each dataset and which application is authorised to access it.

## 3. Existing National archive database inventory

The public schema contains 11 tables. All 11 have Row Level Security (RLS) enabled. The inspection returned zero rows in each table.

| Existing table | RLS | Rows observed |
|---|---:|---:|
| `workspaces` | Enabled | 0 |
| `workspace_members` | Enabled | 0 |
| `projects` | Enabled | 0 |
| `content_items` | Enabled | 0 |
| `content_versions` | Enabled | 0 |
| `sources` | Enabled | 0 |
| `source_assets` | Enabled | 0 |
| `editorial_reviews` | Enabled | 0 |
| `publication_records` | Enabled | 0 |
| `archive_records` | Enabled | 0 |
| `audit_events` | Enabled | 0 |

The existing schema already provides a useful foundation for workspaces, membership, projects, content, version history, sources and source assets, editorial review, publication, archival records and audit events. This inventory does not establish that all MATRIX 1-specific entities or workflows exist.

## 4. Security and health inspection

At the time of inspection:

- Supabase security checks completed and returned no warning issues.
- Supabase health checks completed and returned no warning issues.
- RLS was enabled on all 11 public tables.
- Existing policies generally use authenticated users and workspace membership/roles to scope reads and writes.
- Roles represented in policies include owner, admin, editor, reviewer and publisher, with different permissions by table and operation.

These results are an initial provider/database inspection. They are **not** a substitute for application-level tests, multi-user access tests, policy adversarial testing, backup/restore testing, or independent security review. A table having RLS enabled does not by itself prove every policy is correct for every workflow.

## 5. MATRIX 1 architecture decision

Use the existing National archive project as the candidate archival/data platform for MATRIX 1, subject to explicit project ownership, access, security and integration acceptance. Preserve the existing tables and policies. Prefer additive, version-controlled migrations over destructive replacement.

The architecture must preserve independent identities and governance:

- **MATRIX 1:** overall coordination and master register; it does not erase the independence of its registered systems.
- **CODE 001 — Academic Research System:** independent education and academic research mandate.
- **CODE 002 — Technical Research System:** independent technical and IT research mandate.
- **JOSE:** independent analysis, investigation, evidence verification and intelligence processing.
- **OBE:** archival and preservation, including document registration, custody, versioning, retrieval and controlled access.
- **CODE 4:** independent global university academic investigation program; retain its actual approval/version status in the authoritative register.
- **CODE 5:** independent theory development, knowledge innovation and discipline formation system.
- **CODE 6:** independent business, economics, finance and digital economy research system.

The list above records known systems relevant to this project. It is not permission to invent missing code titles, renumber codes, or upgrade draft/provisional instruments to approved status. The authoritative Master Code Register and each code's approved instrument remain controlling. Additional codes and frameworks must be registered with their own identity, mandate, governance, version, source register, archive and audit trail. Frameworks A/B/C remain separate namespaces where applicable; do not merge them into numbered codes.

## 6. Intended data domains

The additive MATRIX 1 data model should, after schema review and approval, provide for:

1. Master Code Register, code identity, mandate and ownership.
2. Code instruments, constitutions, frameworks, divisions, sections and version/status history.
3. Project registry, project ownership, applicability and code activation records.
4. JOSE investigations, research tasks, claims, evidence, findings, verification and provenance.
5. OBE controlled document register, document metadata, custody, classification, versions, preservation events and retrieval references.
6. Research sources, bibliographic records, citations, source assets and access status.
7. Content analysis, generated lecture/discussion/reference notes and subtopic-level materials.
8. Approval workflows, human decisions, review records and decision authority references.
9. Conversation/decision documentation and project implementation history.
10. Integration registry, connector status, permissions, test evidence and audit events.
11. Backup, retention, recovery and data-export records.

These are target data domains, not a claim that tables for them have already been created.

## 7. Integration and security requirements

- Keep code/system identity and data ownership separate. Permit cross-system exchange only through explicitly authorised interfaces.
- Apply least privilege and workspace/project scoping. Never grant access merely because an email address was supplied in chat.
- Verify identity and email confirmation through the provider's supported authentication process. Do not bypass verification or self-assign privileged roles.
- Keep service-role keys, secret keys, database passwords and access tokens out of Git, client code, logs and documentation.
- Use reviewed SQL migrations committed to version control; inspect the existing schema and dependencies before applying changes.
- Test RLS with multiple authenticated users and role combinations, including negative tests for cross-workspace and cross-system access.
- Record source provenance, evidence quality, version lineage, human approval and audit history.
- Keep backups and test restoration before treating the archive as an accepted preservation repository.
- Distinguish inspected, designed, migrated, tested, deployed and independently accepted states.

## 8. Verified status versus pending work

### Verified by the inspection

- The National archive Supabase project exists and is active.
- The project reference, region and database engine were observed.
- Three migrations were listed.
- Eleven public tables were listed; all had RLS enabled and zero rows.
- Initial provider security and health checks completed without warning issues.
- The repository already documents a separate BOT-PROGRAM Supabase project.

### Not yet performed or not established by this inspection

- No MATRIX 1-specific tables or records were created by this inspection.
- No migration was applied to the National archive project.
- No code register, code framework, JOSE investigation or OBE document data was loaded.
- No files were uploaded to Supabase Storage as part of this inspection.
- No Auth user or administrator role was created, verified or granted.
- No application integration between the repository and the National archive project was configured or tested.
- No end-to-end RLS, multi-user, backup/restore or disaster-recovery acceptance test was performed.
- No production deployment or operational acceptance of MATRIX 1 was established.

## 9. Controlled implementation sequence

1. Reconcile the authoritative MATRIX 1 Master Code Register, approved constitutions, code versions and project ownership records.
2. Confirm the National archive project's intended owner, authorised administrator identity and access status through Supabase Auth; preserve verification requirements.
3. Export/inspect the current schema, policies, triggers, storage buckets and migration history; establish a recoverable backup.
4. Design an additive schema and migration plan, including explicit system/code namespaces and cross-system exchange controls.
5. Review migrations and RLS policies before applying them to the intended project.
6. Apply migrations in a controlled environment and run schema, RLS, multi-user and negative-access tests.
7. Register the authoritative code and framework records only from verified source instruments.
8. Implement OBE document metadata, storage, custody, version and retrieval workflows.
9. Implement JOSE research, evidence, provenance and verification workflows.
10. Integrate the application using server-side secrets and least-privilege access.
11. Perform operational acceptance, backup/restore testing, audit review and documented approval before production use.

## 10. Repository and change-control note

This record is being added to the existing repository on the isolated branch `feature/matrix1-content-automation-foundation`. It does not change `main`, the existing BOT-PROGRAM backend configuration, or production deployment. The repository's existing BOT-PROGRAM documentation remains authoritative for its own backend until an explicitly approved architecture change is made.

---

**Record conclusion:** The National archive Supabase project has a healthy inspected baseline and an existing RLS-protected content/archive schema. It is a candidate foundation for MATRIX 1 archival and information management, but MATRIX 1 installation and acceptance remain pending. Preserve the separation between National archive and BOT-PROGRAM until a documented integration decision authorises otherwise.
