#!/usr/bin/env bun
/**
 * creative — Unified CLI for maestro-creative
 *
 * Usage:
 *   creative <format> <command> [options]
 *   creative <shared-command> [options]
 *
 * Formats: handbook, poster, slides, doc, brand, web, generative, infographic, motion, social, business-card, packaging, email
 * Shared:  build, qa, pdf, improve, help
 * Style:   style list|info|search
 * Tokens:  brand-tokens <style-slug> [--output dir] [--brand-name "X"] [--brand-name-en "Y"]
 */

import path from 'node:path';
import fs from 'node:fs';
import { parseHandbookArgs, info, success, fatal } from './lib/args';
import type { FormatModule } from '../types/format';
import { handleStyleCommand } from './commands/style';
import { handleEvalCommand } from './commands/eval-cmd';
import { runSharedCommand } from './commands/shared';
import {
  inspireCommand,
  paletteCommand,
  elementsCommand,
  antiSlopCommand,
  techniquesCommand,
} from './commands/knowledge-commands';

const HELP = `
\x1b[1mmaestro-creative\x1b[0m — \u521b\u610f\u5927\u5e08 \u00b7 Unified Creative Toolkit

\x1b[36mUsage:\x1b[0m
  creative <format> <command> [options]

\x1b[36mFormats:\x1b[0m
  \x1b[33mhandbook\x1b[0m     Print handbooks (A4, multi-page, saddle stitch)
    init <dir>         Scaffold new handbook project
    add-chapter <slug> Add chapter to existing project

  \x1b[33mposter\x1b[0m       Single-page posters (A3/A4/custom)
    new <dir>          Scaffold new poster project
    map <dir>          Map-to-poster (GADM SVG \u2192 poster)

  \x1b[33mslides\x1b[0m       HTML presentations
    new <dir>          Scaffold new presentation

  \x1b[33mdoc\x1b[0m          Business documents (XeLaTeX + Markdown)
    new <dir>          Scaffold new document project
    render-md <.md>    Render markdown \u2192 styled HTML (--style, --title)

  \x1b[33mbrand\x1b[0m        Brand asset generation
    generate <dir>     Generate logo variants

  \x1b[33mweb\x1b[0m          Vite landing pages with art styles
    new <dir>          Scaffold Vite project (--style, --title, --title-zh)

  \x1b[33mgenerative\x1b[0m   p5.js generative art sketches
    new <dir>          Scaffold sketch (--algorithm, --style, --title)

  \x1b[33minfographic\x1b[0m  Data visualization posters (D3.js)
    new <dir>          Scaffold infographic (--style, --layout, --size)

  \x1b[33msocial\x1b[0m       Social media cards (Instagram, Xiaohongshu, X.com)
    new <dir>          Generate platform-sized HTML cards

  \x1b[33mbusiness-card\x1b[0m  Print-ready business cards (90x55mm)
    new <dir>          Generate front.html + back.html

  \x1b[33mpackaging\x1b[0m    Product packaging layouts (box, label, bag, bottle)
    new <dir>          Generate flat/unfolded packaging template

  \x1b[33memail\x1b[0m        HTML email templates (newsletter, announcement, transactional, invite)
    new <dir>          Generate email HTML (--style, --title, --template)

  \x1b[33mbrand-suite\x1b[0m  Complete brand material suite from one art style
    new <dir>          Generate all formats (web, poster, slides, handbook, guide, social, card)

  \x1b[33mmotion\x1b[0m       Video/GIF from existing formats
    from-slides        Slides \u2192 MP4 (Puppeteer + ffmpeg)
    from-poster        Poster \u2192 Ken Burns MP4
    gif                Capture animation \u2192 GIF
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

\x1b[36mKnowledge Engine:\x1b[0m (creative retrieval for agents)
  inspire --style <s> --format <f> [--json]   Full creative brief for style x format
  palette --style <s> [--json]                Color palette from real artifacts
  elements --style <s> [--raw]                SVG decorative elements for a style
  anti-slop --style <s> [--json]              Mistakes to avoid per style
  techniques --style <s> --format <f> [--raw] Recommended CSS techniques

\x1b[36mEval:\x1b[0m
  eval list                  List all evaluation scenarios
  eval suite [--no-vlm]      Run full A/B evaluation suite
  eval ab <id>               Single-scenario A/B comparison
  eval scenario <id>         Run and score single scenario

\x1b[36mShared Commands:\x1b[0m (auto-detect format from cwd)
  build [--serve]      Build project (Eleventy)
  qa [--profile <p>]   Run QA checks (overflow + density)
  pdf [--output <o>]   Export PDF via Puppeteer [--open]
  improve [--target]   AI-native fix suggestions \u2192 markdown report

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
    --title-zh "\u4e91\u5357\u6162\u6e38" --chapters "kunming,dali,tengchong" --wireframe
  creative poster new ./event-poster --size A3 --theme vivid-pop --title-zh "\u7f8e\u98df\u8282"
  creative slides new ./pitch --preset corporate --title "Q4 Review"
  creative web new ./landing --style art-deco --title "Product Launch"
  creative generative new ./sketch --algorithm flow-field --style impressionism
  creative infographic new ./data-viz --layout vertical --style pop-art
  creative motion template ./intro --type intro --style art-nouveau
  creative motion gif --dist ./dist --output animation.gif
  creative video new ./brand-video --style art-nouveau --title "\u68ee\u5f84"
  creative video render BrandIntro --output brand-intro.mp4
  creative video showcase ./clips --brands egyptian,gothic --output showcase.mp4
  creative video gen-hero --prompt "misty forest at dawn" --model wan2.1 --loop
  creative logo gen --prompt "forest path minimalist logo" --style art-nouveau
  creative logo from-image --input photo.png --model vtracer --output logo.svg
  creative web new ./site --preset scroll-story --style bauhaus
  creative web new ./site --preset 3d-hero --style cyberpunk
  creative infographic new ./viz --layout scroll-story --style ink-wash
  creative infographic chart treemap ./chart --style art-deco
  creative slides new ./deck --engine slidev --style impressionism
  creative slides export --format pdf
  creative social new ./cards --style art-deco --platform all --brand-name "Luxe" --tagline "Refined Living"
  creative business-card new ./bcard --style bauhaus --brand-name "Studio" --name "Jane Doe" --title "Founder"
  creative packaging new ./pkg --style art-nouveau --type bottle --brand-name "Verdant" --product "Olive Oil"
  creative email new ./emails --style art-deco --title "Acme Inc" --template newsletter
  creative brand-suite new ./wuyin --style ink-wash --brand-name "\u96fe\u9690" --brand-name-en "WUYIN" \\
    --tagline "\u5c71\u96fe\u4e4b\u95f4\uff0c\u4e00\u53f6\u77e5\u79cb" --industry "artisan tea"
  creative brand-tokens art-nouveau --brand-name "\u68ee\u5f84" --brand-name-en "SENJING"
  creative doc render-md ./brand-identity.md --style art-nouveau --title "Brand Identity"
  creative style list --era modern
  creative style info impressionism
  creative build --serve
  creative pdf --open

\x1b[2mhttps://maestro.onl\x1b[0m
`;

