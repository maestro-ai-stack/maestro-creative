# XeLaTeX Templates Reference

Detailed templates for Maestro AI document generation via XeLaTeX.
Main skill file: `../SKILL.md`

--------------------------------------------------------------------------------

## 1. File Organization

Every document project follows this layout:

```
<project-dir>/
  assets/
    maestro-logo.png          # copied from branding source
  report.tex                  # main LaTeX source
  report.pdf                  # compiled output
```

Before starting, always copy the logo:

```bash
cp ./assets/branding/maestro-logo-512.png <project-dir>/assets/maestro-logo.png
```

--------------------------------------------------------------------------------

## 2. Full LaTeX Preamble Template

Copy this preamble verbatim into every document. Replace placeholders marked
with `{{PLACEHOLDER}}`.

```latex
\documentclass[11pt,a4paper]{article}
\usepackage[UTF8]{ctex}
\usepackage{geometry}
\usepackage{booktabs}
\usepackage{tabularx}
\usepackage{hyperref}
\usepackage{longtable}
\usepackage{setspace}
\usepackage{amsmath}
\usepackage{graphicx}
\usepackage{float}
\usepackage{enumitem}
\usepackage{xcolor}
\usepackage{fancyhdr}
\usepackage{lastpage}
\usepackage{tikz}
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}

% ---------- Page layout ----------
\geometry{
  a4paper,
  top=3cm,
  bottom=2.5cm,
  left=2.5cm,
  right=2.5cm,
  headheight=1.5cm
}

% ---------- Fonts ----------
% Times New Roman for English text
\setmainfont{Times New Roman}
% Source Han Serif for CJK (Chinese/Japanese/Korean)
\setCJKmainfont[
  % NOTE: Set font path to your local font directory, e.g. /usr/share/fonts/ or ~/Library/Fonts/
  Path=<YOUR_FONT_DIR>/,
  Extension=.ttf.ttc,
  UprightFont=*
]{SourceHanSerif-VF}

% ---------- Hyperlinks ----------
\hypersetup{
  colorlinks=true,
  linkcolor=black,
  urlcolor=accent,
  citecolor=black,
  pdfauthor={Maestro AI Pte. Ltd.},
  pdftitle={{{{DOC_TITLE}}}},
  pdfsubject={{{{DOC_TYPE}}}},
  pdfcreator={Maestro AI Pte. Ltd. -- XeLaTeX}
}

% ---------- Color palette ----------
\definecolor{primary}{HTML}{2C3E50}
\definecolor{accent}{HTML}{3498DB}
\definecolor{success}{HTML}{27AE60}
\definecolor{warning}{HTML}{E67E22}
\definecolor{danger}{HTML}{E74C3C}
\definecolor{headergray}{HTML}{6B7280}
\definecolor{lightgray}{HTML}{F5F5F5}

% ---------- Line spacing ----------
\setstretch{1.45}

% ---------- English captions (override ctex auto-translation) ----------
\renewcommand{\tablename}{Table}
\renewcommand{\figurename}{Figure}
\renewcommand{\contentsname}{Contents}
\renewcommand{\abstractname}{Abstract}
\renewcommand{\appendixname}{Appendix}

% ---------- List spacing ----------
\setlist{nosep, leftmargin=1.5em}

% ---------- Header and footer ----------
\pagestyle{fancy}
\fancyhf{}
\fancyhead[L]{\includegraphics[height=1cm]{assets/maestro-logo.png}}
\fancyhead[R]{%
  \small\color{headergray}%
  {{DOC_REF}} \\
  {{DOC_TITLE_SHORT}}%
}
\fancyfoot[L]{%
  \small\color{headergray}%
  Confidential --- Maestro AI Pte. Ltd.%
}
\fancyfoot[R]{%
  \small\color{headergray}%
  Page \thepage\ of \pageref{LastPage}%
}
\renewcommand{\headrulewidth}{0.4pt}
\renewcommand{\footrulewidth}{0.4pt}

% ---------- Cover page style (no header/footer) ----------
\fancypagestyle{coverpage}{
  \fancyhf{}
  \renewcommand{\headrulewidth}{0pt}
  \renewcommand{\footrulewidth}{0pt}
}

% ---------- Section title colors ----------
\usepackage{titlesec}
\titleformat{\section}
  {\Large\bfseries\color{primary}}{\thesection}{1em}{}
\titleformat{\subsection}
  {\large\bfseries\color{primary}}{\thesubsection}{1em}{}
\titleformat{\subsubsection}
  {\normalsize\bfseries\color{primary}}{\thesubsubsection}{1em}{}

% ---------- Custom commands ----------
% Highlight box (info)
\newcommand{\infobox}[1]{%
  \begin{center}
  \colorbox{lightgray}{%
    \parbox{0.92\textwidth}{\small #1}%
  }
  \end{center}
}

% Accent horizontal rule
\newcommand{\accentrule}{%
  {\color{primary}\noindent\rule{\textwidth}{1.5pt}}%
}
```

