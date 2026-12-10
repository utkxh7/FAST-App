// Builds PHASE_1_PROJECT_REPORT.docx (SGSITS UG thesis format) and PHASE_1_PROJECT_REPORT.md from content.js.
// Contents, list of figures and list of tables are inserted and paged by Word in finish.ps1.
const fs = require("fs");
const path = require("path");
const d = require("docx");
const C = require("./content");

const ROOT = path.resolve(__dirname, "..");
const FIG = path.join(__dirname, "figures");
const TEXT_W = 8306; // A4 width 11906 − left 1.5 in − right 1.0 in (DXA)
const FONT = "Times New Roman";
const { meta } = C;

// ---------- citations: number by first appearance in the chapters/appendices ----------
const order = [];
const scan = (s) => { for (const m of String(s).matchAll(/\[@([^\]]+)\]/g)) for (const k of m[1].split(/,\s*@?/)) if (!order.includes(k)) order.push(k); };
const walk = (blocks) => blocks.forEach((b) => JSON.stringify(b).replace(/\[@[^\]]+\]/g, (x) => (scan(x), x)));
C.chapters.forEach((c) => walk(c.blocks)); C.appendices.forEach((a) => walk(a.blocks));
for (const k of order) if (!C.refs[k]) throw new Error("Unknown reference " + k);
for (const k of Object.keys(C.refs)) if (!order.includes(k)) throw new Error("Reference never cited: " + k);
const cite = (s) => s.replace(/\[@([^\]]+)\]/g, (_, ks) => "[" + ks.split(/,\s*@?/).map((k) => order.indexOf(k) + 1).join(", ") + "]");

// ---------- inline markup → runs ----------
function runs(text, base = {}) {
    const out = [];
    const re = /\*\*(.+?)\*\*|\*(.+?)\*|`(.+?)`|_\{(.+?)\}|\^\{(.+?)\}/g;
    let last = 0, m;
    text = cite(text);
    while ((m = re.exec(text))) {
        if (m.index > last) out.push(new d.TextRun({ ...base, text: text.slice(last, m.index) }));
        if (m[1] !== undefined) out.push(...runs(m[1], { ...base, bold: true }));
        else if (m[2] !== undefined) out.push(...runs(m[2], { ...base, italics: true }));
        else if (m[3] !== undefined) out.push(new d.TextRun({ ...base, text: m[3], font: "Courier New", size: (base.size || 24) - 2 }));
        else if (m[4] !== undefined) out.push(new d.TextRun({ ...base, text: m[4], subScript: true }));
        else out.push(new d.TextRun({ ...base, text: m[5], superScript: true }));
        last = re.lastIndex;
    }
    if (last < text.length) out.push(new d.TextRun({ ...base, text: text.slice(last) }));
    return out;
}
const P = (text, opts = {}, base = {}) => new d.Paragraph({ ...opts, children: runs(text, base) });
const centered = (text, size, extra = {}, spacing = { after: 0 }) =>
    new d.Paragraph({ alignment: d.AlignmentType.CENTER, spacing: { line: 240, ...spacing }, children: runs(text, { size: size * 2, bold: true, ...extra }) });
const blank = (n = 1) => Array.from({ length: n }, () => new d.Paragraph({ spacing: { line: 240, after: 0 }, children: [] }));
const pageBreak = () => new d.Paragraph({ children: [new d.PageBreak()] });

function pngSize(file) {
    const b = fs.readFileSync(file);
    return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}
const image = (file, widthIn) => {
    const { w, h } = pngSize(file);
    return new d.ImageRun({ type: "png", data: fs.readFileSync(file), transformation: { width: Math.round(widthIn * 96), height: Math.round(widthIn * 96 * h / w) } });
};
const logo = (widthIn) => new d.Paragraph({ alignment: d.AlignmentType.CENTER, spacing: { before: 120, after: 120 }, children: [image(path.join(ROOT, "sgsits_logo.png"), widthIn)] });

// ---------- block renderer ----------
let listInstance = 0;
const border = { style: d.BorderStyle.SINGLE, size: 4, color: "000000" };
const borders = { top: border, bottom: border, left: border, right: border };

