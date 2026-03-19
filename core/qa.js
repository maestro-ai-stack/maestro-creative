#!/usr/bin/env node
/**
 * qa.js — Unified QA module: overflow detection + density analysis.
 *
 * Runs both checks via Puppeteer in a single browser session and
 * returns structured results suitable for programmatic consumption.
 */

const fs = require('node:fs');
const path = require('node:path');
const { startServer } = require('../cli/lib/server');

const DEFAULT_PORT = 3851;
const RENDER_WAIT_MS = 3000;

const DENSITY_PROFILES = {
  magazine:  { minImg: 0.20, maxText: 0.60, maxWhite: 0.35, minWhite: 0.05 },
  science:   { minImg: 0.10, maxText: 0.65, maxWhite: 0.40, minWhite: 0.05 },
  reference: { minImg: 0.05, maxText: 0.75, maxWhite: 0.45, minWhite: 0.03 },
};

/* ── Print-specific QA checks ────────────────────────────── */

/**
 * Check typography rules in the rendered page.
 * - No text element smaller than 9pt (for print legibility)
 * - No line longer than 75ch
 * - Report orphans (single-line elements at top of a page)
 *
 * @param {import('puppeteer').Page} page
 * @returns {Promise<Array<{page:number, type:string, detail:string}>>}
 */
async function checkTypography(page) {
  return page.evaluate(() => {
    const MIN_PT = 9;
    const MAX_CH = 75;
    const PX_PER_PT = 96 / 72;
    const minPx = MIN_PT * PX_PER_PT;
    const issues = [];

    const pages = document.querySelectorAll('.page');
    pages.forEach((pageEl, i) => {
      const pageNum = i + 1;
      const pageRect = pageEl.getBoundingClientRect();

      // Check all text-bearing elements
      const textEls = pageEl.querySelectorAll(
        'p, span, h1, h2, h3, h4, h5, h6, li, td, th, figcaption, blockquote, label, a'
      );
      textEls.forEach(el => {
        if (!el.textContent.trim()) return;
        const style = getComputedStyle(el);
        const fontSize = parseFloat(style.fontSize);

        // Font size < 9pt
        if (fontSize > 0 && fontSize < minPx) {
          const ptSize = (fontSize / PX_PER_PT).toFixed(1);
          const tag = el.tagName.toLowerCase();
          const cls = el.className ? `.${el.className.split(/\s+/)[0]}` : '';
          issues.push({
            page: pageNum,
            type: 'FONT_TOO_SMALL',
            detail: `<${tag}${cls}> is ${ptSize}pt (min ${MIN_PT}pt)`,
          });
        }

        // Line length > 75ch — approximate via element width / ch-width
        const chWidth = fontSize * 0.5; // rough average character width
        if (chWidth > 0) {
          const lineChars = el.clientWidth / chWidth;
          if (lineChars > MAX_CH && el.clientWidth > 0) {
            issues.push({
              page: pageNum,
              type: 'LINE_TOO_LONG',
              detail: `~${Math.round(lineChars)}ch (max ${MAX_CH}ch)`,
            });
          }
        }
      });

      // Orphan detection: first child text block has only 1 visible line
      const firstText = pageEl.querySelector('p, li, h1, h2, h3');
      if (firstText) {
        const rect = firstText.getBoundingClientRect();
        const lineH = parseFloat(getComputedStyle(firstText).lineHeight) || 20;
        const lines = rect.height / lineH;
        // Single line at the very top of page = likely orphan
        if (lines < 1.5 && rect.top - pageRect.top < 30) {
          issues.push({
            page: pageNum,
            type: 'ORPHAN',
            detail: `Single-line element at page top: "${firstText.textContent.trim().slice(0, 40)}..."`,
          });
        }
      }
    });

    return issues;
  });
}

/**
 * Check print-safety rules against the HTML source.
 * - @page rule must exist
 * - print-color-adjust: exact must be present
 * - No clamp() usage (fixed pt sizes required in print)
 * - overflow: hidden on .page elements
 *
 * @param {string} htmlSource - Raw HTML source of the page
 * @returns {Array<{type:string, detail:string}>}
 */
