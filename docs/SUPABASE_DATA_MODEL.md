# BOT PROGRAM — Supabase Data Model and Security Baseline

**Architecture ID:** BP-DB-001 | **Version:** 0.1  
**Target:** BOT-PROGRAM / PostgreSQL 17.12

## Implemented foundation
Initial migration initial_governance_and_rbac created 19 public tables, 17 role definitions, 32 permissions, 15 entity records and 17 disabled agent definitions. RLS is enabled on all 19 tables. No user-role assignments are seeded.

Tables cover institutional entities, source records, entity-source links, entity versions, roles, permissions, role-permission mappings, user profiles, role assignments, projects, work items, evidence claims, documents, approvals, referrals, agent definitions, agent runs, integration connections and audit events.

## Security model
- RLS enabled on all 19 application tables.
- No anonymous table privileges.
- Authenticated grants are limited by table and action.
- Private permission helpers enforce scoped entity matching.
- Authorization does not trust user-editable JWT metadata.
- Integration connection rows are backend-only.
- Audit events are append-only and scoped audit-read is policy controlled.
- No role holder or agent activated by migration.
- No service-role key or integration secret stored in Git or integration metadata.

## Entity seed
MATRIX 1, JOSE, OBE, CODE 001–7, Framework A/B/C, IAP and ASAP. The catalogue preserves independent-system boundaries and draft/terminated distinctions. Some titles, mandates and statuses remain provisional and must be updated only from primary evidence.

## Next work
1. Register verified primary charter/source records.
2. Configure Auth signup/invitation and bootstrap a technical owner using a verified Auth UUID.
3. Add pgTAP tests for RLS, scope isolation and approval constraints.
4. Implement controlled backend endpoints for role assignment, approvals, agent runs and integration configuration.
5. Select app runtime before exposing Data API tables.
