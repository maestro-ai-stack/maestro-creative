#!/usr/bin/env node
/**
 * Smoke tests for maestro-creative
 * Run: node tests/smoke.test.js
 */
const assert = require('node:assert/strict');
const path = require('node:path');
const { execSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');

const ROOT = path.resolve(__dirname, '..');
const CLI = path.join(ROOT, 'cli/creative.js');

let passed = 0;
let failed = 0;

function group(name, fn) {
  try {
    fn();
    passed++;
    console.log(`\u2713 ${name}`);
  } catch (err) {
    failed++;
    console.error(`\u2717 ${name}`);
    console.error(`  ${err.message}`);
  }
}

// --- 1. Style loader ---
group('Style loader: listStyles returns 54+ styles', () => {
  const { listStyles, clearCache } = require(path.join(ROOT, 'core/style-loader'));
  clearCache();
  const styles = listStyles();
  assert.ok(Array.isArray(styles), 'listStyles must return an array');
  assert.ok(styles.length >= 54, `Expected 54+ styles, got ${styles.length}`);
});

group('Style loader: loadStyle("art-deco") works', () => {
  const { loadStyle, clearCache } = require(path.join(ROOT, 'core/style-loader'));
  clearCache();
  const style = loadStyle('art-deco');
  assert.ok(style, 'loadStyle must return an object');
  assert.equal(style.slug, 'art-deco');
  assert.ok(style.name, 'style must have a name');
  assert.ok(style.era, 'style must have an era');
  assert.ok(Array.isArray(style.tags), 'tags must be an array');
});

group('Style loader: getStyleCSS returns CSS with --paper', () => {
  const { getStyleCSS, clearCache } = require(path.join(ROOT, 'core/style-loader'));
  clearCache();
  const css = getStyleCSS('art-deco');
  assert.ok(typeof css === 'string', 'getStyleCSS must return a string');
  assert.ok(css.includes('--paper'), 'CSS must contain --paper variable');
});

group('Style loader: getStyleFonts returns non-empty string', () => {
  const { getStyleFonts, clearCache } = require(path.join(ROOT, 'core/style-loader'));
  clearCache();
  const fonts = getStyleFonts('art-deco');
  assert.ok(typeof fonts === 'string', 'getStyleFonts must return a string');
  assert.ok(fonts.length > 0, 'fonts string must be non-empty');
});

// --- 2. Brand tokens ---
group('Brand tokens: generate CSS from art-deco, contains CSS variables', () => {
  const { generateBrandTokens } = require(path.join(ROOT, 'core/brand-tokens'));
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'creative-smoke-'));
  try {
    const cssPath = generateBrandTokens('art-deco', tmpDir, {
      brandName: 'TestBrand',
      brandNameEn: 'TESTBRAND',
    });
    assert.ok(fs.existsSync(cssPath), 'CSS file must be created');
    const css = fs.readFileSync(cssPath, 'utf-8');
    assert.ok(css.includes(':root'), 'CSS must contain :root');
    assert.ok(css.includes('--paper'), 'CSS must contain --paper');
    assert.ok(css.includes('--accent'), 'CSS must contain --accent');
    assert.ok(css.includes('--fs-hero'), 'CSS must contain --fs-hero');
    assert.ok(css.includes('TestBrand'), 'CSS must contain brand name');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

// --- 3. CLI help ---
group('CLI help: output contains "video" and "logo"', () => {
  const output = execSync(`node "${CLI}" --help`, { encoding: 'utf-8' });
  assert.ok(output.includes('video'), 'Help must mention video');
  assert.ok(output.includes('logo'), 'Help must mention logo');
});

// --- 4. Format modules ---
group('Format modules: all 11 formats have name + commands', () => {
  const formats = [
    'brand', 'document', 'generative', 'handbook', 'infographic',
    'logo', 'motion', 'poster', 'slides', 'video', 'web',
  ];
  for (const fmt of formats) {
    const mod = require(path.join(ROOT, 'formats', fmt));
    assert.ok(mod.name, `${fmt} must export name (got: ${mod.name})`);
    assert.ok(mod.commands && typeof mod.commands === 'object',
      `${fmt} must export commands object`);
    assert.ok(Object.keys(mod.commands).length > 0,
      `${fmt} commands must not be empty`);
  }
});

// --- 5. GPU detect ---
group('GPU detect: detectGPU() returns null or valid object, never throws', () => {
  const { detectGPU } = require(path.join(ROOT, 'core/gpu-detect'));
  const result = detectGPU();
  if (result !== null) {
    assert.ok(typeof result === 'object', 'detectGPU must return object or null');
    assert.ok('available' in result, 'result must have available field');
    assert.ok('vramMB' in result, 'result must have vramMB field');
    assert.ok('gpuName' in result, 'result must have gpuName field');
  }
  // If null, that's valid (no NVIDIA GPU on macOS)
});

// --- 6. Style search ---
group('Style search: "minimal" returns results', () => {
  const output = execSync(`node "${CLI}" style search "minimal"`, { encoding: 'utf-8' });
  assert.ok(output.includes('result'), `Search output should mention results, got: ${output.slice(0, 100)}`);
});

// --- Summary ---
console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
