/**
 * charts.js — Individual chart scaffolds for infographic components.
 *
 * Each chart is a self-contained { html, css, js } bundle using D3.
 * Colors are pulled from ctx.style tokens (CSS variables).
 */

const CHART_TYPES = ['bar', 'radial', 'treemap', 'sankey', 'choropleth', 'line', 'area', 'scatter'];

/**
 * Scaffold a single chart.
 *
 * @param {string} type - One of CHART_TYPES
 * @param {{ title: string, styleName: string, style: object, cssVars: string, fontsQuery: string }} ctx
 * @returns {{ html: string, css: string, js: string }}
 */
function scaffoldChart(type, ctx) {
  if (!CHART_TYPES.includes(type)) {
    throw new Error(`Unknown chart type "${type}". Valid: ${CHART_TYPES.join(', ')}`);
  }
  return builders[type](ctx);
}

// ── Shared helpers ──

function chartCSS(ctx, extra = '') {
  return `/* Chart — Art Style: ${ctx.style.name} */
${ctx.cssVars}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body {
  background: var(--paper, #fff);
  color: var(--ink, #333);
  font-family: var(--font-body, sans-serif);
  display: flex; justify-content: center; align-items: center;
  min-height: 100vh; padding: 2rem;
}
.chart-wrapper {
  width: 100%; max-width: 800px;
}
.chart-wrapper h2 {
  font-family: var(--font-heading, serif);
  font-size: var(--fs-h2, 1.5rem);
  margin-bottom: 1rem;
}
#chart { width: 100%; min-height: 400px; }
${extra}`;
}

