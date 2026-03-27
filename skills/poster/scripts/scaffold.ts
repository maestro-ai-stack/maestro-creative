#!/usr/bin/env bun
/**
 * poster/scripts/scaffold.ts — Scaffold a new poster project.
 *
 * Usage: bun scripts/scaffold.ts ./output --style art-deco --size A3 --title-zh "标题"
 *
 * Creates: HTML template + CSS with design tokens from the specified style.
 * After scaffolding, REPLACE placeholders with real content — the scaffold is
 * structure, not the finished design.
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Usage: bun scripts/scaffold.ts <dir> [--style <slug>] [--size A3|A4|...] [--title-zh "..."]');
  process.exit(1);
}

process.exit(runCLI(['poster', 'new', ...args]));
