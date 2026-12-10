# Sprint 01 — Integrated Application Foundation

## Status and scope

This branch establishes the first application foundation for Super Intelligence. It provides a synthetic-data prototype of a shared lecturer–student assignment workflow, policy validation, an initial Supabase schema with row-level security, unit tests, and an end-to-end browser test.

This is a local demo, not a deployed or production-ready service. Role selection in the UI is only a demo switch; it is not authentication or authorization. The current demo stores its assignment in the browser's local storage, so changes are not shared across browsers or devices. No real student, teacher, course, or assignment data should be entered.

## Run the demo locally on Windows

Requirements: Git, Node.js 22 or later, and npm.

Open PowerShell and run:


i) git clone --branch sprint-01/integrated-application-foundation https://github.com/JelleOK/projectterm2.git

ii) cd projectterm2

iii) npm install --no-audit --no-fund --legacy-peer-deps

iv) npm run dev

Then open http://localhost:3000 in your browser. Keep the PowerShell window open while using the demo; press Ctrl+C in that window to stop it. No environment file, Supabase credentials, or Gemini API key is required for the current prototype.

To get the latest changes later, open PowerShell in the cloned projectterm2 folder and run:


git pull origin sprint-01/integrated-application-foundation

Then restart the development server with npm run dev if it is not already running. Next.js applies most code changes automatically while the development server is running.

## Monitor project progress

- Sprint 01 pull request: https://github.com/JelleOK/projectterm2/pull/1 — team discussion, current status, and review.
- Pull request commits: https://github.com/JelleOK/projectterm2/pull/1/commits — see what changed and when.
- Pull request files changed: https://github.com/JelleOK/projectterm2/pull/1/files — inspect the code and documentation added to this sprint.
- GitHub Actions checks: https://github.com/JelleOK/projectterm2/actions — follow automated validation. The workflow runs lint, typecheck, unit tests, Playwright, and a production build on branch pushes and pull requests.

The pull request remains open for team review; it has not been merged. Green checks show that automated checks passed for the commit they tested. Checks for a newer commit may still be running.

## Available checks

- npm run lint — ESLint
- npm run typecheck — TypeScript
- npm test — policy-schema unit tests
- npm run test:e2e — Playwright browser tests (install Chromium first with npx playwright install chromium)
- npm run build — production compilation

GitHub Actions runs these checks automatically.

## Supabase migration

The initial SQL migration is at supabase/migrations/20261210000100_initial_schema.sql. It defines profiles, courses, course membership, assignments, versioned AI policies, policy rules, and RLS policies. New profiles default to student. End users have read-only access to their own profile; role changes must be performed through a trusted administrator workflow. Teacher accounts and enrolments are not provisioned by this prototype.

Do not apply the migration to a production or shared live database. First review it as a team, then test on a dedicated development Supabase project, including RLS tests for student, teacher, unauthenticated, and cross-course access. The current UI does not yet use Supabase Auth or database persistence.

## Deliberate exclusions and open decisions

- Gemini and all live AI requests are deferred; there is no AI endpoint or API key in this sprint.
- No AI detector, authorship score, automated misconduct flag, or automated grading is implemented.
- Cloudflare deployment is not configured; platform compatibility and hosting choice remain subject to the team's feasibility decision.
- Data model, account provisioning, consent, retention, privacy review, and teacher/student recruitment need team and supervisor decisions before any real-user pilot.
- The existing M2 planning note mentions a genuine AI request. This sprint brief defers Gemini. Treat the AI request as a later-sprint gate and explicitly reconcile the roadmap before claiming M2 is complete.

## Review checklist

- [ ] CI is green for lint, typecheck, unit tests, Playwright, and production build.
- [ ] Team reviews the RLS migration and runs role-based database tests on isolated development data.
- [ ] Decide whether to connect Supabase for the next sprint and how trusted teacher-role provisioning works.
- [ ] Reconcile the M2 AI-request criterion with the Gemini deferral.
- [ ] Review the prototype screenshots and behavior as a team.
- [ ] Do not merge until the team has reviewed the branch and checks.