function chartHTML(ctx, title) {
  const fontsHref = ctx.fontsQuery
    ? `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${ctx.fontsQuery}&display=swap">`
    : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  ${fontsHref}
  <link rel="stylesheet" href="style.css" />
</head>
<body data-style="${ctx.styleName}">
  <div class="chart-wrapper">
    <h2>${title}</h2>
    <div id="chart"></div>
  </div>
  <script src="https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js"></script>
  <script src="chart.js"></script>
</body>
</html>`;
}

function styleTokensJS() {
  return `const root = getComputedStyle(document.documentElement);
const accent = root.getPropertyValue('--accent').trim() || '#6A8EC1';
const accent2 = root.getPropertyValue('--accent-secondary').trim() || '#D4A06A';
const ink = root.getPropertyValue('--ink').trim() || '#333';
const inkLight = root.getPropertyValue('--ink-light').trim() || '#888';
const palette = [accent, accent2, '#8BC34A', '#FF9800', '#9C27B0', '#00BCD4'].filter(Boolean);
`;
}

function marginSetup() {
  return `const el = document.getElementById('chart');
const rect = el.getBoundingClientRect();
const margin = { top: 20, right: 20, bottom: 40, left: 50 };
const width = rect.width - margin.left - margin.right;
const height = 400 - margin.top - margin.bottom;
const svg = d3.select('#chart').append('svg')
  .attr('width', width + margin.left + margin.right)
  .attr('height', height + margin.top + margin.bottom)
  .append('g').attr('transform', \`translate(\${margin.left},\${margin.top})\`);
`;
}

// ── Chart builders ──

const builders = {
  bar(ctx) {
    return {
      html: chartHTML(ctx, 'Bar Chart'),
      css: chartCSS(ctx),
      js: `${styleTokensJS()}
const data = [
  { label: 'A', value: 30 }, { label: 'B', value: 45 },
  { label: 'C', value: 20 }, { label: 'D', value: 55 }, { label: 'E', value: 35 },
];
${marginSetup()}
const x = d3.scaleBand().domain(data.map(d => d.label)).range([0, width]).padding(0.3);
const y = d3.scaleLinear().domain([0, d3.max(data, d => d.value)]).nice().range([height, 0]);
svg.selectAll('rect').data(data).join('rect')
  .attr('x', d => x(d.label)).attr('width', x.bandwidth())
  .attr('y', d => y(d.value)).attr('height', d => height - y(d.value))
  .attr('fill', accent).attr('rx', 2);
svg.append('g').attr('transform', \`translate(0,\${height})\`).call(d3.axisBottom(x));
svg.append('g').call(d3.axisLeft(y).ticks(5));`,
    };
  },

  line(ctx) {
    return {
      html: chartHTML(ctx, 'Line Chart'),
      css: chartCSS(ctx),
      js: `${styleTokensJS()}
const data = Array.from({ length: 30 }, (_, i) => ({ x: i + 1, y: 20 + Math.random() * 80 }));
${marginSetup()}
const x = d3.scaleLinear().domain([1, 30]).range([0, width]);
const y = d3.scaleLinear().domain(d3.extent(data, d => d.y)).nice().range([height, 0]);
const line = d3.line().x(d => x(d.x)).y(d => y(d.y)).curve(d3.curveMonotoneX);
svg.append('path').datum(data).attr('d', line)
  .attr('fill', 'none').attr('stroke', accent).attr('stroke-width', 2.5);
svg.selectAll('circle').data(data).join('circle')
  .attr('cx', d => x(d.x)).attr('cy', d => y(d.y)).attr('r', 2.5).attr('fill', accent);
svg.append('g').attr('transform', \`translate(0,\${height})\`).call(d3.axisBottom(x).ticks(6));
svg.append('g').call(d3.axisLeft(y).ticks(5));`,
    };
  },

  area(ctx) {
    return {
      html: chartHTML(ctx, 'Area Chart'),
      css: chartCSS(ctx),
      js: `${styleTokensJS()}
const data = Array.from({ length: 30 }, (_, i) => ({ x: i + 1, y: 20 + Math.sin(i / 3) * 30 + Math.random() * 15 }));
${marginSetup()}
const x = d3.scaleLinear().domain([1, 30]).range([0, width]);
const y = d3.scaleLinear().domain([0, d3.max(data, d => d.y) * 1.1]).nice().range([height, 0]);
const area = d3.area().x(d => x(d.x)).y0(height).y1(d => y(d.y)).curve(d3.curveMonotoneX);
svg.append('path').datum(data).attr('d', area)
  .attr('fill', accent).attr('opacity', 0.3);
const line = d3.line().x(d => x(d.x)).y(d => y(d.y)).curve(d3.curveMonotoneX);
svg.append('path').datum(data).attr('d', line)
  .attr('fill', 'none').attr('stroke', accent).attr('stroke-width', 2);
svg.append('g').attr('transform', \`translate(0,\${height})\`).call(d3.axisBottom(x).ticks(6));
svg.append('g').call(d3.axisLeft(y).ticks(5));`,
    };
  },

  scatter(ctx) {
    return {
      html: chartHTML(ctx, 'Scatter Plot'),
      css: chartCSS(ctx),
      js: `${styleTokensJS()}
const data = Array.from({ length: 50 }, () => ({
  x: Math.random() * 100, y: Math.random() * 100, r: 3 + Math.random() * 8,
}));
${marginSetup()}
const x = d3.scaleLinear().domain([0, 100]).range([0, width]);
const y = d3.scaleLinear().domain([0, 100]).range([height, 0]);
svg.selectAll('circle').data(data).join('circle')
  .attr('cx', d => x(d.x)).attr('cy', d => y(d.y)).attr('r', d => d.r)
  .attr('fill', accent).attr('opacity', 0.6).attr('stroke', accent).attr('stroke-width', 0.5);
svg.append('g').attr('transform', \`translate(0,\${height})\`).call(d3.axisBottom(x).ticks(5));
svg.append('g').call(d3.axisLeft(y).ticks(5));`,
    };
  },

  radial(ctx) {
    return {
      html: chartHTML(ctx, 'Radial Bar Chart'),
      css: chartCSS(ctx, '#chart { display: flex; justify-content: center; }'),
      js: `${styleTokensJS()}
const data = [
  { label: 'A', value: 80 }, { label: 'B', value: 55 },
  { label: 'C', value: 70 }, { label: 'D', value: 45 },
  { label: 'E', value: 90 }, { label: 'F', value: 60 },
];
const size = 400;
const innerR = 60;
const outerR = size / 2 - 30;
const svg = d3.select('#chart').append('svg')
  .attr('width', size).attr('height', size)
  .append('g').attr('transform', \`translate(\${size / 2},\${size / 2})\`);
const x = d3.scaleBand().domain(data.map(d => d.label)).range([0, 2 * Math.PI]).padding(0.15);
const y = d3.scaleRadial().domain([0, 100]).range([innerR, outerR]);
svg.selectAll('path').data(data).join('path')
  .attr('d', d3.arc()
    .innerRadius(innerR).outerRadius(d => y(d.value))
    .startAngle(d => x(d.label)).endAngle(d => x(d.label) + x.bandwidth())
    .padAngle(0.02).padRadius(innerR))
  .attr('fill', (d, i) => palette[i % palette.length]);
svg.selectAll('text').data(data).join('text')
  .attr('text-anchor', 'middle')
  .attr('transform', d => {
    const angle = x(d.label) + x.bandwidth() / 2;
    const r = y(d.value) + 14;
    return \`translate(\${r * Math.sin(angle)},\${-r * Math.cos(angle)})\`;
  })
  .text(d => d.label)
  .attr('fill', ink).attr('font-size', '12px').attr('font-family', 'var(--font-label, sans-serif)');`,
    };
  },

  treemap(ctx) {
    return {
      html: chartHTML(ctx, 'Treemap'),
      css: chartCSS(ctx, `
.treemap-cell { position: absolute; overflow: hidden; border: 1px solid var(--paper, #fff); }
.treemap-label { padding: 4px 6px; font-size: 11px; font-family: var(--font-label, sans-serif); color: #fff; }`),
      js: `${styleTokensJS()}
const data = {
  name: 'root',
  children: [
    { name: 'Group A', value: 40 }, { name: 'Group B', value: 30 },
    { name: 'Group C', value: 20 }, { name: 'Group D', value: 15 },
    { name: 'Group E', value: 10 }, { name: 'Group F', value: 8 },
  ],
};
const el = document.getElementById('chart');
const width = el.clientWidth;
const height = 400;
el.style.position = 'relative';
el.style.height = height + 'px';
const root = d3.hierarchy(data).sum(d => d.value).sort((a, b) => b.value - a.value);
d3.treemap().size([width, height]).padding(2)(root);
root.leaves().forEach((leaf, i) => {
  const div = document.createElement('div');
  div.className = 'treemap-cell';
  div.style.left = leaf.x0 + 'px';
  div.style.top = leaf.y0 + 'px';
  div.style.width = (leaf.x1 - leaf.x0) + 'px';
  div.style.height = (leaf.y1 - leaf.y0) + 'px';
  div.style.background = palette[i % palette.length];
  div.innerHTML = '<span class="treemap-label">' + leaf.data.name + '</span>';
  el.appendChild(div);
});`,
    };
  },

  sankey(ctx) {
    return {
      html: chartHTML(ctx, 'Sankey Diagram').replace(
        'https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js',
        'https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js"></script>\n  <script src="https://cdn.jsdelivr.net/npm/d3-sankey@0.12/dist/d3-sankey.min.js'
      ),
      css: chartCSS(ctx),
      js: `${styleTokensJS()}
const data = {
  nodes: [
    { name: 'Source A' }, { name: 'Source B' }, { name: 'Source C' },
    { name: 'Process X' }, { name: 'Process Y' },
    { name: 'Output 1' }, { name: 'Output 2' },
  ],
  links: [
    { source: 0, target: 3, value: 20 }, { source: 0, target: 4, value: 10 },
    { source: 1, target: 3, value: 15 }, { source: 1, target: 4, value: 25 },
    { source: 2, target: 4, value: 20 },
    { source: 3, target: 5, value: 30 }, { source: 3, target: 6, value: 5 },
    { source: 4, target: 5, value: 15 }, { source: 4, target: 6, value: 40 },
  ],
};
${marginSetup()}
const sankey = d3.sankey()
  .nodeWidth(20).nodePadding(15)
  .extent([[0, 0], [width, height]]);
const { nodes, links } = sankey({
  nodes: data.nodes.map(d => ({ ...d })),
  links: data.links.map(d => ({ ...d })),
});
svg.selectAll('rect').data(nodes).join('rect')
  .attr('x', d => d.x0).attr('y', d => d.y0)
  .attr('width', d => d.x1 - d.x0).attr('height', d => d.y1 - d.y0)
  .attr('fill', (d, i) => palette[i % palette.length]);
svg.selectAll('.link').data(links).join('path').attr('class', 'link')
  .attr('d', d3.sankeyLinkHorizontal())
  .attr('fill', 'none').attr('stroke', accent).attr('stroke-opacity', 0.3)
  .attr('stroke-width', d => Math.max(1, d.width));
svg.selectAll('text').data(nodes).join('text')
  .attr('x', d => d.x0 < width / 2 ? d.x1 + 6 : d.x0 - 6)
  .attr('y', d => (d.y0 + d.y1) / 2).attr('dy', '0.35em')
  .attr('text-anchor', d => d.x0 < width / 2 ? 'start' : 'end')
  .text(d => d.name).attr('fill', ink).attr('font-size', '11px');`,
    };
  },

  choropleth(ctx) {
    return {
      html: chartHTML(ctx, 'Choropleth Map').replace(
        'https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js',
        'https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js"></script>\n  <script src="https://cdn.jsdelivr.net/npm/topojson-client@3/dist/topojson-client.min.js'
      ),
      css: chartCSS(ctx, `
.legend { display: flex; gap: 0.5rem; margin-top: 1rem; }
.legend-item { display: flex; align-items: center; gap: 4px; font-size: 11px; }
.legend-swatch { width: 14px; height: 14px; border-radius: 2px; }`),
      js: `${styleTokensJS()}
// Choropleth — uses world-atlas TopoJSON
const width = 800;
const height = 450;
const svg = d3.select('#chart').append('svg')
  .attr('viewBox', \`0 0 \${width} \${height}\`)
  .attr('width', '100%');
const projection = d3.geoNaturalEarth1().fitSize([width, height - 40], { type: 'Sphere' });
const pathGen = d3.geoPath(projection);

// Random data per country for demo
const color = d3.scaleSequential(d3.interpolateBlues).domain([0, 100]);

d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then(topo => {
  const countries = topojson.feature(topo, topo.objects.countries);
  svg.selectAll('path').data(countries.features).join('path')
    .attr('d', pathGen)
    .attr('fill', () => color(Math.random() * 100))
    .attr('stroke', 'var(--paper, #fff)').attr('stroke-width', 0.5);
  svg.append('path')
    .datum(topojson.mesh(topo, topo.objects.countries, (a, b) => a !== b))
    .attr('d', pathGen).attr('fill', 'none')
    .attr('stroke', 'var(--paper, #fff)').attr('stroke-width', 0.3);
}).catch(() => {
  d3.select('#chart').append('p')
    .text('Could not load TopoJSON — place countries-110m.json in data/ or check network.')
    .style('color', inkLight);
});`,
    };
  },
};

module.exports = { scaffoldChart, CHART_TYPES };
