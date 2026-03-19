---
name: creative-video
description: |
  Remotion-based programmatic video + AI video generation (text/image to video). Triggers: video, Remotion, 视频, MP4, 品牌视频, hero video, Three.js video, 3D video, gen-hero, gen-animate.
  Do NOT use for: screenshot-based conversion → creative-motion, static print → creative-poster/handbook.
  Part of maestro-creative toolkit. CLI: creative video {command}.
---

# maestro-creative · Video

**CLI**: `node ./cli/creative.js video {command}`
**Styles**: 54 art styles via `--style <slug>`. See `_creative-shared/style-system.md`.

## When to Use

- Remotion compositions (React-driven video, programmatic scenes)
- AI video generation from text prompts or reference images
- Three.js 3D animated scenes rendered to MP4
- Brand videos, product hero loops, social video content

## When NOT to Use

- Screenshot-based conversion of existing outputs → `creative-motion`
- Static print materials → `creative-poster` or `creative-handbook`
- Slide decks → `creative-slides`
- GIF export from existing dist/ → `creative-motion gif`

## Quick Reference

```bash
CLI=./cli/creative.js

# Remotion composition
node $CLI video new ./brand-video --style bauhaus --duration 15
node $CLI video render ./brand-video --output brand.mp4
node $CLI video preview ./brand-video

# AI video generation
node $CLI video gen-hero --prompt "aerial yunnan terraces" --model wan2.1 --output hero.mp4
node $CLI video gen-animate --image ./still.png --model svd --output animated.mp4
```

## 5 Subcommands

| Subcommand | Input | Output | Purpose |
|------------|-------|--------|---------|
| `new` | Style + duration | Remotion project | Scaffold React video composition |
| `render` | Remotion project | MP4 | Render composition to video file |
| `preview` | Remotion project | Browser | Live preview with Remotion Player |
| `gen-hero` | Text prompt | MP4 | AI text-to-video generation |
| `gen-animate` | Image file | MP4 | AI image-to-video animation |

## Key Options

| Option | Values | Default |
|--------|--------|---------|
| `--style` | Any of 54 art style slugs | -- |
| `--duration` | Seconds (5-120) | 10 |
| `--model` | wan2.1, cogvideo, ltx, svd, animatediff | wan2.1 |
| `--output` | Output file path | output.mp4 |
| `--fps` | 24, 30, 60 | 30 |
| `--resolution` | 720p, 1080p, 4k | 1080p |

## AI Models

### gen-hero (text/prompt to video)

| Model | Quality | Speed | VRAM | Notes |
|-------|---------|-------|------|-------|
| wan2.1 | Best | Slow | 24GB+ | Best motion coherence, recommended default |
| cogvideo | Good | Medium | 16GB+ | Good for abstract/artistic content |
| ltx | Fair | Fast | 12GB+ | Fastest, lower quality, good for drafts |

### gen-animate (image to video)

| Model | Quality | Speed | VRAM | Notes |
|-------|---------|-------|------|-------|
| svd | Best | Slow | 16GB+ | Stable Video Diffusion, best consistency |
| animatediff | Good | Fast | 12GB+ | Faster, more stylized motion |

## Workflow

1. **Remotion path**: `video new` scaffolds React composition with style tokens
2. Edit composition in TSX, preview with `video preview`
3. Render final MP4 with `video render`
4. **AI path**: `gen-hero` or `gen-animate` for AI-generated footage
5. Combine Remotion + AI clips in composition if needed

## Composability

- Use AI-generated clips as backgrounds in Remotion compositions
- Import Three.js scenes as Remotion `<ThreeCanvas>` components
- Chain: poster design -> gen-animate -> video with motion overlay
- Export individual frames as poster stills

## Gotchas

- **`--gl=angle` required** for Three.js rendering in Remotion (SSR headless).
- **GPU required** for all AI models. CPU fallback is not viable (10-100x slower).
- **Remotion needs React** — compositions are TSX files, not plain HTML.
- **VRAM limits**: wan2.1 needs 24GB+. Check with `nvidia-smi` before rendering.
- **Duration limits**: AI models generate 2-8s clips. Loop or stitch for longer videos.
- **Audio**: Remotion supports audio tracks; AI gen-hero/gen-animate output is silent.
- **Codec**: Output is H.264 MP4 by default. Use `--codec prores` for editing workflows.
