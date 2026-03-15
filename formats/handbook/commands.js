#!/usr/bin/env node
/**
 * handbook/commands.js — Handbook format: init + add-chapter
 */

const fs = require('node:fs');
const path = require('node:path');
const readline = require('node:readline');

const { parseHandbookArgs, isValidUseCase, isValidTheme, defaultThemeFor,
        fatal, info, success, USE_CASES, THEMES } = require('../../cli/lib/args');
const { extractPrimitives, extractDesignTokens } = require('../../core/template-extractor');
const { loadThemeCSS, loadThemeFonts } = require('../../core/theme-loader');
const { generateChapterYAML, generateMetaYAML, generateCoverYAML } = require('../../core/schema-generator');
const { generateWireframePlaceholders } = require('../../core/wireframe');

const CREATIVE_ROOT = path.resolve(__dirname, '../..');
const PRIMITIVES_MD = path.join(CREATIVE_ROOT, 'primitives/page-primitives.md');
const DESIGN_TOKENS_MD = path.join(CREATIVE_ROOT, 'reference/design-tokens.md');

// ═══ INIT ═══

async function init() {
  const { values, positionals } = parseHandbookArgs({
    'use-case': { type: 'string', short: 'u' },
    theme:      { type: 'string', short: 't' },
    'title-zh': { type: 'string' },
    'title-en': { type: 'string' },
    chapters:   { type: 'string', short: 'c' },
    wireframe:  { type: 'boolean', short: 'w', default: false },
  });

  const positionalPath = positionals.find(p => p !== 'handbook' && p !== 'init');
  if (!positionalPath) fatal('Usage: creative handbook init <dir> [options]');
  const projectDir = path.resolve(positionalPath);

  let useCase = values['use-case'];
  let theme = values.theme;
  let titleZh = values['title-zh'];
  let titleEn = values['title-en'];
  let chapters = values.chapters ? values.chapters.split(',').map(s => s.trim()) : null;
  const wireframe = values.wireframe;

  // Interactive prompts for missing args
  if (!useCase || !titleZh || !chapters) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    const ask = (q) => new Promise(resolve => rl.question(q, resolve));
    if (!useCase) { info(`Available use-cases: ${USE_CASES.join(', ')}`); useCase = await ask('Use-case: '); }
    if (!titleZh) { titleZh = await ask('Title (Chinese): '); }
    if (!chapters) { const raw = await ask('Chapter slugs (comma-separated): '); chapters = raw.split(',').map(s => s.trim()).filter(Boolean); }
    rl.close();
  }

  if (!isValidUseCase(useCase)) fatal(`Invalid use-case: "${useCase}". Valid: ${USE_CASES.join(', ')}`);
  if (!theme) theme = defaultThemeFor(useCase);
  if (!isValidTheme(theme)) fatal(`Invalid theme: "${theme}". Valid: ${THEMES.join(', ')}`);
  if (!titleZh) fatal('--title-zh is required');
  if (!chapters || chapters.length === 0) fatal('--chapters is required');
  if (!titleEn) titleEn = chapters.map(c => c.charAt(0).toUpperCase() + c.slice(1)).join(' & ') + ' Handbook';

  const projectName = path.basename(projectDir);
  info(`Scaffolding "${titleZh}" (${useCase} / ${theme}) → ${projectDir}`);

  // 1. Directories
  for (const d of ['src/_data/chapters', 'src/_includes/partials', 'src/assets/fonts', 'src/assets/images', 'dist', 'output']) {
    fs.mkdirSync(path.join(projectDir, d), { recursive: true });
  }
  success('Created directory structure');

  // 2. Design tokens
  const baseTokens = extractDesignTokens(DESIGN_TOKENS_MD);
  fs.writeFileSync(path.join(projectDir, 'src/assets/design.css'), `/* Base Design Tokens */\n${baseTokens}\n`);
  success('Extracted design tokens');

  // 3. Theme CSS
  const themeCSS = loadThemeCSS(theme);
  fs.writeFileSync(path.join(projectDir, 'src/assets/theme.css'), `/* Theme: ${theme} */\n${themeCSS}\n`);
  success(`Extracted theme "${theme}"`);

  // 4. Page primitives + base CSS
  const partialsDir = path.join(projectDir, 'src/_includes/partials');
  const { files: primFiles } = extractPrimitives(PRIMITIVES_MD, partialsDir);
  // Copy base.css (reset, @page, .page sizing, variable bridge)
  fs.copyFileSync(
    path.join(CREATIVE_ROOT, 'primitives/base.css'),
    path.join(partialsDir, 'base.css')
  );
  success(`Extracted ${primFiles.length} page primitives + base.css`);

  // 5. Fonts
  const fontsQuery = loadThemeFonts(theme);
  const fontsCSS = fontsQuery
    ? `@import url('https://fonts.googleapis.com/css2?family=${fontsQuery}&display=swap');\n`
    : `/* Add font imports manually */\n`;
  fs.writeFileSync(path.join(projectDir, 'src/assets/fonts.css'), fontsCSS);
  success('Generated fonts.css');

  // 6. meta.yaml + cover.yaml
  fs.writeFileSync(path.join(projectDir, 'src/_data/meta.yaml'), generateMetaYAML({ titleZh, titleEn, useCase, theme, projectName, chapters }));
  fs.writeFileSync(path.join(projectDir, 'src/_data/cover.yaml'), generateCoverYAML({ titleZh, titleEn, projectName }));
  success('Generated meta.yaml + cover.yaml');

  // 7. Chapter YAMLs
  for (let i = 0; i < chapters.length; i++) {
    const yaml = generateChapterYAML(useCase, chapters[i], titleZh, i, wireframe);
    fs.writeFileSync(path.join(projectDir, `src/_data/chapters/${chapters[i]}.yaml`), yaml);
  }
  success(`Generated ${chapters.length} chapter YAML files`);

  // 8. index.njk
  const chapterIncludes = generateChapterIncludes(chapters, useCase);
  const indexTpl = fs.readFileSync(path.join(__dirname, 'scaffolds/index.njk.tpl'), 'utf-8');
  fs.writeFileSync(path.join(projectDir, 'src/index.njk'), indexTpl
    .replace(/__TITLE_ZH__/g, titleZh)
    .replace(/__TITLE_EN__/g, titleEn)
    .replace(/__CHAPTER_INCLUDES__/g, chapterIncludes));
  success('Generated index.njk');

  // 9. .eleventy.js
  fs.writeFileSync(path.join(projectDir, '.eleventy.js'),
    fs.readFileSync(path.join(__dirname, 'scaffolds/eleventy.config.js.tpl'), 'utf-8'));
  success('Created .eleventy.js');

  // 10. package.json
  const cliPath = path.resolve(CREATIVE_ROOT, 'cli/creative.js');
  fs.writeFileSync(path.join(projectDir, 'package.json'),
    fs.readFileSync(path.join(__dirname, 'scaffolds/package.json.tpl'), 'utf-8')
      .replace(/__PROJECT_NAME__/g, projectName)
      .replace(/__TITLE_ZH__/g, titleZh)
      .replace(/__HANDBOOK_CLI__/g, cliPath));
  success('Created package.json');

  // 11. Wireframe
  if (wireframe) {
    const wfFiles = generateWireframePlaceholders(path.join(projectDir, 'src/assets/images'), chapters, useCase);
    success(`Generated ${wfFiles.length} wireframe placeholders`);
  }

  console.log('');
  success(`Created ${countFiles(projectDir)} files in ${projectDir}`);
  info('Next: cd ' + projectDir + ' && npm install && npx @11ty/eleventy --serve');
}

