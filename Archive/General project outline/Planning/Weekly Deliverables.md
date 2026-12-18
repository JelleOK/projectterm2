# Weekly deliverables and milestones — Weeks 11–20

**Planning status:** team plan; planned outputs are not evidence of completion or approval.  
**Last revised:** 10 December 2026  
**Project direction:** one connected student–lecturer workflow for responsible AI use in a written assignment.  
**Course source:** supplied group and individual project criteria; verify changed dates or instructions with the course page and supervisor.

This roadmap combines the course checkpoints with the team's proposed artefact plan. It clarifies required outputs, dependencies and completion evidence. The scope is bounded to one course, one lecturer, one written assignment and synthetic prototype data unless the supervisor and institution approve otherwise.

## How to use this roadmap

- **Must** = needed for a course checkpoint or minimum coherent project outcome.
- **Should** = strongly supports quality or validation; do it when time and access permit.
- **Stretch / conditional** = only after Must work is safe and complete, and if data rights, access and time allow.
- Every deliverable has a **completion check**; a file existing is not proof that its claims are valid.
- Agree owners and dates as a team in GitHub Projects or the weekly page; this plan does not assign individual work unilaterally.
- Record actual status in [Weekly Progress](../Weekly%20Progress/) with links to evidence, decisions, feedback and blockers.
- Distinguish course requirements, proposed product behavior, assumptions, observed evidence and supervisor approval.

## Week-by-week plan

### Week 11 — Frame the project

**Dates:** use the course calendar. **Focus:** define the problem and prepare a reviewable project plan.

| Priority | Deliverable | Completion check |
| --- | --- | --- |
| Must | Draft plan: problem context, target users, SDG 4 connection, why AI is necessary, initial scope, risks and research approach. | Dated draft is reviewable; supervisor questions are explicit. |
| Must | Individual learning goals and team coordination plan. | Each member records their own goals and evidence location; team agreement is recorded. |

**Gate:** do not call the direction approved until supervisor feedback/approval is recorded.

### Week 12 — Submit and pitch the plan

**Dates:** criteria list Thu 27 November 2026; verify in course platform. **Focus:** document approval of the project direction.

| Priority | Deliverable | Completion check |
| --- | --- | --- |
| Must | Final 2–4 page project plan and 5-minute pitch. | Submitted copy and pitch are saved; supervisor response and required changes are recorded. |
| Must | AI rationale and boundaries. | Explain AI's essential role in policy-grounded guidance; lecturer retains assessment and integrity decisions. |

**Gate:** if the plan is not approved, record the unresolved decision and adjust later scope before claiming approval.

### Week 13 — Empathize and prepare discovery

**Focus:** prepare evidence collection before presenting a solution.

| Priority | Deliverable | Completion check |
| --- | --- | --- |
| Must | Stakeholder map, interview/consent plan and separate student/lecturer interview guides. | Questions are neutral, privacy-conscious and suitable for separate interviews. |
| Should | Desk research on the problem, course policy context and competitor capabilities. | Claims link to dated sources and are labelled fact, interpretation or hypothesis. |
| Must | Mid-term preparation if scheduled in Week 13. | Findings, early concept and feedback questions are ready; assumptions are not presented as findings. |

### Week 14 — Research and project foundation

**Dates:** course Week 14 is 7–13 December; planned checkpoint Friday 11 December 2026. **Objective:** establish an evidence-informed working direction and prepare the team workspace. This week does **not** by itself validate user needs.

| ID / priority | Deliverable | Completion check | Depends on |
| --- | --- | --- | --- |
| A01 — Must | Competitive intelligence: comparison, competitor-specific SWOTs and candidate differentiators. | Source-backed comparison distinguishes documented capabilities, unknown local configuration and hypotheses. Differentiation remains unproven until matched testing. | Source access |
| A02 — Must | Student–lecturer user journey and service blueprint. | Separate actor journeys, system responses, boundaries, edge cases and test criteria; assumptions labelled. | Existing concept documents |
| A03 — Must | Development roadmap Weeks 11–20. | Outputs, dependencies, gates, priorities and evidence checks are visible in this document. | Course criteria and team capacity |
| A04 — Must | Shared project workspace. | Repository map and weekly evidence locations are clear; team members can access workspace. | Team access |
| A05 — Must | Technical architecture decision. | Diagram and decision notes cover data flow, access boundaries, AI call, storage and known risks; unverified choices marked provisional. | Product scope and privacy questions |

