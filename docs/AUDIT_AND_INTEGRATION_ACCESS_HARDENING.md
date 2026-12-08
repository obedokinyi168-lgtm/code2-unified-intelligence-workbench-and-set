# BOT PROGRAM — Audit and Integration Access Hardening

**Change ID:** BP-SEC-002 | **Date:** 8 December 2026  
**Migration:** audit_access_and_immutability (20261208181139)

## Applied changes
- Scoped SELECT policy on audit_events: users can read events only with audit.read for the event entity; global events require the explicitly global audit.read permission.
- Deny-all authenticated policy on integration_connections. The table has no authenticated table grants, so its metadata remains backend-only pending a narrowly scoped administrative API.
- Database trigger rejects UPDATE and DELETE on audit_events. Audit records are append-only.

## Verification results
- Confirmed audit and integration policies are present in pg_policies.
- Confirmed integration_connections is absent from authenticated table grants.
- Confirmed an authenticated user without role assignments sees zero audit events, entities and documents in the tested RLS smoke test.
- Confirmed attempted audit UPDATE and DELETE were both rejected by the append-only trigger.
- Confirmed the Supabase security advisor returned no lints after hardening.

## Security boundary
No integration credential is stored in the table; secret_reference is only a managed-secret pointer. No anonymous access or user-role assignments were added. Service-role credentials bypass RLS and must remain server-side. Backend code must append audit records and never update/delete them.

## Limitations
These checks are initial smoke tests, not a full penetration test or complete automated authorization suite. Role-grant lifecycle, approval workflows, referral expiration/revocation and backend service authentication remain to be tested.
