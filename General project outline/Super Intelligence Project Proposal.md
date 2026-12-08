# Super Intelligence Project Proposal

# Super Intelligence Project Proposal

Dec 1, 2026 

## 1. Problem statement

AI has become a certainty within education. Educational institutes need to adapt to students using GenAI to complete or assist with their assignments. Our tool is meant for teachers and institutes to assess their assignments and improve their educational value by assessing how AI can be used to complete them. This tool would improve the educational value for the students which in turn is the end-goal for following an education. Several studies have shown that the use of AI in education has negative effects on general enjoyment of studying and the performance. For instance Abbas, Jam and Khan showed in their 2024 study that generative AI use among university students increased procrastination and memory loss while lowering grade point averages. 

[https://link.springer.com/article/10.1186/s41239-024-00444-7](https://link.springer.com/article/10.1186/s41239-024-00444-7)

## 2. Relation to the SDGs

*Pick one main SDG and, if relevant, one supporting SDG. Name the specific target where you can.*

|  | SDG (number + name) | Target | How your project contributes |
| --- | --- | --- | --- |
| Main SDG | 4 quality education |  | Supporting the development of relevant academic and digital skills through responsible AI integration and learning-focused assessment. |
| Second SDG (optional) |  |  |  |
- **Who benefits?** …

University teachers benefit from more context-aware information when assessing academic assignments. Students benefit from clearer expectations, fairer assessment practices and recognition of responsible AI use.

The project contributes to educational and social sustainability by helping universities adapt their assessment methods to the increasing use of AI without compromising academic integrity or educational quality.

## 3. Feasibility

### Data

- **What data do you need?**
- Human-written academic texts.
- AI-generated academic texts.
- Academic texts created with different levels of AI assistance.
- University AI policies and assignment guidelines.
- Assignment-specific learning objectives.
- Teacher and student opinions regarding AI use.
- Results from existing AI detection tools.

- **Where does it come from?** (open dataset, API, own collection, partner)The data comes from open dataset and surveys.

We will investigate publicly available datasets, create our own controlled text samples, collect publicly available university guidelines and conduct interviews with university teachers and students.

We aim to collect approximately 60–100 academic text samples with known writing processes and different levels of AI assistance.

- **Privacy:** does it contain personal data? How will you anonymise, store and get consent? Ensures anonymization and transparency regarding text processing.

We will primarily use synthetic, publicly licensed or voluntarily contributed anonymised texts. Participants will provide informed consent before interviews or testing. Personal information will be removed, and confidential documents will not be published on GitHub or transferred to external AI services without appropriate authorisation.

### Skills

| Skill needed | Already in the team (who) | Still to learn (who, how) |
| --- | --- | --- |
| Research and data collection | Data Research (All Students) | Structured dataset selection and quality assessment |
| Python and data analysis | Data Analysis (All Students, but Jelle in particular) | Basic Python knowledge / meaning, visualisation and evaluation metrics |
| AI and natural language processing | Basic AI knowledge (All students) | AI integration, structured prompting and evaluation |
| Prototype development | to be determined |  |
| User research and ethics | to be determined |  |

### Scope

- **In scope:** …
- **Explicitly out of scope:** …

### Risks

| Risk | Likelihood (low/medium/high) | Impact (low/medium/high) | What you will do about it |
| --- | --- | --- | --- |
| AI detectors may produce false positives or miss AI-written text. The tool should show uncertainty and treat its score as a prompt for human review—not proof. | Medium | High | Avoid definitive verdicts and assist human decision making |
| Submitted documents may contain private or sensitive information. The team should investigate how documents and results would be stored, accessed, and deleted. | High | High | Anonymize submissions entirely and provide students with a clear dashboard showing exactly how their data is processed and deleted |
| Different Teachers have different expectations | High | medium | Adding functionalities that are teacher specific |
| Existing products offer similar functionality, so making ours Unique | high | medium | Conduct competitor research and focus on learning objectives and contextual assessment |

## 4. Users and stakeholders

*List your primary users first, then other stakeholders (people affected by or influencing the project).*

| Who | Role (user / stakeholder) | What they need | How you will find out |
| --- | --- | --- | --- |
| Teachers | User and stakeholder | Their wishes need to be used as basis for the tool. | Interviews and online research |
| Educational institutes | User and stakeholder | The goals of the educational institutes need to be in line with the goals of our tool. | Interviews and online research |
| Students | Stakeholder | The students are the people who benefit from the tool. Their education level gets improved eventhough it might feel as a limiting factor at first. | Look at general performance before and after implementing the tool |
| Government | Stakeholder | The goverment is the one that should mandate that educational institutes have some fair use AI-policy which should be tied to maximizing educational value. | Look at the results of the tool and see whether they need to change the mandates for educational bodies. |

**Research methods you will use** (tick and add a short plan):

- [x]  Interviews — Interview approximately 5–8 university teachers and 5–10 students during Weeks 13–14 to investigate their experiences, needs and concerns.
- [x]  Stakeholder map Identify the relationships and interests of teachers, students, universities and examination boards.
- [x]  Personas Develop teacher personas representing restrictive, moderate and encouraging attitudes towards AI use, based on interview finding
- [x]  Empathy map  Investigate the frustrations, expectations and concerns teachers experience when assessing academic work involving AI

## 5. Why AI

*AI would support teachers in reviewing assignment design—not decide whether a student has cheated.*

- **The non-AI alternative would be:** Teachers manually review assignments against learning objectives and rubrics, and try completing them themselves to see where AI could help.
- **Why that falls short:** This takes time and can vary between teachers. It is also difficult to systematically compare how different prompts and levels of AI assistance affect whether an assignment demonstrates the intended skills.
- **What AI adds:** Language-processing tools can analyze assignment instructions, generate examples of possible AI-assisted responses, and flag tasks or criteria that may not require students to demonstrate the intended learning. Teachers review and validate these findings.
- **Type of AI / technique you expect to use:** Natural language processing with a large language model to analyze assignment text and generate test examples, guided by a structured rubric. Use it as decision support, not as an AI detector or an automated verdict.

## 6. Ethical considerations

*A first draft is fine; this does not have to be complete yet.*

| Possible harm | How it could happen in your project | How you will limit it |
| --- | --- | --- |
| Bias | Certain writing styles or language backgrounds may be incorrectly associated with AI use. | Test different writing styles and investigate differences in false-positive rates. |
| Privacy | Academic assignments may contain personal or confidential information. | Anonymise data, obtain consent and minimise data collection and retention. |
| Misinformation | AI may generate inaccurate explanations or unsupported assessments. | Link feedback to available evidence and require human verification. |
| Exclusion | International students or students with different language abilities may be disadvantaged. | Include diverse text samples and avoid using language proficiency as evidence of AI use |
| Other: |  |  |

## 7. Collaboration

### Roles

| Team member | Role | Main responsibilities |
| --- | --- | --- |
| Sofiia  | Project leader  | Coordinate the project plan, facilitate team communication, track progress and deadlines, and ensure the work aligns with the project goals. |
| Jelle | Ai Coding & Technical | Development, AI implementation, backend development, prototype functionality and technical testing |
| Quinten | Data Research | Dataset collection, quality assessment, exploratory data analysis, competitor research and interpretation of results |

### Agreements

- **Weekly rhythm** (meetings: when, where, how long): On Tuesdays from 13:00 - 15:00 and on Fridays during the class hours.
- **Communication** (channels, expected response time): Zoom meetings, response time approximately 1 hour.
- **Decision-making** (how you decide, what happens if you disagree): Discuss options as a team and aim for consensus. If someone disagrees, compare the options against the project goals and learning objectives; if someone still cannot agree, ask the course supervisor for guidance.
- **If someone misses a deadline or meeting:** Let the team know as soon as possible and agree on a revised plan, support, or redistribution of urgent tasks. If the delay affects the project timeline, update the plan together and inform the course supervisor when needed.

## 8. Plan

- **First version**:
    - Large dataset
    - Prototypes of the tool
    - Research to show why the tool is needed
- **First vesion delivered by Monday of week 16 (4 January)**
- **Final version delivered by Monday of week 18 (18 January)**

### Next three weeks

| Week | Steps | Who | Done when |
| --- | --- | --- | --- |
| Week 13/14 | Competitor research, teacher interviews, dataset collection and problem definition |  | Initial research findings, stakeholder needs and project requirements are documented. |
| Week 14/15 | Data quality assessment, exploratory analysis, interface design and AI implementation |  | An initial dataset and early prototype are available for supervisor feedback |
| Week 15 | Integrate the main features, evaluate AI-generated feedback and conduct initial usability tests |  | A functional prototype and preliminary evaluation result |