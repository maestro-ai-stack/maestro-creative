#!/usr/bin/env bun
/**
 * video/scripts/scaffold.ts — Scaffold a new Remotion video composition.
 *
 * Usage: bun scripts/scaffold.ts ./brand-video --style bauhaus --duration 15
 *
 * Creates: Remotion project with TSX composition, style tokens, and render
 * config. After scaffolding, REPLACE placeholder scenes with real content —
 * the scaffold is structure and timing, not the finished video.
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Usage: bun scripts/scaffold.ts <dir> [--style <slug>] [--duration <seconds>] [--fps 30]');
  process.exit(1);
}

process.exit(runCLI(['video', 'new', ...args]));
