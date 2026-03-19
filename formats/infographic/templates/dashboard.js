/**
 * dashboard.js — Grid-of-charts dashboard infographic template.
 *
 * Responsive grid of chart panels with filter sidebar. Vanilla D3.
 */

/**
 * @param {{ title: string, styleName: string, style: object, cssVars: string, fontsQuery: string }} ctx
 */
function buildHTML(ctx) {
  const fontsHref = ctx.fontsQuery
    ? `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${ctx.fontsQuery}&display=swap">`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${ctx.title} — Dashboard</title>
  ${fontsHref}
  <link rel="stylesheet" href="style.css" />
</head>
<body data-style="${ctx.styleName}" data-theme="light">

  <header class="dashboard-header">
    <h1>${ctx.title}</h1>
    <div class="theme-toggle">
      <button onclick="toggleTheme()">Toggle theme</button>
    </div>
  </header>

  <div class="dashboard-layout">
    <aside class="filter-sidebar">
      <h3>Filters</h3>
      <div class="filter-group">
        <label>Category</label>
        <select id="filter-category">
          <option value="all">All</option>
          <option value="a">Category A</option>
          <option value="b">Category B</option>
          <option value="c">Category C</option>
        </select>
      </div>
      <div class="filter-group">
        <label>Time range</label>
        <select id="filter-time">
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
        </select>
      </div>
      <div class="kpi-stack">
        <div class="kpi-card">
          <div class="kpi-value" id="kpi-1">1,234</div>
          <div class="kpi-label">Total records</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-value" id="kpi-2">56.3%</div>
          <div class="kpi-label">Growth rate</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-value" id="kpi-3">890</div>
          <div class="kpi-label">Active items</div>
        </div>
      </div>
    </aside>

    <main class="chart-grid">
      <div class="chart-panel" id="panel-bar">
        <h3 class="panel-title">Distribution</h3>
        <div class="chart-container" id="chart-bar"></div>
      </div>
      <div class="chart-panel" id="panel-line">
        <h3 class="panel-title">Trend over time</h3>
        <div class="chart-container" id="chart-line"></div>
      </div>
      <div class="chart-panel" id="panel-donut">
        <h3 class="panel-title">Composition</h3>
        <div class="chart-container" id="chart-donut"></div>
      </div>
      <div class="chart-panel" id="panel-scatter">
        <h3 class="panel-title">Correlation</h3>
        <div class="chart-container" id="chart-scatter"></div>
      </div>
    </main>
  </div>

  <footer class="dashboard-footer">
    <span>Source: your-data-source</span>
    <span>Built with maestro-creative</span>
  </footer>

  <script src="https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js"></script>
  <script src="main.js"></script>
</body>
</html>`;
}

/**
 * @param {{ style: object, cssVars: string }} ctx
 */
function buildCSS(ctx) {
  return `/* Dashboard — Art Style: ${ctx.style.name} (${ctx.style.era}) */
${ctx.cssVars}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ── Theme layers ── */
body[data-theme="light"] {
  --dash-bg: var(--paper, #f8f9fa);
  --dash-card: #ffffff;
  --dash-border: var(--rule, #e0e0e0);
  --dash-text: var(--ink, #333);
  --dash-text-muted: var(--ink-light, #888);
}
body[data-theme="dark"] {
  --dash-bg: #0f1117;
  --dash-card: #1a1d2e;
  --dash-border: #2a2d3e;
  --dash-text: #e0e0e0;
  --dash-text-muted: #888;
}

body {
  background: var(--dash-bg);
  color: var(--dash-text);
  font-family: var(--font-body, sans-serif);
  line-height: 1.5;
}

/* ── Header ── */
.dashboard-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem 2rem;
  border-bottom: 1px solid var(--dash-border);
}
.dashboard-header h1 {
  font-family: var(--font-heading, serif);
  font-size: var(--fs-h2, 1.5rem);
}
.theme-toggle button {
  background: var(--accent, #6A8EC1);
  color: #fff;
  border: none;
  padding: 0.4rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-family: var(--font-label, sans-serif);
  font-size: var(--fs-caption, 0.78rem);
}

/* ── Layout ── */
.dashboard-layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 1.5rem;
  padding: 1.5rem 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

/* ── Filter sidebar ── */
.filter-sidebar {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}
.filter-sidebar h3 {
  font-family: var(--font-label, sans-serif);
  font-size: var(--fs-body, 1rem);
  color: var(--dash-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.filter-group label {
  display: block;
  font-family: var(--font-label, sans-serif);
  font-size: var(--fs-caption, 0.78rem);
  color: var(--dash-text-muted);
  margin-bottom: 0.25rem;
}
.filter-group select {
  width: 100%;
  padding: 0.5rem;
  background: var(--dash-card);
  color: var(--dash-text);
  border: 1px solid var(--dash-border);
  border-radius: 4px;
  font-family: var(--font-body, sans-serif);
}

/* ── KPI cards ── */
.kpi-stack { display: flex; flex-direction: column; gap: 0.75rem; }
.kpi-card {
  padding: 1rem;
  background: var(--dash-card);
  border-left: 3px solid var(--accent, #6A8EC1);
}
.kpi-value {
  font-family: var(--font-heading, serif);
  font-size: var(--fs-h2, 1.5rem);
  color: var(--accent, #6A8EC1);
  font-weight: 700;
}
.kpi-label {
  font-family: var(--font-label, sans-serif);
  font-size: var(--fs-caption, 0.78rem);
  color: var(--dash-text-muted);
  margin-top: 0.15rem;
}

/* ── Chart grid ── */
.chart-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}
.chart-panel {
  background: var(--dash-card);
  border: 1px solid var(--dash-border);
  border-radius: 6px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
}
.panel-title {
  font-family: var(--font-label, sans-serif);
  font-size: var(--fs-caption, 0.78rem);
  color: var(--dash-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 0.75rem;
}
.chart-container {
  flex: 1;
  min-height: 220px;
  position: relative;
}

/* ── Footer ── */
.dashboard-footer {
  padding: 1rem 2rem;
  border-top: 1px solid var(--dash-border);
  font-family: var(--font-label, sans-serif);
  font-size: var(--fs-caption, 0.78rem);
  color: var(--dash-text-muted);
  display: flex;
  justify-content: space-between;
}

/* ── Responsive ── */
@media (max-width: 900px) {
  .dashboard-layout { grid-template-columns: 1fr; }
  .filter-sidebar { flex-direction: row; flex-wrap: wrap; }
  .kpi-stack { flex-direction: row; }
  .chart-grid { grid-template-columns: 1fr; }
}`;
}

/**
 * @param {{ title: string, styleName: string, style: object }} ctx
 */
function buildMainJS(ctx) {
  return `/**
 * ${ctx.title} — Dashboard (D3.js multi-chart)
 * Style: ${ctx.style.name} (${ctx.style.era})
 */

const root = getComputedStyle(document.documentElement);
const accent = root.getPropertyValue('--accent').trim() || '#6A8EC1';
const accentSecondary = root.getPropertyValue('--accent-secondary').trim() || '#D4A06A';
const ink = root.getPropertyValue('--dash-text').trim() || '#333';
const inkMuted = root.getPropertyValue('--dash-text-muted').trim() || '#888';

// ── Palette from accent ──
const palette = [accent, accentSecondary, '#8BC34A', '#FF9800', '#9C27B0'].filter(Boolean);

// ── Sample data ──
const barData = [
  { label: 'Q1', value: 120 }, { label: 'Q2', value: 200 },
  { label: 'Q3', value: 150 }, { label: 'Q4', value: 280 },
];
const lineData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  value: 50 + Math.random() * 100 + i * 2,
}));
const donutData = [
  { label: 'Segment A', value: 35 }, { label: 'Segment B', value: 25 },
  { label: 'Segment C', value: 20 }, { label: 'Segment D', value: 20 },
];
const scatterData = Array.from({ length: 40 }, () => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  r: 3 + Math.random() * 8,
}));

function chartDimensions(containerId) {
  const el = document.getElementById(containerId);
  const rect = el.getBoundingClientRect();
  const m = { top: 20, right: 20, bottom: 30, left: 40 };
  return { el, w: rect.width - m.left - m.right, h: rect.height - m.top - m.bottom, m };
}

// ── Bar chart ──
function drawBar() {
  const { el, w, h, m } = chartDimensions('chart-bar');
  if (w <= 0 || h <= 0) return;
  d3.select(el).selectAll('*').remove();
  const svg = d3.select(el).append('svg')
    .attr('width', w + m.left + m.right).attr('height', h + m.top + m.bottom)
    .append('g').attr('transform', \`translate(\${m.left},\${m.top})\`);
  const x = d3.scaleBand().domain(barData.map(d => d.label)).range([0, w]).padding(0.35);
  const y = d3.scaleLinear().domain([0, d3.max(barData, d => d.value)]).nice().range([h, 0]);
  svg.selectAll('rect').data(barData).join('rect')
    .attr('x', d => x(d.label)).attr('width', x.bandwidth())
    .attr('y', d => y(d.value)).attr('height', d => h - y(d.value))
    .attr('fill', accent).attr('rx', 2);
  svg.append('g').attr('transform', \`translate(0,\${h})\`).call(d3.axisBottom(x));
  svg.append('g').call(d3.axisLeft(y).ticks(5));
}

// ── Line chart ──
function drawLine() {
  const { el, w, h, m } = chartDimensions('chart-line');
  if (w <= 0 || h <= 0) return;
  d3.select(el).selectAll('*').remove();
  const svg = d3.select(el).append('svg')
    .attr('width', w + m.left + m.right).attr('height', h + m.top + m.bottom)
    .append('g').attr('transform', \`translate(\${m.left},\${m.top})\`);
  const x = d3.scaleLinear().domain([1, 30]).range([0, w]);
  const y = d3.scaleLinear().domain(d3.extent(lineData, d => d.value)).nice().range([h, 0]);
  const line = d3.line().x(d => x(d.day)).y(d => y(d.value)).curve(d3.curveMonotoneX);
  svg.append('path').datum(lineData).attr('d', line)
    .attr('fill', 'none').attr('stroke', accent).attr('stroke-width', 2);
  svg.append('g').attr('transform', \`translate(0,\${h})\`).call(d3.axisBottom(x).ticks(6));
  svg.append('g').call(d3.axisLeft(y).ticks(5));
}

// ── Donut chart ──
function drawDonut() {
  const { el, w, h } = chartDimensions('chart-donut');
  if (w <= 0 || h <= 0) return;
  d3.select(el).selectAll('*').remove();
  const radius = Math.min(w, h) / 2 - 10;
  const svg = d3.select(el).append('svg')
    .attr('width', w + 40).attr('height', h + 40)
    .append('g').attr('transform', \`translate(\${(w + 40) / 2},\${(h + 40) / 2})\`);
  const pie = d3.pie().value(d => d.value).sort(null);
  const arc = d3.arc().innerRadius(radius * 0.55).outerRadius(radius);
  svg.selectAll('path').data(pie(donutData)).join('path')
    .attr('d', arc).attr('fill', (d, i) => palette[i % palette.length]).attr('stroke', 'none');
}

// ── Scatter chart ──
function drawScatter() {
  const { el, w, h, m } = chartDimensions('chart-scatter');
  if (w <= 0 || h <= 0) return;
  d3.select(el).selectAll('*').remove();
  const svg = d3.select(el).append('svg')
    .attr('width', w + m.left + m.right).attr('height', h + m.top + m.bottom)
    .append('g').attr('transform', \`translate(\${m.left},\${m.top})\`);
  const x = d3.scaleLinear().domain([0, 100]).range([0, w]);
  const y = d3.scaleLinear().domain([0, 100]).range([h, 0]);
  svg.selectAll('circle').data(scatterData).join('circle')
    .attr('cx', d => x(d.x)).attr('cy', d => y(d.y)).attr('r', d => d.r)
    .attr('fill', accent).attr('opacity', 0.6);
  svg.append('g').attr('transform', \`translate(0,\${h})\`).call(d3.axisBottom(x).ticks(5));
  svg.append('g').call(d3.axisLeft(y).ticks(5));
}

// ── Theme toggle ──
window.toggleTheme = () => {
  const body = document.body;
  body.dataset.theme = body.dataset.theme === 'dark' ? 'light' : 'dark';
  drawAll();
};

function drawAll() { drawBar(); drawLine(); drawDonut(); drawScatter(); }
window.addEventListener('resize', drawAll);
drawAll();

console.log('[maestro-creative] Dashboard loaded — ${ctx.styleName}');`;
}

/**
 * @param {{ title: string }} ctx
 */
function buildPackageJSON(ctx) {
  return JSON.stringify({
    name: ctx.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    version: '0.1.0',
    private: true,
    scripts: {
      dev: 'npx serve .',
    },
    dependencies: {
      'd3': '^7.9.0',
    },
  }, null, 2) + '\n';
}

module.exports = { buildHTML, buildCSS, buildMainJS, buildPackageJSON };
