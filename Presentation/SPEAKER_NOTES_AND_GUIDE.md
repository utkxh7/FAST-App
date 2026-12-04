# FAST — Feedback Assessment & Solution Tool
## Phase-1 Presentation Guide & Viva Preparation
**Department of Electrical Engineering, SGSITS Indore**  
**UG Major Project · Session 2026–27 · Batch E11**

---

### Project Details
- **Project Title:** E11: Feedback Assessment & Solution Tool (FAST)
- **Department:** Department of Electrical Engineering, SGSITS Indore
- **Project Supervisors:** Prof. Arun Parakh & Prof. Sheela Singh Saini
- **Team Members:**
  1. Utkarsh Gupta (0801EE231109)
  2. Yash Dwivedi (0801EE231118)
  3. Karan Sankhla (0801EE231047)
  4. Ayush Malviya (0801EE231024)

---

### Deliverables in this Folder
1. **`index.html`** — Interactive Web Slideshow (24 slides, responsive, fullscreen, keyboard shortcuts, print styles, with official SGSITS seal beside the college name)
2. **`FAST_Phase1_Presentation.pdf`** — Official 24-page presentation PDF with high-resolution SGSITS emblem and 5–6m high-legibility typography
3. **`sgsits_logo.png`** — Official SGSITS Institute seal image asset
4. **`SPEAKER_NOTES_AND_GUIDE.md`** — Speaking notes, team distribution, and anticipated faculty questions

---

### How to Present
- **To Launch Slideshow:** Double-click `index.html` in Chrome or Edge.
- **Viewing Distance:** Optimized for faculty panel sitting **5–6 meters away** (large, high-contrast 2x–3x typography, prominent headers, clear cards).
- **Controls & Shortcuts:**
  - `→` / `↓` / `Space` / `Page Down` : Next slide
  - `←` / `↑` / `Page Up` : Previous slide
  - `+` / `=` : **Zoom font size up** (+10% per step)
  - `-` / `_` : **Zoom font size down** (-10% per step)
  - `0` : **Reset font zoom** to default 100% (Auditorium 5–6m standard)
  - `F` : Toggle full screen mode
  - `P` or click `🖨️` icon : Print / Re-export to PDF
  - `Home` / `End` : Jump to start / end
  - `Esc` : Exit full screen
  - Floating bottom-right controls also feature **`A−` / `A+` buttons** and a live scale indicator badge.

---

### 10–12 Minute Presentation Speaking Plan (4 Members)

| Speaker | Slides | Topic Coverage | Time |
| :--- | :--- | :--- | :--- |
| **Speaker 1 (Utkarsh Gupta)** | Slides 1–6 | Title, Agenda, Overview of FAST, Capabilities, Motivation & Need, Literature Survey | 3.0 mins |
| **Speaker 2 (Yash Dwivedi)** | Slides 7–12 | Comparative Matrix, Research Review, Problem Statement, Objectives, Scope, Architecture | 3.0 mins |
| **Speaker 3 (Karan Sankhla)** | Slides 13–18 | Data Flow Diagram, Tech Stack, ER Diagram, Use Cases, Working Prototype (Student Portal & Feedback Form) | 3.0 mins |
| **Speaker 4 (Ayush Malviya)** | Slides 19–24 | Working Prototype (NLP Sentiment & Analytics), Timeline / Gantt Chart, Expected Outcomes, References, Q&A | 3.0 mins |

---

### Slide Breakdown & Key Talking Points

#### Slide 1: Title Slide
- Welcome respected supervisors Prof. Arun Parakh, Prof. Sheela Singh Saini, and committee members.
- State project title: *Feedback Assessment & Solution Tool (FAST)*, Batch E11.
- Introduce team members with roll numbers.

#### Slides 2–5: Context & Need
- **The Core Problem:** Academic and organizational feedback is traditionally static (paper forms, Google Forms) — feedback is collected, dumped into spreadsheets, and rarely translated into closed-loop corrective solutions.
- **What FAST Does:** FAST closes the loop. It not only collects structured & unstructured feedback but also analyzes sentiment, categorizes concerns into severity levels, assigns accountability, and tracks corrective action reports.

#### Slides 6–9: Literature & Problem Formulation
- **Existing Gaps:** Surveyed Google Forms, Microsoft Forms, LMS feedback modules, and SurveyMonkey. None offer automated solution generation, automated ticket routing, SLA tracking, or sentiment heatmaps tailored to institutional hierarchies.
- **Problem Statement:** Formulate the disconnect between feedback reception and verifiable resolution.

