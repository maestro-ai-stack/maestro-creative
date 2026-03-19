#!/usr/bin/env node
/**
 * poster/commands.js — Poster format commands: new, map
 *
 * Background patterns:
 *   - Cosmic web, CMB texture, starfield, epoch rings — see reference/cosmic-visualization.md
 */

const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');
const { parseHandbookArgs, isValidTheme, defaultThemeFor, fatal, info, success } = require('../../cli/lib/args');

const CREATIVE_ROOT = path.resolve(__dirname, '../..');

const PAPER_SIZES = {
  a3: { w: '297mm', h: '420mm', class: 'page--a3' },
  a4: { w: '210mm', h: '297mm', class: '' },
  a5: { w: '148mm', h: '210mm', class: 'page--a5' },
  letter: { w: '216mm', h: '279mm', class: 'page--letter' },
};

async function newPoster() {
  const { values, positionals } = parseHandbookArgs({
    size:       { type: 'string', short: 's' },
    theme:      { type: 'string', short: 't' },
    'title-zh': { type: 'string' },
    'title-en': { type: 'string' },
    wireframe:  { type: 'boolean', short: 'w', default: false },
    map:        { type: 'boolean', default: false },
  });

  const positionalPath = positionals.find(p => p !== 'poster' && p !== 'new' && p !== 'map');
  if (!positionalPath) fatal('Usage: creative poster new <dir> [options]');

  const projectDir = path.resolve(positionalPath);
  const size = (values.size || 'a4').toLowerCase();
  const theme = values.theme || 'editorial-classic';
  const titleZh = values['title-zh'] || '海报标题';
  const titleEn = values['title-en'] || 'Poster Title';
  const wireframe = values.wireframe;

  if (!PAPER_SIZES[size] && !size.includes('x')) {
    fatal(`Invalid size: "${size}". Valid: ${Object.keys(PAPER_SIZES).join(', ')} or WxH (e.g. 300x400)`);
  }
  if (!isValidTheme(theme)) {
    fatal(`Invalid theme: "${theme}"`);
  }

  const paperSize = PAPER_SIZES[size] || parseCustomSize(size);
  const projectName = path.basename(projectDir);

  info(`Scaffolding poster "${titleZh}" (${size} / ${theme}) → ${projectDir}`);

  // Create directories
  const dirs = ['src/_data', 'src/_includes/partials', 'src/assets/images', 'dist', 'output'];
  for (const d of dirs) {
    fs.mkdirSync(path.join(projectDir, d), { recursive: true });
  }

  // Extract design tokens
  const { extractDesignTokens } = require('../../core/template-extractor');
  const baseTokens = extractDesignTokens(path.join(CREATIVE_ROOT, 'reference/design-tokens.md'));
  fs.writeFileSync(
    path.join(projectDir, 'src/assets/design.css'),
    `/* Base Design Tokens */\n${baseTokens}\n\n/* Page size override */\n:root { --page-w: ${paperSize.w}; --page-h: ${paperSize.h}; }\n`
  );

  // Extract theme
  const { loadThemeCSS, loadThemeFonts } = require('../../core/theme-loader');
  const themeCSS = loadThemeCSS(theme);
  fs.writeFileSync(
    path.join(projectDir, 'src/assets/theme.css'),
    `/* Theme: ${theme} */\n${themeCSS}\n`
  );

  // Fonts
  const fontsQuery = loadThemeFonts(theme);
  const fontsCSS = fontsQuery
    ? `@import url('https://fonts.googleapis.com/css2?family=${fontsQuery}&display=swap');\n`
    : `/* Add font imports manually */\n`;
  fs.writeFileSync(path.join(projectDir, 'src/assets/fonts.css'), fontsCSS);

  // Copy base.css + poster primitive
  fs.copyFileSync(
    path.join(CREATIVE_ROOT, 'primitives/base.css'),
    path.join(projectDir, 'src/_includes/partials/base.css')
  );
  fs.copyFileSync(
    path.join(CREATIVE_ROOT, 'primitives/poster-hero.njk'),
    path.join(projectDir, 'src/_includes/partials/poster-hero.njk')
  );
  fs.copyFileSync(
    path.join(CREATIVE_ROOT, 'primitives/poster-hero.css'),
    path.join(projectDir, 'src/_includes/partials/poster-hero.css')
  );

  // Generate poster.yaml
  const posterYaml = `# Poster data
title_zh: "${titleZh}"
title_en: "${titleEn}"
color: "#C49A20"
image: "/assets/images/hero.jpg"
eyebrow: "POSTER"
subtitle_zh: ""
footer: "${new Date().toISOString().slice(0, 10)}"
format: poster
stats:
  - { value: "01", label: "Item" }
  - { value: "02", label: "Item" }
  - { value: "03", label: "Item" }
`;
  fs.writeFileSync(path.join(projectDir, 'src/_data/poster.yaml'), posterYaml);

  // Generate index.njk from template
  const tpl = fs.readFileSync(path.join(__dirname, 'scaffolds/index.njk.tpl'), 'utf-8');
  const indexContent = tpl.replace(/__TITLE_ZH__/g, titleZh);
  fs.writeFileSync(path.join(projectDir, 'src/index.njk'), indexContent);

  // Eleventy config
  const eleventyTpl = fs.readFileSync(path.join(CREATIVE_ROOT, 'formats/handbook/scaffolds/eleventy.config.js.tpl'), 'utf-8');
  fs.writeFileSync(path.join(projectDir, '.eleventy.js'), eleventyTpl);

  // Package.json
  const cliPath = path.resolve(CREATIVE_ROOT, 'cli/creative.js');
  const pkg = {
    name: projectName,
    version: '1.0.0',
    private: true,
    description: `Poster: ${titleZh}`,
    scripts: {
      dev: 'npx @11ty/eleventy --serve',
      build: 'npx @11ty/eleventy',
      pdf: `node ${cliPath} pdf`,
    },
    dependencies: { '@11ty/eleventy': '^3.0.0', 'js-yaml': '^4.1.0' },
    devDependencies: { puppeteer: '^23.0.0' },
  };
  fs.writeFileSync(path.join(projectDir, 'package.json'), JSON.stringify(pkg, null, 2) + '\n');

  // Wireframe placeholder
  if (wireframe) {
    const { placeholderSVG } = require('../../core/wireframe');
    const [pw, ph] = [parseInt(paperSize.w), parseInt(paperSize.h)];
    const svg = placeholderSVG(pw * 10, ph * 10, 'POSTER HERO');
    fs.writeFileSync(path.join(projectDir, 'src/assets/images/hero.jpg'), svg);
    success('Generated wireframe placeholder');
  }

  const totalFiles = countFiles(projectDir);
  success(`Created ${totalFiles} files in ${projectDir}`);
  console.log('');
  info('Next steps:');
  console.log(`  cd ${projectDir}`);
  console.log('  npm install');
  console.log('  npx @11ty/eleventy --serve');
}

