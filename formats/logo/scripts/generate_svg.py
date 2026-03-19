#!/usr/bin/env python3
"""SVG logo generation inference wrapper.

Supported models: chat2svg, omnisvg, starvector, vtracer
  - chat2svg:   Dual-stage diffusion + font integration (GPU, 12GB+ VRAM)
  - omnisvg:    Unified SVG generation/editing model (GPU, 12GB+ VRAM)
  - starvector: Code-generation approach to SVG (GPU, 12GB+ VRAM)
  - vtracer:    Bitmap-to-SVG raster tracing (CPU, handled by Node caller)

Usage:
  python generate_svg.py gen --prompt "forest path" --model chat2svg --output logo.svg
  python generate_svg.py gen --prompt "tech startup" --model chat2svg --colors "#7B8C5D,#8E6BAA" --output logo.svg --variants 3
  python generate_svg.py from-image --input photo.png --model omnisvg --output logo.svg
  python generate_svg.py refine --input draft.svg --prompt "more minimal" --output refined.svg
"""
import argparse
import sys
import os
from pathlib import Path


# ---------------------------------------------------------------------------
# Model dispatch
# ---------------------------------------------------------------------------

INSTALL_INSTRUCTIONS = {
    "chat2svg": (
        "pip install chat2svg\n"
        "  or: git clone https://github.com/kingnobro/Chat2SVG && cd Chat2SVG && pip install -e ."
    ),
    "omnisvg": (
        "pip install omnisvg\n"
        "  or: git clone https://github.com/OmniSVG/OmniSVG && cd OmniSVG && pip install -e ."
    ),
    "starvector": (
        "pip install star-vector\n"
        "  or: git clone https://github.com/joanrod/star-vector && cd star-vector && pip install -e ."
    ),
}


def _try_import(model_name: str):
    """Attempt to import a model package. Print install instructions on failure."""
    pkg_map = {
        "chat2svg": "chat2svg",
        "omnisvg": "omnisvg",
        "starvector": "star_vector",
    }
    pkg = pkg_map.get(model_name)
    if not pkg:
        print(f"Error: unknown model '{model_name}'", file=sys.stderr)
        sys.exit(1)
    try:
        return __import__(pkg)
    except ImportError:
        print(
            f"Error: {model_name} is not installed.\n"
            f"Install with:\n  {INSTALL_INSTRUCTIONS[model_name]}",
            file=sys.stderr,
        )
        sys.exit(1)


def _parse_colors(colors_str: str) -> list[str]:
    """Parse comma-separated hex color string into list."""
    if not colors_str:
        return []
    return [c.strip() for c in colors_str.split(",") if c.strip()]


def _variant_path(base_output: str, idx: int, total: int) -> str:
    """Generate variant output path: logo.svg -> logo_01.svg, logo_02.svg, ..."""
    if total <= 1:
        return base_output
    stem = Path(base_output).stem
    suffix = Path(base_output).suffix or ".svg"
    parent = Path(base_output).parent
    return str(parent / f"{stem}_{idx:02d}{suffix}")


# ---------------------------------------------------------------------------
# Command: gen
# ---------------------------------------------------------------------------

def cmd_gen(args):
    """Text-to-SVG logo generation."""
    colors = _parse_colors(args.colors)
    model = _try_import(args.model)

    print(f"[logo] model={args.model}  prompt={args.prompt!r}")
    if colors:
        print(f"[logo] color palette: {colors}")
    print(f"[logo] generating {args.variants} variant(s)...")

    # --- STUB: replace with actual model inference ---
    # Each model has its own API. Below is the integration pattern:
    #
    # chat2svg:
    #   from chat2svg import Chat2SVG
    #   pipe = Chat2SVG.from_pretrained("kingnobro/chat2svg-v1")
    #   svg_str = pipe.generate(prompt=args.prompt, colors=colors)
    #
    # omnisvg:
    #   from omnisvg import OmniSVGPipeline
    #   pipe = OmniSVGPipeline.from_pretrained("OmniSVG/omnisvg-v1")
    #   svg_str = pipe.text_to_svg(args.prompt)
    #
    # starvector:
    #   from star_vector import StarVector
    #   model = StarVector.from_pretrained("joanrod/starvector-1b")
    #   svg_str = model.generate(args.prompt)
    #
    for i in range(1, args.variants + 1):
        out_path = _variant_path(args.output, i, args.variants)
        placeholder = _placeholder_svg(args.prompt, colors, variant=i)
        Path(out_path).parent.mkdir(parents=True, exist_ok=True)
        Path(out_path).write_text(placeholder)
        print(f"[logo] wrote: {out_path}")

    print("[logo] NOTE: This is a stub. Install model weights for real inference.")


# ---------------------------------------------------------------------------
# Command: from-image
# ---------------------------------------------------------------------------

