# Advanced Data Visualization Reference

> Techniques, patterns, and code recipes for narrative dataviz, generative data art, and 3D visualization. Complements `dataviz-patterns.md` (design tokens) and `dataviz-ecosystem.md` (tool survey).

---

## 1. Scrollytelling (Scrollama + D3)

Scrollytelling couples scroll position to visualization state transitions.
Two dominant libraries: **Scrollama** (IntersectionObserver-based, lightweight) and **GSAP ScrollTrigger** (timeline-based, animation-heavy).

### Scrollama + D3 Pattern

```html
<section id="scrolly">
  <figure class="sticky">         <!-- pinned chart container -->
    <svg id="chart"></svg>
  </figure>
  <article>
    <div class="step" data-step="1">Intro text</div>
    <div class="step" data-step="2">Reveal trend</div>
    <div class="step" data-step="3">Zoom into outlier</div>
  </article>
</section>
```

```js
import scrollama from "scrollama";
import * as d3 from "d3";

const scroller = scrollama();

scroller
  .setup({
    step: ".step",
    offset: 0.5,         // trigger at 50% viewport
    progress: true,       // fire progress events (0..1)
  })
  .onStepEnter(({ index, direction }) => {
    // dispatch to D3 render function per step
    updateChart(index, direction);
  })
  .onStepProgress(({ index, progress }) => {
    // continuous interpolation for smooth transitions
    interpolateChart(index, progress);
  });

function updateChart(step, direction) {
  const t = d3.transition().duration(600).ease(d3.easeCubicOut);
  if (step === 0) showOverview(t);
  if (step === 1) highlightTrend(t);
  if (step === 2) zoomOutlier(t);
}
```

### Sticky Layout CSS

```css
#scrolly {
  position: relative;
  display: flex;
}
#scrolly figure.sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  width: 55%;
  display: flex;
  align-items: center;
  justify-content: center;
}
#scrolly article {
  position: relative;
  width: 40%;
  padding: 0 1rem;
}
.step {
  min-height: 80vh;
  display: flex;
  align-items: center;
  padding: 2rem;
  opacity: 0.3;
  transition: opacity 0.3s;
}
.step.is-active { opacity: 1; }
```

### GSAP ScrollTrigger Alternative

```js
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

gsap.to("#chart-group", {
  scrollTrigger: {
    trigger: "#section-2",
    start: "top center",
    end: "bottom center",
    scrub: 0.5,           // tie animation progress to scroll position
    markers: true,         // debug — remove in production
  },
  attr: { opacity: 1, transform: "translateY(0)" },
});
```

### Gotchas

- Mobile: reduce step `min-height` to `60vh`; use `offset: 0.7`.
- Performance: throttle D3 transitions; avoid re-bindng data on every progress tick — precompute interpolated states.
- Resize: call `scroller.resize()` on `window.resize` (debounced).
- Print: hide scroll steps; show all chart states as small multiples.

---

## 2. NYT Visual Journalism Patterns

The New York Times Graphics Department pioneered many dataviz storytelling conventions.

### Tech Stack

| Layer | Tool | Notes |
|-------|------|-------|
| Charts | **D3.js** + LayerCake (Svelte) | D3 for custom; LayerCake for standard |
| Graphics | **ai2html** | Illustrator artboard -> responsive HTML/CSS |
| Copy CMS | **ArchieML** + Google Docs | Reporters edit in Docs; parser extracts structured data |
| Framework | **Svelte** | Each graphic is a Svelte app embedded in CMS |
| Responsive | **ai2html** multi-artboard | Small/medium/large artboards; CSS swaps |
| Maps | Custom D3-geo + QGIS | Topojson projections, hand-tuned labels |

### ai2html Workflow

```
1. Design in Illustrator with named artboards: "mobile", "desktop"
2. Run ai2html.jsx script -> outputs HTML/CSS per artboard
3. Embed in CMS via iframe or inline injection
4. Responsive: media queries swap artboard visibility
```

### ArchieML Pattern

