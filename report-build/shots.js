// Captures report figures from the running demo and records functional checks.
// Usage: start `python -m http.server 3000 --bind 127.0.0.1` in the repo root, then `node shots.js`.
const { chromium } = require("playwright");
const fs = require("fs");

const URL = "http://127.0.0.1:3000/";
const OUT = __dirname + "/figures";
fs.mkdirSync(OUT, { recursive: true });
const results = [];
const check = (name, pass, detail = "") => results.push({ name, pass: !!pass, detail: String(detail) });

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1.5 });
    await page.goto(URL);
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    // 1. Initial state
    const completion = await page.textContent("#completion");
    const pills = await page.$$eval(".status-pill", (els) => els.map((e) => e.textContent));
    check("Fresh profile shows three pending courses", completion.trim() === "0 of 3 submitted" && pills.every((p) => p === "Pending"), completion + " | " + pills.join(","));
    await page.screenshot({ path: OUT + "/fig_dashboard.png", fullPage: true });

    // 2. Lab section only for EE-403
    await page.click("[aria-label='Start Evaluation for EE-401']");
    const labHidden401 = await page.isHidden("#labSection");
    await page.click("[aria-label='Start Evaluation for EE-403']");
    const labVisible403 = await page.isVisible("#labSection");
    check("Optional lab rating appears only for EE-403", labHidden401 && labVisible403);

    // 3. Incomplete submission is blocked
    await page.click("[aria-label='Start Evaluation for EE-401']");
    await page.check("input[name=clarity][value='5']");
    await page.click("#submitFeedback");
    const stored = await page.evaluate(() => localStorage.getItem("fast-demo-v1:EE-401"));
    check("Submit is blocked while a teaching question is unanswered", stored === null);

    // 4. Draft survives reload
    await page.check("input[name=pace][value='4']");
    await page.click("#saveDraft");
    await page.reload();
    const draftLabel = await page.textContent("[aria-label^='Resume Draft for EE-401']").catch(() => null);
    await page.click("[aria-label='Resume Draft for EE-401']");
    const restored = await page.evaluate(() => [document.querySelector("input[name=clarity]:checked")?.value, document.querySelector("input[name=pace]:checked")?.value]);
    check("Saved draft is restored after reload", draftLabel === "Resume Draft" && restored.join() === "5,4", restored.join());

    // 5. Complete and submit EE-401
    await page.check("input[name=practice][value='3']");
    await page.check("input[name=support][value='4']");
    await page.fill("#comment", "Clear explanations. More practice examples would help.");
    await page.check("input[name=flagged]");
    const preview = await page.textContent("#sentiment");
    await page.locator("#feedbackSection").screenshot({ path: OUT + "/fig_form.png" });
    await page.locator("#comment").evaluate((el) => el.closest(".form-section").scrollIntoView());
    await page.locator("#comment").evaluate((el) => el.closest(".form-section").id = "commentSection");
    await page.locator("#commentSection").screenshot({ path: OUT + "/fig_preview.png" });
    check("Keyword preview for the sample comment", preview.includes("Mixed"), preview);
    await page.click("#submitFeedback");
    const score = await page.textContent("#receiptScore");
    const ref1 = await page.textContent("#receiptReference");
    check("Receipt shows teaching score 4.00 / 5 for ratings 5, 4, 3, 4", score === "4.00 / 5", score);
    check("Receipt reference follows FAST-<course>-<time> pattern", /^FAST-EE-401-[0-9A-Z]+$/.test(ref1), ref1);
    await page.locator("#receiptDialog").screenshot({ path: OUT + "/fig_receipt.png" });
    await page.click("#receiptDialog button[type=submit]");

    // 6. Receipt is stable across reload; resubmission not possible
    await page.reload();
    await page.click("[aria-label='View Receipt for EE-401']");
    const ref2 = await page.textContent("#receiptReference");
    const formHidden = await page.isHidden("#feedbackSection");
    check("Same receipt reference after reload, form not reopened", ref1 === ref2 && formHidden, ref2);
    await page.click("#receiptDialog button[type=submit]");

    // 7. Second course with lab rating
    await page.click("[aria-label='Start Evaluation for EE-403']");
    for (const [n, v] of [["clarity", 5], ["pace", 5], ["practice", 4], ["support", 4]]) await page.check(`input[name=${n}][value='${v}']`);
    await page.selectOption("#labRating", "5");
    await page.click("#submitFeedback");
    const lab = await page.textContent("#receiptLab");
    check("EE-403 receipt shows score 4.50 / 5 and lab rating 5 / 5", (await page.textContent("#receiptScore")) === "4.50 / 5" && lab === "5 / 5", lab);
    await page.click("#receiptDialog button[type=submit]");

    // 8. Summary
    await page.click("[data-view=analytics]");
    const total = await page.textContent("#totalSubmitted");
    const overall = await page.textContent("#overallScore");
    const flagged = await page.textContent("#flaggedCount");
    check("Summary: 2 submitted, mean 4.25 / 5, 1 marked for review", total === "2" && overall === "4.25 / 5" && flagged === "1", `${total} | ${overall} | ${flagged}`);
    await page.screenshot({ path: OUT + "/fig_summary.png", fullPage: true });

    // 9. Keyword preview phrases
    await page.click("[data-view=student]");
    await page.click("[aria-label='Start Evaluation for EE-402']");
    const phrases = [
        ["The lectures were clear and helpful", "Positive"],
        ["The pace was too fast", "Constructive"],
        ["The lectures were not helpful", "Constructive"],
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
    check("Keyword preview: 8 sample phrases give the expected label", phraseRows.every((r) => r.pass), phraseRows.filter((r) => !r.pass).map((r) => r.text).join("; "));

    // 10. Corrupted storage is reported and actions are disabled
    await page.evaluate(() => localStorage.setItem("fast-demo-v1:EE-402", "{\"status\":\"submitted\"}"));
    await page.reload();
    const notice = await page.isVisible("#storageStatus");
    const disabled = await page.$$eval(".course-action", (b) => b.every((x) => x.disabled));
    check("Invalid saved record shows a warning and disables course actions", notice && disabled);
    await page.evaluate(() => localStorage.removeItem("fast-demo-v1:EE-402"));

    // 11. 320 px reflow
    await page.setViewportSize({ width: 320, height: 800 });
    await page.reload();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check("No horizontal scrolling at 320 px width", overflow <= 0, "overflow " + overflow + " px");

    // 12. Console errors
    await browser.close();
    fs.writeFileSync(__dirname + "/checks.json", JSON.stringify({ date: new Date().toISOString(), results, phraseRows }, null, 2));
    for (const r of results) console.log((r.pass ? "PASS " : "FAIL ") + r.name + (r.detail ? "  [" + r.detail + "]" : ""));
    for (const r of phraseRows) console.log("  " + (r.pass ? "ok " : "BAD") + " '" + r.text + "' -> " + r.out);
})();
