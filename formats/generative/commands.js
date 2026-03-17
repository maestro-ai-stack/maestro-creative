/**
 * generative/commands.js — Generative art format: p5.js sketches with art style colors
 */
const fs = require('node:fs');
const path = require('node:path');
const { parseHandbookArgs, fatal, info, success } = require('../../cli/lib/args');

const ALGORITHMS = [
  'flow-field', 'particle-system', 'voronoi',
  'cellular-automata', 'fractal', 'wave',
];

const SKETCH_TEMPLATES = {
  'flow-field': `
  // Flow field — Perlin noise vector field
  let cols, rows;
  const scale = 20;
  let particles = [];
  const numParticles = 800;

  function setup() {
    createCanvas(windowWidth, windowHeight);
    cols = floor(width / scale);
    rows = floor(height / scale);
    background(PALETTE.paper);

    for (let i = 0; i < numParticles; i++) {
      particles.push(createVector(random(width), random(height)));
    }
  }

  function draw() {
    for (let p of particles) {
      let angle = noise(p.x / scale * 0.1, p.y / scale * 0.1, frameCount * 0.005) * TWO_PI * 2;
      let v = p5.Vector.fromAngle(angle).mult(2);
      let col = lerpColor(color(PALETTE.accent), color(PALETTE.accentSecondary), noise(p.x * 0.01, p.y * 0.01));
      stroke(red(col), green(col), blue(col), 30);
      strokeWeight(1);
      point(p.x, p.y);
      p.add(v);
      if (p.x < 0 || p.x > width || p.y < 0 || p.y > height) {
        p.set(random(width), random(height));
      }
    }
  }`,

  'particle-system': `
  // Particle system — gravitational attraction
  let particles = [];

  function setup() {
    createCanvas(windowWidth, windowHeight);
    background(PALETTE.paper);
  }

  function draw() {
    background(red(color(PALETTE.paper)), green(color(PALETTE.paper)), blue(color(PALETTE.paper)), 10);
    if (frameCount % 2 === 0 && particles.length < 300) {
      particles.push({
        pos: createVector(width / 2 + random(-100, 100), height / 2 + random(-100, 100)),
        vel: p5.Vector.random2D().mult(random(1, 3)),
        life: 255,
        col: random([PALETTE.accent, PALETTE.accentSecondary, PALETTE.accentLight]),
      });
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      let p = particles[i];
      let gravity = createVector(mouseX - p.pos.x, mouseY - p.pos.y).normalize().mult(0.3);
      p.vel.add(gravity);
      p.pos.add(p.vel);
      p.life -= 0.8;
      noStroke();
      fill(red(color(p.col)), green(color(p.col)), blue(color(p.col)), p.life);
      ellipse(p.pos.x, p.pos.y, 6);
      if (p.life <= 0) particles.splice(i, 1);
    }
  }`,

  'voronoi': `
  // Voronoi — seed-based tessellation
  let seeds = [];
  const numSeeds = 40;

  function setup() {
    createCanvas(windowWidth, windowHeight);
    for (let i = 0; i < numSeeds; i++) {
      seeds.push({
        x: random(width), y: random(height),
        vx: random(-0.5, 0.5), vy: random(-0.5, 0.5),
        col: random([PALETTE.accent, PALETTE.accentSecondary, PALETTE.accentLight, PALETTE.paper]),
      });
    }
    noStroke();
  }

  function draw() {
    loadPixels();
    for (let x = 0; x < width; x += 4) {
      for (let y = 0; y < height; y += 4) {
        let minDist = Infinity, closest = 0;
        for (let i = 0; i < seeds.length; i++) {
          let d = dist(x, y, seeds[i].x, seeds[i].y);
          if (d < minDist) { minDist = d; closest = i; }
        }
        let c = color(seeds[closest].col);
        for (let dx = 0; dx < 4; dx++) {
          for (let dy = 0; dy < 4; dy++) {
            let idx = 4 * ((y + dy) * width + (x + dx));
            pixels[idx] = red(c); pixels[idx+1] = green(c);
            pixels[idx+2] = blue(c); pixels[idx+3] = 255;
          }
        }
      }
    }
    updatePixels();

    // Move seeds
    for (let s of seeds) {
      s.x += s.vx; s.y += s.vy;
      if (s.x < 0 || s.x > width) s.vx *= -1;
      if (s.y < 0 || s.y > height) s.vy *= -1;
    }

    // Draw seed points
    fill(PALETTE.ink);
    for (let s of seeds) ellipse(s.x, s.y, 4);
  }`,

  'cellular-automata': `
  // Cellular automata — Game of Life variant
  let grid, next;
  const res = 8;
  let cols, rows;

  function setup() {
    createCanvas(windowWidth, windowHeight);
    cols = floor(width / res);
    rows = floor(height / res);
    grid = make2DArray(cols, rows);
    next = make2DArray(cols, rows);
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++)
        grid[i][j] = random() > 0.7 ? 1 : 0;
  }

  function make2DArray(c, r) {
    return Array.from({ length: c }, () => Array(r).fill(0));
  }

  function draw() {
    background(PALETTE.paper);
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        if (grid[i][j] === 1) {
          let age = noise(i * 0.1, j * 0.1, frameCount * 0.01);
          fill(lerpColor(color(PALETTE.accent), color(PALETTE.accentSecondary), age));
          noStroke();
          rect(i * res, j * res, res - 1, res - 1);
        }
      }
    }
    // Compute next generation
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        let neighbors = 0;
        for (let di = -1; di <= 1; di++)
          for (let dj = -1; dj <= 1; dj++) {
            if (di === 0 && dj === 0) continue;
            let ni = (i + di + cols) % cols, nj = (j + dj + rows) % rows;
            neighbors += grid[ni][nj];
          }
        if (grid[i][j] === 1 && (neighbors < 2 || neighbors > 3)) next[i][j] = 0;
        else if (grid[i][j] === 0 && neighbors === 3) next[i][j] = 1;
        else next[i][j] = grid[i][j];
      }
    }
    [grid, next] = [next, grid];
  }`,

  'fractal': `
  // Fractal — recursive tree
  let angle = 0;

  function setup() {
    createCanvas(windowWidth, windowHeight);
  }

  function draw() {
    background(PALETTE.paper);
    angle = map(sin(frameCount * 0.02), -1, 1, PI / 8, PI / 3);
    translate(width / 2, height);
    stroke(PALETTE.ink);
    strokeWeight(2);
    branch(height / 4, 0);
  }

  function branch(len, depth) {
    let sw = map(len, 2, height / 4, 0.5, 4);
    strokeWeight(sw);
    let col = lerpColor(color(PALETTE.accent), color(PALETTE.accentSecondary), depth / 10);
    stroke(red(col), green(col), blue(col), map(len, 2, height / 4, 100, 255));
    line(0, 0, 0, -len);
    translate(0, -len);
    if (len > 4) {
      push(); rotate(angle); branch(len * 0.67, depth + 1); pop();
      push(); rotate(-angle); branch(len * 0.67, depth + 1); pop();
      if (random() > 0.5) { push(); rotate(angle * 0.5); branch(len * 0.5, depth + 1); pop(); }
    }
  }`,

  'wave': `
  // Wave — sine wave interference
  function setup() {
    createCanvas(windowWidth, windowHeight);
    noFill();
  }

  function draw() {
    background(PALETTE.paper);
    let colors = [PALETTE.accent, PALETTE.accentSecondary, PALETTE.accentLight];

    for (let w = 0; w < 3; w++) {
      stroke(red(color(colors[w])), green(color(colors[w])), blue(color(colors[w])), 120);
      strokeWeight(1.5);
      beginShape();
      for (let x = 0; x < width; x += 2) {
        let y = height / 2;
        y += sin(x * 0.01 + frameCount * 0.03 + w * 2) * 80;
        y += sin(x * 0.02 - frameCount * 0.01 + w * 4) * 40;
        y += sin(x * 0.005 + frameCount * 0.02) * 60;
        y += w * 30 - 30;
        vertex(x, y);
      }
      endShape();
    }

    // Dots at intersections
    for (let x = 0; x < width; x += 20) {
      let y1 = height/2 + sin(x*0.01 + frameCount*0.03)*80 + sin(x*0.02 - frameCount*0.01)*40;
      let y2 = height/2 + sin(x*0.01 + frameCount*0.03 + 2)*80 + sin(x*0.02 - frameCount*0.01 + 4)*40 + 30;
      if (abs(y1 - y2) < 5) {
        fill(PALETTE.accent);
        noStroke();
        ellipse(x, (y1+y2)/2, 6);
        noFill();
      }
    }
  }`,
};

