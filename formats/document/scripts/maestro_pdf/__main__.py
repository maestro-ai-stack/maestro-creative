"""maestro-pdf CLI — unified entry point for PDF skill scripts.

Usage:
    python -m maestro_pdf report <diagnostics_dir> [options]
    python -m maestro_pdf merge <input_files...> [options]
"""

import argparse
import subprocess
import sys
from pathlib import Path

SCRIPTS_DIR = Path(__file__).resolve().parent.parent  # data-pdf/scripts/


def cmd_report(args: argparse.Namespace) -> int:
    cmd = [sys.executable, str(SCRIPTS_DIR / "generate_report.py"), args.diagnostics_dir]
    if args.output:
        cmd.extend(["--output", args.output])
    if args.title:
        cmd.extend(["--title", args.title])
    if args.dataset_slug:
        cmd.extend(["--dataset-slug", args.dataset_slug])
    if args.rows is not None:
        cmd.extend(["--rows", str(args.rows)])
    if args.cols is not None:
        cmd.extend(["--cols", str(args.cols)])
    if args.period:
        cmd.extend(["--period", args.period])
    return subprocess.call(cmd)


def cmd_merge(args: argparse.Namespace) -> int:
    cmd = [sys.executable, str(SCRIPTS_DIR / "merge_pdfs.py")] + args.input_files
    if args.output:
        cmd.extend(["--output", args.output])
    return subprocess.call(cmd)


def main() -> int:
    parser = argparse.ArgumentParser(
        prog="maestro-pdf",
        description="Maestro PDF skill CLI",
    )
    sub = parser.add_subparsers(dest="command", required=True)

    # report
    p_report = sub.add_parser("report", help="Generate PDF report from diagnostics")
    p_report.add_argument("diagnostics_dir", help="Directory of diagnostic outputs")
    p_report.add_argument("--output", default=None, help="Output PDF path (default: report.pdf)")
    p_report.add_argument("--title", default=None, help="Report title text")
    p_report.add_argument("--dataset-slug", default=None, help="Dataset slug identifier")
    p_report.add_argument("--rows", type=int, default=None, help="Number of rows")
    p_report.add_argument("--cols", type=int, default=None, help="Number of columns")
    p_report.add_argument("--period", default=None, help="Time period description")
    p_report.set_defaults(func=cmd_report)

    # merge
    p_merge = sub.add_parser("merge", help="Merge multiple PDFs into one")
    p_merge.add_argument("input_files", nargs="+", help="PDF files to merge")
    p_merge.add_argument("--output", default=None, help="Output merged PDF path (default: merged.pdf)")
    p_merge.set_defaults(func=cmd_merge)

    args = parser.parse_args()
    return args.func(args)


if __name__ == "__main__":
    sys.exit(main())