def cmd_from_image(args):
    """Raster image to SVG vectorization."""
    if not os.path.isfile(args.input):
        print(f"Error: input file not found: {args.input}", file=sys.stderr)
        sys.exit(1)

    model = _try_import(args.model)

    print(f"[logo] vectorize {args.input} with {args.model}")

    # --- STUB: replace with actual model inference ---
    #
    # omnisvg:
    #   from omnisvg import OmniSVGPipeline
    #   pipe = OmniSVGPipeline.from_pretrained("OmniSVG/omnisvg-v1")
    #   svg_str = pipe.image_to_svg(args.input)
    #
    # starvector:
    #   from star_vector import StarVector
    #   model = StarVector.from_pretrained("joanrod/starvector-1b")
    #   svg_str = model.image_to_svg(args.input)
    #
    placeholder = _placeholder_svg(f"vectorized from {os.path.basename(args.input)}", [])
    Path(args.output).parent.mkdir(parents=True, exist_ok=True)
    Path(args.output).write_text(placeholder)
    print(f"[logo] wrote: {args.output}")
    print("[logo] NOTE: This is a stub. Install model weights for real inference.")


# ---------------------------------------------------------------------------
# Command: refine
# ---------------------------------------------------------------------------

def cmd_refine(args):
    """Iterative SVG refinement."""
    if not os.path.isfile(args.input):
        print(f"Error: input SVG not found: {args.input}", file=sys.stderr)
        sys.exit(1)

    model = _try_import(args.model)
    svg_content = Path(args.input).read_text()

    print(f"[logo] refine {args.input} with {args.model}")
    print(f"[logo] prompt: {args.prompt!r}")
    print(f"[logo] input SVG: {len(svg_content)} chars")

    # --- STUB: replace with actual model inference ---
    #
    # omnisvg:
    #   from omnisvg import OmniSVGPipeline
    #   pipe = OmniSVGPipeline.from_pretrained("OmniSVG/omnisvg-v1")
    #   svg_str = pipe.edit_svg(svg_content, args.prompt)
    #
    Path(args.output).parent.mkdir(parents=True, exist_ok=True)
    Path(args.output).write_text(svg_content)  # passthrough for stub
    print(f"[logo] wrote: {args.output}")
    print("[logo] NOTE: This is a stub — output is unchanged input. Install model weights for real inference.")


# ---------------------------------------------------------------------------
# Placeholder SVG
# ---------------------------------------------------------------------------

def _placeholder_svg(label: str, colors: list[str], variant: int = 1) -> str:
    """Generate a placeholder SVG with label text and color swatches."""
    fill = colors[0] if colors else "#4A5568"
    accent = colors[1] if len(colors) > 1 else "#718096"
    swatch_rects = ""
    for i, c in enumerate(colors[:6]):
        x = 20 + i * 35
        swatch_rects += f'  <rect x="{x}" y="100" width="28" height="28" rx="4" fill="{c}" />\n'

    return f"""<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
  <rect width="256" height="256" rx="16" fill="{fill}" opacity="0.1" />
  <circle cx="128" cy="55" r="30" fill="{accent}" opacity="0.6" />
  <text x="128" y="60" text-anchor="middle" font-family="sans-serif" font-size="12" fill="white">
    {variant}
  </text>
  <text x="128" y="85" text-anchor="middle" font-family="sans-serif" font-size="9" fill="{fill}">
    {label[:40]}
  </text>
{swatch_rects}  <text x="128" y="220" text-anchor="middle" font-family="monospace" font-size="7" fill="#A0AEC0">
    maestro-creative stub
  </text>
</svg>
"""


# ---------------------------------------------------------------------------
# Argparse
# ---------------------------------------------------------------------------

def main():
    parser = argparse.ArgumentParser(
        description="SVG logo generation inference wrapper"
    )
    sub = parser.add_subparsers(dest="command", required=True)

    # gen
    p_gen = sub.add_parser("gen", help="Text-to-SVG logo generation")
    p_gen.add_argument("--prompt", required=True, help="Logo description")
    p_gen.add_argument("--model", default="chat2svg", choices=["chat2svg", "omnisvg", "starvector"])
    p_gen.add_argument("--output", default="logo.svg", help="Output SVG path")
    p_gen.add_argument("--colors", default="", help="Comma-separated hex colors")
    p_gen.add_argument("--variants", type=int, default=1, help="Number of variants")

    # from-image
    p_img = sub.add_parser("from-image", help="Raster image to SVG vectorization")
    p_img.add_argument("--input", required=True, help="Input image path")
    p_img.add_argument("--model", default="omnisvg", choices=["omnisvg", "starvector"])
    p_img.add_argument("--output", default="vectorized.svg", help="Output SVG path")

    # refine
    p_ref = sub.add_parser("refine", help="Iterative SVG refinement")
    p_ref.add_argument("--input", required=True, help="Input SVG path")
    p_ref.add_argument("--prompt", required=True, help="Refinement instructions")
    p_ref.add_argument("--model", default="omnisvg", choices=["omnisvg", "starvector"])
    p_ref.add_argument("--output", default="refined.svg", help="Output SVG path")

    args = parser.parse_args()

    dispatch = {
        "gen": cmd_gen,
        "from-image": cmd_from_image,
        "refine": cmd_refine,
    }
    dispatch[args.command](args)


if __name__ == "__main__":
    main()
