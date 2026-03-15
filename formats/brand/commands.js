/**
 * brand/commands.js -- Generate brand assets from a source logo.
 *
 * Usage (via maestro-creative CLI):
 *   maestro-creative generate brand --source logo.png --output ./brand-assets
 *   maestro-creative generate brand --source logo.png --variants web,social
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const GENERATOR_SCRIPT = path.resolve(
  __dirname,
  '../../generators/brand-assets.py',
);

const VALID_VARIANTS = ['all', 'web', 'social', 'print', 'ios', 'android', 'marketing'];

/**
 * Generate brand assets from a source logo PNG.
 *
 * @param {object} opts
 * @param {string} opts.source - path to source logo PNG
 * @param {string} [opts.output=./assets] - output directory
 * @param {string} [opts.variants=all] - comma-separated: all|web|social|print|ios|android|marketing
 */
function generate(opts = {}) {
  const source = opts.source;
  if (!source) {
    console.error('Error: --source <logo.png> is required');
    process.exit(1);
  }

  const sourcePath = path.resolve(source);
  if (!fs.existsSync(sourcePath)) {
    console.error(`Error: source file not found: ${sourcePath}`);
    process.exit(1);
  }

  const output = path.resolve(opts.output || './assets');
  const variants = (opts.variants || 'all').split(',').map((v) => v.trim());

  // Validate variants
  for (const v of variants) {
    if (!VALID_VARIANTS.includes(v)) {
      console.error(
        `Unknown variant "${v}". Choose from: ${VALID_VARIANTS.join(', ')}`,
      );
      process.exit(1);
    }
  }

  if (!fs.existsSync(GENERATOR_SCRIPT)) {
    console.error(
      `Generator script not found: ${GENERATOR_SCRIPT}\n` +
        'Ensure brand-assets.py is in the generators/ directory.',
    );
    process.exit(1);
  }

  // The Python script expects to be run from the directory containing the logo,
  // with output going to an "assets" subdirectory. We set up the environment
  // accordingly.
  const sourceDir = path.dirname(sourcePath);
  const sourceFile = path.basename(sourcePath);

  console.log(`Generating brand assets...`);
  console.log(`  Source: ${sourcePath}`);
  console.log(`  Output: ${output}`);
  console.log(`  Variants: ${variants.join(', ')}`);

  // Set environment variables for the Python script to pick up
  const env = {
    ...process.env,
    BRAND_SOURCE_FILE: sourceFile,
    BRAND_OUTPUT_DIR: output,
    BRAND_VARIANTS: variants.join(','),
  };

  const child = spawn('python3', [GENERATOR_SCRIPT], {
    cwd: sourceDir,
    env,
    stdio: 'inherit',
  });

  child.on('error', (err) => {
    console.error(`Failed to start brand generator: ${err.message}`);
    console.error('Ensure Python 3 and Pillow are installed: pip install Pillow numpy');
    process.exit(1);
  });

  child.on('close', (code) => {
    if (code === 0) {
      console.log(`\nBrand assets generated successfully at: ${output}`);
    } else {
      console.error(`Brand generator exited with code ${code}`);
      process.exit(code || 1);
    }
  });
}

/**
 * CLI wrapper for creative brand generate
 */
async function generateCLI() {
  const { parseHandbookArgs, fatal, info } = require('../../cli/lib/args');
  const { values, positionals } = parseHandbookArgs({
    source:   { type: 'string', short: 's' },
    variants: { type: 'string', short: 'v' },
  });

  const destDir = positionals.find(p => p !== 'brand' && p !== 'generate');
  const source = values.source;
  if (!source) fatal('Usage: creative brand generate <dir> --source <logo.png> [--variants all|web|social|print]');

  info(`Generating brand assets from ${source}`);
  generate({
    source,
    output: destDir ? path.resolve(destDir) : undefined,
    variants: values.variants || 'all',
  });
}

module.exports = { generate, generateCLI };
