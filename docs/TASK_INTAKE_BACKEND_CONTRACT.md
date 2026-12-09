# BOT PROGRAM — Governed Task Intake Contract

**Status:** implementation specification; not an approval or activation instrument  
**Applies to:** BOT PROGRAM application backend  
**Institutional boundary:** MATRIX 1 remains the authority for institutional mandates, code status, role appointments and approvals.

## 1. Objective

Introduce authenticated task intake without enabling autonomous agent execution. A request may be recorded only after the server validates the Supabase session and the account's active status. Requests must not create or imply institutional authority.

## 2. Existing database structures

The live BOT-PROGRAM Supabase schema was inspected on 9 December 2026. Relevant existing tables are:

- `work_items`: task records, including entity scope, title, description, status, priority, creator and assignment.
- `approval_requests`: approval routing, including entity, request type, requested action, rationale, authority reference, status, requester and decision metadata.
- `audit_events`: append-only audit trail with actor, event, target, outcome, metadata and timestamp.
- `user_profiles` and `user_role_assignments`: account status and scoped role assignments.
- `role_permissions` and `app_permissions`: role-to-permission mapping.
- `institutional_entities` and `entity_versions`: institutional entity identity and version/status records.
- `agent_definitions`: registered agent metadata and status.

The schema inspection did not establish that every required policy or permission key exists. Runtime code must verify those facts rather than infer them.

## 3. Proposed request contract

Endpoint: `POST /api/tasks`

Accepted JSON fields:
- `title` — required, trimmed, bounded string.
- `description` — optional, bounded string.
- `entityKey` — required identifier resolving to an existing institutional entity.
- `priority` — optional, allow-listed value; defaults to normal.
- `projectId` — optional UUID and must be validated against the caller's scope.

The client must not supply `createdBy`, `assignedTo`, approval status, role, permission, agent status, mandate approval, or audit actor fields. Those are server-controlled.

## 4. Required server-side sequence

1. Validate request content and reject unknown privilege-bearing fields.
2. Resolve the Supabase user from the server-side cookie session.
3. Load the user's profile; reject missing or non-active accounts.
4. Resolve the requested entity by exact key; reject unknown or inactive entities.
5. Load non-revoked, non-expired role assignments scoped to that entity and their permissions.
6. Require the specific task-intake permission; fail closed if the permission key or assignment is absent.
7. Check the entity's current lifecycle/implementation state and approved version record. Never infer approval from a name, UI label, seed record, or deployment state.
8. Insert the work item with server-derived creator and a non-executing status.
9. Insert an audit event recording accepted/rejected outcome without secrets or unnecessary personal data.
10. If institutional authorisation is required, create an approval request referencing the applicable authority record. Do not decide it in code.
11. Return the task identifier and state. Do not invoke an agent or AI provider in this stage.

## 5. Security and governance invariants

- Default deny: absent, ambiguous, expired, revoked, draft, unverified or conflicting records block the operation.
- The browser never writes audit actor, role, approval or mandate fields.
- No public self-registration path may assign roles or activate accounts.
- JOSE and OBE retain their separate mandates; the application cannot merge or override them.
- CODE 4 Version 1.2 remains a draft unless the competent authority records formal adoption.
- CODE 3 remains terminated; historical records may be retained but cannot be routed as active authority.
- Agent execution remains disabled until separate execution gates, provider credentials, tests and documented institutional authorisation are complete.
- Do not store service-role keys or AI secrets in client-exposed variables.

## 6. Required tests before enabling intake

- Unauthenticated request is rejected.
- Pending, suspended or missing profile is rejected.
- Active user without a role is rejected.
- Expired or revoked role is rejected.
- Wrong-entity role scope is rejected.
- Missing permission is rejected.
- Unknown, inactive, draft or unverified entity/version is rejected.
- Client-supplied privileged fields are rejected.
- Successful intake stores server-derived creator and non-executing status.
- Audit record is written and cannot be edited/deleted by the caller.
- Approval-required work is routed but never auto-approved.
- Cross-user and cross-entity isolation tests pass.

## 7. Release gate

This specification is not proof that the endpoint is implemented. The next code change must be based on the actual route and migration files, followed by automated tests and a verified production deployment. Until those checks pass, task intake and agent execution must remain disabled.
