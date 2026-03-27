# Chart Design — Deep Reference

Progressive-load reference for data visualization. Read when selecting chart types, building D3 patterns, or choosing accessible color palettes.

## D3.js Chart Patterns

### Bar Chart
```javascript
import { scaleBand, scaleLinear } from 'd3-scale';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';

function barChart(container, data, { width = 600, height = 400, margin = { top: 20, right: 20, bottom: 40, left: 50 } } = {}) {
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const svg = select(container)
    .append('svg')
    .attr('width', width)
    .attr('height', height);

  const g = svg.append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  const x = scaleBand()
    .domain(data.map(d => d.category))
    .range([0, innerW])
    .padding(0.2);

  const y = scaleLinear()
    .domain([0, Math.max(...data.map(d => d.value))])
    .nice()
    .range([innerH, 0]);

  // Bars
  g.selectAll('rect')
    .data(data)
    .join('rect')
    .attr('x', d => x(d.category))
    .attr('y', d => y(d.value))
    .attr('width', x.bandwidth())
    .attr('height', d => innerH - y(d.value))
    .attr('fill', 'var(--color-primary)');

  // Axes
  g.append('g')
    .attr('transform', `translate(0,${innerH})`)
    .call(axisBottom(x))
    .selectAll('text')
    .style('font-size', '11px');

  g.append('g')
    .call(axisLeft(y).ticks(5))
    .selectAll('text')
    .style('font-size', '11px');

  // Direct labels (preferred over legend)
  g.selectAll('.label')
    .data(data)
    .join('text')
    .attr('class', 'label')
    .attr('x', d => x(d.category) + x.bandwidth() / 2)
    .attr('y', d => y(d.value) - 5)
    .attr('text-anchor', 'middle')
    .style('font-size', '10px')
    .text(d => d.value);
}
```

### Line Chart
```javascript
import { scaleTime, scaleLinear } from 'd3-scale';
import { line, curveMonotoneX } from 'd3-shape';
import { axisBottom, axisLeft } from 'd3-axis';

function lineChart(container, data, { width = 600, height = 400 } = {}) {
  const margin = { top: 20, right: 60, bottom: 40, left: 50 };
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const svg = select(container).append('svg')
    .attr('width', width).attr('height', height);
  const g = svg.append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  const x = scaleTime()
    .domain([data[0].date, data[data.length - 1].date])
    .range([0, innerW]);

  const y = scaleLinear()
    .domain([0, Math.max(...data.map(d => d.value))])
    .nice()
    .range([innerH, 0]);

  const lineGen = line()
    .x(d => x(d.date))
    .y(d => y(d.value))
    .curve(curveMonotoneX); // Smooth without overshoot

  g.append('path')
    .datum(data)
    .attr('d', lineGen)
    .attr('fill', 'none')
    .attr('stroke', 'var(--color-primary)')
    .attr('stroke-width', 2);

  // End label (better than legend for single line)
  const last = data[data.length - 1];
  g.append('text')
    .attr('x', x(last.date) + 8)
    .attr('y', y(last.value))
    .attr('dy', '0.35em')
    .style('font-size', '11px')
    .text(last.label || last.value);
}
```

### Donut Chart
```javascript
import { arc, pie } from 'd3-shape';

function donutChart(container, data, { width = 300, height = 300 } = {}) {
  const radius = Math.min(width, height) / 2;
  const innerRadius = radius * 0.55; // Donut hole

  const svg = select(container).append('svg')
    .attr('width', width).attr('height', height);
  const g = svg.append('g')
    .attr('transform', `translate(${width / 2},${height / 2})`);

  const pieGen = pie().value(d => d.value).sort(null);
  const arcGen = arc().innerRadius(innerRadius).outerRadius(radius);
  const labelArc = arc().innerRadius(radius * 0.75).outerRadius(radius * 0.75);

  const slices = g.selectAll('path')
    .data(pieGen(data))
    .join('path')
    .attr('d', arcGen)
    .attr('fill', (d, i) => `var(--color-cat-${i})`);

  // Direct labels on slices (ALWAYS — never rely on legend alone)
  g.selectAll('.slice-label')
    .data(pieGen(data))
    .join('text')
    .attr('class', 'slice-label')
    .attr('transform', d => `translate(${labelArc.centroid(d)})`)
    .attr('text-anchor', 'middle')
    .style('font-size', '10px')
    .text(d => `${d.data.label} ${Math.round(d.data.value)}%`);
}
```

