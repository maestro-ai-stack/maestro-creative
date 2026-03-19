---
name: creative-infographic
description: |
  D3.js data visualization poster/infographic generation (3 layouts, 54 styles). Triggers: 信息图, infographic, 数据可视化, data visualization, data viz, 图表海报, chart poster.
  Do NOT use for: generative art without data → creative-generative-art, slide decks → creative-slides.
  Part of maestro-creative toolkit. CLI: creative infographic {command}.
---

# maestro-creative · Infographic

**CLI**: `node ./cli/creative.js infographic {command}`
**Styles**: 54 art styles via `--style <slug>`. See `_creative-shared/style-system.md`.

## When to Use

- Data-driven visual posters (statistics, comparisons, timelines)
- D3.js-powered charts with editorial design quality
- Print or web infographic output
- Style-driven data visualization (e.g., pop-art chart, bauhaus diagram)

## When NOT to Use

- Algorithmic art without data → `creative-generative-art`
- Interactive dashboards → use a BI tool or custom D3 app
- Simple charts in slides → `creative-slides` with embedded chart

## Quick Reference

```bash
CLI=./cli/creative.js

node $CLI infographic new ./viz --layout vertical --style pop-art --size poster
node $CLI infographic new ./stats --layout dashboard --style swiss-modern --size A4
node $CLI build --serve
node $CLI pdf --open
```

## 3 Layouts

| Layout | Structure | Best For |
|--------|-----------|----------|
| vertical | Top-to-bottom scrolling sections | Timelines, step-by-step |
| horizontal | Left-to-right flow | Comparison, before/after |
| dashboard | Grid of chart panels | Multi-metric overview |

## Key Options

| Option | Values | Default |
|--------|--------|---------|
| `--layout` | vertical, horizontal, dashboard | vertical |
| `--style` | Any of 54 art style slugs | — |
| `--size` | poster, A4, A3, custom WxH | poster |

## Workflow

1. `infographic new` scaffolds: D3.js charts, data JSON, style CSS, HTML layout
2. Edit data in JSON files
3. Customize chart types and arrangement
4. `build --serve` for live preview
5. `pdf` for print export

## Chart Types Available

Bar, grouped bar, stacked bar, line, area, pie/donut, scatter, treemap, sunburst,
sankey, force-directed graph, geographic choropleth, timeline.

## Composability

- Export as static image for handbook pages
- Animate charts via `creative-motion` for video presentation
- Combine with generative-art backgrounds

## Layouts

| Layout | Stack | Best For |
|--------|-------|----------|
| `default` | D3 vertical poster | Top-to-bottom data narrative, timelines |
| `scroll-story` | Scrollama + D3 narrative | Scrollytelling, step-triggered chart transitions |
| `dashboard` | Grid of chart panels | Multi-metric overview, KPI dashboards |

## Chart Subcommand

Scaffold a single chart component:

```bash
node $CLI infographic chart <type> <dir>
```

| Type | D3 Module | Notes |
|------|-----------|-------|
| `bar` | d3-scale, d3-axis | Vertical/horizontal, grouped, stacked |
| `radial` | d3-arc | Donut, gauge, radial bar |
| `treemap` | d3-hierarchy | Nested categories, area-proportional |
| `sankey` | d3-sankey | Flow/alluvial diagrams |
| `choropleth` | d3-geo | Geographic data, needs TopoJSON |
| `line` | d3-shape | Time series, multi-line |
| `area` | d3-shape | Stacked area, stream graph |
| `scatter` | d3-scale | Correlation, bubble chart variant |

## Gotchas

- Data must be in JSON format — CSV needs pre-processing.
- D3.js v7 is the charting library — do not import v6 or earlier.
- Print infographics: ensure all SVG text uses embedded fonts, not system fonts.
- Color accessibility: D3 color schemes must pass contrast checks. Run `qa`.
- Large datasets (>1000 points): simplify or aggregate before visualization.
- Scrollama requires IntersectionObserver polyfill for Safari <14.
- D3 selections don't work inside React — use Visx instead for React projects.
