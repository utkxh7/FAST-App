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
        { name: "[Name of TEPREC Member 1]", desig: "Member, Project Evaluation Committee" },
        { name: "[Name of TEPREC Member 2]", desig: "Member, Project Evaluation Committee" },
    ],
    // front pages as in the previous (Utkarsh's) report
    declarationDate: "24/11/2026",
    team, supervisors,
};

const abstract = [
    "Student feedback is a required input to continuous quality improvement under outcome-based education, and accreditation frameworks expect a department to show how feedback leads to action. In many departments, feedback is still collected on paper or through general-purpose online forms. The results are exported to spreadsheets, students do not see what happened to their comments, and the same form is used for every course without any link to the teaching questions the department wants to improve.",
    "This report presents Phase-I of FAST (Feedback Assessment & Solution Tool), a course feedback system planned for the Department of Electrical Engineering, SGSITS Indore. The project treats feedback as a closed loop: a feedback form acts as the sensor, faculty and the Head of Department act as the controller, and changes to teaching close the loop.",
    "The Phase-I deliverable is a working browser demonstration built with HTML, CSS and JavaScript only. A student chooses one of three sample courses and rates four teaching questions on a 1–5 scale. A laboratory course also offers an optional lab rating. The student can add a comment, which a small keyword preview labels as Positive, Constructive or Mixed, and can mark the evaluation for review. Drafts and submissions are saved in the browser's local storage. Each submission receives a receipt with a stable reference, and a summary view shows the number of submissions, the mean teaching score per course and the number of evaluations marked for review. Thirteen automated browser checks, including eight keyword-preview phrases and the score calculations, passed on the final build.",
    "The report also sets out the features planned for Phase-II and labels them as proposed: institutional sign-in, server-side storage with one response per eligible student, an attendance-weighted credibility index, anonymised receipts, a restricted review workflow for flagged comments, and action tracking for accreditation reports. The weighting model is specified and evaluated analytically only; it has not been tested on real feedback and its assumptions must be validated before use.",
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
                    "A single-page browser demo in HTML, CSS and JavaScript, with no build step, framework or server-side code.",
                    "Three sample courses: EE-401 Microprocessors, Operating Systems & Embedded Architectures; EE-402 Linear Control Systems & State Space; EE-403 Electrical Machines & Drives Laboratory.",
                    "Four required teaching ratings, an optional lab rating for EE-403, an optional comment of up to 1,000 characters and a review mark.",
                    "Drafts and one submission per course stored in the browser's local storage, a stable receipt reference and a printable summary.",
                    "A keyword preview that labels comments as Positive, Constructive or Mixed using two short word lists with simple negation handling.",
                ]
            },
            { h3: "1.6.2 Not implemented in Phase-I (proposed)" },
            {
                ul: [
                    "Sign-in, student eligibility, server storage and protection against duplicate submissions across devices.",
                    "Attendance-weighted credibility, salted hashing, anonymous receipts and faculty or HoD views.",
                    "Routing of flagged comments, faculty advisories to students and Action Taken Report (ATR) tracking.",
                ]
            },
            { p: "Because all data stays in one browser, the demo must only be used with sample comments. It is not suitable for collecting real student feedback." },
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
                        ["Linked to enrolment", "No", "No", "Yes", "No (sample courses)", "Yes"],
                        ["One response per student", "Manual", "Optional, needs login", "Yes", "Per browser only", "Yes, enforced on server"],
                        ["Comment analysis", "None", "None", "None", "Keyword preview", "Evaluated classifier, human review"],
                        ["Credibility weighting", "No", "No", "No", "No", "Proposed, to be validated"],
                        ["Action tracking (ATR)", "Manual", "Manual", "Manual", "No", "Yes"],
                        ["Cost", "Printing", "Free", "Part of LMS", "Free", "In-house hosting"],
                    ],
                }
            },
            { h2: "2.4 Text Analysis of Student Comments" },
            { p: "Written comments often explain the reasons behind ratings, but reading every comment by hand is slow. A systematic mapping study by Kastrati et al. reviewed sentiment analysis of student feedback using natural language processing and deep learning, and noted the need for domain-specific datasets and evaluation [@kastrati]. Lexicon-based tools such as VADER assign sentiment using a rated word list plus rules for negation, intensifiers and punctuation [@vader]. VADER was developed and validated on social-media text, so its accuracy on Indian student feedback, including Hindi or mixed-language comments, would need to be measured before it is relied on." },
            { p: "The Phase-I keyword preview in FAST is much simpler than VADER. It checks a comment against two short English word lists and is used only to show the idea. No accuracy figure is claimed for it." },
            { h2: "2.5 Research Gaps" },
            {
                ol: [
                    "**Response context.** Common tools treat all responses alike. Whether and how attendance should affect the weight of a response has not been tested for this department.",
                    "**Action tracking.** Common tools stop at charts. They do not record who will act on a finding, by when, and whether the action helped.",
                    "**Two-way communication.** Common tools do not let faculty reply to a class about preparation or prerequisites.",
                ]
            },
            { p: "FAST is designed to address these gaps in stages. Phase-I demonstrates the student workflow; Phase-II is planned to add the server, weighting study and action tracking." },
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
                        ["FR-3", "Collect an optional laboratory rating for laboratory courses.", "Implemented (EE-403)"],
                        ["FR-4", "Accept an optional comment and show a preview of its tone.", "Implemented (keyword preview)"],
                        ["FR-5", "Save a draft and resume it later.", "Implemented (same browser)"],
                        ["FR-6", "Accept one submission per student per course and issue a stable receipt.", "Partly: one per course per browser"],
                        ["FR-7", "Summarise submissions: count, mean scores and review marks.", "Implemented (local data)"],
                        ["FR-8", "Authenticate students and check eligibility for each survey.", "Proposed"],
                        ["FR-9", "Compute an attendance-weighted index alongside the raw mean.", "Proposed"],
                        ["FR-10", "Route flagged comments to a restricted human review.", "Proposed"],
                        ["FR-11", "Record actions taken, with owner, due date and outcome, for ATR reports.", "Proposed"],
                        ["FR-12", "Let faculty publish advisories to a class.", "Proposed"],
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
            { p: "This section describes a model proposed for Phase-II. It is not part of the Phase-I demo, and it rests on an assumption that has not been tested: that responses from students with very low attendance are less informative about teaching. A student may also stop attending *because* the teaching is poor, in which case down-weighting their response would hide a real problem. The index is therefore intended to be reported next to the raw mean, never in place of it, and only after validation and departmental approval." },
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
                    "`index.html` holds the two views (Student View and Feedback Summary), the form, a native `<dialog>` element for the receipt and a template for course cards.",
                    "`style.css` defines the layout with system fonts, print rules for the receipt and the summary, and a layout that reflows at 320 px.",
                    "`app.js` holds the course and question lists, validates saved records, saves drafts and submissions, computes the summary and runs the keyword preview.",
                ]
            },
            { h2: "4.2 Record States" },
            { p: "Each course has at most one stored record. Figure 4.2 shows the three possible states and the actions that move between them." },
            { fig: { file: "fig_states.png", n: "4.2", caption: "States of a course feedback record in the demo", width: 5.6 } },
            { p: "A draft may have missing ratings. A submission must have all four ratings, which the browser enforces with required radio buttons. Once a course is submitted, its card opens the receipt instead of the form, so the same browser cannot submit that course twice." },
            { h2: "4.3 Local Data Model" },
            { p: "Records are stored as JSON strings under the key `fast-demo-v1:<course code>`. Table 4.1 lists the fields. When the page loads, every record is checked. If any record is malformed, the demo shows a warning and disables the course buttons instead of using bad data." },
            {
                table: {
                    n: "4.1", title: "Fields of a stored feedback record",
                    head: ["Field", "Type", "Rule"],
                    widths: [1.5, 1.6, 3.7],
                    rows: [
                        ["status", "text", "\"draft\" or \"submitted\""],
                        ["ratings", "object", "clarity, pace, practice, support: each 1–5; null allowed only in a draft"],
                        ["labRating", "number or null", "1–5 for EE-403 if given, otherwise null"],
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
                    "**Markup:** semantic HTML with labelled form controls, fieldsets and legends for rating groups, live regions for status messages and a native `<dialog>` for the receipt.",
                    "**Styling:** plain CSS with custom properties, system fonts, print rules and a layout that reflows at 320 px. No external fonts or frameworks are loaded.",
                    "**Logic:** about 300 lines of plain JavaScript in strict mode, with no libraries or build tools.",
                    "**Running the demo:** `python -m http.server 3000 --bind 127.0.0.1` in the project folder, then opening http://127.0.0.1:3000 in a browser.",
                ]
            },
            { h2: "5.2 Student View" },
            { p: "The Student View lists the three sample courses as cards (Figure 5.1). Each card shows the course code, title and a status of Pending, Draft saved or Submitted, and its button reads Start Evaluation, Resume Draft or View Receipt. A counter shows how many of the three courses have been submitted." },
            { fig: { file: "fig_dashboard.png", n: "5.1", caption: "Student View with three pending sample courses", width: 6.0 } },
            { h2: "5.3 Evaluation Form" },
            { p: "Opening a course shows the evaluation form (Figure 5.2). Each of the four teaching questions is a group of five labelled radio buttons, with no default answer: Clarity of explanations; Pace of the lessons or practical sessions; Quality of examples and practice; and Help with questions and doubts. For EE-403 only, an optional lab rating is shown as a drop-down list. The form ends with an optional comment box, the keyword preview, the review check box and the Save Draft and Submit Feedback buttons." },
            { fig: { file: "fig_form.png", n: "5.2", caption: "Evaluation form for EE-401 with ratings 5, 4, 3 and 4 and a sample comment", width: 5.2 } },
            { h2: "5.4 Keyword Preview" },
            { p: "As the student types, the comment is split into words and compared with two lists. Positive words are clear, excellent, good, helpful, insightful, useful and well. Improvement words are confusing, difficult, fast, improve, lack, more and slow. A positive word preceded within two words by no, not, never or a word ending in n't counts as an improvement point instead. The preview then shows Positive, Constructive or Mixed, followed by the matched words, or reports that no terms matched." },
            { p: "The preview is only a demonstration aid. It does not understand sentence meaning, it handles English only, and its result is not saved or used in the summary." },
            { h2: "5.5 Drafts, Submission and Receipt" },
            { p: "Save Draft stores the current answers without requiring every rating. Submit Feedback requires all four ratings, then stores the record with its submission time and reference and opens the receipt dialog (Figure 5.3). Before saving, the demo re-reads the stored record, so a course that was submitted in another tab is not overwritten. If storage fails, the answers stay on the form and an error message is shown." },
            { fig: { file: "fig_receipt.png", n: "5.3", caption: "Submission receipt", width: 3.4 } },
            { p: "The receipt shows the course, reference, submission time, teaching score, lab rating for EE-403 and the review mark. Because these values are read from the stored record, reopening the receipt after a reload shows the same reference and time. The receipt can be printed." },
            { h2: "5.6 Feedback Summary" },
            { p: "The Feedback Summary view (Figure 5.4) shows the number of submissions, the mean teaching score across them, the number marked for review and the score of each course. Courses without a submission show Awaiting feedback. The view reads the same stored records as the Student View, and the summary can be printed." },
            { fig: { file: "fig_summary.png", n: "5.4", caption: "Feedback Summary after two sample submissions", width: 6.0 } },
        ],
    },
    {
        title: "Results and Discussion",
        blocks: [
            { h2: "6.1 Test Method" },
            { p: "The final build was tested with an automated script that drives the demo in headless Chromium through Playwright. The script starts from empty storage, fills the form as a student would, reloads the page between steps and reads the values shown on screen. The figures in Chapter 5 were captured during the same run. The checks were run on 8 December 2026. The script is kept with the report source (`report-build/shots.js`) so that the results can be reproduced." },
            { h2: "6.2 Functional Checks" },
            {
                table: {
                    n: "6.1", title: "Functional checks on the Phase-I demo",
                    head: ["No.", "Check", "Result"],
                    widths: [0.5, 5.2, 1.1],
                    rows: [
                        ["1", "A fresh browser shows three pending courses and 0 of 3 submitted.", "Pass"],
                        ["2", "The optional lab rating appears only for EE-403.", "Pass"],
                        ["3", "Submission is blocked while a teaching question is unanswered; nothing is stored.", "Pass"],
                        ["4", "A saved draft (ratings 5 and 4) is restored after a reload.", "Pass"],
                        ["5", "The sample comment gives the preview Mixed · clear, more.", "Pass"],
                        ["6", "Ratings 5, 4, 3, 4 give a receipt score of 4.00 / 5.", "Pass"],
                        ["7", "The receipt reference has the form FAST-EE-401-<time>.", "Pass"],
                        ["8", "After a reload the same reference is shown and the form does not reopen.", "Pass"],
                        ["9", "EE-403 with ratings 5, 5, 4, 4 and lab rating 5 shows 4.50 / 5 and 5 / 5.", "Pass"],
                        ["10", "The summary shows 2 submitted, mean 4.25 / 5 and 1 marked for review.", "Pass"],
                        ["11", "Eight sample phrases give the expected preview label (Table 6.2).", "Pass"],
                        ["12", "A malformed stored record shows a warning and disables the course buttons.", "Pass"],
                        ["13", "No horizontal scrolling at a 320 px wide viewport.", "Pass"],
                    ],
                }
            },
            { h2: "6.3 Keyword Preview Results" },
            {
                table: {
                    n: "6.2", title: "Keyword preview on eight sample phrases",
                    head: ["Comment", "Preview shown"],
                    widths: [3.6, 3.2],
                    rows: [
                        ["The lectures were clear and helpful", "Positive · clear, helpful"],
                        ["The pace was too fast", "Constructive · fast"],
                        ["The lectures were not helpful", "Constructive · helpful"],
                        ["Clear explanations. More practice examples would help.", "Mixed · clear, more"],
                        ["Excellent labs but the derivations were confusing", "Mixed · excellent, confusing"],
                        ["It wasn't useful", "Constructive · useful"],
                        ["Thank you", "No matching terms"],
                        ["(empty)", "Keyword preview will appear here."],
                    ],
                }
            },
            { p: "These phrases were chosen to exercise each rule, including negation. They show that the rules work as written; they are not a measure of accuracy on real comments. A comment such as \"Not bad at all\" or a Hindi comment would not be handled correctly. Measuring accuracy would require a labelled set of real, consented comments, which is planned for Phase-II." },
            { h2: "6.4 Score Calculation" },
            { p: "For EE-401 the ratings 5, 4, 3 and 4 give S = 16 / 4 = 4.00, and for EE-403 the ratings 5, 5, 4 and 4 give S = 18 / 4 = 4.50. The overall average is (4.00 + 4.50) / 2 = 4.25. The values displayed by the demo (Figure 5.4) match these hand calculations." },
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
                    "A working browser demo was built for three sample courses, with required ratings, an optional lab rating, comments, drafts, stable receipts and a printable summary.",
                    "The demo has no external dependencies, is keyboard accessible and reflows at 320 px.",
                    "Thirteen automated checks, including the score calculations and eight keyword-preview phrases, passed on the final build.",
                    "An attendance-weighted credibility index was specified with a continuous formula and a non-zero floor, and was evaluated analytically, with its untested assumption stated clearly.",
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
            { p: "A submitted record for EE-401 as stored under the key `fast-demo-v1:EE-401` (reference and time vary):" },
            { code: `{
  "status": "submitted",
  "ratings": { "clarity": 5, "pace": 4, "practice": 3, "support": 4 },
  "labRating": null,
  "comment": "Clear explanations. More practice examples would help.",
  "flagged": true,
  "submittedAt": "2026-12-08T10:15:00.000Z",
  "reference": "FAST-EE-401-MXDQJOLT"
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
