/**
 * document/commands.js -- Scaffold a new XeLaTeX document project.
 *
 * Usage (via maestro-creative CLI):
 *   maestro-creative new document --template quarterly --title "Q1 Report"
 *   maestro-creative new document --template proposal --company maestro --title "Client Proposal"
 */

const fs = require('fs');
const path = require('path');

const TEMPLATES = ['quarterly', 'proposal', 'invoice', 'report'];
const LOGO_SOURCE = path.join(
  process.env.HOME || '',
  'maestro/branding/maestro-logo-512.png',
);

// ---------------------------------------------------------------------------
// LaTeX scaffold per template type
// ---------------------------------------------------------------------------

function texPreamble({ title, docRef, docType }) {
  return `\\documentclass[11pt,a4paper]{article}
\\usepackage[UTF8]{ctex}
\\usepackage{geometry}
\\usepackage{booktabs}
\\usepackage{tabularx}
\\usepackage{hyperref}
\\usepackage{longtable}
\\usepackage{setspace}
\\usepackage{graphicx}
\\usepackage{float}
\\usepackage{enumitem}
\\usepackage{xcolor}
\\usepackage{fancyhdr}
\\usepackage{lastpage}
\\usepackage{titlesec}

% ---------- Page layout ----------
\\geometry{a4paper, top=3cm, bottom=2.5cm, left=2.5cm, right=2.5cm, headheight=1.5cm}

% ---------- Fonts ----------
\\setmainfont{Times New Roman}
\\setCJKmainfont{STSong}

% ---------- Colors ----------
\\definecolor{primary}{HTML}{2C3E50}
\\definecolor{accent}{HTML}{3498DB}
\\definecolor{headergray}{HTML}{6B7280}
\\definecolor{lightgray}{HTML}{F5F5F5}

% ---------- Hyperlinks ----------
\\hypersetup{colorlinks=true, linkcolor=black, urlcolor=accent, pdfauthor={Maestro AI Pte. Ltd.}, pdftitle={${title}}, pdfsubject={${docType}}}

% ---------- Line spacing ----------
\\setstretch{1.45}

% ---------- English captions ----------
\\renewcommand{\\tablename}{Table}
\\renewcommand{\\figurename}{Figure}
\\renewcommand{\\contentsname}{Contents}

% ---------- List spacing ----------
\\setlist{nosep, leftmargin=1.5em}

% ---------- Header / footer ----------
\\pagestyle{fancy}
\\fancyhf{}
\\fancyhead[L]{\\includegraphics[height=1cm]{assets/maestro-logo.png}}
\\fancyhead[R]{\\small\\color{headergray} ${docRef} \\\\ ${title}}
\\fancyfoot[L]{\\small\\color{headergray} Confidential --- Maestro AI Pte. Ltd.}
\\fancyfoot[R]{\\small\\color{headergray} Page \\thepage\\ of \\pageref{LastPage}}
\\renewcommand{\\headrulewidth}{0.4pt}
\\renewcommand{\\footrulewidth}{0.4pt}

% ---------- Section colors ----------
\\titleformat{\\section}{\\Large\\bfseries\\color{primary}}{\\thesection}{1em}{}
\\titleformat{\\subsection}{\\large\\bfseries\\color{primary}}{\\thesubsection}{1em}{}
`;
}

function sectionsByTemplate(template) {
  switch (template) {
    case 'quarterly':
      return `
\\section*{Executive Summary}
\\addcontentsline{toc}{section}{Executive Summary}

% TODO: Write executive summary here.

\\section{Performance Overview}

\\section{Key Metrics}

\\section{Outlook}

\\section{Recommendations}
`;
    case 'proposal':
      return `
\\section*{Executive Summary}
\\addcontentsline{toc}{section}{Executive Summary}

% TODO: Write executive summary here.

\\section{Understanding of Requirements}

\\section{Proposed Solution}
\\subsection{Solution Overview}
\\subsection{Technical Approach}

\\section{Deliverables}

\\section{Project Timeline}

\\section{Investment}

\\section{Terms and Conditions}
`;
    case 'invoice':
      return `
% NOTE: For invoices, prefer the HTML/Playwright pipeline in assets/billing/.
%       This LaTeX scaffold is for formal invoice documents only.

\\section{Invoice Details}

\\section{Line Items}

\\section{Payment Information}
`;
    case 'report':
    default:
      return `
\\section*{Executive Summary}
\\addcontentsline{toc}{section}{Executive Summary}

% TODO: Write executive summary here.

\\section{Background and Objectives}

\\section{Analysis}

\\section{Findings}

\\section{Conclusions}

\\section{Recommendations}
`;
  }
}

