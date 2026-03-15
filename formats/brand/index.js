/**
 * brand format -- Generate multi-platform brand assets from a source logo.
 *
 * Produces favicon, PWA icons, iOS/Android app icons, social media assets,
 * and marketing materials in multiple variants (light/dark/transparent).
 *
 * Absorbed from: ~/maestro/branding/generate-brand-assets.py
 */

const path = require('path');
const fs = require('fs');
const { generateCLI } = require('./commands');

module.exports = {
  name: 'brand',

  commands: {
    generate: generateCLI,
  },

  /**
   * Detect whether a directory is a brand assets project.
   * Looks for brand.yaml or a source logo with the standard naming.
   */
  detect(dir) {
    if (fs.existsSync(path.join(dir, 'brand.yaml'))) {
      return true;
    }
    // Check for maestro logo source files
    const logoPatterns = ['maestro-logo.png', 'maestro-logo.PNG', 'logo.png'];
    for (const name of logoPatterns) {
      if (fs.existsSync(path.join(dir, name))) {
        return true;
      }
    }
    return false;
  },
};
