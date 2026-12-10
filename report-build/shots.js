// Automated Playwright verification (Edge/Chrome/Chromium) for SGSITS MPOnline ERP + FAST Portal.
// Captures screenshots for both the thesis report and Phase-1 presentation slides.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const URL = "http://127.0.0.1:3000/";
const OUT = path.join(__dirname, "figures");
const DECK_ASSETS = path.resolve(__dirname, "..", "Presentation", "assets");
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(DECK_ASSETS, { recursive: true });

const results = [];
const check = (name, pass, detail = "") => results.push({ name, pass: !!pass, detail: String(detail) });

async function launchBrowser() {
    for (const opts of [{ channel: "msedge" }, { channel: "chrome" }, {}]) {
        try {
            return await chromium.launch(opts);
        } catch {
            // Try next browser
        }
    }
    throw new Error("Could not launch Edge, Chrome, or Chromium via Playwright.");
}

(async () => {
    const browser = await launchBrowser();
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1.5 });
    const runtimeErrors = [];
    page.on("pageerror", (err) => runtimeErrors.push("pageerror: " + err.message));
    page.on("console", (msg) => {
        if (msg.type() === "error") runtimeErrors.push("console: " + msg.text());
    });

    await page.goto(URL);
    await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
    await page.reload();

    // 1. Login gate displays SGSITS MPOnline ERP and quick demo logins (Ayush Malviya + EED Faculty/HoD)
    const loginVisible = await page.isVisible("#loginView");
    const loginText = await page.textContent("#loginView");
    check("ERP login gate displays Ayush Malviya and EED faculty/HoD demo roles",
        loginVisible && loginText.includes("Ayush Malviya") && loginText.includes("Dr. Arun Parakh") && loginText.includes("Dr. Shailendra Kumar Sharma"));
    await page.screenshot({ path: path.join(OUT, "fig_login.png"), fullPage: false });

    // 2. Sign in as Student (Ayush Malviya) -> ERP Dashboard loads with VII-Sem EE subjects & locked sidebar items
    await page.click("[data-role-login='student']");
    const dashHeading = (await page.textContent("#dashHeading")).trim();
    const lockedCount = await page.locator(".erp-nav-item.is-locked[disabled]").count();
    const dashText = await page.textContent("#panelDashboard");
    check("Student ERP Dashboard shows Ayush Malviya, VII-Sem EE subjects, and locked non-FAST ERP links",
        dashHeading.includes("AYUSH MALVIYA") && lockedCount >= 8 && dashText.includes("EE42602T") && dashText.includes("EE42703T"),
        `locked=${lockedCount}`);
    await page.screenshot({ path: path.join(OUT, "fig_dashboard.png"), fullPage: false });
    fs.copyFileSync(path.join(OUT, "fig_dashboard.png"), path.join(DECK_ASSETS, "tool_student_dashboard.png"));

    // 3. Open Course Feedback (FAST) inside ERP sidebar -> shows 3 pending courses
    await page.click("[data-panel='fast']");
    const completion = (await page.textContent("#completion")).trim();
    const pills = await page.$$eval(".status-pill", (els) => els.map((e) => e.textContent.trim()));
    check("FAST module opens from ERP sidebar showing 0 of 3 submitted",
        completion === "0 of 3 submitted" && pills.filter((p) => p === "Pending").length >= 3,
        completion);

    // 4. Optional lab rating appears only for EE42498P
    await page.click("[aria-label='Start Evaluation for EE42602T']");
    const labHiddenTheory = await page.isHidden("#labSection");
    await page.click("[aria-label='Start Evaluation for EE42498P']");
    const labVisiblePractical = await page.isVisible("#labSection");
    check("Optional lab/project rating appears only for EE42498P", labHiddenTheory && labVisiblePractical);

    // 5. Submit blocked while teaching questions incomplete
    await page.click("[aria-label='Start Evaluation for EE42602T']");
    await page.check("input[name=clarity][value='5']");
    await page.click("#submitFeedback");
    const blockedStored = await page.evaluate(() => localStorage.getItem("fast-demo-v1:EE42602T"));
    check("Submit is blocked while a teaching question is unanswered", blockedStored === null);

    // 6. Save draft & verify session + draft survive reload inside ERP
    await page.check("input[name=pace][value='4']");
    await page.click("#saveDraft");
    await page.reload();
    const stillLoggedIn = await page.isVisible("#erpShell");
    const draftLabel = (await page.textContent("[aria-label^='Resume Draft for EE42602T']")).trim();
    await page.click("[aria-label='Resume Draft for EE42602T']");
    const restored = await page.evaluate(() => [
        document.querySelector("input[name=clarity]:checked")?.value,
        document.querySelector("input[name=pace]:checked")?.value
    ]);
    check("ERP session and saved draft survive page reload", stillLoggedIn && draftLabel === "Resume Draft" && restored.join() === "5,4", restored.join());

    // 7. Complete EE42602T, inspect keyword preview & capture form screenshots
    await page.check("input[name=practice][value='3']");
    await page.check("input[name=support][value='4']");
    await page.fill("#comment", "Clear explanations. More practice examples would help.");
    await page.check("input[name=flagged]");
    const preview = (await page.textContent("#sentiment")).trim();
    await page.locator("#feedbackSection").screenshot({ path: path.join(OUT, "fig_form.png") });
    fs.copyFileSync(path.join(OUT, "fig_form.png"), path.join(DECK_ASSETS, "tool_feedback_form.png"));
    await page.locator("#comment").evaluate((el) => el.closest(".form-section").id = "commentSection");
    await page.locator("#commentSection").screenshot({ path: path.join(OUT, "fig_preview.png") });
    fs.copyFileSync(path.join(OUT, "fig_preview.png"), path.join(DECK_ASSETS, "tool_sentiment_engine.png"));
    check("Keyword preview for sample comment returns Mixed", preview.includes("Mixed") && preview.includes("clear") && preview.includes("more"), preview);

    // 8 & 9. Submit EE42602T -> Receipt score 4.00 / 5 and FAST-EE42602T-<time>
    await page.click("#submitFeedback");
    const score = (await page.textContent("#receiptScore")).trim();
    const ref1 = (await page.textContent("#receiptReference")).trim();
    check("Receipt shows teaching score 4.00 / 5 for ratings 5, 4, 3, 4", score === "4.00 / 5", score);
    check("Receipt reference follows FAST-EE42602T-<time> pattern", /^FAST-EE42602T-[0-9A-Z]+$/.test(ref1), ref1);
    await page.locator("#receiptDialog").screenshot({ path: path.join(OUT, "fig_receipt.png") });
    fs.copyFileSync(path.join(OUT, "fig_receipt.png"), path.join(DECK_ASSETS, "tool_receipt_modal.png"));
    await page.click("#receiptDialog button[type=submit]");

    // 10. Reload preserves receipt reference & prevents duplicate submit
    await page.reload();
    await page.click("[aria-label='View Receipt for EE42602T']");
    const ref2 = (await page.textContent("#receiptReference")).trim();
    const formHidden = await page.isHidden("#feedbackSection");
    check("Same receipt reference persists after reload; form stays locked", ref1 === ref2 && formHidden, ref2);
    await page.click("#receiptDialog button[type=submit]");

    // 11. Submit EE42498P with lab rating 5 & check Student summary (2 submitted, mean 4.25 / 5)
    await page.click("[aria-label='Start Evaluation for EE42498P']");
    for (const [n, v] of [["clarity", 5], ["pace", 5], ["practice", 4], ["support", 4]]) {
        await page.check(`input[name=${n}][value='${v}']`);
    }
    await page.selectOption("#labRating", "5");
    await page.click("#submitFeedback");
    const labVal = (await page.textContent("#receiptLab")).trim();
    await page.click("#receiptDialog button[type=submit]");
    const stuTotal = (await page.textContent("#totalSubmitted")).trim();
    const stuOverall = (await page.textContent("#overallScore")).trim();
    const stuFlagged = (await page.textContent("#flaggedCount")).trim();
    check("Student summary shows 2 submitted, 4.25 / 5 mean, EE42498P lab 5 / 5, and 1 review flag",
        stuTotal === "2" && stuOverall === "4.25 / 5" && labVal === "5 / 5" && stuFlagged === "1",
        `${stuTotal} | ${stuOverall} | ${stuFlagged}`);

    // 12 & 13. Keyword preview edge phrases (acronym FAST & negations)
    await page.click("[aria-label='Start Evaluation for EE42703T']");
    const phrases = [
        ["The lectures were clear and helpful", "Positive"],
        ["The pace was too fast", "Constructive"],
        ["FAST is helpful", "Positive"],
        ["The lectures were not helpful", "Constructive"],
        ["Not confusing at all", "Positive"],
        ["It wasn't bad", "Positive"],
        ["Clear explanations. More practice examples would help.", "Mixed"],
        ["Excellent labs but the derivations were confusing", "Mixed"],
        ["It wasn't useful", "Constructive"],
        ["Thank you", "No matching terms"],
        ["", "will appear here"]
    ];
    const phraseRows = [];
    for (const [text, expect] of phrases) {
        await page.fill("#comment", text);
        const out = (await page.textContent("#sentiment")).trim();
        phraseRows.push({ text, expect, out, pass: out.includes(expect) });
    }
    check("FAST acronym skips pace warning cleanly", phraseRows.find((r) => r.text === "FAST is helpful").pass);
    check("All 11 sample keyword phrases return expected preview labels", phraseRows.every((r) => r.pass),
        phraseRows.filter((r) => !r.pass).map((r) => r.text).join("; "));

    // 14 & 15. Switch to Faculty (Dr. Arun Parakh) -> zero student PII, Credibility Simulator arithmetic, and post live advisory
    await page.click("#logoutBtn");
    await page.click("[data-role-login='faculty1']");
    await page.click("[data-panel='fast']");
    const facViewText = await page.textContent("#panelFacultyFast");
    const noStudentPii = !facViewText.includes("0801EE231024") && !facViewText.includes("Ayush Malviya");
    const sec65Raw = (await page.textContent("#simRawMean")).trim();
    const sec65Weighted = (await page.textContent("#simWeightedMean")).trim();
    await page.click("#presetSec34");
    const sec34Raw = (await page.textContent("#simRawMean")).trim();
    const sec34Weighted = (await page.textContent("#simWeightedMean")).trim();
    check("Faculty Insights strips student IDs and matches Sec. 6.5 (4.22 -> 4.61) & Sec. 3.4 (4.67 -> 4.99)",
        noStudentPii && sec65Raw === "4.22 / 5" && sec65Weighted === "4.61 / 5" && sec34Raw === "4.67 / 5" && sec34Weighted === "4.99 / 5",
        `${sec65Raw}->${sec65Weighted} | ${sec34Raw}->${sec34Weighted}`);
    await page.click("#presetSec65");
    await page.screenshot({ path: path.join(OUT, "fig_summary.png"), fullPage: true });
    fs.copyFileSync(path.join(OUT, "fig_summary.png"), path.join(DECK_ASSETS, "tool_analytics_dashboard.png"));

    await page.click("[data-panel='notices']");
    await page.selectOption("#advCourseSelect", "EE42602T");
    await page.fill("#advMessageInput", "Bring solved EV drive-cycle problems to Friday tutorial.");
    await page.click("#facultyAdvisoryForm button[type=submit]");
    const advPosted = (await page.textContent("#noticeFeedList")).includes("Bring solved EV drive-cycle problems");
    check("Faculty publishes class advisory to ERP Notice Board", advPosted);

    // 16. Switch to HoD (Dr. Shailendra Kumar Sharma) -> inspects flagged EE42602T & publishes ATR closure -> verify visible in Student Notice Board
    await page.click("#logoutBtn");
    await page.click("[data-role-login='hod']");
    await page.click("[data-panel='fast']");
    const atrTableText = await page.textContent("#hodAtrTableBody");
    const seesFlagged = atrTableText.includes("EE42602T") && atrTableText.includes("Flagged in demo");
    await page.screenshot({ path: path.join(OUT, "fig_hod.png"), fullPage: false });
    await page.fill("#atrActionInput", "Added extra numerical tutorial batch for EE42602T.");
    await page.click("#hodActionForm button[type=submit]");

    await page.click("#logoutBtn");
    await page.click("[data-role-login='student']");
    await page.click("[data-panel='notices']");
    const stuNoticeText = await page.textContent("#noticeFeedList");
    check("Closed-loop verified: Student Notice Board shows both Faculty Advisory and HoD ATR Action",
        seesFlagged && stuNoticeText.includes("Bring solved EV drive-cycle problems") && stuNoticeText.includes("Added extra numerical tutorial batch for EE42602T"));

    // 17. Reset Demo confirmation dialog restores 0 of 3 submitted
    await page.click("[data-panel='fast']");
    await page.click("#resetDemoBtn");
    await page.click("#resetDialog button[value='confirm']");
    const resetComp = (await page.textContent("#completion")).trim();
    check("Reset Demo clears local records back to 0 of 3 submitted", resetComp === "0 of 3 submitted", resetComp);

    // 18. Corrupted storage warns cleanly and recovers via Clear Saved Data
    await page.evaluate(() => localStorage.setItem("fast-demo-v1:EE42602T", "{\"status\":\"submitted\"}"));
    await page.reload();
    const noticeVis = await page.isVisible("#storageStatus");
    const disabledCards = await page.$$eval(".course-action", (b) => b.every((x) => x.disabled));
    await page.click("#repairStorageBtn");
    const recoveredVis = await page.isHidden("#storageStatus");
    const enabledAfter = await page.$$eval(".course-action", (b) => b.every((x) => !x.disabled));
    check("Malformed storage record warns cleanly and recovers via Clear Saved Data", noticeVis && disabledCards && recoveredVis && enabledAfter);

    // 19. 320 px mobile viewport reflow + zero runtime/console errors
    await page.setViewportSize({ width: 320, height: 800 });
    await page.reload();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check("No horizontal scrolling at 320 px mobile viewport and zero runtime errors", overflow <= 0 && runtimeErrors.length === 0,
        `overflow=${overflow}px, errors=${runtimeErrors.length}`);

    await browser.close();
    fs.writeFileSync(path.join(__dirname, "checks.json"), JSON.stringify({ date: new Date().toISOString(), results, phraseRows, runtimeErrors }, null, 2));
    for (const r of results) console.log((r.pass ? "PASS " : "FAIL ") + r.name + (r.detail ? "  [" + r.detail + "]" : ""));
    if (results.some((r) => !r.pass)) process.exitCode = 1;
})();