--------------------------------------------------------------------------------

## 3. Cover Page Template

Insert this immediately after `\begin{document}`. Replace `{{PLACEHOLDER}}`
values.

```latex
\begin{document}

% ===== COVER PAGE =====
\thispagestyle{coverpage}

\vspace*{2cm}

\begin{center}
  \includegraphics[width=5cm]{assets/maestro-logo.png}
\end{center}

\vspace{1.5cm}

\accentrule

\vspace{0.8cm}

\begin{center}
  {\Huge\bfseries\color{primary} {{DOC_TITLE}} \par}
  \vspace{0.4cm}
  {\Large\color{headergray} {{DOC_SUBTITLE}} \par}
\end{center}

\vspace{0.8cm}

\accentrule

\vspace{1.5cm}

\begin{center}
\begin{tabular}{ll}
  \toprule
  \textbf{Document Reference} & {{DOC_REF}} \\
  \textbf{Version}            & {{VERSION}} \\
  \textbf{Date}               & {{DATE}} \\
  \textbf{Classification}     & {{CLASSIFICATION}} \\
  \textbf{Prepared By}        & Maestro AI Pte. Ltd. \\
  \textbf{Prepared For}       & {{PREPARED_FOR}} \\
  \bottomrule
\end{tabular}
\end{center}

\vfill

\begin{center}
  \small\color{headergray}
  \textcopyright\ {{YEAR}} Maestro AI Pte. Ltd. All rights reserved.\\
  This document contains confidential and proprietary information.
\end{center}

\newpage
\setcounter{page}{1}

% ===== TABLE OF CONTENTS =====
\tableofcontents
\newpage
```

### Cover Page Field Reference

| Placeholder          | Description                                      | Example                        |
|----------------------|--------------------------------------------------|--------------------------------|
| `{{DOC_TITLE}}`      | Full document title                              | Due Diligence Response         |
| `{{DOC_SUBTITLE}}`   | Subtitle or project name                         | UOB Technology Assessment 2026 |
| `{{DOC_REF}}`        | Document reference (see Section 2)               | MAE-2026-UOB-DD001            |
| `{{VERSION}}`        | Document version                                 | 1.0                            |
| `{{DATE}}`           | Document date                                    | 16 February 2026              |
| `{{CLASSIFICATION}}` | Confidential / Internal / Public                 | Confidential                   |
| `{{PREPARED_FOR}}`   | Recipient organization (or omit row if internal) | United Overseas Bank Limited   |
| `{{YEAR}}`           | Copyright year                                   | 2026                           |
| `{{DOC_TITLE_SHORT}}`| Short title for header (max ~40 chars)           | DD Response -- UOB             |
| `{{DOC_TYPE}}`       | Document type for PDF metadata                   | Due Diligence                  |

--------------------------------------------------------------------------------

## 4. Document Type Templates

### 4.1 Due Diligence Response

Structure: cover -> TOC -> executive summary -> section per questionnaire area ->
appendices.

```latex
\section*{Executive Summary}
\addcontentsline{toc}{section}{Executive Summary}

[1-2 paragraph overview of the company, its services, and this response.]

\section{Company Overview}
\subsection{Corporate Information}
\subsection{Organizational Structure}
\subsection{Key Personnel}

\section{Technology Infrastructure}
\subsection{Architecture Overview}
\subsection{Cloud Infrastructure}
\subsection{Security Controls}

\section{Data Governance}
\subsection{Data Classification}
\subsection{Data Processing}
\subsection{Data Retention and Disposal}

\section{Information Security}
\subsection{Access Control}
\subsection{Encryption}
\subsection{Incident Response}
\subsection{Business Continuity}

\section{Compliance and Certifications}
\subsection{Regulatory Compliance}
\subsection{Certifications}
\subsection{Audit History}

\appendix
\section{Supporting Documents}
\section{Glossary}
```

