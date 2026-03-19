#!/usr/bin/env node
/**
 * detect-format.js — Detect creative document format from project files.
 *
 * Checks for format-specific config files in the working directory:
 *   meta.yaml   → 'handbook'
 *   slides.json → 'slides'
 *   document.yaml → 'document'
 *   poster.yaml → 'poster'
 *
 * Returns the format string or null if unrecognised.
 */

const fs = require('node:fs');
const path = require('node:path');

/**
 * Detect creative format from files in the given directory.
 *
 * @param {string} [dir=process.cwd()] - Directory to inspect
 * @returns {'handbook'|'poster'|'slides'|'document'|null}
 */
function detectFormat(dir) {
  const cwd = dir || process.cwd();

  // Check slides.json first (JSON is unambiguous)
  if (fs.existsSync(path.join(cwd, 'slides.json'))) {
    return 'slides';
  }

  // Check meta.yaml — handbook format
  const metaPath = path.join(cwd, 'meta.yaml');
  if (fs.existsSync(metaPath)) {
    const content = readYamlField(metaPath, 'use_case');
    // meta.yaml with use_case field is definitely a handbook
    if (content !== null) return 'handbook';
    // meta.yaml without use_case: still likely a handbook
    return 'handbook';
  }

  // Check poster.yaml
  if (fs.existsSync(path.join(cwd, 'poster.yaml'))) {
    return 'poster';
  }

  // Check document.yaml
  if (fs.existsSync(path.join(cwd, 'document.yaml'))) {
    return 'document';
  }

  // Check Remotion video project
  if (fs.existsSync(path.join(cwd, 'remotion.config.ts')) ||
      fs.existsSync(path.join(cwd, 'remotion.config.mjs'))) {
    return 'video';
  }
  // Also check package.json for remotion dep
  const pkgPath = path.join(cwd, 'package.json');
  if (fs.existsSync(pkgPath)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
      const deps = { ...pkg.dependencies, ...pkg.devDependencies };
      if (deps && deps['remotion']) return 'video';
    } catch { /* ignore parse errors */ }
  }

  // Check logo project
  if (fs.existsSync(path.join(cwd, 'logo-project.yaml'))) {
    return 'logo';
  }

  return null;
}

/**
 * Read a specific field value from a YAML file.
 * Uses js-yaml if available, falls back to regex.
 *
 * @param {string} filePath
 * @param {string} field
 * @returns {string|null}
 */
function readYamlField(filePath, field) {
  const content = fs.readFileSync(filePath, 'utf-8');

  // Try js-yaml first
  try {
    const yaml = require('js-yaml');
    const doc = yaml.load(content);
    if (doc && doc[field] !== undefined) {
      return String(doc[field]);
    }
    return null;
  } catch {
    // js-yaml not available — fall back to regex
  }

  // Regex fallback: match "field: value" at start of line
  const re = new RegExp(`^${field}:\\s*["']?([^"'\\n]+)["']?`, 'm');
  const match = content.match(re);
  return match ? match[1].trim() : null;
}

module.exports = { detectFormat, readYamlField };
