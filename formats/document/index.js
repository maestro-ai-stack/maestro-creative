/**
 * document format — XeLaTeX-based official documents for Maestro AI.
 *
 * Supports: quarterly reports, proposals, invoices, general reports.
 * Absorbed from: maestro-skills/skills/data-pdf
 */

const path = require('path');
const fs = require('fs');
const { newDocumentCLI, renderMarkdownCLI } = require('./commands');

module.exports = {
  name: 'document',

  commands: {
    new: newDocumentCLI,
    'render-md': renderMarkdownCLI,
  },

  /**
   * Detect whether a directory contains a document project.
   * Looks for document.yaml or a .tex file with Maestro preamble.
   */
  detect(dir) {
    // Primary: document.yaml config file
    if (fs.existsSync(path.join(dir, 'document.yaml'))) {
      return true;
    }
    // Secondary: report.tex with our standard Makefile
    if (
      fs.existsSync(path.join(dir, 'report.tex')) &&
      fs.existsSync(path.join(dir, 'Makefile'))
    ) {
      return true;
    }
    return false;
  },
};
