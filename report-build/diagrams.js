// Renders the report's diagrams (SVG) to PNG with headless Chromium.
const { chromium } = require("playwright");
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

const OUT = __dirname + "/figures";

const font = "font-family:'Times New Roman',serif";
const box = (x, y, w, h, lines, fill = "#eef3fb") => {
    const t = (Array.isArray(lines) ? lines : [lines]).map((l, i, a) =>
        `<text x="${x + w / 2}" y="${y + h / 2 + (i - (a.length - 1) / 2) * 18 + 6}" text-anchor="middle" font-size="16">${l}</text>`).join("");
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="#1f3b73" stroke-width="1.6"/>${t}`;
};
const arrow = (pts, label = "", lx, ly) =>
    `<polyline points="${pts}" fill="none" stroke="#1f3b73" stroke-width="1.6" marker-end="url(#a)"/>` +
    (label ? `<text x="${lx}" y="${ly}" text-anchor="middle" font-size="14" font-style="italic">${label}</text>` : "");
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" style="${font};background:#fff">
<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1f3b73"/></marker></defs>${body}</svg>`;

const diagrams = {
    fig_closed_loop: svg(860, 330,
        `<circle cx="140" cy="110" r="22" fill="#fff" stroke="#1f3b73" stroke-width="1.6"/><text x="140" y="116" text-anchor="middle" font-size="18">Σ</text>
        <text x="10" y="70" font-size="14">Expected teaching</text><text x="10" y="88" font-size="14">quality r(t)</text>
        ${arrow("20,110 116,110")}
        ${arrow("162,110 255,110", "error e(t)", 208, 98)}
        ${box(255, 75, 170, 70, ["Controller", "Faculty and HoD"])}
        ${arrow("425,110 525,110", "action u(t)", 475, 98)}
        ${box(525, 75, 170, 70, ["Plant", "Course delivery"])}
        ${arrow("695,110 840,110", "", 0, 0)}<text x="770" y="98" text-anchor="middle" font-size="14" font-style="italic">outcome c(t)</text>
        <polyline points="770,110 770,250 525,250" fill="none" stroke="#1f3b73" stroke-width="1.6" marker-end="url(#a)"/>
        ${box(355, 215, 170, 70, ["Sensor", "FAST feedback form"], "#fdf6e3")}
        <polyline points="355,250 140,250 140,135" fill="none" stroke="#1f3b73" stroke-width="1.6" marker-end="url(#a)"/>
        <text x="150" y="160" font-size="16">−</text><text x="112" y="100" font-size="16">+</text>
        <text x="245" y="240" font-size="14" font-style="italic">measured feedback</text>
        <text x="600" y="60" font-size="13" fill="#555">disturbance d(t): workload, lab faults, pace</text>
        ${arrow("610,66 610,75")}`),

    fig_client_arch: svg(860, 360,
        `${box(30, 30, 800, 300, "", "#f7f9fc")}
        <text x="50" y="58" font-size="16" font-weight="bold">Browser (SGSITS–MPOnline ERP shell &amp; FAST module, zero server)</text>
        ${box(60, 80, 220, 90, ["index.html", "ERP login, sidebar,", "dialogs &amp; panels"])}
        ${box(320, 80, 220, 90, ["style.css", "MPOnline topbar, locks,", "320 px &amp; print CSS"])}
        ${box(580, 80, 220, 90, ["app.js", "Roles, keyword preview,", "Credibility Simulator"])}
        ${box(580, 220, 220, 80, ["window.localStorage", "fast-demo-v1:EE42... /", "session / advisories / atr"], "#fdf6e3")}
        ${box(60, 220, 220, 80, ["Student Portal", "Ayush Malviya · Forms"])}
        ${box(320, 220, 220, 80, ["Faculty &amp; HoD Views", "Simulator &amp; ATR Desk"])}
        ${arrow("690,170 690,218", "read / write", 740, 200)}
        ${arrow("580,150 282,240")}
        ${arrow("620,170 450,218")}`),

    fig_states: svg(860, 220,
        `${box(30, 70, 170, 70, ["No record", "\"Pending\""])}
        ${box(330, 70, 170, 70, ["Draft", "\"Draft saved\""])}
        ${box(640, 70, 190, 70, ["Submitted", "\"Submitted\""], "#e8f5e9")}
        ${arrow("200,105 328,105", "Save Draft", 264, 95)}
        ${arrow("500,105 638,105", "Submit (all 4 ratings)", 569, 95)}
        <path d="M115,140 C115,200 735,200 735,142" fill="none" stroke="#1f3b73" stroke-width="1.6" marker-end="url(#a)"/>
        <text x="425" y="210" text-anchor="middle" font-size="14" font-style="italic">Submit directly (all 4 ratings)</text>
        <path d="M385,70 C385,20 445,20 445,68" fill="none" stroke="#1f3b73" stroke-width="1.6" marker-end="url(#a)"/>
        <text x="415" y="22" text-anchor="middle" font-size="14" font-style="italic">Save Draft again</text>
        <text x="735" y="55" text-anchor="middle" font-size="13" fill="#555">final: receipt only</text>`),

    fig_phase2_arch: svg(860, 380,
        `${box(40, 30, 780, 80, ["Tier 1 · Presentation", "Student, faculty and HoD views in the browser (HTML, CSS, JavaScript)"])}
        ${box(40, 150, 780, 90, ["Tier 2 · Application (proposed)", "Institutional sign-in, role and course scope checks, validation,", "one response per eligible student per survey, aggregates with minimum group size"])}
        ${box(40, 280, 380, 80, ["Tier 3 · Relational database (proposed)", "Survey instances, responses, actions"], "#fdf6e3")}
        ${box(440, 280, 380, 80, ["Restricted review workflow (proposed)", "Flagged comments, human review, audit log"], "#fdf6e3")}
        ${arrow("430,110 430,148", "HTTPS / JSON", 500, 135)}
        ${arrow("230,240 230,278")}${arrow("630,240 630,278")}`),
};

// Proposed attendance coefficient (continuous at 50 % and 75 %), plotted for C = 0 and C = 1.
const alpha = (A) => (A >= 75 ? 1 : A >= 50 ? A / 75 : (2 / 3) * (A / 50) ** 2);
const plot = () => {
    const X = (a) => 80 + a * 7, Y = (w) => 330 - w * 280;
    const line = (c) => Array.from({ length: 101 }, (_, a) => `${X(a)},${Y(alpha(a) * (0.7 + 0.3 * c))}`).join(" ");
    let grid = "";
    for (let a = 0; a <= 100; a += 25) grid += `<line x1="${X(a)}" y1="${Y(0)}" x2="${X(a)}" y2="${Y(1)}" stroke="#ddd"/><text x="${X(a)}" y="${Y(0) + 22}" text-anchor="middle" font-size="14">${a}</text>`;
    for (let w = 0; w <= 1.001; w += 0.25) grid += `<line x1="${X(0)}" y1="${Y(w)}" x2="${X(100)}" y2="${Y(w)}" stroke="#ddd"/><text x="${X(0) - 10}" y="${Y(w) + 5}" text-anchor="end" font-size="14">${w.toFixed(2)}</text>`;
    return svg(860, 400, `${grid}
        <polyline points="${line(1)}" fill="none" stroke="#1f3b73" stroke-width="2.5"/>
        <polyline points="${line(0)}" fill="none" stroke="#b5651d" stroke-width="2.5" stroke-dasharray="7 5"/>
        <text x="${X(50)}" y="${Y(0) + 48}" text-anchor="middle" font-size="15">Attendance A (%)</text>
        <text x="22" y="190" font-size="15" transform="rotate(-90 22 190)" text-anchor="middle">Weight w</text>
        <line x1="560" y1="250" x2="600" y2="250" stroke="#1f3b73" stroke-width="2.5"/><text x="608" y="255" font-size="14">C = 1 (all coursework done)</text>
        <line x1="560" y1="280" x2="600" y2="280" stroke="#b5651d" stroke-width="2.5" stroke-dasharray="7 5"/><text x="608" y="285" font-size="14">C = 0 (no coursework)</text>`);
};
diagrams.fig_weight_curve = plot();

(async () => {
    const browser = await launchBrowser();
    const page = await browser.newPage({ deviceScaleFactor: 2.5 });
    for (const [name, markup] of Object.entries(diagrams)) {
        await page.setContent(`<html><body style="margin:0;background:#fff">${markup}</body></html>`);
        await page.locator("svg").screenshot({ path: `${OUT}/${name}.png` });
        console.log("rendered", name);
    }
    await browser.close();
})();
