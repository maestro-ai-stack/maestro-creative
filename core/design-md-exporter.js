/**
 * DESIGN.md Exporter — converts art styles into Stitch-compatible DESIGN.md
 *
 * Usage:
 *   const { exportDesignMd } = require('./design-md-exporter');
 *   const md = exportDesignMd('art-deco');
 */
const { loadStyle, getStyleCSS, getStyleFonts } = require('./style-loader');

/**
 * Parse CSS variables block into a Map of { name → value }.
 *
 * @param {string} cssBlock - Raw CSS from getStyleCSS()
 * @returns {Map<string, string>}
 */
function parseCSSVariables(cssBlock) {
  const vars = new Map();
  const re = /--([a-z][\w-]*)\s*:\s*([^;]+);/g;
  let m;
  while ((m = re.exec(cssBlock)) !== null) {
    vars.set(m[1], m[2].trim());
  }
  return vars;
}

/**
 * Classify a CSS variable name into a semantic category.
 *
 * @param {string} name - Variable name without --
 * @returns {'color'|'typography'|'scale'|'line-height'|'spacing'|'rule'|null}
 */
function classify(name) {
  if (/^(paper|ink|accent|rule)/.test(name) && !name.endsWith('-weight')) return 'color';
  if (/^font-/.test(name)) return 'typography';
  if (/^fs-/.test(name)) return 'scale';
  if (/^lh-/.test(name)) return 'line-height';
  if (/^gap-/.test(name) || /^(space|padding|margin)/.test(name)) return 'spacing';
  if (/rule-.*weight/.test(name)) return 'rule';
  return null;
}

/**
 * Extract Design DNA principles from the style body markdown.
 *
 * @param {string} body - Raw markdown body
 * @returns {string[]} Array of principle lines
 */
function extractPrinciples(body) {
  const section = body.match(/## Design DNA\n([\s\S]*?)(?=\n## |\n$)/);
  if (!section) return [];
  return section[1]
    .split('\n')
    .filter(l => /^\d+\.\s/.test(l))
    .map(l => l.replace(/^\d+\.\s+/, '').replace(/\*\*/g, ''));
}

/**
 * Extract Anti-Slop rules from the style body markdown.
 *
 * @param {string} body - Raw markdown body
 * @returns {string[]}
 */
function extractAntiPatterns(body) {
  const section = body.match(/## Anti-Slop\n([\s\S]*?)(?=\n## |\n$)/);
  if (!section) return [];
  return section[1]
    .split('\n')
    .filter(l => /^-\s/.test(l))
    .map(l => l.replace(/^-\s+/, ''));
}

/**
 * Build a DESIGN.md string for the given style slug.
 *
 * @param {string} slug - Style identifier (e.g. 'art-deco')
 * @param {{ projectName?: string }} [opts]
 * @returns {string} Complete DESIGN.md content
 */
function exportDesignMd(slug, opts = {}) {
  const style = loadStyle(slug);
  const cssBlock = getStyleCSS(slug);
  const fonts = getStyleFonts(slug);
  const vars = parseCSSVariables(cssBlock);

  const projectName = opts.projectName || style.name;

  const lines = [];

  lines.push(`# DESIGN.md — ${projectName}`);
  lines.push('');
  lines.push(`> Style: **${style.name}** (${style.era}, ${style.period})`);
  lines.push(`> Tags: ${style.tags.join(', ')}`);
  if (fonts) {
    lines.push(`> Fonts: \`https://fonts.googleapis.com/css2?family=${fonts}&display=swap\``);
  }
  lines.push('');

  // --- Color Tokens ---
  lines.push('## Color Tokens');
  lines.push('');
  lines.push('| Token | Value | CSS Variable |');
  lines.push('|-------|-------|--------------|');
  for (const [name, value] of vars) {
    if (classify(name) === 'color') {
      lines.push(`| ${name} | \`${value}\` | \`--${name}\` |`);
    }
  }
  lines.push('');

  // --- Typography ---
  lines.push('## Typography');
  lines.push('');
  lines.push('| Role | Font Stack | CSS Variable |');
  lines.push('|------|------------|--------------|');
  for (const [name, value] of vars) {
    if (classify(name) === 'typography') {
      const role = name.replace('font-', '');
      lines.push(`| ${role} | \`${value}\` | \`--${name}\` |`);
    }
  }
  lines.push('');

  // --- Type Scale ---
  lines.push('## Type Scale');
  lines.push('');
  lines.push('| Level | Size | CSS Variable |');
  lines.push('|-------|------|--------------|');
  for (const [name, value] of vars) {
    if (classify(name) === 'scale') {
      const level = name.replace('fs-', '').toUpperCase();
      lines.push(`| ${level} | \`${value}\` | \`--${name}\` |`);
    }
  }
  lines.push('');

  // --- Line Height ---
  const lhEntries = [...vars].filter(([n]) => classify(n) === 'line-height');
  if (lhEntries.length > 0) {
    lines.push('## Line Height');
    lines.push('');
    lines.push('| Context | Value | CSS Variable |');
    lines.push('|---------|-------|--------------|');
    for (const [name, value] of lhEntries) {
      const ctx = name.replace('lh-', '');
      lines.push(`| ${ctx} | \`${value}\` | \`--${name}\` |`);
    }
    lines.push('');
  }

  // --- Spacing ---
  lines.push('## Spacing');
  lines.push('');
  lines.push('| Token | Value | CSS Variable |');
  lines.push('|-------|-------|--------------|');
  for (const [name, value] of vars) {
    if (classify(name) === 'spacing') {
      lines.push(`| ${name} | \`${value}\` | \`--${name}\` |`);
    }
  }
  // Include rule weights in spacing
  for (const [name, value] of vars) {
    if (classify(name) === 'rule') {
      lines.push(`| ${name} | \`${value}\` | \`--${name}\` |`);
    }
  }
  lines.push('');

  // --- Design Principles ---
  const principles = extractPrinciples(style.body);
  if (principles.length > 0) {
    lines.push('## Design Principles');
    lines.push('');
    for (let i = 0; i < principles.length; i++) {
      lines.push(`${i + 1}. ${principles[i]}`);
    }
    lines.push('');
  }

  // --- Anti-Patterns ---
  const antiPatterns = extractAntiPatterns(style.body);
  if (antiPatterns.length > 0) {
    lines.push('## Anti-Patterns');
    lines.push('');
    for (const ap of antiPatterns) {
      lines.push(`- ${ap}`);
    }
    lines.push('');
  }

  // --- Footer ---
  lines.push('---');
  lines.push(`*Generated by maestro-creative from style \`${slug}\`*`);
  lines.push('');

  return lines.join('\n');
}

module.exports = { exportDesignMd, parseCSSVariables, classify };
