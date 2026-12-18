# Shared student–lecturer user journey — V1.1

**Status:** future-state design hypothesis for research and prototyping; not validated user research and not a working application.  
**Updated:** 10 December 2026  
**Scope:** one lecturer, one higher-education course and one written assignment. This version separates the student journey, lecturer journey and backstage service blueprint. It refines the proposed journey in Research Document 02 and aligns it with the Week 14 competitor review.

## Purpose and design question

**Research question:** How might a course make assignment-specific AI expectations understandable, resolve uncertain cases consistently, and support a fair student declaration and lecturer review?

The candidate workflow links assignment rules, a student question, lecturer clarification, a student’s activity-level disclosure, human review and learning-focused feedback. Similar components exist in current products. Treating the linked workflow as a differentiator remains a hypothesis until compared with the actual LMS workflow and tested with students and lecturers.

A journey map follows one actor and scenario. Because student and lecturer goals differ, this document has separate maps; the service blueprint then shows the operational link between them. The current-state section records assumptions to investigate, not findings about what users think or feel. [1]

## Evidence labels

- **Documented context:** The supplied project documents propose assignment-specific AI rules, private questions, teacher-approved cohort clarifications, a declaration and human review. They do not prove local needs or product performance. [2–3]
- **Assumption to test:** Students may find broad rules difficult to apply to edge cases; lecturers may repeat clarifications or struggle to connect declarations to the applicable rule.
- **Not collected:** No interviews, observed journeys, usability sessions or local LMS/license checks are represented here as complete.

## Scenario and policy for the concept test

A student is preparing a 1,500-word English essay. The lecturer’s assignment policy says:

- Brainstorming and grammar correction are allowed.
- AI must not generate the essay’s substantive analysis.
- Translation of the student’s independently written Dutch notes is not specified.
- Students must disclose AI-supported activities and explain how they checked the output.

The unresolved translation case is deliberately used to test whether the system distinguishes “the policy permits this” from “the policy does not say.” The intended system response to ambiguity is to cite the relevant rule, say what remains unresolved, and route the question to the lecturer. It must not invent permission. The lecturer decides whether to approve translation under stated conditions and whether to publish a de-identified clarification for the cohort.

This policy is synthetic and illustrative. The course team must validate any real assignment wording and intended interpretation before using it with participants.

## Current-state journey — hypotheses to investigate

| Moment | Student may do | Lecturer may do | Hypothesis / evidence needed |
| --- | --- | --- | --- |
| Before writing | Read the assignment and interpret broad AI rules. | Publish an assignment brief, rubric and course policy in the LMS. | Which rule wording causes real uncertainty? Observe the current course materials and ask for examples. |
| During writing | Search the LMS, ask a peer/lecturer, or make a judgement independently. | Answer questions through existing channels; possibly repeat an answer. | Which channels are actually used? Do answers get reused? Do students avoid asking? These are questions, not established pains. |
| At submission | Submit the work and any required declaration. | Review the submission, rubric and any declaration. | What information is available at the point of review? Is the applicable policy version clear? |
| After submission | Read feedback and respond if invited. | Explain the assessment and close the review under course procedure. | Can students understand or correct the context used in the review? What retention rules apply? |

Do not add an emotional curve, quotations, or “pain points” to this current-state map until gathered from participants. Journey maps should ground actual mindsets in research and distinguish anticipated scenarios from observed ones. [1]

## Future-state student journey

| Phase and student goal | Student action | System response / touchpoint | Information handled | Failure path / design requirement |
| --- | --- | --- | --- | --- |
| 1. Understand | Find the task, learning goal, deadline, rubric and AI rules before starting. | Show a short plain-language summary, full rule text, examples and policy version/date. | Assignment instructions; no process telemetry required. | If a rule is missing or unclear, mark it as unresolved rather than imply a default permission. Provide accessible, readable content. |
| 2. Ask | Ask whether translating independently written notes is allowed. | Retrieve relevant rule(s), cite rule ID/version and distinguish stated permission from missing detail. | Question text and rule context; explain who can see it before sending. | If ambiguous, abstain from a yes/no answer and offer a private question to the lecturer. Do not share it with classmates automatically. |
| 3. Receive clarification | See the lecturer’s answer and understand its scope. | Deliver the private reply; if lecturer approves, publish a de-identified clarification to the cohort with scope, date and policy version. | Clarification and visibility choice; retain only according to confirmed course policy. | If no answer arrives by the needed time, show “awaiting lecturer” and a safe next step. Do not convert silence into permission. |
| 4. Work and record | Use permitted tools and keep track of relevant AI-supported activities. | Provide a neutral, editable declaration form when useful; let the student record tool, purpose, assignment section, contribution and checking. | Student self-report only; explain why each field is needed and who can view it. | Do not require prompts, full chat histories or continuous editor tracking in the core concept. Let student correct the draft declaration. |
| 5. Check and submit | Review work, sources and declaration, then submit. | Show missing required fields without an integrity score; attach the exact policy/clarification snapshot applicable at submission and issue a receipt. | Submission, declaration, rule/clarification versions and timestamp. | A policy update must not silently rewrite an earlier snapshot. “No AI used” must be a neutral valid option. |
| 6. Understand review | See a request for clarification or receive feedback. | Present the lecturer’s question, cited context and response route. | Only relevant evidence, with source labels (student statement, policy, submitted work, optional evidence). | No AI score or absence of a declaration establishes actual use or misconduct. The student can add context or correct factual errors. |
| 7. Learn and close | Understand feedback and know what happens to the record. | Show rubric-linked feedback, current review status, contact/escalation route and confirmed data-access/retention information. | Minimum record needed for course workflow under rules set by the institution. | Do not promise deletion dates, compliance or rights until institution/course requirements are verified. |