#### Slides 10–13: Objectives & Architecture
- **Objectives:** Automated multi-channel ingestion, NLP-driven sentiment & category classification, automated role-based routing, real-time analytics dashboard, closed-loop resolution tracking.
- **Architecture:** 3-tier modular architecture (Presentation: React/HTML5 web UI; Logic: Node.js/Express REST API gateway + NLP sentiment engine; Persistence: PostgreSQL + Redis caching).

#### Slides 14–16: Technical Design & ER Data Models
- **Tech Stack & Normalization:** High-performance web stack, normalized 3NF database schema (Users, Roles, Feedback Forms, Questions, Submissions, Grievances, Action Plans).

#### Slides 17–20: Working Frontend Prototype & Phase-2 Backend Transition
- **Live Tool Demonstration:** Walk through the real captured interface screens from the functional prototype (`FAST-App/index.html`):
  1. **Slide 17 (Student Portal & Dashboard):** Institutional SGSITS branding, authenticated student profile (Utkarsh Gupta · 0801EE231109), and active evaluation cards for EE-401, EE-402, and EE-403.
  2. **Slide 18 (Multi-Criteria Evaluation Form):** Interactive 5-star Likert ratings for pedagogical delivery and matrix grid for lab facilities with 100% cryptographic anonymity.
  3. **Slide 19 (Real-Time NLP Sentiment Engine):** Live sentiment polarity scoring (Positive 88%), AI keyword topic tagging (`#insightful`, `#tutorials`), and confidential grievance escalation to HoD.
  4. **Slide 20 (Faculty Analytics & Receipts):** Course-wise feedback comparison against NBA 4.0 targets, Action Taken Reports (ATR), and cryptographic receipt token (`FAST-2026-EE401-9042`).
- **Key Talking Point for Faculties:**
  > *"Respected faculty panel, we have already built and validated the client-side user experience and interactive workflow for FAST. What you see on screen is the functional prototype with live rating components and real-time sentiment analysis. As part of our Phase-2 milestone, we are currently actively working on the backend integration — connecting the REST API endpoints in Node.js/Express, provisioning our PostgreSQL database schema, and setting up the asynchronous Python NLP microservice."*

#### Slides 21–24: Timeline, Impact & References
- **Work Plan:** Phase 1 (SRS, Architecture, Frontend Prototype) completed; Phase 2 (Backend API, DB migration, auth pipeline) currently in active development; Phase 3 & 4 (NLP microservice, NBA reporting, field deployment).
- **Expected Outcomes:** 60% faster resolution cycle, 100% auditability, automated NBA Criterion-3 attainment.
- **Academic References:** IEEE, Springer, and ACM citations supporting sentiment classification and closed-loop feedback models.

---

### Anticipated Faculty Viva Questions & Model Answers

**Q1: How is this project relevant to Electrical Engineering?**
> *Answer:* Modern Electrical & Systems Engineering heavily integrates digital instrumentation, process control loops, and software data systems. FAST functions as a closed-loop cybernetic feedback-control system: sensory input (feedback) → error detector & classification (sentiment/issue engine) → actuator (solution routing & corrective action) → feedback verification (resolution confirmation).

**Q2: What is novel in FAST compared to Google Forms or SurveyMonkey?**
> *Answer:* Google Forms is an *open-loop passive collector* — it ends at data storage. FAST is a *closed-loop active resolution platform*. It automatically parses qualitative text using NLP sentiment scoring, categorizes urgency, converts items into actionable tickets for responsible authorities, enforces resolution deadlines, and notifies stakeholders once corrective action is confirmed.

**Q3: How will you handle unstructured qualitative student feedback?**
> *Answer:* We employ NLP techniques (VADER sentiment analysis and TF-IDF / fine-tuned lightweight transformer embeddings) to classify sentiment polarity (Positive, Neutral, Critical), extract key phrases (e.g., "lab equipment", "pacing", "syllabus coverage"), and prioritize severe feedback automatically.

**Q4: How do you protect student anonymity while preventing spam?**
> *Answer:* We utilize tokenized cryptographic one-time submission keys tied to verified college authentication. The system verifies that a student is eligible to submit feedback for a course without storing their identity alongside the submitted responses in the database.