```
{sectionTitle}
The Toll of Climate Change

{.chart}
type: line
source: data/temperature.csv
headline: Rising Temperatures Since 1900
note: Adjusted for urban heat island effect
{}

{bodyText}
The data reveals a consistent upward trend...
```

### NYT Design Conventions

- **Annotation-first**: every chart has direct labels on data points, not legends.
- **Gray default, color for emphasis**: base elements in `#ccc`; highlighted series in a single accent color.
- **Source + methodology**: always visible below the chart in small type.
- **Step-based reveals**: complex stories broken into scroll-triggered steps, each showing one insight.
- **Headline as takeaway**: chart titles state the conclusion, not the topic ("Temperatures rose 1.5C" not "Temperature Data").

---

## 3. D3.js v7 Advanced Layouts

### Force-Directed Graph

```js
import * as d3 from "d3";

const simulation = d3.forceSimulation(nodes)
  .force("link", d3.forceLink(links).id(d => d.id).distance(80))
  .force("charge", d3.forceManyBody().strength(-200))
  .force("center", d3.forceCenter(width / 2, height / 2))
  .force("collision", d3.forceCollide().radius(d => d.r + 2))
  .on("tick", ticked);

function ticked() {
  linkSel.attr("x1", d => d.source.x).attr("y1", d => d.source.y)
         .attr("x2", d => d.target.x).attr("y2", d => d.target.y);
  nodeSel.attr("cx", d => d.x).attr("cy", d => d.y);
}

// Drag behavior
nodeSel.call(
  d3.drag()
    .on("start", (event, d) => {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x; d.fy = d.y;
    })
    .on("drag", (event, d) => { d.fx = event.x; d.fy = event.y; })
    .on("end", (event, d) => {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null; d.fy = null;
    })
);
```

**Tuning tips**: `alphaDecay(0.02)` for slower settling; `velocityDecay(0.4)` to reduce jitter. For 1000+ nodes, use `d3.forceSimulation().alphaMin(0.05)` to stop early.

### Chord Diagram

```js
const chord = d3.chord()
  .padAngle(0.05)
  .sortSubgroups(d3.descending);

const chords = chord(matrix);  // matrix[i][j] = flow from i to j

const arc = d3.arc().innerRadius(innerR).outerRadius(outerR);
const ribbon = d3.ribbon().radius(innerR);

// Groups (arcs)
svg.selectAll("g.group")
  .data(chords.groups)
  .join("g")
  .append("path")
  .attr("d", arc)
  .attr("fill", d => color(d.index));

// Ribbons (connections)
svg.selectAll("path.ribbon")
  .data(chords)
  .join("path")
  .attr("d", ribbon)
  .attr("fill", d => color(d.source.index))
  .attr("opacity", 0.7);
```

### Sankey Diagram

```js
import { sankey, sankeyLinkHorizontal } from "d3-sankey";

const sankeyGenerator = sankey()
  .nodeWidth(20)
  .nodePadding(12)
  .extent([[0, 0], [width, height]]);

const { nodes, links } = sankeyGenerator({
  nodes: data.nodes.map(d => ({ ...d })),
  links: data.links.map(d => ({ ...d })),
});

// Nodes
svg.selectAll("rect.node")
  .data(nodes)
  .join("rect")
  .attr("x", d => d.x0).attr("y", d => d.y0)
  .attr("width", d => d.x1 - d.x0)
  .attr("height", d => d.y1 - d.y0)
  .attr("fill", d => color(d.category));

// Links
svg.selectAll("path.link")
  .data(links)
  .join("path")
  .attr("d", sankeyLinkHorizontal())
  .attr("stroke-width", d => Math.max(1, d.width))
  .attr("fill", "none")
  .attr("stroke", d => color(d.source.category))
  .attr("opacity", 0.4);
```

### Treemap