### 4.2 Client Proposal / Quotation

Structure: cover -> TOC -> executive summary -> understanding of needs ->
proposed solution -> deliverables -> timeline -> pricing -> terms.

```latex
\section*{Executive Summary}
\addcontentsline{toc}{section}{Executive Summary}

\section{Understanding of Requirements}

\section{Proposed Solution}
\subsection{Solution Overview}
\subsection{Technical Approach}
\subsection{Data Sources and Methodology}

\section{Deliverables}
\begin{table}[H]
\centering
\begin{tabularx}{\textwidth}{lXl}
  \toprule
  \textbf{No.} & \textbf{Deliverable} & \textbf{Timeline} \\
  \midrule
  1 & ... & ... \\
  \bottomrule
\end{tabularx}
\end{table}

\section{Project Timeline}

\section{Investment}
% Use "Investment" not "Pricing" for professional tone

\section{Terms and Conditions}
\subsection{Payment Terms}
\subsection{Intellectual Property}
\subsection{Confidentiality}
\subsection{Limitation of Liability}
```

### 4.3 Compliance Document

Structure: cover -> TOC -> scope -> policy statements -> controls -> evidence.

```latex
\section{Scope and Applicability}

\section{Policy Framework}

\section{Controls}
% Use a consistent table per control area:
\begin{table}[H]
\centering\small
\begin{tabularx}{\textwidth}{lXll}
  \toprule
  \textbf{ID} & \textbf{Control} & \textbf{Status} & \textbf{Evidence} \\
  \midrule
  C-01 & ... & Implemented & Appendix A \\
  \bottomrule
\end{tabularx}
\end{table}

\section{Risk Assessment}

\section{Remediation Plan}

\appendix
\section{Evidence Index}
```

### 4.4 Business Report

Structure: cover -> TOC -> executive summary -> analysis sections -> conclusions
-> recommendations.

```latex
\section*{Executive Summary}
\addcontentsline{toc}{section}{Executive Summary}

\section{Background and Objectives}

\section{Analysis}
% Include tables and charts as needed

\section{Findings}

\section{Conclusions}

\section{Recommendations}

\appendix
\section{Data Sources}
\section{Methodology Notes}
```

### 4.5 Delivery Report

Structure: cover -> TOC -> executive summary -> dataset description ->
methodology -> quality audit -> usage notes.

See the maestro-data-analyst skill for data-specific delivery reports. This
template is for general project deliveries:

```latex
\section*{Executive Summary}
\addcontentsline{toc}{section}{Executive Summary}

\begin{table}[H]
\centering
\begin{tabular}{ll}
  \toprule
  \textbf{Item}        & \textbf{Description} \\
  \midrule
  Deliverable          & ... \\
  Delivery Date        & ... \\
  Format               & ... \\
  Volume               & ... \\
  Quality Status       & ... \\
  \bottomrule
\end{tabular}
\end{table}

\section{Scope of Delivery}

\section{Methodology}

\section{Quality Assurance}

\section{Known Limitations}

\section{Usage Recommendations}

\appendix
\section{File Manifest}
```

--------------------------------------------------------------------------------

## 5. Formatting Standards

### 5.1 Tables

Three-line tables only (booktabs). No vertical lines. No horizontal lines
between data rows.

```latex
% Standard table
\begin{table}[H]
\centering
\begin{tabularx}{\textwidth}{lXl}
  \toprule
  \textbf{Column A} & \textbf{Column B} & \textbf{Column C} \\
  \midrule
  Data 1 & Longer text content & Value \\
  Data 2 & More text content   & Value \\
  \bottomrule
\end{tabularx}
\caption{Description of the table.}
\end{table}
```

Rules:
- Always use `tabularx` with `\textwidth` for tables containing text columns
- Use `X` column type for the widest text column
- Use `\small` before `\begin{tabularx}` when tables have many columns
- Never use `l` for columns that may contain long text
- After compiling, check: `grep "Overfull" report.log` -- fix any > 5pt

### 5.2 Figures

```latex
\begin{figure}[H]
\centering
\includegraphics[width=0.8\textwidth]{assets/figure-name.png}
\caption{Description of the figure.}
\label{fig:figure-name}
\end{figure}
```

