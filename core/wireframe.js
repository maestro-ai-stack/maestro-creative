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
function placeholderSVG(width, height, label = '') {
  const text = label || `${width} × ${height}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="100%" height="100%" fill="#D1D5DB"/>
  <rect x="2" y="2" width="${width - 4}" height="${height - 4}" fill="none" stroke="#9CA3AF" stroke-width="1" stroke-dasharray="8 4"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#6B7280">${text}</text>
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

  // Hero image (shared)
  const heroSvg = placeholderSVG(dims.hero[0], dims.hero[1], 'HERO IMAGE');
  const heroPath = path.join(wireDir, 'hero.jpg');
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
  for (const name of types) {
    const type = name.replace(/-\d+$/, '');
    const [w, h] = dims[type] || [800, 600];
    const svg = placeholderSVG(w, h, name.toUpperCase());
    const filePath = path.join(wireDir, `${name}.jpg`);
    fs.writeFileSync(filePath, svg);
    files.push(filePath);
  }

  return files;
}

module.exports = {
  placeholderSVG,
  generateWireframePlaceholders,
};