**Milestone M1 — Working direction and foundation:** the repository contains the current scope, research/design baselines, open decisions and a roadmap. Any claim of user validation or supervisor approval is backed by dated evidence.

### Week 15 — Validate needs and establish the application foundation

**Dates:** 14–18 December 2026. **Objective:** gather initial evidence and prove the technical foundation with synthetic data.

| ID / priority | Deliverable | Completion check | Depends on |
| --- | --- | --- | --- |
| A06 — Must | User research with students and lecturers; target 3–5 of each if recruitment, consent and time permit. | Keep de-identified notes; report actual sample, method, findings, limitations and design changes. If access fails, document barrier; do not invent findings. | Approval, recruitment and consent |
| A07 — Should | Competitor validation with the same assignment scenario in at least two accessible products. | Record product/version/configuration, access barriers, task results and comparable observations; public claims are not local trial evidence. | Licences/accounts and test script |
| A08 — Must | Application foundation: landing page, teacher portal and student portal shell. | Runs locally; core pages are navigable and ready for a basic walkthrough. | Repository, Node.js and agreed stack |
| A09 — Must | Database and authentication foundation. | Migrations and synthetic teacher/student accounts work; role separation and unauthorized access are checked. | Supabase project and schema |
| A10 — Must | Dataset/source decision and reconstruction plan. | Provenance, licence/rights, permitted use, quality checks and decision (use / replace / no classifier) recorded before use. | Candidate sources and access |
| A11 — Must | First genuine Gemini API connection test with synthetic assignment data. | Local request returns a bounded response; key is outside source control; errors and limitations recorded. | API access, secret handling |

**Milestone M2 — Foundation demonstrated:** local app runs; synthetic test users authenticate with role boundaries; a genuine AI request succeeds; dataset decision and unresolved risks are documented. Do not claim production readiness.

### Christmas period — optional development buffer

**Dates:** 19 December 2026–3 January 2027. Optional work only, by team agreement; no mandatory team milestones or assumed availability. Possible tasks: interface refinement, dataset/source review, migrations and AI integration. Record actual work in the appropriate weekly page.

### Week 16 — Connect the student and lecturer workflow

**Dates:** 4–8 January 2027. **Objective:** complete the smallest end-to-end assignment workflow before optional intelligence.

| ID / priority | Deliverable | Completion check | Depends on |
| --- | --- | --- | --- |
| A12 — Must | Assignment management. | Teacher creates one assignment, states learning objectives and publishes explicit AI-use rules. | A08, A09 |
| A13 — Must | Communication hub. | Student submits private question; teacher responds; student retrieves response in own session. | A09, role checks |
| A14 — Must | Versioned AI policy and clarifications. | Policy has owner/version/effective date; edits create new version; cohort clarification needs teacher approval and defined visibility. | A12, schema |
| A15 — Must | Responsible AI advisor. | In synthetic scenario, cites rule, distinguishes allowed/prohibited/unspecified and routes ambiguity to teacher; never invents permission. | A11, A14, answer rubric |
| A16 — Must | Student AI-use passport / declaration. | Student edits only agreed, necessary activity fields, or states no AI was used. No continuous monitoring or mandatory full prompt history. | A12, A14, data-minimization decision |
| A17 — Must | Submission and readiness. | Student submits work/declaration; required fields checked; receipt preserves applicable policy/clarification snapshot. | A09, A14, A16, storage |
| A18 — Should | Exploratory data analysis. | Reproducible notebook reports provenance, size, distributions, missingness, duplicates and limitations; no unsupported generalizations. | A10 |

**Milestone M3 — Connected workflow demonstrated:** using synthetic identities and one synthetic assignment, student can find rules, ask and receive clarification, record use and submit; lecturer can configure rules and review context. Label any simulated step.

### Week 17 — Review, evaluate and test

**Dates:** 11–15 January 2027. **Objective:** test the connected lifecycle and improve it using evidence.

