# SVG Logo Generation Models — Reference

> Local models for generating vector logos and icons. Updated 2026-03.

---

## 1. Model Comparison

| Model | VRAM | Approach | Output Quality | Conference | License | GitHub |
|-------|------|----------|---------------|------------|---------|--------|
| **Chat2SVG** | ~12-16GB | Hybrid LLM + diffusion refinement | Best for logos | CVPR 2025 | Research | [Chat2SVG](https://github.com/chat2svg/Chat2SVG) |
| **OmniSVG 1.1 4B** | ~10GB | Autoregressive token generation | Good, clean paths | NeurIPS 2025 | Apache 2.0 | [OmniSVG](https://github.com/OmniSVG/OmniSVG) |
| **OmniSVG 1.1 8B** | ~18GB | Autoregressive token generation | Better detail | NeurIPS 2025 | Apache 2.0 | [OmniSVG](https://github.com/OmniSVG/OmniSVG) |
| **StarVector 8B** | ~16GB | Image-to-SVG via vision encoder | Good vectorization | CVPR 2025 | Apache 2.0 | [StarVector](https://github.com/joanrod/star-vector) |
| **LLM4SVG** | ~16GB | LLM-based SVG code generation | Variable | CVPR 2025 | Research | [LLM4SVG](https://github.com/LLM4SVG/LLM4SVG) |
| **PyTorch-SVGRender** | ~8-16GB | Meta-framework (DiffVG, LIVE, etc.) | Depends on method | — | MIT | [pytorch-svgrender](https://github.com/ximinng/PyTorch-SVGRender) |
| **Flux + vtracer** | ~12GB (Flux) | Raster gen → auto-trace | Fair (trace artifacts) | — | Various | [vtracer](https://github.com/nicedoc/vtracer) |

---

## 2. Tier List for Brand Logos

| Tier | Model | Why |
|------|-------|-----|
| S | **Chat2SVG** | Purpose-built for logo generation. Hybrid approach produces clean, editable SVG with proper structure |
| A | **OmniSVG 1.1 4B** | Native SVG token output, clean paths, fits RTX 4090 easily |
| B | **StarVector 8B** | Better for vectorizing existing images than generating from scratch |
| B | **LLM4SVG** | Generates SVG code via LLM, quality varies with prompt engineering |
| C | **Flux + vtracer** | Fallback: generate raster logo at high res, then auto-trace to SVG |

---

## 3. Install Commands

```bash
# Chat2SVG
git clone https://github.com/chat2svg/Chat2SVG
cd Chat2SVG && pip install -r requirements.txt
# Requires: PyTorch, diffusers, transformers
# Download pretrained weights per README

# OmniSVG
git clone https://github.com/OmniSVG/OmniSVG
cd OmniSVG && pip install -e .
# Download 4B or 8B checkpoint from HuggingFace

# StarVector
git clone https://github.com/joanrod/star-vector
cd star-vector && pip install -e .
# Download 8B weights

# PyTorch-SVGRender (meta-framework)
git clone https://github.com/ximinng/PyTorch-SVGRender
cd PyTorch-SVGRender && pip install -r requirements.txt
# Supports: DiffVG, LIVE, CLIPDraw, VectorFusion, SVGDreamer

# Flux + vtracer fallback
pip install diffusers[torch]  # for Flux
cargo install vtracer         # Rust CLI for raster→SVG
# or: pip install vtracer     # Python bindings
```

---

## 4. Recommended Pipeline for Brand Logos

### Primary: Chat2SVG

```
Text description → Chat2SVG → raw SVG
    ↓
Manual cleanup in Figma/Inkscape → production SVG
    ↓
SVGO optimization → final asset
```

### Fallback: Flux + vtracer

```
Detailed prompt → Flux.2 (1024x1024, white bg, flat design)
    ↓
vtracer --mode polygon --colormode color input.png output.svg
    ↓
Manual path cleanup → SVGO → final asset
```

### Batch exploration

```
Chat2SVG: 10 variants → pick best 2-3 → refine in Figma
Time: ~2-3 min per variant on RTX 4090
```

---

## 5. SVG Optimization

```bash
# SVGO (standard optimizer)
npx svgo input.svg -o output.svg --multipass

# vtracer (raster to SVG)
vtracer --input logo.png --output logo.svg \
  --mode polygon --filter_speckle 4 --color_precision 6

# Cleanup checklist
# 1. Remove metadata, comments, editor artifacts
# 2. Merge overlapping paths where possible
# 3. Set explicit viewBox, remove width/height for responsive
# 4. Use currentColor for theme-able logos
```

---

## 6. Approach Comparison

| Approach | Pros | Cons | Best For |
|----------|------|------|----------|
| LLM-native SVG | Clean paths, editable, semantic | Limited visual complexity | Icons, simple logos |
| Diffusion + trace | Rich visual detail | Trace artifacts, messy paths | Illustration-style logos |
| Hybrid (Chat2SVG) | Best of both worlds | Heavier compute | Brand logos, production use |
| Autoregressive (OmniSVG) | Token-level control, scalable | Training data bias | Diverse SVG types |
| Image-to-SVG (StarVector) | Works on any existing image | Input quality dependent | Vectorizing existing assets |

---

## 7. Gotchas

| Trap | Fix |
|------|-----|
| SVG paths too complex (>50KB) | Reduce path count in vtracer: `--path_precision 2 --filter_speckle 8` |
| Colors not editable | Use `currentColor` or CSS custom properties in output SVG |
| No viewBox set | Always add `viewBox="0 0 W H"` and remove fixed width/height |
| Text rendered as paths | Re-set text elements in Figma if text needs to be editable |
| Chat2SVG OOM on 4090 | Use FP16 mode, reduce resolution to 512x512 for initial generation |
| OmniSVG generates invalid SVG | Validate with `xmllint --noout` before use |
| vtracer over-traces gradients | Use flat/solid color source images for cleaner traces |
| StarVector hallucinates paths | Post-process: remove paths with zero area or extreme coordinates |
| Logo looks different at small size | Test at 16px, 32px, 64px — simplify if details collapse |

---

## 8. Production Checklist

viewBox set (no fixed dimensions) / `<title>` present / path count <50 / file <10KB after SVGO / renders at 16px and 512px / colors use currentColor / no `<image>` tags / valid XML.
