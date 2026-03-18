/**
 * web/commands.js — Web format: Vite-based landing pages with art styles applied
 *
 * Scaffolds a professional-quality landing page with preset templates:
 *   default      — CDN animations (anime.js, AOS, vivus.js)
 *   scroll-story — GSAP ScrollTrigger + Lenis smooth scroll
 *   3d-hero      — Three.js hero + standard sections
 *   editorial    — Magazine-style parallax, CSS-only
 */
const fs = require('node:fs');
const path = require('node:path');
const { parseHandbookArgs, fatal, info, success } = require('../../cli/lib/args');
const { getPreset, listPresets } = require('./templates');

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
    preset:     { type: 'string', short: 'p' },
    title:      { type: 'string' },
    'title-zh': { type: 'string' },
  });

  const positionalPath = positionals.find(
    p => p !== 'web' && p !== 'new'
  );
  if (!positionalPath) fatal('Usage: creative web new <dir> [--style <slug>] [--title <t>]');

  const projectDir = path.resolve(positionalPath);
  const styleName = values.style || 'impressionism';
  const presetName = values.preset || 'default';
  const title = values.title || 'Landing Page';
  const titleZh = values['title-zh'] || '';
  const projectName = path.basename(projectDir);

  // Validate preset
  const available = listPresets();
  if (!available.includes(presetName)) {
    fatal(`Unknown preset "${presetName}". Available: ${available.join(', ')}`);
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

  info(`Scaffolding web project "${title}" (style: ${style.name}, preset: ${presetName}) → ${projectDir}`);

  // Create directory structure
  const dirs = ['public', 'src'];
  for (const d of dirs) {
    fs.mkdirSync(path.join(projectDir, d), { recursive: true });
  }

  // Google Fonts import
  const fontsImport = fontsQuery
    ? `@import url('https://fonts.googleapis.com/css2?family=${fontsQuery}&display=swap');`
    : '/* Add font imports manually */';

  // Detect botanical/organic style for conditional vivus ornament
  const hasBotanical = style.tags.some(
    t => /organic|botanical|nature|floral|art-nouveau/.test(t)
  );

  const displayTitle = titleZh ? `${titleZh} — ${title}` : title;

  // Load preset templates
  const templates = getPreset(presetName);

  // Build context object shared across all template functions
  const ctx = {
    style, cssVars, fontsImport, fontsQuery, displayTitle, title, titleZh,
    styleName, hasBotanical, projectName,
  };

  // --- Write src/style.css ---
  fs.writeFileSync(
    path.join(projectDir, 'src/style.css'),
    templates.buildCSS(ctx)
  );

  // --- Write index.html ---
  fs.writeFileSync(
    path.join(projectDir, 'index.html'),
    templates.buildHTML(ctx)
  );

  // --- Write src/main.js ---
  fs.writeFileSync(
    path.join(projectDir, 'src/main.js'),
    templates.buildMainJS(ctx)
  );

  // --- Write vite.config.js ---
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

  // --- Write package.json ---
  const pkg = templates.buildPackageJSON(ctx);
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
  console.log('');
  info('Static preview (no Vite needed):');
  console.log(`  open ${projectDir}/index.html`);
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
