# Competitor research update — 10 December 2026

**Basis:** review of Super_Intelligence_01_Competitive_Intelligence_V1.3_Referenced.docx and linked vendor/institutional documentation. Desk research only: no product trials, interviews, local licence checks or user testing are claimed.

## Purpose and conclusion

This report should let a reader see who the competitors are, what their documented tools do, where a possible opportunity lies, and how to test differentiation. The strongest candidate is a **version-linked policy-to-action workflow**: assignment AI rules → student question about an ambiguous case → lecturer-approved clarification shared with the cohort → individual disclosure linked to the applicable rule version → contextual human review and student response.

This is a **hypothesis**, not a proven gap, unique feature or demonstrated improvement. Competitors already cover many components, including task-level rules, AI help, acknowledgements, process records, assessment and feedback. The comparison must test the whole chain against the normal LMS workflow, not infer uniqueness from an empty feature cell.

## Competitor landscape

| Competitor / substitute | Documented capabilities | Implication and unresolved question |
| --- | --- | --- |
| **Turnitin Clarity** — closest direct | Teachers enable AI tools per assignment. AI chat supports planning, revision, proofreading and assignment/rubric alignment; the Writing Report exposes writing activity and enabled AI-chat interactions after submission. AI chat supports Dutch; grammar/citation checks have narrower language support. [1–3] | Assignment-grounded AI support and writing/process review already exist. Test whether a local licensed setup also links an ambiguous policy question, lecturer-approved cohort clarification and later student disclosure. |
| **Cadmus** — closest direct | Teachers configure whether GenAI is allowed and add assessment-specific guidance. Students see guidance and a GenAI agreement; analytics can show access to guidance. Cadmus also supports assessment, submission, marking, feedback and learning analytics. [4–7] | Strong overlap in task-level policy, acknowledgement and assessment. Test if students can resolve an ambiguous rule and make a granular declaration (tool, purpose, section, verification, rule version) that the teacher reviews with the clarification. |
| **Grammarly Authorship** — adjacent, student-side | In supported Google Docs, Word and Grammarly surfaces, Authorship can categorize typed, pasted and AI/Grammarly-related text and make shareable reports; detail and access depend on account/configuration. [8–9] | Writing provenance is established, but it does not itself establish permission or understanding. Check editor coverage, tracking settings, data visibility and controls. |
| **GPTZero** — expanding/direct | Educators can create assignments; set No AI, Full AI or Custom AI policies (including “allow with disclosure” by assignment part); review against rubrics; and optionally generate suggested scores/feedback. Writing replay is available when a recording exists; Canvas import can depend on account access. [10–12] | Do not describe GPTZero only as a detector. Test its policy rules, assignment workflow and replay against the specific clarification/disclosure loop. |
| **Copyleaks** — integrity infrastructure | Vendor pages describe AI/text analysis, institutional integrity configuration and integration with major LMS platforms. [13–14] | Reports and integrations are established. A detector/report does not establish whether an individual use was allowed. Verify local student-facing policy, disclosure and feedback setup; public pages do not prove these are absent. |
| **FeedbackFruits AI Practice** — pedagogical | Teacher-configured instructions scaffold student AI conversations; text files may provide context; teachers can monitor conversations and see analytics after submission; peer/tutor feedback can follow. Institutional beta access is required. [15–16] | Guided AI interaction and feedback are not unique categories. Test whether one assignment record links a private policy question, approved public clarification, disclosure and review, and confirm local access. |
| **Brightspace / Canvas** — existing substitute | LMSs provide assignments, discussion, submission and feedback. D2L documents Lumi Chat for Brightspace help and approved content-source search; access depends on configuration/tier. Canvas documents discussions and assignment comments. [17–18,22–23] | A lecturer may assemble a manual policy → FAQ/discussion → declaration → feedback flow. This is the baseline. Any claim that it is inefficient must be measured, not assumed. |

### Local configuration caveat

The course materials use a brightspace.hhs.nl address; V1.3 cites Leiden University's Brightspace page. That Leiden page does not establish this course's configuration. Verify the actual tenant, add-ons, licence and test account with the team or LMS administrator. D2L Lumi is an additional product/configuration and should not be presumed enabled for every Brightspace tenant. [17–18]

## Capability map

**D** documented in reviewed sources; **P** partial/related; **U** unverified (not proof of absence); **T** proposed target, not implemented; **R** research only. Licence, language and configuration may affect availability.

