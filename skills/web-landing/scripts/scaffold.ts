#!/usr/bin/env bun
/**
 * web-landing/scripts/scaffold.ts — Scaffold a new landing page project.
 *
 * Usage: bun scripts/scaffold.ts ./site --style art-deco --preset scroll-story --title "Launch"
 *
 * Creates: Vite config, index.html, CSS with design tokens from the specified style,
 * and section structure matching the chosen preset.
 * After scaffolding, REPLACE placeholders with real content — the scaffold is
 * structure, not the finished design.
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Usage: bun scripts/scaffold.ts <dir> [--style <slug>] [--preset <name>] [--title "..."] [--title-zh "..."]');
  process.exit(1);
}

process.exit(runCLI(['web', 'new', ...args]));
