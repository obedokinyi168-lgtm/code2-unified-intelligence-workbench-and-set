# BOT PROGRAM — Audit and Integration Access Hardening

**Change ID:** BP-SEC-002 | **Date:** 8 December 2026

## Applied changes
- Scoped SELECT policy for audit_events: users can read events only with audit.read for the event entity; global events require global audit.read.
- Deny-all authenticated policy on integration_connections. These rows remain backend-only pending a narrowly scoped administrative API.
- Trigger rejects UPDATE and DELETE on audit_events. Audit records are append-only.

## Security boundary
No integration credential is stored in the table; secret_reference is a managed-secret pointer only. No anonymous access or user-role assignments were added. Service-role credentials bypass RLS and must remain server-side. Backend code must append audit records and never update/delete them.

## Verification
Recheck pg_policies, grants, RLS and Supabase security advisor. Test unauthenticated and unassigned-user denial. Verify audit UPDATE/DELETE rejection in a controlled transaction.