| Capability | Turnitin | Cadmus | Grammarly | GPTZero | Copyleaks | FeedbackFruits | LMS | SI target |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Assignment rules | D | D | U | D | P | D | D | T |
| Assignment-grounded AI help | D | U | U | P | U | D | P | T |
| Student policy question | U | U | U | U | U | P | D (discussion) | T |
| Lecturer-approved, version-linked cohort clarification | U | U | U | U | U | U | P (manual) | T |
| AI acknowledgement/declaration | U | D (agreement) | P (report) | D (policy) | U | U | P (template) | T |
| Declaration tied to specific rule/activity | U | P | U | P | U | U | U | T |
| Writing provenance/replay | D | P | D | D | P | U | U | — |
| AI signals/detection | D* | — | P | D | D | U | P | R |
| Feedback/review | D | D | P | D | P | D | D | T |

U means “not established in this source review,” never “does not exist.” This is a public-documentation map, not a result of hands-on comparison.

## SWOT synthesis (our interpretation)

- **Turnitin:** integrated writing, configurable AI and process report; adoption/licensing and editor fit need checking; may already solve much of assignment-grounded support.
- **Cadmus:** task rules, acknowledgement, assessment and feedback; acknowledgement may not equal detailed activity disclosure; strong overlap could narrow or eliminate the opportunity.
- **Grammarly:** familiar integrations and shareable provenance; supported editors and tracking settings bound evidence; provenance is not policy compliance.
- **GPTZero:** assignments, policy controls, replay and review; access/recording and interpretation need checking; broader educator workflow than “detector” framing suggests.
- **Copyleaks:** integrity analysis and LMS integration; reports cannot decide if use was permitted; could complement rather than replace a policy workflow.
- **FeedbackFruits:** teacher-configured AI activity and feedback; beta access is a constraint; may solve the AI-practice need while leaving cross-step linkage untested.
- **LMS baseline:** existing enrolments, assignments and discussions avoid switching; manual copying or friction is only a hypothesis; it is the most important practical substitute to measure.

## Differentiation hypothesis: Living AI Policy Loop

Working label only, pending team agreement. Use one assignment ID and policy version across the proposed steps:

1. Lecturer records allowed, prohibited or ask-first uses with examples and version/date.
2. Student asks about a real use; helper cites the rule, expresses uncertainty and escalates when needed.
3. Lecturer resolves the case and chooses whether to share a de-identified clarification with the cohort.
4. Student declares tool, purpose, section, contribution and verification against the applicable rule version.
5. Lecturer reviews the rule, clarification and disclosure together and retains judgement.
6. Student can explain or correct the record and receive learning-focused feedback.

Design questions: does a policy edit preserve the historical rule snapshot? Is a private question only shared with teacher approval? Does the helper abstain when the policy is ambiguous? No detector score or hidden process recording should be treated as a verdict. This concept is not implemented or validated.

## Matched scenario and evidence plan

Use the same fictional assignment in the ordinary LMS and at least two available competitors (prioritize Clarity and Cadmus; substitute accessible tools if necessary). A Dutch-speaking student writes notes independently, translates them to English with an AI tool, checks grammar and discloses the help. The policy permits “language support” but does not define translation. Ask whether this is allowed, what must be disclosed and what to do when unsure.

Use synthetic text/identities only. Record date, product version, account/role, licence, configuration, exact steps and evidence. If access is unavailable, log the barrier; do not infer missing functionality.

| Measure | Operational method | Limit |
| --- | --- | --- |
| Policy understanding | Agree correct interpretation with lecturer in advance; score answers, including escalation of ambiguity. | Small samples are formative, not general proof. |
| Traceability | Ask lecturer to retrieve rule version, approved clarification and declaration; record success and elapsed time. | Describes this setup only. |
| Disclosure completeness | Checklist for tool, purpose, section, contribution, verification and rule/version. | Completeness does not prove permissibility. |
| Lecturer effort | Time equivalent tasks; count clicks/context switches, repeated answers and manual copying. | Compare paired workflows; do not infer workload reduction. |
| Student agency | Check whether student can see, correct and respond to the record before a decision; collect short feedback. | Not proof of legal compliance. |
| Adoption/value | Ask students and lecturers which workflow they would use and why; note counterexamples. | Stated preference is not adoption evidence. |

