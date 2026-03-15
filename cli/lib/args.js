#!/usr/bin/env node
/**
 * args.js — Minimal arg parser wrapping Node 18+ util.parseArgs.
 *
 * Usage:
 *   const { parseHandbookArgs } = require('./args');
 *   const opts = parseHandbookArgs({
 *     command: { type: 'string', positional: true },
 *     'use-case': { type: 'string', short: 'u' },
 *     wireframe: { type: 'boolean', short: 'w' },
 *   });
 */

const { parseArgs } = require('node:util');

const USE_CASES = ['travel', 'science', 'food', 'product', 'outdoor'];
const THEMES = [
  'editorial-classic', 'science-clean', 'natural-luxe',
  'vivid-pop', 'avant-garde', 'monochrome-minimal',
];

const USE_CASE_DEFAULT_THEME = {
  travel: 'editorial-classic',
  science: 'science-clean',
  food: 'natural-luxe',
  product: 'avant-garde',
  outdoor: 'vivid-pop',
};

/**
 * Parse CLI arguments using Node's built-in parseArgs.
 *
 * @param {Object} spec - Option definitions: { name: { type, short, default } }
 * @returns {{ values: Object, positionals: string[] }}
 */
function parseHandbookArgs(spec) {
  const options = {};
  for (const [name, def] of Object.entries(spec)) {
    if (def.positional) continue;
    options[name] = { type: def.type || 'string' };
    if (def.short) options[name].short = def.short;
    if (def.default !== undefined) options[name].default = def.default;
  }

  const { values, positionals } = parseArgs({
    args: process.argv.slice(2),
    options,
    allowPositionals: true,
    strict: false,
  });

  return { values, positionals };
}

/**
 * Validate use-case name.
 * @param {string} name
 * @returns {boolean}
 */
function isValidUseCase(name) {
  return USE_CASES.includes(name);
}

/**
 * Validate theme name.
 * @param {string} name
 * @returns {boolean}
 */
function isValidTheme(name) {
  return THEMES.includes(name);
}

/**
 * Get default theme for a use-case.
 * @param {string} useCase
 * @returns {string}
 */
function defaultThemeFor(useCase) {
  return USE_CASE_DEFAULT_THEME[useCase] || 'editorial-classic';
}

/**
 * Print formatted error and exit.
 * @param {string} msg
 */
function fatal(msg) {
  console.error(`\x1b[31mError:\x1b[0m ${msg}`);
  process.exit(1);
}

/**
 * Print info line.
 * @param {string} msg
 */
function info(msg) {
  console.log(`\x1b[36m>\x1b[0m ${msg}`);
}

/**
 * Print success line.
 * @param {string} msg
 */
function success(msg) {
  console.log(`\x1b[32m✓\x1b[0m ${msg}`);
}

module.exports = {
  parseHandbookArgs,
  isValidUseCase,
  isValidTheme,
  defaultThemeFor,
  fatal,
  info,
  success,
  USE_CASES,
  THEMES,
  USE_CASE_DEFAULT_THEME,
};
