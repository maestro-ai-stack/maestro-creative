/**
 * logo/commands.ts — Programmatic SVG logo generation.
 *
 * Generates 6 logo variants from company name + art style tokens.
 * Zero external dependencies — pure SVG string construction.
 *
 * Variants:
 *   1. lettermark  — First letter in geometric shape
 *   2. wordmark    — Stylized company name
 *   3. monogram    — Intertwined initials
 *   4. icon-text   — Abstract geometric icon + name
 *   5. minimal     — Single-stroke mark
 *   6. stamp       — Circular badge
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseHandbookArgs, fatal, info, success } from '../../cli/lib/args';

/* ------------------------------------------------------------------ */
/*  Style definitions                                                  */
/* ------------------------------------------------------------------ */

interface StyleTokens {
  paper: string;
  ink: string;
  accent: string;
  accentSecondary: string;
  accentLight: string;
  fontHeading: string;
  fontBody: string;
  decorations: 'geometric' | 'organic' | 'minimal' | 'glitch';
}

const STYLES: Record<string, StyleTokens> = {
  'art-deco': {
    paper: '#0D0D0D',
    ink: '#F0E6D0',
    accent: '#C9A84C',
    accentSecondary: '#1B6B5A',
    accentLight: '#C0C0C0',
    fontHeading: 'Poiret One, sans-serif',
    fontBody: 'Libre Baskerville, serif',
    decorations: 'geometric',
  },
  bauhaus: {
    paper: '#F5F5F0',
    ink: '#1A1A1A',
    accent: '#CC2936',
    accentSecondary: '#264F8C',
    accentLight: '#EDB230',
    fontHeading: 'DM Sans, sans-serif',
    fontBody: 'Inter, sans-serif',
    decorations: 'geometric',
  },
  minimalist: {
    paper: '#FFFFFF',
    ink: '#1A1A1A',
    accent: '#333333',
    accentSecondary: '#666666',
    accentLight: '#999999',
    fontHeading: 'Helvetica Neue, Helvetica, sans-serif',
    fontBody: 'Helvetica Neue, Helvetica, sans-serif',
    decorations: 'minimal',
  },
  cyberpunk: {
    paper: '#0A0A1A',
    ink: '#E0E0FF',
    accent: '#FF00FF',
    accentSecondary: '#00FFFF',
    accentLight: '#FF6EC7',
    fontHeading: 'Orbitron, monospace',
    fontBody: 'Share Tech Mono, monospace',
    decorations: 'glitch',
  },
  'art-nouveau': {
    paper: '#FAF5E8',
    ink: '#2C1810',
    accent: '#8B6914',
    accentSecondary: '#4A7C59',
    accentLight: '#C49A6C',
    fontHeading: 'Playfair Display, serif',
    fontBody: 'Lora, serif',
    decorations: 'organic',
  },
};

const DEFAULT_STYLE = 'minimalist';

/* ------------------------------------------------------------------ */
/*  SVG primitives                                                     */
/* ------------------------------------------------------------------ */

function svgWrap(
  content: string,
  w: number,
  h: number,
  bg?: string,
): string {
  const bgRect = bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : '';
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">`,
    bgRect,
    content,
    '</svg>',
  ].join('\n');
}

function escXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

/** Hex polygon points for a given center and radius */
function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(' ');
}

/** Extract initials — handles Latin and CJK */
function initials(name: string, nameZh?: string): { latin: string; cjk: string } {
  const words = name.trim().split(/\s+/);
  const latin = words.length >= 2
    ? (words[0][0] + words[1][0]).toUpperCase()
    : name.slice(0, 2).toUpperCase();
  const cjk = nameZh ? nameZh.slice(0, 1) : '';
  return { latin, cjk };
}

/* ------------------------------------------------------------------ */
/*  6 Variant generators                                               */
/* ------------------------------------------------------------------ */

