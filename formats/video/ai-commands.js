/**
 * video/ai-commands.js — AI-powered video generation commands.
 *
 * Dependencies (runtime):
 *   - NVIDIA GPU with sufficient VRAM
 *   - Python 3.10+ with model-specific packages
 */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');
const { parseHandbookArgs, fatal, info, success, requireBinary } = require('../../cli/lib/args');
const { requireGPU } = require('../../core/gpu-detect');

const SCRIPTS_DIR = path.resolve(__dirname, 'scripts');

/** Minimum VRAM requirements per model (MB) */
const MODEL_VRAM = {
  'wan2.1':      16000,
  'cogvideo':    16000,
  'ltx':         12000,
  'svd':         12000,
  'animatediff':  8000,
};

/**
 * gen-hero — Generate a landing page hero background video from a text prompt.
 *
 * Usage: creative video gen-hero --prompt <str> [--duration <sec>] [--model wan2.1|cogvideo|ltx] [--loop] [--output <path>]
 */
async function genHero() {
  const { values } = parseHandbookArgs({
    prompt:   { type: 'string', short: 'p' },
    duration: { type: 'string', short: 'd' },
    model:    { type: 'string', short: 'm' },
    loop:     { type: 'boolean' },
    output:   { type: 'string', short: 'o' },
  });

  if (!values.prompt) fatal('Usage: creative video gen-hero --prompt "..." [--duration 5] [--model wan2.1]');

  const model = values.model || 'wan2.1';
  const duration = parseInt(values.duration || '5', 10);
  const output = path.resolve(values.output || `./output/hero_${model}.mp4`);

  if (!MODEL_VRAM[model]) {
    fatal(`Unknown model: "${model}". Supported: ${Object.keys(MODEL_VRAM).join(', ')}`);
  }

  // Hardware checks
  const gpu = requireGPU(MODEL_VRAM[model], model);
  info(`GPU: ${gpu.gpuName} (${gpu.vramMB}MB VRAM)`);

  requireBinary('python3', 'brew install python3 (macOS) or apt install python3 (Linux)');

  fs.mkdirSync(path.dirname(output), { recursive: true });

  const scriptPath = path.join(SCRIPTS_DIR, 'generate_video.py');
  const args = [
    'python3', scriptPath,
    '--prompt', JSON.stringify(values.prompt),
    '--model', model,
    '--duration', String(duration),
    '--output', output,
  ];
  if (values.loop) args.push('--loop');

  info(`Generating ${duration}s video with ${model}...`);
  info(`Prompt: "${values.prompt}"`);

  try {
    execSync(args.join(' '), { stdio: 'inherit', timeout: 600000 });
  } catch {
    fatal(`Video generation failed. Check that ${model} weights are downloaded and Python deps installed.`);
  }

  if (fs.existsSync(output)) {
    const fileSize = (fs.statSync(output).size / (1024 * 1024)).toFixed(1);
    success(`Hero video generated: ${output} (${fileSize}MB)`);
  } else {
    fatal(`Expected output not found: ${output}`);
  }
}

/**
 * gen-animate — Animate a still image to video.
 *
 * Usage: creative video gen-animate --image <path> [--duration <sec>] [--model svd|animatediff] [--output <path>]
 */
async function genAnimate() {
  const { values } = parseHandbookArgs({
    image:    { type: 'string', short: 'i' },
    duration: { type: 'string', short: 'd' },
    model:    { type: 'string', short: 'm' },
    output:   { type: 'string', short: 'o' },
  });

  if (!values.image) fatal('Usage: creative video gen-animate --image <path> [--duration 4] [--model svd]');

  const imagePath = path.resolve(values.image);
  if (!fs.existsSync(imagePath)) fatal(`Image not found: ${imagePath}`);

  const model = values.model || 'svd';
  const duration = parseInt(values.duration || '4', 10);
  const output = path.resolve(values.output || `./output/animated_${model}.mp4`);

  const animateModels = ['svd', 'animatediff'];
  if (!animateModels.includes(model)) {
    fatal(`Unknown model: "${model}". Supported for animation: ${animateModels.join(', ')}`);
  }

  // Hardware checks
  const gpu = requireGPU(MODEL_VRAM[model], model);
  info(`GPU: ${gpu.gpuName} (${gpu.vramMB}MB VRAM)`);

  requireBinary('python3', 'brew install python3 (macOS) or apt install python3 (Linux)');

  fs.mkdirSync(path.dirname(output), { recursive: true });

  const scriptPath = path.join(SCRIPTS_DIR, 'generate_video.py');
  const args = [
    'python3', scriptPath,
    '--image', imagePath,
    '--model', model,
    '--duration', String(duration),
    '--output', output,
  ];

  info(`Animating image with ${model} (${duration}s)...`);
  info(`Input: ${imagePath}`);

  try {
    execSync(args.join(' '), { stdio: 'inherit', timeout: 600000 });
  } catch {
    fatal(`Image animation failed. Check that ${model} weights are downloaded and Python deps installed.`);
  }

  if (fs.existsSync(output)) {
    const fileSize = (fs.statSync(output).size / (1024 * 1024)).toFixed(1);
    success(`Animated video generated: ${output} (${fileSize}MB)`);
  } else {
    fatal(`Expected output not found: ${output}`);
  }
}

module.exports = { genHero, genAnimate };