// ═══ ADD-CHAPTER ═══

async function addChapter() {
  const { values, positionals } = parseHandbookArgs({
    'title-zh': { type: 'string' },
    'title-en': { type: 'string' },
    wireframe:  { type: 'boolean', short: 'w', default: false },
  });

  const slug = positionals.find(p => p !== 'handbook' && p !== 'add-chapter');
  if (!slug) fatal('Usage: creative handbook add-chapter <slug> --title-zh "标题"');

  const titleZh = values['title-zh'];
  if (!titleZh) fatal('--title-zh is required');

  const cwd = process.cwd();
  const metaPath = path.join(cwd, 'src/_data/meta.yaml');
  if (!fs.existsSync(metaPath)) fatal('No src/_data/meta.yaml found.');

  const metaContent = fs.readFileSync(metaPath, 'utf-8');
  const useCaseMatch = metaContent.match(/use_case:\s*"?(\w+)"?/);
  const useCase = useCaseMatch ? useCaseMatch[1] : 'travel';

  const chaptersDir = path.join(cwd, 'src/_data/chapters');
  const existingCount = fs.existsSync(chaptersDir) ? fs.readdirSync(chaptersDir).filter(f => f.endsWith('.yaml')).length : 0;

  const chapterPath = path.join(chaptersDir, `${slug}.yaml`);
  if (fs.existsSync(chapterPath)) fatal(`Chapter "${slug}" already exists`);

  info(`Adding chapter: ${titleZh} (${slug})`);
  fs.writeFileSync(chapterPath, generateChapterYAML(useCase, slug, titleZh, existingCount, values.wireframe));
  success(`Created ${chapterPath}`);

  // Update meta.yaml
  if (!metaContent.includes(`  - ${slug}`)) {
    fs.writeFileSync(metaPath, metaContent.replace(/(chapters:\n)([\s\S]*?)(\n\n|\n$|$)/, `$1$2  - ${slug}\n`));
    success('Updated meta.yaml');
  }

  // Update index.njk
  const indexPath = path.join(cwd, 'src/index.njk');
  if (fs.existsSync(indexPath)) {
    let content = fs.readFileSync(indexPath, 'utf-8');
    const marker = '{# ═══ BACKCOVER ═══ #}';
    if (content.includes(marker)) {
      const block = `\n{# ═══ ${slug.toUpperCase()} ═══ #}\n{% set ch = chapters.${slug} %}\n{% include "partials/hero-page.njk" %}\n{% include "partials/intro-page.njk" %}\n{% include "partials/card-grid--card-grid.njk" %}\n\n`;
      fs.writeFileSync(indexPath, content.replace(marker, block + marker));
      success('Updated index.njk');
    }
  }

  if (values.wireframe) {
    const wfFiles = generateWireframePlaceholders(path.join(cwd, 'src/assets/images'), [slug], useCase);
    success(`Generated ${wfFiles.length} wireframe placeholders`);
  }

  info('Rebuild: npx @11ty/eleventy --serve');
}

