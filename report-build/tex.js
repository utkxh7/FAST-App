// Builds E11_FAST_Phase1_Major_Project_Report_Ayush_Utkarsh_Yash.pdf from content.js with pdfLaTeX (MiKTeX), in the SGSITS UG thesis format.
// LaTeX generates the contents, list of figures, list of tables and all page numbers.
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const C = require("./content");
const { meta } = C;

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(__dirname, "tex");
fs.mkdirSync(OUT, { recursive: true });

// ---------- citations, numbered by first appearance (same rule as build.js) ----------
const order = [];
const scan = (blocks) => JSON.stringify(blocks).replace(/\[@([^\]]+)\]/g, (x, ks) => { for (const k of ks.split(/,\s*@?/)) if (!order.includes(k)) order.push(k); return x; });
C.chapters.forEach((c) => scan(c.blocks)); C.appendices.forEach((a) => scan(a.blocks));
const cite = (s) => s.replace(/\[@([^\]]+)\]/g, (_, ks) => "[" + ks.split(/,\s*@?/).map((k) => order.indexOf(k) + 1).join(", ") + "]");

// ---------- escaping and inline markup ----------
function esc(s) {
    return s
        .replace(/\\/g, "\u0000")
        .replace(/([&%$#_{}])/g, "\\$1")
        .replace(/~/g, "\\textasciitilde{}").replace(/\^/g, "\\textasciicircum{}")
        .replace(/\u0000/g, "\\textbackslash{}")
        .replace(/R\u0304/g, "$\\bar{R}$")
        .replace(/–/g, "--").replace(/α/g, "$\\alpha$").replace(/Σ/g, "$\\Sigma$")
        .replace(/≥/g, "$\\geq$").replace(/≤/g, "$\\leq$").replace(/×/g, "$\\times$").replace(/·/g, "$\\cdot$")
        .replace(/"([^"]*)"/g, "``$1''")
        .replace(/ %/g, "~\\%");
}
function tex(text) {
    text = cite(text);
    const re = /\*\*(.+?)\*\*|\*(.+?)\*|`(.+?)`|_\{(.+?)\}|\^\{(.+?)\}|(https?:\/\/\S+[^\s.,)])/g;
    let out = "", last = 0, m;
    while ((m = re.exec(text))) {
        out += esc(text.slice(last, m.index));
        if (m[1] !== undefined) out += "\\textbf{" + tex(m[1]) + "}";
        else if (m[2] !== undefined) out += "\\textit{" + tex(m[2]) + "}";
        else if (m[3] !== undefined) out += "\\texttt{" + esc(m[3]).replace(/\//g, "/\\allowbreak{}") + "}";
        else if (m[4] !== undefined) out += "\\textsubscript{" + esc(m[4]) + "}";
        else if (m[5] !== undefined) out += "\\textsuperscript{" + esc(m[5]) + "}";
        else out += "\\url{" + m[6] + "}";
        last = re.lastIndex;
    }
    return out + esc(text.slice(last));
}

// ---------- blocks ----------
const counters = { section: 0, subsection: 0, figure: 0, table: 0 };
let chapterNo = 0;
const expectNumber = (label, given, actual) => { if (given !== actual) throw new Error(`${label}: content says ${given}, LaTeX will number it ${actual}`); };

const needTable = (t, extra = 0) => `\\needspace{${Math.min(t.rows.length * 2 + 4, 30) + extra}\\baselineskip}`;

function table(t, prefix) {
    counters.table++;
    expectNumber("Table " + t.title, t.n, prefix + counters.table);
    const total = t.widths.reduce((a, x) => a + x, 0);
    const spec = "|" + t.widths.map((w) => `>{\\RaggedRight\\arraybackslash}p{\\dimexpr ${(w / total).toFixed(4)}\\linewidth-2\\tabcolsep-0.4pt\\relax}`).join("|") + "|";
    const head = "\\rowcolor{headgray}" + t.head.map((h) => "\\textbf{" + tex(h) + "}").join(" & ") + " \\\\ \\hline";
    return [
        // keep short tables whole: move them to the next page rather than split off a row or two
        needTable(t),
        "{\\fontsize{10}{12}\\selectfont\\setstretch{1}\\renewcommand{\\arraystretch}{1.3}",
        `\\begin{longtable}{${spec}}`,
        `\\caption{${tex(t.title)}}\\\\`, "\\hline", head, "\\endfirsthead",
        `\\multicolumn{${t.head.length}}{l}{\\textit{Table ${t.n} (continued)}}\\\\ \\hline`, head, "\\endhead",
        ...t.rows.map((r) => r.map(tex).join(" & ") + " \\\\ \\hline"),
        "\\end{longtable}}",
    ].join("\n");
}

function blocks(list, prefix) {
    // a heading directly above a table moves with it, so it is never left alone at the foot of a page
    const keep = (b, next) => (b.h2 || b.h3) && next && next.table ? needTable(next.table, 4) + "\n" : "";
    return list.map((b, i) => keep(b, list[i + 1]) + block(b)).join("\n\n");

    function block(b) {
        if (b.h2) {
            counters.section++; counters.subsection = 0;
            const [, num, title] = b.h2.match(/^([\d.]+)\s+(.*)$/);
            expectNumber(b.h2, num, `${chapterNo}.${counters.section}`);
            return `\\section{${tex(title)}}`;
        }
        if (b.h3) {
            counters.subsection++;
            const [, num, title] = b.h3.match(/^([\d.]+)\s+(.*)$/);
            expectNumber(b.h3, num, `${chapterNo}.${counters.section}.${counters.subsection}`);
            return `\\subsection{${tex(title)}}`;
        }
        if (b.p) return tex(b.p) + "\n";
        if (b.ul) return "\\begin{itemize}\n" + b.ul.map((x) => "\\item " + tex(x)).join("\n") + "\n\\end{itemize}";
        if (b.ol) return "\\begin{enumerate}\n" + b.ol.map((x) => "\\item " + tex(x)).join("\n") + "\n\\end{enumerate}";
        if (b.eq) return `\\begin{equation}\\tag{${b.eq.n}}\n${b.eq.tex}\n\\end{equation}`;
        if (b.fig) {
            counters.figure++;
            expectNumber("Figure " + b.fig.caption, b.fig.n, prefix + counters.figure);
            return `\\begin{figure}[H]\\centering\n\\includegraphics[width=${Math.min(b.fig.width, 5.75)}in]{${b.fig.file}}\n\\caption{${tex(b.fig.caption)}}\n\\end{figure}`;
        }
        if (b.table) return table(b.table, prefix);
        if (b.code) return "{\\setstretch{1}\\footnotesize\n\\begin{verbatim}\n" + b.code + "\n\\end{verbatim}}";
        throw new Error("Unknown block " + JSON.stringify(b));
    }
}

// ---------- front matter ----------
const names = meta.team.map((s) => s.name);
const nameList = names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
const fullTitle = meta.title + ": " + meta.subtitle.toUpperCase();
const [s1, s2] = meta.supervisors;
const dept = "Department of Electrical Engineering";
const fs_ = (pt) => `\\fontsize{${pt}}{${Math.round(pt * 1.25)}}\\selectfont`;

const cover = String.raw`
\thispagestyle{empty}
\begin{center}\setstretch{1}
{${fs_(18)}\bfseries ${tex(meta.title)}\par}\vspace{6pt}
{${fs_(14)}\bfseries ${tex(meta.subtitle)}\par}\vspace{10pt}
\includegraphics[width=1.5in]{sgsits_logo.png}\par\vspace{10pt}
{${fs_(16)}\bfseries\itshape A Dissertation Submitted to\\ Rajiv Gandhi Proudyogiki Vishwavidyalaya,\\ Bhopal towards the partial fulfillment of the degree of\par}\vspace{8pt}
{${fs_(18)}\bfseries ${meta.degree}\\ (${meta.branch})\par}\vspace{4pt}
{${fs_(14)}\itshape ${meta.phase}\par}
\vfill
{${fs_(13)}
\begin{minipage}[t]{0.5\textwidth}\raggedright
\textbf{Under the Supervision of:}\\ \textbf{${s1.name}}\\ ${s1.desig}\\ ${dept}\\[10pt]
\textbf{${s2.name}}\\ ${s2.desig}\\ ${dept}
\end{minipage}\hfill\begin{minipage}[t]{0.46\textwidth}\raggedleft
\textbf{Submitted by (Batch ${meta.batch}):}\\${meta.team.map((s) => `\\textbf{${s.name}}\\\\ ${s.enr}`).join("\\\\[4pt] ")}
\end{minipage}\par}
\vfill
{${fs_(16)}\bfseries ${meta.department.toUpperCase()}\par}\vspace{4pt}
{${fs_(14)}\bfseries ${tex(meta.institute)}\par}\vspace{4pt}
{${fs_(18)}\bfseries [SESSION ${tex(meta.session)}]\par}
\end{center}
\clearpage`;

const instituteBlock = String.raw`\begin{center}\setstretch{1}
{${fs_(14)}\bfseries ${tex(meta.institute)}\par}
{\small A Govt. Aided Autonomous Institute, Affiliated to RGPV, Bhopal\par}\vspace{4pt}
{${fs_(16)}\bfseries ${meta.department.toUpperCase()}\par}\vspace{6pt}
\includegraphics[width=0.72in]{sgsits_logo.png}\par\vspace{2pt}
{${fs_(16)}\bfseries Session ${tex(meta.session)}\par}
\end{center}`;

const frontTitle = (t, tocName) => `\\clearpage${tocName ? `\\phantomsection\\addcontentsline{toc}{chapter}{${tocName}}` : ""}
\\begin{center}{${fs_(20)}\\bfseries ${t}\\par}\\end{center}\\vspace{12pt}`;
const titleOnly = (t) => `\\vspace{2pt}{\\centering${fs_(18)}\\bfseries\\underline{${t}}\\par}\\vspace{6pt}`;
// front pages follow the wording and signatories of the previous report
const sig = (lines, above = "") => lines ? `\\parbox[t]{0.47\\textwidth}{\\small\\setstretch{1}\\raggedright${above ? `\\vspace{0.1cm}\\textbf{${above}}\\\\[0.35cm]` : "\\vspace{0.5cm}"}\\rule{2.3in}{0.4pt}\\\\ \\textbf{${tex(lines[0])}}${lines.slice(1).map((l) => "\\\\ " + tex(l)).join("")}}` : "";
const sigGrid = (rows) => "\\noindent\\begin{tabular}{@{}p{0.48\\textwidth}@{\\hspace{0.04\\textwidth}}p{0.48\\textwidth}@{}}\n" + rows.map((r) => r.map((c) => c ? sig(c.lines || c, c.above) : "").join(" & ")).join(" \\\\\n") + "\n\\end{tabular}";
const bigBody = (t, stretch = 1.5) => `{${fs_(12)}\\setstretch{${stretch}}\\sloppy\\noindent ${tex(t)}\\par}`;
const tightBody = (t) => bigBody(t, 1.2);
const titleBlock = `\\par\\vspace{4pt}{\\setstretch{1.05}\\centering\\bfseries \\textquotedblleft ${tex(fullTitle)}\\textquotedblright\\par}\\vspace{4pt}`;
const studentList = `{\\setstretch{1}\\begin{itemize}\\setlength{\\itemsep}{0pt}\\setlength{\\topsep}{2pt}\n${meta.team.map((s) => `\\item \\textbf{${s.name}} (Enrollment No. ${s.enr})`).join("\n")}\n\\end{itemize}}`;
const sgsits = "SGSITS, Indore (M.P.)";

const recommendation = String.raw`\clearpage\phantomsection\addcontentsline{toc}{chapter}{Recommendation}
${instituteBlock}
${titleOnly("RECOMMENDATION")}
\noindent We are pleased to recommend that the Phase-I dissertation work entitled:
${titleBlock}
\noindent submitted by:
${studentList}
${tightBody(`may be accepted in partial fulfillment of the degree of **${meta.degree} (${meta.branch})** of **Rajiv Gandhi Proudyogiki Vishwavidyalaya, Bhopal (M.P.)** during the academic session **${meta.session}**.`)}
${sigGrid([
    [[s1.name, s1.desig + " & " + s1.role, dept], [s2.name, s2.desig + " & " + s2.role, dept]],
    meta.teprec.map((m) => [m.name, m.desig, dept]),
    [[meta.hod.name, meta.hod.desig, dept, sgsits], { above: "Forwarded by:", lines: [meta.dean.name, meta.dean.desig, sgsits] }],
])}`;

const certificate = String.raw`\clearpage\phantomsection\addcontentsline{toc}{chapter}{Certificate}
${instituteBlock}
\vspace{6pt}${titleOnly("CERTIFICATE")}\vspace{6pt}
\noindent This is to certify that the Phase-I project dissertation entitled:
${titleBlock}
\noindent submitted by:
${studentList}
${bigBody(`is accepted in partial fulfillment of the requirements for the award of the degree of **${meta.degree} in ${meta.branch}** of **Rajiv Gandhi Proudyogiki Vishwavidyalaya, Bhopal (M.P.)** during the session **${meta.session}**.`)}
\vspace{2cm}
${sigGrid([[["Internal Examiner", "Date: ____________________"], ["External Examiner", "Date: ____________________"]]])}`;

const declaration = String.raw`${frontTitle("DECLARATION", "Declaration")}
${tex(`We, **${nameList}**, students of **B.Tech 4th Year, ${meta.department}, Shri G. S. Institute of Technology and Science, Indore**, hereby declare that the dissertation entitled:`)}
${titleBlock}
\noindent ${tex(`is our own original work conducted under the joint supervision of **${s1.name}** (${s1.desig}) and **${s2.name}** (${s2.desig}), ${dept}, SGSITS, Indore.`)}

${tex("We further declare that to the best of our knowledge, this dissertation work does not contain any part of any work which has been submitted for the award of any degree or diploma in this University or any other University, nor does it infringe upon any published materials or websites without proper academic citation and attribution.")}

\vspace{0.8cm}
{\setstretch{1}\renewcommand{\arraystretch}{1.4}\noindent\begin{tabular}{|p{1.6in}|p{1.45in}|p{1.15in}|p{0.85in}|}\hline
\rowcolor{headgray}\textbf{Signature of Candidate} & \textbf{Name of Candidate} & \textbf{Enrollment Number} & \textbf{Date}\\ \hline
${meta.team.map((s) => `\\rule{0pt}{1.2cm} & \\textbf{${s.name}} & ${s.enr} & ${meta.declarationDate} \\\\ \\hline`).join("\n")}
\end{tabular}}`;

const ack = String.raw`${frontTitle("ACKNOWLEDGEMENT", "Acknowledgement")}
${C.acknowledgement.map(tex).join("\n\n")}

\vspace{1cm}
{\setstretch{1.2}\noindent\textbf{${tex(names.join(" · "))}}\\ \textit{${dept}, SGSITS Indore}\par}`;

const twoColTable = (head, rows) => {
    const spec = ">{\\raggedright\\arraybackslash}p{1.35in}|>{\\raggedright\\arraybackslash}p{\\dimexpr\\linewidth-1.35in-4\\tabcolsep-1.2pt\\relax}";
    const h = `\\rowcolor{headgray}\\textbf{${head[0]}} & \\textbf{${head[1]}}\\\\ \\hline`;
    return `{\\setstretch{1}\\renewcommand{\\arraystretch}{1.35}\\begin{longtable}{|${spec}|}\\hline ${h}\\endfirsthead\\hline ${h}\\endhead
${rows.map((r) => tex(r[0]) + " & " + tex(r[1]) + " \\\\ \\hline").join("\n")}
\\end{longtable}}`;
};

// ---------- chapters ----------
const chapters = C.chapters.map((ch, i) => {
    chapterNo = i + 1;
    counters.section = 0; counters.figure = 0; counters.table = 0;
    return `\\chapter{${tex(ch.title)}}\n\\clearpage\n${blocks(ch.blocks, chapterNo + ".")}`;
}).join("\n\n");

const appendices = C.appendices.map((a, i) => {
    const letter = String.fromCharCode(65 + i);
    counters.table = 0;
    return `\\clearpage\\phantomsection\\addcontentsline{toc}{chapter}{${tex(a.title)}}
\\renewcommand{\\thetable}{${letter}.\\arabic{table}}\\renewcommand{\\theHtable}{${letter}.\\arabic{table}}\\setcounter{table}{0}
\\begin{center}{${fs_(16)}\\bfseries ${tex(a.title.toUpperCase())}\\par}\\end{center}\\vspace{6pt}
${blocks(a.blocks, letter + ".")}`;
}).join("\n\n");

const endTitle = (t, toc) => `\\clearpage\\phantomsection\\addcontentsline{toc}{chapter}{${toc}}
\\begin{center}{${fs_(16)}\\bfseries ${t}\\par}\\end{center}\\vspace{6pt}`;

const doc = String.raw`\documentclass[12pt,a4paper,oneside]{report}
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage{newtxtext,newtxmath}
\usepackage[a4paper,top=1in,bottom=0.8in,left=1.5in,right=1in,headheight=15pt,headsep=12pt,footskip=0.42in]{geometry}
\usepackage{setspace,graphicx,float,array,longtable,amsmath,needspace}
\usepackage[table]{xcolor}
\usepackage{enumitem,fancyhdr,titlesec,tocloft}
\usepackage[font=bf,labelsep=colon,skip=6pt]{caption}
\usepackage{xurl,ragged2e}
\usepackage[hidelinks,hypertexnames=false]{hyperref}
\graphicspath{{../figures/}{../../}}
\definecolor{headgray}{gray}{0.9}
\onehalfspacing
\setlength{\parindent}{0.5in}
\setlength{\parskip}{6pt plus 2pt}
\widowpenalty=10000 \clubpenalty=10000
\setlist{itemsep=2pt,topsep=4pt,leftmargin=0.45in}
\setlength{\LTpre}{6pt}\setlength{\LTpost}{10pt}
\captionsetup[table]{position=above}

% Headings: chapter number and title right-aligned, 16 pt bold upper case, on their own page.
\titleformat{\chapter}[display]{\raggedleft\bfseries\fontsize{16}{20}\selectfont}{CHAPTER \thechapter}{10pt}{\MakeUppercase}
\titlespacing*{\chapter}{0pt}{2.6in}{0pt}
\titleformat{\section}{\needspace{4\baselineskip}\bfseries\fontsize{14}{17}\selectfont}{\thesection}{0.8em}{}
\titleformat{\subsection}{\needspace{3\baselineskip}\bfseries\fontsize{12}{15}\selectfont}{\thesubsection}{0.8em}{}
\titlespacing*{\section}{0pt}{14pt}{6pt}
\titlespacing*{\subsection}{0pt}{10pt}{4pt}

% Contents, figures and tables lists
\renewcommand{\contentsname}{TABLE OF CONTENTS}
\renewcommand{\listfigurename}{LIST OF FIGURES}
\renewcommand{\listtablename}{LIST OF TABLES}
\renewcommand{\cfttoctitlefont}{\hfill\fontsize{20}{24}\selectfont\bfseries}\renewcommand{\cftaftertoctitle}{\hfill}
\renewcommand{\cftloftitlefont}{\hfill\fontsize{20}{24}\selectfont\bfseries}\renewcommand{\cftafterloftitle}{\hfill}
\renewcommand{\cftlottitlefont}{\hfill\fontsize{20}{24}\selectfont\bfseries}\renewcommand{\cftafterlottitle}{\hfill}
\setlength{\cftbeforetoctitleskip}{0pt}\setlength{\cftbeforeloftitleskip}{0pt}\setlength{\cftbeforelottitleskip}{0pt}
\renewcommand{\cftchappresnum}{Chapter }\setlength{\cftchapnumwidth}{5.6em}
\renewcommand{\cftchapleader}{\cftdotfill{\cftdotsep}}
\renewcommand{\cftfigpresnum}{Figure }\setlength{\cftfignumwidth}{5.2em}
\renewcommand{\cfttabpresnum}{Table }\setlength{\cfttabnumwidth}{4.6em}
\setlength{\cftfigindent}{0pt}\setlength{\cfttabindent}{0pt}

% Page styles
\pagestyle{fancy}
\fancypagestyle{front}{\fancyhf{}\fancyfoot[C]{\thepage}\renewcommand{\headrulewidth}{0pt}\renewcommand{\footrulewidth}{0pt}}
\fancypagestyle{chapterfirst}{\fancyhf{}\fancyfoot[L]{\small ${dept}}\fancyfoot[R]{\small ${tex(meta.instituteShort)}}\renewcommand{\headrulewidth}{0pt}\renewcommand{\footrulewidth}{0.4pt}}
\fancypagestyle{main}{\fancyhf{}\fancyhead[R]{\small\itshape\nouppercase{\leftmark}}\fancyfoot[L]{\small ${dept}}\fancyfoot[C]{\small\thepage}\fancyfoot[R]{\small ${tex(meta.instituteShort)}}\renewcommand{\headrulewidth}{0.4pt}\renewcommand{\footrulewidth}{0.4pt}}
\renewcommand{\chaptermark}[1]{\markboth{#1}{}}
\hypersetup{pdftitle={${tex(meta.shortTitle)}},pdfauthor={${names.join(", ")}},pdfsubject={${meta.phase}}}

\begin{document}
\pagenumbering{roman}
${cover}
${cover.replace("\\thispagestyle{empty}", "\\thispagestyle{empty}")}
\pagestyle{front}\fancypagestyle{plain}{\fancyhf{}\fancyfoot[C]{\thepage}\renewcommand{\headrulewidth}{0pt}\renewcommand{\footrulewidth}{0pt}}
${recommendation}
${certificate}
${declaration}
${ack}
${frontTitle("ABSTRACT", "Abstract")}
${C.abstract.map(tex).join("\n\n")}
\clearpage{\setstretch{1.15}\tableofcontents}
\clearpage\phantomsection\addcontentsline{toc}{chapter}{List of Figures}{\setstretch{1.15}\listoffigures}
\clearpage\phantomsection\addcontentsline{toc}{chapter}{List of Tables}{\setstretch{1.15}\listoftables}
${frontTitle("LIST OF SYMBOLS", "List of Symbols")}
${twoColTable(["Symbol", "Meaning"], C.symbols)}
${frontTitle("LIST OF ABBREVIATIONS", "List of Abbreviations")}
${twoColTable(["Abbreviation", "Expanded form"], C.abbreviations)}

\clearpage
\pagenumbering{arabic}
\pagestyle{main}\fancypagestyle{plain}{\fancyhf{}\fancyfoot[L]{\small ${dept}}\fancyfoot[R]{\small ${tex(meta.instituteShort)}}\renewcommand{\headrulewidth}{0pt}\renewcommand{\footrulewidth}{0.4pt}}
${chapters}

\markboth{Appendices}{}
${appendices}

${endTitle("REFERENCES", "References")}\markboth{References}{}
{\setstretch{1}\small
\begin{enumerate}[label={[\arabic*]},leftmargin=0.45in,itemsep=10pt]
${order.map((k) => "\\item " + tex(C.refs[k])).join("\n")}
\end{enumerate}}

${endTitle("PLAGIARISM CHECK REPORT", "Plagiarism Check Report")}\markboth{Plagiarism Check Report}{}
\noindent\textit{[Attach the plagiarism report generated with the institute-approved software and signed by the competent committee (Departmental Plagiarism Committee or TEPREC). The receipt must show the page count.]}

${endTitle("LIST OF PAPERS PUBLISHED FROM THE PRESENTED WORK", "List of Papers Published")}\markboth{List of Papers Published}{}
\noindent No papers have been published from this work at the time of submission.
\end{document}
`;

fs.writeFileSync(path.join(OUT, "report.tex"), doc);
for (let i = 0; i < 3; i++) {
    try {
        execFileSync("pdflatex", ["-interaction=nonstopmode", "-halt-on-error", "report.tex"], { cwd: OUT, stdio: "pipe" });
    } catch (e) {
        const log = fs.readFileSync(path.join(OUT, "report.log"), "utf8");
        const err = log.split("\n").findIndex((l) => l.startsWith("!"));
        throw new Error("pdflatex failed:\n" + log.split("\n").slice(err, err + 12).join("\n"));
    }
}
try {
    fs.copyFileSync(path.join(OUT, "report.pdf"), path.join(ROOT, "E11_FAST_Phase1_Major_Project_Report_Ayush_Utkarsh_Yash.pdf"));
} catch (e) {
    if (e.code !== "EBUSY" && e.code !== "EPERM") throw e;
    throw new Error("E11_FAST_Phase1_Major_Project_Report_Ayush_Utkarsh_Yash.pdf is open in another program (for example Acrobat). Close it and run node tex.js again. The new PDF is in report-build/tex/report.pdf.");
}
const log = fs.readFileSync(path.join(OUT, "report.log"), "utf8");
const overfull = log.split("\n").filter((l) => /^Overfull \\hbox \((\d+\.\d+)pt/.test(l) && parseFloat(l.match(/\((\d+\.\d+)pt/)[1]) > 2);
console.log("wrote E11_FAST_Phase1_Major_Project_Report_Ayush_Utkarsh_Yash.pdf", overfull.length ? "\noverfull boxes:\n" + overfull.join("\n") : "(no overfull boxes > 2pt)");
if (/undefined references|Rerun to get/.test(log)) console.log("warning: references may need another run");
