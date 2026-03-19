/**
 * infographic/commands.js — Infographic format: data visualization posters
 */
const fs = require('node:fs');
const path = require('node:path');
const { parseHandbookArgs, fatal, info, success } = require('../../cli/lib/args');

const LAYOUTS = ['vertical', 'horizontal', 'grid', 'scroll-story', 'dashboard'];

const PAPER_SIZES = {
  a3: { w: 297, h: 420, unit: 'mm' },
  a4: { w: 210, h: 297, unit: 'mm' },
  poster: { w: 600, h: 900, unit: 'px' },
  wide: { w: 1920, h: 1080, unit: 'px' },
  square: { w: 1080, h: 1080, unit: 'px' },
};

/**
 * Scaffold an infographic project with D3.js and art style applied.
 *
 * Options:
 *   --style <slug>     Art style (default: impressionism)
 *   --title <string>   Infographic title
 *   --layout <type>    Layout: vertical|horizontal|grid|scroll-story|dashboard (default: vertical)
 *   --size <preset>    Size: a3|a4|poster|wide|square or WxH (default: poster)
 */
async function newInfographic() {
  const { values, positionals } = parseHandbookArgs({
    style:  { type: 'string', short: 's' },
    title:  { type: 'string' },
    layout: { type: 'string', short: 'l' },
    size:   { type: 'string' },
  });

  const positionalPath = positionals.find(
    p => p !== 'infographic' && p !== 'new'
  );
  if (!positionalPath) fatal('Usage: creative infographic new <dir> [--style <slug>] [--layout <type>]');

  const projectDir = path.resolve(positionalPath);
  const styleName = values.style || 'impressionism';
  const title = values.title || 'Infographic';
  const layout = values.layout || 'vertical';
  const sizeKey = (values.size || 'poster').toLowerCase();

  if (!LAYOUTS.includes(layout)) {
    fatal(`Invalid layout: "${layout}". Valid: ${LAYOUTS.join(', ')}`);
  }

  // Load art style
  const { loadStyle, getStyleCSS, getStyleFonts } = require('../../core/style-loader');
  let style, cssVars, fontsQuery;
  try {
    style = loadStyle(styleName);
    cssVars = getStyleCSS(styleName);
    fontsQuery = getStyleFonts(styleName);
  } catch (err) {
    fatal(err.message);
  }

  const ctx = { title, styleName, style, cssVars, fontsQuery };

  // ── Route to template-based layouts ──
  if (layout === 'scroll-story') {
    return scaffoldFromTemplate('scroll-story', ctx, projectDir);
  }
  if (layout === 'dashboard') {
    return scaffoldFromTemplate('dashboard', ctx, projectDir);
  }

  // ── Default layouts: vertical / horizontal / grid ──
  if (!PAPER_SIZES[sizeKey]) {
    const parts = sizeKey.split('x').map(Number);
    if (parts.length !== 2 || parts[0] <= 0 || parts[1] <= 0) {
      fatal(`Invalid size: "${sizeKey}". Valid: ${Object.keys(PAPER_SIZES).join(', ')} or WxH`);
    }
  }
  const size = PAPER_SIZES[sizeKey] || (() => {
    const parts = sizeKey.split('x').map(Number);
    return { w: parts[0], h: parts[1], unit: 'px' };
  })();

  info(`Scaffolding infographic "${title}" (${layout} / ${style.name} / ${sizeKey}) → ${projectDir}`);

  fs.mkdirSync(path.join(projectDir, 'data'), { recursive: true });

  const fontsImport = fontsQuery
    ? `@import url('https://fonts.googleapis.com/css2?family=${fontsQuery}&display=swap');`
    : '';

  // Layout-specific grid CSS
  const layoutCSS = {
    vertical: `
    .infographic { display: flex; flex-direction: column; gap: var(--gap-section, 2rem); }
    .chart-area { width: 100%; min-height: 300px; }
    .stat-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }`,
    horizontal: `
    .infographic { display: grid; grid-template-columns: 1fr 2fr; gap: var(--gap-section, 2rem); }
    .sidebar { display: flex; flex-direction: column; gap: 1rem; }
    .chart-area { width: 100%; min-height: 400px; }
    .stat-cards { display: flex; flex-direction: column; gap: 1rem; }`,
    grid: `
    .infographic { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--gap-section, 2rem); }
    .chart-area { width: 100%; min-height: 250px; }
    .stat-cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; grid-column: 1 / -1; }`,
  };

  // CSS
  const styleCSS = `${fontsImport}

/* Art Style: ${style.name} (${style.era}) */
${cssVars}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: var(--paper, #fff);
  color: var(--ink, #333);
  font-family: var(--font-body, sans-serif);
  display: flex;
  justify-content: center;
  padding: 2rem;
}

.page {
  width: ${size.w}${size.unit};
  min-height: ${size.h}${size.unit};
  background: var(--paper, #fff);
  padding: clamp(2rem, 5%, 4rem);
  display: flex;
  flex-direction: column;
  gap: var(--gap-section, 2rem);
}

/* Header */
.header {
  border-bottom: 3px solid var(--accent, #6A8EC1);
  padding-bottom: 1.5rem;
}
.header h1 {
  font-family: var(--font-heading, serif);
  font-size: var(--fs-h1, 2.5rem);
  line-height: 1.15;
}
.header .subtitle {
  font-family: var(--font-label, sans-serif);
  font-size: var(--fs-caption, 0.78rem);
  color: var(--ink-light, #888);
  margin-top: 0.5rem;
}

/* Layout */
${layoutCSS[layout]}

/* Stat card */
.stat-card {
  padding: 1.5rem;
  background: color-mix(in srgb, var(--paper, #fff) 92%, var(--accent, #6A8EC1));
  border-left: 3px solid var(--accent, #6A8EC1);
}
.stat-card .value {
  font-family: var(--font-heading, serif);
  font-size: var(--fs-h2, 1.7rem);
  color: var(--accent, #6A8EC1);
  font-weight: 700;
}
.stat-card .label {
  font-family: var(--font-label, sans-serif);
  font-size: var(--fs-caption, 0.78rem);
  color: var(--ink-light, #888);
  margin-top: 0.25rem;
}

/* Chart area */
.chart-area {
  border: 1px dashed var(--rule, #ddd);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-light, #888);
  font-family: var(--font-label, sans-serif);
  font-size: var(--fs-caption, 0.78rem);
  position: relative;
}

/* Footer */
.footer {
  border-top: var(--rule-weight, 1px) solid var(--rule, #ddd);
  padding-top: 1rem;
  font-family: var(--font-label, sans-serif);
  font-size: var(--fs-caption, 0.78rem);
  color: var(--ink-light, #888);
  display: flex;
  justify-content: space-between;
}
`;
  fs.writeFileSync(path.join(projectDir, 'style.css'), styleCSS);

  // HTML
  const chartBlocks = layout === 'horizontal'
    ? `<aside class="sidebar">
        <div class="stat-cards">
          <div class="stat-card"><div class="value">1,234</div><div class="label">Metric A</div></div>
          <div class="stat-card"><div class="value">56%</div><div class="label">Metric B</div></div>
          <div class="stat-card"><div class="value">890</div><div class="label">Metric C</div></div>
        </div>
      </aside>
      <main>
        <div class="chart-area" id="chart-1">Chart 1 — Load data/sample.json with D3</div>
      </main>`
    : `<div class="stat-cards">
        <div class="stat-card"><div class="value">1,234</div><div class="label">Metric A</div></div>
        <div class="stat-card"><div class="value">56%</div><div class="label">Metric B</div></div>
        <div class="stat-card"><div class="value">890</div><div class="label">Metric C</div></div>
      </div>
      <div class="chart-area" id="chart-1">Chart 1 — Load data/sample.json with D3</div>
      <div class="chart-area" id="chart-2">Chart 2 — Replace with D3 visualization</div>`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} — ${style.name}</title>
  <link rel="stylesheet" href="style.css" />
  <script src="https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js"></script>