function cell(text, width, header) {
    return new d.TableCell({
        borders, width: { size: width, type: d.WidthType.DXA },
        shading: header ? { type: d.ShadingType.CLEAR, color: "auto", fill: "E7E6E6" } : undefined,
        margins: { top: 40, bottom: 40, left: 80, right: 80 },
        children: [P(text, { spacing: { line: 240, after: 0 } }, { size: 20, bold: header })],
    });
}

function renderBlocks(blocks) {
    const out = [];
    for (const b of blocks) {
        if (b.h2) out.push(P(b.h2, { heading: d.HeadingLevel.HEADING_2 }));
        else if (b.h3) out.push(P(b.h3, { heading: d.HeadingLevel.HEADING_3 }));
        else if (b.p) out.push(P(b.p, { style: "Body" }));
        else if (b.ul || b.ol) {
            const inst = ++listInstance;
            for (const item of b.ul || b.ol) out.push(P(item, { style: "ListBody", numbering: { reference: b.ul ? "bullets" : "numbers", level: 0, instance: inst } }));
        } else if (b.eq) {
            out.push(new d.Paragraph({
                style: "Equation",
                tabStops: [{ type: d.TabStopType.CENTER, position: TEXT_W / 2 }, { type: d.TabStopType.RIGHT, position: TEXT_W }],
                children: [new d.TextRun("\t"), ...runs(b.eq.text), new d.TextRun("\t(" + b.eq.n + ")")],
            }));
        } else if (b.fig) {
            out.push(new d.Paragraph({ alignment: d.AlignmentType.CENTER, keepNext: true, spacing: { before: 120, after: 60, line: 240 }, children: [image(path.join(FIG, b.fig.file), b.fig.width)] }));
            out.push(P("Figure " + b.fig.n + ": " + b.fig.caption, { style: "FigCaption" }));
        } else if (b.table) {
            const t = b.table, total = t.widths.reduce((a, x) => a + x, 0);
            const widths = t.widths.map((x) => Math.floor(TEXT_W * x / total));
            widths[widths.length - 1] += TEXT_W - widths.reduce((a, x) => a + x, 0);
            out.push(P("Table " + t.n + ": " + t.title, { style: "TabCaption" }));
            out.push(new d.Table({
                width: { size: TEXT_W, type: d.WidthType.DXA }, columnWidths: widths,
                rows: [
                    new d.TableRow({ tableHeader: true, children: t.head.map((h, i) => cell(h, widths[i], true)) }),
                    ...t.rows.map((r) => new d.TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, widths[i], false)) })),
                ],
            }));
            out.push(new d.Paragraph({ spacing: { after: 120, line: 240 }, children: [] }));
        } else if (b.code) {
            for (const line of b.code.split("\n")) out.push(new d.Paragraph({ style: "Code", children: [new d.TextRun(line || " ")] }));
            out.push(new d.Paragraph({ spacing: { after: 120, line: 240 }, children: [] }));
        } else throw new Error("Unknown block " + JSON.stringify(b));
    }
    return out;
}

// ---------- headers / footers ----------
const footerTabs = [{ type: d.TabStopType.CENTER, position: TEXT_W / 2 }, { type: d.TabStopType.RIGHT, position: TEXT_W }];
const footer = (withNumber) => new d.Footer({
    children: [new d.Paragraph({
        tabStops: footerTabs, spacing: { line: 240 },
        border: { top: { style: d.BorderStyle.SINGLE, size: 4, color: "808080", space: 4 } },
        children: [
            new d.TextRun({ text: meta.department, size: 20 }),
            new d.TextRun({ size: 20, children: withNumber ? ["\t", d.PageNumber.CURRENT] : ["\t"] }),
            new d.TextRun({ text: "\t" + meta.instituteShort, size: 20 }),
        ],
    })],
});
const romanFooter = () => new d.Footer({ children: [new d.Paragraph({ alignment: d.AlignmentType.CENTER, children: [new d.TextRun({ size: 20, children: [d.PageNumber.CURRENT] })] })] });
const header = (title) => new d.Header({
    children: [new d.Paragraph({
        alignment: d.AlignmentType.RIGHT, spacing: { line: 240 },
        border: { bottom: { style: d.BorderStyle.SINGLE, size: 4, color: "808080", space: 4 } },
        children: [new d.TextRun({ text: title, size: 20, italics: true })],
    })],
});
const emptyHeader = () => new d.Header({ children: [new d.Paragraph({ children: [] })] });
const page = { size: { width: 11906, height: 16838 }, margin: { top: 1440, bottom: 1152, left: 2160, right: 1440, header: 708, footer: 500 } };
const titleCase = (s) => s.replace(/\w\S*/g, (w) => (["and", "of", "the"].includes(w.toLowerCase()) ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase())).replace(/^./, (c) => c.toUpperCase());

