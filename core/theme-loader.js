#!/usr/bin/env node
/**
 * theme-loader.js — Extract CSS variable block from theme .md files.
 *
 * Each theme markdown has a "## CSS Variable Override Block" section
 * containing a ```css fence with :root { ... } variables.
 */

const fs = require('node:fs');
const path = require('node:path');

const THEMES_DIR = path.resolve(__dirname, '../themes');

/**
 * List available theme names.
 * @returns {string[]}
 */
function listThemes() {
  return fs.readdirSync(THEMES_DIR)
    .filter(f => f.endsWith('.md'))
    .map(f => f.replace('.md', ''));
}

/**
 * Load a theme's CSS variable block.
 *
 * @param {string} themeName - e.g. "science-clean"
 * @returns {string} CSS content (the :root block)
 */
function loadThemeCSS(themeName) {
  const mdPath = path.join(THEMES_DIR, `${themeName}.md`);
  if (!fs.existsSync(mdPath)) {
    throw new Error(`Theme not found: ${themeName} (looked at ${mdPath})`);
  }

  const content = fs.readFileSync(mdPath, 'utf-8');

  // Find the CSS Variable Override Block section
  const sectionRe = /## CSS Variable Override Block[\s\S]*?```css\n([\s\S]*?)```/;
  const match = content.match(sectionRe);

  if (!match) {
    throw new Error(`No CSS variable block found in theme: ${themeName}`);
  }

  return match[1].trim();
}

/**
 * Load theme's Google Fonts import URL.
 *
 * @param {string} themeName
 * @returns {string|null} Google Fonts families string, or null
 */
function loadThemeFonts(themeName) {
  const mdPath = path.join(THEMES_DIR, `${themeName}.md`);
  const content = fs.readFileSync(mdPath, 'utf-8');

  // Look for "Google Fonts import:" line
  const match = content.match(/Google Fonts import:\s*`([^`]+)`/);
  return match ? match[1] : null;
}

/**
 * Get theme metadata (name, description, font stack).
 *
 * @param {string} themeName
 * @returns {{ name: string, fonts: string|null, css: string }}
 */
function getThemeMeta(themeName) {
  return {
    name: themeName,
    fonts: loadThemeFonts(themeName),
    css: loadThemeCSS(themeName),
  };
}

module.exports = {
  listThemes,
  loadThemeCSS,
  loadThemeFonts,
  getThemeMeta,
  THEMES_DIR,
};
