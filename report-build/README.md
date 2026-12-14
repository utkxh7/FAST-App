# Phase-I report build

`content.js` holds the whole report (text, tables, equations, references). Edit it, then rebuild.

| Script | Makes | Needs |
| --- | --- | --- |
| `tex.js` | `E11_FAST_Phase1_Major_Project_Report_Ayush_Utkarsh_Yash.pdf` (SGSITS UG thesis format) | MiKTeX or TeX Live (`pdflatex` on PATH) |
| `build.js` | `PHASE_1_PROJECT_REPORT.docx` and `.md` | Node only |
| `shots.js` | 13 demo checks (`checks.json`) and the screenshots in `figures/` | the demo served on port 3000 |
| `diagrams.js` | the drawn figures in `figures/` | Node only |

```
npm install
node tex.js        # PDF
node build.js      # DOCX + MD
```

For `shots.js`, first start the demo from the repo root: `python -m http.server 3000 --bind 127.0.0.1`.

`tex.js` checks that every section, figure and table number in `content.js` matches what LaTeX produces, and reports any line that runs into the margin. `build.js` checks that every reference is cited and the abstract is under 500 words.

The DOCX contents, figure and table lists are Word fields: when Word asks to update fields on opening, choose **Yes** to fill in the page numbers. The PDF is the copy to print.
