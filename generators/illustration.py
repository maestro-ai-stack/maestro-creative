#!/usr/bin/env python3
"""
gen_illustration.py — Generate handbook illustrations via OpenRouter image models.

Usage:
    python3 gen_illustration.py --name "erhai_greenway" --desc "Cycling along Erhai Lake at sunrise" \
        --style "watercolor travel illustration" --output src/assets/images/dali/erhai.png

    python3 gen_illustration.py --name "photosynthesis" --desc "Diagram of photosynthesis process" \
        --style "clean scientific illustration" --ratio 16:9 --model gemini

Models (verified 2026-02):
    flux      black-forest-labs/flux.2-pro             ~$0.03/image  [DEFAULT]
    riverflow sourceful/riverflow-v2-standard-preview  ~$0.035/image
    seedream  bytedance-seed/seedream-4.5              ~$0.04/image  (JPEG)
    gemini    google/gemini-2.5-flash-image            ~$0.04/image  (text+image)

Requires: OPENROUTER_API_KEY env var
"""

import argparse
import base64
import json
import os
import sys
import urllib.request
from pathlib import Path

MODELS = {
    "flux": "black-forest-labs/flux.2-pro",
    "riverflow": "sourceful/riverflow-v2-standard-preview",
    "seedream": "bytedance-seed/seedream-4.5",
    "gemini": "google/gemini-2.5-flash-image",
}
DEFAULT_MODEL = "flux"
API_URL = "https://openrouter.ai/api/v1/chat/completions"

# Style presets aligned with handbook themes
STYLE_PRESETS = {
    "editorial": (
        "Warm, editorial illustration. Muted earth tones on cream background. "
        "Elegant, magazine-quality. Subtle gold accents. No text."
    ),
    "scientific": (
        "Clean scientific diagram. White background, process blue (#2563EB) lines, "
        "precise labeling zones, educational clarity. No text."
    ),
    "watercolor": (
        "Soft watercolor illustration. Natural earth tones, organic textures, "
        "gentle color washes, artistic travel style. No text."
    ),
    "vivid": (
        "Bold, high-saturation illustration. Geometric shapes, coral and electric blue, "
        "playful energy, modern travel poster style. No text."
    ),
    "minimal": (
        "Monochrome illustration. Black ink on white, single accent color, "
        "fine line work, elegant simplicity. No text."
    ),
    "nature": (
        "Nature photography style. Rich earth tones, organic composition, "
        "golden hour lighting, immersive landscape. No text. No people."
    ),
}

PROMPT_TEMPLATE = """\
{style}

Subject: {desc}
Aspect ratio: {ratio}
High quality, clean edges, print-ready (300 DPI equivalent).
No text, no watermarks, no human faces, no brand logos.
"""


def build_prompt(desc: str, style: str, ratio: str) -> str:
    style_text = STYLE_PRESETS.get(style, style)
    return PROMPT_TEMPLATE.format(desc=desc, style=style_text, ratio=ratio)


def generate_image(prompt: str, model_key: str, api_key: str) -> bytes:
    """Call OpenRouter image API. Returns raw image bytes."""
    model_id = MODELS[model_key]
    payload = {
        "model": model_id,
        "messages": [{"role": "user", "content": prompt}],
        "modalities": ["image", "text"] if model_key == "gemini" else ["image"],
    }
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }
    req = urllib.request.Request(
        API_URL,
        data=json.dumps(payload).encode(),
        headers=headers,
        method="POST",
    )
    print(f"  Model: {model_id}", file=sys.stderr)
    with urllib.request.urlopen(req, timeout=120) as r:
        data = json.loads(r.read())

    cost = data.get("usage", {}).get("cost")
    if cost is not None:
        print(f"  Cost: ${cost:.4f}", file=sys.stderr)

    if "error" in data:
        raise RuntimeError(f"API error: {data['error']}")

    message = data["choices"][0]["message"]
    images = message.get("images", [])
    if images:
        return _decode_image_url(images[0]["image_url"]["url"])

    content = message.get("content", [])
    if isinstance(content, list):
        for part in content:
            if isinstance(part, dict) and part.get("type") == "image_url":
                return _decode_image_url(part["image_url"]["url"])

    raise ValueError(f"No image in response. Keys: {list(message.keys())}")


def _decode_image_url(url: str) -> bytes:
    if url.startswith("data:"):
        return base64.b64decode(url.split(",", 1)[1])
    elif url.startswith("http"):
        with urllib.request.urlopen(url, timeout=30) as r:
            return r.read()
    raise ValueError(f"Unknown image URL format: {url[:80]}")


def main():
    parser = argparse.ArgumentParser(description="Generate handbook illustration via OpenRouter")
    parser.add_argument("--name", required=True, help="Image identifier (used in filename)")
    parser.add_argument("--desc", required=True, help="Description of the illustration subject")
    parser.add_argument("--style", default="editorial",
                        help=f"Style preset ({', '.join(STYLE_PRESETS)}) or free-form text")
    parser.add_argument("--ratio", default="16:9",
                        help="Aspect ratio: 16:9 (landscape), 1:1 (square), 3:4 (portrait)")
    parser.add_argument("--model", choices=list(MODELS.keys()), default=DEFAULT_MODEL,
                        help=f"Image model (default: {DEFAULT_MODEL})")
    parser.add_argument("--output", required=True, help="Output file path")
    parser.add_argument("--prompt", help="Override full prompt text")
    args = parser.parse_args()

    api_key = os.environ.get("OPENROUTER_API_KEY", "")
    if not api_key:
        print("ERROR: OPENROUTER_API_KEY not set", file=sys.stderr)
        sys.exit(1)

    out_path = Path(args.output)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    prompt = args.prompt or build_prompt(args.desc, args.style, args.ratio)
    print(f"Generating: {args.name}", file=sys.stderr)
    print(f"  Output:  {out_path}", file=sys.stderr)

    img_bytes = generate_image(prompt, args.model, api_key)
    out_path.write_bytes(img_bytes)
    print(f"  Saved:   {len(img_bytes):,} bytes -> {out_path}", file=sys.stderr)
    print(str(out_path))


if __name__ == "__main__":
    main()