```js
const root = d3.hierarchy(data)
  .sum(d => d.value)
  .sort((a, b) => b.value - a.value);

d3.treemap()
  .size([width, height])
  .padding(2)
  .round(true)
  .tile(d3.treemapSquarify.ratio(1))  // squarify for readable rectangles
  (root);

svg.selectAll("rect")
  .data(root.leaves())
  .join("rect")
  .attr("x", d => d.x0).attr("y", d => d.y0)
  .attr("width", d => d.x1 - d.x0)
  .attr("height", d => d.y1 - d.y0)
  .attr("fill", d => color(d.parent.data.name));

// Labels — only render if cell is large enough
svg.selectAll("text")
  .data(root.leaves().filter(d => (d.x1 - d.x0) > 40 && (d.y1 - d.y0) > 16))
  .join("text")
  .attr("x", d => d.x0 + 4).attr("y", d => d.y0 + 14)
  .text(d => d.data.name)
  .attr("font-size", "11px");
```

**Tiling algorithms**: `treemapSquarify` (default, good aspect ratios), `treemapBinary` (balanced), `treemapSliceDice` (alternating), `treemapResquarify` (stable on updates).

---

## 4. Generative Data Art

Data art transforms datasets into aesthetic compositions that evoke emotion or reveal hidden patterns, distinct from analytical dataviz which prioritizes accuracy.

### Techniques

| Technique | Description | Tools |
|-----------|-------------|-------|
| **Particle fields** | Map data points to particle positions, use noise for organic motion | p5.js, Three.js |
| **Data sonification** | Convert data to audio parameters (pitch, volume, timbre) | Tone.js, Web Audio API |
| **Voronoi tessellation** | Partition space by data-driven seed points | `d3.Delaunay` -> `.voronoi()` |
| **Radial layouts** | Circular arrangements revealing cyclical patterns | D3 radial scales |
| **Flow fields** | Perlin/simplex noise fields steered by data values | p5.js `noise()`, glsl shaders |
| **Generative typography** | Letterforms distorted by data | opentype.js + Canvas |

### Data-Driven Voronoi Art (D3)

```js
const delaunay = d3.Delaunay.from(points, d => d.x, d => d.y);
const voronoi = delaunay.voronoi([0, 0, width, height]);

svg.selectAll("path")
  .data(points)
  .join("path")
  .attr("d", (d, i) => voronoi.renderCell(i))
  .attr("fill", d => colorScale(d.value))
  .attr("stroke", "#fff")
  .attr("stroke-width", 0.5)
  .attr("opacity", d => opacityScale(d.value));
```

### Key Practitioners

- **Nadieh Bremer** (Visual Cinnamon): SVG-based data art, radial layouts, custom paths. Book: *Data Sketches*.
- **Shirley Wu**: Creative coding with D3, hand-crafted data stories. Co-author of *Data Sketches*.
- **Refik Anadol**: Large-scale data sculptures using ML embeddings.
- **Variable.io**: Studio specializing in generative and data-driven art installations.

### Design Principles for Data Art

1. **Form follows data** — visual encoding should still be traceable to the underlying values.
2. **Emotional color** — use palette to set mood, not just encode categories.
3. **Organic motion** — noise-based animation feels alive; easing functions feel mechanical.
4. **Progressive reveal** — let complexity emerge; do not show everything at once.

---

## 5. Small Multiples and Tufte Principles

### Edward Tufte's Core Principles

| Principle | Rule | Implementation |
|-----------|------|----------------|
| **Data-ink ratio** | Maximize data-ink; erase non-data-ink | Remove gridlines, borders, redundant labels |
| **Chartjunk** | Eliminate decoration that does not inform | No 3D effects, no gradient fills, no moiré |
| **Small multiples** | Same chart repeated across a faceting variable | Shared axes, consistent scales, compact layout |
| **Sparklines** | Word-sized inline charts | SVG `<path>` at ~16px height embedded in text |
| **Lie factor** | Size of effect in graphic / size of effect in data = ~1.0 | Linear scales; no area distortion |
| **Data density** | Entries per unit area should be high | Dense, well-labeled displays over sparse ones |

### Small Multiples Pattern

