/**
 * document/commands.js -- Scaffold XeLaTeX documents & render markdown brand docs.
 *
 * Usage (via maestro-creative CLI):
 *   creative doc new <dir> --template quarterly --title "Q1 Report"
 *   creative doc render-md ./brand-identity.md --style art-nouveau --title "Brand Identity"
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

// ---------------------------------------------------------------------------
// Markdown → HTML conversion (regex-based, no external deps)
// ---------------------------------------------------------------------------

/**
 * Convert markdown text to HTML using regex transforms.
 * Supports: h1–h6, bold, italic, inline code, code blocks, tables,
 * unordered lists, ordered lists, blockquotes, horizontal rules,
 * links, images, and paragraphs.
 *
 * @param {string} md - Raw markdown string
 * @returns {string} HTML string
 */
function markdownToHTML(md) {
  let html = md;

  // Fenced code blocks (```lang ... ```)
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
    const cls = lang ? ` class="language-${lang}"` : '';
    const escaped = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return `<pre><code${cls}>${escaped}</code></pre>`;
  });

  // Tables: detect header row + separator + body rows
  html = html.replace(
    /^(\|.+\|)\n(\|[\s:|-]+\|)\n((?:\|.+\|\n?)+)/gm,
    (_, headerRow, _sep, bodyBlock) => {
      const parseRow = (row) =>
        row.split('|').slice(1, -1).map(c => c.trim());
      const headers = parseRow(headerRow);
      const bodyRows = bodyBlock.trim().split('\n').map(parseRow);
      let table = '<table>\n<thead><tr>';
      for (const h of headers) table += `<th>${h}</th>`;
      table += '</tr></thead>\n<tbody>\n';
      for (const row of bodyRows) {
        table += '<tr>';
        for (const cell of row) table += `<td>${cell}</td>`;
        table += '</tr>\n';
      }
      table += '</tbody>\n</table>';
      return table;
    },
  );

  // Blockquotes (consecutive > lines)
  html = html.replace(/^(>\s?.+\n?)+/gm, (block) => {
    const inner = block.replace(/^>\s?/gm, '').trim();
    return `<blockquote><p>${inner}</p></blockquote>\n`;
  });

  // Headings
  html = html.replace(/^######\s+(.+)$/gm, '<h6>$1</h6>');
  html = html.replace(/^#####\s+(.+)$/gm, '<h5>$1</h5>');
  html = html.replace(/^####\s+(.+)$/gm, '<h4>$1</h4>');
  html = html.replace(/^###\s+(.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^##\s+(.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^#\s+(.+)$/gm, '<h1>$1</h1>');

  // Horizontal rule
  html = html.replace(/^---+$/gm, '<hr>');

  // Unordered lists (consecutive - lines)
  html = html.replace(/^([-*]\s+.+\n?)+/gm, (block) => {
    const items = block.trim().split('\n').map(l => `<li>${l.replace(/^[-*]\s+/, '')}</li>`);
    return `<ul>\n${items.join('\n')}\n</ul>\n`;
  });

  // Ordered lists (consecutive 1. lines)
  html = html.replace(/^(\d+\.\s+.+\n?)+/gm, (block) => {
    const items = block.trim().split('\n').map(l => `<li>${l.replace(/^\d+\.\s+/, '')}</li>`);
    return `<ol>\n${items.join('\n')}\n</ol>\n`;
  });

  // Images
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1">');

  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

  // Bold and italic
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

  // Wrap remaining bare lines in <p> tags
  html = html.replace(/^(?!<[a-z/]|$)(.+)$/gm, '<p>$1</p>');

  // Collapse excessive blank lines
  html = html.replace(/\n{3,}/g, '\n\n');

  return html.trim();
}

// ---------------------------------------------------------------------------
// Command: renderMarkdown — convert .md to styled HTML with brand design system
// ---------------------------------------------------------------------------

/**
 * Render a markdown file into a styled HTML document using brand tokens.
 *
 * @param {object} opts
 * @param {string} opts.mdPath - Path to the .md file
 * @param {string} opts.style - Art style slug (e.g. 'art-nouveau')
 * @param {string} [opts.title] - Document title (fallback: first # heading or filename)
 * @param {string} [opts.brandName] - CJK brand name
 * @param {string} [opts.brandNameEn] - Latin brand name
 * @param {string} [opts.output] - Output .html path (default: same dir as .md)
 * @returns {string} Path to the generated HTML file
 */
function renderMarkdown(opts) {
  const { loadStyle, getStyleCSS, getStyleFonts } = require('../../core/style-loader');

  const mdPath = path.resolve(opts.mdPath);
  if (!fs.existsSync(mdPath)) {
    console.error(`File not found: ${mdPath}`);
    process.exit(1);
  }

  const mdContent = fs.readFileSync(mdPath, 'utf-8');
  const style = loadStyle(opts.style);
  const brandName = opts.brandName || '';
  const brandNameEn = opts.brandNameEn || '';

  // Derive title: explicit > first heading > filename
  let title = opts.title || '';
  if (!title) {
    const headingMatch = mdContent.match(/^#\s+(.+)$/m);
    title = headingMatch ? headingMatch[1] : path.basename(mdPath, '.md');
  }

  // Get style CSS variables
  let styleVars = '';
  try { styleVars = getStyleCSS(opts.style); } catch { /* no CSS block */ }

  // Get Google Fonts import
  const fontFamilies = getStyleFonts(opts.style);
  const fontImport = fontFamilies
    ? `<link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=${fontFamilies}&display=swap" rel="stylesheet">`
    : '';

  // Convert markdown to HTML
  const bodyHTML = markdownToHTML(mdContent);

  const html = `<!DOCTYPE html>
<html lang="zh-Hans">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  ${fontImport}
  <style>
    /* === Style tokens: ${style.name} === */
    :root {
      ${styleVars.split('\n').map(l => l.trim()).filter(l => l.startsWith('--')).join('\n      ')}

      /* Fluid typography */
      --fs-hero: clamp(2.5rem, 5vw, 4rem);
      --fs-h1: clamp(1.8rem, 3vw, 2.6rem);
      --fs-h2: clamp(1.3rem, 2.5vw, 1.75rem);
      --fs-h3: clamp(1rem, 1.5vw, 1.2rem);
      --fs-body: clamp(0.9rem, 1.2vw, 1.05rem);
      --fs-caption: clamp(0.7rem, 0.9vw, 0.8rem);
      --fs-label: clamp(0.65rem, 0.8vw, 0.75rem);

      /* Spacing */
      --space-xs: clamp(0.25rem, 0.5vw, 0.5rem);
      --space-sm: clamp(0.5rem, 1vw, 1rem);
      --space-md: clamp(1rem, 2vw, 2rem);
      --space-lg: clamp(2rem, 4vw, 4rem);
      --space-xl: clamp(4rem, 8vw, 8rem);

      /* Shadows */
      --shadow-sm: 0 1px 3px rgba(var(--ink-rgb, 0,0,0), 0.08);
      --shadow-md: 0 4px 12px rgba(var(--ink-rgb, 0,0,0), 0.12);
    }

    /* === Reset === */
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; -webkit-font-smoothing: antialiased; }

    body {
      font-family: var(--font-body, 'EB Garamond'), serif;
      color: var(--ink, #1a1a1a);
      background: var(--paper, #fafaf7);
      line-height: 1.65;
      max-width: 860px;
      margin: 0 auto;
      padding: 2rem clamp(1rem, 4vw, 4rem);
    }

    /* === Branded header === */
    .doc-header {
      border-bottom: 2px solid var(--accent, #666);
      padding-bottom: var(--space-md);
      margin-bottom: var(--space-lg);
      text-align: center;
    }
    .doc-header .brand {
      font-family: var(--font-label, sans-serif);
      font-size: var(--fs-label);
      text-transform: uppercase;
      letter-spacing: 0.15em;
      color: var(--accent, #666);
      margin-bottom: var(--space-xs);
    }
    .doc-header .doc-title {
      font-family: var(--font-heading, serif);
      font-size: var(--fs-hero);
      color: var(--ink, #1a1a1a);
      line-height: 1.15;
    }
    .doc-header .doc-meta {
      font-size: var(--fs-caption);
      color: var(--ink-light, #888);
      margin-top: var(--space-xs);
    }

    /* === Typography === */
    h1, h2, h3, h4, h5, h6 {
      font-family: var(--font-heading, serif);
      line-height: 1.2;
      color: var(--ink, #1a1a1a);
      margin-top: 2em;
      margin-bottom: 0.6em;
    }
    h1 { font-size: var(--fs-h1); border-bottom: 1px solid var(--rule, #ddd); padding-bottom: 0.3em; }
    h2 { font-size: var(--fs-h2); }
    h3 { font-size: var(--fs-h3); }
    p { font-size: var(--fs-body); margin-bottom: 1em; }

    /* CJK */
    :lang(zh), .zh {
      font-family: var(--font-zh, 'Noto Serif SC'), serif;
      line-height: 1.85;
    }

    /* === Links === */
    a { color: var(--accent, #3366cc); text-decoration: none; border-bottom: 1px solid transparent; transition: border-color 200ms; }
    a:hover { border-bottom-color: var(--accent, #3366cc); }

    /* === Lists === */
    ul, ol { margin: 0.5em 0 1em 1.5em; font-size: var(--fs-body); }
    li { margin-bottom: 0.35em; }
    li::marker { color: var(--accent, #666); }

    /* === Blockquote === */
    blockquote {
      border-left: 3px solid var(--accent, #666);
      margin: 1.5em 0;
      padding: 0.75em 1.25em;
      background: rgba(var(--ink-rgb, 0,0,0), 0.03);
      color: var(--ink-light, #555);
      font-style: italic;
    }
    blockquote p { margin-bottom: 0; }

    /* === Code === */
    code {
      font-family: 'JetBrains Mono', 'Fira Code', monospace;
      font-size: 0.88em;
      background: rgba(var(--ink-rgb, 0,0,0), 0.06);
      padding: 0.15em 0.4em;
      border-radius: 3px;
    }
    pre {
      background: rgba(var(--ink-rgb, 0,0,0), 0.05);
      padding: 1.25em;
      border-radius: 6px;
      overflow-x: auto;
      margin: 1.5em 0;
      border-left: 3px solid var(--accent-secondary, var(--accent, #666));
    }
    pre code { background: none; padding: 0; font-size: 0.85em; }

    /* === Tables === */
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 1.5em 0;
      font-size: var(--fs-body);
    }
    thead th {
      text-align: left;
      padding: 0.6em 0.8em;
      border-bottom: 2px solid var(--accent, #666);
      font-family: var(--font-label, sans-serif);
      font-size: var(--fs-caption);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--accent, #666);
    }
    tbody td {
      padding: 0.5em 0.8em;
      border-bottom: 1px solid var(--rule, #eee);
    }
    tbody tr:hover { background: rgba(var(--ink-rgb, 0,0,0), 0.02); }

    /* === Horizontal rule === */
    hr {
      border: none;
      height: 1px;
      background: var(--rule, #ddd);
      margin: var(--space-lg) 0;
    }

    /* === Images === */
    img { max-width: 100%; border-radius: 6px; margin: 1.5em 0; }

    /* === Print styles (A4) === */
    @page {
      size: A4;
      margin: 2cm 2.5cm;
    }
    @media print {
      body { max-width: none; padding: 0; }
      .doc-header { break-after: avoid; }
      h1, h2, h3 { break-after: avoid; }
      pre, table, blockquote { break-inside: avoid; }
      a { border-bottom: none; }
      a[href^="http"]::after { content: " (" attr(href) ")"; font-size: 0.8em; color: var(--ink-light, #888); }
    }
  </style>
</head>
<body>
  <header class="doc-header">
    <div class="brand">${brandName || brandNameEn ? `${brandName} ${brandNameEn}`.trim() : style.name}</div>
    <h1 class="doc-title">${title}</h1>
    <div class="doc-meta">${style.name} Style &middot; ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
  </header>
  <main>
    ${bodyHTML}
  </main>
</body>
</html>`;

  // Determine output path
  const outputPath = opts.output || mdPath.replace(/\.md$/, '.html');
  fs.writeFileSync(outputPath, html, 'utf-8');
  return outputPath;
}

/**
 * CLI wrapper for creative doc render-md
 */
async function renderMarkdownCLI() {
  const { parseHandbookArgs, fatal, info, success } = require('../../cli/lib/args');
  const { values, positionals } = parseHandbookArgs({
    style:         { type: 'string', short: 's' },
    title:         { type: 'string' },
    'brand-name':  { type: 'string' },
    'brand-name-en': { type: 'string' },
    output:        { type: 'string', short: 'o' },
  });

  const mdFile = positionals.find(p => p !== 'doc' && p !== 'render-md' && p.endsWith('.md'));
  if (!mdFile) fatal('Usage: creative doc render-md <file.md> --style <slug> [--title "..."]');
  if (!values.style) fatal('--style <slug> is required. Run "creative style list" to see options.');

  info(`Rendering ${path.basename(mdFile)} with style "${values.style}"...`);
  const outPath = renderMarkdown({
    mdPath: mdFile,
    style: values.style,
    title: values.title,
    brandName: values['brand-name'],
    brandNameEn: values['brand-name-en'],
    output: values.output,
  });
  success(`HTML rendered → ${outPath}`);
}

module.exports = { newDocument, newDocumentCLI, renderMarkdown, renderMarkdownCLI };
