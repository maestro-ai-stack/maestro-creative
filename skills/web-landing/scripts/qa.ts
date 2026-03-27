#!/usr/bin/env bun
/**
 * web-landing/scripts/qa.ts — Run quality checks on a landing page project.
 *
 * Usage: bun scripts/qa.ts [dir]
 *
 * Checks:
 * - Lighthouse metrics (LCP, CLS, FID)
 * - Responsive snapshots (mobile, tablet, desktop)
 * - Animation performance (jank detection)
 * - Accessibility (contrast, touch targets, alt text)
 * - Asset sizes (images, video, JS bundle)
 */

import { runCLI } from '../../_creative-shared/scripts/base';

const args = process.argv.slice(2);
const dir = args[0] || '.';

process.exit(runCLI(['qa', dir]));