## Future-state lecturer journey

| Phase and lecturer goal | Lecturer action | System response / touchpoint | Failure path / design requirement |
| --- | --- | --- | --- |
| 1. Prepare | State learning objectives and what AI use each activity permits. | Provide rule fields for allowed, restricted and ask-first activities; record owner, version and effective date. | The interface helps communicate a policy; it does not certify that policy as institutionally valid. |
| 2. Publish | Check how students see the task and rules. | Preview student view and the required declaration fields. | If a rule is changed after work begins, require a new version and explain who is affected. |
| 3. Resolve | Review a question that policy cannot settle. | Show the question with relevant rule text; let lecturer answer privately and choose whether to publish a de-identified, scoped clarification. | Lecturer approval is required before cohort publication. If the answer changes the rule itself, create a policy version rather than treat it as an informal FAQ. |
| 4. Review | Assess the submitted work against learning objectives and rubric. | Bring together the submission, applicable policy snapshot, clarification and student declaration; label each source separately. | Do not rank, accuse or grade from AI-generated signals. Allow lecturer to request more context in neutral language. |
| 5. Respond | Hear the student’s explanation and make an accountable decision. | Preserve the question, response and correction as distinct records; return the decision to the lecturer. | Any formal integrity process follows the institution’s procedure outside the prototype. AI cannot decide it. |
| 6. Give feedback and improve | Return learning-focused feedback and update future instructions. | Link feedback to rubric criteria; let lecturer revise a future policy version without altering completed snapshots. | Do not conflate an AI-use declaration with the quality or authorship of learning. |

## Service blueprint — shared workflow and backstage needs

| Student-facing action | Lecturer-facing action | Visible system behavior | Backstage rule / support process | Evidence to retain in concept |
| --- | --- | --- | --- | --- |
| Reads policy v1 and asks a private question. | Receives an escalated, rule-linked question. | Shows exact cited rule and “needs lecturer clarification.” | Access control separates private questions from cohort content. | Question, rule ID/version, status and visibility choice. |
| Sees answer; optionally finds public clarification. | Approves, scopes and de-identifies a class clarification. | Publishes only after explicit lecturer approval. | Clarification references the rule version and effective scope/date. | Approved clarification text, approver, audience and version. |
| Records activities and edits declaration. | Sets required fields and examples before assignment opens. | Saves a student-editable draft; explains each field. | Data minimization; access and retention settings must be confirmed with institution. | Final submitted declaration, not unnecessary prompt logs. |
| Submits assignment and declaration. | Receives a contextual review packet. | Freezes applicable rule and clarification snapshot; confirms receipt. | Version history is append-only for submitted snapshots. | Assignment ID, policy/clarification version, declaration and timestamp. |
| Responds to a lecturer question. | Reviews explanation and returns feedback. | Labels sources; supports correction and two-way communication. | Assessment and any formal procedure remain under lecturer/institution control. | Question, response, correction and released feedback. |

## Decision rights and boundaries

| Actor | Owns | The concept must not allow |
| --- | --- | --- |
| Student | Their submitted work, self-report, questions and correction/explanation. | Treating a draft declaration as a confession or hiding the evidence used in a review. |
| Lecturer | Assignment rules, clarification, rubric interpretation, assessment and next step. | Silent policy changes or delegating final judgement to AI. |
| AI helper | Explain approved published rules, cite them, state uncertainty and route questions. | Creating permissions, changing policy, grading or determining misconduct. |
| Workflow software | Required fields, access states, version snapshots, receipts and reminders. | Inferring intent, silently monitoring editors or converting a signal into a verdict. |
| Institution/course team | Applicable policy, accessibility, privacy, retention and escalation requirements. | Assuming this student prototype defines or satisfies those requirements. |

A human-centred approach and protection of learner data are relevant design constraints in UNESCO’s guidance; they do not establish that this product is needed or compliant. Assignment-specific AI permission levels are informed by the AI Assessment Scale, while activity-level fields and version linkage here are our design proposal. [4–5]

## MVP acceptance criteria

Use these as observable prototype criteria, not claims of efficacy:

