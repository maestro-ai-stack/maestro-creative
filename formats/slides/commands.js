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

const ENGINES = ['html', 'slidev', 'motion-canvas'];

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
    engine: { type: 'string', short: 'e' },
    style:  { type: 'string', short: 's' },
  });

  const engine = values.engine || 'html';
  if (!ENGINES.includes(engine)) {
    fatal(`Invalid engine: "${engine}". Valid: ${ENGINES.join(', ')}`);
  }

  const destDir = positionals.find(p => p !== 'slides' && p !== 'new');
  if (!destDir) fatal('Usage: creative slides new <dir> [--preset <p>] [--title "Title"] [--count 12] [--engine html|slidev|motion-canvas]');

  const dir = path.resolve(destDir);

  // ── Route to engine-specific scaffolds ──
  if (engine === 'slidev') {
    return scaffoldSlidev(dir, values);
  }
  if (engine === 'motion-canvas') {
    return scaffoldMotionCanvas(dir, values);
  }

  // ── Default: HTML engine ──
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

/**
 * Scaffold a Slidev project with art style theming.
 */
function scaffoldSlidev(dir, values) {
  const { parseHandbookArgs, fatal, info, success } = require('../../cli/lib/args');
  const { loadStyle, getStyleCSS, getStyleFonts } = require('../../core/style-loader');

  const styleName = values.style || values.preset || 'impressionism';
  const title = values.title || 'Untitled Presentation';
  const count = parseInt(values.count, 10) || 10;

  let style, cssVars, fontsQuery;
  try {
    style = loadStyle(styleName);
    cssVars = getStyleCSS(styleName);
    fontsQuery = getStyleFonts(styleName);
  } catch (err) {
    fatal(err.message);
  }

  const ctx = { title, styleName, style, cssVars, fontsQuery, count };
  const template = require('./templates/slidev');

  info(`Scaffolding Slidev presentation "${title}" (${style.name}) → ${dir}`);

  fs.mkdirSync(dir, { recursive: true });

  fs.writeFileSync(path.join(dir, 'slides.md'), template.buildSlidesMarkdown(ctx));
  fs.writeFileSync(path.join(dir, 'package.json'), template.buildPackageJSON(ctx));
  fs.writeFileSync(path.join(dir, 'theme.css'), template.buildThemeCSS(ctx));

  // slides.json metadata
  const meta = {
    format: 'slides',
    engine: 'slidev',
    style: styleName,
    title,
    slideCount: count,
    createdAt: new Date().toISOString(),
  };
  fs.writeFileSync(path.join(dir, 'slides.json'), JSON.stringify(meta, null, 2) + '\n');

  success(`Created Slidev project → ${dir}`);
  info('Install and run:');
  console.log(`  cd ${dir} && npm install && npm run dev`);
}

/**
 * Scaffold a Motion Canvas project with art style theming.
 */
function scaffoldMotionCanvas(dir, values) {
  const { parseHandbookArgs, fatal, info, success } = require('../../cli/lib/args');
  const { loadStyle, getStyleCSS, getStyleFonts } = require('../../core/style-loader');

  const styleName = values.style || values.preset || 'impressionism';
  const title = values.title || 'Untitled Animation';

  let style, cssVars, fontsQuery;
  try {
    style = loadStyle(styleName);
    cssVars = getStyleCSS(styleName);
    fontsQuery = getStyleFonts(styleName);
  } catch (err) {
    fatal(err.message);
  }

  const ctx = { title, styleName, style, cssVars, fontsQuery };
  const template = require('./templates/motion-canvas');

  info(`Scaffolding Motion Canvas project "${title}" (${style.name}) → ${dir}`);

  fs.mkdirSync(path.join(dir, 'src', 'scenes'), { recursive: true });

  fs.writeFileSync(path.join(dir, 'src', 'scenes', 'main.tsx'), template.buildMainScene(ctx));
  fs.writeFileSync(path.join(dir, 'src', 'project.ts'), template.buildProjectFile(ctx));
  fs.writeFileSync(path.join(dir, 'package.json'), template.buildPackageJSON(ctx));

  // slides.json metadata
  const meta = {
    format: 'slides',
    engine: 'motion-canvas',
    style: styleName,
    title,
    createdAt: new Date().toISOString(),
  };
  fs.writeFileSync(path.join(dir, 'slides.json'), JSON.stringify(meta, null, 2) + '\n');

  success(`Created Motion Canvas project → ${dir}`);
  info('Install and run:');
  console.log(`  cd ${dir} && npm install && npm run dev`);
}

