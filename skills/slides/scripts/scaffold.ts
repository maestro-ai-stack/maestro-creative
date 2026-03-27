#!/usr/bin/env bun
/**
 * slides/scripts/scaffold.ts — Scaffold a new slide deck project.
 *
 * Usage: bun scripts/scaffold.ts ./deck --preset bold-signal --title "Quarterly Review"
 *        bun scripts/scaffold.ts ./pitch --style art-deco --title-zh "融资路演"
 *
 * Creates: HTML structure + CSS theme + keyboard navigation from the specified preset/style.
 * After scaffolding, REPLACE placeholders with real content — the scaffold is
 * structure, not the finished design.
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Usage: bun scripts/scaffold.ts <dir> [--preset <slug>] [--style <slug>] [--title "..."] [--title-zh "..."]');
  process.exit(1);
}

process.exit(runCLI(['slides', 'new', ...args]));
