---
name: creative-slides
description: |
  Self-contained HTML presentation/deck generation (12 presets). Triggers: 演示, slides, deck, pitch, presentation, 幻灯片, PPT.
  Do NOT use for: print booklet → creative-handbook, single print page → creative-poster.
  Part of maestro-creative toolkit. CLI: creative slides {command}.
---

# Slides — Design Intelligence

> Design foundation: [Impeccable](~/.claude/skills/frontend-design/SKILL.md) aesthetic system.
> Style system: 54 art styles via [style-system.md](../_creative-shared/style-system.md).

## Design Philosophy

A presentation communicates through **temporal flow**. Unlike a poster (one glance) or a handbook (sequential reading), slides reveal ideas in deliberate stages — each slide is a single beat in a narrative arc. These 5 principles separate great presentations from generic ones:

1. **One idea per slide** — The fundamental presentation rule. If a slide needs "and" to describe it, split it. Each slide should pass the "tweet test": can you summarize it in one sentence? If not, it contains too many ideas.

2. **Progressive disclosure** — Reveal information in stages, not all at once. The audience should never see what comes next until you are ready. Build complexity through sequential slides, not through cramming a single slide. Bullet-by-bullet reveals are the simplest form; the best presentations use visual transformation (same layout, evolving content).

3. **Visual hierarchy through scale** — Slides are projected large, read at distance, viewed briefly. Hero text at 48-72px, body at 18-24px, dramatic contrast between them. If everything is the same size, nothing is important. Scale is the primary tool for directing attention.

4. **Animation communicates meaning** — Transitions should reinforce narrative flow, not decorate. A slide that fades in is neutral. A slide that slides in from the right implies forward motion. A slide that scales up implies zoom/focus. Choose transitions that match the story beat. No animation is better than wrong animation.

5. **Typography dominates** — At projection distance, fine details vanish. Type must be large, clear, high-contrast. Decorative serif at 14px is unreadable on screen; bold sans-serif at 32px commands the room. Limit to 2 font families. One for headings, one for body.

## Format Rules

### Aspect Ratio & Resolution
| Target | Width | Height | Use Case |
|--------|-------|--------|----------|
| Standard | 1920px | 1080px | 16:9, keynotes, conference talks |
| Wide | 2560px | 1080px | Ultra-wide monitors, immersive |
| Social | 1080px | 1080px | Instagram carousel, social sharing |

- **Always 16:9** unless explicitly requested otherwise. Mixing aspect ratios within a deck is forbidden.
- **No bleed** — screen presentations have pixel-exact boundaries.
- **Safe zone**: keep critical content within 90% of slide area (5% margin on each side).

### Typography Scale (Screen)
| Role | Size | Weight | Usage |
|------|------|--------|-------|
| Hero text | 48–72px | Bold/Black | Title slides, big statements — max 5 words |
| Section title | 36–48px | Bold | Section dividers |
| Slide heading | 28–36px | Semibold | Per-slide headline |
| Body text | 18–24px | Regular | Bullet points, descriptions |
| Caption | 14–16px | Regular/Light | Source citations, fine print |
| Speaker note | 14px | Regular | Not displayed, for presenter |

CJK: hero 36–56px (hanzi are visually denser). ZH/EN size ratio: 0.85.

### Content Limits
| Element | Maximum | Rationale |
|---------|---------|-----------|
| Bullet points per slide | 6 | Audience loses track beyond 6 |
| Words per bullet | 8 | Bullets are cues, not sentences |
| Hero text | 5 words | Impact requires brevity |
| Body text per slide | 40 words | If you need more, split slides |
| Images per slide | 1 | Avoid collage; one image, full impact |
| Slides per deck | 40–60 | ~1 min/slide for talks; fewer is better |

### Slide Types
| Type | Layout | Usage |
|------|--------|-------|
| Title | Centered hero text + subtitle | Opening, section dividers |
| Content | Heading + bullets/body | Core information slides |
| Image-full | Full-bleed image + overlay text | Visual impact, scene-setting |
| Split | 50/50 or 60/40 image + text | Image with explanation |
| Quote | Large quote + attribution | Testimonials, key quotes |
| Comparison | Two-column side-by-side | Before/after, pros/cons |
| Data | Chart/number + insight label | Key metrics, statistics |
| Closing | CTA or contact info | Final slide |

## Motion Principles

### Easing-to-Emotion Mapping
Easing curves are not decoration — they convey emotional tone:
- **ease-out** (fast start, slow finish) → Confident entrances, landing with authority
- **ease-in** (slow start, fast finish) → Hesitant exits, departing/fading away
- **ease-in-out** (slow-fast-slow) → Smooth, neutral, professional
- **spring** (overshoot + settle) → Playful, energetic, informal
- **linear** → Mechanical, technical, intentionally robotic

