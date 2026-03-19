#!/usr/bin/env node
/**
 * creative — Unified CLI for maestro-creative (创意大师)
 *
 * Usage:
 *   creative <format> <command> [options]
 *   creative <shared-command> [options]
 *
 * Formats: handbook, poster, slides, doc, brand, web, generative, infographic, motion
 * Shared:  build, qa, pdf, improve, help
 * Style:   style list|info|search
 * Tokens:  brand-tokens <style-slug> [--output dir] [--brand-name "X"] [--brand-name-en "Y"]
 */

const path = require('node:path');
const fs = require('node:fs');
const { execSync } = require('node:child_process');
const { parseHandbookArgs, info, success, fatal } = require('./lib/args');

const HELP = `
\x1b[1mmaestro-creative\x1b[0m — 创意大师 · Unified Creative Toolkit

\x1b[36mUsage:\x1b[0m
  creative <format> <command> [options]

\x1b[36mFormats:\x1b[0m
  \x1b[33mhandbook\x1b[0m     Print handbooks (A4, multi-page, saddle stitch)
    init <dir>         Scaffold new handbook project
    add-chapter <slug> Add chapter to existing project

  \x1b[33mposter\x1b[0m       Single-page posters (A3/A4/custom)
    new <dir>          Scaffold new poster project
    map <dir>          Map-to-poster (GADM SVG → poster)

  \x1b[33mslides\x1b[0m       HTML presentations
    new <dir>          Scaffold new presentation

  \x1b[33mdoc\x1b[0m          Business documents (XeLaTeX + Markdown)
    new <dir>          Scaffold new document project
    render-md <.md>    Render markdown → styled HTML (--style, --title)

  \x1b[33mbrand\x1b[0m        Brand asset generation
    generate <dir>     Generate logo variants

  \x1b[33mweb\x1b[0m          Vite landing pages with art styles
    new <dir>          Scaffold Vite project (--style, --title, --title-zh)

  \x1b[33mgenerative\x1b[0m   p5.js generative art sketches
    new <dir>          Scaffold sketch (--algorithm, --style, --title)

  \x1b[33minfographic\x1b[0m  Data visualization posters (D3.js)
    new <dir>          Scaffold infographic (--style, --layout, --size)

  \x1b[33mmotion\x1b[0m       Video/GIF from existing formats
    from-slides        Slides → MP4 (Puppeteer + ffmpeg)
    from-poster        Poster → Ken Burns MP4
    gif                Capture animation → GIF
    template <dir>     Motion template (--type lower-third|intro|social)

\x1b[36mBrand Tokens:\x1b[0m
  brand-tokens <slug> [--output dir] [--brand-name "X"] [--brand-name-en "Y"] [--json]
                         Generate unified brand-tokens.css from a style

\x1b[36mStyle Commands:\x1b[0m
  style list [--tag X] [--era Y]   List available art styles
  style info <slug>                Show style details
  style search <query>             Search styles by name/tag/era

\x1b[36mTheory:\x1b[0m
  theory list              List all design theory topics
  theory <topic>           Display theory doc (composition, color-harmony, music-design, ...)

\x1b[36mShared Commands:\x1b[0m (auto-detect format from cwd)
  build [--serve]      Build project (Eleventy)
  qa [--profile <p>]   Run QA checks (overflow + density)
  pdf [--output <o>]   Export PDF via Puppeteer [--open]
  improve [--target]   AI-native fix suggestions → markdown report

\x1b[36mOptions:\x1b[0m
  --use-case, -u   Use-case: travel|science|food|product|outdoor (handbook)
  --theme, -t      Theme: editorial-classic|science-clean|natural-luxe|vivid-pop|avant-garde|monochrome-minimal
  --style, -s      Art style slug from styles/ (web, generative, infographic, motion)
  --algorithm, -a  Algorithm: flow-field|particle-system|voronoi|cellular-automata|fractal|wave (generative)
  --layout, -l     Layout: vertical|horizontal|grid (infographic)
  --type           Template type: lower-third|intro|social (motion template)
  --title-zh       Chinese title
  --title-en       English title
  --chapters, -c   Comma-separated chapter slugs (handbook)
  --wireframe, -w  Generate placeholder images
  --size, -s       Paper size: a3|a4|a5|letter|WxH (poster)
  --preset, -p     Slide preset (slides)
  --template       Document template (doc)

\x1b[36mExamples:\x1b[0m
  creative handbook init ./travel-guide --use-case travel --theme editorial-classic \\
    --title-zh "云南慢游" --chapters "kunming,dali,tengchong" --wireframe
  creative poster new ./event-poster --size A3 --theme vivid-pop --title-zh "美食节"
  creative slides new ./pitch --preset corporate --title "Q4 Review"
  creative web new ./landing --style art-deco --title "Product Launch"
  creative generative new ./sketch --algorithm flow-field --style impressionism
  creative infographic new ./data-viz --layout vertical --style pop-art
  creative motion template ./intro --type intro --style art-nouveau
  creative motion gif --dist ./dist --output animation.gif
  creative video new ./brand-video --style art-nouveau --title "森径"
  creative video render BrandIntro --output brand-intro.mp4
  creative video gen-hero --prompt "misty forest at dawn" --model wan2.1 --loop
  creative logo gen --prompt "forest path minimalist logo" --style art-nouveau
  creative logo from-image --input photo.png --model vtracer --output logo.svg
  creative web new ./site --preset scroll-story --style bauhaus
  creative web new ./site --preset 3d-hero --style cyberpunk
  creative infographic new ./viz --layout scroll-story --style ink-wash
  creative infographic chart treemap ./chart --style art-deco
  creative slides new ./deck --engine slidev --style impressionism
  creative slides export --format pdf
  creative brand-tokens art-nouveau --brand-name "森径" --brand-name-en "SENJING"
  creative doc render-md ./brand-identity.md --style art-nouveau --title "Brand Identity"
  creative style list --era modern
  creative style info impressionism
  creative build --serve
  creative pdf --open

\x1b[2mhttps://maestro.onl\x1b[0m
`;

