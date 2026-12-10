// Single source for the Phase-I report. build.js turns it into DOCX and Markdown.
// Inline markup: **bold**, *italic*, `code`, _{sub}, ^{sup}, [@key] citations.

const team = [
    { name: "Utkarsh Gupta", enr: "0801EE231109" },
    { name: "Yash Dwivedi", enr: "0801EE231118" },
    { name: "Ayush Malviya", enr: "0801EE231024" },
];
const supervisors = [
    { name: "Dr. Arun Parakh", desig: "Associate Professor", role: "Supervisor" },
    { name: "Prof. Sheela Singh Saini", desig: "Assistant Professor", role: "Co-Supervisor" },
];

const meta = {
    title: "FEEDBACK ASSESSMENT & SOLUTION TOOL (FAST)",
    subtitle: "A Novel Closed-Loop Institutional Evaluation and Action Tracking System with Attendance-Weighted Credibility and Real-Time Sentiment Analysis",
    shortTitle: "Feedback Assessment & Solution Tool (FAST)",
    phase: "Phase-I Major Project Report",
    degree: "Bachelor of Technology",
    branch: "Electrical Engineering",
    department: "Department of Electrical Engineering",
    institute: "SHRI G.S. INSTITUTE OF TECHNOLOGY AND SCIENCE, INDORE (M.P.)",
    instituteShort: "S.G.S.I.T.S., Indore",
    session: "2026–2027",
    batch: "E11",
    hod: { name: "Dr. Shailendra Kumar Sharma", desig: "Professor and Head of Department" },
    dean: { name: "Prof. Rakesh Khare", desig: "Dean (Academics, Research & Skill Development - ARSD)" },
    teprec: [
        { name: "Member 1, TEPREC", desig: "Member, Project Evaluation Committee" },
        { name: "Member 2, TEPREC", desig: "Member, Project Evaluation Committee" },
    ],
    // front pages aligned for Phase-I submission
    declarationDate: "14/12/2026",
    team, supervisors,
};

const abstract = [
    "Student feedback is a required input to continuous quality improvement under outcome-based education, and accreditation frameworks expect a department to show how feedback leads to action. In many departments, feedback is collected on paper or through isolated forms: results sit in static spreadsheets, students never see what happened to their suggestions, and uncontextualized aggregate scores lack traceability back to departmental action.",
    "This report presents Phase-I of FAST (Feedback Assessment & Solution Tool), an integrated course feedback and closed-loop action system designed for the Department of Electrical Engineering, SGSITS Indore. Treating academic feedback as a control loop, the evaluation form acts as the sensor, faculty and the Head of Department act as the controller, and published advisories and syllabus interventions close the loop.",
    "The Phase-I deliverable is a dependency-free browser application implemented in HTML, CSS and JavaScript and embedded inside an authentic SGSITS–MPOnline ERP portal shell. A demo login bar supports four roles—Student (Ayush Malviya), two faculty project guides (Dr. Arun Parakh and Prof. Sheela Singh Saini), and Head of Department (Dr. Shailendra Kumar Sharma)—alongside locked non-FAST legacy ERP links. Students evaluate three active VII-Semester Electrical Engineering courses (EE42602T, EE42703T, EE42498P, with an optional lab/project rating for EE42498P), save recoverable drafts, inspect a deterministic negation-aware keyword preview (skipping uppercase FAST), and receive a persistent printable receipt stored under localStorage. Faculty Insights strips student identifiers and provides an interactive Equations (3.2)–(3.4) Credibility Simulator plus Notice Board advisories, while the HoD desk closes flagged Action Taken Report items back to the Student Notice Board. Nineteen automated Edge checks, including eleven keyword phrases and simulator benchmarks, passed on the final build.",
    "Features requiring live institutional deployment are explicitly marked as proposed for Phase-II: server-side authentication and duplicate enforcement across devices, anonymised response tables with salted SHA-256 entitlements, minimum group-size suppression, empirical validation of credibility weighting, and evaluated sentiment classification.",
];

const symbols = [
    ["A_{i}", "Attendance percentage of student i in a course (0–100)"],
    ["C_{i}", "Continuous-evaluation completion index of student i (0–1)"],
    ["α_{i}", "Attendance coefficient of student i (proposed model)"],
    ["w_{i}", "Credibility weight of student i (proposed model)"],
    ["w_{min}", "Minimum weight given to any eligible response (0.01)"],
    ["R_{i,m}", "Rating given by student i to question m (1–5)"],
    ["R̄_{m}", "Weighted mean rating for question m"],
    ["S", "Teaching score of one submission: mean of its four ratings"],
    ["N", "Number of submitted responses"],
    ["r(t), c(t), e(t), u(t)", "Reference, output, error and control signals of a feedback loop"],
];

const abbreviations = [
    ["API", "Application Programming Interface"], ["ATR", "Action Taken Report"], ["CO", "Course Outcome"],
    ["CQI", "Continuous Quality Improvement"], ["CSS", "Cascading Style Sheets"], ["DDL", "Data Definition Language"],
    ["EE", "Electrical Engineering"], ["HoD", "Head of the Department"], ["HTML", "HyperText Markup Language"],
    ["HTTPS", "Hypertext Transfer Protocol Secure"], ["JSON", "JavaScript Object Notation"], ["LMS", "Learning Management System"],
    ["NAAC", "National Assessment and Accreditation Council"], ["NBA", "National Board of Accreditation"],
    ["NLP", "Natural Language Processing"], ["OBE", "Outcome-Based Education"], ["PO", "Programme Outcome"],
    ["REST", "Representational State Transfer"], ["RGPV", "Rajiv Gandhi Proudyogiki Vishwavidyalaya"],
    ["SET", "Student Evaluation of Teaching"], ["SGSITS", "Shri Govindram Seksaria Institute of Technology and Science"],
    ["SHA", "Secure Hash Algorithm"], ["SQL", "Structured Query Language"],
    ["TEPREC", "Thesis and Project Evaluation Review Committee"], ["VADER", "Valence Aware Dictionary and sEntiment Reasoner"],
    ["WCAG", "Web Content Accessibility Guidelines"],
];

