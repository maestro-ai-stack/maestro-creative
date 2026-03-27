#!/usr/bin/env bun
/**
 * infographic/scripts/scaffold.ts — Scaffold a new infographic project.
 *
 * Usage: bun scripts/scaffold.ts ./viz --layout vertical --style swiss-modern --size A3
 *
 * Creates: D3.js chart modules, sample data JSON, style CSS, HTML layout.
 * After scaffolding, REPLACE sample data with real data — the scaffold is
 * structure, not the finished visualization.
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Usage: bun scripts/scaffold.ts <dir> [--layout <type>] [--style <slug>] [--size <preset>]');
  console.error('Layouts: vertical, horizontal, dashboard');
  process.exit(1);
}

process.exit(runCLI(['infographic', 'new', ...args]));