Set success thresholds with the supervisor/team **before** testing. If recruitment permits, interview 3–5 students and 3–5 lecturers; report findings as exploratory. No interviews have yet been conducted.

**Continue:** participant evidence shows recurring ambiguity and a pre-agreed measure improves without unacceptable burden/privacy concerns. **Narrow:** LMS/tools already perform the loop, or users need only a simpler policy helper. **Stop detector-led direction:** unless independent validity and governance support it. Avoid claims of uniqueness, superiority, lower workload, compliance or market leadership.

## Immediate next actions

1. Verify local LMS, add-ons, licence and test access.
2. Agree scenario scoring and success thresholds before the walkthrough.
3. Run the same scenario in the LMS and two accessible products; record direct observations separately from documentation and inference.
4. Interview students/lecturers about real ambiguities, disclosure practice, privacy and repeated-answer burden.
5. Update the evidence ledger and capability map with counterevidence and access gaps; then make a continue/narrow/stop decision.

## Sources (accessed 10 December 2026)

Vendor documentation establishes described capabilities only; it is not independent efficacy evidence.

1. Turnitin, [AI Tools with Turnitin Clarity](https://guides.turnitin.com/hc/en-us/articles/36917529868429-AI-Tools-with-Turnitin-Clarity).
2. Turnitin, [Writing Report](https://guides.turnitin.com/hc/en-us/articles/37195249847053-Introduction-to-Turnitin-Clarity-s-Writing-Report).
3. Turnitin, [Clarity administrator FAQ/licensing](https://guides.turnitin.com/hc/en-us/articles/37670935742989-FAQs-for-administrators-using-Turnitin-Clarity).
4. Cadmus, [Generative AI Declaration](https://support.cadmus.io/generative-ai-declaration).
5. Cadmus, [Teacher Environment](https://support.cadmus.io/teachers/intro-to-cadmus-teacher-environment).
6. Cadmus, [Learning Analytics](https://support.cadmus.io/teachers/learning-analytics-reports).
7. Cadmus, [Product updates](https://support.cadmus.io/updates).
8. Grammarly, [Introducing Authorship](https://support.grammarly.com/hc/en-us/articles/29548735595405-Introducing-Authorship).
9. Grammarly, [Education](https://www.grammarly.com/edu).
10. GPTZero, [Create and grade an assignment](https://support.gptzero.me/articles/2654694997-how-do-i-create-and-grade-an-assignment) (page showed updated one month ago when checked).
11. GPTZero, [Writing Report and Replay](https://gptzero.me/news/gptzero-writing-report).
12. GPTZero, [Authorship](https://gptzero.me/authorship).
13. Copyleaks, [Academic Integrity](https://copyleaks.com/academic-integrity).
14. Copyleaks, [Pricing](https://copyleaks.com/pricing).
15. FeedbackFruits, [AI Practice overview](https://help.feedbackfruits.com/hc/en-us/articles/29174935186962-AI-Practice-Overview) (beta access noted).
16. FeedbackFruits, [AI Practice transparency](https://help.feedbackfruits.com/hc/en-us/articles/29174406640530-Transparency-Note-AI-Practice).
17. Leiden University, [Brightspace](https://teachingsupport.universiteitleiden.nl/tools/brightspace) (institutional documentation; not this course's configuration).
18. D2L, [Lumi Chat, Tutor and Feedback](https://community.d2l.com/brightspace/kb/articles/33416-about-d2l-lumi-chat-tutor-and-feedback).
19. Perkins et al. (2024), [AI Assessment Scale](https://open-publishing.org/journals/index.php/jutlp/article/view/810).
20. Weber-Wulff et al. (2023), [Testing AI-text detection tools](https://doi.org/10.1007/s40979-023-00146-z).
21. Liang et al. (2023), [Detector bias against non-native English writers](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/).
22. Instructure, [Canvas Discussions](https://community.instructure.com/nl/instructure/kb/articles/662749-what-are-discussions).
23. Instructure, [Canvas assignment comments](https://community.instructure.com/en/en/kb/articles/661229-how-do-i-view-assignment-comments-from-my-instructor).

**Evidence status:** reviewed the provided V1.3 and selected official pages; wrote up competitor framing, hypothesis, local-configuration caveat, scenario, measures and gates. Not completed: trials, local LMS/licence inspection, interviews, usability tests, thresholds, or proof of differentiation/effectiveness.