const chapters = [
    {
        title: "Introduction",
        blocks: [
            { h2: "1.1 Background" },
            { p: "Engineering institutions in India are moving from content-based teaching to outcome-based education (OBE). Accreditation by the National Board of Accreditation (NBA) asks a programme to show how course outcomes are measured and how the results lead to improvement [@nba]. Student feedback on teaching is one of the indirect inputs to that process." },
            { p: "The Department of Electrical Engineering at Shri G. S. Institute of Technology and Science (SGSITS), Indore, an autonomous institute affiliated to Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal, offers undergraduate and postgraduate programmes. Like most departments, it needs a feedback process that collects useful responses, summarises them quickly and records the actions taken on them." },
            { h2: "1.2 Motivation" },
            { p: "The usual feedback process has five weaknesses that motivated this project:" },
            {
                ol: [
                    "**Open loop.** Feedback is collected once per semester on paper or through a general online form. Results end in a spreadsheet, and students rarely learn whether their comments were read or acted on.",
                    "**Late benefit.** End-of-term feedback can only help the next batch. Students who give the feedback see no benefit, which lowers response quality and response rates [@nulty].",
                    "**No context for ratings.** Every response carries equal weight regardless of how much of the course the student attended. Faculty often question ratings from students who attended few classes. Whether such ratings are actually biased is an open question that needs data [@marsh, @centra].",
                    "**One-way communication.** Students rate teachers, but faculty have no structured way to reply to the class about prerequisites or preparation.",
                    "**Manual reporting.** Coordinators compile ratings and write action reports by hand for accreditation visits, which takes time and can introduce errors.",
                ]
            },
            { h2: "1.3 Problem Statement" },
            { p: "To design a closed-loop course feedback system for the Department of Electrical Engineering, SGSITS Indore, and to build a working Phase-I demonstration of its student-facing workflow: course selection, structured ratings, optional comments, drafts, a stable submission receipt and a summary of the stored results. The design should also specify, for Phase-II, how sign-in, server storage, credibility weighting, comment analysis and action tracking would be added." },
            { h2: "1.4 Objectives" },
            { p: "The objectives of Phase-I were:" },
            {
                ol: [
                    "Build a responsive, accessible browser demonstration of course feedback for three sample Electrical Engineering courses.",
                    "Collect four teaching ratings on a 1–5 scale, an optional laboratory rating for the lab course, and an optional comment.",
                    "Save drafts and submissions so that they survive a page reload, and prevent a second submission for the same course in the same browser.",
                    "Issue a receipt with a stable reference after submission and show a summary computed from the stored ratings.",
                    "Show a simple keyword preview of comments, without claiming the accuracy of a trained model.",
                    "Specify the Phase-II design, including the proposed attendance-weighted credibility index, and evaluate that index analytically.",
                ]
            },
            { h2: "1.5 Closed-Loop Analogy" },
            { p: "The project borrows its framing from feedback control, a core subject in Electrical Engineering. In an open-loop system the output is never measured, so disturbances go uncorrected. In a closed-loop system a sensor measures the output, the error from the reference is computed, and a controller acts to reduce the error. Figure 1.1 maps these blocks onto course feedback." },
            { fig: { file: "fig_closed_loop.png", n: "1.1", caption: "Closed-loop view of course feedback", width: 5.6 } },
            {
                ul: [
                    "**Plant:** course delivery, including lectures and laboratory sessions.",
                    "**Sensor:** the FAST feedback form, which records ratings and comments.",
                    "**Error:** the gap between the expected and the reported teaching quality.",
                    "**Controller:** faculty and the Head of Department, who decide on actions.",
                    "**Feedback path:** reporting the actions back to students, which Phase-II would add.",
                ]
            },
            { p: "The analogy is a design aid, not a quantitative model: the department sets the reference, and the signals are human judgements rather than measured physical quantities." },
            { h2: "1.6 Scope and Limitations of Phase-I" },
            { h3: "1.6.1 Implemented in Phase-I" },
            {
                ul: [
                    "An SGSITS–MPOnline ERP portal shell built in plain HTML, CSS and JavaScript with no build step, framework or external runtime dependencies.",
                    "A role-switched ERP login gate supporting Student (Ayush Malviya, 0801EE231024), Faculty Guides (Dr. Arun Parakh, Prof. Sheela Singh Saini) and HoD (Dr. Shailendra Kumar Sharma), alongside cleanly locked legacy ERP sidebar links.",
                    "Three active VII-Semester Electrical Engineering courses in FAST—EE42602T Electrical and Hybrid Vehicles; EE42703T Smart Grid: Structure, Monitoring & Control; EE42498P Major Project Phase I (Lab & Viva)—plus read-only semester curriculum summaries on the Student Dashboard.",
                    "Four required teaching ratings using accessible 1–5 segmented controls, an optional Lab & Viva rating for EE42498P, an optional comment (up to 1,000 characters), a review flag, recoverable drafts, deterministic `FAST-<course>-<time>` receipts and a Reset Demo dialog.",
                    "A negation-aware keyword preview (`Positive`, `Constructive`, `Mixed`, or `No matching terms`) handling explicit negations within two preceding tokens and skipping uppercase `FAST`.",
                    "UI prototypes for Faculty Insights (stripping student identifiers, with an interactive Equations (3.2)–(3.4) Credibility Simulator over illustrative baseline cohorts) and a shared ERP Notice Board where Faculty advisories and HoD Action Taken Report (ATR) updates close back to the Student portal.",
                ]
            },
            { h3: "1.6.2 Not implemented in Phase-I (proposed)" },
            {
                ul: [
                    "Live institutional Single Sign-On, MPOnline student database verification, server-side storage and cross-device duplicate enforcement.",
                    "Cryptographic token anonymisation (salted hashing), restricted human moderation queues, minimum respondent thresholds and audit logs.",
                    "Empirical pilot testing of credibility weighting against real class data and formal precision/recall evaluation of an ML sentiment classifier on consented multilingual comments.",
                ]
            },
            { p: "Because all Phase-I persistence lives inside one browser via `localStorage` and uses illustrative demo profiles/cohorts, it is intended for workflow validation and demonstration—never for real confidential student grading or live grievance intake." },
            { h2: "1.7 Organisation of the Report" },
            { p: "Chapter 2 reviews research on student evaluation of teaching and existing feedback tools. Chapter 3 states the requirements and the proposed models. Chapter 4 describes the Phase-I design and the proposed Phase-II architecture. Chapter 5 describes the implementation of the demo. Chapter 6 reports the checks that were run and discusses the results. Chapter 7 concludes and sets out the Phase-II plan." },
        ],
    },
    {
        title: "Literature Review",
        blocks: [
            { h2: "2.1 Student Evaluation of Teaching" },
            { p: "Student evaluation of teaching (SET) has been studied for decades. Marsh showed that well-designed rating forms measure several distinct dimensions of teaching and can be reliable, while also discussing possible biases [@marsh]. Meta-analyses of multisection courses found a moderate positive relation between student ratings and student achievement [@cohen, @feldman]. Centra examined whether teachers who give higher grades or less work receive higher ratings and found the effect smaller than often assumed [@centra]." },
            { p: "Moving SET from paper to the web lowered cost and sped up reporting, but response rates for online surveys are usually lower than for supervised paper surveys, which raises questions about how representative the results are [@nulty]." },
            { h2: "2.2 Existing Feedback Tools" },
            { p: "Departments generally use one of three kinds of tool:" },
            {
                ol: [
                    "**General survey tools** such as Google Forms or Microsoft Forms. They are free and quick to set up, but they are not linked to course enrolment, do not separate eligibility from anonymity, and offer no workflow for actions.",
                    "**Learning management system (LMS) surveys** such as those in Moodle. They know which students are enrolled, but feedback is a secondary feature, and they do not track actions in the form Indian accreditation reports require.",
                    "**Commercial course-evaluation systems.** They offer detailed reporting but require paid subscriptions and external hosting, which may not suit a government-aided institute.",
                ]
            },
            { h2: "2.3 Comparison" },
            { p: "Table 2.1 compares these approaches with the FAST Phase-I demo and with the features proposed for Phase-II." },
            {
                table: {
                    n: "2.1", title: "Comparison of feedback approaches",
                    head: ["Feature", "Paper forms", "Online form", "LMS survey", "FAST Phase-I demo", "FAST proposed (Phase-II)"],
                    widths: [1.8, 1.2, 1.5, 1.5, 1.6, 1.7],
                    rows: [
                        ["Results available", "Weeks", "At once", "At once", "At once, one browser", "At once, department-wide"],
                        ["Linked to enrolment", "No", "No", "Yes", "Simulated ERP persona (local)", "Yes (verified SSO)"],
                        ["One response per student", "Manual", "Optional, needs login", "Yes", "Per browser origin", "Yes, enforced on server"],
                        ["Comment analysis", "None", "None", "None", "Negation-aware keyword preview", "Evaluated classifier, human review"],
                        ["Credibility weighting", "No", "No", "No", "Interactive simulator only", "Proposed, to be validated"],
                        ["Action tracking (ATR)", "Manual", "Manual", "Manual", "Local Notice Board / ATR UI", "Yes (audit-logged)"],
                        ["Cost", "Printing", "Free", "Part of LMS", "Free", "In-house hosting"],
                    ],
                }
            },
            { h2: "2.4 Text Analysis of Student Comments" },
            { p: "Written comments often explain the reasons behind ratings, but reading every comment by hand is slow. A systematic mapping study by Kastrati et al. reviewed sentiment analysis of student feedback using natural language processing and deep learning, and noted the need for domain-specific datasets and evaluation [@kastrati]. Lexicon-based tools such as VADER assign sentiment using a rated word list plus rules for negation, intensifiers and punctuation [@vader]. VADER was developed and validated on social-media text, so its accuracy on Indian student feedback, including Hindi or mixed-language comments, would need to be measured before it is relied on." },
            { p: "The Phase-I keyword preview in FAST is much simpler than VADER. It evaluates tokenized English text against curated positive and improvement sets with explicit two-word negation checks while skipping uppercase `FAST`. It demonstrates deterministic client previews without claiming ML classification accuracy." },
            { h2: "2.5 Research Gaps" },
            {
                ol: [
                    "**Response context.** Common tools treat all responses alike. Whether and how attendance should affect the weight of a response has not been tested for this department.",
                    "**Action tracking.** Common tools stop at charts. They do not record who will act on a finding, by when, and whether the action helped.",
                    "**Two-way communication.** Common tools do not let faculty reply to a class about preparation or prerequisites.",
                ]
            },
            { p: "FAST is designed to address these gaps in stages. Phase-I demonstrates the end-to-end ERP portal UI—student forms, faculty credibility simulation and Notice Board ATR tracking—in one browser; Phase-II adds server persistence, pilot weighting validation and departmental workflow governance." },
        ],
    },
    {
        title: "Requirements and Proposed Models",
        blocks: [
            { h2: "3.1 Functional Requirements" },
            { p: "Table 3.1 lists the functional requirements and shows which are met by the Phase-I demo." },
            {
                table: {
                    n: "3.1", title: "Functional requirements and Phase-I status",
                    head: ["ID", "Requirement", "Phase-I status"],
                    widths: [0.7, 4.3, 1.8],
                    rows: [
                        ["FR-1", "List the courses open for feedback and show each course's status.", "Implemented (sample courses)"],
                        ["FR-2", "Collect four required teaching ratings on a 1–5 scale with clear labels.", "Implemented"],
                        ["FR-3", "Collect an optional laboratory/project rating for practical courses.", "Implemented (EE42498P)"],
                        ["FR-4", "Accept an optional comment and show a preview of its tone.", "Implemented (negation preview)"],
                        ["FR-5", "Save a draft and resume it later.", "Implemented (same browser)"],
                        ["FR-6", "Accept one submission per student per course and issue a stable receipt.", "Partly: one per course per browser"],
                        ["FR-7", "Summarise submissions: count, mean scores and review marks.", "Implemented (Student & Faculty views)"],
                        ["FR-8", "Authenticate users and verify eligibility for each survey.", "UI demo gate; server auth Proposed"],
                        ["FR-9", "Compute an attendance-weighted index alongside the raw mean.", "Simulator UI; validation Proposed"],
                        ["FR-10", "Route flagged comments to a restricted human review.", "HoD ATR table UI; queue Proposed"],
                        ["FR-11", "Record actions taken, with owner, due date and outcome, for ATR reports.", "Local Notice Board UI; DB Proposed"],
                        ["FR-12", "Let faculty publish advisories to a class.", "Local Notice Board UI; push Proposed"],
                    ],
                }
            },
            { h2: "3.2 Non-Functional Requirements" },
            {
                ul: [
                    "**NFR-1 Usability and accessibility:** every control has a visible label, rating groups are keyboard operable, status messages are announced to screen readers, and the layout works at a width of 320 CSS pixels [@wcag].",
                    "**NFR-2 No external dependencies:** the demo runs from a local web server without internet access, fonts or libraries from a CDN.",
                    "**NFR-3 Data honesty:** the interface must not claim that data was sent, stored centrally or kept anonymous when it was not.",
                    "**NFR-4 Privacy (Phase-II):** identity and eligibility must be kept separate from feedback content, results must only be shown for groups above a minimum size, and access to comments must be restricted by role [@owasp].",
                ]
            },
            { h2: "3.3 Teaching Score Used in Phase-I" },
            { p: "For each submission the demo computes a teaching score as the mean of its four ratings:" },
            { eq: { n: "3.1", text: "S = (R_{clarity} + R_{pace} + R_{practice} + R_{support}) / 4", tex: String.raw`S = \frac{R_{\mathrm{clarity}} + R_{\mathrm{pace}} + R_{\mathrm{practice}} + R_{\mathrm{support}}}{4}` } },
            { p: "The course score is the score of that course's submission, and the overall average is the mean of the submission scores. The optional lab rating is shown on the receipt but is not included in S." },
            { h2: "3.4 Proposed Attendance-Weighted Credibility Index" },
            { p: "This section specifies the analytical weighting model intended for Phase-II validation. While the Phase-I Faculty Insights view includes an interactive browser simulator demonstrating these equations over synthetic presets, the model rests on an assumption that has not yet been tested on live departmental surveys: that responses from students with very low attendance are less informative about teaching. A student may also stop attending *because* the teaching is poor, in which case down-weighting their response would hide a real problem. The index is therefore reported next to the raw mean, never in place of it, pending formal validation and departmental approval." },
            { p: "For student i in a course, let A_{i} be the attendance percentage and C_{i} the share of continuous-evaluation work submitted (0 to 1). The attendance coefficient is:" },
            { eq: { n: "3.2", text: "α_{i} = 1 for A_{i} ≥ 75;   α_{i} = A_{i} / 75 for 50 ≤ A_{i} < 75;   α_{i} = (2/3)(A_{i} / 50)^{2} for A_{i} < 50", tex: String.raw`\alpha_i = \begin{cases} 1, & A_i \ge 75 \\ A_i/75, & 50 \le A_i < 75 \\ \tfrac{2}{3}\left(A_i/50\right)^2, & A_i < 50 \end{cases}` } },
            { p: "The three pieces meet at A_{i} = 75 (α = 1) and A_{i} = 50 (α = 2/3), so α_{i} is continuous. The credibility weight combines attendance and coursework, with a small floor so that every eligible response counts and the denominator in Equation (3.4) can never be zero:" },
            { eq: { n: "3.3", text: "w_{i} = max( w_{min},  α_{i} × (0.70 + 0.30 × C_{i}) ),   w_{min} = 0.01", tex: String.raw`w_i = \max\left(w_{\min},\; \alpha_i\,(0.70 + 0.30\,C_i)\right), \qquad w_{\min} = 0.01` } },
            { eq: { n: "3.4", text: "R̄_{m} = Σ (w_{i} × R_{i,m}) / Σ w_{i}", tex: String.raw`\bar{R}_m = \frac{\sum_{i=1}^{N} w_i\, R_{i,m}}{\sum_{i=1}^{N} w_i}` } },
            { fig: { file: "fig_weight_curve.png", n: "3.1", caption: "Proposed credibility weight against attendance", width: 5.2 } },
            {
                table: {
                    n: "3.2", title: "Proposed weights at selected attendance values",
                    head: ["Attendance A (%)", "α", "w when C = 0", "w when C = 1"],
                    widths: [1.8, 1.4, 1.8, 1.8],
                    rows: [
                        ["75 to 100", "1.000", "0.700", "1.000"],
                        ["65", "0.867", "0.607", "0.867"],
                        ["50", "0.667", "0.467", "0.667"],
                        ["40", "0.427", "0.299", "0.427"],
                        ["25", "0.167", "0.117", "0.167"],
                        ["10", "0.027", "0.019", "0.027"],
                        ["0", "0.000", "0.010 (floor)", "0.010 (floor)"],
                    ],
                }
            },
            { p: "Worked example: in a class of 60, suppose 55 students with 85 % attendance rate a question 5 and 5 students with 10 % attendance rate it 1, all with C = 1. The raw mean is (55 × 5 + 5 × 1) / 60 = 4.67. With w = 1 for the first group and w = 0.027 for the second, the weighted mean is (275 + 0.133) / (55 + 0.133) = 4.99. The example shows the arithmetic of the model only. It does not show that the low-attendance ratings were wrong." },
            { h2: "3.5 Proposed Closed-Loop Information Flow" },
            {
                ol: [
                    "**Forward path (students to department):** ratings, lab ratings and comments.",
                    "**Reverse path (faculty to class):** advisories on preparation and prerequisites.",
                    "**Closing the loop (department to students):** published actions, for example extra tutorial sessions or repaired lab equipment, followed by a later survey to check whether the action helped.",
                ]
            },
            { h2: "3.6 Proposed Anonymity and Receipt Model" },
            { p: "Phase-II needs both one response per eligible student and anonymity of the feedback content. The proposed approach keeps them in separate records. An entitlement record says that a student may respond to a given survey and whether they have done so. The response record holds the ratings and comment with no student identifier. The receipt reference is a random value issued when the response is accepted." },
            { p: "A salted SHA-256 hash of the enrolment number [@fips] could be used as the entitlement key, but a hash alone does not make data anonymous: anyone who holds the salt can recompute the hash for every enrolment number. Access to the salt, the entitlement table and small-group results therefore has to be restricted as well." },
            { p: "The Phase-I demo uses a simpler reference of the form `FAST-<course>-<time>`, built from the course code and the submission time in base 36. It is stable for that browser but is not secret and is not a cryptographic token." },
        ],
    },
    {
        title: "System Design",
        blocks: [
            { h2: "4.1 Phase-I Architecture" },
            { p: "The Phase-I demo is a static web page. All logic runs in the browser, and the only storage is the browser's local storage [@whatwg]. Figure 4.1 shows the three source files and how they interact." },
            { fig: { file: "fig_client_arch.png", n: "4.1", caption: "Phase-I client-side architecture", width: 5.6 } },
            {
                ul: [
                    "`index.html` (517 lines) implements the SGSITS–MPOnline ERP login gate, role-adapted ERP topbar and sidebar, Student Dashboard, Student FAST view, Faculty Insights and Credibility Simulator, HoD ATR Desk, Notice Board panel, and native `<dialog>` elements for receipts and demo reset.",
                    "`style.css` (1,132 lines) defines the MPOnline dark-charcoal/lime palette, locked legacy menu states, segmented 1–5 rating pills, print rules for receipts and summaries, and responsive reflow down to 320 px.",
                    "`app.js` (1,198 lines) centralises ERP personas, VII-Semester EE courses and presets in a `CONFIG` object, validates stored records, evaluates the negation-aware keyword preview and Equations (3.2)–(3.4) simulator, and coordinates closed-loop advisories and ATR updates.",
                ]
            },
            { h2: "4.2 Record States" },
            { p: "Each active course (`EE42602T`, `EE42703T` and `EE42498P`) has at most one stored evaluation record per browser. Figure 4.2 shows the three states and the transitions between them." },
            { fig: { file: "fig_states.png", n: "4.2", caption: "States of a course feedback record in the demo", width: 5.6 } },
            { p: "A draft may have missing ratings. A submission must have all four teaching ratings, enforced via required `radiogroup` controls. Once a course is submitted, its button switches to View Receipt instead of reopening the form, preventing duplicate writes in the same browser until Reset Demo clears storage." },
            { h2: "4.3 Local Data Model" },
            { p: "Evaluations are stored as JSON strings under `fast-demo-v1:<course code>`, while the signed-in ERP persona, faculty advisories and HoD ATR actions use `fast-erp-session-v1`, `fast-demo-v1:advisories` and `fast-demo-v1:atr`. Table 4.1 lists the feedback fields. On load, every record is parsed defensively; malformed JSON displays a recovery banner and allows Reset / Clear Saved Data without crashing." },
            {
                table: {
                    n: "4.1", title: "Fields of a stored feedback record",
                    head: ["Field", "Type", "Rule"],
                    widths: [1.5, 1.6, 3.7],
                    rows: [
                        ["status", "text", "\"draft\" or \"submitted\""],
                        ["ratings", "object", "clarity, pace, practice, support: each 1–5; null allowed only in a draft"],
                        ["labRating", "number or null", "1–5 for EE42498P if given, otherwise null"],
                        ["comment", "text", "Trimmed, at most 1,000 characters"],
                        ["flagged", "true/false", "Marked for review in the demo"],
                        ["reference", "text", "Submitted records only: FAST-<course>-<time in base 36>"],
                        ["submittedAt", "text", "Submitted records only: ISO 8601 date and time"],
                    ],
                }
            },
            { h2: "4.4 Proposed Phase-II Architecture" },
            { p: "Phase-II is planned as a three-tier web application (Figure 4.3). The browser remains the presentation tier. A server-side application tier would authenticate users, check their role and course scope on every request, validate input and accept one response per eligible student per survey. A relational database would store survey instances, entitlements, responses and actions. Flagged comments would go to a separate, restricted review queue." },
            { fig: { file: "fig_phase2_arch.png", n: "4.3", caption: "Proposed Phase-II three-tier architecture", width: 5.6 } },
            { p: "The choice of server framework and database will be made at the start of Phase-II. Appendix B gives a draft schema and API that follow the rules above; they are design sketches, not implemented code." },
        ],
    },
    {
        title: "Implementation",
        blocks: [
            { h2: "5.1 Technology" },
            {
                ul: [
                    "**Markup:** 517 lines of semantic HTML hosting the ERP login gate, role-adapted sidebar, radiogroup evaluation controls, accessible live regions and native `<dialog>` elements for receipts and reset confirmation.",
                    "**Styling:** 1,132 lines of vanilla CSS with custom properties, SGSITS–MPOnline charcoal/lime branding, system fonts, print stylesheets and responsive reflow at 320 px—zero external frameworks or CDN fonts.",
                    "**Logic:** 1,198 lines of strict-mode JavaScript structured around a declarative `CONFIG` object defining personas, courses, simulator presets and keyword lexicons.",
                    "**Running the demo:** `python -m http.server 3000 --bind 127.0.0.1` in the project folder, then opening `http://127.0.0.1:3000` in a modern browser.",
                ]
            },
            { h2: "5.2 ERP Login Gate and Student Portal" },
            { p: "Opening the application presents the SGSITS – MPOnline ERP Solution login gate (Figure 5.1) with credential inputs, a password visibility toggle and four instant demo role cards: Student (**Ayush Malviya**, `0801EE231024`), Faculty Project Guides (**Dr. Arun Parakh**, `EED-FAC-01` and **Prof. Sheela Singh Saini**, `EED-FAC-02`), and HoD (**Dr. Shailendra Kumar Sharma**, `EED-HOD-01`)." },
            { fig: { file: "fig_login.png", n: "5.1", caption: "SGSITS – MPOnline ERP login gate with Ayush Malviya and EED Faculty/HoD demo cards", width: 6.0 } },
            { p: "Signing in as Ayush Malviya opens the VII-Semester Electrical Engineering ERP Dashboard (Figure 5.2). Sidebar navigation mirrors the live college portal: **Dashboard**, **Course Feedback (FAST)** and **Notice Board** operate live, whereas 11 legacy ERP modules (`My Profile`, `Fees`, `Rebranching`, `Class Timetable`, `Apply Leave`, `Visitor Book`, `Examinations`, `Training & Placements`, `Student Support`, `Value Added Course`, `TLP`) remain visibly locked with `disabled` semantics." },
            { fig: { file: "fig_dashboard.png", n: "5.2", caption: "Student ERP Dashboard showing Ayush Malviya, VII-Sem subject progress, and locked legacy links", width: 6.0 } },
            { p: "Opening **Course Feedback (FAST)** displays the three evaluable subjects (`EE42602T` Electrical and Hybrid Vehicles; `EE42703T` Smart Grid: Structure, Monitoring & Control; and `EE42498P` Major Project Phase I (Lab & Viva)) with Pending, Draft saved or Submitted badges and a live completion counter (`0 of 3 submitted`)." },
            { h2: "5.3 Evaluation Form" },
            { p: "Selecting a course opens the evaluation form (Figure 5.3). Each of the four teaching criteria—Clarity of explanations, Pace of the lessons or practical sessions, Quality of examples and practice, and Help with questions and doubts—uses a five-button segmented pill scale (`1` to `5`) with tactile focus states and no pre-selected default. For `EE42498P` (Major Project Phase I) only, an optional `1–5` Lab & Viva rating drop-down appears. An optional comment field (up to 1,000 characters), the live keyword preview badge, the review flag checkbox and the Save Draft / Submit Feedback controls complete the form." },
            { fig: { file: "fig_form.png", n: "5.3", caption: "Evaluation form for EE42602T with segmented 1–5 ratings (5, 4, 3, 4) and mixed keyword preview", width: 5.2 } },
            { h2: "5.4 Negation-Aware Keyword Preview" },
            { p: "As the student types, input tokens are matched in lowercase against two explicit sets while skipping exact uppercase occurrences of the tool acronym `FAST`. The 11 positive terms are `clear`, `clearly`, `helpful`, `excellent`, `good`, `great`, `insightful`, `useful`, `well`, `structured` and `engaging`. The 13 constructive terms are `confusing`, `difficult`, `fast`, `rushed`, `hurried`, `improve`, `lack`, `missing`, `more`, `unclear`, `slow`, `bad` and `poor`. If any matched token is preceded within two words by `no`, `not`, `never` or a contraction ending in `n't`, its polarity flips (`not helpful` triggers Constructive; `not confusing` and `wasn't bad` trigger Positive)." },
            { p: "The preview classifies the text as Positive, Constructive, Mixed or No matching terms and lists matched tokens for clarity. It remains a deterministic visual aid only; its label is neither stored in the feedback record nor treated as a trained NLP metric." },
            { h2: "5.5 Drafts, Submission Receipts and Demo Reset" },
            { p: "Clicking **Save Draft** stores partial selections under `fast-demo-v1:<course>` while preserving the active ERP login across reloads. Clicking **Submit Feedback** verifies all four required criteria, writes a permanent record with an ISO-8601 timestamp and base-36 reference (`FAST-<course>-<time>`), and opens the native `<dialog>` receipt (Figure 5.4). The receipt displays course details, timestamp, teaching mean, optional lab score for `EE42498P`, and review status, remaining printable and identical after page reload. A header **Reset Demo** modal (`#resetDialog`) cleanly wipes local keys back to `0 of 3 submitted` for repeated viva demonstrations." },
            { fig: { file: "fig_receipt.png", n: "5.4", caption: "Immutable submission receipt for EE42602T showing teaching mean 4.00 / 5 and reference", width: 3.4 } },
            { h2: "5.6 Faculty Insights and Interactive Credibility Simulator" },
            { p: "Signing in as **Dr. Arun Parakh** (`EED-FAC-01`) or **Prof. Sheela Singh Saini** (`EED-FAC-02`) loads **FAST · Course Insights** (Figure 5.5). All student roll numbers (`0801EE231024`) and student names are strictly stripped from analytics tables, which blend illustrative positive cohort baselines with locally submitted browser responses. Beside course breakdowns sits an interactive **Attendance-Weighted Credibility Simulator** implementing Equations (3.1)–(3.4) with presets for Report Section 6.5 (`4.22 -> 4.61`) and Section 3.4 (`4.67 -> 4.99`), allowing faculty to tune attendance thresholds and coursework weights while viewing raw and weighted means side by side. Faculty can also publish two-way class advisories directly to the shared ERP Notice Board." },
            { fig: { file: "fig_summary.png", n: "5.5", caption: "Faculty Insights (Dr. Arun Parakh) with anonymised aggregates and Equations (3.2)–(3.4) simulator", width: 6.0 } },
            { h2: "5.7 HoD Action Taken Report (ATR) Desk" },
            { p: "Signing in as HoD (**Dr. Shailendra Kumar Sharma**, `EED-HOD-01`) opens the departmental **FAST · ATR & NBA Desk** (Figure 5.6). Responses marked for review during evaluation (such as flagged `EE42602T`) surface automatically inside the pending ATR register without exposing student identity. Recording a corrective closure publishes an official ATR update to the shared ERP Notice Board, closing the visible control loop back on the Student portal." },
            { fig: { file: "fig_hod.png", n: "5.6", caption: "HoD ATR Desk reviewing flagged EE42602T feedback and posting closed-loop actions", width: 6.0 } },
        ],
    },
    {
        title: "Results and Discussion",
        blocks: [
            { h2: "6.1 Test Method" },
            { p: "The final build was verified end-to-end with an automated Node.js / Playwright script (`report-build/shots.js`) driving Microsoft Edge (`msedge`) against `http://127.0.0.1:3000`. Starting from cleared browser storage, the suite steps through Student login, locked ERP sidebar verification, form validation, reload recovery, 11 keyword-preview edge phrases, Faculty PII isolation, Credibility Simulator arithmetic, HoD ATR closure back to the Student Notice Board, Reset Demo, malformed JSON recovery and a 320 px mobile viewport check. All verification results are recorded in `report-build/checks.json`." },
            { h2: "6.2 Functional Checks" },
            {
                table: {
                    n: "6.1", title: "Automated browser checks executed on 10 December 2026 (19 / 19 passed)",
                    head: ["No.", "Check", "Result"],
                    widths: [0.5, 5.2, 1.1],
                    rows: [
                        ["1", "ERP login gate displays Ayush Malviya and EED faculty/HoD demo roles.", "Pass"],
                        ["2", "Student ERP Dashboard shows Ayush Malviya, VII-Sem EE subjects and 11 locked non-FAST ERP links.", "Pass"],
                        ["3", "Course Feedback (FAST) opens from ERP sidebar showing 0 of 3 submitted.", "Pass"],
                        ["4", "Optional lab/project rating appears only for EE42498P.", "Pass"],
                        ["5", "Submit is blocked while a teaching question is unanswered; nothing is stored.", "Pass"],
                        ["6", "ERP session and saved draft (clarity 5, pace 4) survive a page reload.", "Pass"],
                        ["7", "Keyword preview for the sample comment returns Mixed · clear, more.", "Pass"],
                        ["8", "Receipt shows teaching score 4.00 / 5 for ratings 5, 4, 3, 4.", "Pass"],
                        ["9", "Receipt reference follows FAST-EE42602T-<time> pattern.", "Pass"],
                        ["10", "Same receipt reference persists after reload; submitted form stays locked.", "Pass"],
                        ["11", "Student summary shows 2 submitted, 4.25 / 5 mean, EE42498P lab 5 / 5, and 1 review flag.", "Pass"],
                        ["12", "Uppercase acronym FAST skips pace warning cleanly (FAST is helpful -> Positive).", "Pass"],
                        ["13", "All 11 sample keyword phrases return expected preview labels (Table 6.2).", "Pass"],
                        ["14", "Faculty Insights strips student IDs and matches Sec. 6.5 (4.22 -> 4.61) & Sec. 3.4 (4.67 -> 4.99).", "Pass"],
                        ["15", "Faculty publishes class advisory to shared ERP Notice Board.", "Pass"],
                        ["16", "Closed-loop verified: Student Notice Board shows both Faculty Advisory and HoD ATR Action.", "Pass"],
                        ["17", "Reset Demo clears local records back to 0 of 3 submitted.", "Pass"],
                        ["18", "Malformed storage record warns cleanly and recovers via Clear Saved Data.", "Pass"],
                        ["19", "No horizontal scrolling (0 px overflow) at 320 px mobile viewport and zero runtime errors.", "Pass"],
                    ],
                }
            },
            { h2: "6.3 Keyword Preview Results" },
            {
                table: {
                    n: "6.2", title: "Keyword preview on eleven deterministic test phrases",
                    head: ["Comment", "Preview shown"],
                    widths: [3.6, 3.2],
                    rows: [
                        ["The lectures were clear and helpful", "Positive · clear, helpful"],
                        ["The pace was too fast", "Constructive · fast"],
                        ["FAST is helpful", "Positive · helpful"],
                        ["The lectures were not helpful", "Constructive · not helpful"],
                        ["Not confusing at all", "Positive · not confusing"],
                        ["It wasn't bad", "Positive · not bad"],
                        ["Clear explanations. More practice examples would help.", "Mixed · clear, more"],
                        ["Excellent labs but the derivations were confusing", "Mixed · excellent, confusing"],
                        ["It wasn't useful", "Constructive · not useful"],
                        ["Thank you", "No matching terms"],
                        ["(empty)", "Keyword preview will appear here."],
                    ],
                }
            },
            { p: "These eleven phrases confirm deterministic rule execution, including case-sensitive `FAST` acronym exclusion and two-word negation inversion (`not helpful`, `not confusing`, `wasn't bad`, `wasn't useful`). They verify code behaviour only; sarcasm, Hindi/Hinglish feedback, multi-clause idioms and negation scopes wider than two tokens require labelled domain datasets and formal classifier evaluation in Phase-II." },
            { h2: "6.4 Score Calculation" },
            { p: "For `EE42602T`, ratings (5, 4, 3, 4) yield S = (5 + 4 + 3 + 4) / 4 = 4.00 / 5 (Figure 5.4). For `EE42498P`, ratings (5, 5, 4, 4) yield S = 4.50 / 5 with Lab & Viva rating 5 / 5. Their overall student summary mean is (4.00 + 4.50) / 2 = 4.25 / 5 across 2 submitted courses and 1 review mark. On Faculty Insights (Figure 5.5), the Credibility Simulator reproduces both benchmark cases identically (`4.22 -> 4.61` for Sec. 6.5 and `4.67 -> 4.99` for Sec. 3.4)." },
            { h2: "6.5 Analytical Evaluation of the Proposed Weighting" },
            { p: "The proposed index of Section 3.4 was evaluated with a synthetic scenario: 100 students with high attendance give a mean rating of 4.70, and 15 students with low attendance give 1.0. Table 6.3 compares the raw mean with the weighted mean for different attendance values of the second group. These numbers are calculations, not an experiment, and no real feedback was used." },
            {
                table: {
                    n: "6.3", title: "Raw and proposed weighted means for a synthetic scenario (100 students at 4.70, 15 students at 1.0)",
                    head: ["Attendance of the 15 students", "Weight of each (C = 1)", "Raw mean", "Weighted mean"],
                    widths: [2.2, 1.7, 1.4, 1.5],
                    rows: [
                        ["40 %", "0.427", "4.22", "4.48"],
                        ["25 %", "0.167", "4.22", "4.61"],
                        ["10 %", "0.027", "4.22", "4.69"],
                    ],
                }
            },
            { p: "The raw mean is (100 × 4.70 + 15 × 1.0) / 115 = 4.22. As the attendance of the low-rating group falls, the weighted mean moves toward 4.70. Whether this is an improvement depends entirely on whether those 15 ratings were biased, which the model cannot tell. Before the index is used, Phase-II should compare raw and weighted results on real survey data, check whether conclusions change for any group of students, and obtain departmental approval." },
            { h2: "6.6 Discussion and Limitations" },
            {
                ul: [
                    "The demo meets its Phase-I objectives: the student workflow works end to end, data survives a reload, receipts are stable, and the summary matches hand calculations.",
                    "All data is stored in one browser. A different browser or a cleared cache gives a fresh start, so the one-submission rule is not a real safeguard.",
                    "There is no sign-in, so the demo cannot tell who submitted, and it must not be used for real feedback or grievances.",
                    "The checks were automated in one browser engine (Chromium). Manual testing with a screen reader and on physical phones remains to be done.",
                    "The credibility index and comment analysis are proposals whose usefulness has not yet been shown on real data.",
                ]
            },
        ],
    },
    {
        title: "Conclusions and Scope of Future Work",
        blocks: [
            { h2: "7.1 Conclusions" },
            {
                ol: [
                    "A closed-loop design for course feedback was framed using the language of feedback control.",
                    "A working browser application was built inside an authentic SGSITS–MPOnline ERP shell covering Student evaluation (`EE42602T`, `EE42703T`, `EE42498P`), anonymised Faculty Insights with an interactive Credibility Simulator, and an HoD ATR closure desk linked to the ERP Notice Board.",
                    "The application has zero external dependencies, isolates student identifiers from Faculty/HoD views, passes 320 px mobile reflow, and provides Reset Demo cleanup.",
                    "Nineteen automated Edge checks, including eleven negation-aware keyword phrases, closed-loop Notice Board updates and score/simulator calculations, passed on the final build.",
                    "An attendance-weighted credibility index was specified with a continuous formula and a non-zero floor, demonstrated interactively in Faculty view, and framed with its untested assumptions stated explicitly pending Phase-II empirical validation.",
                ]
            },
            { h2: "7.2 Phase-II Plan" },
            { p: "The Phase-II work planned for January to April 2027 is listed in Table 7.1." },
            {
                table: {
                    n: "7.1", title: "Phase-II milestones",
                    head: ["Stage", "Objective", "Deliverable"],
                    widths: [0.8, 2.4, 3.6],
                    rows: [
                        ["2.1", "Server and sign-in", "Application server with institutional sign-in and role and course checks on every request."],
                        ["2.2", "Database", "Schema for courses, survey instances, entitlements, responses and actions; one response per eligible student enforced by the database."],
                        ["2.3", "Faculty and HoD views", "Aggregates shown only for groups above an agreed minimum size; restricted review of flagged comments."],
                        ["2.4", "Action tracking", "Actions with owner, due date and evidence, and a printable report for accreditation."],
                        ["2.5", "Weighting and comment study", "Raw and weighted results compared on pilot data; a classifier evaluated on labelled, consented comments."],
                        ["2.6", "Pilot", "One course offering and survey window in the department, with consent and a data-retention rule agreed in advance."],
                    ],
                }
            },
            { h2: "7.3 Long-Term Vision" },
            { p: "If the pilot is successful, the same design could be extended to other departments of SGSITS. Each department would keep its own courses, questions and review roles, while sharing the sign-in, storage and reporting components." },
        ],
    },
];