function genLettermark(
  name: string, nameZh: string | undefined, s: StyleTokens,
): { light: string; dark: string } {
  const letter = name[0].toUpperCase();
  const W = 400, H = 400, cx = 200, cy = 200, r = 160;

  function make(bg: string, fg: string, accentColor: string): string {
    let shape: string;
    if (s.decorations === 'geometric') {
      // Hexagon for geometric styles
      shape = `<polygon points="${hexPoints(cx, cy, r)}" fill="none" stroke="${accentColor}" stroke-width="4"/>`;
    } else if (s.decorations === 'organic') {
      // Rounded square
      shape = `<rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" rx="40" fill="none" stroke="${accentColor}" stroke-width="4"/>`;
    } else {
      // Circle
      shape = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${accentColor}" stroke-width="3"/>`;
    }

    const letterEl = `<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" fill="${fg}" font-family="${escXml(s.fontHeading)}" font-size="180" font-weight="700">${escXml(letter)}</text>`;
    const zhLabel = nameZh
      ? `<text x="${cx}" y="${cy + 110}" text-anchor="middle" fill="${accentColor}" font-family="Noto Serif SC, serif" font-size="28">${escXml(nameZh)}</text>`
      : '';

    return svgWrap(shape + letterEl + zhLabel, W, H, bg);
  }

  return {
    light: make('#FFFFFF', s.ink, s.accent),
    dark: make(s.paper, s.ink, s.accent),
  };
}

function genWordmark(
  name: string, nameZh: string | undefined, s: StyleTokens,
): { light: string; dark: string } {
  const W = 600, H = 200;

  function make(bg: string, fg: string, accentColor: string): string {
    const spacing = s.decorations === 'geometric' ? 'letter-spacing: 0.2em;' : '';
    const textEl = `<text x="300" y="95" text-anchor="middle" dominant-baseline="central" fill="${fg}" font-family="${escXml(s.fontHeading)}" font-size="64" font-weight="700" style="${spacing}">${escXml(name.toUpperCase())}</text>`;

    const zhEl = nameZh
      ? `<text x="300" y="150" text-anchor="middle" fill="${accentColor}" font-family="Noto Serif SC, serif" font-size="24">${escXml(nameZh)}</text>`
      : '';

    // Decorative rule line
    const ruleY = nameZh ? 170 : 140;
    const rule = `<line x1="150" y1="${ruleY}" x2="450" y2="${ruleY}" stroke="${accentColor}" stroke-width="2"/>`;

    return svgWrap(textEl + zhEl + rule, W, H, bg);
  }

  return {
    light: make('#FFFFFF', s.ink, s.accent),
    dark: make(s.paper, s.ink, s.accent),
  };
}

function genMonogram(
  name: string, nameZh: string | undefined, s: StyleTokens,
): { light: string; dark: string } {
  const { latin } = initials(name, nameZh);
  const W = 400, H = 400, cx = 200, cy = 200;

  function make(bg: string, fg: string, accentColor: string): string {
    // Two overlapping letters, offset
    const l1 = `<text x="${cx - 30}" y="${cy}" text-anchor="middle" dominant-baseline="central" fill="${fg}" font-family="${escXml(s.fontHeading)}" font-size="160" font-weight="700" opacity="0.9">${escXml(latin[0])}</text>`;
    const l2 = `<text x="${cx + 30}" y="${cy}" text-anchor="middle" dominant-baseline="central" fill="${accentColor}" font-family="${escXml(s.fontHeading)}" font-size="160" font-weight="700" opacity="0.7">${escXml(latin[1] || latin[0])}</text>`;

    // Enclosing thin circle
    const ring = `<circle cx="${cx}" cy="${cy}" r="175" fill="none" stroke="${accentColor}" stroke-width="1.5" opacity="0.5"/>`;

    return svgWrap(ring + l1 + l2, W, H, bg);
  }

  return {
    light: make('#FFFFFF', s.ink, s.accent),
    dark: make(s.paper, s.ink, s.accent),
  };
}