</head>
<body data-style="${styleName}">
  <div class="page">
    <!-- Header -->
    <header class="header">
      <h1>${title}</h1>
      <p class="subtitle">Data visualization &middot; Style: ${style.name}</p>
    </header>

    <!-- Content (${layout} layout) -->
    <div class="infographic">
      ${chartBlocks}
    </div>

    <!-- Footer -->
    <footer class="footer">
      <span>Source: your-data-source</span>
      <span>Built with maestro-creative</span>
    </footer>
  </div>

  <script src="main.js"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(projectDir, 'index.html'), html);

  // main.js with D3 starter
  const mainJS = `/**
 * ${title} — D3.js visualization
 * Style: ${style.name} (${style.era})
 * Layout: ${layout}
 */

// Sample data — replace with your own
const sampleData = [
  { label: 'Category A', value: 30 },
  { label: 'Category B', value: 45 },
  { label: 'Category C', value: 20 },
  { label: 'Category D', value: 55 },
  { label: 'Category E', value: 35 },
];

// Get style colors from CSS custom properties
const root = getComputedStyle(document.documentElement);
const accent = root.getPropertyValue('--accent').trim() || '#6A8EC1';
const accentSecondary = root.getPropertyValue('--accent-secondary').trim() || '#D4A06A';
const ink = root.getPropertyValue('--ink').trim() || '#333';
const inkLight = root.getPropertyValue('--ink-light').trim() || '#888';

// Chart 1 — Bar chart
const chart1 = d3.select('#chart-1');
chart1.html(''); // Clear placeholder
const margin = { top: 20, right: 20, bottom: 40, left: 40 };
const rect1 = chart1.node().getBoundingClientRect();
const w = rect1.width - margin.left - margin.right;
const h = rect1.height - margin.top - margin.bottom;

if (w > 0 && h > 0) {
  const svg = chart1.append('svg')
    .attr('width', w + margin.left + margin.right)
    .attr('height', h + margin.top + margin.bottom)
    .append('g')
    .attr('transform', \`translate(\${margin.left},\${margin.top})\`);

  const x = d3.scaleBand().domain(sampleData.map(d => d.label)).range([0, w]).padding(0.3);
  const y = d3.scaleLinear().domain([0, d3.max(sampleData, d => d.value)]).nice().range([h, 0]);

  svg.selectAll('.bar')
    .data(sampleData)
    .join('rect')
    .attr('class', 'bar')
    .attr('x', d => x(d.label))
    .attr('y', d => y(d.value))
    .attr('width', x.bandwidth())
    .attr('height', d => h - y(d.value))
    .attr('fill', accent);

  svg.append('g').attr('transform', \`translate(0,\${h})\`).call(d3.axisBottom(x))
    .selectAll('text').attr('fill', inkLight);
  svg.append('g').call(d3.axisLeft(y).ticks(5))
    .selectAll('text').attr('fill', inkLight);
}

console.log('[maestro-creative] Infographic loaded — ${styleName} / ${layout}');
`;
  fs.writeFileSync(path.join(projectDir, 'main.js'), mainJS);

  // Sample data
  const sampleJSON = JSON.stringify([
    { label: 'Category A', value: 30 },
    { label: 'Category B', value: 45 },
    { label: 'Category C', value: 20 },
    { label: 'Category D', value: 55 },
    { label: 'Category E', value: 35 },
  ], null, 2);
  fs.writeFileSync(path.join(projectDir, 'data/sample.json'), sampleJSON + '\n');

  success(`Created infographic project → ${projectDir}`);
  console.log('');
  info('Open in browser or serve:');
  console.log(`  npx serve ${projectDir}`);
}