/**
 * Scaffold a p5.js generative art project.
 *
 * Options:
 *   --algorithm <type>  Algorithm: flow-field|particle-system|voronoi|cellular-automata|fractal|wave
 *   --style <slug>      Art style for color palette (default: impressionism)
 *   --title <string>    Sketch title
 */
async function newGenerative() {
  const { values, positionals } = parseHandbookArgs({
    algorithm: { type: 'string', short: 'a' },
    style:     { type: 'string', short: 's' },
    title:     { type: 'string' },
  });

  const positionalPath = positionals.find(
    p => p !== 'generative' && p !== 'new'
  );
  if (!positionalPath) fatal('Usage: creative generative new <dir> [--algorithm <type>] [--style <slug>]');

  const projectDir = path.resolve(positionalPath);
  const algorithm = values.algorithm || 'flow-field';
  const styleName = values.style || 'impressionism';
  const title = values.title || `Generative ${algorithm}`;

  if (!ALGORITHMS.includes(algorithm)) {
    fatal(`Invalid algorithm: "${algorithm}". Valid: ${ALGORITHMS.join(', ')}`);
  }

  // Load art style for colors
  const { loadStyle, getStyleCSS, getStyleFonts } = require('../../core/style-loader');
  let style, cssVars, fontsQuery;
  try {
    style = loadStyle(styleName);
    cssVars = getStyleCSS(styleName);
    fontsQuery = getStyleFonts(styleName);
  } catch (err) {
    fatal(err.message);
  }

  info(`Scaffolding generative "${title}" (${algorithm} / ${style.name}) → ${projectDir}`);

  fs.mkdirSync(projectDir, { recursive: true });

  // Extract hex colors from CSS vars for p5.js palette
  const hexRe = /#[0-9A-Fa-f]{6}/g;
  const colorMap = {};
  for (const line of cssVars.split('\n')) {
    if (line.includes('--paper:')) colorMap.paper = (line.match(hexRe) || ['#F7F3ED'])[0];
    if (line.includes('--ink:') && !line.includes('--ink-')) colorMap.ink = (line.match(hexRe) || ['#333'])[0];
    if (line.includes('--accent:') && !line.includes('secondary') && !line.includes('light')) colorMap.accent = (line.match(hexRe) || ['#6A8EC1'])[0];
    if (line.includes('--accent-secondary:')) colorMap.accentSecondary = (line.match(hexRe) || ['#D4A06A'])[0];
    if (line.includes('--accent-light:')) colorMap.accentLight = (line.match(hexRe) || ['#C3B8D4'])[0];
  }
  colorMap.paper = colorMap.paper || '#F7F3ED';
  colorMap.ink = colorMap.ink || '#333333';
  colorMap.accent = colorMap.accent || '#6A8EC1';
  colorMap.accentSecondary = colorMap.accentSecondary || '#D4A06A';
  colorMap.accentLight = colorMap.accentLight || '#C3B8D4';

  const sketchCode = SKETCH_TEMPLATES[algorithm] || SKETCH_TEMPLATES['flow-field'];

  const fontsLink = fontsQuery
    ? `<link rel="preconnect" href="https://fonts.googleapis.com">\n  <link href="https://fonts.googleapis.com/css2?family=${fontsQuery}&display=swap" rel="stylesheet">`
    : '';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} — ${style.name}</title>
  ${fontsLink}
  <script src="https://cdn.jsdelivr.net/npm/p5@1.11.0/lib/p5.min.js"></script>
  <style>
    html, body { margin: 0; padding: 0; overflow: hidden; background: ${colorMap.paper}; }
    canvas { display: block; }
    #info {
      position: fixed;
      bottom: 1rem;
      left: 1rem;
      font-family: var(--font-label, 'Helvetica Neue', sans-serif);
      font-size: 0.75rem;
      color: ${colorMap.ink};
      opacity: 0.5;
    }
  </style>
</head>
<body>
  <div id="info">${title} &middot; ${style.name} &middot; ${algorithm}</div>

  <script>
  // Palette extracted from ${style.name} (${style.era})
  const PALETTE = {
    paper: '${colorMap.paper}',
    ink: '${colorMap.ink}',
    accent: '${colorMap.accent}',
    accentSecondary: '${colorMap.accentSecondary}',
    accentLight: '${colorMap.accentLight}',
  };
  ${sketchCode}

  function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
  }
  </script>
</body>
</html>
`;
  fs.writeFileSync(path.join(projectDir, 'index.html'), html);

  success(`Created generative sketch → ${projectDir}/index.html`);
  console.log('');
  info('Open in browser:');
  console.log(`  open ${projectDir}/index.html`);
  info('Or serve locally:');
  console.log(`  npx serve ${projectDir}`);
}

module.exports = { newGenerative };
