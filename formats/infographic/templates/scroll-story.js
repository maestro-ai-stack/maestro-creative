/**
 * scroll-story.js — Scrollama + D3 narrative infographic template.
 *
 * Vertical scroll narrative with sticky chart area + scrolling text triggers.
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
  <title>${ctx.title} — Scroll Story</title>
  ${fontsHref}
  <link rel="stylesheet" href="style.css" />
</head>
<body data-style="${ctx.styleName}">

  <header class="intro">
    <h1>${ctx.title}</h1>
    <p class="subtitle">Scroll to explore the data</p>
  </header>

  <section id="scrolly">
    <div class="sticky-chart">
      <svg id="chart" width="100%" height="100%"></svg>
    </div>

    <div class="steps">
      <div class="step" data-step="0">
        <h2>Chapter 1</h2>
        <p>Introduce the dataset and context. The chart on the left will transition to match each narrative step.</p>
      </div>
      <div class="step" data-step="1">
        <h2>Chapter 2</h2>
        <p>Highlight a key trend. D3 transitions morph the chart to reveal the pattern.</p>
      </div>
      <div class="step" data-step="2">
        <h2>Chapter 3</h2>
        <p>Drill into an outlier or comparison. The chart zooms or filters to focus.</p>
      </div>
      <div class="step" data-step="3">
        <h2>Chapter 4</h2>
        <p>Conclude with the takeaway. Chart returns to an overview with annotations.</p>
      </div>
    </div>
  </section>

  <footer class="outro">
    <p>Source: your-data-source &middot; Built with maestro-creative</p>
  </footer>

  <script src="https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js"></script>
  <script src="https://unpkg.com/scrollama@3/dist/scrollama.min.js"></script>
  <script src="https://unpkg.com/intersection-observer@0.12.2/intersection-observer.js"></script>
  <script src="main.js"></script>
</body>
</html>`;
}

/**
 * @param {{ style: object, cssVars: string }} ctx
 */
function buildCSS(ctx) {
  return `/* Scroll Story — Art Style: ${ctx.style.name} (${ctx.style.era}) */
${ctx.cssVars}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: var(--paper, #fff);
  color: var(--ink, #333);
  font-family: var(--font-body, sans-serif);
  line-height: 1.6;
}

/* ── Intro / Outro ── */
.intro, .outro {
  max-width: 680px;
  margin: 0 auto;
  padding: 4rem 1.5rem;
  text-align: center;
}
.intro h1 {
  font-family: var(--font-heading, serif);
  font-size: var(--fs-h1, 2.5rem);
  line-height: 1.15;
}
.intro .subtitle {
  font-family: var(--font-label, sans-serif);
  font-size: var(--fs-body, 1rem);
  color: var(--ink-light, #888);
  margin-top: 0.5rem;
}
.outro p {
  font-family: var(--font-label, sans-serif);
  font-size: var(--fs-caption, 0.78rem);
  color: var(--ink-light, #888);
}

/* ── Scrolly container ── */
#scrolly {
  position: relative;
  display: flex;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

/* ── Sticky chart ── */
.sticky-chart {
  position: sticky;
  top: 2rem;
  flex: 0 0 55%;
  height: calc(100vh - 4rem);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed var(--rule, #ddd);
  border-radius: 4px;
}

/* ── Steps ── */
.steps {
  flex: 0 0 40%;
  padding: 40vh 0;
}
.step {
  padding: 2rem 1.5rem;
  margin-bottom: 60vh;
  background: color-mix(in srgb, var(--paper, #fff) 92%, var(--accent, #6A8EC1));
  border-left: 3px solid var(--accent, #6A8EC1);
  opacity: 0.3;
  transition: opacity 0.3s ease;
}
.step.is-active {
  opacity: 1;
}
.step h2 {
  font-family: var(--font-heading, serif);
  font-size: var(--fs-h2, 1.5rem);
  margin-bottom: 0.5rem;
}
.step p {
  font-family: var(--font-body, sans-serif);
  font-size: var(--fs-body, 1rem);
  color: var(--ink, #333);
}

/* ── Responsive ── */
@media (max-width: 768px) {
  #scrolly { flex-direction: column; }
  .sticky-chart { position: relative; top: 0; height: 50vh; flex: none; }
  .steps { padding: 2rem 0; }
  .step { margin-bottom: 2rem; }
}`;
}

