# FAST — Feedback Assessment & Solution Tool

**SGSITS Indore · Electrical Engineering · B.Tech Major Project · Batch E11**

FAST is a browser-based demo for collecting course feedback and reviewing simple summaries.

## Run the demo

From this folder, run `python -m http.server 3000 --bind 127.0.0.1` and open [FAST on localhost](http://localhost:3000). It uses plain HTML, CSS, and JavaScript without a package install or build step.

1. Open the app and sign in from the **SGSITS – MPOnline ERP** demo login bar as **Ayush Malviya (`0801EE231024`)**, **Dr. Arun Parakh (`EED-FAC-01`)**, **Prof. Sheela Singh Saini (`EED-FAC-02`)**, or **Dr. Shailendra Kumar Sharma (`EED-HOD-01`)**.
2. In the Student ERP portal, use the active sidebar items (**Dashboard**, **Course Feedback (FAST)**, **Notice Board**) while non-FAST legacy ERP links stay cleanly locked.
3. Evaluate **EE42602T**, **EE42703T**, or **EE42498P** (**Major Project Phase I**, which adds an optional Lab & Viva rating) using the 1–5 pill controls. Use **Save Draft** to resume across reloads, or **Submit Feedback** to receive a persistent `FAST-<COURSE>-...` printable receipt.
4. Switch to **Faculty** to review anonymized insights, explore the **Equations (3.2)–(3.4) Credibility Simulator**, and publish advisories, or sign in as **HoD** to log ATR closures back to the Student Notice Board. Use **Reset Demo** in the header to restore the clean `0 of 3 submitted` state.

Each sample course accepts one submission per browser origin. Session state, drafts, submissions, advisories, and ATR actions persist locally in `localStorage` under the `fast-demo-v1:*` namespace without a backend server; do not enter real personal or confidential information.

## Project materials

- Phase 1 report: [PDF (submission copy)](PHASE_1_PROJECT_REPORT.pdf), [Word](PHASE_1_PROJECT_REPORT.docx), [Markdown](PHASE_1_PROJECT_REPORT.md). All three are built from `report-build/content.js`; see `report-build/README.md`.
- [Phase 1 presentation](Presentation/index.html)
- [Presentation PDF](Presentation/FAST_Phase1_Presentation.pdf)
- [Speaker guide](Presentation/SPEAKER_NOTES_AND_GUIDE.md)

The Phase 1 materials include proposed features for a future institutional platform. The demo workflow above describes the current implementation.

## Project team

Ayush Malviya (0801EE231024), Utkarsh Gupta (0801EE231109), and Yash Dwivedi (0801EE231118).

Supervisors Dr. Arun Parakh and Prof. Sheela Singh Saini.