```js
// Facet data by category
const groups = d3.group(data, d => d.category);

const cellWidth = 180, cellHeight = 120, cols = 4;

const cells = svg.selectAll("g.cell")
  .data(groups)
  .join("g")
  .attr("transform", (d, i) =>
    `translate(${(i % cols) * cellWidth}, ${Math.floor(i / cols) * cellHeight})`
  );

// Shared scales across all cells
const x = d3.scaleTime().domain(globalExtentX).range([20, cellWidth - 10]);
const y = d3.scaleLinear().domain(globalExtentY).range([cellHeight - 20, 10]);
const line = d3.line().x(d => x(d.date)).y(d => y(d.value));

cells.each(function ([key, values]) {
  const g = d3.select(this);
  g.append("path").datum(values).attr("d", line)
   .attr("fill", "none").attr("stroke", "#4878a8").attr("stroke-width", 1.5);
  g.append("text").attr("x", 20).attr("y", 10)
   .text(key).attr("font-size", "11px").attr("font-weight", 600);
});
```

### Sparklines (Inline SVG)

```js
function sparkline(container, values, { width = 80, height = 16 } = {}) {
  const x = d3.scaleLinear().domain([0, values.length - 1]).range([0, width]);
  const y = d3.scaleLinear().domain(d3.extent(values)).range([height - 1, 1]);
  const line = d3.line().x((d, i) => x(i)).y(d => y(d));

  const svg = d3.select(container).append("svg")
    .attr("width", width).attr("height", height)
    .style("vertical-align", "middle");
  svg.append("path").datum(values).attr("d", line)
    .attr("fill", "none").attr("stroke", "currentColor").attr("stroke-width", 1);
  // End dot
  svg.append("circle")
    .attr("cx", x(values.length - 1)).attr("cy", y(values[values.length - 1]))
    .attr("r", 2).attr("fill", "currentColor");
}
```

---

## 6. 3D Data Visualization

### deck.gl (GPU-Powered Geospatial)

```js
import { Deck } from "@deck.gl/core";
import { ScatterplotLayer, ArcLayer, HexagonLayer } from "@deck.gl/layers";

const deck = new Deck({
  initialViewState: {
    longitude: -122.4, latitude: 37.8, zoom: 11, pitch: 45,
  },
  controller: true,
  layers: [
    new HexagonLayer({
      id: "heatmap",
      data: points,              // [{position: [lng, lat], weight: 5}, ...]
      getPosition: d => d.position,
      getElevationWeight: d => d.weight,
      elevationScale: 50,
      radius: 200,               // meters
      extruded: true,            // 3D columns
      colorRange: [              // 6-stop sequential
        [255, 255, 178], [254, 204, 92], [253, 141, 60],
        [240, 59, 32], [189, 0, 38], [128, 0, 38],
      ],
    }),
    new ArcLayer({
      id: "flows",
      data: flows,
      getSourcePosition: d => d.from,
      getTargetPosition: d => d.to,
      getSourceColor: [0, 128, 200],
      getTargetColor: [200, 0, 80],
      getWidth: 2,
    }),
  ],
});
```

**Key layers**: `ScatterplotLayer`, `HexagonLayer`, `ArcLayer`, `TripsLayer` (animated paths), `Tile3DLayer` (Google Photorealistic 3D Tiles), `GeoJsonLayer`.

### Kepler.gl (No-Code on deck.gl)

```js
import KeplerGl from "kepler.gl";
import { addDataToMap } from "kepler.gl/actions";

// Feed CSV/GeoJSON; Kepler handles UI, filtering, layer config
store.dispatch(addDataToMap({
  datasets: { info: { label: "Earthquakes" }, data: processedCsv },
  config: savedConfig,  // export/import config JSON for reproducibility
}));
```

### Three.js Data Scenes

```js
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 1000);
camera.position.set(0, 50, 100);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const controls = new OrbitControls(camera, renderer.domElement);

// Data-driven bars
data.forEach((d, i) => {
  const height = scaleY(d.value);
  const geo = new THREE.BoxGeometry(1, height, 1);
  const mat = new THREE.MeshStandardMaterial({ color: colorScale(d.category) });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(i * 2 - data.length, height / 2, 0);
  scene.add(mesh);
});

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();
```

