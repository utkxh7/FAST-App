# FAST — Feedback Assessment & Solution Tool
## Phase 1 Presentation Guide & Viva Preparation

**SGSITS Indore · Department of Electrical Engineering**

**B.Tech Major Project · Session 2026–27 · Batch E11**

**Team members**

Utkarsh Gupta (0801EE231109), Yash Dwivedi (0801EE231118), and Ayush Malviya (0801EE231024).

**Project supervisors**

Dr. Arun Parakh and Prof. Sheela Singh Saini.

## Present the project

- Open [the web slideshow](index.html) in Edge or Chrome, or use the [24-page PDF](FAST_Phase1_Presentation.pdf).
- Use **Left / Right** to change slides, **Home / End** to jump, and **F** to enter fullscreen. Visible controls also support navigation, zoom, and PDF printing. Press **Escape** to leave fullscreen.
- To demonstrate the app, run `python -m http.server 3000 --bind 127.0.0.1` from the project root. Open [the local FAST demo](http://127.0.0.1:3000/). Start with a fresh browser profile to show three pending sample courses.

## Speaking plan (10–12 minutes)

| Speaker | Slides | What to cover | Time |
| --- | --- | --- | --- |
| Utkarsh Gupta | 1–8 | Introduce FAST, explain the course feedback problem, and compare the demo with other approaches. | 3–4 min |
| Yash Dwivedi | 9–16 | Explain the project scope, browser architecture, draft and submission states, and local data model. | 3–4 min |
| Ayush Malviya | 17–24 | Demonstrate the portal, explain the calculation and what was tested, then take questions. | 4 min |

## Live demonstration (slides 17–20)

1. Open **Student View** and choose **EE-401**. Point out the three course cards and their statuses.
2. Enter ratings **5, 4, 3, 4**. Explain that EE-403 also offers an optional lab rating. Use **Save Draft**, reload, then choose **Resume Draft**.
3. Add a sample comment such as “Clear explanations. More practice examples would help.” Explain the simple keyword preview. Check **Mark for review in this demo** to show the summary count.
4. Submit, note the receipt reference, and reopen the receipt from the course card. The reference stays the same after a reload.
5. Open **Feedback Summary**. The sample response yields **4.00/5** because the teaching score is the mean of the four ratings. Point out the single submission and single review flag. Both receipt and summary can be printed.

## Viva questions

**What is working today?**

The demo runs end to end in one browser. It saves course feedback and drafts, generates a stable receipt after submission, and calculates summary scores from the stored ratings.

**How does the demo retain feedback?**

JavaScript stores one draft or submitted record for each course using browser `localStorage`. Saved data is available after reload at the same URL and browser profile. Clearing the demo's site data resets it.

**Is the keyword preview a trained model?**

The current preview matches a small list of English terms and handles simple negation. It shows Positive, Constructive, or Mixed when it finds matches. It is a demonstration aid and no accuracy estimate is claimed.

**Does the review flag send a grievance or identify a student?**

The flag only contributes to the local count. The app uses sample courses and accepts no student sign-in. The demo should use example text without personal details.

**How does this connect to Electrical Engineering?**

FAST demonstrates a feedback loop in software. The form collects observations, the summary makes patterns visible, and a department could use those observations to guide teaching changes in a future institutional workflow.

**What did we verify?**

Nineteen Edge checks exercised form validation, drafts and receipts across reloads, correct summary totals, printing, a 320 px viewport, and recovery after a simulated storage write error.