### Duration System
| Category | Duration | Use |
|----------|----------|-----|
| Instant | 0–100ms | Button feedback, cursor state |
| Fast | 200–300ms | Slide transitions, element enters |
| Medium | 400–600ms | Content reveals, staged builds |
| Slow | 800–1200ms | Dramatic reveals, cinematic moments |

### Transition Patterns
- **Slide-to-slide**: crossfade (300ms) for neutral; slide-left (400ms) for forward; zoom-in (500ms) for focus
- **Element build-in**: fade-up (300ms, stagger 50ms) for bullets; scale-up (400ms) for images; typewriter (per-char) for code
- **Section transitions**: hold black (800ms) for dramatic pause; wipe (600ms) for topic change

## 12 Presets — Design Rationale

### Dark Presets — Keynotes, Tech Talks, Dramatic Presentations
| Preset | Personality | Best For | Easing |
|--------|------------|----------|--------|
| **Bold Signal** | Confident, corporate-bold | Product launches, quarterly reviews | ease-out |
| **Electric Studio** | Neon-tinged, energetic | Creative studios, design talks | spring |
| **Creative Voltage** | High-contrast, dramatic | Startup pitches, big announcements | ease-out |
| **Dark Botanical** | Moody, organic, refined | Luxury brands, art presentations | ease-in-out |

### Light Presets — Workshops, Academic, Collaborative
| Preset | Personality | Best For | Easing |
|--------|------------|----------|--------|
| **Notebook Tabs** | Warm, approachable, sketchy | Workshops, team retrospectives | spring |
| **Pastel Geometry** | Soft, structured, friendly | Education, onboarding | ease-in-out |
| **Split Pastel** | Clean, two-tone, modern | Reports, status updates | ease-out |
| **Vintage Editorial** | Classic, typographic, ink | Academic talks, literature reviews | ease-in-out |

### Specialty Presets — Specific Aesthetics
| Preset | Personality | Best For | Easing |
|--------|------------|----------|--------|
| **Neon Cyber** | Retro-future, synthwave | Gaming, cybersecurity, hacker culture | spring |
| **Terminal Green** | Monospace, hacker chic | Dev talks, CLI demos, security talks | linear |
| **Swiss Modern** | Grid-precise, Helvetica soul | Design critiques, architecture | ease-out |
| **Paper & Ink** | Minimalist, woodtype, zen | Poetry readings, philosophy, art shows | ease-in-out |

Each preset defines: color scheme, font pairing, animation easing, slide transitions, and decorative patterns.

## Design-First Workflow

### Phase 1: INSPIRE
```bash
# Get complete creative brief for your style + slides format
bun scripts/inspire.ts --style <slug>

# Or via unified CLI
bun cli/creative.ts inspire --style <slug> --format slides
```
**Read before designing:**
- `_creative-shared/anti-slop.md` — Universal quality gates (ALWAYS)
- `styles/{era}/{slug}.md` — Style's Design DNA, palette, anti-slop rules
- Style-to-format matrix: find the **Slides** column for your style

### Phase 2: DESIGN
Make these 6 decisions before writing any HTML:
1. **Narrative arc** — What is the story? Opening hook → tension → resolution → CTA
2. **Slide count & types** — Map each beat to a slide type (title, content, image, quote, data, closing)
3. **Transition strategy** — Which easing matches the tone? (ease-out for authority, spring for playful)
4. **Type hierarchy** — Exact sizes for hero / heading / body / caption
5. **Color strategy** — Dominant (60%) + secondary (30%) + accent (10%) from style palette
6. **Build-in plan** — Which slides need staged reveals? (bullets, diagrams, comparisons)

### Phase 3: BUILD
```bash
# Scaffold project with preset
bun scripts/scaffold.ts ./deck --preset bold-signal --title "Quarterly Review"

# Or with art style override
bun scripts/scaffold.ts ./deck --style art-deco --title-zh "融资路演"

# Live preview with keyboard navigation
bun cli/creative.ts build --serve
```
After scaffolding, REPLACE all placeholder content with real slides. The scaffold is structure, not finished work.

### Phase 4: QA
```bash
bun scripts/qa.ts ./deck
# Checks: content overflow, density per slide, contrast ratios, animation timing
```
Manual checklist:
- [ ] One idea per slide — each slide passes the tweet test
- [ ] No slide exceeds content limits (6 bullets, 40 words, 1 image)
- [ ] Hero text is readable from 3m away (≥48px, high contrast)
- [ ] Transitions reinforce narrative (not random or decorative)
- [ ] Keyboard navigation works: arrow keys, Escape for overview
- [ ] Speaker notes exist for every content slide
- [ ] First and last slides are strong (hook + memorable close)