// ---------- Part A: cover, inner cover, certificates ----------
const names = meta.team.map((s) => s.name);
const nameList = names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
const fullTitle = meta.title + ": " + meta.subtitle.toUpperCase();

function coverPage() {
    const cols = [TEXT_W / 2, TEXT_W / 2];
    const noBorder = { style: d.BorderStyle.NONE, size: 0, color: "FFFFFF" };
    const nb = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder, insideHorizontal: noBorder, insideVertical: noBorder };
    const line = (t, opts = {}) => new d.Paragraph({ alignment: opts.align || d.AlignmentType.LEFT, spacing: { line: 240, after: 40 }, children: runs(t, { size: opts.size || 26, bold: opts.bold !== false }) });
    const sup = meta.supervisors;
    const left = [line("Under the Supervision of:", { size: 28 }), line(sup[0].name), line(sup[0].desig, { bold: false, size: 24 }), line(meta.department, { bold: false, size: 24 }),
        line(" "), line(sup[1].name), line(sup[1].desig, { bold: false, size: 24 }), line(meta.department, { bold: false, size: 24 })];
    const R = d.AlignmentType.RIGHT;
    const right = [line(`Submitted by (Batch ${meta.batch}):`, { size: 28, align: R }), ...meta.team.flatMap((s) => [line(s.name, { align: R, size: 24 }), line(s.enr, { align: R, size: 24, bold: false })])];
    return [
        centered(meta.title, 18, {}, { after: 80 }),
        centered(meta.subtitle, 13, { bold: true, italics: false }, { after: 120 }),
        logo(1.55),
        centered("A Dissertation Submitted to", 16, { italics: true }),
        centered("Rajiv Gandhi Proudyogiki Vishwavidyalaya,", 16, { italics: true }),
        centered("Bhopal towards the partial fulfillment of the degree of", 16, { italics: true }, { after: 120 }),
        centered(meta.degree, 18),
        centered("(" + meta.branch + ")", 18, {}, { after: 60 }),
        centered(meta.phase, 14, { italics: true }, { after: 360 }),
        new d.Table({
            width: { size: TEXT_W, type: d.WidthType.DXA }, columnWidths: cols, borders: nb,
            rows: [new d.TableRow({ children: [left, right].map((c, i) => new d.TableCell({ borders: nb, width: { size: cols[i], type: d.WidthType.DXA }, children: c })) })],
        }),
        ...blank(2),
        centered(meta.department.toUpperCase(), 16),
        centered(meta.institute, 14, {}, { after: 60 }),
        centered("[SESSION " + meta.session + "]", 18),
    ];
}

function instituteBlock() {
    return [
        centered(meta.institute, 14),
        centered("A Govt. Aided Autonomous Institute, Affiliated to RGPV, Bhopal", 11, { bold: false }),
        centered(meta.department.toUpperCase(), 16, {}, { before: 60 }),
        logo(1.2),
        centered("Session " + meta.session, 18, {}, { after: 240 }),
    ];
}
const frontTitle = (t, inToc = true) => new d.Paragraph({ style: inToc ? "FrontTitle" : "FrontTitleNoToc", children: [new d.TextRun(t)] });
const bigBody = (t) => P(t, { alignment: d.AlignmentType.JUSTIFIED, spacing: { line: 360, after: 120 } }, { size: 28 });

function signatureGrid(pairs) {
    const cols = [TEXT_W / 2, TEXT_W / 2];
    const nb = { style: d.BorderStyle.NONE, size: 0, color: "FFFFFF" };
    const b = { top: nb, bottom: nb, left: nb, right: nb, insideHorizontal: nb, insideVertical: nb };
    // a cell is an array of lines, or { above, lines } for a label above the signature line ("Forwarded by:")
    const sig = (c) => {
        if (!c) return [new d.Paragraph({ children: [] })];
        const lines = c.lines || c;
        return [
            ...(c.above ? [new d.Paragraph({ spacing: { before: 200, line: 240 }, children: [new d.TextRun({ text: c.above, bold: true, size: 22 })] })] : []),
            new d.Paragraph({ spacing: { before: c.above ? 240 : 400, line: 240 }, children: [new d.TextRun("____________________________")] }),
            ...lines.map((l, i) => new d.Paragraph({ spacing: { line: 240 }, children: [new d.TextRun({ text: l, bold: i === 0, size: 22 })] })),
        ];
    };
    return new d.Table({
        width: { size: TEXT_W, type: d.WidthType.DXA }, columnWidths: cols, borders: b,
        rows: pairs.map((p) => new d.TableRow({ cantSplit: true, children: p.map((c, i) => new d.TableCell({ borders: b, width: { size: cols[i], type: d.WidthType.DXA }, children: sig(c) })) })),
    });
}

