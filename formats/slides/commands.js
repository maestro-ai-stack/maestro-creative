/**
 * slides/commands.js
 * Scaffold a new HTML slide deck from presets.
 */

const fs = require('fs');
const path = require('path');

/* ── Preset CSS variable blocks ── */
const PRESETS = {
  'bold-signal': {
    name: 'Bold Signal',
    fonts: `@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Space+Grotesk:wght@400;600&display=swap');`,
    vars: `--bg: #0d0d0d; --text: #f5f5f5; --accent: #ff5722; --card-bg: #1a1a2e;
      --font-heading: 'Archivo Black', sans-serif; --font-body: 'Space Grotesk', sans-serif;`,
  },
  'electric-studio': {
    name: 'Electric Studio',
    fonts: `@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;800&display=swap');`,
    vars: `--bg: #0a1628; --text: #e8f0fe; --accent: #2979ff; --card-bg: #122040;
      --font-heading: 'Manrope', sans-serif; --font-body: 'Manrope', sans-serif;`,
  },
  'creative-voltage': {
    name: 'Creative Voltage',
    fonts: `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Space+Mono&display=swap');`,
    vars: `--bg: #0b0c10; --text: #e0e0e0; --accent: #00e5ff; --accent2: #eeff41; --card-bg: #141821;
      --font-heading: 'Syne', sans-serif; --font-body: 'Space Mono', monospace;`,
  },
  'dark-botanical': {
    name: 'Dark Botanical',
    fonts: `@import url('https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,400;0,600;1,400&family=IBM+Plex+Sans:wght@300;400;600&display=swap');`,
    vars: `--bg: #1a1f16; --text: #e8e4d9; --accent: #8fbc8f; --card-bg: #252b1f;
      --font-heading: 'Cormorant', serif; --font-body: 'IBM Plex Sans', sans-serif;`,
  },
  'notebook-tabs': {
    name: 'Notebook Tabs',
    fonts: `@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@400;500;700&display=swap');`,
    vars: `--bg: #faf6f0; --text: #2d2d2d; --accent: #e85d3a; --card-bg: #ffffff;
      --font-heading: 'Bodoni Moda', serif; --font-body: 'DM Sans', sans-serif;`,
  },
  'pastel-geometry': {
    name: 'Pastel Geometry',
    fonts: `@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap');`,
    vars: `--bg: #f0e6f6; --text: #2d2d3f; --accent: #7c4dff; --card-bg: #ffffff;
      --font-heading: 'Plus Jakarta Sans', sans-serif; --font-body: 'Plus Jakarta Sans', sans-serif;`,
  },
  'split-pastel': {
    name: 'Split Pastel',
    fonts: `@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&display=swap');`,
    vars: `--bg: #fce4ec; --text: #2d2d2d; --accent: #e91e63; --accent2: #7c4dff; --card-bg: #ffffff;
      --font-heading: 'Outfit', sans-serif; --font-body: 'Outfit', sans-serif;`,
  },
  'vintage-editorial': {
    name: 'Vintage Editorial',
    fonts: `@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,700;1,400&family=Work+Sans:wght@400;500;600&display=swap');`,
    vars: `--bg: #faf3e0; --text: #3e2c1c; --accent: #c75000; --card-bg: #fff8ec;
      --font-heading: 'Fraunces', serif; --font-body: 'Work Sans', sans-serif;`,
  },
  'neon-cyber': {
    name: 'Neon Cyber',
    fonts: `@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Rajdhani:wght@400;600&display=swap');`,
    vars: `--bg: #0a0e27; --text: #e0e0e0; --accent: #00e5ff; --accent2: #ff00ff; --card-bg: #111633;
      --font-heading: 'Orbitron', sans-serif; --font-body: 'Rajdhani', sans-serif;`,
  },
  'terminal-green': {
    name: 'Terminal Green',
    fonts: `@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap');`,
    vars: `--bg: #0c0c0c; --text: #33ff33; --accent: #33ff33; --card-bg: #1a1a1a;
      --font-heading: 'JetBrains Mono', monospace; --font-body: 'JetBrains Mono', monospace;`,
  },
  'swiss-modern': {
    name: 'Swiss Modern',
    fonts: `@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800&display=swap');`,
    vars: `--bg: #ffffff; --text: #1a1a1a; --accent: #e53935; --card-bg: #f5f5f5;
      --font-heading: 'Archivo', sans-serif; --font-body: 'Archivo', sans-serif;`,
  },
  'paper-ink': {
    name: 'Paper & Ink',
    fonts: `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap');`,
    vars: `--bg: #fffef5; --text: #1a1a1a; --accent: #2d2d2d; --card-bg: #f8f6ed;
      --font-heading: 'Cormorant Garamond', serif; --font-body: 'Cormorant Garamond', serif;`,
  },
};

/**
 * Parse CLI-style args from a string.
 * Supports: --preset bold-signal --title "My Deck" --count 8
 */
function parseArgs(argsStr) {
  const result = { preset: 'bold-signal', title: 'Untitled Presentation', count: 12 };
  if (!argsStr) return result;

  const tokens = argsStr.match(/"[^"]*"|\S+/g) || [];
  for (let i = 0; i < tokens.length; i++) {
    const key = tokens[i].replace(/^--/, '');
    const val = tokens[i + 1] ? tokens[i + 1].replace(/^"|"$/g, '') : undefined;
    if (key === 'preset' && val) { result.preset = val; i++; }
    else if (key === 'title' && val) { result.title = val; i++; }
    else if (key === 'count' && val) { result.count = parseInt(val, 10) || 12; i++; }
  }
  return result;
}