### Treemap
```javascript
import { treemap, hierarchy, treemapSquarify } from 'd3-hierarchy';

function treemapChart(container, data, { width = 600, height = 400 } = {}) {
  const svg = select(container).append('svg')
    .attr('width', width).attr('height', height);

  const root = hierarchy(data)
    .sum(d => d.value)
    .sort((a, b) => b.value - a.value);

  treemap()
    .size([width, height])
    .padding(2)
    .tile(treemapSquarify)(root);

  const cells = svg.selectAll('g')
    .data(root.leaves())
    .join('g')
    .attr('transform', d => `translate(${d.x0},${d.y0})`);

  cells.append('rect')
    .attr('width', d => d.x1 - d.x0)
    .attr('height', d => d.y1 - d.y0)
    .attr('fill', (d, i) => `var(--color-cat-${i % 8})`)
    .attr('rx', 2);

  // Label only cells large enough to read
  cells.filter(d => (d.x1 - d.x0) > 60 && (d.y1 - d.y0) > 25)
    .append('text')
    .attr('x', 4).attr('y', 16)
    .style('font-size', '11px')
    .text(d => d.data.name);
}
```

### Sankey Diagram
```javascript
import { sankey, sankeyLinkHorizontal } from 'd3-sankey';

function sankeyChart(container, { nodes, links }, { width = 800, height = 500 } = {}) {
  const svg = select(container).append('svg')
    .attr('width', width).attr('height', height);

  const sankeyGen = sankey()
    .nodeWidth(20)
    .nodePadding(12)
    .extent([[1, 1], [width - 1, height - 1]]);

  const graph = sankeyGen({
    nodes: nodes.map(d => ({ ...d })),
    links: links.map(d => ({ ...d })),
  });

  // Links
  svg.append('g')
    .selectAll('path')
    .data(graph.links)
    .join('path')
    .attr('d', sankeyLinkHorizontal())
    .attr('fill', 'none')
    .attr('stroke', d => `var(--color-cat-${d.source.index % 8})`)
    .attr('stroke-width', d => Math.max(1, d.width))
    .attr('stroke-opacity', 0.4);

  // Nodes
  svg.append('g')
    .selectAll('rect')
    .data(graph.nodes)
    .join('rect')
    .attr('x', d => d.x0)
    .attr('y', d => d.y0)
    .attr('width', d => d.x1 - d.x0)
    .attr('height', d => d.y1 - d.y0)
    .attr('fill', (d, i) => `var(--color-cat-${i % 8})`);

  // Node labels
  svg.append('g')
    .selectAll('text')
    .data(graph.nodes)
    .join('text')
    .attr('x', d => d.x0 < width / 2 ? d.x1 + 6 : d.x0 - 6)
    .attr('y', d => (d.y0 + d.y1) / 2)
    .attr('dy', '0.35em')
    .attr('text-anchor', d => d.x0 < width / 2 ? 'start' : 'end')
    .style('font-size', '11px')
    .text(d => d.name);
}
```

### Choropleth Map
```javascript
import { geoMercator, geoPath } from 'd3-geo';
import { scaleSequential } from 'd3-scale';
import { interpolateBlues } from 'd3-scale-chromatic';

function choropleth(container, geoData, valueMap, { width = 800, height = 500 } = {}) {
  const svg = select(container).append('svg')
    .attr('width', width).attr('height', height);

  const projection = geoMercator().fitSize([width, height], geoData);
  const pathGen = geoPath().projection(projection);

  const values = Object.values(valueMap);
  const colorScale = scaleSequential(interpolateBlues)
    .domain([Math.min(...values), Math.max(...values)]);

  svg.selectAll('path')
    .data(geoData.features)
    .join('path')
    .attr('d', pathGen)
    .attr('fill', d => {
      const val = valueMap[d.properties.id];
      return val != null ? colorScale(val) : '#eee';
    })
    .attr('stroke', '#fff')
    .attr('stroke-width', 0.5);

  // Legend (always include for choropleth)
  // ... see legend pattern below
}
```

---

## Colorblind-Safe Palettes

### Categorical (up to 8 categories)
```css
/* Palette: Okabe-Ito (gold standard for CVD safety) */
--color-cat-0: #E69F00; /* Orange */
--color-cat-1: #56B4E9; /* Sky blue */
--color-cat-2: #009E73; /* Bluish green */
--color-cat-3: #F0E442; /* Yellow */
--color-cat-4: #0072B2; /* Blue */
--color-cat-5: #D55E00; /* Vermilion */
--color-cat-6: #CC79A7; /* Reddish purple */
--color-cat-7: #000000; /* Black */
```

### Categorical Alternative (Tableau 10 — safe subset)
```css
--color-cat-0: #4E79A7; /* Steel blue */
--color-cat-1: #F28E2B; /* Orange */
--color-cat-2: #E15759; /* Red */
--color-cat-3: #76B7B2; /* Teal */
--color-cat-4: #59A14F; /* Green */
--color-cat-5: #EDC948; /* Yellow */
--color-cat-6: #B07AA1; /* Purple */
--color-cat-7: #FF9DA7; /* Pink */
```