function partA() {
    const [s1, s2] = meta.supervisors;
    const dept = "Department of Electrical Engineering";
    // front pages follow the wording and signatories of the previous report
    const sgsits = "SGSITS, Indore (M.P.)";
    const plain = (t) => P(t, { spacing: { line: 300, after: 60 } });
    const titleQuote = P(`**"${fullTitle}"**`, { alignment: d.AlignmentType.CENTER, spacing: { before: 80, after: 80, line: 260 } });
    const students = meta.team.map((s) => P(`**${s.name}** (Enrollment No. ${s.enr})`, { style: "ListBody", numbering: { reference: "bullets", level: 0 }, spacing: { line: 260, after: 0 } }));
    const recommendation = [
        ...instituteBlock(),
        frontTitle("RECOMMENDATION"),
        plain("We are pleased to recommend that the Phase-I dissertation work entitled:"),
        titleQuote,
        plain("submitted by:"),
        ...students,
        P(`may be accepted in partial fulfillment of the degree of **${meta.degree} (${meta.branch})** of **Rajiv Gandhi Proudyogiki Vishwavidyalaya, Bhopal (M.P.)** during the academic session **${meta.session}**.`, { alignment: d.AlignmentType.JUSTIFIED, spacing: { before: 120, line: 300 } }),
        signatureGrid([
            [[s1.name, s1.desig + " & " + s1.role, dept], [s2.name, s2.desig + " & " + s2.role, dept]],
            meta.teprec.map((m) => [m.name, m.desig, dept]),
            [[meta.hod.name, meta.hod.desig, dept, sgsits], { above: "Forwarded by:", lines: [meta.dean.name, meta.dean.desig, sgsits] }],
        ]),
    ];
    const certificate = [
        ...instituteBlock(),
        frontTitle("CERTIFICATE"),
        plain("This is to certify that the Phase-I project dissertation entitled:"),
        titleQuote,
        plain("submitted by:"),
        ...students,
        bigBody(`is accepted in partial fulfillment of the requirements for the award of the degree of **${meta.degree} in ${meta.branch}** of **Rajiv Gandhi Proudyogiki Vishwavidyalaya, Bhopal (M.P.)** during the session **${meta.session}**.`),
        ...blank(2),
        signatureGrid([[["Internal Examiner", "Date: ____________________"], ["External Examiner", "Date: ____________________"]]]),
    ];
    const declW = [2500, 2300, 1906, 1600];
    const declTable = new d.Table({
        width: { size: TEXT_W, type: d.WidthType.DXA }, columnWidths: declW,
        rows: [["Signature of Candidate", "Name of Candidate", "Enrollment Number", "Date"], ...meta.team.map((s) => ["", `**${s.name}**`, s.enr, meta.declarationDate])]
            .map((r, ri) => new d.TableRow({ height: { value: ri ? 700 : 400, rule: d.HeightRule.ATLEAST }, children: r.map((c, i) => cell(c, declW[i], ri === 0)) })),
    });
    const declaration = [
        frontTitle("DECLARATION"),
        P(`We, **${nameList}**, students of **B.Tech 4th Year, ${meta.department}, Shri G. S. Institute of Technology and Science, Indore**, hereby declare that the dissertation entitled:`, { style: "Body" }),
        titleQuote,
        P(`is our own original work conducted under the joint supervision of **${s1.name}** (${s1.desig}) and **${s2.name}** (${s2.desig}), ${dept}, SGSITS, Indore.`, { style: "Body", indent: { firstLine: 0 } }),
        P("We further declare that to the best of our knowledge, this dissertation work does not contain any part of any work which has been submitted for the award of any degree or diploma in this University or any other University, nor does it infringe upon any published materials or websites without proper academic citation and attribution.", { style: "Body" }),
        ...blank(1),
        declTable,
    ];
    const ack = [
        frontTitle("ACKNOWLEDGEMENT"),
        ...C.acknowledgement.map((t) => P(t, { style: "Body" })),
        ...blank(1),
        P(`**${names.join(" · ")}**`, { spacing: { line: 276, after: 0 } }),
        P(`*${dept}, SGSITS Indore*`, { spacing: { line: 276 } }),
    ];
    return { recommendation, certificate, declaration, ack };
}

