#!/usr/bin/env node
/**
 * renderer.js — PDF export wrapper using Puppeteer.
 *
 * Takes a built dist directory, starts an HTTP server, opens the page
 * in headless Chromium, waits for fonts, and exports an A4 PDF.
 */

const fs = require('node:fs');
const path = require('node:path');
const { startServer } = require('../cli/lib/server');

const DEFAULT_PORT = 3847;
const FONT_WAIT_MS = 5000;

/**
 * Export dist/index.html as an A4 PDF.
 *
 * @param {string} distDir - Path to built site directory (must contain index.html)
 * @param {string} outputPath - Destination PDF file path
 * @param {Object} [options]
 * @param {number} [options.port=3847] - HTTP server port
 * @param {number} [options.fontWait=5000] - ms to wait for CJK font loading
 * @param {string} [options.format='A4'] - Page format
 * @param {boolean} [options.preferCSSPageSize=true] - Honour @page CSS
 * @returns {Promise<{ path: string, sizeMB: number }>}
 */
async function renderPDF(distDir, outputPath, options = {}) {
  const {
    port = DEFAULT_PORT,
    fontWait = FONT_WAIT_MS,
    format = 'A4',
    preferCSSPageSize = true,
  } = options;

  // Resolve puppeteer from the consuming project's node_modules
  let puppeteer;
  try {
    puppeteer = require('puppeteer');
  } catch {
    throw new Error(
      'puppeteer not found. Install it in the project: npm i puppeteer'
    );
  }

  // Ensure output directory exists
  const outDir = path.dirname(outputPath);
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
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

    // Wait for CJK fonts (large WOFF2, 5-15 MB) to load
    await new Promise(r => setTimeout(r, fontWait));

    await page.pdf({
      path: outputPath,
      format,
      printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
      preferCSSPageSize,
    });

    const stats = fs.statSync(outputPath);
    const sizeMB = parseFloat((stats.size / 1024 / 1024).toFixed(1));

    return { path: outputPath, sizeMB };
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}

module.exports = { renderPDF };
