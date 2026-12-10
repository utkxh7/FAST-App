# FAST — Feedback Assessment & Solution Tool

**SGSITS Indore · Electrical Engineering · B.Tech Major Project · Batch E11**

FAST is a browser-based demo for collecting course feedback and reviewing simple summaries.

## Run the demo

From this folder, run `python -m http.server 3000 --bind 127.0.0.1` and open [FAST on localhost](http://localhost:3000). It uses plain HTML, CSS, and JavaScript without a package install or build step.

1. Choose a sample course in **Student View**.
2. Rate the four teaching questions. The lab course also has an optional lab rating. Add a sample comment or mark the evaluation for local review.
3. Use **Save Draft** to return to the form later, or **Submit Feedback** to finish the evaluation and get a receipt.
4. Open **Feedback Summary** to see the number of submissions, teaching averages, and review flags. The receipt and summary can be printed.

Each sample course accepts one submission per browser origin. Drafts and submissions persist in local browser storage and can be reset by clearing site data for the demo. Use the same browser profile and URL to retrieve saved work. The demo uses sample course details and stores feedback locally, so use sample comments without personal details.

## Project materials

- Phase 1 report: [PDF (submission copy)](PHASE_1_PROJECT_REPORT.pdf), [Word](PHASE_1_PROJECT_REPORT.docx), [Markdown](PHASE_1_PROJECT_REPORT.md). All three are built from `report-build/content.js`; see `report-build/README.md`.
- [Phase 1 presentation](Presentation/index.html)
- [Presentation PDF](Presentation/FAST_Phase1_Presentation.pdf)
- [Speaker guide](Presentation/SPEAKER_NOTES_AND_GUIDE.md)

The Phase 1 materials include proposed features for a future institutional platform. The demo workflow above describes the current implementation.

## Project team

Utkarsh Gupta, Yash Dwivedi, and Ayush Malviya.

Supervisors Dr. Arun Parakh and Prof. Sheela Singh Saini.
