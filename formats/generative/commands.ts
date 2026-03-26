/**
 * generative/commands.ts — Generative art format: p5.js sketches with art style colors
 *
 * Scaffolds real working p5.js sketches from algorithm templates in ./scaffolds/.
 * Each algorithm uses randomSeed() for reproducibility, responds to mouse input,
 * and exports PNG on 's' key press.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseHandbookArgs, fatal, info, success } from '../../cli/lib/args';

const ALGORITHMS = [
  'flow-field', 'particle-system', 'voronoi',
  'cellular-automata', 'fractal', 'wave',
] as const;

type Algorithm = typeof ALGORITHMS[number];

const SCAFFOLDS_DIR = path.join(__dirname, 'scaffolds');

/** Read a scaffold .js file for the given algorithm */
function loadScaffold(algorithm: Algorithm): string {
  const filePath = path.join(SCAFFOLDS_DIR, `${algorithm}.js`);
  if (!fs.existsSync(filePath)) {
    fatal(`Scaffold not found: ${filePath}`);
  }
  return fs.readFileSync(filePath, 'utf-8');
}

/** Extract hex color values from CSS variable declarations */
function extractColors(cssVars: string): Record<string, string> {
  const hexRe = /#[0-9A-Fa-f]{3,8}/;
  const map: Record<string, string> = {};
  for (const line of cssVars.split('\n')) {
    const hex = line.match(hexRe)?.[0];
    if (!hex) continue;
    if (line.includes('--paper:')) map.paper = hex;
    else if (line.includes('--ink:') && !line.includes('--ink-')) map.ink = hex;
    else if (line.includes('--accent:') && !line.includes('secondary') && !line.includes('light')) map.accent = hex;
    else if (line.includes('--accent-secondary:')) map.accentSecondary = hex;
    else if (line.includes('--accent-light:')) map.accentLight = hex;
  }
  return {
    paper: map.paper || '#F7F3ED',
    ink: map.ink || '#333333',
    accent: map.accent || '#6A8EC1',
    accentSecondary: map.accentSecondary || '#D4A06A',
    accentLight: map.accentLight || '#C3B8D4',
  };
}

/** Build the HTML wrapper that loads p5.js, injects palette, and runs the sketch */
function buildHTML(opts: {
  title: string;
  styleName: string;
  styleEra: string;
  algorithm: Algorithm;
  palette: Record<string, string>;
  sketchCode: string;
  fontsQuery: string | null;
}): string {
  const { title, styleName, styleEra, algorithm, palette, sketchCode, fontsQuery } = opts;

  const fontsLink = fontsQuery
    ? `<link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=${fontsQuery}&display=swap" rel="stylesheet">`
    : '';

  const controls = getControls(algorithm);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} — ${styleName}</title>
  ${fontsLink}
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.0/lib/p5.min.js"><\/script>
  <style>
    html, body { margin: 0; padding: 0; overflow: hidden; background: ${palette.paper}; }
    canvas { display: block; }
    #info {
      position: fixed; bottom: 1rem; right: 1rem;
      font-family: 'Helvetica Neue', sans-serif;
      font-size: 0.7rem; line-height: 1.5;
      color: ${palette.ink}; opacity: 0.45;
      text-align: right; pointer-events: none;
    }
  </style>
</head>
<body>
  <div id="info">
    ${title} · ${styleName}<br>
    ${controls}<br>
    <b>s</b> save · <b>r</b> reset
  </div>

  <script>
  // Palette from ${styleName} (${styleEra})
  const PALETTE = {
    paper: '${palette.paper}',
    ink: '${palette.ink}',
    accent: '${palette.accent}',
    accentSecondary: '${palette.accentSecondary}',
    accentLight: '${palette.accentLight}',
  };

  ${sketchCode}
  <\/script>
</body>
</html>
`;
}

/** Algorithm-specific control hints for the info overlay */
function getControls(algorithm: Algorithm): string {
  const map: Record<Algorithm, string> = {
    'flow-field': '<b>click</b> scatter particles',
    'particle-system': '<b>click</b> burst · <b>mouse</b> attracts',
    'voronoi': '<b>click</b> add seed · <b>e</b> toggle edges',
    'cellular-automata': '<b>click/drag</b> draw cells · <b>space</b> pause · <b>c</b> clear',
    'fractal': '<b>click</b> zoom in · <b>+/-</b> zoom · <b>arrows</b> pan',
    'wave': '<b>click</b> add source · <b>u</b> undo · <b>mouse</b> dynamic source',
  };
  return map[algorithm];
}

/**
 * Scaffold a p5.js generative art project.
 *
 * Creates:
 *   <dir>/index.html  — self-contained HTML with p5.js CDN + sketch
 *   <dir>/sketch.js   — standalone copy of the algorithm scaffold
 *
 * Options:
 *   --algorithm <type>  Algorithm: flow-field|particle-system|voronoi|cellular-automata|fractal|wave
 *   --style <slug>      Art style for color palette (default: impressionism)
 *   --title <string>    Sketch title
 */
async function newGenerative(): Promise<void> {
  const { values, positionals } = parseHandbookArgs({
    algorithm: { type: 'string', short: 'a' },
    style:     { type: 'string', short: 's' },
    title:     { type: 'string' },
  });

  const positionalPath = positionals.find(
    p => p !== 'generative' && p !== 'new'
  );
  if (!positionalPath) fatal('Usage: creative generative new <dir> [--algorithm <type>] [--style <slug>]');

  const projectDir = path.resolve(positionalPath);
  const algorithm = (values.algorithm as Algorithm) || 'flow-field';
  const styleName = (values.style as string) || 'impressionism';
  const title = (values.title as string) || `Generative ${algorithm}`;

  if (!ALGORITHMS.includes(algorithm)) {
    fatal(`Invalid algorithm: "${algorithm}". Valid: ${ALGORITHMS.join(', ')}`);
  }

  // Load art style for colors
  const { loadStyle, getStyleCSS, getStyleFonts } = require('../../core/style-loader');
  let style: { name: string; era: string }, cssVars: string, fontsQuery: string | null;
  try {
    style = loadStyle(styleName);
    cssVars = getStyleCSS(styleName);
    fontsQuery = getStyleFonts(styleName);
  } catch (err) {
    fatal((err as Error).message);
    return; // unreachable but satisfies TS
  }

  info(`Scaffolding generative "${title}" (${algorithm} / ${style.name}) → ${projectDir}`);

  fs.mkdirSync(projectDir, { recursive: true });

  const palette = extractColors(cssVars);
  const sketchCode = loadScaffold(algorithm);

  // Write index.html (self-contained, opens in any browser)
  const html = buildHTML({
    title,
    styleName: style.name,
    styleEra: style.era,
    algorithm,
    palette,
    sketchCode,
    fontsQuery,
  });
  fs.writeFileSync(path.join(projectDir, 'index.html'), html);

  // Also copy the standalone sketch.js for editing
  fs.writeFileSync(
    path.join(projectDir, 'sketch.js'),
    `// Algorithm: ${algorithm}\n// Style: ${style.name} (${style.era})\n// Edit this file, then refresh index.html\n\n${sketchCode}`
  );

  success(`Created generative sketch → ${projectDir}/`);
  console.log('');
  info('Files:');
  console.log(`  ${projectDir}/index.html  — self-contained (open in browser)`);
  console.log(`  ${projectDir}/sketch.js   — editable algorithm source`);
  console.log('');
  info('Open:');
  console.log(`  open ${projectDir}/index.html`);
  info('Or serve:');
  console.log(`  npx serve ${projectDir}`);
}

export { newGenerative };