/**
 * Scaffold from a named template (scroll-story or dashboard).
 */
function scaffoldFromTemplate(templateName, ctx, projectDir) {
  const template = require(`./templates/${templateName}`);

  info(`Scaffolding infographic "${ctx.title}" (${templateName} / ${ctx.style.name}) → ${projectDir}`);

  fs.mkdirSync(path.join(projectDir, 'data'), { recursive: true });

  fs.writeFileSync(path.join(projectDir, 'index.html'), template.buildHTML(ctx));
  fs.writeFileSync(path.join(projectDir, 'style.css'), template.buildCSS(ctx));
  fs.writeFileSync(path.join(projectDir, 'main.js'), template.buildMainJS(ctx));
  fs.writeFileSync(path.join(projectDir, 'package.json'), template.buildPackageJSON(ctx));

  // Sample data
  const sampleJSON = JSON.stringify([
    { label: 'Category A', value: 30 },
    { label: 'Category B', value: 45 },
    { label: 'Category C', value: 20 },
    { label: 'Category D', value: 55 },
    { label: 'Category E', value: 35 },
  ], null, 2);
  fs.writeFileSync(path.join(projectDir, 'data/sample.json'), sampleJSON + '\n');

  success(`Created ${templateName} infographic → ${projectDir}`);
  console.log('');
  info('Install deps and serve:');
  console.log(`  cd ${projectDir} && npm install && npm run dev`);
}

/**
 * Scaffold an individual chart component.
 *
 * Usage: creative infographic chart <type> <dir> [--style <slug>]
 */
async function chartCommand() {
  const { values, positionals } = parseHandbookArgs({
    style: { type: 'string', short: 's' },
  });

  const chartType = positionals.find(p => p !== 'infographic' && p !== 'chart');
  const dirArg = positionals.filter(p => p !== 'infographic' && p !== 'chart')[1];

  const { CHART_TYPES } = require('./templates/charts');

  if (!chartType || !CHART_TYPES.includes(chartType)) {
    fatal(`Usage: creative infographic chart <type> <dir> [--style <slug>]\nTypes: ${CHART_TYPES.join(', ')}`);
  }
  if (!dirArg) {
    fatal('Usage: creative infographic chart <type> <dir> [--style <slug>]');
  }

  const projectDir = path.resolve(dirArg);
  const styleName = values.style || 'impressionism';

  // Load art style
  const { loadStyle, getStyleCSS, getStyleFonts } = require('../../core/style-loader');
  let style, cssVars, fontsQuery;
  try {
    style = loadStyle(styleName);
    cssVars = getStyleCSS(styleName);
    fontsQuery = getStyleFonts(styleName);
  } catch (err) {
    fatal(err.message);
  }

  const ctx = { title: `${chartType} chart`, styleName, style, cssVars, fontsQuery };

  info(`Scaffolding ${chartType} chart (${style.name}) → ${projectDir}`);

  fs.mkdirSync(projectDir, { recursive: true });

  const { scaffoldChart } = require('./templates/charts');
  const { html, css, js } = scaffoldChart(chartType, ctx);

  fs.writeFileSync(path.join(projectDir, 'index.html'), html);
  fs.writeFileSync(path.join(projectDir, 'style.css'), css);
  fs.writeFileSync(path.join(projectDir, 'chart.js'), js);

  success(`Created ${chartType} chart → ${projectDir}`);
  console.log('');
  info('Open in browser:');
  console.log(`  npx serve ${projectDir}`);
}

module.exports = { newInfographic, chartCommand };
