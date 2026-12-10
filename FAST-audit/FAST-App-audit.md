# FAST-App audit (revision 3): GitHub vs local, and the Phase-I report

**Compared** GitHub `utkxh7/FAST-App` `main` at `1b20273` (Utkarsh Gupta, 4 Dec 2026) with Ayush Malviya's local working tree  
**Date** 8 December 2026  
**Earlier audits** [revision 1](FAST-App-audit-v1-1b20273.md) (GitHub commit only), [revision 2](FAST-App-audit-v2.md) (local demo rewrite)  
**Project** Feedback Assessment & Solution Tool, Department of Electrical Engineering, SGSITS Indore, Batch E11

## Verdict

The GitHub report (`PHASE_1_PROJECT_REPORT.md` / `.html`) could not be submitted as it was. It describes features as built and tested that are not in the demo, and it reports results that no code or data in the repository supports, including 1,247 submissions, 89.2 % sentiment accuracy and an HTTP 409 test. Its weighting formula also contradicts itself. The local demo, deck, speaker guide and README had already been cut back to an honest browser demo, but the report had not been updated (and the local copy had been deleted).

This revision restores the GitHub report as a baseline and replaces it with a corrected Phase-I report. The report is built from one source into three files: `PHASE_1_PROJECT_REPORT.docx`, `.pdf` (SGSITS UG thesis format) and `.md`. Every result in it was re-run against the current demo on 8 December 2026. A handful of items only the team can settle remain (see "Open items").

## 1. GitHub vs local working tree

| File | GitHub `1b20273` | Local (before this update) | What changed locally |
| --- | --- | --- | --- |
| `index.html` | 674 lines: student, faculty, HoD and NBA views | 140 lines | Student View + Feedback Summary + native receipt `<dialog>` only |
| `app.js` | 429 lines: fixtures, timers, role switch, weighting slider | 311 lines | `localStorage` records with validation, drafts, stable receipts, keyword preview |
| `style.css` | 1,140 lines, Google Fonts | 273 lines | System fonts, print rules, 320 px reflow |
| `README.md` | 111 lines, 4 team members, all features claimed | 31 lines | How to run the demo; team of 3 |
| `Presentation/index.html` | 3,241 lines, 25-page PDF (blank last page) | 2,609 lines, 24-page PDF | Rewritten to match the demo; team of 3 |
| `Presentation/SPEAKER_NOTES_AND_GUIDE.md` | 106 lines | 62 lines | Matches the demo; claims "19 Edge checks" |
| `PHASE_1_PROJECT_REPORT.md` / `.html` | 942 / 779 lines | **Deleted** | No local replacement existed |
| Screenshots and assets | Old UI | Re-captured | Same file names, new images |

**Summary:** locally, everything except the report matched the simplified demo. GitHub still has the original, over-claiming versions of every file, and none of the local work has been committed or pushed.

## 2. Findings on the GitHub report

Line numbers refer to `PHASE_1_PROJECT_REPORT.md` at `1b20273`.

