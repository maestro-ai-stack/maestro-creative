#!/usr/bin/env node
/**
 * template-extractor.js — Parse page-primitives.md → .njk partials + pages.css
 *
 * Algorithm:
 *   1. Read page-primitives.md
 *   2. Split by "## N. primitive-name" headings
 *   3. For each section:
 *      a. Extract HTML from ```html fences → partials/{name}.njk
 *      b. Extract CSS from ```css fences → append to pages.css
 *   4. Handle multi-variant primitives (card-grid has 3 HTML blocks)
 */

const fs = require('node:fs');
const path = require('node:path');

/**
 * Parse page-primitives.md and return structured data.
 *
 * @param {string} mdPath - Path to page-primitives.md
 * @returns {{ primitives: Array<{ name: string, htmlBlocks: Array<{label: string, html: string}>, css: string }> }}
 */
function parsePrimitives(mdPath) {
  const content = fs.readFileSync(mdPath, 'utf-8');

  // Split into sections by ## N. name headings
  const sectionRe = /^## (\d+)\. (.+)$/gm;
  const sections = [];
  let match;
  const indices = [];

  while ((match = sectionRe.exec(content)) !== null) {
    indices.push({
      index: match.index,
      num: parseInt(match[1], 10),
      name: match[2].trim(),
    });
  }

  for (let i = 0; i < indices.length; i++) {
    const start = indices[i].index;
    const end = i + 1 < indices.length ? indices[i + 1].index : content.length;
    const sectionText = content.slice(start, end);

    const primitive = {
      name: indices[i].name,
      htmlBlocks: [],
      css: '',
    };

    // Extract all HTML code fences with their ### headings
    // Matches both "### HTML (card grid)" and "### Cover HTML" patterns
    const htmlFenceRe = /### ([^\n]*HTML[^\n]*)\n\n```html\n([\s\S]*?)```/g;
    let htmlMatch;
    while ((htmlMatch = htmlFenceRe.exec(sectionText)) !== null) {
      const label = htmlMatch[1].trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      primitive.htmlBlocks.push({
        label,
        html: htmlMatch[2].trim(),
      });
    }

    // Fallback: match bare ```html fences without ### headings
    if (primitive.htmlBlocks.length === 0) {
      const simpleFenceRe = /```html\n([\s\S]*?)```/g;
      let simpleMatch;
      let idx = 0;
      while ((simpleMatch = simpleFenceRe.exec(sectionText)) !== null) {
        primitive.htmlBlocks.push({
          label: idx === 0 ? 'html' : `html-${idx}`,
          html: simpleMatch[1].trim(),
        });
        idx++;
      }
    }

    // Extract CSS (single fence per section)
    const cssFenceRe = /```css\n([\s\S]*?)```/g;
    const cssBlocks = [];
    let cssMatch;
    while ((cssMatch = cssFenceRe.exec(sectionText)) !== null) {
      cssBlocks.push(cssMatch[1].trim());
    }
    primitive.css = cssBlocks.join('\n\n');

    sections.push(primitive);
  }

  return { primitives: sections };
}

/**
 * Extract primitives to disk: partials/*.njk + pages.css
 *
 * @param {string} mdPath - Path to page-primitives.md
 * @param {string} partialsDir - Output directory for .njk partials
 * @returns {{ files: string[], cssPath: string }}
 */
function extractPrimitives(mdPath, partialsDir) {
  const { primitives } = parsePrimitives(mdPath);
  const files = [];
  const cssChunks = [];

  fs.mkdirSync(partialsDir, { recursive: true });

  for (const prim of primitives) {
    const baseName = prim.name.replace(/\s*\/\s*/g, '-').replace(/\s+/g, '-').toLowerCase();

    // Write HTML blocks as .njk partials
    if (prim.htmlBlocks.length === 1) {
      const njkPath = path.join(partialsDir, `${baseName}.njk`);
      fs.writeFileSync(njkPath, prim.htmlBlocks[0].html + '\n');
      files.push(njkPath);
    } else {
      for (const block of prim.htmlBlocks) {
        // Derive name: e.g. card-grid + html-spot-bleed → card-grid--spot-bleed
        let suffix = block.label;
        // Clean up: "html-card-grid" → "card-grid", "html-spot-bleed" → "spot-bleed"
        suffix = suffix.replace(/^html-?/, '').replace(/^\(/, '').replace(/\)$/, '');
        const fileName = suffix ? `${baseName}--${suffix}.njk` : `${baseName}.njk`;
        const njkPath = path.join(partialsDir, fileName);
        fs.writeFileSync(njkPath, block.html + '\n');
        files.push(njkPath);
      }
    }

    // Collect CSS
    if (prim.css) {
      cssChunks.push(`/* ═══ ${prim.name} ═══ */\n${prim.css}`);
    }
  }

  // Write combined CSS
  const cssPath = path.join(partialsDir, 'pages.css');
  fs.writeFileSync(cssPath, cssChunks.join('\n\n') + '\n');
  files.push(cssPath);

  return { files, cssPath };
}

/**
 * Extract base design tokens from design-tokens.md → CSS string.
 *
 * @param {string} mdPath - Path to design-tokens.md
 * @returns {string} CSS content
 */
function extractDesignTokens(mdPath) {
  const content = fs.readFileSync(mdPath, 'utf-8');

  // Find the first ```css block (base token set)
  const match = content.match(/```css\n([\s\S]*?)```/);
  if (!match) return '';
  return match[1].trim();
}

module.exports = {
  parsePrimitives,
  extractPrimitives,
  extractDesignTokens,
};
