---
name: creative-web-landing
description: |
  Vite-powered landing page / single-page website generation. Triggers: 着陆页, landing page, 官网, web page, 网站, website, single page site, launch page.
  Do NOT use for: print output → creative-handbook/poster, presentations → creative-slides.
  Part of maestro-creative toolkit. CLI: creative web {command}.
---

# maestro-creative · Web Landing Page

**CLI**: `node ./cli/creative.js web {command}`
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
CLI=./cli/creative.js

node $CLI web new ./site --style art-deco --title "Launch" --title-zh "发布"
node $CLI web new ./portfolio --style wabi-sabi --title "Portfolio"
node $CLI build --serve
```

## Presets

| Preset | Stack | Best For |
|--------|-------|----------|
| `default` | Vite + AOS | Standard landing pages, product launches |
| `scroll-story` | GSAP ScrollTrigger + Lenis smooth scroll | Pinned hero, horizontal gallery, narrative scrolling |
| `3d-hero` | Three.js hero section | Particles, bloom, scroll-fade 3D scenes |
| `editorial` | CSS scroll-driven animations | Zero JS deps, magazine parallax, lightweight |

Usage: `creative web new <dir> --preset scroll-story --style <slug>`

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