### When to Use What

| Scenario | Tool |
|----------|------|
| Geospatial with 100k+ points | deck.gl |
| Quick geospatial exploration (no code) | Kepler.gl |
| Custom 3D scenes, product viz | Three.js |
| Globe projections | deck.gl `GlobeView` or Three.js + `three-globe` |
| Point clouds, LiDAR | deck.gl `PointCloudLayer` or potree |

---

## 7. Color Scales for Data (d3-scale-chromatic)

### Scale Types

| Type | Use Case | Example Schemes |
|------|----------|-----------------|
| **Sequential** | Ordered numeric values (low -> high) | `Blues`, `Viridis`, `Plasma`, `YlGnBu` |
| **Diverging** | Values with meaningful midpoint | `RdBu`, `PiYG`, `BrBG`, `Spectral` |
| **Categorical** | Discrete unordered groups | `Category10`, `Set2`, `Tableau10`, `Paired` |
| **Cyclical** | Periodic data (time of day, angles) | `Rainbow`, `Sinebow` |

### Usage Patterns

```js
import * as d3 from "d3";

// Sequential: continuous numeric -> color
const seqColor = d3.scaleSequential(d3.interpolateViridis)
  .domain([0, maxValue]);

// Diverging: negative-zero-positive
const divColor = d3.scaleDiverging(d3.interpolateRdBu)
  .domain([minVal, 0, maxVal]);

// Categorical: discrete groups
const catColor = d3.scaleOrdinal(d3.schemeTableau10);

// Quantize: continuous -> discrete buckets
const quantColor = d3.scaleQuantize()
  .domain([0, maxValue])
  .range(d3.schemeBlues[7]);  // 7 discrete blue steps
```

### Best Practices

- **Sequential**: prefer multi-hue (`Viridis`, `Plasma`, `YlGnBu`) over single-hue for higher contrast.
- **Diverging**: center on a meaningful value (zero, average). The neutral midpoint should be visually quiet (light gray or white).
- **Categorical**: beyond 7 categories, perception degrades (users must check legend). Group or aggregate instead.
- **Colorblind safety**: `Viridis`, `Cividis` are perceptually uniform and safe. Test with Coblis or Sim Daltonism.
- **Interpolation space**: HCL produces perceptually uniform gradients; LAB avoids muddy midpoints that RGB interpolation produces.

### Custom Sequential Scale

```js
const custom = d3.scaleSequential(
  d3.piecewise(d3.interpolateHcl, ["#f7fcf5", "#74c476", "#00441b"])
).domain([0, 100]);
```

---

## 8. Responsive Dataviz Patterns

### Strategy Tiers

| Breakpoint | Strategy |
|------------|----------|
| Desktop (>1024px) | Full chart with annotations, tooltips on hover |
| Tablet (600-1024px) | Simplified annotations, larger touch targets |
| Mobile (<600px) | Reflow to vertical, replace hover with tap, reduce labels |

### Responsive SVG Container

```js
function responsiveChart(containerSelector) {
  const container = d3.select(containerSelector);
  const svg = container.append("svg")
    .attr("viewBox", `0 0 ${baseWidth} ${baseHeight}`)
    .attr("preserveAspectRatio", "xMidYMid meet")
    .style("width", "100%")
    .style("height", "auto");
  return svg;
}
```

### Content Adaptation Patterns

```js
const isMobile = window.innerWidth < 600;

// 1. Reduce tick count
xAxis.ticks(isMobile ? 4 : 8);

// 2. Rotate or abbreviate labels
xAxis.tickFormat(isMobile ? d3.timeFormat("%b") : d3.timeFormat("%B %Y"));

// 3. Switch chart type
if (isMobile) {
  renderHorizontalBar(data);   // easier to read vertically scrolled
} else {
  renderGroupedBar(data);
}

// 4. Progressive detail
if (!isMobile) {
  addAnnotations(svg, annotations);
  addTooltipLayer(svg, data);
}
```

