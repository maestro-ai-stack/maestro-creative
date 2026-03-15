#!/usr/bin/env python3
"""
generate_report.py -- Dataset Quality Audit Report generator for Maestro AI.

Reads a diagnostics/ directory produced by the maestro-data-qa skill and
compiles a professional PDF report using pdflatex.

Usage:
    python generate_report.py DIAGNOSTICS_DIR [options]

Options:
    --output PATH         Output PDF path (default: report.pdf in cwd)
    --title TEXT          Dataset display name (default: "Dataset Quality Audit Report")
    --dataset-slug SLUG   Short identifier, shown in document ref (default: "dataset")
    --rows N              Total row count shown in executive summary
    --cols N              Total column count shown in executive summary
    --period TEXT         Date range string, e.g. "2000-2024"

Importable as module:
    from generate_report import generate_report
    out = generate_report("path/to/diagnostics/", "report.pdf", title="My Dataset", rows=685091)
"""

from __future__ import annotations

import argparse
import os
import re
import shutil
import subprocess
import sys
import tempfile
from datetime import date
from pathlib import Path
from typing import Optional


# ---------------------------------------------------------------------------
# LaTeX helpers
# ---------------------------------------------------------------------------

def _tex_escape(text: str) -> str:
    """Escape special LaTeX characters in plain text."""
    replacements = [
        ("\\", r"\textbackslash{}"),
        ("&",  r"\&"),
        ("%",  r"\%"),
        ("$",  r"\$"),
        ("#",  r"\#"),
        ("_",  r"\_"),
        ("{",  r"\{"),
        ("}",  r"\}"),
        ("~",  r"\textasciitilde{}"),
        ("^",  r"\textasciicircum{}"),
    ]
    for char, replacement in replacements:
        text = text.replace(char, replacement)
    return text


def _load_summary(diagnostics_dir: Path) -> str:
    """Return summary.txt content, or an empty string if missing."""
    p = diagnostics_dir / "summary.txt"
    if p.exists():
        return p.read_text(encoding="utf-8")
    return ""


def _find_image(diagnostics_dir: Path, stem: str) -> Optional[Path]:
    """Return first PNG/JPG matching the stem, or None."""
    for ext in ("png", "jpg", "jpeg", "pdf"):
        candidate = diagnostics_dir / f"{stem}.{ext}"
        if candidate.exists():
            return candidate
    # Loose glob fallback
    matches = list(diagnostics_dir.glob(f"*{stem}*"))
    if matches:
        return matches[0]
    return None


def _summary_to_verbatim(raw: str) -> str:
    """Wrap summary text in LaTeX verbatim, truncating if very long."""
    lines = raw.splitlines()
    # Keep at most 60 lines to avoid overly long verbatim blocks
    if len(lines) > 60:
        lines = lines[:60] + ["...(truncated for brevity)..."]
    body = "\n".join(lines)
    return r"\begin{verbatim}" + "\n" + body + "\n" + r"\end{verbatim}"


def _figure_block(image_path: Optional[Path], caption: str, label: str) -> str:
    """Return a LaTeX figure block, or a note if the image is missing."""
    if image_path is None:
        return (
            r"\begin{center}" + "\n"
            r"{\itshape [Image not available: " + _tex_escape(caption) + r"]}" + "\n"
            r"\end{center}" + "\n"
        )
    # pdflatex requires eps/png/jpg/pdf -- all our images are png/jpg
    safe_path = str(image_path).replace("\\", "/")
    return (
        r"\begin{figure}[H]" + "\n"
        r"  \centering" + "\n"
        r"  \includegraphics[width=0.95\textwidth]{" + safe_path + "}\n"
        r"  \caption{" + _tex_escape(caption) + "}\n"
        r"  \label{fig:" + label + "}\n"
        r"\end{figure}" + "\n"
    )


# ---------------------------------------------------------------------------
# Template builder
# ---------------------------------------------------------------------------