/**
 * Export slides to various formats.
 *
 * Usage: creative slides export [--format pdf|mp4|pptx] [--dist <dir>]
 */
async function exportSlides() {
  const { parseHandbookArgs, fatal, info, success, requireBinary } = require('../../cli/lib/args');
  const { values, positionals } = parseHandbookArgs({
    format: { type: 'string', short: 'f' },
    dist:   { type: 'string', short: 'd' },
  });

  const format = values.format || 'pdf';
  const distDir = values.dist ? path.resolve(values.dist) : path.resolve('dist');
  const VALID_FORMATS = ['pdf', 'mp4', 'pptx'];

  if (!VALID_FORMATS.includes(format)) {
    fatal(`Invalid export format: "${format}". Valid: ${VALID_FORMATS.join(', ')}`);
  }

  fs.mkdirSync(distDir, { recursive: true });

  // Detect project type from slides.json
  const metaPath = path.resolve('slides.json');
  let meta = {};
  if (fs.existsSync(metaPath)) {
    try { meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8')); } catch {}
  }

  const engine = meta.engine || 'html';

  info(`Exporting slides (${engine} engine) → ${format} → ${distDir}`);

  if (format === 'pdf') {
    // PDF via Puppeteer — works for HTML and Slidev
    if (engine === 'slidev') {
      info('For Slidev, run: npx slidev export --output ' + path.join(distDir, 'slides.pdf'));
      info('Or install @slidev/cli globally and use "slidev export"');
    } else {
      const { execSync } = require('node:child_process');
      const htmlPath = path.resolve('index.html');
      if (!fs.existsSync(htmlPath)) fatal('No index.html found. Run from a slides project directory.');

      const outPath = path.join(distDir, 'slides.pdf');
      try {
        // Try pagedjs-cli first, fall back to puppeteer
        requireBinary('npx', 'Install Node.js');
        info('Generating PDF with Puppeteer...');
        const puppeteerScript = `
          const puppeteer = require('puppeteer');
          (async () => {
            const browser = await puppeteer.launch({ headless: 'new' });
            const page = await browser.newPage();
            await page.goto('file://${htmlPath}', { waitUntil: 'networkidle2' });
            const slides = await page.$$('.slide');
            await page.pdf({
              path: '${outPath}',
              width: '1920px',
              height: '1080px',
              printBackground: true,
              landscape: true,
            });
            await browser.close();
          })();
        `;
        execSync(`node -e "${puppeteerScript.replace(/"/g, '\\"').replace(/\n/g, ' ')}"`, {
          stdio: 'inherit',
          timeout: 60000,
        });
        success(`Exported PDF → ${outPath}`);
      } catch (err) {
        fatal(`PDF export failed: ${err.message}\nEnsure puppeteer is installed: npm install puppeteer`);
      }
    }
  } else if (format === 'mp4') {
    if (engine === 'motion-canvas') {
      info('For Motion Canvas, run: npx motion-canvas render');
      info('Output will be in the project output/ directory.');
    } else {
      info('MP4 export from HTML slides: delegate to motion format.');
      info('Usage: creative motion from-slides <slides-dir> <output-dir>');
    }
  } else if (format === 'pptx') {
    info('PPTX export requires python-pptx. Stub implementation:');
    info('  pip install python-pptx');
    info('  python -c "from pptx import Presentation; ...');
    const stubScript = path.join(distDir, 'export_pptx.py');
    const pyStub = `"""
PPTX Export Stub — install python-pptx: pip install python-pptx
Generated by maestro-creative.
"""
from pptx import Presentation
from pptx.util import Inches, Pt

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)

# TODO: Read slides.json and generate slides
# For now, create a title slide
layout = prs.slide_layouts[6]  # Blank
slide = prs.slides.add_slide(layout)

from pptx.util import Emu
txBox = slide.shapes.add_textbox(Inches(2), Inches(3), Inches(9), Inches(1.5))
tf = txBox.text_frame
tf.text = "${meta.title || 'Presentation'}"
tf.paragraphs[0].font.size = Pt(44)

prs.save('${path.join(distDir, 'slides.pptx').replace(/'/g, "\\'")}')
print('Saved slides.pptx')
`;
    fs.writeFileSync(stubScript, pyStub);
    info(`Python stub written → ${stubScript}`);
    info(`Run: python ${stubScript}`);
  }
}

module.exports = { newSlides, newSlidesCLI, buildHTML, parseArgs, exportSlides, PRESETS, ENGINES };