### NYT ai2html Approach (Multi-Artboard)

Create separate Illustrator artboards for each breakpoint. ai2html exports each as HTML; CSS media queries toggle visibility:

```css
.ai2html-mobile  { display: none; }
.ai2html-desktop { display: block; }
@media (max-width: 600px) {
  .ai2html-mobile  { display: block; }
  .ai2html-desktop { display: none; }
}
```

### Touch-Friendly Interactions

- Minimum tap target: 44x44px (Apple HIG).
- Replace hover tooltips with tap-to-reveal.
- Voronoi overlay for nearest-point detection on scatter/line charts:

```js
const delaunay = d3.Delaunay.from(data, d => x(d.date), d => y(d.value));
svg.on("pointerdown pointermove", (event) => {
  const [px, py] = d3.pointer(event);
  const i = delaunay.find(px, py);
  showTooltip(data[i], px, py);
});
```

---

## 9. Observable Plot Workflow

Observable Plot is a high-level charting library by Mike Bostock (D3 creator), optimized for exploratory analysis with concise (declarative) API.

### Quick Start

```js
import * as Plot from "@observablehq/plot";

// Renders a complete chart in one call
const chart = Plot.plot({
  marks: [
    Plot.line(data, { x: "date", y: "value", stroke: "category" }),
    Plot.dot(data, { x: "date", y: "value", fill: "category" }),
    Plot.ruleY([0]),                     // baseline
    Plot.text(data, Plot.selectLast({    // end labels
      x: "date", y: "value", text: "category", textAnchor: "start", dx: 5,
    })),
  ],
  color: { legend: true },
  y: { grid: true, label: "Value" },
  width: 800,
  marginRight: 80,
});

document.querySelector("#chart").append(chart);
```

### Common Mark Types

| Mark | Use Case |
|------|----------|
| `Plot.barY` / `Plot.barX` | Bar charts |
| `Plot.line` | Time series |
| `Plot.dot` | Scatter plots |
| `Plot.cell` | Heatmaps (2D binning) |
| `Plot.rectY` + `Plot.binX` | Histograms |
| `Plot.areaY` | Stacked areas |
| `Plot.ruleX` / `Plot.ruleY` | Reference lines |
| `Plot.tip` | Interactive tooltips (v0.6+) |
| `Plot.geo` | GeoJSON maps |
| `Plot.arrow` | Directed connections |

### Faceting (Small Multiples)

```js
Plot.plot({
  facet: { data, x: "region" },       // one panel per region
  marks: [
    Plot.line(data, { x: "date", y: "value", stroke: "steelblue" }),
  ],
  width: 900,
  height: 200,
});
```

### Transform Shortcuts

```js
// Bin + aggregate in one step
Plot.rectY(data, Plot.binX({ y: "count" }, { x: "age", fill: "gender" }))

// Rolling window
Plot.line(data, Plot.windowY(7, { x: "date", y: "value" }))  // 7-day moving avg

// Group + aggregate
Plot.barY(data, Plot.groupX({ y: "median" }, { x: "category", y: "salary" }))
```

### Plot vs D3 Decision

| Criterion | Observable Plot | D3.js |
|-----------|----------------|-------|
| Prototyping speed | Minutes | Hours |
| Custom interactions | Limited (use D3 for custom) | Full control |
| Animation | Not built-in | Full `d3.transition` |
| Novel chart types | Composable marks only | Anything SVG/Canvas |
| Learning curve | Low (declarative) | High (imperative) |

**Recommendation**: start with Plot for exploration; graduate to D3 when you need custom interactions, animations, or novel layouts.

---

## 10. Animation in Data Visualization

### D3 Transitions