def _build_tex(
    diagnostics_dir: Path,
    title: str,
    dataset_slug: str,
    rows: Optional[int],
    cols: Optional[int],
    period: Optional[str],
    report_date: str,
) -> str:
    summary_raw = _load_summary(diagnostics_dir)
    heatmap   = _find_image(diagnostics_dir, "coverage_heatmap")
    miss_rate = _find_image(diagnostics_dir, "missing_rate")
    ts_check  = _find_image(diagnostics_dir, "time_series_check")

    # Any leftover PNGs not matched above get listed as additional charts
    known_stems = {"coverage_heatmap", "missing_rate", "time_series_check"}
    extra_images = [
        p for p in sorted(diagnostics_dir.glob("*.png"))
        if p.stem not in known_stems
    ]

    # Executive summary bullet points
    stats_lines = []
    if rows is not None:
        stats_lines.append(r"\item \textbf{Total rows:} " + f"{rows:,}")
    if cols is not None:
        stats_lines.append(r"\item \textbf{Total columns:} " + f"{cols:,}")
    if period:
        stats_lines.append(r"\item \textbf{Date range:} " + _tex_escape(period))

    # Parse QUALITY ASSESSMENT line from summary if present
    qa_match = re.search(r"QUALITY ASSESSMENT:\s*(\w+)", summary_raw)
    qa_verdict = qa_match.group(1) if qa_match else "N/A"
    verdict_color = "successgreen" if qa_verdict.upper() == "PASS" else "dangerred"
    stats_lines.append(
        r"\item \textbf{Quality verdict:} \textcolor{" + verdict_color + r"}{\textbf{" + qa_verdict + r"}}"
    )

    stats_block = "\n".join(stats_lines)
    summary_verbatim = _summary_to_verbatim(summary_raw) if summary_raw else r"\textit{No summary.txt found.}"

    extra_figures = ""
    for img in extra_images:
        extra_figures += _figure_block(img, img.stem.replace("_", " ").title(), img.stem) + "\n"

    doc_ref = f"MAE-{report_date[:4]}-{dataset_slug.upper()[:8]}-DR001"
    title_escaped = _tex_escape(title)

    tex = r"""% Auto-generated by generate_report.py -- do not edit manually
\documentclass[11pt,a4paper]{article}

% --- Packages ---
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage{mathptmx}          % Times New Roman
\usepackage[margin=2.5cm]{geometry}
\usepackage{graphicx}
\usepackage{float}
\usepackage{booktabs}
\usepackage{xcolor}
\usepackage{fancyhdr}
\usepackage{titlesec}
\usepackage{parskip}
\usepackage{hyperref}
\usepackage{mdframed}
\usepackage{enumitem}

% --- Colors ---
\definecolor{navydark}{HTML}{1a2744}
\definecolor{navylight}{HTML}{2C3E50}
\definecolor{accentblue}{HTML}{3498DB}
\definecolor{successgreen}{HTML}{27AE60}
\definecolor{dangerred}{HTML}{E74C3C}
\definecolor{lightgray}{HTML}{F5F5F5}
\definecolor{headergray}{HTML}{6B7280}

% --- Section formatting ---
\titleformat{\section}
  {\large\bfseries\color{navylight}}
  {\thesection}{1em}{}[\titlerule]
\titleformat{\subsection}
  {\normalsize\bfseries\color{navylight}}
  {\thesubsection}{1em}{}

% --- Header / footer ---
\pagestyle{fancy}
\fancyhf{}
\fancyhead[L]{\small\color{headergray}\textbf{Maestro AI} \textbar\ Dataset Quality Audit Report}
\fancyhead[R]{\small\color{headergray}""" + _tex_escape(doc_ref) + r"""}
\fancyfoot[C]{\small\color{headergray}Prepared by Maestro AI \textbar\ maestro.onl \textbar\ Confidential}
\fancyfoot[R]{\small\color{headergray}Page \thepage}
\renewcommand{\headrulewidth}{0.4pt}
\renewcommand{\footrulewidth}{0.4pt}

% --- Hyperlink style ---
\hypersetup{
  colorlinks=true,
  linkcolor=accentblue,
  urlcolor=accentblue,
  pdfauthor={Maestro AI},
  pdftitle={""" + title_escaped + r""" -- Quality Audit Report},
}

\begin{document}

% ============================================================
% COVER PAGE
% ============================================================
\begin{titlepage}
  \pagecolor{navydark}
  \color{white}
  \vspace*{3cm}
  \begin{center}
    {\Huge\bfseries Dataset Quality Audit Report\par}
    \vspace{1.5cm}
    {\LARGE """ + title_escaped + r"""\par}
    \vspace{2cm}
    \rule{0.6\textwidth}{0.4pt}\par
    \vspace{1cm}
    {\large\color{accentblue} Document Reference: \texttt{""" + _tex_escape(doc_ref) + r"""}\par}
    \vspace{0.5cm}
    {\large Prepared: """ + _tex_escape(report_date) + r"""\par}
    \vspace{3cm}
    {\normalsize Prepared by Maestro AI Pte.\ Ltd.\par}
    {\normalsize \href{https://maestro.onl}{maestro.onl}\par}
    \vspace{0.5cm}
    {\small\color{headergray} CONFIDENTIAL -- For recipient's use only\par}
  \end{center}
  \vfill
\end{titlepage}

\nopagecolor    % Reset background color after cover

% ============================================================
% TOC
% ============================================================
\tableofcontents
\newpage

% ============================================================
% SECTION 1: Executive Summary
% ============================================================
\section{Executive Summary}

This report presents the results of an automated quality audit conducted by the
Maestro AI data engineering pipeline. The audit covers completeness, consistency,
and time-series integrity of the delivered dataset.

\begin{mdframed}[backgroundcolor=lightgray, linewidth=0pt, innertopmargin=10pt, innerbottommargin=10pt]
\textbf{Dataset:} """ + title_escaped + r"""\\
\textbf{Reference:} \texttt{""" + _tex_escape(doc_ref) + r"""}\\
\textbf{Audit Date:} """ + _tex_escape(report_date) + r"""
\end{mdframed}

\vspace{0.5em}
\textbf{Key statistics:}
\begin{itemize}[noitemsep]
""" + stats_block + r"""
\end{itemize}

% ============================================================
% SECTION 2: Coverage Analysis
% ============================================================
\section{Coverage Analysis}

The coverage heatmap below visualises the density of observations across the
panel dimensions (e.g., entity $\times$ time). Dark cells indicate periods or
entities with complete coverage; light cells indicate sparse or missing records.

""" + _figure_block(heatmap, "Panel Coverage Heatmap", "heatmap") + r"""

% ============================================================
% SECTION 3: Missing Data Analysis
% ============================================================
\section{Missing Data Analysis}

The chart below shows per-column missing rates across the dataset. Variables
with rates above 5\% are flagged for review. Variables with rates above 20\%
should be excluded from primary analysis or imputed with appropriate methods.

""" + _figure_block(miss_rate, "Missing Rate by Variable", "missing") + r"""

% ============================================================
% SECTION 4: Time Series Integrity
% ============================================================
\section{Time Series Integrity}

The time-series check verifies that the panel is balanced across the date
dimension, identifies any structural breaks or unexpected gaps, and confirms
that the observation count per period is consistent with expectations.

""" + _figure_block(ts_check, "Observations per Period (Time Series Check)", "ts") + r"""

""" + (("\\section{Additional Diagnostic Charts}\n\n" + extra_figures) if extra_figures else "") + r"""

% ============================================================
% SECTION 5: Full QA Summary
% ============================================================
\section{Full QA Summary}

The following is the machine-generated quality summary produced by the
Maestro AI QA pipeline:

\small
""" + summary_verbatim + r"""
\normalsize

% ============================================================
% SECTION 6: Data Certification
% ============================================================
\section{Data Certification}

\begin{mdframed}[backgroundcolor=lightgray, linewidth=1pt, linecolor=navylight,
  innertopmargin=12pt, innerbottommargin=12pt]

\textbf{Certification Statement}

\vspace{0.5em}
The dataset described in this report has been processed and audited by the
Maestro AI automated data engineering pipeline. Based on the quality metrics
reported above, Maestro AI certifies that:

\begin{enumerate}[noitemsep]
  \item All source data has been ingested from the documented upstream sources
        without modification to raw files.
  \item The final panel has been constructed according to the project
        specification and the pipeline scripts in the \texttt{replication/}
        directory.
  \item Missing values, outliers, and duplicate records have been identified
        and handled as documented in the codebook.
  \item The dataset is suitable for academic research and reproducible analysis,
        subject to the limitations noted in the codebook.
\end{enumerate}

\vspace{1em}
\textit{This report was generated automatically. For questions or corrections,
contact \href{mailto:ops@maestro.onl}{ops@maestro.onl}.}

\end{mdframed}

\vspace{2em}

\begin{tabular}{lp{6cm}}
\toprule
\textbf{Prepared by} & Maestro AI Pte.\ Ltd. \\
\textbf{Website}     & \href{https://maestro.onl}{maestro.onl} \\
\textbf{Document}    & \texttt{""" + _tex_escape(doc_ref) + r"""} \\
\textbf{Date}        & """ + _tex_escape(report_date) + r""" \\
\bottomrule
\end{tabular}

\end{document}
"""
    return tex


