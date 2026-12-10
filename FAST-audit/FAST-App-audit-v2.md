# FAST-App repository audit (revision 2)

**Reviewed state** `main` at `1b20273` plus uncommitted working-tree changes (37 modified files)  
**Previous audit** [FAST-App-audit-v1-1b20273.md](FAST-App-audit-v1-1b20273.md), committed revision only  
**Review date** 6 December 2026  
**Project** Feedback Assessment & Solution Tool, SGSITS Electrical Engineering, Batch E11

## Verdict

**The demo, slides, speaker guide, and README are now honest and consistent with each other. The Phase-1 thesis report is not.** The portal was rebuilt as a small browser demo: three sample courses, four 1–5 ratings, an optional lab rating, a keyword preview, drafts and submissions saved in `localStorage`, a stable receipt, and a local summary. Credibility weighting, the faculty/HoD views, NBA/ATR analytics, SHA-256 receipts, and sentiment percentages were removed. `PHASE_1_PROJECT_REPORT.md` and `.html` were not touched and still describe all the removed features as implemented and tested. Fix the report and the team roster before the viva.

| Area | Status |
| --- | --- |
| Portal (`index.html`, `app.js`, `style.css`) | Rewritten. Prior app findings F01–F06 and F11–F12 resolved or removed with the features; F13 mostly resolved. New issues are minor (N03–N05). |
| Presentation deck and PDF | Rewritten to match the demo. 24 slides, 24 PDF pages; the blank page 25 is gone. |
| Speaker guide, README | Rewritten to match the demo. |
| Thesis report (MD + HTML) | Unchanged. Now contradicts the demo in every implementation chapter. |
| Tests, CI, backend | Still none tracked. |

> **Update, 8 December 2026.** `PHASE_1_PROJECT_REPORT.md` and `.html` were rewritten to match the demo (see "Report rewrite" at the end). R01 and most of R02 are closed. N01 (team roster) and the author-side items listed there remain.

## What changed since the previous audit

| Item | Before (`1b20273`) | Now (working tree) |
| --- | --- | --- |
| `app.js` | 384 lines, fixtures, timers, role switch, weighting slider | 273 lines, `localStorage` records, validation, no fixtures |
| `index.html` | 626 lines, student + faculty + HoD + NBA modal | 130 lines, Student View + Feedback Summary + native receipt `<dialog>` |
| `style.css` | 999 lines, Google Fonts | 235 lines, system fonts, print rules, 320 px reflow |
| Courses | EE-401/402/403 cards, "3 of 4 done" | EE-401 Microprocessors, OS & Embedded Architectures; EE-402 Linear Control Systems & State Space; EE-403 Electrical Machines & Drives Laboratory |
| Ratings | 5-star buttons, lab matrix grid, positive defaults | Four labeled radio groups (clarity, pace, practice, support), one optional lab `<select>` for EE-403 only, no defaults |
| Sentiment | "Positive (76%)", VADER label, stale tags | "Keyword preview · Positive / Constructive / Mixed · terms", no percentages |
| Receipt | Random token on every open, fixed fake hash | `FAST-<course>-<base36 time>`, saved once, reopens unchanged |
| Grievance | "Confidential routing to HoD" | "Mark for review in this demo", counted locally only |
| Deck | 25 PDF pages, React/MySQL, weighting, NBA | 24 pages, browser-only architecture, "19 browser checks passed" |
| Team on deck and guide | 4 members | 3 members (Karan Sankhla removed) |
| Tracked media (working tree) | 17.23 MB | 8.16 MB across 34 PNG/PDF files |

## Current demo screens

These five images are referenced by slides 17–20 and match the current code. They are the figures the thesis report lists as 5.2–5.6 but never embeds.

| Student View (Fig. 5.2) | Evaluation form (Fig. 5.3) |
| --- | --- |
| ![Student View](../Presentation/assets/tool_student_dashboard.png) | ![Evaluation form](../Presentation/assets/tool_feedback_form.png) |
| **Keyword preview (Fig. 5.4)** | **Receipt (Fig. 5.5)** |
| ![Keyword preview](../Presentation/assets/tool_sentiment_engine.png) | ![Receipt](../Presentation/assets/tool_receipt_modal.png) |

