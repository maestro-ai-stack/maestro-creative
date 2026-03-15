#!/usr/bin/env python3
"""
merge_pdfs.py -- Merge multiple PDF files into a single PDF.

Uses pypdf (formerly PyPDF2). Install with: pip install pypdf

Usage:
    python merge_pdfs.py file1.pdf file2.pdf ... --output merged.pdf
    python merge_pdfs.py --input-dir DIR/ --output merged.pdf [--pattern "*.pdf"]

Importable as module:
    from merge_pdfs import merge_pdfs
    merge_pdfs(["a.pdf", "b.pdf"], "merged.pdf")
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

try:
    from pypdf import PdfWriter, PdfReader
    _PYPDF_AVAILABLE = True
    _PYPDF_NAME = "pypdf"
except ImportError:
    _PYPDF_AVAILABLE = False
    _PYPDF_NAME = None

if not _PYPDF_AVAILABLE:
    # Fallback: PyPDF2 (older name, same API for basic usage)
    try:
        from PyPDF2 import PdfWriter, PdfReader  # type: ignore[no-redef]
        _PYPDF_AVAILABLE = True
        _PYPDF_NAME = "PyPDF2"
    except ImportError:
        pass


def _require_pypdf() -> None:
    if not _PYPDF_AVAILABLE:
        print(
            "ERROR: pypdf is not installed. Run: pip install pypdf",
            file=sys.stderr,
        )
        sys.exit(1)


def merge_pdfs(
    input_files: list[str | Path],
    output_path: str | Path,
) -> Path:
    """
    Merge a list of PDF files into a single output PDF.

    Parameters
    ----------
    input_files : ordered list of PDF paths to merge
    output_path : destination path for the merged PDF

    Returns
    -------
    Path to the merged PDF.

    Raises
    ------
    FileNotFoundError : any input file does not exist
    ValueError        : input_files is empty
    RuntimeError      : pypdf is not available
    """
    _require_pypdf()

    input_paths = [Path(p).resolve() for p in input_files]
    output_path = Path(output_path).resolve()

    if not input_paths:
        raise ValueError("input_files must not be empty")

    for p in input_paths:
        if not p.exists():
            raise FileNotFoundError(f"Input PDF not found: {p}")

    writer = PdfWriter()
    total_pages = 0

    for i, pdf_path in enumerate(input_paths, start=1):
        print(f"[merge_pdfs] ({i}/{len(input_paths)}) Reading: {pdf_path.name}", file=sys.stderr)
        reader = PdfReader(str(pdf_path))
        page_count = len(reader.pages)
        for page in reader.pages:
            writer.add_page(page)
        total_pages += page_count

    output_path.parent.mkdir(parents=True, exist_ok=True)
    with open(output_path, "wb") as fout:
        writer.write(fout)

    print(
        f"[merge_pdfs] Merged {total_pages} pages from {len(input_paths)} files -> {output_path}",
        file=sys.stderr,
    )
    return output_path


def _collect_inputs_from_dir(input_dir: Path, pattern: str) -> list[Path]:
    """Return sorted PDF files matching pattern within input_dir."""
    files = sorted(input_dir.glob(pattern))
    if not files:
        print(
            f"ERROR: No files matching '{pattern}' found in: {input_dir}",
            file=sys.stderr,
        )
        sys.exit(1)
    return files


def _parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Merge multiple PDF files into a single PDF.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  # Merge specific files (order matters):
  python merge_pdfs.py cover.pdf body.pdf appendix.pdf --output full_report.pdf

  # Merge all PDFs in a directory (alphabetical order):
  python merge_pdfs.py --input-dir chapters/ --output book.pdf

  # Merge matching a glob pattern:
  python merge_pdfs.py --input-dir output/ --pattern "section_*.pdf" --output compiled.pdf
        """,
    )
    # Two mutually exclusive input modes
    input_group = parser.add_mutually_exclusive_group(required=True)
    input_group.add_argument(
        "files",
        nargs="*",
        default=[],
        metavar="FILE",
        help="PDF files to merge (in order)",
    )
    input_group.add_argument(
        "--input-dir",
        metavar="DIR",
        help="Directory containing PDF files to merge",
    )
    parser.add_argument(
        "--pattern",
        default="*.pdf",
        help="Glob pattern when using --input-dir (default: '*.pdf')",
    )
    parser.add_argument(
        "--output",
        required=True,
        metavar="PATH",
        help="Output PDF path",
    )
    return parser.parse_args()


def main() -> None:
    args = _parse_args()

    if args.input_dir:
        input_dir = Path(args.input_dir).resolve()
        if not input_dir.is_dir():
            print(f"ERROR: --input-dir is not a directory: {input_dir}", file=sys.stderr)
            sys.exit(1)
        input_files = _collect_inputs_from_dir(input_dir, args.pattern)
    else:
        if not args.files:
            print("ERROR: Provide at least one PDF file or use --input-dir.", file=sys.stderr)
            sys.exit(1)
        input_files = args.files

    try:
        out = merge_pdfs(input_files, args.output)
        print(str(out))
    except FileNotFoundError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
    except ValueError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
