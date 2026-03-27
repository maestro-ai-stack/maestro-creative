#!/usr/bin/env bun
/**
 * brand-system/scripts/qa.ts — Cross-format quality checks.
 *
 * Usage: bun scripts/qa.ts [dir]
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);
const dir = args[0] || '.';

process.exit(runCLI(['qa', dir]));
