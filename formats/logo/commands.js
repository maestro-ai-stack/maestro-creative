/**
 * logo/commands.js — SVG logo generation, vectorization, and refinement.
 *
 * Models (GPU):
 *   - chat2svg:   Text-to-SVG via dual-stage diffusion + font integration
 *   - omnisvg:    Unified SVG generation/editing (12GB+ VRAM)
 *   - starvector: Code-generation approach to SVG (12GB+ VRAM)
 * Models (CPU):
 *   - vtracer:    Bitmap-to-SVG raster tracing (Rust binary, no GPU)
 */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');
const { parseHandbookArgs, fatal, info, success, requireBinary } = require('../../cli/lib/args');
const { requireGPU } = require('../../core/gpu-detect');

/** VRAM requirements per model (MB) */
const MODEL_VRAM = {
  chat2svg: 12000,
  omnisvg: 12000,
  starvector: 12000,
};

const SCRIPT = path.join(__dirname, 'scripts', 'generate_svg.py');

/**
 * Extract color hex values from a loaded style object.
 * Returns comma-separated hex string for Python consumption.
 * @param {object} style - parsed style from style-loader
 * @returns {string} e.g. "#7B8C5D,#8E6BAA,#C9A84C"
 */
function extractColors(style) {
  if (!style) return '';
  const palette = style.palette || style.colors || [];
  if (Array.isArray(palette) && palette.length > 0) {
    return palette.map(c => c.startsWith('#') ? c : `#${c}`).join(',');
  }
  return '';
}

/**
 * gen — Text-to-SVG logo generation.
 *
 * Options:
 *   --prompt <str>      Description of the logo
 *   --style <slug>      Art style for color tokens (optional)
 *   --model <name>      chat2svg | omnisvg | starvector (default: chat2svg)
 *   --output <path>     Output SVG path (default: ./logo.svg)
 *   --variants <num>    Number of variants to generate (default: 1)
 */
async function genLogo() {
  const { values } = parseHandbookArgs({
    prompt:   { type: 'string', short: 'p' },
    style:    { type: 'string', short: 's' },
    model:    { type: 'string', short: 'm' },
    output:   { type: 'string', short: 'o' },
    variants: { type: 'string', short: 'n' },
  });

  const prompt = values.prompt;
  if (!prompt) fatal('--prompt is required. Describe the logo you want.');

  const model = values.model || 'chat2svg';
  const output = path.resolve(values.output || './logo.svg');
  const variants = parseInt(values.variants || '1', 10);

  if (!MODEL_VRAM[model]) {
    fatal(`Unknown model "${model}". Supported: ${Object.keys(MODEL_VRAM).join(', ')}`);
  }

  // Load art style for color injection
  let colors = '';
  if (values.style) {
    const { loadStyle } = require('../../core/style-loader');
    try {
      const style = loadStyle(values.style);
      colors = extractColors(style);
      info(`Style "${values.style}" → colors: ${colors}`);
    } catch (err) {
      fatal(`Style load failed: ${err.message}`);
    }
  }

  // GPU check
  const gpu = requireGPU(MODEL_VRAM[model], model);
  info(`GPU: ${gpu.gpuName} (${gpu.vramMB}MB VRAM)`);

  fs.mkdirSync(path.dirname(output), { recursive: true });

  info(`Generating logo with ${model} (${variants} variant${variants > 1 ? 's' : ''})...`);

  const args = [
    'python3', SCRIPT, 'gen',
    '--prompt', JSON.stringify(prompt),
    '--model', model,
    '--output', JSON.stringify(output),
    '--variants', String(variants),
  ];
  if (colors) args.push('--colors', colors);

  try {
    execSync(args.join(' '), { stdio: 'inherit' });
  } catch {
    fatal(`${model} generation failed. Check GPU drivers and model installation.`);
  }

  if (variants === 1) {
    success(`Logo generated: ${output}`);
  } else {
    success(`${variants} logo variants generated in ${path.dirname(output)}/`);
  }
}

/**
 * from-image — Raster image to SVG vectorization.
 *
 * Options:
 *   --input <path>     Input raster image (PNG, JPG, etc.)
 *   --model <name>     omnisvg | starvector | vtracer (default: vtracer)
 *   --output <path>    Output SVG path (default: ./vectorized.svg)
 */