| ID / priority | Deliverable | Completion check | Depends on |
| --- | --- | --- | --- |
| A19 — Must | Policy–declaration alignment view. | Deterministic rules compare self-reported activities with applicable policy and show matches / needs review / unknown with reasons; no authorship or misconduct score. | A14, A16, A17 |
| A20 — Should | Teacher intelligence report. | Shows submission, declaration, policy version and uncertainties with source labels; lecturer inspects details and remains decision-maker. | A17, A19 |
| A21 — Should | Knowledge-verification questions. | Questions grounded in submitted learning objectives/text and reviewed by lecturer; no misconduct inference. | A12, controlled AI |
| A22 — Should | Student response and feedback. | Student responds to lecturer and receives learning-focused, rubric-linked feedback. | A20, A21 |
| A23 — Must | AI advisor evaluation on 40 synthetic policy questions. | Predefined expected outcomes cover permitted, prohibited, ambiguous and missing-policy cases; report by category, unsafe answers, abstentions, examples and limitations. | A15, answer key |
| A24 — Stretch / conditional | Experimental human-versus-AI text classifier. | Proceed only if rights, provenance, quality, leakage controls and supervisor scope are acceptable. Report split, metrics, errors and limits; never use score as evidence about an individual. Otherwise record no-go. | A10, data/ethics gate |
| A25 — Must | Student and lecturer walkthroughs. | Synthetic tasks/data; report participant count, consent, task completion, observed issues and changes. If no participants, say so and label team heuristic review separately. | Working prototype, recruitment |
| A26 — Must | Technical and security checks. | Build/core workflow pass; role-based unauthorized access, persistence, validation and error paths checked and recorded. | A08–A17 |

**Milestone M4 — Tested assignment lifecycle:** demonstrate and evidence the core lifecycle from teacher policy setup to student submission and human review. AI makes no grades, authorship claims or misconduct decisions. Classifier is not a gate.

### Week 18 — Final product and research delivery

**Dates:** 18–22 January 2027; final group presentation Friday 22 January. **Objective:** deliver a stable, research-informed prototype and complete group and individual evidence.

| ID / priority | Deliverable | Completion check | Depends on |
| --- | --- | --- | --- |
| A27 — Must | Final application / MVP. | Agreed Must workflow is stable for live/recorded demo; known defects and simulated components disclosed. | M3, M4 fixes |
| A28 — Must | Demonstration/deployment package. | Deploy only if hosting compatibility, access control and security checks pass; otherwise rehearse local demo. | A26, hosting gate |
| A29 — Must | Final technical/testing report. | Build, functionality, security and usability checks, failures, fixes and limitations have reproducible evidence. | A26, A25 |
| A30 — Must | Final data/research report. | Dataset choice/no-go, provenance, EDA and classifier results only if valid; limitations stated. | A10, A18, conditional A24 |
| A31 — Must | SDG 4 and ethical evaluation. | Connect educational contribution, AI role, privacy/minimization, fairness, explainability, human oversight and open governance questions to evidence. | A06, A25, research |
| A32 — Must | Final presentation and demonstration. | Covers problem evidence, alternatives, decisions, AI contribution, evaluation, limitations and next steps in course format. | A01–A31 |
| A33 — Must | Individual portfolio evidence. | Each member records contribution, learning goals/log, AI disclosure and supporting evidence. | Weekly records |

**Milestone M5 — Final delivery:** by Friday 22 January, final product and Design Thinking evidence are in GitHub; team can demonstrate the agreed workflow and explain evidence, AI role, decisions, evaluation and limitations. This replaces the incomplete original ending and does not imply educational efficacy or market uniqueness without evidence.

**Separate individual deadline:** supplied criteria list individual report/video (maximum 8 minutes) due Monday 18 January 2027 at 23:59, before the group presentation. Each member must check and meet the course-platform instructions for their submission.

### Week 19 — Grading and reflection

| Priority | Deliverable | Completion check |
| --- | --- | --- |
| Must | Preserve released grading/feedback and record learning points. | Do not anticipate or report a grade before it is released. |
| Should | Retrospective and portfolio completion. | Each member links their own contribution to evidence and learning goals. |

### Week 20 — Resit or close-out

| Priority | Deliverable | Completion check |
| --- | --- | --- |
| Conditional Must | Resit preparation/submission if required. | Supplied criteria list Monday 1 February 2027 at 23:59; verify exact requirements and route in course platform. |
| Otherwise Should | Close-out and archive. | Final repo state, limitations, ownership and retrospective documented. |

## Milestone gates and critical path

1. **M1 — Working direction and foundation (Week 14):** scope, source-backed research/design baseline, open questions and workspace are navigable.
2. **M2 — Application foundation (Week 15):** local app, synthetic role accounts, successful AI connection and documented dataset decision.
3. **M3 — Connected workflow (Week 16):** teacher policy → student question/clarification → declaration → submission works in the agreed test scenario.
4. **M4 — Evidence and quality (Week 17):** core workflow checks, advisor evaluation and walkthroughs recorded; defects prioritized and addressed.
5. **M5 — Final delivery (Week 18):** demo, repository evidence and academic/individual deliverables ready by their separate deadlines.

