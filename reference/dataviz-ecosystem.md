# Data Visualization Ecosystem — Reference

> Library comparison and stack recipes for interactive data visualization.

---

## 1. Library Comparison

| Library | Stars | Stack | Rendering | Learning Curve | Best For |
|---------|-------|-------|-----------|---------------|----------|
| **D3.js** | 110k+ | Vanilla JS | SVG/Canvas | High | Full control, custom viz, academic |
| **Visx** | 19k+ | React + D3 | SVG | Medium | React apps needing D3 primitives |
| **Nivo** | 13k+ | React | SVG/Canvas | Low | Dashboards, 30+ chart types, SSR |
| **ECharts** | 62k+ | Vanilla/React/Vue | Canvas (SVG opt) | Medium | Full-featured, CJK-first, enterprise |
| **Recharts** | 24k+ | React | SVG | Low | Simple declarative React charts |
| **Observable Plot** | 4k+ | Vanilla JS | SVG | Low-Medium | Exploratory analysis, high-level grammar |
| **Scrollama** | 6k+ | Vanilla JS | — (layout) | Low | Scrollytelling trigger/observer |
| **Chart.js** | 65k+ | Vanilla/React | Canvas | Low | Quick dashboards, small bundle |

---

## 2. When to Use Which

| Scenario | Pick | Why |
|----------|------|-----|
| One-off custom viz (academic paper) | **D3** | Maximum control over every pixel |
| React dashboard with standard charts | **Nivo** or **Recharts** | Declarative, SSR-ready, fast to build |
| React app with custom/unusual viz | **Visx** | D3 primitives as React components |
| China-facing enterprise dashboard | **ECharts** | Best CJK support, Baidu ecosystem |
| Quick data exploration | **Observable Plot** | Grammar of graphics, minimal code |
| Scrollytelling / data story | **Scrollama** + D3 or Visx | IntersectionObserver triggers + custom viz |
| Lightweight embed / blog chart | **Chart.js** | Small bundle, canvas perf |

---

## 3. Key API Notes

- **D3**: enter-update-exit pattern. Use D3 for math (scales, layouts), React for DOM.
- **Visx**: `@visx/scale`, `@visx/shape`, `@visx/axis`, `@visx/group` — D3 primitives as React components.
- **ECharts**: `echarts.init(el, null, { renderer: 'canvas', locale: 'ZH' })` — canvas default, SVG optional.

---

## 6. Scrollytelling Stack Recipe

### Architecture

```
Scrollama (scroll triggers)
  + D3 / Visx (visualization)
  + GSAP (optional animation polish)
  + Framework (React / Svelte / Vanilla)
```

### Scrollama Setup

```js
import scrollama from 'scrollama';

const scroller = scrollama();
scroller.setup({
  step: '.scroll-step',       // elements that trigger
  offset: 0.5,                // trigger at 50% viewport
  progress: true,             // report scroll progress (0-1)
}).onStepEnter(({ index, direction }) => {
  updateChart(index);          // swap chart state
}).onStepProgress(({ progress }) => {
  animateTransition(progress); // smooth interpolation
});
```

Layout: sticky graphic (60% width, `position: sticky; top: 0; height: 100vh`) + scrollable text steps (35% width, `min-height: 80vh` per step).

---

## 7. The Pudding Patterns

Techniques from The Pudding (pudding.cool) — gold standard for data journalism:

| Pattern | Description |
|---------|-------------|
| **Scrollytelling** | Sticky chart + text-driven transitions |
| **Small multiples** | Grid of identical charts, one per category |
| **Annotation-first** | Chart annotations tell the story, not axes |
| **Progressive reveal** | Data appears as user scrolls, building understanding |
| **Bespoke viz** | Custom SVG shapes (not standard bar/line) for memorability |
| **Mobile-first** | Redesign viz for narrow viewport, not just shrink |

---

## 8. Observable Plot

`Plot.plot({ marks: [Plot.barY(data, {x:'label', y:'value'})] })` — 1-5 lines for charts that take 50+ in D3. Wrap in `useEffect` + ref for React.

---

## 9. Bundle Size Comparison

| Library | Bundle (min+gzip) | Tree-shakeable |
|---------|-------------------|----------------|
| D3 (full) | ~90KB | Yes (import modules) |
| D3 (scale+shape+axis) | ~25KB | Yes |
| Visx (core) | ~30KB | Yes |
| Nivo (one chart type) | ~40-80KB | Partial |
| ECharts (full) | ~300KB | Yes (import modules) |
| ECharts (bar+line only) | ~120KB | Yes |
| Recharts | ~50KB | Partial |
| Observable Plot | ~60KB | No |
| Chart.js | ~65KB | Yes |
| Scrollama | ~3KB | N/A |

---

## 10. Gotchas

| Trap | Fix |
|------|-----|
| D3 mutates DOM in React | Use D3 for math (scales, layouts), React for rendering. Or use Visx. |
| ECharts SSR | Use `echarts-ssr` or pre-render to SVG string. Canvas does not SSR. |
| Scrollama offset wrong on resize | Call `scroller.resize()` on window resize |
| SVG perf with >5K elements | Switch to Canvas rendering (ECharts, D3-canvas, deck.gl) |
| Nivo theme override verbose | Create theme object once, spread into all charts |
| Recharts custom shapes limited | Eject to Visx when you outgrow Recharts |
| CJK text clipped in SVG | Set explicit `textLength` or use `foreignObject` for wrapping |
| Observable Plot not React-friendly | Wrap in `useEffect`, append to ref. Or use `Plot.plot()` + `dangerouslySetInnerHTML`. |