**Feedback Summary (Fig. 5.6)**

![Feedback Summary](../Presentation/assets/tool_analytics_dashboard.png)

**Deck contact sheet (24 slides)**

![Deck proof](fast-deck-proof.png)

## Status of previous findings

| ID | Previous finding | Status | Evidence now |
| --- | --- | --- | --- |
| F01 | Receipts and grievance copy claimed secure recording | **Resolved (demo)** | `saveFeedback` writes the record before the receipt opens; receipt says "Saved in this browser". [app.js L148](../app.js) |
| F02 | Identity and roles only in UI | **Resolved (demo)**, open in report | No names or enrollment numbers in the app. Report schema still links pseudonym, attendance, text, and receipt. [Report L898](../PHASE_1_PROJECT_REPORT.md) |
| F03 | No stable receipt | **Resolved** | One record per course; `reference` and `submittedAt` are stored and re-rendered. [app.js L175](../app.js) |
| F04 | Inconsistent survey state | **Resolved** | Card labels, counts, and summary all derive from `records`. Forms start blank. |
| F05 | NBA button exited analytics | **Removed** | Tabs bind only to `[data-view]`. |
| F06 | Dead controls, generic print | **Resolved** | Save Draft works; dead navigation removed; `@media print` isolates the open receipt. |
| F07 | API/schema lacked eligibility | **Open** | Report Appendix A/B unchanged. |
| F08 | Weighting model unsound | **Removed from app, open in report** | Abstract, Ch 3.3, 5.6, 6.3, 7.1 unchanged. |
| F09 | Sentiment overstated | **Resolved in app and deck, open in report** | Deck says "no accuracy estimate". Report still claims 89.2% and <4.2 ms. Residual lexicon issues in N04. |
| F10 | Accreditation figures illustrative | **Removed from app, open in report** | Report 5.6 still cites 1,247 submissions, 95.2% ATR, 4.0 NBA target. |
| F11 | Controls lacked names | **Resolved** | `fieldset`/`legend` radio groups, labeled `select` and `textarea`, `aria-live` on preview and status. |
| F12 | Modal focus, reflow | **Resolved** | Native `<dialog>` with `showModal`, autofocus Close, Escape; grid uses `minmax(min(100%,16rem),1fr)`. |
| F13 | Contrast, deck keyboard | **Mostly resolved** | App text colors pass 4.5:1. Deck skips keys on focused buttons/links and shows controls on `:focus-within`. Single-character shortcuts (F, P, +, −, 0) remain global (N07). |
| F14 | Printable thesis incomplete | **Open** | HTML still has only Ch 1, 3, 5, 7, no contents page, 6 raw `$$` TeX blocks. |
| F15 | Slides, report, portal disagree | **Partly resolved** | Deck, guide, README, and app agree. Report disagrees (R01). Team roster now disagrees (N01). PDF page count fixed. |
| F16 | No quality gates; heavy assets | **Partly resolved** | Google Fonts removed; README folder casing fixed. Still no tests or CI; 762 KB seal duplicated (N06). |

## New findings: project