const appendices = [
    {
        title: "Appendix A: Sample Stored Record",
        blocks: [
            { p: "A submitted record for `EE42602T` stored under `fast-demo-v1:EE42602T` (reference and timestamp vary):" },
            { code: `{
  "status": "submitted",
  "ratings": { "clarity": 5, "pace": 4, "practice": 3, "support": 4 },
  "labRating": null,
  "comment": "Clear explanations. More practice examples would help.",
  "flagged": true,
  "submittedAt": "2026-12-10T10:12:59.077Z",
  "reference": "FAST-EE42602T-MXHEF881"
}` },
        ],
    },
    {
        title: "Appendix B: Draft Phase-II Schema and API",
        blocks: [
            { p: "The following is a design sketch for Phase-II and has not been implemented. Identity is kept in the entitlement table; the response table has no student identifier. Attendance is read on the server from institutional records, never taken from the browser." },
            { code: `CREATE TABLE course_offering (
  offering_id    BIGINT PRIMARY KEY,
  course_code    VARCHAR(10)  NOT NULL,
  session        VARCHAR(9)   NOT NULL,   -- e.g. 2026-27
  semester       SMALLINT     NOT NULL CHECK (semester BETWEEN 1 AND 8),
  UNIQUE (course_code, session, semester)
);

CREATE TABLE survey_instance (
  survey_id      BIGINT PRIMARY KEY,
  offering_id    BIGINT NOT NULL REFERENCES course_offering,
  question_set   VARCHAR(20) NOT NULL,    -- versioned question list
  opens_at       TIMESTAMPTZ NOT NULL,
  closes_at      TIMESTAMPTZ NOT NULL CHECK (closes_at > opens_at)
);

CREATE TABLE entitlement (                -- who may respond; holds identity
  survey_id      BIGINT NOT NULL REFERENCES survey_instance,
  student_key    CHAR(64) NOT NULL,       -- keyed hash of enrolment number
  responded      BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (survey_id, student_key)
);

CREATE TABLE response (                   -- what was said; no identity
  response_id    BIGINT PRIMARY KEY,
  survey_id      BIGINT NOT NULL REFERENCES survey_instance,
  clarity        SMALLINT NOT NULL CHECK (clarity  BETWEEN 1 AND 5),
  pace           SMALLINT NOT NULL CHECK (pace     BETWEEN 1 AND 5),
  practice       SMALLINT NOT NULL CHECK (practice BETWEEN 1 AND 5),
  support        SMALLINT NOT NULL CHECK (support  BETWEEN 1 AND 5),
  lab_rating     SMALLINT CHECK (lab_rating BETWEEN 1 AND 5),
  comment        VARCHAR(1000),
  flagged        BOOLEAN NOT NULL DEFAULT FALSE,
  receipt_ref    CHAR(16) NOT NULL UNIQUE -- random, issued on acceptance
);` },
            { p: "Marking the entitlement as responded and inserting the response would happen in one database transaction, so a retried or duplicate request cannot create a second response. Draft endpoints, in REST style [@fielding]:" },
            {
                table: {
                    n: "B.1", title: "Draft Phase-II API endpoints",
                    head: ["Method", "Path", "Who", "Purpose"],
                    widths: [0.9, 2.6, 1.0, 2.3],
                    rows: [
                        ["GET", "/api/surveys/open", "Student", "Surveys the signed-in student may answer"],
                        ["POST", "/api/surveys/{id}/responses", "Student", "Submit once; returns the receipt reference"],
                        ["GET", "/api/surveys/{id}/summary", "Faculty, HoD", "Aggregates for permitted courses, minimum group size applied"],
                        ["POST", "/api/actions", "HoD", "Record an action with owner and due date"],
                    ],
                }
            },
        ],
    },
];

