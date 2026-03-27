---
name: creative-video
description: |
  Remotion-based programmatic video + AI video generation (text/image to video). Triggers: video, Remotion, 视频, MP4, 品牌视频, hero video, Three.js video, 3D video, gen-hero, gen-animate.
  Do NOT use for: screenshot-based conversion → creative-motion, static print → creative-poster/handbook.
  Part of maestro-creative toolkit. CLI: creative video {command}.
---

# Video — Design Intelligence

> Design foundation: [Impeccable](~/.claude/skills/frontend-design/SKILL.md) aesthetic system.
> Style system: 54 art styles via [style-system.md](../_creative-shared/style-system.md).

## Design Philosophy

Video is the hardest creative format — it combines spatial design (composition), temporal design (timing), and technical constraints (codecs, VRAM, render time). These 5 principles separate cinematic output from tech demos:

1. **Remotion = React for video** — Compositions are React components. Props are keyframes. `useCurrentFrame()` is the clock. This means: every video frame is a deterministic function of (frame number + props). No imperative animation loops. No timeline editors. You write the video as code, and the renderer steps through frames. This is a superpower for programmatic, data-driven, and style-driven video.

2. **Camera movement carries narrative** — Zoom in = focus, intimacy, importance. Zoom out = context, scope, reveal. Pan left/right = journey, passage, before/after. Tilt up = aspiration, growth. Tilt down = grounding, weight. Static = stability, authority. Every camera move is a narrative statement. Random camera motion is visual noise. Plan camera as carefully as content.

3. **AI generation is short-form** — Current models produce 2-8 second clips. This is a creative constraint, not a limitation. Chain clips for narrative. Loop for ambience. Use AI clips as B-roll inside longer Remotion compositions. Never ask AI for a 60-second video — ask for six 8-second scenes and compose them.

4. **VRAM is the bottleneck** — Model choice is dictated by available GPU memory, not preference. wan2.1 produces the best output but needs 24GB+. If you have 12GB, use ltx for drafts and cogvideo for finals. Always check `nvidia-smi` before starting a generation run. Running out of VRAM mid-generation wastes time and produces corrupted output.