| ID · Priority | Finding | Fix |
| --- | --- | --- |
| **N01 · P0** | **Team roster mismatch.** Deck slides 1 and 24 and the speaker guide list three members. Karan Sankhla (0801EE231047) appears in README, report cover, recommendation, certificate, declaration, and acknowledgement. Supervisor is "Prof. Arun Parakh" in deck/guide and "Dr. Arun Parakh, Associate Professor" in README/report. [Deck L1494](../Presentation/index.html), [Guide](../Presentation/SPEAKER_NOTES_AND_GUIDE.md) | Confirm the team and title with the department, then make all five documents match. |
| **N02 · P1** | **Test claim not reproducible.** Slide 22 and the guide state 19 Edge checks passed. No test script, harness, or result log is in the repository. [Deck L2331](../Presentation/index.html) | Commit the checks (or a checklist with dated results) or soften the claim. |
| **N03 · P2** | **One bad record disables the whole demo.** `readRecord` throws on any malformed key; `refreshRecords` then disables all three courses and blames browser storage. There is no reset control, and on shared lab PCs the next user sees earlier receipts and comments. [app.js L31–65](../app.js) | Skip or discard invalid records per course and add a "Reset demo data" button. |
| **N04 · P2** | **Keyword lexicon quirks.** Offline checks of the current `updateSentiment`: "FAST is helpful" → Mixed (the product name is in `improvementWords`); "Not confusing at all" → Constructive (negation only flips praise); "No more doubts, excellent" → Mixed; "Lab equipment never works" and Hindi text → no match. [app.js L18–19, L237](../app.js) | Drop `fast` from the list, negate both lists, and document the scope as an English keyword aid. |
| **N05 · P3** | **Receipt reference is a timestamp.** `FAST-EE-401-` plus base-36 milliseconds is predictable and could collide across browsers. Acceptable for a local demo; it should not be described as a verification token. [app.js L175](../app.js) | Keep the "Saved in this browser" wording; use a server-issued ID in Phase 2. |
| **N06 · P2** | **Asset hygiene.** The 762 KB seal serves as a 52 px header image and favicon, and an identical copy sits in `Presentation/`. `Presentation/screenshots/` (25 files, 2.94 MB) is referenced by nothing, holds 7 byte-identical duplicates (`slide_01`=`slide_logo_01`=`slide_major_01`, `slide_17–20`=`pres_slide_17–20`, `slide_02`=`slide_logo_02`, `slide_24`=`slide_major_24`), and lacks slides 03, 06, 08–11, 22. `FAST-audit/` and `graphify-out/` are untracked and not in `.gitignore`. | Resize the seal (~30 KB), delete duplicates or regenerate the full set, and ignore or relocate audit output. |
| **N07 · P3** | **Deck details.** Single-character shortcuts are document-wide (WCAG 2.1.4). The CSS names `JetBrains Mono`, which is no longer loaded, so it falls back to the system monospace font. | Limit shortcuts to when the slide area has focus; remove the unused font name. |

## New findings: Phase-1 thesis report

The report (MD 66 KB, HTML 47 KB) has no changes since `1b20273`. Every chapter that describes the prototype now contradicts it.

### R01 · P0 · Report describes a prototype that no longer exists

| Report section | Report claims | Current demo |
| --- | --- | --- |
| Abstract, 1.4, 1.6, 7.1 | Credibility weighting, bidirectional faculty channel, SHA-256 anonymity, NBA/ATR dashboard implemented | None of these exist; demo is student-side only |
| 5.1 | Inter and JetBrains Mono Google Fonts | Segoe UI / system font, no external fonts |
| 5.2 | Logged-in profile (Utkarsh Gupta, enrollment no.), 4 courses, progress bars, deadline 15 Oct 2026 | No sign-in, 3 sample courses, status pills, no deadline |
| 5.3 | 5-star widgets with hover labels; lab matrix grid (Poor–Excellent) | 1–5 radio groups; one optional lab select on EE-403 |
| 5.4 | "😊 Positive (88%)", `#hashtags`, escalation to HoD | "Keyword preview · Mixed · clear, more"; local review flag |
| 5.5 | Async queue, salted SHA-256, integrity hash, instructor name, token `FAST-2026-EE401-9042` | Synchronous local save; reference `FAST-EE-401-MXC60Q5L` |
| 5.6 | HoD view, weighting toggle 4.38 → 4.62, KPIs 1,247 / 82.4% / 95.2%, benchmark bars, ATR ledger | Feedback Summary: submitted count, mean score, review count, per-course list |
| 6.1–6.4 | 1,247-row dataset, 250-comment confusion matrix, spite test, HTTP 409 duplicate test | No dataset, backend, or tests in repo |
| Course names | EE-401 = Power Systems II / Advanced Power Systems; EE-403 = Machines Lab (5.2), Linear Control (6.1), Linear Control & State Space (SQL) | EE-401 Microprocessors…, EE-402 Linear Control…, EE-403 Electrical Machines & Drives Lab |
| Sentiment classes | Positive/Constructive/Balanced (FR-4), Positive/Constructive/Neutral (Table 6.1) | Positive/Constructive/Mixed |