| ID | Severity | Finding | Where | Fix in the new report |
| --- | --- | --- | --- | --- |
| R1 | Critical | **Removed features described as implemented:** credibility weighting, SHA-256 hashing, faculty/HoD dashboards, NBA/ATR analytics, grievance routing, faculty advisories. | §1.6 L419–427; Ch 5 L691–753; §7.1 L808–815; abstract L196–203 | Ch 5 describes only the current demo. Everything else is in §1.6.2, Table 3.1 and Ch 3–4, labelled **Proposed**. |
| R2 | Critical | **Results with no supporting code or data:** 1,247 submissions; confusion matrix and 89.2 % accuracy on 250 comments; < 4.2 ms latency; raw 4.38 vs weighted 4.62; 82.4 % positive; 95.2 % ATR closure (21/22 is 95.45 %); HTTP 409 duplicate test; "eliminates 100 % of spite-induced skew"; "96 % distortion filtered". | L203, L750–751, L760, L769–780, L794–796, L802 | All removed. Ch 6 reports 13 automated checks, 8 keyword phrases and the score arithmetic, all reproducible with `report-build/shots.js` (results in `report-build/checks.json`). |
| R3 | High | **Weighting maths inconsistent.** Called "continuous" but jumps from 0.667 to 0.25 at 50 %. The claimed range w ∈ [0.01, 1] doesn't hold: w = 0 at 0 % attendance, which can make the denominator zero. Table 3.2 bands don't follow the formula (65–74 % gives w 0.85–0.95, but C = 0 gives 0.61–0.69). Raw mean 4.21 should be 4.22. The weighted 4.68 can't be reproduced from the stated inputs. | L537–557, L786–794 | Continuous formula (α = 2/3 at 50 %), floor w_min = 0.01, Table 3.2 and Table 6.3 recomputed by script. The model is labelled analytical, and its untested assumption is stated: a student may stop attending *because* teaching is poor. |
| R4 | High | **Fake results attributed to real faculty.** Invented ratings are tied to named instructors (Dr. Arun Parakh, Prof. Sheela Singh Saini, "Prof. R. C. Sharma", "Prof. M. Verma", Dr. S. K. Sharma). A real student's enrolment number is shown as the signed-in profile. | L692, L749, L761–765, L921–923 | No instructor names attached to any rating. Sample courses only. The schema sketch has no instructor or student names. |
| R5 | High | **Course names contradict each other and the demo** (EE-401 is "Advanced Power Systems", "Power Systems II" and, in the demo, Microprocessors; EE-403 is both Control Systems and Machines Lab). | L699–700, L761–765, L921–923 | Uses the demo's three courses everywhere. |
| R6 | High | **Overstated security:** "guarantees absolute voter privacy", "2²⁵⁶ operations". Enrolment numbers are low-entropy, so anyone with the salt can hash every one in seconds. A hash alone is not anonymity. | L200, L524, L801 | §3.6 explains the limit and proposes separate entitlement and response tables plus restricted salt access. The demo's reference is described as non-secret. |
| R7 | Medium | **Sentiment description wrong:** the report says VADER and a client NLP engine; the demo uses two 7-word lists. | L489, L620, L721–729 | §5.4 lists the exact words and rules. §2.4 separates VADER (literature) from the demo. |
| R8 | Medium | **Citation errors:** Kastrati et al. cited as *IEEE Access* 9:39868 (the 2021 mapping study is *Applied Sciences* 11(9), 3986). Marsh is 1982 in the text and 1984 in the list, with "baises" misspelled. Fielding's initials are "T." instead of "R. T.". MD5, Mayer and Mager are listed but never cited. An "internal monograph" by the supervisors can't be verified. The text uses author-year while the list is IEEE-numbered. Centra (2003) is cited for online response rates but is about grading leniency. | L448–450, L842–856 | 13 references, IEEE-numbered by first citation (the build script checks every reference is cited). Nulty (2008) added for response rates. Unverifiable or unused entries dropped. |
| R9 | Medium | **Not in SGSITS UG thesis format:** no chapter title pages, headers, footers or roman/arabic page numbers; no List of Symbols, plagiarism report or publications page; contents page numbers invented; 15 figures listed but none embedded; HTML copy has only Ch 1, 3, 5, 7; raw TeX in HTML. | whole file | DOCX/PDF on A4 with the template's margins (1 / 0.8 / 1.5 / 1 in), Times New Roman with 12 pt body at 1.5 spacing. Chapter title pages; headers and footers as specified; roman then arabic numbering. Contents, figure and table lists are generated (by LaTeX in the PDF, by Word fields in the DOCX). 9 real figures. |
| R10 | Medium | **Team roster:** four students (with Karan Sankhla, 0801EE231047) vs three in the README, deck and guide. | L18, L53–59, L85–88, L154–169 | Three students. Ayush confirmed on 8 Dec 2026 that Karan Sankhla is no longer in the group; he is removed from every page. |
| R11 | Low | Declaration pre-dated 24/11/2026 and marked "Signed"; checklist says "Ready"; NBA "4.0 target" presented as an NBA rule; abbreviations list has unused entries (GSM, IEM, PEO, PSO, CDN). | L10–21, L164–169, L201, L413 | At Ayush's request (8 Dec 2026) the front pages keep the previous report's wording and signatories, including the declaration date 24/11/2026; only Karan Sankhla is removed. The checklist (a working note, not a thesis page) and the "NBA 4.0 benchmark" are not carried over; abbreviations trimmed to those used. |