// Format registry — lazy-loaded
const FORMATS: Record<string, () => FormatModule> = {
  handbook:    () => require('../formats/handbook').default ?? require('../formats/handbook'),
  poster:      () => require('../formats/poster').default ?? require('../formats/poster'),
  slides:      () => require('../formats/slides').default ?? require('../formats/slides'),
  doc:         () => require('../formats/document').default ?? require('../formats/document'),
  brand:       () => require('../formats/brand').default ?? require('../formats/brand'),
  web:         () => require('../formats/web').default ?? require('../formats/web'),
  generative:  () => require('../formats/generative').default ?? require('../formats/generative'),
  infographic: () => require('../formats/infographic').default ?? require('../formats/infographic'),
  motion:      () => require('../formats/motion').default ?? require('../formats/motion'),
  video:           () => require('../formats/video').default ?? require('../formats/video'),
  logo:            () => require('../formats/logo').default ?? require('../formats/logo'),
  social:          () => require('../formats/social').default ?? require('../formats/social'),
  'business-card': () => require('../formats/business-card').default ?? require('../formats/business-card'),
  packaging:       () => require('../formats/packaging').default ?? require('../formats/packaging'),
  'brand-suite':   () => require('../formats/brand-suite').default ?? require('../formats/brand-suite'),
  email:           () => require('../formats/email').default ?? require('../formats/email'),
};

