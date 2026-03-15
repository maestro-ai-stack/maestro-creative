#!/usr/bin/env node
/**
 * wireframe.js — Generate SVG placeholder images + Chinese lorem filler.
 *
 * Creates inline SVG gray boxes with dimension labels and optional
 * descriptive text. For use with --wireframe flag in handbook init.
 */

const fs = require('node:fs');
const path = require('node:path');

/**
 * Generate a gray SVG placeholder image.
 *
 * @param {number} width - Width in px
 * @param {number} height - Height in px
 * @param {string} label - Optional label text
 * @returns {string} SVG markup
 */
function placeholderSVG(width, height, label = '', variant = 'gray') {
  const text = label || `${width} × ${height}`;
  const palettes = {
    gray:  { bg: '#D1D5DB', stroke: '#9CA3AF', txt: '#6B7280' },
    blue:  { bg: '#1E3A5F', stroke: '#2563EB', txt: '#60A5FA' },
    green: { bg: '#064E3B', stroke: '#059669', txt: '#34D399' },
    amber: { bg: '#78350F', stroke: '#D97706', txt: '#FBBF24' },
  };
  const p = palettes[variant] || palettes.gray;

  // Blue/green/amber get a gradient; gray stays flat
  const fill = variant === 'gray'
    ? `<rect width="100%" height="100%" fill="${p.bg}"/>`
    : `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${p.bg}"/>
        <stop offset="100%" stop-color="${p.stroke}"/>
      </linearGradient></defs>
      <rect width="100%" height="100%" fill="url(#g)"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  ${fill}
  <rect x="2" y="2" width="${width - 4}" height="${height - 4}" fill="none" stroke="${p.stroke}" stroke-width="1" stroke-dasharray="8 4" opacity="0.4"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="14" fill="${p.txt}" opacity="0.6">${text}</text>
</svg>`;
}

/**
 * Write wireframe placeholder images to the assets directory.
 *
 * @param {string} assetsDir - Path to src/assets/images/wireframe/
 * @param {string[]} chapters - Chapter slugs
 * @param {string} useCase - Use-case name
 * @returns {string[]} List of created file paths
 */
function generateWireframePlaceholders(assetsDir, chapters, useCase) {
  const wireDir = path.join(assetsDir, 'wireframe');
  fs.mkdirSync(wireDir, { recursive: true });
  const files = [];

  // Common placeholder dimensions per image type
  const dims = {
    hero: [2480, 3508],      // A4 300dpi
    spot: [800, 600],        // 4:3 landscape
    food: [600, 600],        // 1:1 square
    feature: [600, 800],     // 3:4 portrait
    specimen: [600, 600],
    dish: [600, 600],
    stop: [800, 600],
  };

  // Hero image — use-case colored variant
  const heroVariant = { science: 'blue', outdoor: 'green', food: 'amber' }[useCase] || 'gray';
  const heroSvg = placeholderSVG(dims.hero[0], dims.hero[1], 'HERO IMAGE', heroVariant);
  const heroPath = path.join(wireDir, 'hero.svg');
  fs.writeFileSync(heroPath, heroSvg);
  files.push(heroPath);

  // Use-case-specific placeholders
  const imageTypes = {
    travel: ['spot-1', 'spot-2', 'spot-3', 'food-1', 'food-2', 'food-3', 'food-4'],
    science: ['specimen-1', 'specimen-2'],
    food: ['dish-1', 'dish-2', 'dish-3'],
    product: ['feature-1', 'feature-2'],
    outdoor: ['stop-1', 'stop-2', 'stop-3'],
  };

  const types = imageTypes[useCase] || imageTypes.travel;
  const variantCycle = ['blue', 'green', 'amber'];
  for (let i = 0; i < types.length; i++) {
    const name = types[i];
    const type = name.replace(/-\d+$/, '');
    const [w, h] = dims[type] || [800, 600];
    const variant = useCase === 'science' ? variantCycle[i % variantCycle.length] : 'gray';
    const svg = placeholderSVG(w, h, name.toUpperCase(), variant);
    const filePath = path.join(wireDir, `${name}.svg`);
    fs.writeFileSync(filePath, svg);
    files.push(filePath);
  }

  return files;
}

module.exports = {
  placeholderSVG,
  generateWireframePlaceholders,
};