## Required Reading

| When | File | What to Extract |
|------|------|-----------------|
| Always | `_creative-shared/anti-slop.md` | All rules — never violate |
| Always | `reference/slide-design.md` | CSS layout patterns, transition code, keyboard nav |
| Style specified | `styles/{era}/{slug}.md` | Design DNA → slide composition strategy |
| Style specified | `knowledge/workflows/style-to-format-matrix.md` | **Slides** column for your style |
| Motion | `knowledge/principles/motion-principles.md` | Easing curves, duration system, choreography |
| Color | `knowledge/principles/color-theory.md` | 60-30-10 rule, palette construction |
| Typography | `knowledge/principles/typography.md` | Type scale, CJK rules, screen readability |
| CSS effects | `knowledge/techniques/css-effects.md` | Textures, patterns, visual effects |

## Gotchas

1. **Slides are 16:9 aspect ratio** — Do not mix with 4:3 content. If retrofitting old 4:3 slides, redesign layouts; do not just pad with black bars.
2. **Content overflow is invisible** — Unlike print (where overflow is lost), slide overflow hides below the fold. Set `overflow: hidden` on each `.slide` and test with QA.
3. **Animation easing varies by preset** — Do not use `ease-in` (hesitant) for element entrances; it feels broken. Use `ease-out` (confident) for entrances, `ease-in` for exits.
4. **Self-contained means font CDN** — Fonts load via Google Fonts CDN. First load needs internet. For offline presentations, inline fonts as base64 or use system fonts.
5. **Slidev requires Node 18+** — Installs ~200MB deps on first run. Use HTML engine for lightweight decks.
6. **Motion Canvas needs TypeScript** — Plain JS is not supported for programmatic animations.
7. **PPTX export is lossy** — Custom CSS, animations, and fonts degrade. Prefer PDF or HTML for sharing.
8. **Dark slides ≠ just dark background** — Dark presets need careful contrast management. White text on dark gray (#333) is low contrast. Use near-white (#F0F0F0+) on near-black (#1A1A1A-).
9. **Speaker notes are invisible by design** — They only appear in presenter mode (press P or use `?presenter`). Do not put critical audience-facing content in notes.
10. **Stagger delays compound** — 10 bullets with 100ms stagger = 1s total, which feels slow. Keep stagger under 50ms for lists, or cap total build time at 600ms.
11. **Mobile viewing exists** — Conference attendees screenshot slides. Ensure text is readable even at phone resolution. Test at 375px width.
12. **Video embeds fail offline** — YouTube/Vimeo iframes need internet. For offline, convert to local .mp4 and use `<video>` tag.

## Composability

- Deck → animated video: `creative motion from-slides --dist ./dist --output talk.mp4`
- Deck → PDF handout: `creative slides export --format pdf`
- Design tokens → reuse in poster or handbook via brand-tokens
- Embed generative art sketches as slide backgrounds
- Single slide → social card (crop and export at 1080x1080)

## Engines

| Engine | Stack | Best For |
|--------|-------|----------|
| `html` | Single HTML file (default) | Self-contained, no build step, universal |
| `slidev` | Vue + Markdown | Dev talks, code-heavy presentations, live coding |
| `motion-canvas` | TypeScript | Programmatic animations, math visualizations |

## CLI Quick Reference

```bash
CLI=cli/creative.ts

# Scaffold deck
bun $CLI slides new ./deck --preset bold-signal --title "Quarterly Review"
bun $CLI slides new ./pitch --preset swiss-modern --title-zh "融资路演"

# Build and preview
bun $CLI build --serve

# Export
bun $CLI slides export --format pdf     # Static PDF (default)
bun $CLI slides export --format mp4     # Video via Puppeteer + ffmpeg
bun $CLI slides export --format pptx    # PowerPoint (lossy conversion)

# Knowledge commands (use before designing)
bun $CLI inspire --style art-deco --format slides
bun $CLI palette --style art-deco
bun $CLI anti-slop --style art-deco
bun $CLI techniques --style art-deco --format slides
```

| Option | Values | Default |
|--------|--------|---------|
| `--preset` | 12 preset slugs (bold-signal, swiss-modern, etc.) | bold-signal |
| `--style` | Any of 54 art style slugs (overrides preset) | — |
| `--title` | Presentation title (English) | — |
| `--title-zh` | Chinese title | — |
| `--engine` | html, slidev, motion-canvas | html |
