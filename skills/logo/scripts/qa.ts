#!/usr/bin/env bun
/**
 * logo/scripts/qa.ts — Run quality checks on an SVG logo.
 *
 * Usage: bun scripts/qa.ts [path-to-svg]
 *
 * Checks:
 * - Path complexity (count, decimal precision)
 * - viewBox correctness
 * - Hidden elements and unreferenced defs
 * - File size targets
 * - Monochrome viability
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);
const target = args[0] || '.';

process.exit(runCLI(['qa', target]));
