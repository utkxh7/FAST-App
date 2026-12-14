"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const {
    CONFIG,
    scoreFor,
    computeAlpha,
    computeCredibilityWeight,
    analyzeSentiment,
    toCsvCell,
    buildFacultyCsv,
    buildHodCsv
} = require("../app.js");

test("computeAlpha follows piecewise Eqs. (3.2)-(3.4) boundaries", () => {
    assert.equal(computeAlpha(0), 0);
    assert.ok(Math.abs(computeAlpha(25) - 1 / 6) < 1e-6);
    assert.ok(Math.abs(computeAlpha(50) - 2 / 3) < 1e-6);
    assert.ok(Math.abs(computeAlpha(75) - 1.0) < 1e-9);
    assert.equal(computeAlpha(100), 1.0);
});

test("computeCredibilityWeight clamps at wMin=0.01 and preserves Report Sec. 6.5 delta", () => {
    assert.equal(computeCredibilityWeight(0, 0), CONFIG.credibilityModel.wMin);
    const wA = computeCredibilityWeight(85, 1.0);
    const wB = computeCredibilityWeight(25, 1.0);
    assert.ok(Math.abs(wA - 1.0) < 1e-6);
    assert.ok(Math.abs(wB - 1 / 6) < 1e-6);

    const raw = (100 * 4.7 + 15 * 1.0) / 115;
    const weighted = (100 * wA * 4.7 + 15 * wB * 1.0) / (100 * wA + 15 * wB);
    assert.ok(raw < 4.25);
    assert.ok(weighted > 4.60);
});

test("analyzeSentiment handles FAST mentions, pacing context, and negations accurately", () => {
    assert.equal(analyzeSentiment("").summary, "Neutral");
    assert.equal(analyzeSentiment("FAST portal looks great and helpful").summary, "Positive");
    assert.equal(analyzeSentiment("The fast app is very clear").summary, "Positive");
    const paced = analyzeSentiment("Lectures move too fast and lack practice examples");
    assert.equal(paced.summary, "Constructive");
    assert.ok(paced.topics.includes("fast pace"));
    const negated = analyzeSentiment("Not confusing at all, very structured");
    assert.equal(negated.summary, "Positive");
});

test("CSV helpers sanitize spreadsheet formula injection and serialize faculty analytics", () => {
    assert.equal(toCsvCell("=CMD()"), "\"'=CMD()\"");
    assert.equal(toCsvCell("Hello, \"World\""), "\"Hello, \"\"World\"\"\"");

    const recMap = new Map([
        ["EE42602T", {
            status: "submitted",
            ratings: { clarity: 5, pace: 4, practice: 5, support: 4 },
            comment: "=evil()",
            flagged: true,
            labRating: null
        }]
    ]);
    const score = scoreFor(recMap.get("EE42602T"));
    assert.equal(score, 4.5);

    const facCsv = buildFacultyCsv(CONFIG.courses, recMap);
    assert.match(facCsv, /Course Code/);
    assert.match(facCsv, /EE42602T/);

    const hodCsv = buildHodCsv(CONFIG.courses, recMap, CONFIG.defaultAtrActions);
    assert.match(hodCsv, /"'=evil\(\)"/);
    assert.match(hodCsv, /Pending HoD Review/);
});