**Fix:** Rewrite Ch 5 from the current code and the five screenshots above. Move weighting, bidirectional loop, hashing, and NBA reporting to "Proposed design (Phase 2)". Remove or label Chapter 6 figures as hypothetical unless the data and scripts are added. Regenerate the HTML from the corrected Markdown.

### R02 · P1 · Internal defects in the report

| Defect | Location |
| --- | --- |
| Contents lists 4.2 "Level-0 & Level-1 DFD", 4.4 "ER Architecture", 4.5 "REST API", and 6.5 "Responsiveness"; the body has one DFD, no ER section, REST API as 4.4, and no 6.5 | [L207](../PHASE_1_PROJECT_REPORT.md), [L611–665](../PHASE_1_PROJECT_REPORT.md) |
| 15 figures listed, none embedded; only Fig 1.1 and the DFD exist as ASCII art | [L268](../PHASE_1_PROJECT_REPORT.md) |
| Checklist says Declaration "Signed" and Recommendation "Ready"; signatures are blank and `[Name of TEPREC Member 1/2]` placeholders remain | [L18](../PHASE_1_PROJECT_REPORT.md), [L102](../PHASE_1_PROJECT_REPORT.md) |
| Checklist claims a 420-word abstract; it has 367 words | [L190](../PHASE_1_PROJECT_REPORT.md) |
| α is called "continuous sigmoidal" but jumps from 0.25 to 0.667 at 50%; w = 0 at 0% attendance breaks the stated w ∈ [0.01, 1]; Table 3.2 "effective" ranges do not follow w = α(0.70 + 0.30C) | [L530–560](../PHASE_1_PROJECT_REPORT.md) |
| Table 6.2 raw mean is (100×4.70 + 15×1)/115 = 4.217, which rounds to 4.22, not 4.21 | [L793](../PHASE_1_PROJECT_REPORT.md) |
| Text cites "Marsh, 1982"; reference 1 is 1984 and misspells "biases". Reference 12 author should be "R. T. Fielding". | [L448](../PHASE_1_PROJECT_REPORT.md), [L842–853](../PHASE_1_PROJECT_REPORT.md) |
| IEEE numeric style is not used in the body (no `[n]` markers). References 5–12 and 15 are never cited; ref 10 (MD5) is unrelated; ref 15 is an internal monograph by the supervisors that needs confirmation. | [L840](../PHASE_1_PROJECT_REPORT.md) |
| Abbreviations GSM, IEM, PEO, PSO are listed but never used | [L306–321](../PHASE_1_PROJECT_REPORT.md) |
| HTML version: chapters 2, 4, 6, appendices, and contents page missing; equations print as raw TeX | `PHASE_1_PROJECT_REPORT.html` |
| NFR-3 requires 44 × 44 px targets; the demo's rating labels are 32 px tall (meets WCAG 2.2 AA 24 px, not the stated NFR) | [L525](../PHASE_1_PROJECT_REPORT.md), [style.css](../style.css) |

## Remediation order

1. **Before the viva.** Resolve N01 (team and supervisor names). Rewrite report Ch 1.6, 5, 6, 7 and the abstract to match the demo (R01). Embed the five screenshots as Figs 5.2–5.6. Fix the contents, placeholders, maths, and references (R02). Back the "19 checks" claim (N02).
2. **Small demo fixes.** Per-course record recovery and a reset button (N03); lexicon fixes (N04); resize the seal and clean `Presentation/screenshots/` (N06).
3. **Before any real pilot.** Unchanged from the previous audit: server-side sign-in, course and survey scope, durable validated submissions, one response per eligible student, a restricted grievance process, and validated analytics before weighting or accreditation use (F07, F08, F10).