5. **Style drives visual language** — The same composition principles from static formats apply, plus the temporal dimension. An Art Deco video uses precise geometric transitions and gold-on-black reveal sequences. An Ink Wash video uses long still shots with minimal, fluid movement. The style-system dictates motion vocabulary (via creative-motion) AND visual vocabulary (via the style's Design DNA).

## AI Model Spectrum

### Text-to-Video (gen-hero)
| Model | VRAM | Quality | Speed | Duration | Best For |
|-------|------|---------|-------|----------|----------|
| wan2.1 | 24GB+ | Best | Slow (2-5 min) | 4-8s | Hero videos, product shots, motion coherence |
| cogvideo | 16GB+ | Good | Medium (1-3 min) | 4-6s | General purpose, abstract/artistic content |
| ltx | 12GB+ | Fair | Fast (30-60s) | 2-4s | Quick iteration, drafts, storyboard tests |

### Image-to-Video (gen-animate)
| Model | VRAM | Quality | Speed | Duration | Best For |
|-------|------|---------|-------|----------|----------|
| svd | 16GB+ | Best (animate) | Slow (2-4 min) | 2-4s | Animating stills, consistent style transfer |
| animatediff | 12GB+ | Good (animate) | Fast (30-60s) | 2-3s | Stylized animation, quick drafts |

### Model Selection Guide
- **"Hero brand video, quality matters"** → wan2.1 (24GB+ required)
- **"General video content"** → cogvideo (good balance)
- **"Quick test / storyboard"** → ltx (fast, lower quality)
- **"Animate a poster/still image"** → svd (best consistency)
- **"Stylized animation from image"** → animatediff (faster, more stylized)
- **"No GPU"** → Remotion only (React compositions, no AI generation)

## Remotion Architecture

### Composition = React Component
```tsx
// Every Remotion video is a React component
const MyVideo: React.FC = () => {
  const frame = useCurrentFrame();        // Current frame number
  const { fps, width, height } = useVideoConfig();
  const opacity = interpolate(frame, [0, 30], [0, 1]);

  return <div style={{ opacity }}>Hello</div>;
};
```

### Key Concepts
| Concept | Meaning |
|---------|---------|
| Composition | A registered React component with duration, fps, dimensions |
| Sequence | A time-offset container (`<Sequence from={30}>`) |
| Spring | Physics-based animation (`spring({ frame, fps, config })`) |
| Interpolate | Map frame range to value range |
| `<ThreeCanvas>` | Three.js scene as Remotion component |
| `<Audio>` | Audio track synced to frame clock |
| `<OffthreadVideo>` | Embed external video clips |

For complete Remotion patterns and templates: read `reference/remotion-patterns.md`.

## Format Rules

### Output Specifications
| Format | Codec | Use Case | File Size Guide |
|--------|-------|----------|-----------------|
| MP4 (H.264) | libx264 | Universal playback, social, web | 5-10 MB/min @ 1080p |
| MP4 (ProRes) | prores_ks | Editing workflows, compositing | 50-100 MB/min @ 1080p |
| WebM (VP9) | libvpx-vp9 | Web embedding, smaller files | 3-7 MB/min @ 1080p |

### Resolution Presets
| Preset | Width | Height | Aspect | Use Case |
|--------|-------|--------|--------|----------|
| 720p | 1280 | 720 | 16:9 | Draft, fast render |
| 1080p | 1920 | 1080 | 16:9 | Standard delivery |
| 4K | 3840 | 2160 | 16:9 | High-end, print frames |
| Square | 1080 | 1080 | 1:1 | Instagram, social |
| Portrait | 1080 | 1920 | 9:16 | Stories, TikTok, Reels |

## Design-First Workflow

### Phase 1: INSPIRE
```bash
# Get creative brief for your style + video format
bun scripts/inspire.ts --style <slug>

# Or via unified CLI
bun cli/creative.ts inspire --style <slug> --format video
```
**Read before producing:**
- `_creative-shared/anti-slop.md` — Universal quality gates (ALWAYS)
- `styles/{era}/{slug}.md` — Style's Design DNA, visual + motion vocabulary
- `reference/remotion-patterns.md` — TSX templates, Three.js setup, codec guide
- Style-to-format matrix: find the **Video** column for your style

### Phase 2: DESIGN
Make these 6 decisions before writing any code:
1. **Approach** — Remotion composition (programmatic) or AI generation (model-driven)?
2. **Camera plan** — What camera movements? Each move = narrative statement. Map the camera arc.
3. **Scene breakdown** — For Remotion: list scenes with duration. For AI: list prompts with target duration.
4. **Visual style** — How does the art style translate to motion? (Read style's motion vocabulary)
5. **Audio plan** — Silent? Music? SFX? (AI gen = always silent. Remotion = supports `<Audio>`.)
6. **Delivery format** — H.264 for sharing, ProRes for editing, WebM for web. Resolution preset.

### Phase 3: BUILD
```bash
# Remotion path — scaffold composition
bun scripts/scaffold.ts ./brand-video --style bauhaus --duration 15

# Preview in browser
bun cli/creative.ts video preview ./brand-video

# AI path — generate clips
bun cli/creative.ts video gen-hero --prompt "aerial yunnan terraces" --model wan2.1 --output hero.mp4
bun cli/creative.ts video gen-animate --image ./still.png --model svd --output animated.mp4
```
After scaffolding Remotion composition:
1. Edit TSX — replace placeholder scenes with real content
2. Preview with `video preview` — iterate on timing and composition
3. Combine AI clips as `<OffthreadVideo>` in composition if needed
4. Render with `video render` when satisfied

### Phase 4: QA
```bash
bun scripts/qa.ts ./brand-video
# Checks: render test, duration, resolution, codec, file size
```
Manual checklist:
- [ ] Every camera move has narrative purpose (no random motion)
- [ ] Scene transitions match style vocabulary
- [ ] AI clips are consistent in style (same model, similar prompts)
- [ ] Duration is tight — no dead frames, no padding
- [ ] Audio sync (if applicable) — visual hits land on beats
- [ ] File size appropriate for delivery channel
- [ ] Codec matches use case (H.264 for sharing, ProRes for editing)

## Required Reading

| When | File | What to Extract |
|------|------|-----------------|
| Always | `_creative-shared/anti-slop.md` | All rules — never violate |
| Always | `reference/remotion-patterns.md` | TSX templates, Three.js setup, codec guide |
| Style specified | `styles/{era}/{slug}.md` | Design DNA → visual + motion vocabulary |
| Style specified | `knowledge/workflows/style-to-format-matrix.md` | **Video** column for your style |
| Motion theory | `knowledge/principles/motion.md` | Easing, timing, Disney principles |
| Color | `knowledge/principles/color-theory.md` | Color in motion, palette transitions |

## Gotchas

1. **`--gl=angle` required for Three.js** — Remotion's headless renderer needs `--gl=angle` flag when rendering Three.js scenes. Without it: black frames or crash. Add to render config: `Config.overrideWebpackConfig` with `GL.ANGLE`.

2. **VRAM limits are hard walls** — wan2.1 at 24GB means 24GB. Not 20GB. Not "close enough". Running out of VRAM mid-generation corrupts output and wastes the full generation time. Always check `nvidia-smi` first. If VRAM is tight, use a smaller model.

3. **AI generation duration limits** — Models produce 2-8 second clips. Requesting longer durations does not work — the model either errors or produces degraded output. For longer videos: generate multiple clips and compose in Remotion.

4. **Remotion needs React** — Compositions are TSX files, not plain HTML. You need: `@remotion/cli`, `@remotion/player`, `react`, `react-dom`. The scaffold command sets this up, but manual projects must install dependencies.

5. **Codec choice matters** — H.264 is universal but lossy. ProRes is editing-quality but 10x the file size. WebM is web-optimized but not supported everywhere. Choose based on delivery channel, not habit.

6. **Audio in Remotion, silence in AI** — Remotion supports `<Audio>` components with frame-accurate sync. AI gen-hero and gen-animate always produce silent video. To add audio to AI clips, import them into a Remotion composition with an `<Audio>` track.

7. **Frame rate consistency** — Mixing 24fps, 30fps, and 60fps sources in one composition causes stuttering. Pick one fps for the project and stick with it. Convert imported clips to match.

8. **Three.js memory leaks** — In long Remotion compositions with Three.js, scenes can leak GPU memory across frames. Dispose geometries, materials, and textures in cleanup. Use `useEffect` return for cleanup.

## Composability

- Use AI-generated clips as backgrounds in Remotion compositions via `<OffthreadVideo>`
- Import Three.js scenes as Remotion `<ThreeCanvas>` components
- Chain: poster design → gen-animate → video with motion overlay
- Export individual frames as poster stills
- Motion graphics (from creative-motion) can be imported as video clips
- Brand logo animation (from creative-logo) as intro sequence

## CLI Quick Reference

```bash
CLI=cli/creative.ts

# Remotion composition
bun $CLI video new ./brand-video --style bauhaus --duration 15
bun $CLI video render ./brand-video --output brand.mp4
bun $CLI video preview ./brand-video

# AI video generation
bun $CLI video gen-hero --prompt "aerial yunnan terraces" --model wan2.1 --output hero.mp4
bun $CLI video gen-animate --image ./still.png --model svd --output animated.mp4

# Knowledge commands (use before producing)
bun $CLI inspire --style art-deco --format video
bun $CLI palette --style art-deco
bun $CLI anti-slop --style art-deco
```

| Option | Values | Default |
|--------|--------|---------|
| `--style` | Any of 54 art style slugs | — |
| `--duration` | Seconds (5-120) | 10 |
| `--model` | wan2.1, cogvideo, ltx, svd, animatediff | wan2.1 |
| `--output` | Output file path | output.mp4 |
| `--fps` | 24, 30, 60 | 30 |
| `--resolution` | 720p, 1080p, 4k, square, portrait | 1080p |
| `--codec` | h264, prores, vp9 | h264 |
| `--prompt` | Text description for gen-hero | — |
| `--image` | Source image for gen-animate | — |
