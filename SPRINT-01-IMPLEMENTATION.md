# Sprint 01 — Integrated Application Foundation


## Status and scope


This branch establishes the first local application foundation for Super Intelligence. It provides a synthetic-data prototype of a shared lecturer–student assignment workflow, policy validation, an initial Supabase schema with row-level security, and a small unit test suite.


This is a local demo, not a deployed or production-ready service. Role selection in the UI is only a demo switch; it is not authentication or authorization. The current demo stores its assignment in the browser's local storage, so changes are not shared across browsers or devices. No real student, teacher, course, or assignment data should be entered.


## Run locally


Requirements: Node.js 22 or later and npm.


1. Copy `.env.example to `.env.local.
2. Add the public Supabase URL and anon key only if you are configuring a separate development project. The current local demo does not connect to Supabase.
3. Run `npm install`.
4. Run `npm run dev` and open `http://localhost:3000`.


## Available checks


- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript
- `npm test` — policy-schema unit tests
- `npm run build` — production compilation
- `npm run test:e2e` — Playwright, when a browser is installed and the E2E suite is configured


A CI workflow runs lint, typecheck, unit tests, and build on pull requests and pushes to this branch. No successful local or CI run is claimed until the workflow result is visible.


## Supabase migration


The initial SQL migration is at `supabase/migrations/20261210000100_initial_schema.sql`. It defines profiles, courses, course membership, assignments, versioned AI policies, policy rules, and RLS policies. New profiles default to student. End users have read-only access to their own profile; role changes must be performed through a trusted administrator workflow. Teacher accounts and enrolments are not provisioned by this prototype.


Do not apply the migration to a production or shared live database. First review it as a team, then test on a dedicated development Supabase project, including RLS tests for student, teacher, unauthenticated, and cross-course access. The current UI does not yet use Supabase Auth or database persistence.


## Deliberate exclusions and open decisions


- Gemini and all live AI requests are deferred; there is no AI endpoint or API key in this sprint.
- No AI detector, authorship score, automated misconduct flag, or automated grading is implemented.
- Cloudflare deployment is not configured; platform compatibility and hosting choice remain subject to the team's feasibility decision.
- Data model, account provisioning, consent, retention, privacy review, and teacher/student recruitment need team and supervisor decisions before any real-user pilot.
- The existing M2 planning note mentions a genuine AI request. This sprint brief defers Gemini. Treat the AI request as a later-sprint gate and explicitly reconcile the roadmap before claiming M2 is complete.


## Review checklist


- [ ] CI is green for lint, typecheck, unit tests, and production build.
- [ ] Team reviews the RLS migration and runs role-based database tests on isolated development data.
- [ ] Decide whether to connect Supabase for the next sprint and how trusted teacher-role provisioning works.
- [ ] Reconcile the M2 AI-request criterion with the Gemini deferral.
- [ ] Capture screenshots from a running build for the sprint record.
- [ ] Do not merge until the team has reviewed the branch and checks.