async function fromImage() {
  const { values } = parseHandbookArgs({
    input:  { type: 'string', short: 'i' },
    model:  { type: 'string', short: 'm' },
    output: { type: 'string', short: 'o' },
  });

  const input = values.input;
  if (!input) fatal('--input is required. Provide a raster image path.');

  const inputPath = path.resolve(input);
  if (!fs.existsSync(inputPath)) fatal(`Input file not found: ${inputPath}`);

  const model = values.model || 'vtracer';
  const output = path.resolve(values.output || './vectorized.svg');
  const validModels = ['omnisvg', 'starvector', 'vtracer'];

  if (!validModels.includes(model)) {
    fatal(`Unknown model "${model}". Supported: ${validModels.join(', ')}`);
  }

  fs.mkdirSync(path.dirname(output), { recursive: true });

  info(`Vectorizing ${path.basename(inputPath)} with ${model}...`);

  if (model === 'vtracer') {
    // CPU-only Rust binary — no GPU needed
    requireBinary('vtracer', 'cargo install vtracer');

    const cmd = [
      'vtracer',
      '--input', JSON.stringify(inputPath),
      '--output', JSON.stringify(output),
      '--colormode', 'color',
      '--hierarchical', 'stacked',
      '--mode', 'spline',
      '--filter_speckle', '4',
      '--color_precision', '6',
      '--layer_difference', '16',
      '--corner_threshold', '60',
      '--length_threshold', '4.0',
      '--splice_threshold', '45',
      '--path_precision', '3',
    ].join(' ');

    try {
      execSync(cmd, { stdio: 'inherit' });
    } catch {
      fatal('vtracer vectorization failed');
    }
  } else {
    // GPU models
    const gpu = requireGPU(MODEL_VRAM[model], model);
    info(`GPU: ${gpu.gpuName} (${gpu.vramMB}MB VRAM)`);

    const args = [
      'python3', SCRIPT, 'from-image',
      '--input', JSON.stringify(inputPath),
      '--model', model,
      '--output', JSON.stringify(output),
    ];

    try {
      execSync(args.join(' '), { stdio: 'inherit' });
    } catch {
      fatal(`${model} vectorization failed. Check GPU drivers and model installation.`);
    }
  }

  const fileSize = (fs.statSync(output).size / 1024).toFixed(1);
  success(`SVG vectorized: ${output} (${fileSize}KB)`);
}

/**
 * refine — Iterative SVG refinement with a text prompt.
 *
 * Options:
 *   --input <svg-path>  Existing SVG to refine
 *   --prompt <str>      Refinement instructions (e.g. "more minimal", "add gradient")
 *   --model <name>      omnisvg (default: omnisvg)
 *   --output <path>     Output SVG path (default: ./refined.svg)
 */
async function refineLogo() {
  const { values } = parseHandbookArgs({
    input:  { type: 'string', short: 'i' },
    prompt: { type: 'string', short: 'p' },
    model:  { type: 'string', short: 'm' },
    output: { type: 'string', short: 'o' },
  });

  const input = values.input;
  if (!input) fatal('--input is required. Provide an SVG file path.');

  const prompt = values.prompt;
  if (!prompt) fatal('--prompt is required. Describe the refinement you want.');

  const inputPath = path.resolve(input);
  if (!fs.existsSync(inputPath)) fatal(`Input SVG not found: ${inputPath}`);

  const model = values.model || 'omnisvg';
  const output = path.resolve(values.output || './refined.svg');

  if (!MODEL_VRAM[model]) {
    fatal(`Unknown model "${model}". Supported for refine: omnisvg, starvector`);
  }

  const gpu = requireGPU(MODEL_VRAM[model], model);
  info(`GPU: ${gpu.gpuName} (${gpu.vramMB}MB VRAM)`);

  fs.mkdirSync(path.dirname(output), { recursive: true });

  info(`Refining ${path.basename(inputPath)} with ${model}...`);

  const args = [
    'python3', SCRIPT, 'refine',
    '--input', JSON.stringify(inputPath),
    '--prompt', JSON.stringify(prompt),
    '--model', model,
    '--output', JSON.stringify(output),
  ];

  try {
    execSync(args.join(' '), { stdio: 'inherit' });
  } catch {
    fatal(`${model} refinement failed. Check GPU drivers and model installation.`);
  }

  success(`SVG refined: ${output}`);
}

module.exports = { genLogo, fromImage, refineLogo };
