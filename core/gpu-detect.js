/**
 * gpu-detect.js — Detect NVIDIA GPU availability and VRAM.
 *
 * Used by AI commands (video gen, logo gen) to check hardware before inference.
 */
const { execSync } = require('node:child_process');

/**
 * Query NVIDIA GPU info via nvidia-smi.
 * @returns {{ available: boolean, vramMB: number, gpuName: string } | null}
 */
function detectGPU() {
  try {
    const out = execSync(
      'nvidia-smi --query-gpu=name,memory.total --format=csv,noheader,nounits',
      { encoding: 'utf-8', timeout: 5000 }
    ).trim();
    if (!out) return null;
    // Parse first GPU line: "NVIDIA GeForce RTX 4090, 24564"
    const [gpuName, vramStr] = out.split('\n')[0].split(',').map(s => s.trim());
    const vramMB = parseInt(vramStr, 10);
    return { available: true, vramMB: isNaN(vramMB) ? 0 : vramMB, gpuName };
  } catch {
    return null;
  }
}

/**
 * Assert GPU meets minimum VRAM requirement.
 * @param {number} minVRAM - minimum VRAM in MB
 * @param {string} modelName - model name for error message
 * @returns {{ vramMB: number, gpuName: string }}
 */
function requireGPU(minVRAM, modelName) {
  const gpu = detectGPU();
  if (!gpu) {
    const { fatal } = require('../cli/lib/args');
    fatal(`No NVIDIA GPU detected. ${modelName} requires a GPU with ${minVRAM}MB+ VRAM.\nInstall NVIDIA drivers and ensure nvidia-smi is on PATH.`);
  }
  if (gpu.vramMB < minVRAM) {
    const { fatal } = require('../cli/lib/args');
    fatal(`${gpu.gpuName} has ${gpu.vramMB}MB VRAM, but ${modelName} requires ${minVRAM}MB+.`);
  }
  return gpu;
}

module.exports = { detectGPU, requireGPU };
