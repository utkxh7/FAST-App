# FAST — Feedback Assessment & Solution Tool

**SGSITS Indore · Electrical Engineering · B.Tech Major Project · Batch E11**

**Live Prototype:** https://fast-app-delta.vercel.app/

FAST is a browser-based UI prototype demonstrating anonymized student feedback, attendance-weighted credibility modeling (Equations 3.2–3.4), and closed-loop Action Taken Report (ATR) notices inside the SGSITS – MPOnline ERP layout.

## 3-Minute Teacher Demo Script

Every visitor starts with a fresh `localStorage` cohort in their own browser (zero external database or credentials connected):

1. **Login Gate & Role Overview (20 sec):** Open https://fast-app-delta.vercel.app/ and click **Ayush Malviya (`0801EE231024`)**. Mention that greyed sidebar items (`Fees`, `Examinations`, `Rebranching`, etc.) represent existing MPOnline ERP modules kept locked outside FAST's Phase-I scope.
2. **Student Feedback Submission (50 sec):** Open **Course Feedback (FAST)** -> **Start Evaluation** for `EE42602T` -> select 1–5 pills -> type a sample note (e.g. *"Clear lectures, though pace was a bit fast — more numericals would help."*) to preview live keyword extraction -> check **Mark for confidential review** -> **Submit Feedback** -> inspect printable `FAST-...` receipt.
3. **Faculty Ownership & Credibility Simulator (50 sec):** Click **Ayush Malviya** in the top-right header -> sign in as **Dr. Arun Parakh (`EED-FAC-01`)** (or **Prof. Sheela Singh Saini (`EED-FAC-02`)**). Note assigned courses + per-question Clarity/Pace/Practice/Support bars, click **Show All 3 EED Courses**, test **Report Sec. 6.5 (`100 @ 4.7` vs `15 @ 1.0`)** and **Blend Student Submissions**, and click **Export CSV**.
4. **HoD Closed-Loop ATR & Notice Board (40 sec):** Switch to **Dr. Shailendra Kumar Sharma (`EED-HOD-01`)** -> open **FAST · ATR & NBA Desk** -> confirm the student's anonymous flagged comment appears without any enrollment ID -> record an ATR action -> verify it publishes back on the Student **Notice Board**. Use **Reset Demo** (or the **Demo Guide** button in the topbar) before restarting.

## Local Run & Unit Tests

Serve the folder locally with zero build or npm install required:

```sh
python -m http.server 3000 --bind 127.0.0.1
```

Open http://127.0.0.1:3000 in any browser (data saves under `localStorage` keys `fast-demo-v1:*`).

Run automated tests for `computeAlpha`, `computeCredibilityWeight`, `analyzeSentiment`, and CSV sanitization using Node.js:

```sh
node --test tests/fast-logic.test.cjs
```

## Project Materials (Repository Only)

Report and Phase-I slide files are kept in GitHub for documentation and excluded from Vercel static hosting via `.vercelignore`:

- Phase 1 report: [PDF (submission copy)](PHASE_1_PROJECT_REPORT.pdf), [Word](PHASE_1_PROJECT_REPORT.docx), [Markdown](PHASE_1_PROJECT_REPORT.md) (built from `report-build/content.js`)
- Phase 1 slides (repo archive): `Presentation/index.html`, `Presentation/FAST_Phase1_Presentation.pdf`, `Presentation/SPEAKER_NOTES_AND_GUIDE.md`

## Project Team

Ayush Malviya (`0801EE231024`), Utkarsh Gupta (`0801EE231109`), and Yash Dwivedi (`0801EE231118`).  
Supervisors: Dr. Arun Parakh and Prof. Sheela Singh Saini.
