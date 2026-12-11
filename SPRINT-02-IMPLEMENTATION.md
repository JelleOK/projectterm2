# Sprint 02 — Living AI Policy & Communication

## Status

**Implementation branch:** `sprint-02/living-ai-policy-communication`
**Stacked pull request target:** `sprint-01/integrated-application-foundation` (PR #1 remains open and unmerged)
**Implementation status:** implemented and locally validated; awaiting team review.
**Data:** synthetic demo content only.
**Remote persistence:** not connected or verified. The current runnable demonstration uses one browser's local storage.

This sprint extends the existing Next.js application. It does not create a second app, add Gemini calls, deploy the app, use real student information, or change the dataset.

## Sprint 01 functionality reused

- Existing Next.js App Router application, responsive Super Intelligence design, role switch and assignment preview.
- Existing permission categories and synthetic writing assignment scenario.
- Existing Supabase baseline tables: profiles, courses, memberships, assignments, policies and policy rules.
- Existing lint, TypeScript, Vitest and Playwright toolchain.

The role selector is still a demonstration control, not authentication. The local demo intentionally shares state only inside one browser profile on one device; it cannot represent private communication across separate users or devices.

## Delivered workflow in this branch

1. Teacher edits the assignment and draft policy in the existing Teacher Portal; can edit/add stable-ID rules, categories, conditions and educational rationale.
2. Teacher publishes a policy snapshot with version, timestamp and responsible teacher. Publishing again creates a new version while retaining previous snapshots.
3. Student sees the latest published assignment and rules, can ask a question with an optional rule reference, sees their own previous questions and teacher responses, and reads published class clarifications.
4. Teacher opens the Communication Hub, filters by response status, reads the exact linked policy/rule, and sends a private response.
5. Teacher separately drafts/edits a class clarification. Publishing requires a saved draft and an explicit confirmation that identifying details were removed. The original question is never copied to the class view.
6. Questions and clarifications retain their policy-version references. Clarifications are labelled when they refer to an earlier version.
7. Local demo state survives a refresh using a single versioned storage record. Existing Sprint 01 assignment edits are migrated forward where fields can safely be reused.

## Architecture and data boundaries

- `PolicyRepository` is the persistence boundary; `LocalStoragePolicyRepository` is the working synthetic demonstration adapter.
- `SupabasePolicyRepository` is prepared for an authenticated development client and expects the migration below. It is not selected by the UI and is not described as working until connected and verified with separate accounts.
- Sprint 02 migration: `supabase/migrations/20261211000100_living_policy_communication.sql`.
- The migration introduces student questions, teacher responses, class clarifications, explicit policy-version/rule links, indexes, RLS policies and immutability/status triggers. It adds an assignment snapshot and stable rule identifier for version-aware reads.
- No migration has been applied to any Supabase project. Review it and test it only against an isolated development project before considering a real pilot.
- The future Advisor context contract is in `lib/policy-context.ts`. It resolves stable assignment, policy, rule and clarification IDs for exactly one selected version; it performs no AI request.

## Security and known limitations

- Local role switching and local storage do **not** provide confidentiality, authentication, authorization, multi-device communication or tamper resistance. Anyone using the same browser profile can inspect or change demo state.
- RLS policies are source-level intent only until the migration is applied and tested with separate student, teacher, unauthenticated and cross-course sessions.
- The Supabase adapter's multi-request policy publication sequence is not transactional. Use a reviewed database RPC/transaction before a pilot; partial failures must be handled.
- Clarification anonymisation is a teacher self-check, not an automatic identity detector. The synthetic prototype cannot guarantee de-identification.
- There is no real account provisioning, course membership workflow, AI advisor, document upload, detector, declaration, submission, review, grading, production deployment, or real user data.
- Do not enter real student questions or course material in this prototype.

## Automated validation

Validation on this branch:

- `pnpm lint` — passed; one existing warning remains in `postcss.config.mjs` about the default export.
- `pnpm typecheck` — passed.
- `pnpm test` — passed (2 test files, 7 tests).
- `pnpm exec playwright test --workers=1` — passed (2 browser tests). The full teacher/student flow covers policy publication, question submission, version-scoped context, private response, separate class clarification, subsequent policy version, refresh persistence and earlier-version applicability. Browser screenshots were saved from the tested flows.
- `pnpm build` — passed after the final UI changes and screenshot capture updates.

The E2E run used the installed Microsoft Edge browser through Playwright because the bundled Playwright Chromium was not present in this environment.

## Pull request and screenshots

Created stacked [PR #2](https://github.com/JelleOK/projectterm2/pull/2) from `sprint-02/living-ai-policy-communication` into `sprint-01/integrated-application-foundation`. PR #1 remains open; neither PR has been merged. The E2E screenshots are checked in at `artifacts/sprint-02/student-policy.png` and `artifacts/sprint-02/teacher-communication-hub.png`. No deployment is claimed; online hosting is outside this sprint.

## Sprint 03 handoff

Use the version-scoped context from `lib/policy-context.ts` as the sole source for the future Advisor. Evaluate rule-grounded answers for allowed, prohibited, ambiguous and missing-policy cases. On uncertainty, cite the controlling rule and escalate to the teacher. Do not infer permission, change policy, grade, or determine misconduct.
