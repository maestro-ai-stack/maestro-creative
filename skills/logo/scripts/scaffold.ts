#!/usr/bin/env bun
/**
 * logo/scripts/scaffold.ts — Generate a new logo via the unified CLI.
 *
 * Usage: bun scripts/scaffold.ts --prompt "minimalist mountain peak" --style swiss-modern
 *
 * Delegates to `creative logo gen`. After generation, ALWAYS test at multiple
 * sizes (16px–1024px) and in monochrome before approving.
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Usage: bun scripts/scaffold.ts --prompt "..." [--style <slug>] [--model chat2svg|omnisvg|starVector|vtracer] [--output logo.svg]');
  process.exit(1);
}

process.exit(runCLI(['logo', 'gen', ...args]));
