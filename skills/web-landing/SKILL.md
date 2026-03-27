---
name: creative-web-landing
description: |
  Vite-powered landing page / single-page website generation. Triggers: 着陆页, landing page, 官网, web page, 网站, website, single page site, launch page.
  Do NOT use for: print output → creative-handbook/poster, presentations → creative-slides.
  Part of maestro-creative toolkit. CLI: creative web {command}.
---

# Web Landing — Design Intelligence

> Design foundation: [Impeccable](~/.claude/skills/frontend-design/SKILL.md) aesthetic system.
> Style system: 54 art styles via [style-system.md](../_creative-shared/style-system.md).

## Design Philosophy

A landing page is a **conversion machine wrapped in visual storytelling**. Unlike a poster (one glance) or handbook (sequential pages), a landing page unfolds through scroll — the viewer controls the pace. These 5 principles separate Awwwards-caliber pages from generic templates:

1. **Conversion hierarchy** — Hero → Value Prop → Social Proof → CTA. Every section exists to move the viewer toward action. If a section doesn't advance this arc, remove it. The page is a funnel, not a gallery.

2. **Scroll rhythm** — Alternate between dense (feature grids, galleries) and sparse (hero, breathing space, testimonials) sections. Never stack two dense sections back-to-back. The scroll should feel like music — tension and release.

3. **Motion as narrative** — Scroll-triggered animations reveal content in reading order. Parallax creates depth. But motion serves story, not spectacle. If you remove all animations and the page still communicates, the motion was additive. If it falls apart, the motion was structural — that's wrong.

4. **Progressive enhancement** — Core content works without JS. Animations enhance but aren't required. Preloaders gate heavy assets (Three.js, video, frame sequences) so above-the-fold renders instantly.

5. **Style drives interaction** — An Art Deco page uses geometric, angular transitions. An Ink Wash page uses dissolve reveals and flowing motion. A Brutalist page uses jarring cuts and raw scrolling. Style determines HOW things move, not just how they look. Read the style-to-format matrix before choosing animation patterns.

## Format Rules

### Viewport & Responsive

| Breakpoint | Width | Columns | Notes |
|-----------|-------|---------|-------|
| Mobile | < 640px | 1 | Stack everything, 16px gutter |
| Tablet | 640–1024px | 2 | Gallery shifts to 2-col |
| Desktop | 1024–1440px | 3–4 | Full layout |
| Wide | > 1440px | 4 | max-width: 1440px centered |

- Use `clamp()` for fluid typography: `clamp(2rem, 5vw, 4.5rem)` for hero, `clamp(1rem, 1.2vw, 1.25rem)` for body
- Never use fixed `px` for font sizes — viewport units with clamp boundaries
- Container queries (`@container`) for component-level responsiveness
- Prefer `dvh` (dynamic viewport height) over `vh` to handle mobile browser chrome

### Typography Scale (Screen)
| Role | Size | Weight | Usage |
|------|------|--------|-------|
| Hero title | clamp(2.5rem, 6vw, 5rem) | Bold/Black | First viewport, one statement |
| Section heading | clamp(1.5rem, 3vw, 2.5rem) | Semibold | Section entry |
| Body | clamp(1rem, 1.2vw, 1.25rem) | Regular | Paragraph text |
| Caption | 0.875rem | Regular/Light | Credits, metadata |
| Label/Tag | 0.75rem | Medium uppercase | Navigation, badges |

CJK: hero clamp(2rem, 5vw, 4rem). ZH/EN ratio: 0.91. Always set `lang="zh"` for correct line-breaking.

### Performance Budgets
| Metric | Target | Measurement |
|--------|--------|-------------|
| LCP | < 2.5s | Largest Contentful Paint (hero image/video) |
| CLS | < 0.1 | Cumulative Layout Shift |
| FID | < 100ms | First Input Delay |
| Total JS | < 200KB gzipped | Excluding Three.js (tree-shake) |
| Hero image | < 300KB | WebP/AVIF, lazy-load below fold |
| Video | 2–5MB | 10–15s at 720p, WebM + MP4 fallback |

## Section Architecture

The scroll sequence is a narrative arc. Each section has a purpose, density level, and spatial rhythm.

| Section | Purpose | Density | Typical Height | Animation |
|---------|---------|---------|---------------|-----------|
| Hero | First impression + primary CTA | Low (image/video dominant) | 100dvh | Parallax, scale on scroll |
| Features | What it does — value propositions | Medium (3–4 col grid) | auto | Stagger fade-in |
| About | Who/why — narrative credibility | Low (text + single image) | 60–80dvh | Slide-in on scroll |
| Gallery | Show don't tell — visual evidence | Medium-high (masonry/grid) | auto | Reveal on intersection |
| Testimonials | Social proof — others trust this | Low (single quote, avatar) | 50dvh | Crossfade carousel |
| CTA | Close the deal — final conversion | Low (one button, one line) | 50–70dvh | Subtle pulse on button |
| Footer | Links, credits, legal | Medium (multi-column) | auto | None (static) |