// Format registry — lazy-loaded
const FORMATS = {
  handbook:    () => require('../formats/handbook'),
  poster:      () => require('../formats/poster'),
  slides:      () => require('../formats/slides'),
  doc:         () => require('../formats/document'),
  brand:       () => require('../formats/brand'),
  web:         () => require('../formats/web'),
  generative:  () => require('../formats/generative'),
  infographic: () => require('../formats/infographic'),
  motion:      () => require('../formats/motion'),
  video:       () => require('../formats/video'),
  logo:        () => require('../formats/logo'),
};

// Shared commands that auto-detect format
const SHARED_COMMANDS = ['build', 'qa', 'pdf', 'improve'];

async function main() {
  const args = process.argv.slice(2);
  const first = args[0];

  // Help
  if (!first || first === 'help' || first === '--help' || first === '-h') {
    console.log(HELP);
    process.exit(0);
  }

  // Style commands
  if (first === 'style') {
    const { loadStyle, listStyles, filterByTag, filterByEra, getStyleCSS } = require('../core/style-loader');
    const sub = args[1]; // list, info, search

    if (!sub || sub === 'list') {
      const { values } = parseHandbookArgs({
        tag: { type: 'string' },
        era: { type: 'string' },
      });

      let styles = listStyles();
      if (values.tag) styles = filterByTag(values.tag);
      if (values.era) styles = filterByEra(values.era);

      if (styles.length === 0) {
        info('No styles found matching criteria.');
      } else {
        console.log(`\n\x1b[1m${styles.length} art styles\x1b[0m\n`);
        // Group by era
        const byEra = {};
        for (const s of styles) {
          if (!byEra[s.era]) byEra[s.era] = [];
          byEra[s.era].push(s);
        }
        for (const [era, eraStyles] of Object.entries(byEra)) {
          console.log(`\x1b[36m${era}\x1b[0m`);
          for (const s of eraStyles) {
            const tags = s.tags.length > 0 ? ` \x1b[2m[${s.tags.join(', ')}]\x1b[0m` : '';
            console.log(`  \x1b[33m${s.slug}\x1b[0m — ${s.name}${s.period ? ` (${s.period})` : ''}${tags}`);
          }
          console.log('');
        }
      }
      return;
    }

    if (sub === 'info') {
      const slug = args[2];
      if (!slug) fatal('Usage: creative style info <slug>');
      try {
        const style = loadStyle(slug);
        console.log(`\n\x1b[1m${style.name}\x1b[0m`);
        console.log(`Slug: ${style.slug}`);
        console.log(`Era: ${style.era}`);
        if (style.period) console.log(`Period: ${style.period}`);
        if (style.tags.length) console.log(`Tags: ${style.tags.join(', ')}`);
        if (style.formats.length) console.log(`Formats: ${style.formats.join(', ')}`);
        console.log('');
        try {
          const css = getStyleCSS(slug);
          console.log('\x1b[36mCSS Variables:\x1b[0m');
          console.log(css);
        } catch { /* no CSS block */ }
        console.log('');
      } catch (err) {
        fatal(err.message);
      }
      return;
    }

    if (sub === 'search') {
      const query = args.slice(2).join(' ').toLowerCase();
      if (!query) fatal('Usage: creative style search <query>');
      const all = listStyles();
      const results = all.filter(s =>
        s.slug.includes(query) ||
        s.name.toLowerCase().includes(query) ||
        s.era.includes(query) ||
        s.tags.some(t => t.includes(query))
      );
      if (results.length === 0) {
        info(`No styles matching "${query}".`);
      } else {
        console.log(`\n\x1b[1m${results.length} result(s) for "${query}"\x1b[0m\n`);
        for (const s of results) {
          console.log(`  \x1b[33m${s.slug}\x1b[0m — ${s.name} (${s.era}) [${s.tags.join(', ')}]`);
        }
        console.log('');
      }
      return;
    }

    if (sub === 'recommend') {
      const { recommendStyles } = require('../core/style-loader');
      const query = args.slice(2).join(' ');
      if (!query) fatal('Usage: creative style recommend <query>\nExample: creative style recommend "warm zen minimal"');
      const results = recommendStyles(query);
      if (results.length === 0) {
        info('No matching styles found.');
      } else {
        console.log(`\n  Recommended styles for "${query}":\n`);
        for (const s of results) {
          const stars = '★'.repeat(Math.min(s.score, 5));
          console.log(`  ${stars.padEnd(5)}  \x1b[33m${s.slug}\x1b[0m — ${s.name} (${s.era})`);
          console.log(`         tone: ${s.tone || '—'} · mood: ${s.mood || '—'} · tags: ${s.tags.join(', ')}`);
        }
        console.log('');
      }
      return;
    }

    if (sub === 'export-design-md') {
      const { exportDesignMd } = require('../core/design-md-exporter');
      const slug = args[2];
      if (!slug) fatal('Usage: creative style export-design-md <slug> [--output <path>]');

      const { values } = parseHandbookArgs({ output: { type: 'string' } });

      try {
        const md = exportDesignMd(slug);
        if (values.output) {
          fs.writeFileSync(values.output, md, 'utf-8');
          success(`DESIGN.md written to ${values.output}`);
        } else {
          process.stdout.write(md);
        }
      } catch (err) {
        fatal(err.message);
      }
      return;
    }

    fatal(`Unknown style command: "${sub}". Use: list, info, search, recommend, export-design-md`);
  }

  // Brand tokens command
  if (first === 'brand-tokens') {
    const { generateBrandTokens } = require('../core/brand-tokens');
    const slug = args[1];
    if (!slug) fatal('Usage: creative brand-tokens <style-slug> [--output dir] [--brand-name "X"] [--brand-name-en "Y"] [--json]');

    const { values } = parseHandbookArgs({
      output:         { type: 'string', short: 'o' },
      'brand-name':   { type: 'string' },
      'brand-name-en': { type: 'string' },
      json:           { type: 'boolean' },
    });

    const outputDir = values.output ? path.resolve(values.output) : process.cwd();
    info(`Generating brand tokens for style "${slug}"...`);
    try {
      const cssPath = generateBrandTokens(slug, outputDir, {
        brandName: values['brand-name'] || '',
        brandNameEn: values['brand-name-en'] || '',
        json: values.json || false,
      });
      success(`Brand tokens generated → ${cssPath}`);
      if (values.json) success(`JSON tokens → ${path.join(outputDir, 'brand-tokens.json')}`);
    } catch (err) {
      fatal(err.message);
    }
    return;
  }

  // Theory commands
  if (first === 'theory') {
    const theoryDir = path.resolve(__dirname, '../knowledge/theory');
    const sub = args[1];

    if (!sub || sub === 'list') {
      const files = fs.readdirSync(theoryDir).filter(f => f.endsWith('.md')).sort();
      console.log(`\n\x1b[1mDesign Theory Knowledge Base\x1b[0m — ${files.length} topics\n`);
      for (const f of files) {
        const slug = f.replace('.md', '');
        const content = fs.readFileSync(path.join(theoryDir, f), 'utf-8');
        const titleMatch = content.match(/^#\s+(.+)/m);
        const title = titleMatch ? titleMatch[1] : slug;
        console.log(`  \x1b[33m${slug.padEnd(22)}\x1b[0m ${title}`);
      }
      console.log(`\n\x1b[2mUsage: creative theory <topic> — display full doc\x1b[0m\n`);
      return;
    }

    // Display a specific theory doc
    const filePath = path.join(theoryDir, `${sub}.md`);
    if (!fs.existsSync(filePath)) {
      const files = fs.readdirSync(theoryDir).filter(f => f.endsWith('.md'));
      const slugs = files.map(f => f.replace('.md', ''));
      const match = slugs.find(s => s.includes(sub));
      if (match) {
        console.log(fs.readFileSync(path.join(theoryDir, `${match}.md`), 'utf-8'));
      } else {
        fatal(`Unknown theory topic: "${sub}". Available: ${slugs.join(', ')}`);
      }
      return;
    }
    console.log(fs.readFileSync(filePath, 'utf-8'));
    return;
  }

  // Check if first arg is a format name
  if (FORMATS[first]) {
    const format = FORMATS[first]();
    const command = args[1];

    if (!command) {
      fatal(`Usage: creative ${first} <command> [options]\nCommands: ${Object.keys(format.commands).join(', ')}`);
    }

    const handler = format.commands[command];
    if (!handler) {
      fatal(`Unknown ${first} command: "${command}". Available: ${Object.keys(format.commands).join(', ')}`);
    }

    await handler();
    return;
  }

  // Check if first arg is a shared command
  if (SHARED_COMMANDS.includes(first)) {
    await runSharedCommand(first);
    return;
  }

  // Unknown
  fatal(`Unknown command: "${first}". Run "creative help" for usage.`);
}

async function runSharedCommand(command) {
  const cwd = process.cwd();

  if (command === 'build') {
    // Detect if .eleventy.js exists
    if (!fs.existsSync(path.join(cwd, '.eleventy.js'))) {
      fatal('No .eleventy.js found. Run from a creative project directory.');
    }
    const serve = process.argv.includes('--serve') || process.argv.includes('-s');
    const cmd = serve ? 'npx @11ty/eleventy --serve' : 'npx @11ty/eleventy';
    info(`Running: ${cmd}`);
    try {
      execSync(cmd, { stdio: 'inherit', cwd });
      success('Build complete → dist/');
    } catch (err) {
      fatal(`Build failed with exit code ${err.status}`);
    }
    return;
  }

  if (command === 'qa') {
    const distDir = path.join(cwd, 'dist');
    if (!fs.existsSync(path.join(distDir, 'index.html'))) {
      fatal('No dist/index.html found. Run "creative build" first.');
    }
    const env = { ...process.env, NODE_PATH: path.join(cwd, 'node_modules') };
    const HANDBOOK_SCRIPTS = path.resolve(__dirname, '../../../maestro-skills/skills/handbook/scripts');
    const overflowScript = path.join(HANDBOOK_SCRIPTS, 'overflow_detect.js');
    const densityScript = path.join(HANDBOOK_SCRIPTS, 'density_check.js');
    let hasIssues = false;

    const profileIdx = process.argv.indexOf('--profile');
    const profile = profileIdx >= 0 ? process.argv[profileIdx + 1] : 'magazine';
    const tolIdx = process.argv.indexOf('--tolerance');
    const tolerance = tolIdx >= 0 ? process.argv[tolIdx + 1] : '2';

    info('Running overflow detection...');
    try { execSync(`node "${overflowScript}" --dist "${distDir}" --tolerance ${tolerance}`, { stdio: 'inherit', env }); }
    catch { hasIssues = true; }

    console.log('');
    info(`Running density check (profile: ${profile})...`);
    try { execSync(`node "${densityScript}" --dist "${distDir}" --profile ${profile}`, { stdio: 'inherit', env }); }
    catch { hasIssues = true; }

    // Print-specific checks
    if (profile === 'print') {
      console.log('');
      info('Running print-specific checks (typography, safety, cover bleed)...');
      const { checkTypography, checkPrintSafety, checkCoverBleed } = require('../core/qa');

      let puppeteer;
      try {
        puppeteer = require(path.join(cwd, 'node_modules', 'puppeteer'));
      } catch {
        try { puppeteer = require('puppeteer'); }
        catch { fatal('puppeteer not installed. Run: npm install puppeteer'); }
      }

      const { startServer } = require('./lib/server');
      const printPort = 3852;
      const printServer = await startServer(distDir, printPort);
      const browser = await puppeteer.launch({ headless: 'new' });
      const puppetPage = await browser.newPage();
      await puppetPage.goto(`http://localhost:${printPort}/index.html`, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await new Promise(r => setTimeout(r, 3000));

      try {
        const typoIssues = await checkTypography(puppetPage);
        if (typoIssues.length > 0) {
          hasIssues = true;
          console.log(`\x1b[33m  Typography: ${typoIssues.length} issue(s)\x1b[0m`);
          typoIssues.forEach(t => console.log(`    P${t.page} [${t.type}] ${t.detail}`));
        } else {
          console.log('  Typography: OK');
        }

        const htmlSource = await puppetPage.content();
        const safetyIssues = checkPrintSafety(htmlSource);
        if (safetyIssues.length > 0) {
          hasIssues = true;
          console.log(`\x1b[33m  Print safety: ${safetyIssues.length} issue(s)\x1b[0m`);
          safetyIssues.forEach(s => console.log(`    [${s.type}] ${s.detail}`));
        } else {
          console.log('  Print safety: OK');
        }

        const bleedIssues = await checkCoverBleed(puppetPage);
        if (bleedIssues.length > 0) {
          hasIssues = true;
          console.log(`\x1b[33m  Cover bleed: ${bleedIssues.length} issue(s)\x1b[0m`);
          bleedIssues.forEach(b => console.log(`    P${b.page} [${b.type}] ${b.detail}`));
        } else {
          console.log('  Cover bleed: OK');
        }
      } finally {
        await browser.close();
        printServer.close();
      }
    }

    if (hasIssues) {
      console.log('\n\x1b[33mQA issues found. Run "creative improve" for suggestions.\x1b[0m');
      process.exit(1);
    } else {
      success('All QA checks passed');
    }
    return;
  }

  if (command === 'pdf') {
    const distDir = path.join(cwd, 'dist');
    const outputIdx = process.argv.indexOf('--output');
    const output = outputIdx >= 0 ? path.resolve(process.argv[outputIdx + 1]) : path.join(cwd, 'output/output.pdf');

    if (!fs.existsSync(path.join(distDir, 'index.html'))) {
      fatal('No dist/index.html found. Run "creative build" first.');
    }

    fs.mkdirSync(path.dirname(output), { recursive: true });
    const env = { ...process.env, NODE_PATH: path.join(cwd, 'node_modules') };
    const pdfScript = path.resolve(__dirname, '../../../maestro-skills/skills/handbook/scripts/generate_pdf.js');

    info(`Generating PDF → ${output}`);
    try {
      execSync(`node "${pdfScript}" --dist "${distDir}" --output "${output}"`, { stdio: 'inherit', env });
      success(`PDF exported: ${output}`);
    } catch {
      fatal('PDF generation failed');
    }

    if (process.argv.includes('--open')) {
      try { execSync(`open "${output}"`, { stdio: 'ignore' }); } catch { /* ignore */ }
    }
    return;
  }

  if (command === 'improve') {
    const distDir = path.join(cwd, 'dist');
    if (!fs.existsSync(path.join(distDir, 'index.html'))) {
      fatal('No dist/index.html found. Run "creative build" first.');
    }

    let puppeteer;
    try {
      puppeteer = require(path.join(cwd, 'node_modules', 'puppeteer'));
    } catch {
      try { puppeteer = require('puppeteer'); }
      catch { fatal('puppeteer not installed. Run: npm install puppeteer'); }
    }

    const { startServer } = require('./lib/server');
    const outputPath = path.join(cwd, 'output/improve-report.md');

    info('Analyzing pages...');
    const port = 3851;
    const server = await startServer(distDir, port);
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    await page.goto(`http://localhost:${port}/index.html`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise(r => setTimeout(r, 3000));

    const analysis = await page.evaluate(() => {
      const pages = document.querySelectorAll('.page');
      return Array.from(pages).map((el, i) => {
        const rect = el.getBoundingClientRect();
        return {
          page: i + 1,
          overflow: el.scrollHeight - el.clientHeight,
          imgCount: el.querySelectorAll('img, svg').length,
          textBlocks: el.querySelectorAll('p, h1, h2, h3, li').length,
        };
      });
    });

    await browser.close();
    server.close();

    // Generate report
    const lines = ['# Improvement Report', '', `Generated: ${new Date().toISOString().slice(0, 16)}`, ''];
    const overflows = analysis.filter(p => p.overflow > 2);
    lines.push(`## Overflow (${overflows.length} pages)`, '');
    if (overflows.length === 0) lines.push('No overflow issues.');
    else overflows.forEach(p => {
      const sev = p.overflow > 30 ? 'P1 structural' : p.overflow > 10 ? 'P2 moderate' : 'P3 cosmetic';
      lines.push(`- **P${p.page}**: ${p.overflow}px overflow (${sev})`);
    });
    lines.push('', `## Summary`, '', `- Total pages: ${analysis.length}`, `- Overflow pages: ${overflows.length}`, '');

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, lines.join('\n'));
    success(`Report → ${outputPath}`);
    console.log(lines.join('\n'));
    return;
  }
}

main().catch(err => { console.error(err); process.exit(1); });