/**
 * @param {{ title: string, styleName: string, style: object }} ctx
 */
function buildMainJS(ctx) {
  return `/**
 * ${ctx.title} — Scroll Story (Scrollama + D3)
 * Style: ${ctx.style.name} (${ctx.style.era})
 */

// ── Sample data for each step ──
const datasets = [
  // Step 0 — overview
  [
    { label: 'A', value: 30 },
    { label: 'B', value: 45 },
    { label: 'C', value: 20 },
    { label: 'D', value: 55 },
    { label: 'E', value: 35 },
  ],
  // Step 1 — highlight trend
  [
    { label: 'A', value: 30 },
    { label: 'B', value: 60 },
    { label: 'C', value: 40 },
    { label: 'D', value: 75 },
    { label: 'E', value: 50 },
  ],
  // Step 2 — zoom on outlier
  [
    { label: 'D', value: 75 },
  ],
  // Step 3 — annotated overview
  [
    { label: 'A', value: 30 },
    { label: 'B', value: 60 },
    { label: 'C', value: 40 },
    { label: 'D', value: 75 },
    { label: 'E', value: 50 },
  ],
];

// ── Style tokens ──
const root = getComputedStyle(document.documentElement);
const accent = root.getPropertyValue('--accent').trim() || '#6A8EC1';
const accentSecondary = root.getPropertyValue('--accent-secondary').trim() || '#D4A06A';
const ink = root.getPropertyValue('--ink').trim() || '#333';
const inkLight = root.getPropertyValue('--ink-light').trim() || '#888';

// ── Chart setup ──
const chartEl = document.querySelector('#chart');
const margin = { top: 30, right: 30, bottom: 40, left: 50 };
let width, height, svg, x, y;

function initChart() {
  const rect = chartEl.parentElement.getBoundingClientRect();
  width = rect.width - margin.left - margin.right;
  height = rect.height - margin.top - margin.bottom;

  d3.select('#chart').selectAll('*').remove();
  svg = d3.select('#chart')
    .attr('viewBox', \`0 0 \${rect.width} \${rect.height}\`)
    .append('g')
    .attr('transform', \`translate(\${margin.left},\${margin.top})\`);

  x = d3.scaleBand().range([0, width]).padding(0.3);
  y = d3.scaleLinear().range([height, 0]);

  svg.append('g').attr('class', 'axis-x').attr('transform', \`translate(0,\${height})\`);
  svg.append('g').attr('class', 'axis-y');

  updateChart(0);
}

function updateChart(stepIndex) {
  const data = datasets[stepIndex] || datasets[0];

  x.domain(data.map(d => d.label));
  y.domain([0, d3.max(data, d => d.value) * 1.1]).nice();

  const t = d3.transition().duration(600).ease(d3.easeCubicOut);

  // Bars
  const bars = svg.selectAll('.bar').data(data, d => d.label);
  bars.exit().transition(t).attr('height', 0).attr('y', height).remove();
  bars.enter().append('rect').attr('class', 'bar')
    .attr('x', d => x(d.label)).attr('width', x.bandwidth())
    .attr('y', height).attr('height', 0).attr('fill', accent)
    .merge(bars).transition(t)
    .attr('x', d => x(d.label)).attr('width', x.bandwidth())
    .attr('y', d => y(d.value)).attr('height', d => height - y(d.value))
    .attr('fill', accent);

  // Axes
  svg.select('.axis-x').transition(t).call(d3.axisBottom(x))
    .selectAll('text').attr('fill', inkLight);
  svg.select('.axis-y').transition(t).call(d3.axisLeft(y).ticks(5))
    .selectAll('text').attr('fill', inkLight);
}

// ── Scrollama ──
const scroller = scrollama();

scroller
  .setup({
    step: '.step',
    offset: 0.5,
    debug: false,
  })
  .onStepEnter(({ index, element }) => {
    document.querySelectorAll('.step').forEach(s => s.classList.remove('is-active'));
    element.classList.add('is-active');
    updateChart(index);
  });

window.addEventListener('resize', () => {
  initChart();
  scroller.resize();
});

initChart();
console.log('[maestro-creative] Scroll story loaded — ${ctx.styleName}');`;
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
      'scrollama': '^3.2.0',
      'intersection-observer': '^0.12.2',
    },
  }, null, 2) + '\n';
}

module.exports = { buildHTML, buildCSS, buildMainJS, buildPackageJSON };