**Rhythm rules:**
- Hero is ALWAYS full viewport (100dvh). No exceptions.
- Never place Features directly after Gallery (both medium+ density)
- CTA section should have maximum whitespace — isolation creates urgency
- Footer is NOT a CTA. Don't put conversion buttons in the footer.

## Animation Presets

10 presets, each with a design rationale and technical stack.

| Preset | Stack | Design Rationale | Best For |
|--------|-------|------------------|----------|
| `default` | Vite + AOS | Lightweight, standard reveal animations. Good enough for 80% of pages. | Product launches, announcements |
| `scroll-story` | GSAP + Lenis | Narrative scrolling with pinned sections, horizontal slides. Cinematic pacing. | Brand stories, case studies |
| `3d-hero` | Three.js | Particle fields, bloom effects, scroll-reactive 3D. Tech-forward impression. | SaaS, developer tools |
| `editorial` | CSS scroll-driven | Zero JS animation deps. Native CSS `animation-timeline: scroll()`. Magazine feel. | Content-heavy, lightweight sites |
| `shader-hero` | WebGL GLSL | Organic blobs, noise distortion, Fresnel glow. Artistic, non-standard. | Creative agencies, art projects |
| `video-hero` | `<video>` + GSAP | Emotional impact through motion footage. Parallax scroll on video. | Lifestyle brands, events |
| `frame-sequence` | Canvas + GSAP | Apple-style scroll-driven image sequence. Product rotating/assembling. | Hardware, physical products |
| `kinetic-type` | Variable font + scroll | Font weight 100→900 on scroll, per-line stagger. Typography IS the hero. | Branding, creative studios |
| `video-knockout` | WebGL GLSL + text | Flowing shader colors behind knockout text. Bold visual statement. | Campaign pages, launches |
| `awwwards-full` | Lenis + GSAP + Three.js + video | Premium showcase: preloader, custom cursor, all techniques. Heavy but stunning. | Portfolio, agency showcase |

Usage: `creative web new <dir> --preset scroll-story --style <slug>`

## Design-First Workflow

### Phase 1: INSPIRE
```bash
# Get creative brief for your style + web format
bun scripts/inspire.ts --style <slug>

# Or via unified CLI
bun cli/creative.ts inspire --style <slug> --format web
```
**Read before designing:**
- `_creative-shared/anti-slop.md` — Universal quality gates (ALWAYS)
- `styles/{era}/{slug}.md` — Style's Design DNA, palette, anti-slop rules
- Style-to-format matrix: find the **Web Landing** column for your style

### Phase 2: DESIGN
Make these 6 decisions before writing any code:
1. **Preset** — Which animation stack? Match to content type and brand tone.
2. **Section sequence** — List sections in order. Check density alternation.
3. **Hero strategy** — Image, video, shader, text-only, or 3D? This sets the entire tone.
4. **Color strategy** — Dominant (60%) + secondary (30%) + accent (10%) from style palette.
5. **Typography pairing** — Display font for hero + body font for content. Max 2 families.
6. **Motion vocabulary** — What easing? What direction? Style-consistent. Art Deco = geometric slides. Ink Wash = dissolve fades.

### Phase 3: BUILD
```bash
# Scaffold project with style + preset
bun scripts/scaffold.ts ./site --style art-deco --preset scroll-story --title "Launch"

# Or via unified CLI
bun cli/creative.ts web new ./site --style art-deco --preset scroll-story --title "Launch"
```
After scaffolding, REPLACE all placeholder content with real design. The scaffold is structure, not finished work.

### Phase 4: QA
```bash
bun scripts/qa.ts ./site
# Checks: Lighthouse metrics, responsive snapshots, animation performance
```
Manual checklist:
- [ ] Hero loads in < 2.5s (LCP)
- [ ] No layout shift during animation (CLS < 0.1)
- [ ] All sections readable without JS enabled
- [ ] Mobile: all text legible, all touch targets > 44px
- [ ] Scroll rhythm: no two dense sections adjacent
- [ ] Color contrast: 4.5:1 for body text, 3:1 for large text

## Required Reading