## Verification record

| Check | Result |
| --- | --- |
| Diff review | `git diff` against `1b20273`: 37 modified files (4 app/docs, 2 deck text, 31 images/PDF). Report MD/HTML unchanged. |
| Syntax | Node 24.20.0 `--check` passed for `app.js` and the deck's inline script. |
| Keyword preview | Ran the current `updateSentiment` against 8 phrases in Node with a DOM stub; results listed in N04. "The lectures were not helpful" now returns Constructive (previously Positive 76%). |
| PDF | Presentation PDF page tree `/Count 24` (previously 25). Thesis template 14 pages. |
| Images | Viewed all 5 deck assets, slides 01, 12, 23, and the deck contact sheet; they match the current code and deck. MD5 hashes identified 7 duplicates. |
| References | All deck image `src` paths resolve. Deck links: GitHub repo, WHATWG Web Storage, W3C dialog pattern, VADER DOI `10.1609/icwsm.v8i1.14550`. |
| Report | Counted abstract words, checked confusion-matrix arithmetic (223/250 = 89.2%, consistent but unsupported), recomputed Tables 3.2 and 6.2, and matched contents entries to body headings. |
| Not done | No live browser run, screen-reader pass, or print-to-PDF margin check of the thesis against `UG THESIS FORMAT.pdf`. No tests or CI exist to run. |

## Report rewrite (8 December 2026)

`PHASE_1_PROJECT_REPORT.md` was rewritten and `PHASE_1_PROJECT_REPORT.html` regenerated from it, so both now carry all seven chapters, the contents, lists, references and both appendices. Structure, front matter, and cover/title text are unchanged.

| Finding | Result |
| --- | --- |
| R01 prototype mismatch | Closed. Ch 1.6, 3, 4, 5, 6, 7, the abstract and Table 2.1 describe the current demo. Credibility weighting, hashing, grievance routing, advisories, ATR and NBA reporting are labelled *Proposed*. |
| Fabricated results (1,247 submissions, 89.2% accuracy, 4.38 to 4.62, HTTP 409 test, instructor names) | Removed. Ch 6 now reports only what was run: syntax checks, 8 keyword-preview phrases, and the 4.00 / 5 score check. The team's 19 Edge checks are cited as team-reported. |
| Course names and sentiment labels | EE-401/402/403 and Positive / Constructive / Mixed now match the app. |
| Weighting maths | Formula made continuous (α = 2/3 at 50%). Worked example corrected (4.67 vs 4.99). Table 6.3 recomputed (4.22 unweighted; 4.61 at 25%, 4.69 at 10%). Labelled analytical, not an experiment. |
| Contents, figures, tables | Contents matches headings. Five demo screenshots embedded as Figs 5.1–5.5; Figs 1.1 and 4.1–4.3 are text diagrams. |
| Equations | Plain text, no raw TeX, in both MD and HTML. |
| Citations | 13 references, numbered in order, every one cited. Kastrati et al. corrected to *Applied Sciences* 11(9), 3986. Marsh year and spelling fixed. Unrelated or unverifiable sources (MD5, Mayer, Mager, internal monograph) dropped. |
| Abbreviations | Unused entries removed. |
| Print | Page margin comes from `@page` only; screen padding is removed in print. |

Still open for the authors:
- **N01** Team roster and supervisor titles (deck/guide vs report/README).
- Signatures, TEPREC member names, and the declaration dates.
- The title still says "with attendance-weighted credibility and real-time sentiment analysis"; Phase-I only demonstrates the keyword preview. Ask the supervisors whether to keep it.
- Refs [3], [10], [11] (NBA SAR, SGSITS curriculum, RGPV ordinance) need checking against the official documents.
- Attach the 19-check Edge checklist (N02), and verify print margins on the exported PDF against `UG THESIS FORMAT.pdf`.