### 5.3 Bullet Lists

```latex
\begin{itemize}
  \item First point
  \item Second point
  \item Third point with sub-items:
    \begin{itemize}
      \item Sub-point A
      \item Sub-point B
    \end{itemize}
\end{itemize}
```

### 5.4 Numbered Lists

```latex
\begin{enumerate}
  \item Step one
  \item Step two
  \item Step three
\end{enumerate}
```

### 5.5 Info / Warning Boxes

```latex
% Information box
\infobox{%
  \textbf{Note:} Important information that the reader should be aware of.
}

% For warning style, define in preamble:
% \newcommand{\warningbox}[1]{%
%   \begin{center}
%   \fcolorbox{warning}{white}{%
%     \parbox{0.90\textwidth}{\small #1}%
%   }
%   \end{center}
% }
```

### 5.6 Cross-references

```latex
As shown in Table~\ref{tab:overview} and Figure~\ref{fig:architecture}, ...
```

### 5.7 Disclaimer Page (Final Page)

Every official document ends with a disclaimer:

```latex
\newpage
\thispagestyle{fancy}

\vspace*{3cm}

\begin{center}
  {\large\bfseries\color{primary} Disclaimer}
\end{center}

\vspace{1cm}

\noindent
This document has been prepared by Maestro AI Pte. Ltd. for the exclusive use
of the intended recipient(s). The information contained herein is confidential
and proprietary. Unauthorized reproduction, distribution, or disclosure of this
document or any part thereof is strictly prohibited.

\vspace{0.5cm}

\noindent
The information in this document is provided ``as is'' without warranty of any
kind, express or implied. Maestro AI Pte. Ltd. shall not be liable for any
errors, omissions, or damages arising from the use of this information.

\vspace{2cm}

\begin{center}
  \small\color{headergray}
  {{DOC_REF}} | Version {{VERSION}} | {{DATE}}\\
  \textcopyright\ {{YEAR}} Maestro AI Pte. Ltd.
\end{center}

\end{document}
```

--------------------------------------------------------------------------------

## 6. Language Rules (Non-Negotiable)

- ALL structural labels in English: "Table 1", "Figure 2", "Contents",
  "Appendix A" -- never Chinese equivalents
- Section headings: English
- Axis labels and legend text in charts: English
- Body text: English by default; bilingual (English + Chinese) when the
  audience requires it
- The `ctex` package auto-translates labels to Chinese; the preamble
  `\renewcommand` overrides prevent this

--------------------------------------------------------------------------------

## 7. Content Style

- No code details, variable names, or implementation specifics in prose
- No condescending explanations ("As you know..." / "Simply put...")
- Do explain: what was done, what is missing, what to watch out for
- Do provide: clear recommendations, quality caveats, actionable next steps
- Professional tone throughout; no marketing language in technical sections
- Use precise quantities and dates; avoid vague qualifiers

--------------------------------------------------------------------------------

## 8. Pre-Generation Checklist

- [ ] Document type identified and reference number assigned
- [ ] All `{{PLACEHOLDER}}` values replaced in preamble and cover page
- [ ] Logo file copied to `assets/maestro-logo.png`
- [ ] Section structure matches document type template
- [ ] All tables use `tabularx` with `\textwidth`
- [ ] No hardcoded content from other projects (every document is unique)
- [ ] Classification level set (Confidential / Internal / Public)
- [ ] Disclaimer page included
- [ ] Body text is in English (bilingual only when explicitly requested)

## 9. Post-Generation Checklist

- [ ] PDF compiles without errors (warnings acceptable if minor)
- [ ] No overfull boxes > 5pt in log
- [ ] Logo renders correctly on cover page and header
- [ ] Page numbers are sequential and "Page X of Y" is accurate
- [ ] Table of contents entries match actual sections
- [ ] All cross-references resolve (no "??")
- [ ] File size is reasonable (< 5MB for text-only documents)
- [ ] Document reference on cover matches header
- [ ] Opened and visually inspected the PDF

--------------------------------------------------------------------------------

## 10. What This Skill Does NOT Do

- Does not use @react-pdf/renderer (retired)
- Does not use browser-based PDF generation (wkhtmltopdf, puppeteer, etc.)
- Does not hardcode content from any specific project
- Does not generate HTML reports (use a separate workflow for that)
- Does not handle presentation slides (use Beamer or a dedicated tool)
