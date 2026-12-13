// Single source for the Phase-I report. build.js turns it into DOCX and Markdown.
// Inline markup: **bold**, *italic*, `code`, _{sub}, ^{sup}, [@key] citations.

const team = [
    { name: "Ayush Malviya", enr: "0801EE231024" },
    { name: "Utkarsh Gupta", enr: "0801EE231109" },
    { name: "Yash Dwivedi", enr: "0801EE231118" },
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
    "Engineering colleges rely on student feedback to spot teaching gaps early, yet in most departments the process still stops at data collection. Paper sheets or plain online forms gather end-of-term scores into a spreadsheet. Once the semester ends, students never hear back on whether anyone read their comments, and faculty get no context on whether low scores came from regular attendees or disengaged students.",
    "Phase-I of FAST (Feedback Assessment & Solution Tool) models course evaluation for Electrical Engineering at SGSITS Indore as a closed feedback loop. Feedback forms measure classroom experience, faculty and the Head of Department review patterns, and follow-up advisories go back to students.",
    "The working Phase-I application runs locally in a browser using plain HTML, CSS, and JavaScript, styled inside an SGSITS–MPOnline ERP shell. A demo login panel switches between a sample student account (Ayush Malviya), two faculty project guides (Dr. Arun Parakh and Prof. Sheela Singh Saini), and the Head of Department (Dr. Shailendra Kumar Sharma), while non-feedback ERP menu items stay disabled. Students score three active seventh-semester subjects (EE42602T, EE42703T, and EE42498P), optionally rate Lab & Viva work for EE42498P, save drafts across reloads, preview comment keywords with basic two-word negation handling (skipping the uppercase acronym FAST), and receive a persistent submission reference in localStorage. On the Faculty view, student names and roll numbers are removed and an interactive simulator demonstrates the proposed Equations (3.2)–(3.4) weighting alongside class advisories. The HoD screen reviews flagged items and posts Action Taken Report updates back to the student Notice Board. All 19 automated checks in Microsoft Edge passed on the final build.",
    "Institutional deployment pieces are explicitly marked for Phase-II: server login and eligibility checks, relational storage with salted SHA-256 identity separation, minimum group-size rules, pilot validation of attendance weights, and an evaluated NLP comment classifier.",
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
    ["API", "Application Programming Interface"], ["ATR", "Action Taken Report"],
    ["CSS", "Cascading Style Sheets"], ["EE", "Electrical Engineering"],
    ["ERP", "Enterprise Resource Planning"], ["HoD", "Head of the Department"],
    ["HTML", "HyperText Markup Language"], ["HTTPS", "Hypertext Transfer Protocol Secure"],
    ["JSON", "JavaScript Object Notation"], ["LMS", "Learning Management System"],
    ["NBA", "National Board of Accreditation"], ["NLP", "Natural Language Processing"],
    ["OBE", "Outcome-Based Education"], ["PII", "Personally Identifiable Information"],
    ["REST", "Representational State Transfer"], ["RGPV", "Rajiv Gandhi Proudyogiki Vishwavidyalaya"],
    ["SET", "Student Evaluation of Teaching"], ["SGSITS", "Shri Govindram Seksaria Institute of Technology and Science"],
    ["SHA", "Secure Hash Algorithm"], ["SQL", "Structured Query Language"],
    ["SSO", "Single Sign-On"], ["TEPREC", "Thesis and Project Evaluation Review Committee"],
    ["VADER", "Valence Aware Dictionary and sEntiment Reasoner"], ["WCAG", "Web Content Accessibility Guidelines"],
];