// ═══ Helpers ═══

function generateChapterIncludes(chapters, useCase) {
  const seqs = {
    travel: ['hero-page', 'intro-page', 'card-grid', 'card-grid', 'deep-block'],
    science: ['hero-page', 'intro-page', 'card-grid', 'reference-page'],
    food: ['hero-page', 'intro-page', 'card-grid', 'reference-page'],
    product: ['hero-page', 'card-grid', 'reference-page'],
    outdoor: ['hero-page', 'intro-page', 'card-grid', 'reference-page'],
  };
  const seq = seqs[useCase] || seqs.travel;
  const partialMap = {
    'hero-page': 'hero-page', 'intro-page': 'intro-page',
    'card-grid': 'card-grid--card-grid', 'deep-block': 'deep-block',
    'feature-spread': 'feature-spread', 'reference-page': 'reference-page',
  };
  const lines = [];
  for (const ch of chapters) {
    lines.push(`\n{# ═══ ${ch.toUpperCase()} ═══ #}`);
    for (let i = 0; i < seq.length; i++) {
      lines.push(`{# Page ${i + 1}: ${seq[i]} #}`);
      lines.push(`{% set ch = chapters.${ch} %}`);
      lines.push(`{% include "partials/${partialMap[seq[i]] || seq[i]}.njk" %}`);
    }
  }
  return lines.join('\n');
}

function countFiles(dir) {
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) count += countFiles(path.join(dir, entry.name));
    else count++;
  }
  return count;
}

module.exports = { init, addChapter };