// ---------- Part B ----------
function partB() {
    const twoCol = (head, rows, w) => new d.Table({
        width: { size: TEXT_W, type: d.WidthType.DXA }, columnWidths: w,
        rows: [new d.TableRow({ tableHeader: true, children: head.map((h, i) => cell(h, w[i], true)) }), ...rows.map((r) => new d.TableRow({ children: r.map((c, i) => cell(c, w[i], false)) }))],
    });
    return {
        abstract: [frontTitle("ABSTRACT"), ...C.abstract.map((t) => P(t, { style: "Body" }))],
        toc: [frontTitle("TABLE OF CONTENTS", false), new d.TableOfContents("Table of Contents", { hyperlink: true, headingStyleRange: "1-3", stylesWithLevels: [new d.StyleLevel("FrontTitle", 1)] })],
        lof: [frontTitle("LIST OF FIGURES"), new d.TableOfContents("List of Figures", { hyperlink: true, stylesWithLevels: [new d.StyleLevel("FigCaption", 1)] })],
        lot: [frontTitle("LIST OF TABLES"), new d.TableOfContents("List of Tables", { hyperlink: true, stylesWithLevels: [new d.StyleLevel("TabCaption", 1)] })],
        sym: [frontTitle("LIST OF SYMBOLS"), twoCol(["Symbol", "Meaning"], C.symbols, [2000, TEXT_W - 2000])],
        abbr: [frontTitle("LIST OF ABBREVIATIONS"), twoCol(["Abbreviation", "Expanded form"], C.abbreviations, [2000, TEXT_W - 2000])],
    };
}

// ---------- Part C chapters ----------
function chapterSection(ch, i) {
    const label = `Chapter ${i + 1}: ${ch.title}`;
    return {
        properties: { page: { ...page, pageNumbers: i === 0 ? { start: 1, formatType: d.NumberFormat.DECIMAL } : { formatType: d.NumberFormat.DECIMAL } }, titlePage: true },
        headers: { default: header(titleCase(ch.title)), first: emptyHeader() },
        footers: { default: footer(true), first: footer(false) },
        children: [
            new d.Paragraph({ heading: d.HeadingLevel.HEADING_1, spacing: { before: 4320, after: 0 }, children: [new d.TextRun(label.toUpperCase())] }),
            pageBreak(),
            ...renderBlocks(ch.blocks),
        ],
    };
}
const endSection = (title, children) => ({
    properties: { page: { ...page, pageNumbers: { formatType: d.NumberFormat.DECIMAL } } },
    headers: { default: header(title) }, footers: { default: footer(true) }, children,
});

// ---------- assemble ----------
const A = partA(), B = partB();
const frontSections = [A.recommendation, A.certificate, A.declaration, A.ack, B.abstract, B.toc, B.lof, B.lot, B.sym, B.abbr];
const front = frontSections.flatMap((s, i) => (i ? [pageBreak(), ...s] : s));

const references = [
    new d.Paragraph({ heading: d.HeadingLevel.HEADING_1, alignment: d.AlignmentType.CENTER, children: [new d.TextRun("REFERENCES")] }),
    ...order.map((k, i) => new d.Paragraph({
        style: "Reference", indent: { left: 567, hanging: 567 },
        children: [new d.TextRun(`[${i + 1}]\t`), ...runs(C.refs[k], { size: 20 })],
        tabStops: [{ type: d.TabStopType.LEFT, position: 567 }],
    })),
    pageBreak(),
    new d.Paragraph({ heading: d.HeadingLevel.HEADING_1, alignment: d.AlignmentType.CENTER, children: [new d.TextRun("PLAGIARISM CHECK REPORT")] }),
    P("[Attach the plagiarism report generated with the institute-approved software and signed by the competent committee (Departmental Plagiarism Committee or TEPREC). The receipt must show the page count.]", { style: "Body" }, { italics: true }),
    pageBreak(),
    new d.Paragraph({ heading: d.HeadingLevel.HEADING_1, alignment: d.AlignmentType.CENTER, children: [new d.TextRun("LIST OF PAPERS PUBLISHED FROM THE PRESENTED WORK")] }),
    P("No papers have been published from this work at the time of submission.", { style: "Body" }),
];
const appendixChildren = C.appendices.flatMap((a, i) => [
    ...(i ? [pageBreak()] : []),
    new d.Paragraph({ heading: d.HeadingLevel.HEADING_1, alignment: d.AlignmentType.CENTER, children: [new d.TextRun(a.title.toUpperCase())] }),
    ...renderBlocks(a.blocks),
]);