function checkPrintSafety(htmlSource) {
  const issues = [];

  // Extract all <style> blocks and linked CSS content
  const styleBlocks = [];
  const styleRegex = /<style[^>]*>([\s\S]*?)<\/style>/gi;
  let match;
  while ((match = styleRegex.exec(htmlSource)) !== null) {
    styleBlocks.push(match[1]);
  }
  const allCSS = styleBlocks.join('\n');

  // @page rule must exist
  if (!/@page\s*[{:]/.test(allCSS)) {
    issues.push({ type: 'NO_PAGE_RULE', detail: 'Missing @page rule — required for print layout' });
  }

  // print-color-adjust: exact
  if (!/print-color-adjust\s*:\s*exact/.test(allCSS)) {
    issues.push({ type: 'NO_COLOR_ADJUST', detail: 'Missing print-color-adjust: exact — colors may not print' });
  }

  // No clamp() — should use fixed pt values in print
  const clampMatches = allCSS.match(/clamp\s*\(/g);
  if (clampMatches) {
    issues.push({
      type: 'CLAMP_FOUND',
      detail: `Found ${clampMatches.length} clamp() usage(s) — use fixed pt sizes for print`,
    });
  }

  // overflow: hidden on .page
  if (!/\.page\s*\{[^}]*overflow\s*:\s*hidden/s.test(allCSS)) {
    issues.push({
      type: 'PAGE_NO_OVERFLOW_HIDDEN',
      detail: '.page missing overflow: hidden — content may bleed outside page bounds',
    });
  }

  return issues;
}

/**
 * Check cover bleed for dark cover pages.
 * - Background color must extend to edges (no paper-colored border)
 * - isolation: isolate should be set on cover
 *
 * @param {import('puppeteer').Page} page
 * @returns {Promise<Array<{page:number, type:string, detail:string}>>}
 */
async function checkCoverBleed(page) {
  return page.evaluate(() => {
    const issues = [];
    const covers = document.querySelectorAll('.page.cover, .page--cover, .cover');
    covers.forEach((cover, i) => {
      const style = getComputedStyle(cover);
      const pages = document.querySelectorAll('.page');
      const pageIdx = Array.from(pages).indexOf(cover);
      const pageNum = pageIdx >= 0 ? pageIdx + 1 : i + 1;

      // Check isolation: isolate
      if (style.isolation !== 'isolate') {
        issues.push({
          page: pageNum,
          type: 'COVER_NO_ISOLATION',
          detail: 'Cover missing isolation: isolate — may cause blending artifacts in PDF',
        });
      }

      // Check for paper-colored border (padding without matching background)
      const padding = [
        parseFloat(style.paddingTop),
        parseFloat(style.paddingRight),
        parseFloat(style.paddingBottom),
        parseFloat(style.paddingLeft),
      ];
      const hasPadding = padding.some(p => p > 0);
      const bg = style.backgroundColor;

      // If cover has padding and a light/transparent background, it has paper border
      if (hasPadding) {
        // Parse rgba — if alpha is 0 or color is near-white, flag it
        const rgba = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        if (rgba) {
          const [, r, g, b] = rgba.map(Number);
          const brightness = (r * 299 + g * 587 + b * 114) / 1000;
          // Bright background + padding = likely paper border showing
          if (brightness > 200) {
            issues.push({
              page: pageNum,
              type: 'COVER_BLEED_GAP',
              detail: `Cover has ${Math.max(...padding).toFixed(0)}px padding with light background — paper may show at edges`,
            });
          }
        }
      }
    });
    return issues;
  });
}

/**
 * Run overflow detection + density analysis on a built handbook.
 *
 * @param {string} distDir - Path to built site directory
 * @param {Object} [options]
 * @param {number} [options.tolerance=2] - px tolerance for overflow detection
 * @param {string} [options.profile='magazine'] - Density profile name
 * @param {number} [options.port=3851] - HTTP server port
 * @param {number} [options.renderWait=3000] - ms to wait after page load
 * @returns {Promise<{ overflows: Array, density: Array, hasIssues: boolean, typography?: Array, printSafety?: Array, coverBleed?: Array }>}
 */
async function runQA(distDir, options = {}) {
  const {
    tolerance = 2,
    profile = 'magazine',
    port = DEFAULT_PORT,
    renderWait = RENDER_WAIT_MS,
  } = options;

  const thresholds = DENSITY_PROFILES[profile] || DENSITY_PROFILES.magazine;

  let puppeteer;
  try {
    puppeteer = require('puppeteer');
  } catch {
    throw new Error(
      'puppeteer not found. Install it in the project: npm i puppeteer'
    );
  }

  const server = await startServer(distDir, port);
  let browser;

  try {
    browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();

    await page.goto(`http://localhost:${port}/index.html`, {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    });
    await new Promise(r => setTimeout(r, renderWait));

    // --- Overflow detection ---
    const overflows = await page.evaluate((tol) => {
      const pages = document.querySelectorAll('.page');
      const report = [];
      pages.forEach((el, i) => {
        const sh = el.scrollHeight;
        const ch = el.clientHeight;
        const overflow = sh - ch;
        if (overflow > tol) {
          report.push({
            page: i + 1,
            scrollHeight: sh,
            clientHeight: ch,
            overflow,
          });
        }
      });
      return report;
    }, tolerance);

    // --- Density analysis ---
    const density = await page.evaluate(() => {
      const pages = document.querySelectorAll('.page');
      const report = [];
      pages.forEach((pageEl, i) => {
        const pageRect = pageEl.getBoundingClientRect();
        const pageArea = pageRect.width * pageRect.height;
        if (pageArea === 0) return;

        let imgArea = 0;
        pageEl.querySelectorAll('img, svg, [class*="__img"]').forEach(img => {
          const r = img.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) {
            const left = Math.max(r.left, pageRect.left);
            const top = Math.max(r.top, pageRect.top);
            const right = Math.min(r.right, pageRect.right);
            const bottom = Math.min(r.bottom, pageRect.bottom);
            if (right > left && bottom > top) {
              imgArea += (right - left) * (bottom - top);
            }
          }
        });

        let textArea = 0;
        pageEl.querySelectorAll(
          'p, span, h1, h2, h3, h4, h5, h6, div, li, td, th'
        ).forEach(el => {
          if (el.textContent.trim().length > 0) {
            const r = el.getBoundingClientRect();
            if (r.width > 5 && r.height > 5) {
              const left = Math.max(r.left, pageRect.left);
              const top = Math.max(r.top, pageRect.top);
              const right = Math.min(r.right, pageRect.right);
              const bottom = Math.min(r.bottom, pageRect.bottom);
              if (right > left && bottom > top) {
                textArea += (right - left) * (bottom - top);
              }
            }
          }
        });

        const totalContent = Math.min(imgArea + textArea, pageArea);
        const whitespace = pageArea - totalContent;

        report.push({
          page: i + 1,
          imgPct: parseFloat((imgArea / pageArea * 100).toFixed(1)),
          textPct: parseFloat((textArea / pageArea * 100).toFixed(1)),
          whitePct: parseFloat((whitespace / pageArea * 100).toFixed(1)),
        });
      });
      return report;
    });

    // --- Annotate density with threshold warnings ---
    for (const entry of density) {
      const warnings = [];
      if (entry.textPct / 100 > thresholds.maxText) warnings.push('TEXT_HEAVY');
      if (entry.imgPct / 100 < thresholds.minImg) warnings.push('IMAGE_LIGHT');
      if (entry.whitePct / 100 > thresholds.maxWhite) warnings.push('TOO_SPARSE');
      if (entry.whitePct / 100 < thresholds.minWhite) warnings.push('TOO_DENSE');
      entry.warnings = warnings;
    }

    const result = { overflows, density, hasIssues: false };

    // --- Print-specific checks (--profile print) ---
    if (profile === 'print') {
      result.typography = await checkTypography(page);

      // Fetch HTML source for static analysis
      const htmlSource = await page.content();
      result.printSafety = checkPrintSafety(htmlSource);

      result.coverBleed = await checkCoverBleed(page);
    }

    result.hasIssues =
      overflows.length > 0 ||
      density.some(d => d.warnings.length > 0) ||
      (result.typography && result.typography.length > 0) ||
      (result.printSafety && result.printSafety.length > 0) ||
      (result.coverBleed && result.coverBleed.length > 0);

    return result;
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}

module.exports = {
  runQA,
  DENSITY_PROFILES,
  checkTypography,
  checkPrintSafety,
  checkCoverBleed,
};
