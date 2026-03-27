---
name: creative-motion
description: |
  Video/GIF motion graphic generation from templates or existing creative outputs. Triggers: 片头, intro, 短视频, GIF, motion graphic, 动画, animation, video, MP4, 视频.
  Do NOT use for: static print → creative-poster/handbook, interactive web → creative-web-landing.
  Part of maestro-creative toolkit. CLI: creative motion {command}.
---

# Motion — Design Intelligence

> Design foundation: [Impeccable](~/.claude/skills/frontend-design/SKILL.md) aesthetic system.
> Style system: 54 art styles via [style-system.md](../_creative-shared/style-system.md).

## Design Philosophy

Motion graphics are where time meets design. Unlike static formats, every frame must earn its existence. These 5 principles separate cinematic motion from slideshows-with-transitions:

1. **Motion is emotion** — Every movement choice carries emotional weight. Fast = urgent. Slow = contemplative. Bouncy = playful. Linear = mechanical. The easing curve IS the personality. Never accept default `ease` — choose the curve that matches the intended feeling. A confident brand entrance uses `ease-out` (fast start, graceful stop). A mysterious reveal uses `ease-in` (slow start, accelerating).

2. **Disney's 12 principles adapted** — Animation wisdom from 1981 still applies. The four that matter most for motion graphics: **Anticipation** (small wind-up before main action), **Follow-through** (elements don't stop instantly — they overshoot and settle), **Secondary action** (background elements react to main action), **Timing** (spacing of frames determines weight and character). Study these before animating anything.

3. **Style drives movement** — Art Deco = precise geometric transitions, elements slide on grid lines, rotations snap to 45/90 degrees. Ink Wash = stillness is the default, movement is rare and flowing like water. Cyberpunk = glitch cuts, data corruption effects, strobing. Wabi-Sabi = slow organic drift, imperfect hand-drawn wobble. The style-system dictates the motion vocabulary, not just the visual palette.

4. **Source-aware** — Motion from slides is temporal narrative (each slide = scene, transitions = connective tissue). Motion from a poster is zoom/pan reveal (camera discovers the composition). Motion from generative art is autonomous (the algorithm moves, the camera observes). The source format determines the motion strategy.

5. **Constraint is creative** — 10s GIF, 15fps, 800px width forces better storytelling than unlimited 4K video. Constraints eliminate waste. Every frame must justify itself. Short duration forces you to find the ONE moment that matters. Low resolution forces bold shapes over fine detail.

## Easing-to-Emotion Mapping

| Easing | CSS | Feeling | Use Case |
|--------|-----|---------|----------|
| ease-out | `cubic-bezier(0, 0, 0.2, 1)` | Confident, decisive | Entrances, reveals, arrivals |
| ease-in | `cubic-bezier(0.4, 0, 1, 1)` | Hesitant, retreating | Exits, dismissals, fading out |
| ease-in-out | `cubic-bezier(0.4, 0, 0.2, 1)` | Smooth, balanced | Transitions between states |
| spring | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful, energetic | Toggle, bounce, attention |
| linear | `linear` | Mechanical, constant | Progress bars, clocks, data |
| sharp | `cubic-bezier(0.4, 0, 0.6, 1)` | Urgent, technical | Glitch cuts, data streams |
| gentle | `cubic-bezier(0.25, 0.1, 0.25, 1)` | Calm, natural | Ambient, background motion |

**Rule**: Never use `ease` (the CSS default). It is a compromise that expresses nothing. Always choose a curve with intent.

For complete timing theory and recipes: read `reference/motion-timing.md`.

## Template Types

| Type | Duration | FPS | Timing Structure |
|------|----------|-----|------------------|
| intro | 5-10s | 30 | 0-30%: build, 30-70%: reveal, 70-100%: settle |
| outro | 3-5s | 30 | 0-20%: hold, 20-80%: exit, 80-100%: logo/end |
| title-card | 3-5s | 30 | 0-40%: enter, 40-80%: hold, 80-100%: exit |
| social | 15-30s | 30 | 0-10%: hook, 10-80%: content, 80-100%: CTA |

### Template Anatomy
Every template is an HTML page with CSS animations captured by Puppeteer:
```
template/
  index.html      # Animation markup
  style.css       # Keyframes, timing, layout
  config.json     # Duration, fps, dimensions, easing presets
```

## Format Rules

### Output Specifications
| Format | Max Duration | Max Size | Resolution | Use Case |
|--------|-------------|----------|------------|----------|
| MP4 (H.264) | 120s | 50MB | 1920x1080 | Primary delivery |
| GIF | 10s | 10MB | 800x600 | Social, chat, preview |
| WebM (VP9) | 120s | 30MB | 1920x1080 | Web embedding |

### Animation Constraints
- **CSS/JS only** — Puppeteer captures rendered frames. No WebGL, no Canvas API, no video elements. CSS keyframes + JS DOM manipulation only.
- **No audio** — Output is silent. If audio is needed, add post-production.
- **Frame budget** — 30fps x 10s = 300 frames. Each frame renders in ~50ms. Total render: ~15s for a 10s clip. Plan accordingly.

## Design-First Workflow

### Phase 1: INSPIRE
```bash
# Get creative brief for your style + motion format
bun scripts/inspire.ts --style <slug>

# Or via unified CLI
bun cli/creative.ts inspire --style <slug> --format motion
```
**Read before animating:**
- `_creative-shared/anti-slop.md` — Universal quality gates (ALWAYS)
- `styles/{era}/{slug}.md` — Style's Design DNA, motion vocabulary
- `reference/motion-timing.md` — Timing charts, ffmpeg recipes
- Style-to-format matrix: find the **Motion** column for your style