const heading = (size, extra = {}) => ({ run: { font: FONT, size, bold: true, color: "000000" }, paragraph: { spacing: { before: 240, after: 120, line: 276 }, keepNext: true, keepLines: true, ...extra } });
const doc = new d.Document({
    creator: names.join(", "), title: meta.shortTitle, description: meta.phase,
    // Word fills in the contents, figure and table page numbers when the file is opened (it asks first)
    features: { updateFields: true },
    styles: {
        default: {
            document: { run: { font: FONT, size: 24 }, paragraph: { spacing: { line: 360 } } },
            heading1: { run: { font: FONT, size: 32, bold: true, allCaps: true, color: "000000" }, paragraph: { alignment: d.AlignmentType.RIGHT, spacing: { before: 0, after: 240 }, keepNext: true, outlineLevel: 0 } },
            heading2: heading(28, { outlineLevel: 1 }),
            heading3: heading(24, { outlineLevel: 2 }),
        },
        paragraphStyles: [
            // contents entries: Times New Roman, single spaced, chapter entries bold
            ...[1, 2, 3].map((n) => ({ id: "TOC" + n, name: "toc " + n, basedOn: "Normal", next: "Normal", run: { font: FONT, size: 24, bold: n === 1 }, paragraph: { spacing: { line: 276, before: n === 1 ? 120 : 0, after: 40 }, indent: { left: (n - 1) * 400 } } })),
            { id: "Body", name: "Body", basedOn: "Normal", quickFormat: true, paragraph: { alignment: d.AlignmentType.JUSTIFIED, indent: { firstLine: 567 }, spacing: { line: 360, after: 200 } } },
            { id: "ListBody", name: "ListBody", basedOn: "Normal", paragraph: { alignment: d.AlignmentType.JUSTIFIED, spacing: { line: 360, after: 80 } } },
            { id: "FrontTitle", name: "FrontTitle", basedOn: "Normal", run: { size: 40, bold: true }, paragraph: { alignment: d.AlignmentType.CENTER, spacing: { before: 120, after: 360, line: 240 }, outlineLevel: 0 } },
            { id: "FrontTitleNoToc", name: "FrontTitleNoToc", basedOn: "Normal", run: { size: 40, bold: true }, paragraph: { alignment: d.AlignmentType.CENTER, spacing: { before: 120, after: 360, line: 240 } } },
            { id: "FigCaption", name: "FigCaption", basedOn: "Normal", run: { size: 24, bold: true }, paragraph: { alignment: d.AlignmentType.CENTER, spacing: { before: 60, after: 240, line: 240 } } },
            { id: "TabCaption", name: "TabCaption", basedOn: "Normal", run: { size: 24, bold: true }, paragraph: { alignment: d.AlignmentType.CENTER, keepNext: true, spacing: { before: 120, after: 120, line: 240 } } },
            { id: "Equation", name: "Equation", basedOn: "Normal", paragraph: { spacing: { before: 120, after: 200, line: 276 } } },
            { id: "Code", name: "Code", basedOn: "Normal", run: { font: "Courier New", size: 17 }, paragraph: { spacing: { line: 240, after: 0 }, shading: { type: d.ShadingType.CLEAR, color: "auto", fill: "F2F2F2" } } },
            { id: "Reference", name: "Reference", basedOn: "Normal", run: { size: 20 }, paragraph: { alignment: d.AlignmentType.LEFT, spacing: { line: 240, after: 240 } } },
        ],
    },
    numbering: {
        config: [
            { reference: "bullets", levels: [{ level: 0, format: d.LevelFormat.BULLET, text: "•", alignment: d.AlignmentType.LEFT, style: { paragraph: { indent: { left: 567, hanging: 283 } } } }] },
            { reference: "numbers", levels: [{ level: 0, format: d.LevelFormat.DECIMAL, text: "%1.", alignment: d.AlignmentType.LEFT, style: { paragraph: { indent: { left: 567, hanging: 360 } } } }] },
        ],
    },
    sections: [
        { properties: { page: { ...page, pageNumbers: { start: 1, formatType: d.NumberFormat.LOWER_ROMAN } } }, children: [...coverPage(), pageBreak(), ...coverPage()] },
        { properties: { page: { ...page, pageNumbers: { formatType: d.NumberFormat.LOWER_ROMAN } } }, footers: { default: romanFooter() }, children: front },
        ...C.chapters.map(chapterSection),
        endSection("Appendices", appendixChildren),
        endSection("References", references),
    ],
});

