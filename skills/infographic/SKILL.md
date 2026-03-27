---
name: creative-infographic
description: |
  D3.js data visualization poster/infographic generation (3 layouts, 54 styles). Triggers: 信息图, infographic, 数据可视化, data visualization, data viz, 图表海报, chart poster.
  Do NOT use for: generative art without data → creative-generative-art, slide decks → creative-slides.
  Part of maestro-creative toolkit. CLI: creative infographic {command}.
---

# Infographic — Design Intelligence

> Design foundation: [Impeccable](~/.claude/skills/frontend-design/SKILL.md) aesthetic system.
> Style system: 54 art styles via [style-system.md](../_creative-shared/style-system.md).

## Design Philosophy

An infographic exists to make data comprehensible (understandable). Unlike generative art (aesthetics-first) or posters (message-first), infographics are DATA-first. Beauty serves understanding. These 5 principles separate insight from chart junk:

1. **Data-ink ratio** — Every pixel must encode data or aid comprehension (Tufte's core principle). Remove gridlines, 3D effects, decorative gradients, redundant labels. If removing an element loses zero information, remove it. The goal: maximize the share of ink that represents data.

2. **Chart type follows data shape** — The data's structure dictates the chart. Categorical comparison → bar. Temporal trend → line. Part-of-whole → donut/treemap. Hierarchical → sunburst. Flow → sankey. NEVER choose a chart type for aesthetics alone. See the selection guide below.

3. **Color is functional, not decorative** — Color encodes data categories, not beauty. One hue per category, consistent across all charts. Accent color only for emphasis (callout, annotation). Grey for secondary/context data. A beautiful palette that confuses the data is a failure.

4. **Accessibility first** — 8% of men have color vision deficiency. Every color-encoded distinction must also work via: pattern fills, direct labels, or brightness contrast. Use colorblind-safe palettes (see reference). Add ARIA labels for screen readers. Never rely on color alone.

5. **Style respects data** — An Art Deco sunburst chart works brilliantly. A Bauhaus bar chart with strict grid is powerful. But data legibility (readability of data values) ALWAYS trumps style. If style decorations obscure axis labels or data points, the style loses. Style enhances the frame, typography, and non-data elements.

## Format Rules

### 3 Layouts
| Layout | Structure | Best For |
|--------|-----------|----------|
| vertical | Top-to-bottom narrative sections | Timelines, step-by-step stories, single-metric deep dives |
| horizontal | Left-to-right comparison flow | Before/after, A vs B, process flow |
| dashboard | Grid of chart panels | Multi-metric overview, KPI summary |

### Dimensions
| Target | Width | Height | Notes |
|--------|-------|--------|-------|
| Poster (print) | 594mm | 841mm (A1) | Large format data poster |
| A3 (print) | 297mm | 420mm | Standard infographic print |
| A4 (print) | 210mm | 297mm | Report-style, compact |
| Screen (HD) | 1920px | variable | Scrollable web infographic |
| Social (square) | 1080px | 1080px | Instagram, carousel |
| Dashboard | 1920px | 1080px | Fixed viewport, no scroll |

### Typography for Data
| Role | Size | Weight | Usage |
|------|------|--------|-------|
| Headline | 36–60pt | Bold | Infographic title |
| Section title | 20–28pt | Semibold | Chart group label |
| Chart title | 14–18pt | Medium | Individual chart label |
| Axis label | 10–12pt | Regular | Axis text, tick labels |
| Data label | 9–11pt | Medium | Direct label on chart elements |
| Annotation | 9–11pt | Regular/Italic | Callout, insight note |
| Source line | 7–9pt | Light | Data source attribution |

CJK: reduce all by ~10%. Axis labels minimum 10pt — smaller is unreadable in print.

## Chart Type Selection Guide

| Data Shape | Recommended Charts | Avoid |
|------------|-------------------|-------|
| Categorical comparison | Bar, grouped bar, lollipop | Pie (hard to compare), radar (distorts) |
| Temporal trend | Line, area, sparkline | Bar (unless discrete periods only) |
| Part-of-whole | Donut, treemap, stacked bar | Pie with >5 slices (unreadable) |
| Hierarchical | Treemap, sunburst, icicle | Force graph (hard to read values) |
| Relationship/correlation | Scatter, bubble, heatmap | 3D charts (distort perception) |
| Flow/process | Sankey, alluvial | Circular flow (confusing directionality) |
| Geographic | Choropleth, bubble map, cartogram | 3D globe (distorts area at poles) |
| Distribution | Histogram, box plot, violin, bee swarm | Bar chart (loses distribution shape) |
| Ranking | Horizontal bar, slope chart, bump chart | Pie (no rank encoding) |
| Small multiples | Repeated sparklines, mini charts | Single overloaded chart |

### 13 Chart Types Available

| Type | D3 Module | Data Shape | Key Decision |
|------|-----------|------------|-------------|
| bar | d3-scale, d3-axis | categorical | Vertical (few cats) or horizontal (many/long labels) |
| grouped-bar | d3-scale | multi-category | ≤4 groups per category, else use small multiples |
| stacked-bar | d3-scale | part-of-whole + categorical | Normalize (%) or absolute values |
| line | d3-shape | temporal | Single or multi-line, annotate key events |
| area | d3-shape | temporal + magnitude | Stacked or overlapping, opacity matters |
| donut | d3-arc | part-of-whole | ≤6 slices, always label directly |
| scatter | d3-scale | correlation | Add regression line if showing relationship |
| bubble | d3-scale | 3 variables | Size encodes third variable, always include legend |
| treemap | d3-hierarchy | hierarchical | Squarified layout, label only large enough cells |
| sunburst | d3-hierarchy | hierarchical + part-of-whole | ≤3 levels deep, label outer ring |
| sankey | d3-sankey | flow | ≤15 nodes, highlight key paths |
| choropleth | d3-geo | geographic | Equal-interval or quantile breaks, include legend |
| heatmap | d3-scale | matrix/correlation | Sequential colormap, label axes clearly |

## Style-to-Chart Compatibility

| Style | Best Chart Types | Typography Approach | Decoration Strategy |
|-------|-----------------|--------------------|--------------------|
| Art Deco | Sunburst, radial bar, donut | Geometric sans-serif, gold labels | Radiating grid lines, ornamental frame |
| Swiss Modern | Bar, line, scatter | Helvetica/Inter, strict grid | Minimal — grid IS the style |
| Pop Art | Grouped bar, donut, bubble | Bold, oversized labels | Halftone dots, Ben-Day patterns |
| Bauhaus | Bar, treemap, heatmap | Geometric, primary colors only | Grid lines as design element |
| Minimalism | Line, sparkline, scatter | Light weight, generous spacing | Almost none — data only |
| Ink Wash | Area, flow (sankey) | Serif, muted | Watercolor background texture |
| Brutalism | Bar, heatmap | Monospace, harsh | Raw grid, exposed axis structure |

## Design-First Workflow

### Phase 1: INSPIRE
```bash
# Get creative brief: style DNA + data viz recommendations
bun scripts/inspire.ts --style <slug>

# Or via unified CLI
bun cli/creative.ts inspire --style <slug> --format infographic
```
**Read before designing:**
- `_creative-shared/anti-slop.md` — Universal quality gates (ALWAYS)
- `styles/{era}/{slug}.md` — Style's Design DNA, palette
- Chart type selection guide above — which charts fit your data?
- `reference/chart-design.md` — D3 patterns and colorblind palettes

### Phase 2: DESIGN
Make these 7 decisions before writing any code:
1. **Data shape** — What type of data? (categorical, temporal, hierarchical, geographic, flow)
2. **Chart types** — Which charts for each data story? (Use the selection guide)
3. **Layout** — Vertical narrative, horizontal comparison, or dashboard grid?
4. **Color encoding** — What does each color MEAN? (Category mapping, sequential scale)
5. **Annotation strategy** — Where are the key insights? Direct labels vs callouts?
6. **Style application** — How does the art style enhance the frame without obscuring data?
7. **Dimensions** — Print (mm at DPI) or screen (px)?

### Phase 3: BUILD
```bash
# Scaffold infographic project
bun scripts/scaffold.ts ./viz --layout vertical --style swiss-modern --size A3

# Scaffold individual chart component
bun cli/creative.ts infographic chart bar ./viz/charts/

# Or via unified CLI
bun cli/creative.ts infographic new ./viz --layout dashboard --style pop-art
```
After scaffolding:
- Replace sample data with real data in JSON files
- Adjust chart types and arrangement
- Apply annotation strategy — mark key insights

### Phase 4: QA
```bash
bun scripts/qa.ts ./viz
# Checks: color contrast, font embedding, data-ink ratio, axis legibility
```
Manual checklist:
- [ ] Every chart answers a clear question (no decorative charts)
- [ ] Color encodes data consistently across all charts
- [ ] Colorblind simulation passes (use `reference/chart-design.md` palettes)
- [ ] All text ≥9pt (print) or ≥12px (screen) — axis labels included
- [ ] Direct labels where possible (reduce legend-to-chart eye travel)
- [ ] Source attribution present for all data
- [ ] No 3D effects, no decorative gradients on data elements
- [ ] SVG text uses embedded fonts, not system fonts (print)

## Required Reading

| When | File | What to Extract |
|------|------|-----------------|
| Always | `_creative-shared/anti-slop.md` | All rules — never violate |
| Always | `reference/chart-design.md` | D3 patterns, colorblind palettes, accessibility |
| Style specified | `styles/{era}/{slug}.md` | Design DNA → chart style approach |
| Style specified | `knowledge/workflows/style-to-format-matrix.md` | **Infographic** column for your style |
| Color | `knowledge/principles/color-theory.md` | Functional color encoding for data |
| Typography | `knowledge/principles/typography.md` | Data label sizing, CJK axis text |
| Print | `knowledge/principles/print-rules.md` | SVG font embedding, PDF export |
| CSS effects | `knowledge/techniques/css-effects.md` | Background textures for style framing |

## Gotchas

1. **SVG text + print = missing fonts** — D3 renders text as SVG `<text>` elements. These use system fonts at render time. For print PDF, you MUST either: (a) embed fonts via CSS `@font-face` in the SVG, or (b) convert text to paths with `text-to-path`. Without this, PDF shows fallback fonts.

2. **D3.js v7 — import syntax changed** — Use `import * as d3 from 'd3'` or tree-shake: `import { scaleLinear } from 'd3-scale'`. Do NOT use `<script src="d3.v6.js">` — v6 APIs differ (`.join()` behavior, `.merge()` removal).

3. **Color accessibility is non-negotiable** — Run every palette through a CVD (color vision deficiency) simulator. The `reference/chart-design.md` provides pre-tested palettes. D3's `d3-scale-chromatic` has colorblind-safe options: `interpolateViridis`, `schemeTableau10`.

4. **Pie charts are almost always wrong** — Humans poorly estimate angles. Use donut (≤6 slices with direct labels) or horizontal bar instead. If stakeholders demand pie, add percentage labels ON each slice.

5. **Large datasets (>1000 points) break SVG** — SVG DOM nodes are expensive. For scatter plots with >1000 points, use Canvas rendering (`d3.select('canvas')` + manual draw) or aggregate/sample data. For choropleths, simplify TopoJSON geometry.

6. **Axis labels get clipped (truncated)** — D3 auto-generates ticks but doesn't check overflow. Long category names on x-axis: rotate 45 degrees or switch to horizontal bar. Date labels: format to shortest unambiguous form (`Jan '24`, not `January 2024`).

7. **Scrollama + Safari <14** — Scroll-triggered chart transitions need IntersectionObserver polyfill for older Safari. Test on Safari before shipping scroll-story layout.

8. **D3 selections inside React = broken** — D3's `.select()` fights React's virtual DOM. For React projects, use Visx (Airbnb's React + D3 library) or render SVG with React and use only D3's math utilities (`d3-scale`, `d3-shape`).

9. **Data must be JSON** — D3's `d3.csv()` auto-parses CSV but returns strings. Always coerce (force type conversion on) numeric columns: `d.value = +d.value`. Or pre-process to JSON where types are explicit.

10. **Dashboard layout alignment** — Multiple charts in a grid must share axis scales when comparing the same metric. Use a shared `d3.scaleLinear()` across charts. Mismatched y-axes make comparison impossible.

## Composability

- Infographic → handbook pages: export as SVG/PNG for chapter data pages
- Infographic → animated: pipe charts to `creative-motion` for animated reveals
- Infographic → slides: extract individual charts as slide content
- Infographic + generative-art: layer data charts over generative backgrounds

## CLI Quick Reference

```bash
CLI=cli/creative.ts

# Scaffold infographic project
bun $CLI infographic new ./viz --layout vertical --style pop-art --size poster
bun $CLI infographic new ./stats --layout dashboard --style swiss-modern --size A4

# Scaffold individual chart
bun $CLI infographic chart bar ./viz/charts/revenue
bun $CLI infographic chart sankey ./viz/charts/flow
bun $CLI infographic chart choropleth ./viz/charts/map --source region.topojson

# Build and preview
bun $CLI build --serve

# Export PDF
bun $CLI pdf --open

# Knowledge commands (use before designing)
bun $CLI inspire --style swiss-modern --format infographic
bun $CLI palette --style swiss-modern
bun $CLI anti-slop --style swiss-modern
bun $CLI techniques --style swiss-modern --format infographic
```

| Option | Values | Default |
|--------|--------|---------|
| `--layout` | vertical, horizontal, dashboard | vertical |
| `--style` | Any of 54 art style slugs | — |
| `--size` | poster, A3, A4, HD, square, custom WxH | poster |
| `--data` | Path to JSON data file | — |
| `--title-zh` | Chinese title | — |
| `--title-en` | English title | — |