### Phase 2: DESIGN
Make these 5 decisions before writing any keyframes:
1. **Template type** — intro, outro, title-card, or social? Each has a timing structure.
2. **Easing palette** — Which 2-3 easing curves from the emotion table? Match to brand personality.
3. **Motion vocabulary** — What movements does the style allow? (Art Deco: slides/rotates on grid. Ink Wash: still, then one fluid gesture.)
4. **Timing arc** — Map the emotional arc: build → peak → resolve. Where is the moment of maximum interest?
5. **Constraint set** — Duration, fps, resolution. Shorter is almost always better.

### Phase 3: BUILD
```bash
# Scaffold from template type
bun scripts/scaffold.ts ./intro --type intro --style art-nouveau

# Convert existing outputs
bun cli/creative.ts motion from-slides --dist ./slides/dist --output talk.mp4
bun cli/creative.ts motion from-poster --dist ./poster/dist --output reveal.mp4
bun cli/creative.ts motion gif --dist ./dist --output animation.gif
```
After scaffolding, REPLACE placeholder animations with intentional motion. The scaffold provides timing structure, not finished choreography.

### Phase 4: QA
```bash
bun scripts/qa.ts ./intro
# Checks: frame count, duration, file size, encoding
```
Manual checklist:
- [ ] Every easing curve chosen with intent (no default `ease`)
- [ ] Anticipation before main actions (small wind-up)
- [ ] Follow-through on stops (overshoot + settle, not hard stop)
- [ ] Style-appropriate motion vocabulary (geometric style = geometric motion)
- [ ] Duration justified — no dead frames, no rushing
- [ ] GIF size < 10MB, MP4 size < 50MB
- [ ] Plays correctly in target context (browser, social platform, chat)

## Required Reading

| When | File | What to Extract |
|------|------|-----------------|
| Always | `_creative-shared/anti-slop.md` | All rules — never violate |
| Always | `reference/motion-timing.md` | Timing charts, ffmpeg recipes, frame rate strategies |
| Style specified | `styles/{era}/{slug}.md` | Design DNA → motion vocabulary |
| Style specified | `knowledge/workflows/style-to-format-matrix.md` | **Motion** column for your style |
| Composition | `knowledge/theory/composition.md` | Spatial relationships in motion |
| Color | `knowledge/principles/color-theory.md` | Color transitions, palette animation |

## Gotchas

1. **ffmpeg is required** — Must be installed and on PATH. Puppeteer captures PNG frames; ffmpeg stitches them into video. Without ffmpeg, you get a folder of PNGs. Install: `brew install ffmpeg` (macOS) or `apt install ffmpeg` (Linux).

2. **CSS/JS animations only** — Puppeteer screenshots the DOM. WebGL, Canvas API, and `<video>` elements do NOT capture correctly. Stick to CSS keyframes, CSS transitions, and JS-driven DOM manipulation (transforms, opacity, clip-path).

3. **GIF limits are real** — 256 color palette, no semi-transparency, large file sizes. Keep GIFs under 10s, under 800px width, and under 10MB. Use `--fps 15` for GIFs (halves file size vs 30fps with minimal quality loss). For longer/higher-quality: use MP4.

4. **No audio support** — All output is silent video. If the motion needs music or sound effects, that is a post-production step outside this tool.

5. **Frame rate vs file size** — 30fps is the default and correct for most use cases. 60fps doubles encoding time and file size with marginal quality improvement for motion graphics. 15fps is good for GIFs and stylized "stop motion" effects.

6. **Puppeteer viewport = output dimensions** — Set viewport to match desired output resolution. Common trap: designing at 1920x1080 then exporting at 800x600 — elements shift.

7. **CSS animation timing functions are per-property** — When animating `transform` and `opacity` together, each can have its own easing. Use this: transform with spring easing, opacity with linear.

8. **from-slides assumes each slide is one scene** — Transition timing comes from presets, not the original slide deck. If you need custom transitions per slide, use `template` instead.

## Composability

- Any creative format can become video: slides → mp4, poster → mp4, generative → gif
- Chain: handbook pages → screenshot → motion sequence → video walkthrough
- Use generative-art as animated background layer
- Motion templates feed into `creative-video` as Remotion compositions
- Export individual frames as poster stills

## CLI Quick Reference

```bash
CLI=cli/creative.ts

# Scaffold from template type
bun $CLI motion template ./intro --type intro --style art-nouveau
bun $CLI motion template ./outro --type outro --style bauhaus

# Convert existing outputs
bun $CLI motion from-slides --dist ./slides/dist --output talk.mp4
bun $CLI motion from-poster --dist ./poster/dist --output reveal.mp4
bun $CLI motion gif --dist ./dist --output animation.gif

# Knowledge commands (use before designing)
bun $CLI inspire --style art-deco --format motion
bun $CLI palette --style art-deco
bun $CLI anti-slop --style art-deco
```

| Option | Values | Default |
|--------|--------|---------|
| `--type` | intro, outro, title-card, social | intro |
| `--style` | Any of 54 art style slugs | — |
| `--dist` | Path to built dist/ directory | — |
| `--output` | Output file path | output.mp4 |
| `--fps` | 15, 24, 30, 60 | 30 |
| `--duration` | Seconds | varies by type |
| `--resolution` | WxH (e.g., 1920x1080, 800x600) | 1920x1080 |