/**
 * Read scaffold file contents from the scaffolds directory.
 */
function readScaffold(filename) {
  const scaffoldDir = path.join(__dirname, 'scaffolds');
  return fs.readFileSync(path.join(scaffoldDir, filename), 'utf-8');
}

/**
 * Generate placeholder slide HTML blocks.
 */
function generateSlides(count, title) {
  const slides = [];

  // Slide 1: Title slide
  slides.push(`    <section class="slide" style="justify-content: center; align-items: center; text-align: center;">
      <div class="slide-content" style="align-items: center;">
        <h1 style="font-size: var(--title-size); font-family: var(--font-heading);">${title}</h1>
        <p style="font-size: var(--h2-size); opacity: 0.7; font-family: var(--font-body);">Slide 1 of ${count}</p>
      </div>
    </section>`);

  // Content slides
  for (let i = 2; i <= count; i++) {
    slides.push(`    <section class="slide">
      <div class="slide-content">
        <h2 style="font-size: var(--h2-size); font-family: var(--font-heading); color: var(--accent);">Slide ${i}</h2>
        <ul style="font-size: var(--body-size); font-family: var(--font-body); list-style: none; display: flex; flex-direction: column; gap: 0.75em;">
          <li>Placeholder bullet point A</li>
          <li>Placeholder bullet point B</li>
          <li>Placeholder bullet point C</li>
        </ul>
      </div>
    </section>`);
  }

  return slides.join('\n\n');
}

/**
 * Build a self-contained HTML presentation file.
 */
function buildHTML({ preset, title, count }) {
  const theme = PRESETS[preset];
  if (!theme) {
    const available = Object.keys(PRESETS).join(', ');
    throw new Error(`Unknown preset "${preset}". Available: ${available}`);
  }

  const baseCSS = readScaffold('base.css');
  const navJS = readScaffold('keyboard_nav.js');
  const slidesHTML = generateSlides(count, title);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    /* ── Font imports ── */
    ${theme.fonts}

    /* ── Base slide system ── */
    ${baseCSS}

    /* ── Theme: ${theme.name} ── */
    :root {
      ${theme.vars}
    }
    html, body {
      background: var(--bg);
      color: var(--text);
      font-family: var(--font-body);
    }
    h1, h2, h3 { font-family: var(--font-heading); }

    /* ── Slide counter (bottom-right) ── */
    .slide::after {
      content: attr(data-slide);
      position: absolute;
      bottom: 1rem; right: 1.5rem;
      font-size: var(--small-size);
      opacity: 0.4;
      font-family: var(--font-body);
    }
  </style>
</head>
<body>

${slidesHTML}

  <script>
    /* ── Number slides ── */
    document.querySelectorAll('.slide').forEach((s, i) => s.dataset.slide = i + 1);

    /* ── Keyboard navigation ── */
    ${navJS}
  </script>
</body>
</html>`;
}

/**
 * newSlides — scaffold a new slide deck project.
 *
 * @param {string} destDir - Target directory for the project
 * @param {string} [argsStr] - CLI-style args: --preset, --title, --count
 */
function newSlides(destDir, argsStr) {
  const opts = parseArgs(argsStr);

  // Create project directory structure
  fs.mkdirSync(path.join(destDir, 'assets'), { recursive: true });

  // Copy scaffold files into assets/
  const baseCSS = readScaffold('base.css');
  const navJS = readScaffold('keyboard_nav.js');
  fs.writeFileSync(path.join(destDir, 'assets', 'base.css'), baseCSS);
  fs.writeFileSync(path.join(destDir, 'assets', 'keyboard_nav.js'), navJS);

  // Generate the self-contained index.html
  const html = buildHTML(opts);
  fs.writeFileSync(path.join(destDir, 'index.html'), html);

  // Write slides.json metadata
  const meta = {
    format: 'slides',
    preset: opts.preset,
    title: opts.title,
    slideCount: opts.count,
    createdAt: new Date().toISOString(),
  };
  fs.writeFileSync(path.join(destDir, 'slides.json'), JSON.stringify(meta, null, 2) + '\n');

  return {
    dir: destDir,
    file: path.join(destDir, 'index.html'),
    preset: opts.preset,
    title: opts.title,
    slideCount: opts.count,
  };
}

/**
 * CLI wrapper — parses process.argv when invoked from creative CLI.
 */
async function newSlidesCLI() {
  const { parseHandbookArgs, fatal, info, success } = require('../../cli/lib/args');
  const { values, positionals } = parseHandbookArgs({
    preset: { type: 'string', short: 'p' },
    title:  { type: 'string', short: 't' },
    count:  { type: 'string', short: 'c' },
  });

  const destDir = positionals.find(p => p !== 'slides' && p !== 'new');
  if (!destDir) fatal('Usage: creative slides new <dir> [--preset <p>] [--title "Title"] [--count 12]');

  const dir = path.resolve(destDir);
  const argsStr = [
    values.preset ? `--preset ${values.preset}` : '',
    values.title ? `--title "${values.title}"` : '',
    values.count ? `--count ${values.count}` : '',
  ].filter(Boolean).join(' ');

  info(`Scaffolding slides → ${dir}`);
  const result = newSlides(dir, argsStr);
  success(`Created presentation: ${result.file} (${result.slideCount} slides, preset: ${result.preset})`);
  info(`Open in browser: open ${result.file}`);
}

module.exports = { newSlides, newSlidesCLI, buildHTML, parseArgs, PRESETS };
