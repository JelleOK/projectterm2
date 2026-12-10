# Shared student–lecturer user journey

**Status:** proposed for research/prototyping; not validated user research. **Scope:** one written assignment where a lecturer defines task-specific AI rules and students can ask questions, disclose use, submit, and receive contextual human review and learning-focused feedback.

## Journey at a glance

**Teacher configures → student understands → student asks / teacher clarifies → student works and records use → submits → lecturer reviews context → responds → student learns.** Both roles share the assignment context, current policy version and clarifications. AI can explain that approved policy; deterministic controls manage workflow state and required fields. The lecturer makes all assessment decisions.

## Detailed journey

| Stage | Student goal and action | Lecturer goal and action | Touchpoint/output | Friction, risk and design response |
| --- | --- | --- | --- | --- |
| 1. Set up | Understand learning goal, deadline, rubric and permitted AI use. | Identify what students must demonstrate; set allowed, limited or prohibited uses with examples. | Assignment brief, rubric, policy version/date. | Broad rules are hard to apply. Use plain language and concrete examples; do not imply the tool validates institutional policy. |
| 2. Read | Check expectations before beginning. | Preview student view and accessibility. | Short overview plus full policy, criteria, deadline and disclosure expectation. | Long text gets skipped. Keep summary clear, full wording available, tracking transparent and minimal. |
| 3. Ask / clarify | Ask an edge case, e.g. “May I translate my Dutch notes into English with AI and revise the result?” | Answer or approve a clarification to share with the class. | Policy-grounded Q&A cites the relevant rule; shows uncertainty; shared FAQ/clarification updates for all. | AI must not invent permission. If ambiguous or absent, say so and route to teacher. |
| 4. Work | Research, draft and revise; record tool, purpose, contribution and verification if asked. | Remain available; if changing policy, publish an auditable update visible to students. | Work checklist and concise AI-use log. | Over-collection feels like surveillance. Minimise, explain, allow correction, separate self-report from inferred signals. |
| 5. Submit | Check final work, sources and declaration; submit. | Receive work with same rubric and policy context. | Receipt; neutral declaration of tool/use, contribution and verification. “No AI used” is valid. | Avoid a confession tone or implying allowed use is suspicious. |
| 6. Review | Expect a fair review and a chance to explain. | Review work, rubric, disclosure and relevant context; ask only a specific question when needed. | Evidence separated by source: submission, rubric, policy, student statement, optional process context. | No detector score or activity signal proves authorship or intent. No automatic accusation or grade. |
| 7. Respond | Answer, correct factual context, or explain. | Ask neutrally; record response; decide next step under institutional procedure. | Two-way conversation; distinguish formative dialogue from formal process. | Show what is recorded/shared; offer correction route. |
| 8. Feedback | Understand demonstrated learning and how to improve. | Return rubric-linked feedback and next steps. | Feedback tied to criteria/objectives. | AI use must not displace feedback about learning. |
| 9. Close | Know access and data-retention expectations. | Close review under course/institution rules. | Status, feedback and accurate retention information. | Local retention/privacy rules need confirmation; do not claim a student prototype is compliant production software. |

## Role boundaries

| Actor | Owns | Does not own |
| --- | --- | --- |
| Student | Work, accurate self-report, questions and opportunity to correct context. | Setting course policy or deciding what signals prove. |
| Lecturer | Assignment policy, clarification, rubric interpretation, review and assessment decision. | Delegating grades or misconduct findings to AI. |
| AI helper | Explain published rule, cite it, identify ambiguity, route questions. | Create permission, change policy, grade or determine misconduct. |
| Workflow software | State, access, policy version, receipt, required checklist. | Infer intent or silently monitor students. |
| Institution/course team | Applicable integrity, privacy, accessibility, retention and escalation process. | These are not defined by the prototype. |

## MVP acceptance criteria

- Lecturer publishes one assignment policy with concrete allowed/restricted examples.
- Student finds the learning objective and applicable rule.
- Ambiguous question gets a cited rule plus escalation, not invented permission.
- Lecturer publishes a class-wide clarification and students see it.
- Student discloses tool and purpose, contribution and verification, or reports no AI use.
- Lecturer reviews work and context without automated accusation or grade.
- Student sees feedback and can correct process context.
- Team can explain collected data, access and unresolved assumptions.

## Questions to validate

1. Which AI-use decisions are actually confusing in current assignments?
2. Do lecturers prefer individual replies, shared FAQs or both?
3. What evidence supports constructive feedback without surveillance?
4. What disclosure wording is clear and non-punitive?
5. How should policy changes be shown after work begins?
6. Which LMS, language, accessibility, privacy, consent and retention rules apply?
7. Does an existing tool already solve this for intended participants?

## Suggested test

Give participants the fictional rule: “AI may be used for language support, but not to generate the analysis.” Ask whether translating their own notes, rewriting a paragraph, generating an outline or checking grammar is allowed. Observe what they inspect and whether student/lecturer interpretations match. Record confusion before explaining the interface.

## Evidence log

For each test record date, role, scenario, consent, task completion, observed hesitation/errors, de-identified participant wording and resulting design change. Keep raw notes access-controlled; publish only consented, de-identified evidence.
