#!/usr/bin/env bun
/**
 * motion/scripts/scaffold.ts — Scaffold a new motion graphic project.
 *
 * Usage: bun scripts/scaffold.ts ./intro --type intro --style art-nouveau
 *
 * Creates: HTML template + CSS with keyframes and timing from the specified
 * style and template type. After scaffolding, REPLACE placeholder animations
 * with intentional motion — the scaffold is timing structure, not choreography.
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Usage: bun scripts/scaffold.ts <dir> [--type intro|outro|title-card|social] [--style <slug>]');
  process.exit(1);
}

process.exit(runCLI(['motion', 'template', ...args]));