**Critical path:** agreed scenario/policy → role/schema foundation → assignment and policy versioning → communication/advisor → declaration and submission snapshot → alignment/review → testing and fixes → demo/report. Start interviews, dataset-rights review, hosting compatibility and privacy questions early because these can narrow later work.

## Technical baseline and validation decisions

The team's supplied stack is the working baseline, not a guarantee of implementation or compatibility.

| Area | Working choice | Validation / boundary |
| --- | --- | --- |
| Development / AI-assisted coding | Cursor or VS Code; Codex | Agree team practice; handle secrets safely. |
| Version control / project management | GitHub repository (visibility currently Public; confirm required access level before adding non-public materials); GitHub Projects | All members have access; use weekly evidence pages. |
| Web app / frontend / language / styling | Next.js, React, TypeScript, Tailwind CSS | Confirm routes and deployment constraints early. |
| Backend | Next.js server functions | Provider keys remain server-side; validate requests. |
| Database / authentication / files | Supabase PostgreSQL, Supabase Auth, Supabase Storage | Test row-level security and access using synthetic data; confirm retention assumptions. |
| Generative AI | Gemini API | Evaluate grounding, ambiguity, unsafe outputs and failures; no autonomous assessment. |
| Data analysis / research | Python, pandas, Jupyter Notebook, Matplotlib | Use only documented, permitted datasets. |
| Machine learning | scikit-learn | Experimental/conditional; not a core MVP dependency. |
| Unit / end-to-end testing | Vitest / Playwright | Define core scenarios and record results. |
| Hosting | Cloudflare Workers subject to compatibility testing; local Node.js fallback | No deploy until runtime compatibility and security are verified. |
| Documentation | Word / Google Drive; Markdown in GitHub for versioned project evidence | Link related evidence instead of duplicating untracked copies. |

## Risk, scope and change control

- **Schedule pressure:** protect Must work; defer Should and Stretch before reducing consent, security, testing or course evidence.
- **User access:** interview numbers are targets, not findings. Record recruitment status, sample and limits.
- **Dataset rights/quality:** no-go on classification is acceptable if documented; core product must not depend on it.
- **AI reliability:** cite policy evidence, abstain on ambiguity, test prohibited/missing cases and preserve human decisions.
- **Privacy/security:** use synthetic identities/content by default; minimize data; never commit secrets or identifiable participant notes.
- **Deployment:** Cloudflare remains provisional until checked; local demo is fallback.
- **Differentiation:** treat USPs as hypotheses until compared with local LMS, accessible competitors and user evidence.
- **Changes:** record decision, reason, impact, approver if needed and revised evidence plan in the current weekly page.

## Weekly page definition of done

Every [Weekly Progress](../Weekly%20Progress/) page records: (1) planned output and team-agreed owner; (2) actual work and artifact/commit links; (3) evidence, sources and limitations—or “none yet”; (4) status **not started / in progress / done / blocked**; (5) decisions, rationale, feedback and open questions; (6) contributions and AI use/checking/disclosure per course rules; (7) next actions with agreed owner/date.

A milestone is complete only when its completion checks and evidence are linked. A plan, interview guide, prototype, synthetic evaluation or desk-research document is not a user finding, user test or supervisor approval.

## Individual requirements — separate from group outputs

Supplied individual criteria require three approved learning goals, weekly learning log, attributable contribution evidence and AI disclosure, plus individual report/video (maximum 8 minutes). Report/video due Monday 18 January 2027 at 23:59; grading Week 19; listed resit deadline Monday 1 February 2027 at 23:59. Each member maintains their own evidence and verifies current course-platform instructions.

## Course criteria crosswalk

- **Group knock-outs:** supervisor-approved plan; final product and Design Thinking documentation in group GitHub; AI essential to the solution.
- **Scored group criteria:** creativity, commitment, justification, explainability and AI impact.
- **Individual criteria:** approved learning goals, learning log, own contribution/AI disclosure and report/video.
- **Course checkpoints:** Week 11 draft; Week 12 plan and pitch; Week 13 or 14 mid-term; Weeks 15–17 build/test/improve; Friday Week 18 final presentation; Week 19 grading; Week 20 resit if needed.
- **Evidence pages:** [Weeks 11–20](../Weekly%20Progress/).