function genIconText(
  name: string, nameZh: string | undefined, s: StyleTokens,
): { light: string; dark: string } {
  const W = 600, H = 200;

  function makeIcon(accentColor: string, secondaryColor: string): string {
    // Abstract geometric icon — three overlapping shapes
    if (s.decorations === 'geometric') {
      return [
        `<rect x="30" y="50" width="60" height="60" fill="${accentColor}" transform="rotate(15 60 80)"/>`,
        `<circle cx="80" cy="100" r="35" fill="${secondaryColor}" opacity="0.7"/>`,
        `<polygon points="50,45 80,100 20,100" fill="${accentColor}" opacity="0.5"/>`,
      ].join('');
    }
    if (s.decorations === 'glitch') {
      return [
        `<rect x="30" y="60" width="80" height="6" fill="${accentColor}"/>`,
        `<rect x="35" y="75" width="60" height="6" fill="${secondaryColor}"/>`,
        `<rect x="25" y="90" width="90" height="6" fill="${accentColor}" opacity="0.6"/>`,
        `<rect x="40" y="105" width="50" height="6" fill="${secondaryColor}" opacity="0.4"/>`,
      ].join('');
    }
    // Default: stacked circles
    return [
      `<circle cx="60" cy="80" r="40" fill="${accentColor}" opacity="0.8"/>`,
      `<circle cx="80" cy="100" r="30" fill="${secondaryColor}" opacity="0.6"/>`,
    ].join('');
  }

  function make(bg: string, fg: string, accentColor: string): string {
    const icon = makeIcon(accentColor, s.accentSecondary);
    const textEl = `<text x="170" y="90" dominant-baseline="central" fill="${fg}" font-family="${escXml(s.fontHeading)}" font-size="52" font-weight="700">${escXml(name)}</text>`;
    const zhEl = nameZh
      ? `<text x="170" y="140" fill="${accentColor}" font-family="Noto Serif SC, serif" font-size="22">${escXml(nameZh)}</text>`
      : '';
    return svgWrap(icon + textEl + zhEl, W, H, bg);
  }

  return {
    light: make('#FFFFFF', s.ink, s.accent),
    dark: make(s.paper, s.ink, s.accent),
  };
}

function genMinimal(
  name: string, _nameZh: string | undefined, s: StyleTokens,
): { light: string; dark: string } {
  const W = 400, H = 400, cx = 200, cy = 200;
  const letter = name[0].toUpperCase();

  function make(bg: string, fg: string): string {
    // Single stroke letter — very thin weight
    const textEl = `<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" fill="${fg}" font-family="${escXml(s.fontHeading)}" font-size="200" font-weight="300">${escXml(letter)}</text>`;
    return svgWrap(textEl, W, H, bg);
  }

  return {
    light: make('#FFFFFF', s.ink),
    dark: make(s.paper, s.ink),
  };
}

function genStamp(
  name: string, nameZh: string | undefined, s: StyleTokens,
): { light: string; dark: string } {
  const W = 400, H = 400, cx = 200, cy = 200;

  function make(bg: string, fg: string, accentColor: string): string {
    const outerRing = `<circle cx="${cx}" cy="${cy}" r="180" fill="none" stroke="${accentColor}" stroke-width="3"/>`;
    const innerRing = `<circle cx="${cx}" cy="${cy}" r="160" fill="none" stroke="${accentColor}" stroke-width="1"/>`;

    // Curved text on top arc
    const topArc = `<path id="topArc" d="M 50,200 A 150,150 0 0,1 350,200" fill="none"/>`;
    const topText = `<text fill="${fg}" font-family="${escXml(s.fontHeading)}" font-size="22" font-weight="700" letter-spacing="0.15em"><textPath href="#topArc" startOffset="50%" text-anchor="middle">${escXml(name.toUpperCase())}</textPath></text>`;

    // Bottom arc for Chinese name or tagline
    const bottomArc = `<path id="btmArc" d="M 50,200 A 150,150 0 0,0 350,200" fill="none"/>`;
    const bottomText = nameZh
      ? `<text fill="${fg}" font-family="Noto Serif SC, serif" font-size="20"><textPath href="#btmArc" startOffset="50%" text-anchor="middle">${escXml(nameZh)}</textPath></text>`
      : '';

    // Center decorative element
    let centerDecor: string;
    if (s.decorations === 'geometric') {
      centerDecor = `<polygon points="${hexPoints(cx, cy, 40)}" fill="${accentColor}"/>`;
    } else if (s.decorations === 'glitch') {
      centerDecor = `<rect x="${cx - 30}" y="${cy - 5}" width="60" height="10" fill="${accentColor}"/>`;
    } else {
      centerDecor = `<circle cx="${cx}" cy="${cy}" r="25" fill="${accentColor}"/>`;
    }

    // Deco separators — small diamonds at 3 and 9 o'clock
    const diamonds = [
      `<polygon points="${cx - 155},${cy} ${cx - 150},${cy - 5} ${cx - 145},${cy} ${cx - 150},${cy + 5}" fill="${accentColor}"/>`,
      `<polygon points="${cx + 145},${cy} ${cx + 150},${cy - 5} ${cx + 155},${cy} ${cx + 150},${cy + 5}" fill="${accentColor}"/>`,
    ].join('');

    const defs = `<defs>${topArc}${bottomArc}</defs>`;
    return svgWrap(defs + outerRing + innerRing + topText + bottomText + centerDecor + diamonds, W, H, bg);
  }

  return {
    light: make('#FFFFFF', s.ink, s.accent),
    dark: make(s.paper, s.ink, s.accent),
  };
}

