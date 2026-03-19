/**
 * check-criteria.js — Deterministic string/regex checks on generated output files
 *
 * All checks are grep-level: read file content, test regex, return pass/fail.
 * No DOM parsing, no visual inspection, no LLM judgment.
 */

const fs = require('node:fs');
const path = require('node:path');
const { glob } = require('node:fs');

/**
 * Collect all file contents matching a glob pattern under outputDir.
 * Returns concatenated text for regex matching.
 */
function collectFiles(outputDir, globPattern) {
  const results = [];
  const extensions = globPattern
    .replace('**/*.', '')
    .replace('{', '')
    .replace('}', '')
    .split(',');

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory() && entry.name !== 'node_modules') {
        walk(full);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).slice(1);
        if (extensions.includes(ext)) {
          results.push({ path: full, content: fs.readFileSync(full, 'utf8') });
        }
      }
    }
  }

  if (fs.existsSync(outputDir)) {
    walk(outputDir);
  }
  return results;
}

/**
 * Extract all CSS from HTML files (inline <style> blocks + linked .css files).
 */
function extractCSS(files, outputDir) {
  let css = '';
  for (const f of files) {
    if (f.path.endsWith('.css')) {
      css += f.content + '\n';
    }
    if (f.path.endsWith('.html')) {
      // Inline <style> blocks
      const styleMatches = f.content.match(/<style[^>]*>([\s\S]*?)<\/style>/gi);
      if (styleMatches) {
        for (const block of styleMatches) {
          css += block + '\n';
        }
      }
    }
  }
  return css;
}

/**
 * Extract all HTML content (for structural checks).
 */
function extractHTML(files) {
  return files
    .filter((f) => f.path.endsWith('.html'))
    .map((f) => f.content)
    .join('\n');
}

/**
 * Extract all TSX/JSX content (for Remotion checks).
 */
function extractTSX(files) {
  return files
    .filter((f) => f.path.endsWith('.tsx') || f.path.endsWith('.jsx'))
    .map((f) => f.content)
    .join('\n');
}

/**
 * Run a single criterion check.
 * @param {Object} criterion — from eval-config.js
 * @param {string} html — concatenated HTML
 * @param {string} css — concatenated CSS (inline + external)
 * @param {string} tsx — concatenated TSX/JSX
 * @returns {{ pass: boolean, detail: string }}
 */
function checkOne(criterion, html, css, tsx) {
  const { type, pattern, detail } = criterion;
  const regex = pattern instanceof RegExp ? pattern : new RegExp(pattern, 'i');

  let corpus;
  let expectPresent;

  switch (type) {
    case 'html-present':
      corpus = html;
      expectPresent = true;
      break;
    case 'html-absent':
      corpus = html;
      expectPresent = false;
      break;
    case 'css-present':
      corpus = css;
      expectPresent = true;
      break;
    case 'css-absent':
      corpus = css;
      expectPresent = false;
      break;
    case 'tsx-present':
      corpus = tsx;
      expectPresent = true;
      break;
    case 'tsx-absent':
      corpus = tsx;
      expectPresent = false;
      break;
    default:
      return { pass: false, detail: `Unknown criterion type: ${type}` };
  }

  if (!corpus || corpus.trim().length === 0) {
    return {
      pass: false,
      detail: `No ${type.split('-')[0].toUpperCase()} content found to check`,
    };
  }

  const found = regex.test(corpus);
  const pass = expectPresent ? found : !found;

  if (pass) {
    return { pass: true, detail };
  }

  const verb = expectPresent ? 'expected but NOT found' : 'found but should be ABSENT';
  return { pass: false, detail: `${detail} — ${verb}` };
}

/**
 * Run all criteria for a scenario against an output directory.
 * @param {Object} scenario — from eval-config.js
 * @param {string} outputDir — path to generated output
 * @returns {{ results: Array<{name, weight, pass, detail}>, score: number, maxScore: number }}
 */
function checkAll(scenario, outputDir) {
  const files = collectFiles(outputDir, scenario.outputGlob);

  if (files.length === 0) {
    return {
      results: scenario.criteria.map((c) => ({
        name: c.name,
        weight: c.weight,
        pass: false,
        detail: `No output files found in ${outputDir}`,
      })),
      score: 0,
      maxScore: scenario.maxScore,
      filesChecked: 0,
    };
  }

  const html = extractHTML(files);
  const css = extractCSS(files, outputDir);
  const tsx = extractTSX(files);

  const results = [];
  let score = 0;

  for (const criterion of scenario.criteria) {
    const result = checkOne(criterion, html, css, tsx);
    const earned = result.pass ? criterion.weight : 0;
    score += earned;
    results.push({
      name: criterion.name,
      weight: criterion.weight,
      pass: result.pass,
      detail: result.detail,
    });
  }

  return {
    results,
    score,
    maxScore: scenario.maxScore,
    filesChecked: files.length,
    fileList: files.map((f) => f.path),
  };
}

module.exports = { checkAll, checkOne, collectFiles, extractCSS, extractHTML, extractTSX };