async function mapPoster() {
  const { values, positionals } = parseHandbookArgs({
    region: { type: 'string', short: 'r' },
    style:  { type: 'string', short: 's' },
    labels: { type: 'boolean', default: false },
    theme:  { type: 'string', short: 't' },
    'title-zh': { type: 'string' },
  });

  const positionalPath = positionals.find(p => p !== 'poster' && p !== 'map');
  if (!positionalPath) fatal('Usage: creative poster map <dir> --region <region> [options]');

  const projectDir = path.resolve(positionalPath);
  const region = values.region || 'china';
  const titleZh = values['title-zh'] || `${region} 地图`;

  info(`Generating map poster: ${region} → ${projectDir}`);

  // First, generate the map SVG
  const mapScript = path.join(CREATIVE_ROOT, 'generators/map.py');
  if (fs.existsSync(mapScript)) {
    try {
      const mapOut = path.join(projectDir, 'src/assets/images/hero.jpg');
      fs.mkdirSync(path.dirname(mapOut), { recursive: true });
      execSync(`python3 "${mapScript}" --region "${region}" --output "${mapOut}"`, { stdio: 'inherit' });
      success('Generated map SVG');
    } catch {
      info('Map generator not available — using wireframe placeholder');
    }
  }

  // Then scaffold poster with map as hero
  // Reuse newPoster with map flag
  process.argv = [
    'node', 'creative', 'poster', 'new', projectDir,
    '--theme', values.theme || 'monochrome-minimal',
    '--title-zh', titleZh,
    '--wireframe',
  ];
  await newPoster();
}

function parseCustomSize(size) {
  const [w, h] = size.split('x').map(Number);
  if (!w || !h) fatal(`Invalid custom size: "${size}". Use WxH format (e.g. 300x400)`);
  return { w: `${w}mm`, h: `${h}mm`, class: '' };
}

function countFiles(dir) {
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) count += countFiles(path.join(dir, entry.name));
    else count++;
  }
  return count;
}

module.exports = { newPoster, mapPoster };