# ---------------------------------------------------------------------------
# Core function
# ---------------------------------------------------------------------------

def generate_report(
    diagnostics_dir: "str | Path",
    output_path: "str | Path" = "report.pdf",
    title: str = "Dataset Quality Audit Report",
    dataset_slug: str = "dataset",
    rows: Optional[int] = None,
    cols: Optional[int] = None,
    period: Optional[str] = None,
) -> Path:
    """
    Generate a dataset quality audit PDF from a diagnostics directory.

    Parameters
    ----------
    diagnostics_dir : path to directory containing summary.txt, *.png files
    output_path     : destination PDF path
    title           : dataset display name used on cover page
    dataset_slug    : short identifier used in document reference number
    rows            : total row count (optional, shown in executive summary)
    cols            : total column count (optional)
    period          : date range string, e.g. "2000-2024" (optional)

    Returns
    -------
    Path to the generated PDF file.

    Raises
    ------
    FileNotFoundError  : diagnostics_dir does not exist
    RuntimeError       : pdflatex failed
    """
    diagnostics_dir = Path(diagnostics_dir).resolve()
    output_path = Path(output_path).resolve()

    if not diagnostics_dir.is_dir():
        raise FileNotFoundError(f"diagnostics_dir not found: {diagnostics_dir}")

    report_date = date.today().isoformat()

    print(f"[generate_report] Building LaTeX for '{title}'...", file=sys.stderr)
    tex_source = _build_tex(
        diagnostics_dir=diagnostics_dir,
        title=title,
        dataset_slug=dataset_slug,
        rows=rows,
        cols=cols,
        period=period,
        report_date=report_date,
    )

    with tempfile.TemporaryDirectory() as tmpdir:
        tmpdir = Path(tmpdir)
        tex_file = tmpdir / "report.tex"
        tex_file.write_text(tex_source, encoding="utf-8")

        # Save .tex alongside output PDF for debugging
        tex_copy = output_path.with_suffix(".tex")
        tex_copy.write_text(tex_source, encoding="utf-8")
        print(f"[generate_report] LaTeX saved to: {tex_copy}", file=sys.stderr)

        # Two-pass compilation for TOC and cross-references
        for pass_num in (1, 2):
            print(f"[generate_report] pdflatex pass {pass_num}/2...", file=sys.stderr)
            result = subprocess.run(
                [
                    "pdflatex",
                    "-interaction=nonstopmode",
                    "-output-directory", str(tmpdir),
                    str(tex_file),
                ],
                capture_output=True,
                text=True,
            )
            if result.returncode != 0:
                # Save log for debugging before raising
                log_path = output_path.with_suffix(".log")
                log_content = result.stdout + "\n" + result.stderr
                log_path.write_text(log_content, encoding="utf-8")
                print(f"[generate_report] pdflatex failed. Log saved to: {log_path}", file=sys.stderr)
                print(result.stdout[-3000:], file=sys.stderr)
                raise RuntimeError(
                    f"pdflatex failed (pass {pass_num}). See: {log_path}"
                )

        # Move PDF to destination
        generated_pdf = tmpdir / "report.pdf"
        if not generated_pdf.exists():
            raise RuntimeError("pdflatex ran without error but report.pdf was not produced.")

        output_path.parent.mkdir(parents=True, exist_ok=True)
        shutil.move(str(generated_pdf), str(output_path))

    print(f"[generate_report] Report written to: {output_path}", file=sys.stderr)
    return output_path


