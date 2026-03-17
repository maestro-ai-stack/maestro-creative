/**
 * web/commands.js — Web format: Vite-based landing pages with art styles applied
 */
const fs = require('node:fs');
const path = require('node:path');
const { parseHandbookArgs, fatal, info, success } = require('../../cli/lib/args');

const CREATIVE_ROOT = path.resolve(__dirname, '../..');

/**
 * Scaffold a Vite project with an art style applied.
 *
 * Options:
 *   --style <slug>    Art style from styles/ directory (default: impressionism)
 *   --title <string>  Page title in English
 *   --title-zh <str>  Page title in Chinese
 */
async function newWeb() {
  const { values, positionals } = parseHandbookArgs({
    style:      { type: 'string', short: 's' },
    title:      { type: 'string' },
    'title-zh': { type: 'string' },
  });

  const positionalPath = positionals.find(
    p => p !== 'web' && p !== 'new'
  );
  if (!positionalPath) fatal('Usage: creative web new <dir> [--style <slug>] [--title <t>]');

  const projectDir = path.resolve(positionalPath);
  const styleName = values.style || 'impressionism';
  const title = values.title || 'Landing Page';
  const titleZh = values['title-zh'] || '';
  const projectName = path.basename(projectDir);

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

  info(`Scaffolding web project "${title}" (style: ${style.name}) → ${projectDir}`);

  // Create directory structure
  const dirs = ['public', 'src'];
  for (const d of dirs) {
    fs.mkdirSync(path.join(projectDir, d), { recursive: true });
  }

  // Google Fonts import
  const fontsImport = fontsQuery
    ? `@import url('https://fonts.googleapis.com/css2?family=${fontsQuery}&display=swap');`
    : '/* Add font imports manually */';

  // style.css
  const styleCSS = `${fontsImport}

/* Art Style: ${style.name} (${style.era}) */
${cssVars}

/* Reset */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: var(--paper, #fff);
  color: var(--ink, #333);
  font-family: var(--font-body, sans-serif);
  font-size: var(--fs-body, 1rem);
  line-height: 1.65;
  min-height: 100vh;
}

h1, h2, h3 {
  font-family: var(--font-heading, serif);
  color: var(--ink, #222);
  line-height: 1.2;
}

h1 { font-size: var(--fs-h1, 2.5rem); }
h2 { font-size: var(--fs-h2, 1.7rem); }
h3 { font-size: var(--fs-h3, 1.2rem); }

.caption, .label {
  font-family: var(--font-label, sans-serif);
  font-size: var(--fs-caption, 0.78rem);
  color: var(--ink-light, #888);
}

/* Layout */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 clamp(1rem, 4vw, 3rem);
}

.hero {
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--gap-section, 2rem);
  padding: 6rem 0 4rem;
}

.hero h1 {
  font-size: clamp(2rem, 5vw, 4rem);
}

.section {
  padding: var(--gap-section, 3rem) 0;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--gap-paragraph, 1.5rem);
}

.card {
  padding: 2rem;
  background: color-mix(in srgb, var(--paper, #fff) 90%, var(--accent, #6A8EC1));
  border-left: 3px solid var(--accent, #6A8EC1);
}

.divider {
  border: none;
  border-top: var(--rule-weight, 1px) solid var(--rule, #ddd);
  margin: var(--gap-section, 2rem) 0;
}

.accent { color: var(--accent, #6A8EC1); }
.accent-secondary { color: var(--accent-secondary, #D4A06A); }
`;
  fs.writeFileSync(path.join(projectDir, 'src/style.css'), styleCSS);

  // index.html
  const displayTitle = titleZh ? `${titleZh} — ${title}` : title;
  const indexHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${displayTitle}</title>
  <link rel="stylesheet" href="/src/style.css" />
</head>
<body data-style="${styleName}">
  <div class="container">
    <section class="hero">
      ${titleZh ? `<p class="label">${titleZh}</p>` : ''}
      <h1>${title}</h1>
      <p>A landing page styled with <strong>${style.name}</strong> design language.</p>
    </section>

    <hr class="divider" />

    <section class="section">
      <h2>Features</h2>
      <div class="grid">
        <div class="card">
          <h3>Design</h3>
          <p>Art-directed visual language from the <span class="accent">${style.era}</span> era.</p>
        </div>
        <div class="card">
          <h3>Typography</h3>
          <p>Curated font stack loaded from Google Fonts.</p>
        </div>
        <div class="card">
          <h3>Tokens</h3>
          <p>CSS custom properties for consistent color, spacing, and type.</p>
        </div>
      </div>
    </section>

    <hr class="divider" />

    <footer class="section">
      <p class="caption">Built with maestro-creative &middot; Style: ${style.name} (${style.period})</p>
    </footer>
  </div>

  <script type="module" src="/src/main.js"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(projectDir, 'index.html'), indexHTML);

  // main.js
  const mainJS = `/**
 * ${title} — main entry
 * Style: ${style.name} (${style.era})
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('[maestro-creative] Style: ${styleName}');

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
});
`;
  fs.writeFileSync(path.join(projectDir, 'src/main.js'), mainJS);

  // vite.config.js
  const viteConfig = `import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
  },
  server: {
    open: true,
  },
});
`;
  fs.writeFileSync(path.join(projectDir, 'vite.config.js'), viteConfig);

  // package.json
  const pkg = {
    name: projectName,
    version: '1.0.0',
    private: true,
    type: 'module',
    description: `Web: ${displayTitle}`,
    scripts: {
      dev: 'vite',
      build: 'vite build',
      preview: 'vite preview',
    },
    devDependencies: {
      vite: '^6.0.0',
    },
  };
  fs.writeFileSync(
    path.join(projectDir, 'package.json'),
    JSON.stringify(pkg, null, 2) + '\n'
  );

  const fileCount = countFiles(projectDir);
  success(`Created ${fileCount} files in ${projectDir}`);
  console.log('');
  info('Next steps:');
  console.log(`  cd ${projectDir}`);
  console.log('  npm install');
  console.log('  npm run dev');
}

function countFiles(dir) {
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) count += countFiles(path.join(dir, entry.name));
    else count++;
  }
  return count;
}

module.exports = { newWeb };