1. Lecturer can publish one synthetic assignment with explicit rule text, examples, owner and version/date.
2. Student can find the applicable rule before acting and can identify the difference between permitted use and unspecified use.
3. For the translation scenario, the helper cites the rule, says translation is unspecified, and offers escalation; it does not answer “allowed” without lecturer approval.
4. A private question is not visible to classmates unless the lecturer explicitly approves a de-identified clarification for a stated audience.
5. A student can make and correct a neutral declaration containing only agreed fields, or state that no AI was used.
6. Submission retains the applicable policy and clarification snapshot; a later policy edit does not alter it.
7. Lecturer can review the submission, policy snapshot and declaration with each source distinguished; no automated misconduct decision or grade is produced.
8. Student can see the relevant review context, add an explanation or correction, and receive feedback linked to learning criteria.
9. The team can explain what data the concept collects, who can access it, and which local governance questions remain unanswered.

## Validation plan

### Discovery before showing the concept

Interview students and lecturers separately about a recent written assignment: what rules they used, a confusing AI-use example, where they asked for help, what reply they received, what was disclosed and what happened during assessment. Ask permission before recording; avoid leading with the proposed tool. If the team gets only a few participants, describe the results as exploratory and avoid generalizing.

### Matched walkthrough

Use the same translation scenario in (a) the current LMS instructions/discussion/declaration workflow, (b) two accessible competitor products if licensed, and (c) the proposed prototype. Record configuration and access barriers. Do not use student work or personal data; use synthetic text and identities.

| Measure | Operational definition | Compare / report |
| --- | --- | --- |
| Rule comprehension | Before any explanation, participant classifies the synthetic examples as allowed, prohibited or unclear and explains when they would ask. A lecturer-approved answer key is set in advance. | Correct decisions and unsafe assumptions per scenario; report counts and examples. |
| Clarification reuse | A second synthetic student finds the approved answer without access to the private thread. | Completion, time, and whether the clarification’s scope/version is understood. |
| Declaration completeness | Checklist: tool, purpose, assignment section, contribution, verification and rule/version, as agreed to be necessary. | Present/missing fields; also note fields participants consider intrusive or unclear. |
| Lecturer review effort | Time the same review task; count steps, context switches and repeated answers. | Paired workflow observations. Do not infer workload reduction from opinions alone. |
| Agency and correction | Student locates relevant evidence and can explain or correct a mock record before lecturer decision. | Task completion, errors and participant feedback; not proof of legal fairness. |
| Accessibility and comprehension | Check keyboard navigation, readable language, screen-reader/zoom use where feasible, and Dutch/English policy comprehension. | Report barriers observed; include people with different access needs in later testing. |

Agree any numerical success thresholds with the supervisor before testing. The initial prototype test can establish whether the interaction works in the chosen scenario; it cannot establish market uniqueness, broad efficacy or legal compliance.

## Open questions for the team

- Which actual course policy and assignment will anchor the next iteration, and who can approve its interpretation?
- What is the smallest disclosure record lecturers need for feedback, and which fields can be removed?
- What happens when the lecturer is unavailable or a public clarification is challenged?
- Who can see private questions, drafts, final declarations and records after grading?
- Which LMS integrations, languages, accessibility requirements and retention rules apply locally?
- Does an available competitor or ordinary LMS setup already provide the same end-to-end outcome?

## Sources

1. Wang, H.-H. & Gibbons, S. (2026). [Journey Mapping 101](https://www.nngroup.com/articles/journey-mapping-101/). Nielsen Norman Group. Supports one actor/scenario per map, research-grounded mindsets, and the distinction between journey map and service blueprint.
2. Super Intelligence (2026). *Product Vision V0.9*. Internal project baseline; proposed seven-phase journey and illustrative mockups, not user-validated evidence.
3. Super Intelligence (2026). *Competitive Intelligence V1.3* and [Week 14 competitor research update](../Research/Competitor%20Research%20Update%20-%20Week%2014.md). Internal project hypotheses and reviewed competitor capabilities.
4. Miao, F. & Holmes, W. (2023; page updated 16 Jan 2026). [Guidance for generative AI in education and research](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research). UNESCO.
5. Perkins, M., Roe, J. & Furze, L. (2025). [Reimagining the Artificial Intelligence Assessment Scale: A refined framework for educational assessment](https://open-publishing.org/journals/index.php/jutlp/article/view/1707). *Journal of University Teaching and Learning Practice, 22*(7). Activity-level disclosure and version linkage in this document are our adaptation, not a feature specified by the scale.
6. Turnitin. [AI Tools with Turnitin Clarity](https://guides.turnitin.com/hc/en-us/articles/36917529868429-AI-Tools-with-Turnitin-Clarity). Official product documentation; configuration-dependent assignment AI support.
7. Cadmus. [Generative AI Declaration](https://support.cadmus.io/generative-ai-declaration). Official product documentation; task instructions, student agreement and access analytics.

**Evidence status:** This is a revised proposed journey, not evidence that users have these needs or that a prototype passes the criteria. Next update should replace assumptions with consented participant observations, local configuration evidence and matched-workflow findings.