```js
// Basic enter-update-exit with transitions
const bars = svg.selectAll("rect")
  .data(data, d => d.id)
  .join(
    enter => enter.append("rect")
      .attr("x", d => x(d.name))
      .attr("width", x.bandwidth())
      .attr("y", height)             // start from bottom
      .attr("height", 0)
      .call(enter => enter.transition().duration(800)
        .attr("y", d => y(d.value))
        .attr("height", d => height - y(d.value))),
    update => update
      .call(update => update.transition().duration(500)
        .attr("y", d => y(d.value))
        .attr("height", d => height - y(d.value))),
    exit => exit
      .call(exit => exit.transition().duration(300)
        .attr("y", height).attr("height", 0).remove())
  );
```

### Easing Functions

| Easing | Character | Use Case |
|--------|-----------|----------|
| `d3.easeCubicOut` | Decelerating | Default for enters |
| `d3.easeElasticOut` | Bouncy | Playful, attention-grabbing |
| `d3.easeBackOut` | Overshoot | Emphasize arrival |
| `d3.easeLinear` | Constant speed | Scrubbed/scroll-linked |
| `d3.easeSinInOut` | Gentle | Looping/cyclical |

### Staggered Entrance

```js
svg.selectAll("rect")
  .data(data)
  .join("rect")
  .attr("y", height).attr("height", 0)
  .transition()
  .delay((d, i) => i * 50)           // 50ms stagger per element
  .duration(600)
  .ease(d3.easeCubicOut)
  .attr("y", d => y(d.value))
  .attr("height", d => height - y(d.value));
```

### Animated Transitions Between Chart Types (Morphing)

```js
// Morph from bar chart to scatter plot
function toScatter(t) {
  svg.selectAll("rect")
    .transition(t)
    .attr("width", 6).attr("height", 6)
    .attr("rx", 3)                        // round to circle
    .attr("x", d => scatterX(d.x) - 3)
    .attr("y", d => scatterY(d.y) - 3);
}

function toBars(t) {
  svg.selectAll("rect")
    .transition(t)
    .attr("width", x.bandwidth()).attr("rx", 0)
    .attr("x", d => x(d.name))
    .attr("y", d => y(d.value))
    .attr("height", d => height - y(d.value));
}
```

### Canvas Animation (High-Performance)

For 10k+ animated elements, use Canvas instead of SVG:

```js
const canvas = d3.select("#chart").append("canvas")
  .attr("width", width).attr("height", height);
const ctx = canvas.node().getContext("2d");

function frame(elapsed) {
  ctx.clearRect(0, 0, width, height);
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.opacity = Math.max(0, p.opacity - 0.002);
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
```

### Animation Anti-Patterns

- **Gratuitous motion**: animate only when it encodes data or guides attention.
- **Long durations**: keep transitions under 1s; 300-600ms is ideal for state changes.
- **Simultaneous everything**: stagger or sequence to help the eye track changes.
- **No `prefers-reduced-motion` check**: always respect user accessibility preferences.

```css
@media (prefers-reduced-motion: reduce) {
  * { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; }
}
```

---

## Sources

- [Scrollama](https://github.com/russellsamora/scrollama) — IntersectionObserver-based scrollytelling
- [GSAP ScrollTrigger](https://gsap.com/scroll/) — Animation-timeline scroll binding
- [D3.js](https://d3js.org/) — Low-level dataviz primitives
- [d3-sankey](https://github.com/d3/d3-sankey) — Sankey layout for D3
- [d3-scale-chromatic](https://d3js.org/d3-scale-chromatic) — Color schemes
- [Observable Plot](https://observablehq.com/plot/) — High-level declarative charting
- [deck.gl](https://deck.gl/) — GPU-powered geospatial visualization
- [Kepler.gl](https://kepler.gl/) — No-code geospatial analysis on deck.gl
- [Three.js](https://threejs.org/) — 3D rendering in the browser
- [ai2html](https://ai2html.org/) — Illustrator to responsive HTML
- [Data Sketches](https://www.datasketch.es/) — Nadieh Bremer & Shirley Wu
- [D3 Graph Gallery](https://d3-graph-gallery.com/) — Examples for all D3 chart types
- [Edward Tufte](https://www.edwardtufte.com/) — Data visualization principles
