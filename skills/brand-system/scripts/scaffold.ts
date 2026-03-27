#!/usr/bin/env bun
/**
 * brand-system/scripts/scaffold.ts — Initialize a multi-format brand project.
 *
 * Usage: bun scripts/scaffold.ts ./my-brand --style art-nouveau --name "森径" --name-en "SENJING"
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Usage: bun scripts/scaffold.ts <dir> --style <slug> --name "品牌名" [--name-en "BRAND"]');
  process.exit(1);
}

process.exit(runCLI(['brand', 'init', ...args]));