| When | File | What to Extract |
|------|------|-----------------|
| Always | `_creative-shared/anti-slop.md` | All rules — never violate |
| Always | `reference/web-composition.md` | CSS hero patterns, responsive strategy, scroll patterns |
| Always | `reference/advanced-animation.md` | Copy-paste animation code for all presets |
| Style specified | `styles/{era}/{slug}.md` | Design DNA → hero strategy, motion vocabulary |
| Style specified | `knowledge/workflows/style-to-format-matrix.md` | **Web Landing** column for your style |
| Animation | `knowledge/techniques/css-effects.md` | Scroll-driven CSS, parallax, reveals |
| Typography | `knowledge/principles/typography.md` | Type scale, CJK rules, variable fonts |
| Color | `knowledge/principles/color-theory.md` | 60-30-10 rule, palette construction |
| Performance | `knowledge/principles/performance.md` | Lighthouse, lazy loading, code splitting |

## Gotchas

### Responsive & Layout
1. **`vh` lies on mobile** — Mobile browser chrome (address bar, toolbar) makes `100vh` taller than the visible area. Use `100dvh` (dynamic viewport height) or `100svh` (small viewport height). Fallback: `height: 100vh; height: 100dvh;`.
2. **`clamp()` needs a fluid middle** — `clamp(1rem, 2vw + 0.5rem, 2rem)` is correct. `clamp(1rem, 2rem, 3rem)` is static and defeats the purpose.
3. **CJK text needs `lang="zh"`** — Without it, line-breaking uses Latin rules. Chinese text wraps mid-word. Always set the attribute for correct segmentation.
4. **Google Fonts loaded via CDN** — Ensure font import URL matches the style definition. Missing fonts cause layout shift.

### Animation & Scroll
5. **Lenis conflicts with native `scroll-snap`** — Disable `scroll-snap-type` when using `scroll-story` preset. They fight for scroll control.
6. **CSS scroll-driven animations need Chrome 115+** — The `editorial` preset includes a polyfill, but test in Safari/Firefox where support is limited.
7. **Scroll-driven video (`vid.currentTime = progress * duration`) has seek lag on H.264** — Frame sequence preset is smoother for scroll-scrubbing. Use frame-sequence for precision, video-hero for ambient background.

### Three.js & WebGL
8. **Three.js requires `--gl=angle` for SSR / headless rendering** in `3d-hero` preset.
9. **GLSL shaders on Three.js r128: no built-in EffectComposer** — Fake bloom with CSS `filter: blur()` on a cloned canvas, or upgrade to r150+ for postprocessing.
10. **Gooey SVG filter: `feColorMatrix values` of `0 0 0 22 -9`** controls the goo threshold — lower = more goo.

### Video
11. **Video hero: always include `muted playsinline`** for autoplay. Without both attributes, iOS Safari blocks autoplay entirely.
12. **Video hero target: 2–5MB for 10–15s at 720p** — Use `-movflags +faststart` for streaming start. WebM first, MP4 fallback.
13. **Frame sequence: preload all images into array, reference `images[idx]`** — Do NOT set `img.src` per frame (causes re-fetch and flicker).

### Typography & Fonts
14. **Variable fonts need `@font-face` with `font-weight: 100 900` range** — Inter variable works from CDN. Without the range declaration, `kinetic-type` weight animation won't work.

### Build & Deploy
15. **`--style` is required** — There is no default theme for web format. Omitting it produces a broken scaffold.
16. **Vite 6.x is the build tool** — Do not mix with Eleventy, Webpack, or other bundlers.
17. **Custom cursor: use `mix-blend-mode: difference` and `cursor: none` on body** — But provide a fallback for touch devices where custom cursors are meaningless.

## Composability

- Web hero → poster: extract hero section as a print-ready poster
- Web page → motion video: `creative motion from-web --dist ./dist`
- Web design tokens → reuse in handbook or slides
- Brand system → web landing: tokens flow from `creative brand` into web scaffold

## CLI Quick Reference

```bash
CLI=cli/creative.ts

# Scaffold landing page
bun $CLI web new ./site --style art-deco --title "Launch" --title-zh "发布"

# Scaffold with preset
bun $CLI web new ./site --style wabi-sabi --preset scroll-story --title "Portfolio"

# Build and preview (Vite dev server with HMR)
bun $CLI build --serve

# Production build
bun $CLI build

# Knowledge commands (use before designing)
bun $CLI inspire --style art-deco --format web
bun $CLI palette --style art-deco
bun $CLI anti-slop --style art-deco
bun $CLI techniques --style art-deco --format web
```

| Option | Values | Default |
|--------|--------|---------|
| `--style` | Any of 54 art style slugs | — (required) |
| `--preset` | default, scroll-story, 3d-hero, editorial, shader-hero, video-hero, frame-sequence, kinetic-type, video-knockout, awwwards-full | default |
| `--title` | Page title (English) | — |
| `--title-zh` | Page title (Chinese) | — |