// Shared commands that auto-detect format
const SHARED_COMMANDS = ['build', 'qa', 'pdf', 'improve'] as const;

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const first = args[0];

  // Help
  if (!first || first === 'help' || first === '--help' || first === '-h') {
    console.log(HELP);
    process.exit(0);
  }

  // Style commands
  if (first === 'style') {
    await handleStyleCommand(args);
    return;
  }

  // Brand tokens command
  if (first === 'brand-tokens') {
    const { generateBrandTokens } = require('../core/brand-tokens') as {
      generateBrandTokens: (slug: string, outputDir: string, opts: {
        brandName: string; brandNameEn: string; json: boolean;
      }) => string;
    };
    const slug = args[1];
    if (!slug) fatal('Usage: creative brand-tokens <style-slug> [--output dir] [--brand-name "X"] [--brand-name-en "Y"] [--json]');

    const { values } = parseHandbookArgs({
      output:         { type: 'string', short: 'o' },
      'brand-name':   { type: 'string' },
      'brand-name-en': { type: 'string' },
      json:           { type: 'boolean' },
    });

    const outputDir = values.output ? path.resolve(values.output as string) : process.cwd();
    info(`Generating brand tokens for style "${slug}"...`);
    try {
      const cssPath = generateBrandTokens(slug, outputDir, {
        brandName: (values['brand-name'] as string) || '',
        brandNameEn: (values['brand-name-en'] as string) || '',
        json: (values.json as boolean) || false,
      });
      success(`Brand tokens generated \u2192 ${cssPath}`);
      if (values.json) success(`JSON tokens \u2192 ${path.join(outputDir, 'brand-tokens.json')}`);
    } catch (err) {
      fatal((err as Error).message);
    }
    return;
  }

  // Theory commands
  if (first === 'theory') {
    const theoryDir = path.resolve(__dirname, '../knowledge/theory');
    const sub = args[1];

    if (!sub || sub === 'list') {
      const files = fs.readdirSync(theoryDir).filter(f => f.endsWith('.md')).sort();
      console.log(`\n\x1b[1mDesign Theory Knowledge Base\x1b[0m \u2014 ${files.length} topics\n`);
      for (const f of files) {
        const slug = f.replace('.md', '');
        const content = fs.readFileSync(path.join(theoryDir, f), 'utf-8');
        const titleMatch = content.match(/^#\s+(.+)/m);
        const title = titleMatch ? titleMatch[1] : slug;
        console.log(`  \x1b[33m${slug.padEnd(22)}\x1b[0m ${title}`);
      }
      console.log(`\n\x1b[2mUsage: creative theory <topic> \u2014 display full doc\x1b[0m\n`);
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

  // Knowledge engine commands
  const KNOWLEDGE_COMMANDS: Record<string, () => Promise<void>> = {
    inspire:    inspireCommand,
    palette:    paletteCommand,
    elements:   elementsCommand,
    'anti-slop': antiSlopCommand,
    techniques: techniquesCommand,
  };

  if (first in KNOWLEDGE_COMMANDS) {
    await KNOWLEDGE_COMMANDS[first]();
    return;
  }

  // Eval commands
  if (first === 'eval') {
    await handleEvalCommand(args);
    return;
  }

  // Check if first arg is a format name
  if (first in FORMATS) {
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
  if ((SHARED_COMMANDS as readonly string[]).includes(first)) {
    await runSharedCommand(first);
    return;
  }

  // Unknown
  fatal(`Unknown command: "${first}". Run "creative help" for usage.`);
}

main().catch((err: unknown) => { console.error(err); process.exit(1); });