/* ------------------------------------------------------------------ */
/*  Showcase HTML generator                                            */
/* ------------------------------------------------------------------ */

function generateShowcaseHtml(
  name: string,
  nameZh: string | undefined,
  styleName: string,
  variants: Record<string, { light: string; dark: string }>,
): string {
  const cards = Object.entries(variants).map(([variant, { light, dark }]) => `
    <div class="variant">
      <h3>${variant}</h3>
      <div class="pair">
        <div class="card light">${light}</div>
        <div class="card dark">${dark}</div>
      </div>
    </div>`).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escXml(name)} — Logo Variants (${escXml(styleName)})</title>
<style>
  * { margin: 0; box-sizing: border-box; }
  body { font-family: system-ui, sans-serif; background: #f0f0f0; padding: 40px 20px; }
  h1 { text-align: center; font-size: 28px; margin-bottom: 8px; }
  .meta { text-align: center; color: #666; margin-bottom: 40px; font-size: 14px; }
  .grid { max-width: 1200px; margin: 0 auto; }
  .variant { margin-bottom: 48px; }
  .variant h3 { font-size: 16px; text-transform: uppercase; letter-spacing: 0.1em; color: #888; margin-bottom: 16px; }
  .pair { display: flex; gap: 24px; flex-wrap: wrap; }
  .card { border-radius: 12px; padding: 24px; display: flex; align-items: center; justify-content: center; min-width: 280px; flex: 1; }
  .card svg { max-width: 100%; height: auto; max-height: 300px; }
  .card.light { background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,0.1); }
  .card.dark { background: #1a1a1a; box-shadow: 0 1px 4px rgba(0,0,0,0.3); }
  .label { font-size: 11px; color: #aaa; text-align: center; margin-top: 8px; }
</style>
</head>
<body>
<h1>${escXml(name)}${nameZh ? ` / ${escXml(nameZh)}` : ''}</h1>
<p class="meta">Style: ${escXml(styleName)} &middot; ${Object.keys(variants).length} variants &middot; Light + Dark</p>
<div class="grid">
${cards}
</div>
</body>
</html>`;
}

/* ------------------------------------------------------------------ */
/*  CLI command: gen                                                    */
/* ------------------------------------------------------------------ */

/**
 * gen — Generate SVG logo variants programmatically.
 *
 * Usage:
 *   creative logo gen <dir> --name "Maestro" --name-zh "大师" --style art-deco
 *
 * Options:
 *   --name <str>       Company/brand name (required)
 *   --name-zh <str>    Chinese name (optional)
 *   --style <slug>     Art style: art-deco | bauhaus | minimalist | cyberpunk | art-nouveau
 *   --variants <list>  Comma-separated variant names, or "all" (default: all)
 */
async function genLogo(): Promise<void> {
  const { values, positionals } = parseHandbookArgs({
    name:     { type: 'string', short: 'n' },
    'name-zh': { type: 'string' },
    style:    { type: 'string', short: 's' },
    variants: { type: 'string', short: 'v' },
  });

  const name = values.name as string;
  if (!name) fatal('--name is required. Provide the brand/company name.');

  const nameZh = values['name-zh'] as string | undefined;
  const styleName = (values.style as string) || DEFAULT_STYLE;
  const style = STYLES[styleName];
  if (!style) {
    fatal(`Unknown style "${styleName}". Supported: ${Object.keys(STYLES).join(', ')}`);
  }

  const outDir = positionals[0]
    ? path.resolve(positionals[0])
    : path.resolve('.');

  fs.mkdirSync(outDir, { recursive: true });

  // Determine which variants to generate
  const ALL_VARIANTS = ['lettermark', 'wordmark', 'monogram', 'icon-text', 'minimal', 'stamp'];
  const variantArg = (values.variants as string) || 'all';
  const requested = variantArg === 'all'
    ? ALL_VARIANTS
    : variantArg.split(',').map(v => v.trim());

  for (const v of requested) {
    if (!ALL_VARIANTS.includes(v)) {
      fatal(`Unknown variant "${v}". Supported: ${ALL_VARIANTS.join(', ')}`);
    }
  }

  info(`Generating ${requested.length} logo variants for "${name}" (${styleName})`);

  const generators: Record<string, typeof genLettermark> = {
    lettermark: genLettermark,
    wordmark: genWordmark,
    monogram: genMonogram,
    'icon-text': genIconText,
    minimal: genMinimal,
    stamp: genStamp,
  };

  const results: Record<string, { light: string; dark: string }> = {};

  for (const variant of requested) {
    const gen = generators[variant];
    const { light, dark } = gen(name, nameZh, style);

    const lightPath = path.join(outDir, `${variant}-light.svg`);
    const darkPath = path.join(outDir, `${variant}-dark.svg`);
    fs.writeFileSync(lightPath, light, 'utf-8');
    fs.writeFileSync(darkPath, dark, 'utf-8');

    results[variant] = { light, dark };
    info(`  ${variant}: ${lightPath}`);
  }

  // Generate showcase HTML
  const html = generateShowcaseHtml(name, nameZh, styleName, results);
  const htmlPath = path.join(outDir, 'index.html');
  fs.writeFileSync(htmlPath, html, 'utf-8');

  success(`${requested.length} variants (x2 light/dark) + showcase → ${outDir}/`);
  success(`Open ${htmlPath} in a browser to preview.`);
}

/* ------------------------------------------------------------------ */
/*  CLI command: from-image (kept as vtracer-only, no GPU models)      */
/* ------------------------------------------------------------------ */

/**
 * from-image — Raster image to SVG vectorization via vtracer.
 *
 * Options:
 *   --input <path>     Input raster image (PNG, JPG)
 *   --output <path>    Output SVG path (default: ./vectorized.svg)
 */
async function fromImage(): Promise<void> {
  const { values } = parseHandbookArgs({
    input:  { type: 'string', short: 'i' },
    output: { type: 'string', short: 'o' },
  });

  const { execSync } = require('node:child_process');
  const { requireBinary: reqBin } = require('../../cli/lib/args');

  const input = values.input as string;
  if (!input) fatal('--input is required. Provide a raster image path.');

  const inputPath = path.resolve(input);
  if (!fs.existsSync(inputPath)) fatal(`Input file not found: ${inputPath}`);

  const output = path.resolve((values.output as string) || './vectorized.svg');
  fs.mkdirSync(path.dirname(output), { recursive: true });

  reqBin('vtracer', 'cargo install vtracer');

  info(`Vectorizing ${path.basename(inputPath)} with vtracer...`);

  const cmd = [
    'vtracer',
    '--input', JSON.stringify(inputPath),
    '--output', JSON.stringify(output),
    '--colormode', 'color',
    '--hierarchical', 'stacked',
    '--mode', 'spline',
    '--filter_speckle', '4',
    '--color_precision', '6',
    '--layer_difference', '16',
    '--corner_threshold', '60',
    '--length_threshold', '4.0',
    '--splice_threshold', '45',
    '--path_precision', '3',
  ].join(' ');

  try {
    execSync(cmd, { stdio: 'inherit' });
  } catch {
    fatal('vtracer vectorization failed');
  }

  const fileSize = (fs.statSync(output).size / 1024).toFixed(1);
  success(`SVG vectorized: ${output} (${fileSize}KB)`);
}

export { genLogo, fromImage };
