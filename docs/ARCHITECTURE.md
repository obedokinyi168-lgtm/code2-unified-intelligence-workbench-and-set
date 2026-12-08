# BOT PROGRAM — Initial Architecture Baseline

**Status:** Initial design baseline  
**Implementation status:** Infrastructure provisioned; application architecture not yet selected

## 1. Logical architecture

### Interface layer
The interface through which authorized users interact with the bot. The channel or interface is pending requirements definition.

### Application and orchestration layer
Owns conversation handling, workflow orchestration, business rules, tool selection, validation, and response generation. Business logic should not be embedded in the client interface.

### Identity and authorization layer
Authenticates users and enforces role- and resource-level permissions. Authorization must be enforced server-side and, where data is accessed through Supabase APIs, through tested database policies.

### Data layer
Supabase Postgres is the provisioned data platform. Schema design, data classification, retention rules, backups, and row-level security policies remain pending.

### Integration layer
Connects only to explicitly approved external APIs and services. Credentials must be stored in managed secrets and accessed server-side. Integrations require scoped permissions, timeout handling, error handling, and auditability appropriate to their risk.

### Operations layer
Covers deployment environments, structured logs, error reporting, monitoring, backups, migrations, release controls, and incident response.

## 2. Security baseline

- Never commit `.env` files, API keys, personal access tokens, database passwords, or Supabase service-role keys.
- Treat browser/client environments as public: privileged credentials must remain server-side.
- Apply least privilege to human users, service identities, and integrations.
- Enable row-level security on tables exposed through Supabase APIs and test both permitted and denied access paths.
- Validate and authorize every sensitive operation on the server.
- Minimize collection of personal data; define purpose, retention, and deletion rules before production use.
- Keep development, staging, and production secrets and data separated.
- Record security-relevant events without logging secrets or unnecessary sensitive content.

## 3. Change and quality controls

- Store database changes as ordered SQL migrations.
- Review schema and policy changes before applying them to production.
- Test migrations and authorization behavior in a non-production environment.
- Add automated tests for core workflows, failure paths, and permission boundaries.
- Document material architectural decisions and operational procedures.
- Label each capability accurately as planned, implemented, tested, or deployed.

## 4. Deployment topology

Not selected. The application framework, runtime, hosting provider, CI/CD workflow, and environment topology require an explicit decision after the bot's first use case is defined.

## 5. Current infrastructure facts

- Supabase project: `BOT-PROGRAM`
- Supabase project reference: `dmqncdikbafplzihvmiq`
- Supabase region: `ap-south-1` (Mumbai)
- GitHub default branch: `main`

The existence of the Supabase project does not mean the application is connected or deployed. No production schema, authentication flow, database policies, or application service has been implemented yet.

## 6. Decisions required before implementation

1. Primary purpose and first workflow of the bot.
2. User groups, roles, and access boundaries.
3. Interaction channel(s).
4. Data types, sensitivity, retention, and deletion requirements.
5. Required external integrations and their permissions.
6. Application framework, runtime, and hosting target.
7. Operational requirements: availability, monitoring, backup, and recovery objectives.