### Sequential (single-hue gradients)
| Use Case | D3 Interpolator | CVD Safe? |
|----------|----------------|-----------|
| Default | `interpolateBlues` | Yes |
| Heat/intensity | `interpolateYlOrRd` | Yes |
| Nature/environment | `interpolateYlGn` | Yes |
| Neutral | `interpolateGreys` | Yes (universal) |

### Diverging (two-hue with midpoint)
| Use Case | D3 Interpolator | CVD Safe? |
|----------|----------------|-----------|
| Positive/negative | `interpolateRdBu` | Yes |
| Above/below average | `interpolatePiYG` | Mostly |
| Change | `interpolatePRGn` | Yes |

### CVD Testing Checklist
1. Simulate deuteranopia (most common: red-green, 6% of men)
2. Simulate protanopia (red weakness, 2% of men)
3. Simulate tritanopia (rare: blue-yellow, <1%)
4. Verify with greyscale (print fallback)
5. Add pattern fills for critical distinctions

---

## Style-to-Format Matrix (Infographic Column)

### Geometric Styles
| Style | Frame Treatment | Chart Accent | Typography |
|-------|----------------|-------------|------------|
| Art Deco | Gold border, radiating lines | Sunburst, radial charts | Geometric sans, gold labels |
| Bauhaus | Red/blue/yellow grid frame | Primary color encoding | Futura, strict alignment |
| De Stijl | Black grid with primary fills | Orthogonal bar charts only | Geometric, bold |
| Swiss Modern | Clean grid, generous white | Minimal, thin lines | Helvetica/Inter, system grid |

### Organic Styles
| Style | Frame Treatment | Chart Accent | Typography |
|-------|----------------|-------------|------------|
| Art Nouveau | Vine border, organic curves | Flowing area charts | Serif, decorative initials |
| Ink Wash | Watercolor texture bg | Soft gradients, wash fills | Chinese serif, muted |
| Wabi-Sabi | Rough paper texture | Earth-tone, imperfect edges | Warm serif, irregular spacing |

### Modern Styles
| Style | Frame Treatment | Chart Accent | Typography |
|-------|----------------|-------------|------------|
| Minimalism | None — data is the frame | Hairline strokes, sparse | Light sans, max breathing room |
| Brutalism | Exposed structure, raw grid | Monochrome, harsh contrast | Monospace, oversized labels |
| Pop Art | Halftone bg, bold outlines | Oversized labels, Ben-Day | Impact, comic style |

---

## Legend Patterns

### Continuous (Sequential/Diverging)
```javascript
function continuousLegend(svg, colorScale, { x, y, width = 200, height = 12 } = {}) {
  const defs = svg.append('defs');
  const gradient = defs.append('linearGradient')
    .attr('id', 'legend-gradient');

  const domain = colorScale.domain();
  const steps = 10;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const val = domain[0] + t * (domain[1] - domain[0]);
    gradient.append('stop')
      .attr('offset', `${t * 100}%`)
      .attr('stop-color', colorScale(val));
  }

  const g = svg.append('g').attr('transform', `translate(${x},${y})`);
  g.append('rect')
    .attr('width', width).attr('height', height)
    .style('fill', 'url(#legend-gradient)');

  g.append('text').attr('y', height + 14).style('font-size', '9px').text(domain[0]);
  g.append('text').attr('x', width).attr('y', height + 14)
    .attr('text-anchor', 'end').style('font-size', '9px').text(domain[1]);
}
```

### Categorical
```javascript
function categoricalLegend(svg, categories, colors, { x, y } = {}) {
  const g = svg.append('g').attr('transform', `translate(${x},${y})`);

  categories.forEach((cat, i) => {
    const item = g.append('g').attr('transform', `translate(0,${i * 20})`);
    item.append('rect')
      .attr('width', 12).attr('height', 12)
      .attr('fill', colors[i]).attr('rx', 2);
    item.append('text')
      .attr('x', 18).attr('y', 10)
      .style('font-size', '11px')
      .text(cat);
  });
}
```

---

## Annotation Best Practices

1. **Direct labels > legend** — Place the label on or adjacent to the data element whenever possible
2. **Callout for insight** — Use a thin leader line + annotation box for key findings
3. **Grey context, color focus** — Show all data in grey, highlight the story in color
4. **Source attribution** — Always include data source, date range, sample size at bottom
5. **Units in axis title** — "Revenue (USD millions)" not "Revenue" with units in each label
