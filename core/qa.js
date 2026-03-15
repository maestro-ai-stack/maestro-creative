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

/**
 * Run overflow detection + density analysis on a built handbook.
 *
 * @param {string} distDir - Path to built site directory
 * @param {Object} [options]
 * @param {number} [options.tolerance=2] - px tolerance for overflow detection
 * @param {string} [options.profile='magazine'] - Density profile name
 * @param {number} [options.port=3851] - HTTP server port
 * @param {number} [options.renderWait=3000] - ms to wait after page load
 * @returns {Promise<{ overflows: Array, density: Array, hasIssues: boolean }>}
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

    const hasIssues =
      overflows.length > 0 ||
      density.some(d => d.warnings.length > 0);

    return { overflows, density, hasIssues };
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}

module.exports = { runQA, DENSITY_PROFILES };
