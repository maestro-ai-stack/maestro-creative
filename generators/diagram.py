#!/usr/bin/env python3
"""
gen_diagram.py — Convert Mermaid markup to SVG diagrams for handbook pages.

Usage:
    python3 gen_diagram.py --input diagram.mmd --output src/assets/maps/process.svg
    python3 gen_diagram.py --code "graph LR; A-->B-->C" --output /tmp/test.svg
    echo "graph TD; A-->B" | python3 gen_diagram.py --output /tmp/test.svg

Requires: npx mmdc (mermaid-cli) — install via: npm i -g @mermaid-js/mermaid-cli
"""

import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

# Mermaid config for print-friendly SVG output
MERMAID_CONFIG = {
    "theme": "base",
    "themeVariables": {
        "primaryColor": "#EDE9E0",
        "primaryTextColor": "#1C1A18",
        "primaryBorderColor": "#C0B8AC",
        "lineColor": "#4A4540",
        "secondaryColor": "#F5F0E8",
        "tertiaryColor": "#D4EAE6",
        "fontFamily": "Noto Sans SC, IBM Plex Sans, sans-serif",
        "fontSize": "14px",
    },
}

# Theme-specific color overrides
THEME_COLORS = {
    "editorial": {
        "primaryColor": "#F8F4EE",
        "lineColor": "#C49A20",
        "primaryBorderColor": "#4A4540",
    },
    "science": {
        "primaryColor": "#F4F6F8",
        "lineColor": "#2563EB",
        "secondaryColor": "#ECFDF5",
        "tertiaryColor": "#FEF3C7",
    },
    "natural": {
        "primaryColor": "#FAF6F0",
        "lineColor": "#6B8E6B",
        "primaryBorderColor": "#8B7355",
    },
    "vivid": {
        "primaryColor": "#FFFFFF",
        "lineColor": "#4ECDC4",
        "secondaryColor": "#FFE66D",
    },
    "mono": {
        "primaryColor": "#F5F5F2",
        "lineColor": "#2D2D2D",
        "primaryBorderColor": "#2D2D2D",
    },
}


def generate_svg(
    mermaid_code: str,
    output_path: str,
    theme: str = "editorial",
    width: int = 800,
) -> str:
    """Render Mermaid code to SVG via mmdc CLI."""
    config = {**MERMAID_CONFIG}
    if theme in THEME_COLORS:
        config["themeVariables"] = {
            **config["themeVariables"],
            **THEME_COLORS[theme],
        }

    with tempfile.NamedTemporaryFile(
        mode="w", suffix=".mmd", delete=False
    ) as mmd_file:
        mmd_file.write(mermaid_code)
        mmd_path = mmd_file.name

    with tempfile.NamedTemporaryFile(
        mode="w", suffix=".json", delete=False
    ) as cfg_file:
        json.dump(config, cfg_file)
        cfg_path = cfg_file.name

    out = Path(output_path)
    out.parent.mkdir(parents=True, exist_ok=True)

    cmd = [
        "npx", "mmdc",
        "-i", mmd_path,
        "-o", str(out),
        "-c", cfg_path,
        "-w", str(width),
        "-b", "transparent",
    ]

    result = subprocess.run(cmd, capture_output=True, text=True, timeout=30)
    Path(mmd_path).unlink(missing_ok=True)
    Path(cfg_path).unlink(missing_ok=True)

    if result.returncode != 0:
        print(f"mmdc error: {result.stderr}", file=sys.stderr)
        sys.exit(1)

    print(f"Diagram: {out} ({out.stat().st_size:,} bytes)", file=sys.stderr)
    return str(out)


def main():
    parser = argparse.ArgumentParser(description="Mermaid → SVG for handbook diagrams")
    parser.add_argument("--input", help="Path to .mmd file")
    parser.add_argument("--code", help="Inline Mermaid code")
    parser.add_argument("--output", required=True, help="Output SVG path")
    parser.add_argument(
        "--theme",
        choices=list(THEME_COLORS.keys()),
        default="editorial",
        help="Color theme (default: editorial)",
    )
    parser.add_argument("--width", type=int, default=800, help="SVG width in px")
    args = parser.parse_args()

    if args.input:
        mermaid_code = Path(args.input).read_text(encoding="utf-8")
    elif args.code:
        mermaid_code = args.code
    elif not sys.stdin.isatty():
        mermaid_code = sys.stdin.read()
    else:
        print("ERROR: Provide --input, --code, or pipe stdin", file=sys.stderr)
        sys.exit(1)

    generate_svg(mermaid_code, args.output, args.theme, args.width)


if __name__ == "__main__":
    main()
