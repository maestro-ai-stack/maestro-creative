/**
 * slides/index.js
 * Format module for HTML slide decks.
 */

const fs = require('fs');
const path = require('path');
const { newSlidesCLI, exportSlides } = require('./commands');

module.exports = {
  name: 'slides',
  commands: {
    new: newSlidesCLI,
    export: exportSlides,
  },

  /**
   * Detect whether a directory contains a slides project.
   * Checks for slides.json or an index.html with slide-class sections.
   */
  detect: (dir) => {
    // Check for slides.json metadata file
    const metaPath = path.join(dir, 'slides.json');
    if (fs.existsSync(metaPath)) return true;

    // Check for index.html containing slide sections
    const htmlPath = path.join(dir, 'index.html');
    if (fs.existsSync(htmlPath)) {
      try {
        const content = fs.readFileSync(htmlPath, 'utf-8');
        return content.includes('class="slide"') || content.includes("class='slide'");
      } catch { return false; }
    }

    return false;
  },
};