const refs = {
    nba: "National Board of Accreditation, \"Manual for Accreditation of Undergraduate Engineering Programmes (Tier I), 2026 Edition,\" NBA, New Delhi, India, 2026. [Online]. Available: https://www.nbaind.org",
    nulty: "D. D. Nulty, \"The adequacy of response rates to online and paper surveys: What can be done?,\" *Assessment & Evaluation in Higher Education*, vol. 33, no. 3, pp. 301–314, 2008.",
    marsh: "H. W. Marsh, \"Students' evaluations of university teaching: Dimensionality, reliability, validity, potential biases, and utility,\" *Journal of Educational Psychology*, vol. 76, no. 5, pp. 707–754, 1984.",
    centra: "J. A. Centra, \"Will teachers receive higher student evaluations by giving higher grades and less course work?,\" *Research in Higher Education*, vol. 44, no. 5, pp. 495–518, 2003.",
    cohen: "P. A. Cohen, \"Student ratings of instruction and student achievement: A meta-analysis of multisection validity studies,\" *Review of Educational Research*, vol. 51, no. 3, pp. 281–309, 1981.",
    feldman: "K. A. Feldman, \"The association between student ratings of specific instructional dimensions and student achievement: Refining and extending the synthesis of data from multisection validity studies,\" *Research in Higher Education*, vol. 30, no. 6, pp. 583–645, 1989.",
    kastrati: "Z. Kastrati, F. Dalipi, A. S. Imran, K. Pireva Nuci, and M. A. Wani, \"Sentiment analysis of students' feedback with NLP and deep learning: A systematic mapping study,\" *Applied Sciences*, vol. 11, no. 9, Art. no. 3986, 2021.",
    vader: "C. J. Hutto and E. Gilbert, \"VADER: A parsimonious rule-based model for sentiment analysis of social media text,\" in *Proc. 8th Int. AAAI Conf. Weblogs and Social Media (ICWSM)*, Ann Arbor, MI, USA, 2014, pp. 216–225.",
    wcag: "World Wide Web Consortium, \"Web Content Accessibility Guidelines (WCAG) 2.2,\" W3C Recommendation, Oct. 2023. [Online]. Available: https://www.w3.org/TR/WCAG22/",
    owasp: "OWASP Foundation, \"Authorization Cheat Sheet,\" OWASP Cheat Sheet Series. [Online]. Available: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
    fips: "National Institute of Standards and Technology, \"Secure Hash Standard (SHS),\" FIPS PUB 180-4, Aug. 2015.",
    whatwg: "WHATWG, \"HTML Living Standard: Web storage,\" [Online]. Available: https://html.spec.whatwg.org/multipage/webstorage.html",
    fielding: "R. T. Fielding, \"Architectural styles and the design of network-based software architectures,\" Ph.D. dissertation, Univ. of California, Irvine, CA, USA, 2000.",
};