const chapters = [
    {
        title: "Introduction",
        blocks: [
            { h2: "1.1 Background" },
            { p: "Outcome-based education (OBE) asks engineering departments to prove that classroom assessment actually feeds back into better teaching. Under National Board of Accreditation (NBA) guidelines, student course feedback counts as key indirect evidence toward that loop [@nba]." },
            { p: "The Department of Electrical Engineering at Shri G. S. Institute of Technology and Science (SGSITS), Indore (an autonomous institute affiliated to RGPV, Bhopal) runs undergraduate and postgraduate courses every term. Collecting honest feedback quickly and keeping a clean record of what actions followed remains a largely manual task." },
            { h2: "1.2 Motivation" },
            { p: "Five practical bottlenecks motivated this project:" },
            {
                ol: [
                    "**No visible closure:** Forms usually run once at the end of a term. Scores land in spreadsheets, and students never find out if anything changed.",
                    "**Delayed value:** Feedback collected after final classes only helps the next batch, so current students treat the survey as a chore and response rates drop [@nulty].",
                    "**Missing attendance context:** Raw averages weight every response equally, even from students who rarely attended lectures. Whether low attendance causes systematic scoring bias still needs real departmental data [@marsh, @centra].",
                    "**One-directional flow:** Students rate a course, yet instructors have no structured channel inside the same portal to post prep notes or clarify tough topics.",
                    "**Manual paperwork:** Compiling department summaries and Action Taken Reports (ATR) by hand before accreditation audits takes significant faculty effort.",
                ]
            },
            { h2: "1.3 Problem Statement" },
            { p: "We set out to design a closed-loop feedback tool for the Department of Electrical Engineering at SGSITS Indore and deliver a browser-only Phase-I working module inside a simulated MPOnline ERP interface. The Phase-I build covers student course scoring, drafts, receipts, anonymised faculty analytics with an interactive weighting simulator, and Notice Board ATR tracking. It also defines the Phase-II server architecture needed for institutional SSO, database integrity, pilot weighting validation, and comment classification." },
            { h2: "1.4 Objectives" },
            { p: "Phase-I focused on six goals:" },
            {
                ol: [
                    "Build a dependency-free browser module inside an SGSITS–MPOnline ERP frame covering Student, Faculty, and HoD views for three seventh-semester EE subjects.",
                    "Collect four core teaching ratings on a 1–5 scale, an optional Lab & Viva score for EE42498P, and free-text suggestions.",
                    "Keep active ERP sessions, saved drafts, and final submissions intact across page reloads while blocking repeat submissions on the same browser.",
                    "Generate a persistent submission reference for the student, strip personal identifiers on Faculty screens alongside a credibility simulator, and let Faculty and HoD post updates to the shared Notice Board.",
                    "Provide a small deterministic keyword preview for comments (with negation handling and uppercase FAST exclusion) without claiming trained ML accuracy.",
                    "Formulate the Phase-II relational schema and continuous attendance-weighting equations, and verify the weighting behaviour numerically.",
                ]
            },
            { h2: "1.5 Closed-Loop Analogy" },
            { p: "Electrical engineering students learn early on how open-loop and closed-loop control behave differently. Without feedback, disturbances push a plant off course unnoticed. Adding a sensor measures the error so a controller can act. Figure 1.1 adapts this familiar block diagram to course delivery." },
            { fig: { file: "fig_closed_loop.png", n: "1.1", caption: "Closed-loop view of course feedback", width: 5.6 } },
            {
                ul: [
                    "**Plant:** actual lecture and lab instruction.",
                    "**Sensor:** the FAST evaluation form collecting numeric ratings and comments.",
                    "**Error:** difference between expected teaching standards and student experience.",
                    "**Controller:** course instructors and the Head of Department deciding corrective steps.",
                    "**Feedback path:** Faculty class advisories and HoD ATR closures sent back to students through the ERP Notice Board (shown locally in Phase-I and queued for server persistence in Phase-II).",
                ]
            },
            { p: "This analogy guides software design rather than claiming mathematical control dynamics: the reference quality is set by faculty judgement, not physical units." },
            { h2: "1.6 Scope and Limitations of Phase-I" },
            { h3: "1.6.1 Implemented in Phase-I" },
            {
                ul: [
                    "Plain HTML, CSS, and JavaScript application framed inside an SGSITS–MPOnline ERP shell with zero external frameworks or build steps.",
                    "Role-switched demo login supporting Ayush Malviya (`0801EE231024`), Faculty guides Dr. Arun Parakh and Prof. Sheela Singh Saini, and HoD Dr. Shailendra Kumar Sharma, paired with 11 locked non-FAST ERP links for realistic portal context.",
                    "Active evaluation support for `EE42602T` (Electrical and Hybrid Vehicles), `EE42703T` (Smart Grid: Structure, Monitoring & Control), and `EE42498P` (Major Project Phase I Lab & Viva), plus read-only curriculum rows (`EE42882P`, `EE42998P`) on the Student dashboard.",
                    "Four required 1–5 teaching ratings, an optional Lab & Viva score for `EE42498P`, optional comments up to 1,000 characters, review flags, recoverable drafts, deterministic `FAST-<course>-<time>` receipts, and a Reset Demo dialog.",
                    "Client keyword helper classifying text as `Positive`, `Constructive`, `Mixed`, or `No matching terms`, checking two-word negation prefixes and ignoring exact uppercase `FAST`.",
                    "Anonymised Faculty Insights (omitting student names and roll numbers, running Equations (3.2)–(3.4) interactively over sample cohorts) and a shared Notice Board linking Faculty advisories and HoD ATR closures back to the Student screen.",
                ]
            },
            { h3: "1.6.2 Not implemented in Phase-I (proposed)" },
            {
                ul: [
                    "Real campus Single Sign-On (SSO), enrolment lookup against MPOnline databases, and cross-device duplicate prevention.",
                    "Server-side relational storage, salted SHA-256 identity hashing, human comment moderation queues, k-anonymity thresholds, and immutable audit logs.",
                    "Field trials comparing weighted vs. raw scores on real class batches and precision/recall benchmarking of an ML sentiment model on English/Hindi student text.",
                ]
            },
            { p: "Because Phase-I keeps everything in local browser storage with sample cohorts and personas, it is built strictly for demonstration and must not collect real student grievances or graded feedback." },
            { h2: "1.7 Organisation of the Report" },
            { p: "Chapter 2 surveys evaluation research and current survey tools. Chapter 3 defines system requirements and the proposed weighting equations. Chapter 4 covers client data models and Phase-II three-tier design. Chapter 5 walks through the implemented screens, Chapter 6 details the 19 automated browser tests and calculations, and Chapter 7 outlines the Phase-II roadmap." },
        ],
    },
    {
        title: "Literature Review",
        blocks: [
            { h2: "2.1 Student Evaluation of Teaching" },
            { p: "Decades of higher-education studies have examined how student evaluation of teaching (SET) works in practice. Marsh established that multi-dimension rating forms track distinct parts of instruction reliably while warning about potential confounding factors [@marsh]. Meta-analyses comparing different sections of the same course also reported a moderate positive correlation between ratings and student exam learning [@cohen, @feldman]. Centra tested the common belief that easy grading buys high scores and found the effect far smaller than assumed [@centra]." },
            { p: "Shifting from paper forms in classrooms to web surveys reduced coordination effort, though response rates typically drop without supervised administration [@nulty]." },
            { h2: "2.2 Existing Feedback Tools" },
            { p: "Departments generally fall back on one of three options:" },
            {
                ol: [
                    "**General survey builders** like Google Forms or Microsoft Forms. Easy to launch for free, yet they do not check student enrolment, cannot isolate voter identity from survey content, and track zero follow-up actions.",
                    "**LMS built-in surveys** inside platforms such as Moodle. They already know course rosters, but feedback sits as a minor add-on without structured Action Taken Report exports.",
                    "**Commercial course-evaluation suites.** Full-featured, though recurring license fees and third-party cloud hosting rarely fit government-aided institutes.",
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
            { p: "Open-ended student comments explain why a rating dropped or climbed, yet reading hundreds of responses manually delays feedback. Kastrati et al. mapped recent NLP and deep-learning papers on student comments, concluding that domain-tuned datasets matter far more than generic off-the-shelf models [@kastrati]. Dictionary tools such as VADER score sentiment using fixed word lists plus simple intensifier and negation rules [@vader]. Because VADER targets English social media posts, its behaviour on Indian engineering comments mixed with Hindi phrasing needs local validation first." },
            { p: "Our Phase-I preview is intentionally lightweight compared to VADER. It tokenises English input against two short word sets, checks two preceding words for negation, and skips exact uppercase matches for `FAST`. It proves the UI concept without claiming ML accuracy." },
            { h2: "2.5 Research Gaps" },
            {
                ol: [
                    "**Attendance context:** Standard survey tools treat every ballot identically, even though departments need pilot data to know if attendance weighting reduces bias or accidentally hides poor teaching.",
                    "**Closure tracking:** Existing portals stop once charts render. They never record action owners, deadlines, or whether the intervention resolved the complaint.",
                    "**Faculty response channel:** Students cannot see replies from instructors inside the same portal before upcoming labs or exams.",
                ]
            },
            { p: "FAST addresses these gaps incrementally: Phase-I connects student forms, faculty simulator exploration, and Notice Board ATR workflows in one browser, while Phase-II adds server storage, pilot weighting checks, and formal departmental sign-off." },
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
                    "**NFR-1 Usability and accessibility:** Every input pairs with a visible label. Rating pills support keyboard navigation, status updates announce politely to assistive tools, and pages fit cleanly on a 320 px screen [@wcag].",
                    "**NFR-2 Zero external runtime dependencies:** Running a local static HTTP server is enough; the UI loads no cloud fonts, analytics, or CDNs.",
                    "**NFR-3 Honest interface claims:** Screens must state clearly when records remain local in browser storage or display illustrative sample figures.",
                    "**NFR-4 Phase-II data separation:** Voter eligibility checks and stored survey responses belong in separate database tables, enforcing minimum group counts before releasing analytics [@owasp].",
                ]
            },
            { h2: "3.3 Teaching Score Used in Phase-I" },
            { p: "Each submission yields a teaching score computed directly as the average of its four classroom criteria:" },
            { eq: { n: "3.1", text: "S = (R_{clarity} + R_{pace} + R_{practice} + R_{support}) / 4", tex: String.raw`S = \frac{R_{\mathrm{clarity}} + R_{\mathrm{pace}} + R_{\mathrm{practice}} + R_{\mathrm{support}}}{4}` } },
            { p: "Course totals reflect each submitted record, and the overall student mean averages those submissions. Optional Lab & Viva scores on `EE42498P` print on receipts separately without altering S." },
            { h2: "3.4 Proposed Attendance-Weighted Credibility Index" },
            { p: "Faculty insights in Phase-I include an interactive browser simulator for Equations (3.2)–(3.4), yet the underlying model still awaits Phase-II field testing. Its premise (that students attending very few classes give noisier ratings) has an obvious counter-case: weak instruction itself pushes attendance down, so aggressive down-weighting would hide a real teaching issue. Any live rollout must show raw and weighted averages side by side after departmental sign-off." },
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
                    "**Student input path:** Course ratings, Lab & Viva checks, and free-text suggestions.",
                    "**Faculty advisory path:** Short preparation notes or prerequisite clarifications sent to the class Notice Board.",
                    "**Action closure path:** Departmental fixes (such as extra tutorial sessions or lab equipment updates) published transparently so follow-up surveys can verify improvement.",
                ]
            },
            { h2: "3.6 Proposed Anonymity and Receipt Model" },
            { p: "A real deployment needs one submission per eligible student without linking comments back to roll numbers. Phase-II separates these concerns across two database tables: an entitlement table records *whether* a student answered, while a disconnected response table stores the ratings and comment alone." },
            { p: "Keying the entitlement table with a salted SHA-256 digest of the roll number [@fips] helps obscure IDs at rest, yet hashing alone is weak if anyone leaks the salt, since roll-number ranges are small enough to brute-force rapidly. Access to the salt, entitlement keys, and small-group results must stay locked on the server." },
            { p: "In Phase-I, references simply format as `FAST-<course>-<time>` using the course code and submission timestamp in base 36. It gives stable confirmation in local storage and makes no claim to cryptographic secrecy." },
        ],
    },
    {
        title: "System Design",
        blocks: [
            { h2: "4.1 Phase-I Architecture" },
            { p: "Phase-I ships as a single-page static app with no backend server. Everything runs in the browser and persists via Web Storage (`localStorage`) [@whatwg]. Figure 4.1 outlines how the three source files divide UI markup, styling, and application state." },
            { fig: { file: "fig_client_arch.png", n: "4.1", caption: "Phase-I client-side architecture", width: 5.6 } },
            {
                ul: [
                    "`index.html` (517 lines): Holds the MPOnline ERP login gate, topbar, role sidebar container, Student Dashboard and FAST panels, Faculty Insights simulator controls, HoD ATR desk, shared Notice Board, plus native `<dialog>` modals for receipts and Reset Demo.",
                    "`style.css` (1,132 lines): Implements the charcoal/lime MPOnline header, locked navigation item styling, 1–5 segmented pills, print layout media queries, and mobile wrapping down to 320 px.",
                    "`app.js` (1,198 lines): Defines a top-level `CONFIG` block for ERP personas, subjects, presets, and keyword lists. It handles session routing, form validation, keyword previews, Equations (3.2)–(3.4) math, and Notice Board updates.",
                ]
            },
            { h2: "4.2 Record States" },
            { p: "Each of the three evaluable subjects (`EE42602T`, `EE42703T`, and `EE42498P`) occupies zero or one slot in `localStorage`. Figure 4.2 maps the state transitions." },
            { fig: { file: "fig_states.png", n: "4.2", caption: "States of a course feedback record in the demo", width: 5.6 } },
            { p: "Draft saves allow incomplete selections. Final submission checks that all four required teaching criteria are chosen via `radiogroup` inputs. Once submitted, the course button switches from editing to View Receipt until the user triggers Reset Demo." },
            { h2: "4.3 Local Data Model" },
            { p: "Course feedback serialises as JSON under `fast-demo-v1:<course code>`, alongside `fast-erp-session-v1` (signed-in demo persona), `fast-demo-v1:advisories`, and `fast-demo-v1:atr`. Table 4.1 lists every feedback field. On startup, the parser checks stored JSON defensively; corrupt entries trigger a warning banner with a `Clear Saved Data` recovery button rather than throwing an unhandled exception." },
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
            { p: "Phase-II separates UI, business rules, and durable records across three tiers (Figure 4.3). The browser only renders views. A backend server checks SSO tokens, course permissions, and validation before accepting one ballot per eligible student. Flagged comments route into a restricted review table separate from aggregate counts. Appendix B sketches draft SQL tables and REST routes; none of that backend code runs in Phase-I." },
            { fig: { file: "fig_phase2_arch.png", n: "4.3", caption: "Proposed Phase-II three-tier architecture", width: 5.6 } },
        ],
    },
    {
        title: "Implementation",
        blocks: [
            { h2: "5.1 Technology" },
            {
                ul: [
                    "**Markup:** 517 lines of semantic HTML covering role containers, `radiogroup` ratings, ARIA live regions, and native `<dialog>` popups.",
                    "**Styling:** 1,132 lines of custom-property CSS matching the SGSITS–MPOnline portal header/sidebar, system font stacks, print CSS, and a 320 px narrow layout.",
                    "**Logic:** 1,198 lines of strict-mode vanilla JavaScript organized around a single `CONFIG` object holding roles, courses, simulator presets, and keyword sets.",
                    "**Running locally:** Launch `python -m http.server 3000 --bind 127.0.0.1` in the project directory and visit `http://127.0.0.1:3000`.",
                ]
            },
            { h2: "5.2 ERP Login Gate and Student Portal" },
            { p: "First load opens the SGSITS – MPOnline ERP Solution login screen (Figure 5.1). Users can either type demo credentials with a password-unmask toggle or click one of four quick-entry cards: **Ayush Malviya** (`0801EE231024`), **Dr. Arun Parakh** (`EED-FAC-01`), **Prof. Sheela Singh Saini** (`EED-FAC-02`), and HoD **Dr. Shailendra Kumar Sharma** (`EED-HOD-01`)." },
            { fig: { file: "fig_login.png", n: "5.1", caption: "SGSITS – MPOnline ERP login gate with Ayush Malviya and EED Faculty/HoD demo cards", width: 6.0 } },
            { p: "Logging in as Ayush Malviya renders the seventh-semester Student ERP Dashboard (Figure 5.2). **Dashboard**, **Course Feedback (FAST)**, and **Notice Board** function live, while 11 surrounding MPOnline menu entries (`My Profile`, `Fees`, `Rebranching`, `Class Timetable`, `Apply Leave`, `Visitor Book`, `Examinations`, `Training & Placements`, `Student Support`, `Value Added Course`, `TLP`) remain visibly locked as `disabled` buttons." },
            { fig: { file: "fig_dashboard.png", n: "5.2", caption: "Student ERP Dashboard showing Ayush Malviya, VII-Sem subject progress, and locked legacy links", width: 6.0 } },
            { p: "Clicking **Course Feedback (FAST)** brings up cards for `EE42602T` (Electrical and Hybrid Vehicles), `EE42703T` (Smart Grid: Structure, Monitoring & Control), and `EE42498P` (Major Project Phase I Lab & Viva), showing Pending, Draft saved, or Submitted status alongside a live progress count." },
            { h2: "5.3 Evaluation Form" },
            { p: "Choosing an open course opens the rating form (Figure 5.3). Four required teaching questions (Clarity, Pace, Examples/Practice, and Doubt Support) render as 1–5 segmented pill controls with no pre-checked answer. Only `EE42498P` reveals an extra `1–5` Lab & Viva dropdown. A 1,000-character comment box, keyword preview pill, review checkbox, Save Draft, and Submit Feedback sit below." },
            { fig: { file: "fig_form.png", n: "5.3", caption: "Evaluation form for EE42602T with segmented 1–5 ratings (5, 4, 3, 4) and mixed keyword preview", width: 5.2 } },
            { h2: "5.4 Negation-Aware Keyword Preview" },
            { p: "Typing inside the comment field splits text into tokens and compares lowercase words against two small sets. Positive terms (11 words) are `clear`, `clearly`, `helpful`, `excellent`, `good`, `great`, `insightful`, `useful`, `well`, `structured`, and `engaging`. Improvement terms (13 words) are `confusing`, `difficult`, `fast`, `rushed`, `hurried`, `improve`, `lack`, `missing`, `more`, `unclear`, `slow`, `bad`, and `poor`. Exact uppercase `FAST` skips matching so students mentioning the tool name do not trigger a false pace complaint. If `no`, `not`, `never`, or an `n't` contraction appears within two words before a term, polarity flips (`not helpful` reads Constructive; `not confusing` and `wasn't bad` read Positive)." },
            { p: "The badge reports Positive, Constructive, Mixed, or No matching terms with matched words shown inline. Nothing from this helper gets saved or counted as a machine-learning metric." },
            { h2: "5.5 Drafts, Submission Receipts and Demo Reset" },
            { p: "**Save Draft** stores partial inputs in `localStorage` and survives browser refreshes together with the signed-in ERP role. **Submit Feedback** enforces all four teaching ratings, timestamps the entry (ISO 8601), generates `FAST-<course>-<time>`, and opens the native `<dialog>` receipt (Figure 5.4). Reloading keeps the course locked and reopens the identical receipt. A header **Reset Demo** modal (`#resetDialog`) clears demo records cleanly back to `0 of 3 submitted` between live demonstrations." },
            { fig: { file: "fig_receipt.png", n: "5.4", caption: "Immutable submission receipt for EE42602T showing teaching mean 4.00 / 5 and reference", width: 3.4 } },
            { h2: "5.6 Faculty Insights and Interactive Credibility Simulator" },
            { p: "Switching to **Dr. Arun Parakh** (`EED-FAC-01`) or **Prof. Sheela Singh Saini** (`EED-FAC-02`) opens **FAST · Course Insights** (Figure 5.5). Student roll numbers and names (`0801EE231024`, `Ayush Malviya`) never appear on faculty tables, which blend illustrative cohort figures with any local browser submissions. The **Attendance-Weighted Credibility Simulator** computes Equations (3.2)–(3.4) live across Report Sec. 6.5 (`4.22 -> 4.61`) and Sec. 3.4 (`4.67 -> 4.99`) presets so raw and weighted means stay visible side by side. Faculty can also send class advisories straight to the Notice Board." },
            { fig: { file: "fig_summary.png", n: "5.5", caption: "Faculty Insights (Dr. Arun Parakh) with anonymised aggregates and Equations (3.2)–(3.4) simulator", width: 6.0 } },
            { h2: "5.7 HoD Action Taken Report (ATR) Desk" },
            { p: "Signing in as HoD (**Dr. Shailendra Kumar Sharma**, `EED-HOD-01`) opens **FAST · ATR & NBA Desk** (Figure 5.6). Flagged courses such as `EE42602T` list cleanly for review with zero student identity shown. Submitting an intervention notice pushes the closed-loop action back to the shared ERP Notice Board seen by students." },
            { fig: { file: "fig_hod.png", n: "5.6", caption: "HoD ATR Desk reviewing flagged EE42602T feedback and posting closed-loop actions", width: 6.0 } },
        ],
    },
    {
        title: "Results and Discussion",
        blocks: [
            { h2: "6.1 Test Method" },
            { p: "We tested the final code on 13 December 2026 using an automated Playwright script (`report-build/shots.js`) controlling Microsoft Edge (`msedge`) against `http://127.0.0.1:3000`. Starting from clean browser storage, the test walks through Student login, locked ERP tabs, blocked partial submissions, reload recovery, 11 keyword edge cases, Faculty identifier removal, simulator presets, Notice Board ATR closure, Reset Demo, malformed JSON handling, and a 320 px mobile viewport check. Output is logged to `report-build/checks.json`." },
            { h2: "6.2 Functional Checks" },
            {
                table: {
                    n: "6.1", title: "Automated browser checks executed on 13 December 2026 (19 / 19 passed)",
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
            { p: "Those 11 strings test the string-matching rules as coded, covering uppercase `FAST` exclusion and two-word negation flipping (`not helpful`, `not confusing`, `wasn't bad`, `wasn't useful`). Sarcasm, multi-clause idioms, wider negation spans, and Hindi or Hinglish feedback are out of scope until Phase-II trains and tests a proper model on consented student text." },
            { h2: "6.4 Score Calculation" },
            { p: "Giving `EE42602T` ratings of (5, 4, 3, 4) yields S = (5 + 4 + 3 + 4) / 4 = 4.00 / 5 (Figure 5.4). Scoring `EE42498P` at (5, 5, 4, 4) yields S = 4.50 / 5 plus Lab & Viva 5 / 5. Averaging the two submissions produces 4.25 / 5 alongside 1 flagged entry. On Faculty Insights (Figure 5.5), the simulator matches both hand checks: `4.22 -> 4.61` (Sec. 6.5) and `4.67 -> 4.99` (Sec. 3.4)." },
            { h2: "6.5 Analytical Evaluation of the Proposed Weighting" },
            { p: "To test Equation (3.4) arithmetically before collecting live data, we constructed a synthetic scenario: 100 high-attendance students score a course at 4.70 while 15 low-attendance students score it at 1.0. Table 6.3 shows how dropping the smaller group's attendance shifts the weighted mean. These are hand-checked math scenarios rather than experimental findings." },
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
            { p: "The raw mean stays at (100 × 4.70 + 15 × 1.0) / 115 = 4.22, while falling attendance pulls the weighted mean toward 4.70. Whether that shift helps depends on why those 15 students skipped class. Before activating weighting in production, Phase-II should inspect raw and weighted means side by side on pilot data and secure departmental sign-off." },
            { h2: "6.6 Discussion and Limitations" },
            {
                ul: [
                    "The Phase-I ERP loop (Student -> Faculty -> HoD -> Student Notice Board) runs end to end locally. Sessions, drafts, and receipts persist across reloads, and computed scores match manual checks.",
                    "Because persistence lives strictly inside `localStorage`, switching browsers or hitting Reset Demo clears history. Client storage cannot enforce single-submission rules institutionally.",
                    "Demo role login uses static presets rather than real passwords or campus SSO, so no real student complaints or official grades should ever enter this prototype.",
                    "Verification ran automatically inside Microsoft Edge (Chromium engine); real phone testing across browsers and screen-reader walkthroughs remain pending.",
                    "Both the weighting curves and keyword classifier require pilot validation with real department text before clinical reliance.",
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
                    "We framed departmental feedback as a closed control loop linking classroom scores to published faculty and HoD follow-up.",
                    "We built a standalone browser application inside a simulated SGSITS–MPOnline ERP frame covering `EE42602T`, `EE42703T`, and `EE42498P`, anonymised Faculty Insights with a live Credibility Simulator, and HoD ATR closures posted back to Student notices.",
                    "Zero external libraries are used, student IDs never surface on Faculty/HoD panels, the UI wraps cleanly down to 320 px, and Reset Demo restores initial state.",
                    "All 19 automated Edge checks (including 11 keyword edge cases, simulator math, and Notice Board round-trips) passed against the final files.",
                    "The continuous attendance-weighting equations and non-zero floor were checked numerically with their untested behavioral assumptions flagged clearly for Phase-II validation.",
                ]
            },
            { h2: "7.2 Phase-II Plan" },
            { p: "Table 7.1 schedules Phase-II engineering milestones for January through April 2027." },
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
            { p: "If the Electrical Engineering pilot works smoothly in Phase-II, the same server and schema design can serve other SGSITS departments while letting each HoD manage local subjects, criteria, and action owners." },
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
    "We sincerely thank our project guides, **Dr. Arun Parakh**, Associate Professor, and **Prof. Sheela Singh Saini**, Assistant Professor, Department of Electrical Engineering at SGSITS Indore, for guiding our work on the **Feedback Assessment & Solution Tool (FAST)**, pushing us to ground every interface claim in verifiable code, and sharpening the feedback weighting model.",
    "We thank **Dr. Shailendra Kumar Sharma**, Professor and Head of the Department of Electrical Engineering, for departmental computing access and support throughout this semester.",
    "Our thanks also go to **Prof. Rakesh Khare**, Dean (ARSD), and the members of the Thesis and Project Evaluation Review Committee (TEPREC) for practical review questions during Phase-I assessments.",
    "Finally, we thank our families and our Batch E11 classmates who tested early flows and gave honest usability notes.",
];

module.exports = { meta, abstract, symbols, abbreviations, chapters, appendices, refs, acknowledgement };