function buildTexSource({ template, title, docRef, docType }) {
  const preamble = texPreamble({ title, docRef, docType });
  const year = new Date().getFullYear();
  const dateStr = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return `${preamble}
\\begin{document}

% ===== COVER PAGE =====
\\thispagestyle{empty}
\\vspace*{2cm}
\\begin{center}
  \\includegraphics[width=5cm]{assets/maestro-logo.png}
\\end{center}
\\vspace{1.5cm}
{\\color{primary}\\noindent\\rule{\\textwidth}{1.5pt}}
\\vspace{0.8cm}
\\begin{center}
  {\\Huge\\bfseries\\color{primary} ${title} \\par}
\\end{center}
\\vspace{0.8cm}
{\\color{primary}\\noindent\\rule{\\textwidth}{1.5pt}}
\\vspace{1.5cm}
\\begin{center}
\\begin{tabular}{ll}
  \\toprule
  \\textbf{Document Reference} & ${docRef} \\\\
  \\textbf{Version}            & 1.0 \\\\
  \\textbf{Date}               & ${dateStr} \\\\
  \\textbf{Classification}     & Confidential \\\\
  \\textbf{Prepared By}        & Maestro AI Pte. Ltd. \\\\
  \\bottomrule
\\end{tabular}
\\end{center}
\\vfill
\\begin{center}
  \\small\\color{headergray}
  \\textcopyright\\ ${year} Maestro AI Pte. Ltd. All rights reserved.
\\end{center}
\\newpage
\\setcounter{page}{1}

% ===== TABLE OF CONTENTS =====
\\tableofcontents
\\newpage

% ===== CONTENT =====
${sectionsByTemplate(template)}

\\end{document}
`;
}

// ---------------------------------------------------------------------------
// Makefile scaffold
// ---------------------------------------------------------------------------

function buildMakefile() {
  return `# Document build — requires xelatex (MacTeX / TeX Live)
TEX = report.tex
PDF = report.pdf

.PHONY: all clean

all: $(PDF)

$(PDF): $(TEX)
\txelatex -interaction=nonstopmode $(TEX)
\txelatex -interaction=nonstopmode $(TEX)
\t@echo "Build complete: $(PDF)"
\t@grep -c "Overfull" report.log 2>/dev/null && echo "Warning: overfull boxes found" || true

clean:
\trm -f *.aux *.log *.out *.toc *.pdf
`;
}

// ---------------------------------------------------------------------------
// Command: newDocument
// ---------------------------------------------------------------------------

/**
 * Scaffold a new XeLaTeX document project.
 *
 * @param {object} opts
 * @param {string} opts.template - quarterly | proposal | invoice | report
 * @param {string} [opts.company=maestro] - company slug for doc reference
 * @param {string} opts.title - document title
 * @param {string} [opts.output] - output directory (default: cwd/doc-<template>)
 */
function newDocument(opts = {}) {
  const template = opts.template || 'report';
  if (!TEMPLATES.includes(template)) {
    console.error(
      `Unknown template "${template}". Choose from: ${TEMPLATES.join(', ')}`,
    );
    process.exit(1);
  }

  const company = (opts.company || 'maestro').toUpperCase();
  const title = opts.title || `${template.charAt(0).toUpperCase() + template.slice(1)} Document`;
  const year = new Date().getFullYear();
  const docType = template.charAt(0).toUpperCase() + template.slice(1);

  // Map template to two-letter type code
  const typeCode = { quarterly: 'BR', proposal: 'PR', invoice: 'GN', report: 'BR' }[template];
  const docRef = `MAE-${year}-${company}-${typeCode}001`;

  const outDir = opts.output || path.join(process.cwd(), `doc-${template}`);
  const assetsDir = path.join(outDir, 'assets');

  // Create directories
  fs.mkdirSync(assetsDir, { recursive: true });

  // Copy logo if available
  if (fs.existsSync(LOGO_SOURCE)) {
    fs.copyFileSync(LOGO_SOURCE, path.join(assetsDir, 'maestro-logo.png'));
  } else {
    console.warn(`Logo not found at ${LOGO_SOURCE} — copy manually to assets/maestro-logo.png`);
  }

  // Write .tex file
  const texContent = buildTexSource({ template, title, docRef, docType });
  fs.writeFileSync(path.join(outDir, 'report.tex'), texContent, 'utf-8');

  // Write Makefile
  fs.writeFileSync(path.join(outDir, 'Makefile'), buildMakefile(), 'utf-8');

  console.log(`Scaffolded "${template}" document at: ${outDir}`);
  console.log(`  report.tex  — main LaTeX source (fill in content)`);
  console.log(`  Makefile    — run "make" to compile (requires xelatex)`);
  console.log(`  assets/     — logo copied`);
  console.log(`\nNext: edit report.tex, then run "make" in ${outDir}`);

  return outDir;
}

/**
 * CLI wrapper for creative doc new
 */
async function newDocumentCLI() {
  const { parseHandbookArgs, fatal, info, success } = require('../../cli/lib/args');
  const { values, positionals } = parseHandbookArgs({
    template: { type: 'string', short: 't' },
    company:  { type: 'string', short: 'c' },
    title:    { type: 'string' },
  });

  const destDir = positionals.find(p => p !== 'doc' && p !== 'new');
  if (!destDir) fatal('Usage: creative doc new <dir> [--template quarterly|proposal|invoice|report]');

  info(`Scaffolding document → ${path.resolve(destDir)}`);
  const outDir = newDocument({
    template: values.template || 'report',
    company: values.company,
    title: values.title,
    output: path.resolve(destDir),
  });
  success(`Document project created at ${outDir}`);
}

module.exports = { newDocument, newDocumentCLI };
