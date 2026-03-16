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
    style:      { type: 'string', short: 's' },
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
  const style = values.style || null; // e.g. 'swiss-corporate', 'acid-y2k', 'pop-art'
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

  // 4. Page primitives + base CSS + use-case-specific partials
  const partialsDir = path.join(projectDir, 'src/_includes/partials');
  const { files: primFiles } = extractPrimitives(PRIMITIVES_MD, partialsDir);
  // Copy base.css (reset, @page, .page sizing, variable bridge)
  fs.copyFileSync(
    path.join(CREATIVE_ROOT, 'primitives/base.css'),
    path.join(partialsDir, 'base.css')
  );
  // Copy use-case-specific partials if available
  const ucDir = path.join(CREATIVE_ROOT, 'primitives', useCase);
  if (fs.existsSync(ucDir)) {
    for (const f of fs.readdirSync(ucDir)) {
      fs.copyFileSync(path.join(ucDir, f), path.join(partialsDir, f));
    }
  }
  success(`Extracted ${primFiles.length} page primitives + base.css + ${useCase} partials`);

  // 4b. Style CSS (visual aesthetic override)
  const STYLES_DIR = path.join(CREATIVE_ROOT, 'primitives/styles');
  const VALID_STYLES = fs.existsSync(STYLES_DIR)
    ? fs.readdirSync(STYLES_DIR).filter(f => f.endsWith('.css')).map(f => f.replace('.css', ''))
    : [];
  if (style) {
    if (!VALID_STYLES.includes(style)) {
      fatal(`Invalid style: "${style}". Valid: ${VALID_STYLES.join(', ')}`);
    }
    fs.copyFileSync(
      path.join(STYLES_DIR, `${style}.css`),
      path.join(partialsDir, 'style.css')
    );
    success(`Applied style "${style}"`);
  }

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
  // Use-case CSS include (if exists)
  const ucCssPath = path.join(partialsDir, `${useCase}.css`);
  const ucCssInclude = fs.existsSync(ucCssPath)
    ? `{% include "partials/${useCase}.css" %}`
    : '';
  // Style CSS include (visual aesthetic override)
  const styleCssPath = path.join(partialsDir, 'style.css');
  const styleCssInclude = fs.existsSync(styleCssPath)
    ? `{% include "partials/style.css" %}`
    : '';
  // Style class name for body
  const styleClassMap = {
    'swiss-corporate': 'style-swiss',
    'acid-y2k': 'style-acid',
    'pop-art': 'style-pop',
    'brutalist': 'style-brutal',
    'editorial-luxury': 'style-editorial',
    'retro-terminal': 'style-terminal',
  };
  const bodyClass = style ? (styleClassMap[style] || '') : '';
  // Use-case-specific cover/backcover or generic
  const coverInclude = useCaseCoverInclude(useCase, partialsDir);
  const backcoverInclude = useCaseBackcoverInclude(useCase, partialsDir);
  const indexTpl = fs.readFileSync(path.join(__dirname, 'scaffolds/index.njk.tpl'), 'utf-8');
  fs.writeFileSync(path.join(projectDir, 'src/index.njk'), indexTpl
    .replace(/__TITLE_ZH__/g, titleZh)
    .replace(/__TITLE_EN__/g, titleEn)
    .replace(/__USECASE_CSS__/g, ucCssInclude + (styleCssInclude ? '\n' + styleCssInclude : ''))
    .replace(/__COVER_INCLUDE__/g, coverInclude)
    .replace(/__BACKCOVER_INCLUDE__/g, backcoverInclude)
    .replace(/__CHAPTER_INCLUDES__/g, chapterIncludes)
    .replace(/__BODY_CLASS__/g, bodyClass));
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

function useCaseCoverInclude(useCase, partialsDir) {
  const ucCover = path.join(partialsDir, 'cover.njk');
  if (fs.existsSync(ucCover)) return '{% include "partials/cover.njk" %}';
  return '{% include "partials/cover-backcover--cover-html.njk" %}';
}

function useCaseBackcoverInclude(useCase, partialsDir) {
  const ucBack = path.join(partialsDir, 'backcover.njk');
  if (fs.existsSync(ucBack)) return '{% include "partials/backcover.njk" %}';
  return '{% include "partials/cover-backcover--backcover-html.njk" %}';
}

function generateChapterIncludes(chapters, useCase) {
  // Use-case-specific page sequences with actual partial filenames
  const sequences = {
    science: [
      { page: 'Hero', partial: 'hero.njk' },
      { page: 'Overview', partial: 'overview.njk' },
      { page: 'Sidebar', partial: 'sidebar.njk' },
      { page: 'Process', partial: 'process.njk' },
      { page: 'Infographic', partial: 'infographic.njk' },
      { page: 'Comparison', partial: 'comparison.njk' },
      { page: 'Timeline', partial: 'timeline.njk' },
      { page: 'Glossary', partial: 'glossary.njk' },
    ],
    travel: [
      { page: 'Hero', partial: 'hero-page.njk' },
      { page: 'Intro', partial: 'intro-page.njk' },
      { page: 'Spots', partial: 'card-grid--card-grid.njk' },
      { page: 'Food', partial: 'card-grid--card-grid.njk' },
      { page: 'History', partial: 'deep-block.njk' },
    ],
    food: [
      { page: 'Hero', partial: 'hero-page.njk' },
      { page: 'Intro', partial: 'intro-page.njk' },
      { page: 'Dishes', partial: 'card-grid--card-grid.njk' },
      { page: 'Reference', partial: 'reference-page.njk' },
    ],
    product: [
      { page: 'Hero', partial: 'hero-page.njk' },
      { page: 'Features', partial: 'card-grid--card-grid.njk' },
      { page: 'Specs', partial: 'reference-page.njk' },
    ],
    outdoor: [
      { page: 'Hero', partial: 'hero-page.njk' },
      { page: 'Intro', partial: 'intro-page.njk' },
      { page: 'Stops', partial: 'card-grid--card-grid.njk' },
      { page: 'Safety', partial: 'reference-page.njk' },
    ],
  };

  const seq = sequences[useCase] || sequences.travel;
  const lines = [];

  for (const chapter of chapters) {
    lines.push(`\n{# ═══ ${chapter.toUpperCase()} ═══ #}`);
    for (const s of seq) {
      lines.push(`{# ${s.page} #}`);
      lines.push(`{% set ch = chapters["${chapter}"] %}`);
      lines.push(`{% include "partials/${s.partial}" %}`);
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