## 3. Findings on the current demo (local)

The demo matches the new report. 13 of 13 automated checks pass (Table 6.1 of the report). Remaining issues from revision 2 that are acceptable for Phase-I but should be fixed or stated:

| ID | Severity | Finding |
| --- | --- | --- |
| N03 | Low | One malformed stored record disables all three courses, and there is no "Reset demo data" button. On a shared lab PC the next user sees earlier receipts. |
| N04 | Low | Keyword list quirks. `fast` is an improvement word, so "FAST is helpful" reads Mixed. Negation only flips praise ("not confusing" reads Constructive). Hindi isn't handled. The report states these limits. |
| N05 | Info | The receipt reference is the submission time in base 36. It is predictable, which is fine for a local demo, and the report says so. |
| N06 | Low | The 762 KB seal is used as a 52 px icon and duplicated in `Presentation/`. `Presentation/screenshots/` has 7 byte-identical duplicates. |
| N02 | Resolved for the report | The deck and guide claim "19 Edge checks" with no evidence in the repo. The report now cites only the 13 checks in `report-build/shots.js`. The deck and guide wording is unchanged. |

## 4. What this update changed

| File | Change |
| --- | --- |
| `PHASE_1_PROJECT_REPORT.docx` / `.pdf` | **New.** Submission copy in the SGSITS UG thesis format. |
| `PHASE_1_PROJECT_REPORT.md` | Regenerated from the same source as the DOCX. |
| `PHASE_1_PROJECT_REPORT.html` | Removed: the PDF replaces it, and keeping a third copy invites drift. |
| `report-build/` | `content.js` (report text, single source), `tex.js` (PDF through pdfLaTeX), `build.js` (DOCX and MD), `shots.js` (13 checks and screenshots), `diagrams.js` (figures), `figures/`, `checks.json`, `README.md` (how to rebuild). |
| `README.md` | Links to the PDF, DOCX and MD report. |
| `.gitignore` | Adds `graphify-out/` and `report-build/tex/` (LaTeX build files). |
| `FAST-audit/FAST-App-audit.md` | This file. The previous version is kept as `FAST-App-audit-v2.md`. |

To rebuild after editing `report-build/content.js` (`shots.js` also needs the demo served with `python -m http.server 3000 --bind 127.0.0.1` from the repo root):

```
cd report-build
npm install
node shots.js      # optional: re-run checks and screenshots
node diagrams.js   # optional: redraw figures
node tex.js        # PDF, needs MiKTeX or TeX Live
node build.js      # DOCX and MD
```

The PDF is built with LaTeX rather than exported from Word, because the Word install on this PC is unlicensed and cannot save or export (opening and reading work). In the DOCX the contents, figure and table lists are Word fields; Word offers to update them when the file is opened, which fills in the page numbers. The PDF is the copy to print.

## 5. Open items for the team

1. **Roster:** settled. Three students (Utkarsh Gupta, Yash Dwivedi, Ayush Malviya); Karan Sankhla removed as confirmed by Ayush.
2. **Title:** kept exactly as registered ("…A Novel Closed-Loop … with Attendance-Weighted Credibility and Real-Time Sentiment Analysis"). Phase-I only proposes those two features, so ask the supervisors whether the title should change.
3. **Names to fill in:** the two TEPREC members are still "[Name of TEPREC Member 1/2]", as in the previous report.
4. **To do by hand:** sign the front pages, and attach the signed plagiarism report (placeholder page included).
5. **Reference to verify:** [1], the NBA manual edition, against the copy the department uses.
6. **Print check:** print one page of the PDF and measure the margins (set to the template's 1 / 0.8 / 1.5 / 1 in). Print at "Actual size", not "Fit to page".
7. **Sync with GitHub:** none of the local work (demo, deck, report) is on `utkxh7/FAST-App` yet. Agree with Utkarsh before committing or pushing.