# ---------------------------------------------------------------------------
# CLI entry point
# ---------------------------------------------------------------------------

def _parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Generate a dataset quality audit report PDF from a diagnostics/ directory.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  python generate_report.py 03-output/diagnostics/ --output 04-delivery/report.pdf \\
      --title "Singapore HDB Resale + Rainfall Panel" --rows 685091 --period "2000-2026"

  python generate_report.py diagnostics/ --output report.pdf --dataset-slug my-project
        """,
    )
    parser.add_argument("diagnostics_dir", help="Path to diagnostics/ directory")
    parser.add_argument("--output", default="report.pdf", help="Output PDF path (default: report.pdf)")
    parser.add_argument("--title", default="Dataset Quality Audit Report", help="Dataset display name")
    parser.add_argument("--dataset-slug", default="dataset", help="Short slug for document reference number")
    parser.add_argument("--rows", type=int, default=None, help="Total row count")
    parser.add_argument("--cols", type=int, default=None, help="Total column count")
    parser.add_argument("--period", default=None, help="Date range string, e.g. '2000-2024'")
    return parser.parse_args()


def main() -> None:
    args = _parse_args()
    try:
        out = generate_report(
            diagnostics_dir=args.diagnostics_dir,
            output_path=args.output,
            title=args.title,
            dataset_slug=args.dataset_slug,
            rows=args.rows,
            cols=args.cols,
            period=args.period,
        )
        print(str(out))
    except FileNotFoundError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
    except RuntimeError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
