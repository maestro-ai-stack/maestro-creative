---
name: creative-motion
description: |
  Video/GIF motion graphic generation from templates or existing creative outputs. Triggers: 片头, intro, 短视频, GIF, motion graphic, 动画, animation, video, MP4, 视频.
  Do NOT use for: static print → creative-poster/handbook, interactive web → creative-web-landing.
  Part of maestro-creative toolkit. CLI: creative motion {command}.
---

# maestro-creative · Motion

**CLI**: `node ./cli/creative.js motion {command}`
**Styles**: 54 art styles via `--style <slug>`. See `_creative-shared/style-system.md`.

## When to Use

- Video intros, outros, title cards
- Animated versions of slides, posters, or infographics
- Social media GIFs and short-form video
- Style-driven motion graphics (any of 54 art styles)

## When NOT to Use

- Static print output → `creative-poster` or `creative-handbook`
- Interactive generative art → `creative-generative-art`
- Full video editing → use dedicated NLE software
- Remotion-based video (React compositions, Three.js 3D, AI generation) → `creative-video`

## Quick Reference

```bash
CLI=./cli/creative.js

# Create from template
node $CLI motion template ./intro --type intro --style art-nouveau
node $CLI motion template ./outro --type outro --style bauhaus

# Convert existing creative outputs
node $CLI motion from-slides --dist ./slides/dist --output talk.mp4
node $CLI motion from-poster --dist ./poster/dist --output reveal.mp4
node $CLI motion gif --dist ./dist --output animation.gif
```

## 4 Subcommands

| Subcommand | Input | Output | Purpose |
|------------|-------|--------|---------|
| `template` | Style + type | MP4 | Create motion graphic from scratch |
| `from-slides` | Slides dist/ | MP4 | Animate slide deck as video |
| `from-poster` | Poster dist/ | MP4 | Reveal animation for poster |
| `gif` | Any dist/ | GIF | Export as animated GIF |

## Template Types

| Type | Duration | Purpose |
|------|----------|---------|
| intro | 5–10s | Opening title sequence |
| outro | 3–5s | Closing credits |
| title-card | 3–5s | Section divider |
| social | 15–30s | Social media clip |

## Key Options

| Option | Values | Default |
|--------|--------|---------|
| `--type` | intro, outro, title-card, social | intro |
| `--style` | Any of 54 art style slugs | — |
| `--dist` | Path to built dist/ directory | — |
| `--output` | Output file path | output.mp4 |

## Workflow

1. Choose approach: `template` (from scratch) or `from-*` (convert existing)
2. For templates: `motion template` scaffolds HTML animation + style
3. Preview in browser, adjust timing
4. Encode via Puppeteer screenshot sequence + ffmpeg

## Composability

- Any creative format can become video: slides → mp4, poster → mp4, generative → gif
- Chain: handbook pages → screenshot → motion sequence → video walkthrough
- Use generative-art as animated background layer

## Gotchas

- **ffmpeg required** — must be installed and on PATH for encoding.
- **Puppeteer** captures frames — animations must be CSS/JS (no WebGL capture).
- GIF export is large — keep duration under 10s, dimensions under 800px.
- from-slides: each slide becomes one video segment. Transition timing from preset.
- Audio is NOT supported — output is silent video only.
- Frame rate: 30fps default. 60fps doubles encoding time and file size.
