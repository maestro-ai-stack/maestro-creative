#!/usr/bin/env bun
/**
 * slides/scripts/qa.ts — Run quality checks on a slide deck project.
 *
 * Usage: bun scripts/qa.ts [dir]
 *
 * Checks:
 * - Content overflow per slide (scrollHeight > clientHeight)
 * - Content density (word count, bullet count per slide)
 * - Typography contrast ratios
 * - Animation timing validation (stagger totals, duration limits)
 * - Keyboard navigation functionality
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);
const dir = args[0] || '.';

process.exit(runCLI(['qa', dir]));
