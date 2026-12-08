# BOT PROGRAM

BOT PROGRAM is the project workspace for designing, building, testing, and operating the bot application.

## Current infrastructure

- Supabase project: `BOT-PROGRAM`
- Supabase project reference: `dmqncdikbafplzihvmiq`
- Supabase region: Mumbai (`ap-south-1`)
- GitHub repository: `obedokinyi168-lgtm/code2-unified-intelligence-workbench-and-set`
- Default branch: `main`

The Supabase project is provisioned and healthy. Application schema, authentication, row-level security policies, and deployment configuration are not yet implemented.

## Engineering principles

1. Keep credentials, tokens, database passwords, and service-role keys out of source control.
2. Apply least-privilege access to users, services, and integrations.
3. Enable and test row-level security for data exposed through Supabase APIs.
4. Track database changes as reviewed, version-controlled migrations.
5. Separate development, staging, and production configuration.
6. Test authorization and data handling before deployment.
7. Distinguish planned, implemented, tested, and deployed capabilities in project records.
8. Keep BOT PROGRAM logically and operationally separate from other projects unless an integration is explicitly approved.

## Initial build sequence

1. Define the bot's purpose, users, and core workflows.
2. Select the application runtime, framework, and hosting target.
3. Design the data model and authorization boundaries.
4. Implement and test Supabase migrations and row-level security.
5. Build the bot application and approved integrations.
6. Add automated tests, monitoring, and deployment controls.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the initial architecture baseline and [docs/DECISIONS.md](docs/DECISIONS.md) for decisions and open questions.
