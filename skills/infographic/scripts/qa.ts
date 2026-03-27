#!/usr/bin/env bun
/**
 * infographic/scripts/qa.ts — Run quality checks on an infographic project.
 *
 * Usage: bun scripts/qa.ts [dir]
 *
 * Checks:
 * - Color contrast ratios (WCAG AA minimum)
 * - Colorblind safety (CVD simulation)
 * - Font embedding in SVG (no system font fallback)
 * - Data-ink ratio estimation
 * - Axis label legibility (minimum font size)
 * - Chart type appropriateness heuristics
 * - Source attribution presence
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);
const dir = args[0] || '.';

process.exit(runCLI(['qa', dir]));
