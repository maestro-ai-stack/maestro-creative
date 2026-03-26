---
name: creative-web-landing
description: |
  Vite-powered landing page / single-page website generation. Triggers: 着陆页, landing page, 官网, web page, 网站, website, single page site, launch page.
  Do NOT use for: print output → creative-handbook/poster, presentations → creative-slides.
  Part of maestro-creative toolkit. CLI: creative web {command}.
---

# maestro-creative · Web Landing Page

**CLI**: `bun cli/creative.ts web {command}`
**Styles**: 54 art styles via `--style <slug>`. See `_creative-shared/style-system.md`.

## When to Use

- Product launch pages, event pages, portfolio sites
- Single-page scrolling websites with sections
- Art-style-driven visual design (any of 54 styles)
- Bilingual CJK+Latin content
- Vite-based for fast development and HMR

## When NOT to Use

- Multi-page application → use a full framework (Next.js, Nuxt)
- Print materials → `creative-handbook` or `creative-poster`
- Data visualization → `creative-infographic`
- Animated video output → `creative-motion`

## Quick Reference

```bash
CLI=cli/creative.ts

bun $CLI web new ./site --style art-deco --title "Launch" --title-zh "发布"
bun $CLI web new ./portfolio --style wabi-sabi --title "Portfolio"
bun $CLI build --serve
```

## Presets

| Preset | Stack | Best For |
|--------|-------|----------|
| `default` | Vite + AOS | Standard landing pages, product launches |
| `scroll-story` | GSAP ScrollTrigger + Lenis smooth scroll | Pinned hero, horizontal gallery, narrative scrolling |
| `3d-hero` | Three.js hero section | Particles, bloom, scroll-fade 3D scenes |
| `editorial` | CSS scroll-driven animations | Zero JS deps, magazine parallax, lightweight |
| `shader-hero` | Three.js ShaderMaterial + Fresnel + noise | Distorted sphere/blob with mouse interaction, rim glow |
| `video-hero` | `<video>` autoplay + GSAP parallax | Full-bleed background video with scroll zoom/pan |
| `frame-sequence` | Canvas + GSAP ScrollTrigger | Apple-style scroll-driven image sequence (120+ JPGs) |
| `kinetic-type` | Variable font `wght` axis + scroll | Font weight 100→900 on scroll, per-line stagger |
| `video-knockout` | WebGL GLSL noise shader + text stroke | Flowing shader colors behind knockout text |
| `awwwards-full` | All of above: Lenis + GSAP + Three.js + video | Full premium landing page with preloader, cursor, 8+ sections |

Usage: `creative web new <dir> --preset scroll-story --style <slug>`

### Advanced Animation Reference
See `reference/advanced-animation.md` for copy-paste code patterns for all presets above.
Demo: `~/maestro/travel/pages/bold_v3.html` (9 sections, all techniques integrated).

## Key Options

| Option | Values | Default |
|--------|--------|---------|
| `--style` | Any of 54 art style slugs | — (required) |
| `--title` | Page title (English) | — |
| `--title-zh` | Page title (Chinese) | — |

## Workflow

1. `web new` scaffolds: Vite config, index.html, style CSS from art style, sections
2. Edit section content in HTML
3. `build --serve` for Vite dev server with HMR
4. Build for production: `vite build`

## Sections (typical landing page)

- Hero: full-viewport with title, subtitle, CTA
- Features: 3–4 column grid with icons
- About: narrative block with image
- Gallery: masonry or grid image showcase
- Contact/CTA: final call-to-action section
- Footer: links, credits, social

## Composability

- Extract hero section as a poster design
- Convert page walkthrough to video: `creative motion from-poster`
- Share brand-tokens across web + print formats

## Gotchas

- `--style` is required — there is no default theme for web format.
- Vite 6.x is the build tool — do not mix with Eleventy config.
- Responsive by default (fluid typography, container queries).
- Google Fonts loaded via CDN — ensure font import URL from style definition.
- CJK text needs explicit `lang="zh"` attributes for correct line-breaking.
- Lenis conflicts with native `scroll-snap` — disable snap when using `scroll-story` preset.
- Three.js requires `--gl=angle` for SSR / headless rendering in `3d-hero` preset.
- CSS scroll-driven animations need Chrome 115+ (polyfill included in `editorial` preset).
- Video hero: always include `muted playsinline` for autoplay. Use `<source>` with WebM first, MP4 fallback.
- Video hero target size: 2-5MB for 10-15s at 720p. Use `-movflags +faststart` for streaming.
- Frame sequence: preload all images into array, reference `images[idx]` — do NOT set `img.src` per frame (causes re-fetch).
- Scroll-driven video (`vid.currentTime = progress * duration`) has seek lag on H.264 — frame sequence is smoother.
- Variable fonts: need `@font-face` with `font-weight: 100 900` range. Inter variable works from CDN.
- GLSL shaders on Three.js r128: no built-in EffectComposer. Fake bloom with CSS `filter: blur()` or upgrade to r150+.
- Gooey SVG filter: `feColorMatrix values` of `0 0 0 22 -9` controls the goo threshold — lower = more goo.
- Custom cursor: use `mix-blend-mode: difference` and `cursor: none` on body.