// ---------- Markdown (GitHub-readable copy of the same text) ----------
function md() {
    const inline = (s) => cite(s).replace(/_\{(.+?)\}/g, "<sub>$1</sub>").replace(/\^\{(.+?)\}/g, "<sup>$1</sup>");
    const cellMd = (s) => inline(s).replace(/\|/g, "\\|");
    const blocksMd = (blocks) => blocks.map((b) => {
        if (b.h2) return "### " + b.h2;
        if (b.h3) return "#### " + b.h3;
        if (b.p) return inline(b.p);
        if (b.ul) return b.ul.map((x) => "- " + inline(x)).join("\n");
        if (b.ol) return b.ol.map((x, i) => `${i + 1}. ` + inline(x)).join("\n");
        if (b.eq) return `<p align="center">${inline(b.eq.text)} &nbsp;&nbsp; (${b.eq.n})</p>`;
        if (b.fig) return `![Figure ${b.fig.n}: ${b.fig.caption}](report-build/figures/${b.fig.file})\n\n**Figure ${b.fig.n}: ${b.fig.caption}**`;
        if (b.table) return `**Table ${b.table.n}: ${b.table.title}**\n\n| ${b.table.head.map(cellMd).join(" | ")} |\n| ${b.table.head.map(() => "---").join(" | ")} |\n` + b.table.rows.map((r) => "| " + r.map(cellMd).join(" | ") + " |").join("\n");
        if (b.code) return "```\n" + b.code + "\n```";
    }).join("\n\n");
    const sup = meta.supervisors.map((s) => `${s.name}, ${s.desig}`).join("; ");
    return [
        `# ${meta.title}`, `## ${meta.subtitle}`, `**${meta.phase}** · ${meta.degree} (${meta.branch}) · Session ${meta.session}`,
        `${meta.department}, Shri G. S. Institute of Technology and Science, Indore (M.P.)`,
        `**Submitted by:** ${meta.team.map((s) => `${s.name} (${s.enr})`).join(", ")}  \n**Supervisors:** ${sup}`,
        "> The formatted submission copy is `PHASE_1_PROJECT_REPORT.docx` / `.pdf`. This Markdown file is generated from the same source (`report-build/content.js`) and omits the signature pages.",
        "## Abstract", C.abstract.map(inline).join("\n\n"),
        ...C.chapters.flatMap((c, i) => [`## Chapter ${i + 1}: ${c.title}`, blocksMd(c.blocks)]),
        ...C.appendices.flatMap((a) => [`## ${a.title}`, blocksMd(a.blocks)]),
        "## References", order.map((k, i) => `${i + 1}. ${C.refs[k]}`).join("\n"),
        "## List of Abbreviations", "| Abbreviation | Expanded form |\n| --- | --- |\n" + C.abbreviations.map((r) => `| ${r[0]} | ${r[1]} |`).join("\n"),
    ].join("\n\n") + "\n";
}

(async () => {
    const out = path.join(ROOT, "PHASE_1_PROJECT_REPORT.docx");
    fs.writeFileSync(out, await d.Packer.toBuffer(doc));
    fs.writeFileSync(path.join(ROOT, "PHASE_1_PROJECT_REPORT.md"), md());
    const words = C.abstract.join(" ").split(/\s+/).length;
    if (words > 500) throw new Error("Abstract over 500 words: " + words);
    console.log("wrote", out, "| abstract words:", words, "| references:", order.length);
})();
