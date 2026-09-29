# FAST — Feedback Assessment & Solution Tool

<div align="center">

<img src="sgsits_logo.png" alt="SGSITS Indore" width="110" height="110" />

### Shri G. S. Institute of Technology & Science, Indore
**Department of Electrical Engineering**  
**B.Tech 4th Year · UG Major Project · Session 2026–27 · Batch E11**

[![Status: Frontend Implemented](https://img.shields.io/badge/Frontend-Implemented-059669.svg?style=flat-square)](#)
[![Phase-2: Backend In-Progress](https://img.shields.io/badge/Phase--2-Backend%20In--Progress-2563eb.svg?style=flat-square)](#)
[![License: Academic Project](https://img.shields.io/badge/License-Academic%20Project-0c2340.svg?style=flat-square)](#)

</div>

---

## 📌 Project Overview

**FAST (Feedback Assessment & Solution Tool)** is an institutional feedback ingestion, sentiment analysis, and closed-loop resolution platform designed specifically for academic departments. Unlike traditional static surveys (Google Forms / paper evaluations), FAST closes the feedback loop by connecting student evaluations directly to department action tracking, faculty analytics, and NBA accreditation reporting.

### Project Team (Batch E11)
- **Utkarsh Gupta** (Enrollment: `0801EE231109`)
- **Yash Dwivedi** (Enrollment: `0801EE231118`)
- **Karan Sankhla** (Enrollment: `0801EE231047`)
- **Ayush Malviya** (Enrollment: `0801EE231024`)

### Project Supervisors
- **Prof. Arun Parakh**, Department of Electrical Engineering, SGSITS Indore
- **Prof. Sheela Singh Saini**, Department of Electrical Engineering, SGSITS Indore

---

## 🚀 Current Implementation Status

### 1. Functional Client-Side Prototype (Completed)
- **Institutional Branding & Profile:** Official SGSITS seal, header styling, and session identification.
- **Context-Aware Dashboard:** Displays active evaluation periods, course tracking cards (`EE-401`, `EE-402`, `EE-403`), and completion statuses.
- **Multi-Criteria Evaluation Engine:**
  - *Pedagogical Delivery:* Interactive 5-star rating widgets for concept clarity, lecture pace, numerical problem solving, and doubt clearance.
  - *Laboratory Facilities:* Matrix grid evaluating hardware setups, MATLAB/PSCAD licensing, and lab guidance.
- **Real-Time NLP Sentiment Engine:** Client-side natural language processor that computes sentiment polarity in real-time (`Positive`, `Constructive`, `Neutral`) as students type suggestions and automatically extracts academic topic tags (`#insightful`, `#tutorials`, `#derivations`).
- **Anonymity Guarantee:** SHA-256 salted hash simulation stripping student identity while preventing duplicate submissions.
- **Confidential Grievance Escalation:** Direct checkbox routing to HoD and the Academic Disciplinary Committee.
- **Cryptographic Receipt Verification:** Generates verified submission tokens (e.g., `FAST-2026-EE401-9042`) with timestamps and integrity hashes.
- **Faculty & HoD Analytics Preview:** Switchable view with course benchmarks against 4.0 targets, sentiment distribution charts, Action Taken Reports (ATR), and NBA Criterion-3 exports.

### 2. Backend & Database Integration (Phase-2 In-Progress)
- **REST API Gateway:** Node.js + Express endpoints (`/api/v1/courses`, `/api/v1/evaluations`, `/api/v1/analytics`).
- **Database Schema:** PostgreSQL 3NF normalized schema for users, roles, feedback criteria, responses, and grievances.
- **NLP Microservice:** Asynchronous Python service using NLTK VADER / fine-tuned transformers for server-side qualitative classification.

---

## 💻 How to Run the Web Application Locally

### Option A: Local HTTP Server (Recommended)
You can launch the web application on localhost using Python or Node:

```bash
# Using Python (Built-in)
python -m http.server 3000

# OR using Node.js / npx
npx serve -l 3000
```
Open **[http://localhost:3000](http://localhost:3000)** in Google Chrome or Microsoft Edge.

### Option B: Direct Browser Opening
Simply double-click `index.html` to open it locally in any modern web browser.

---

## 📁 Repository Structure

```
FAST-App/
├── index.html          # Interactive Web Application UI
├── style.css           # Institutional design system & responsive styling
├── app.js              # Rating engine, live sentiment analyzer, modal logic
├── sgsits_logo.png     # High-resolution SGSITS Indore seal
├── presentation/       # Phase-1 presentation PDF & guide
│   └── FAST_Phase1_Presentation.pdf
└── README.md           # Project documentation and guide
```

---

<div align="center">
  <sub>Department of Electrical Engineering · Shri G. S. Institute of Technology & Science, Indore · Session 2026–27</sub>
</div>
