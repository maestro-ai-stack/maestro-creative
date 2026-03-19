#!/usr/bin/env node
/**
 * run-eval.js — A/B evaluation runner for maestro-creative skills
 *
 * Usage:
 *   node tests/eval/run-eval.js --scenario web-landing --mode with_skill
 *   node tests/eval/run-eval.js --scenario web-landing --mode without_skill --output /tmp/eval-baseline
 *   node tests/eval/run-eval.js --scenario web-landing --check /path/to/output
 *   node tests/eval/run-eval.js --list
 *
 * Modes:
 *   with_skill     Generate output using the creative CLI, then score it.
 *   without_skill  Print the prompt for manual generation, then score output at --output.
 *   --check        Score an existing output directory (skip generation).
 */

const path = require('node:path');
const fs = require('node:fs');
const { execSync } = require('node:child_process');
const { SCENARIOS } = require('./eval-config');
const { checkAll } = require('./check-criteria');

// ---------------------------------------------------------------------------
// Argument parsing
// ---------------------------------------------------------------------------

const args = process.argv.slice(2);

function getArg(flag) {
  const idx = args.indexOf(flag);
  return idx !== -1 && idx + 1 < args.length ? args[idx + 1] : null;
}

const hasFlag = (flag) => args.includes(flag);

if (hasFlag('--list')) {
  console.log('\nAvailable scenarios:\n');
  for (const s of SCENARIOS) {
    console.log(
      `  ${s.id.padEnd(20)} format=${s.format}  style=${s.style}  max=${s.maxScore}pts`
    );
  }
  console.log('');
  process.exit(0);
}

const scenarioId = getArg('--scenario');
const mode = getArg('--mode');
const checkDir = getArg('--check');
const outputOverride = getArg('--output');

if (!scenarioId) {
  console.error('Error: --scenario <id> is required. Use --list to see available scenarios.');
  process.exit(1);
}

const scenario = SCENARIOS.find((s) => s.id === scenarioId);
if (!scenario) {
  console.error(`Error: unknown scenario "${scenarioId}". Use --list.`);
  process.exit(1);
}

if (!mode && !checkDir) {
  console.error('Error: --mode <with_skill|without_skill> or --check <dir> is required.');
  process.exit(1);
}

// ---------------------------------------------------------------------------
// CLI command mapping
// ---------------------------------------------------------------------------

const FORMAT_COMMANDS = {
  web: (outputDir, style) => `creative web new "${outputDir}" --style ${style}`,
  doc: (outputDir, style) => `creative doc new "${outputDir}" --style ${style}`,
  video: (outputDir, style) => `creative video new "${outputDir}" --style ${style}`,
  handbook: (outputDir, style) => `creative handbook init "${outputDir}" --style ${style}`,
  poster: (outputDir, style) => `creative poster new "${outputDir}" --style ${style}`,
  slides: (outputDir, style) => `creative slides new "${outputDir}" --style ${style}`,
};

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------

const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const defaultOutput = `/tmp/eval-${scenario.id}-${mode || 'check'}-${timestamp}`;
const outputDir = checkDir || outputOverride || defaultOutput;

console.log(`\n${'='.repeat(60)}`);
console.log(`  EVAL: ${scenario.id}`);
console.log(`  Mode: ${mode || 'check-only'}`);
console.log(`  Output: ${outputDir}`);
console.log(`${'='.repeat(60)}\n`);

if (mode === 'with_skill') {
  // Generate using creative CLI
  const cmdFn = FORMAT_COMMANDS[scenario.format];
  if (!cmdFn) {
    console.error(`Error: no CLI command mapped for format "${scenario.format}".`);
    process.exit(1);
  }

  const cmd = cmdFn(outputDir, scenario.style);
  console.log(`[GEN] Running: ${cmd}\n`);

  try {
    fs.mkdirSync(outputDir, { recursive: true });
    execSync(cmd, { stdio: 'inherit', cwd: path.resolve(__dirname, '../..') });
  } catch (err) {
    console.error(`\n[GEN] Command failed: ${err.message}`);
    console.error('Attempting to score whatever was generated...\n');
  }
} else if (mode === 'without_skill') {
  // Print prompt for manual/baseline generation
  console.log('[BASELINE MODE]');
  console.log('Generate output manually using this prompt (without loading the skill):\n');
  console.log(`  "${scenario.prompt}"\n`);
  console.log(`Place output files in: ${outputDir}\n`);

  if (!fs.existsSync(outputDir)) {
    console.log(
      'Output directory does not exist yet. Create it, add your files, then re-run with --check.\n'
    );
    console.log(`  node tests/eval/run-eval.js --scenario ${scenario.id} --check "${outputDir}"\n`);
    process.exit(0);
  }
}

// ---------------------------------------------------------------------------
// Score
// ---------------------------------------------------------------------------

if (!fs.existsSync(outputDir)) {
  console.error(`Output directory not found: ${outputDir}`);
  process.exit(1);
}

const report = checkAll(scenario, outputDir);

console.log(`\n${'─'.repeat(60)}`);
console.log(`  SCORECARD: ${scenario.id}`);
console.log(`  Files checked: ${report.filesChecked}`);
console.log(`${'─'.repeat(60)}\n`);

const COL = { name: 24, weight: 6, status: 6 };

console.log(
  '  ' +
    'Criterion'.padEnd(COL.name) +
    'Wt'.padStart(COL.weight) +
    'Result'.padStart(COL.status) +
    '  Detail'
);
console.log(`  ${'─'.repeat(70)}`);

for (const r of report.results) {
  const status = r.pass ? 'PASS' : 'FAIL';
  const icon = r.pass ? '\x1b[32m' : '\x1b[31m';
  const reset = '\x1b[0m';
  console.log(
    `  ${icon}${r.name.padEnd(COL.name)}${String(r.weight).padStart(COL.weight)}${status.padStart(COL.status)}${reset}  ${r.detail}`
  );
}

const pct = report.maxScore > 0 ? ((report.score / report.maxScore) * 100).toFixed(1) : '0.0';

console.log(`\n  ${'─'.repeat(70)}`);
console.log(`  TOTAL: ${report.score} / ${report.maxScore}  (${pct}%)\n`);

// Exit code: 0 if >= 70%, 1 otherwise (useful for CI)
const passing = report.maxScore > 0 && report.score / report.maxScore >= 0.7;
process.exit(passing ? 0 : 1);