const acknowledgement = [
    // wording of the previous report's acknowledgement
    "We express our deepest sense of gratitude and reverence to our respected project supervisors, **Dr. Arun Parakh**, Associate Professor, and **Prof. Sheela Singh Saini**, Assistant Professor, Department of Electrical Engineering, Shri G. S. Institute of Technology and Science, Indore, for their invaluable guidance, intellectual rigor, constant encouragement, and constructive critique throughout the conceptualization, system modeling, and implementation of the Phase-I prototype of the **Feedback Assessment & Solution Tool (FAST)**.",
    "We extend our sincere thanks to **Dr. Shailendra Kumar Sharma**, Professor and Head of the Department of Electrical Engineering, for providing us with the necessary departmental computing infrastructure, laboratory facilities, and administrative encouragement to undertake a project directly aimed at continuous academic quality enhancement.",
    "We are equally grateful to **Prof. Rakesh Khare**, Dean (Academics, Research & Skill Development - ARSD), and the members of the Thesis & Project Evaluation Review Committee (TEPREC) for their critical reviews, insightful questioning on feedback credibility modeling, and suggestions regarding institutional accreditation standards.",
    "Finally, we convey our heartfelt appreciation to our parents, classmates, and batchmates of Batch E11 whose constructive support and testing feedback made the validation of this platform possible.",
];

module.exports = { meta, abstract, symbols, abbreviations, chapters, appendices, refs, acknowledgement };
