const fs = require('node:fs');
const path = require('node:path');

module.exports = {
  name: 'video',
  commands: {
    new: require('./commands').newVideo,
    render: require('./commands').renderVideo,
    preview: require('./commands').previewVideo,
    'gen-hero': require('./ai-commands').genHero,
    'gen-animate': require('./ai-commands').genAnimate,
  },
  /**
   * Detect if a directory is a Remotion video project.
   * Checks for remotion.config.ts or remotion in package.json dependencies.
   */
  detect: (meta) => {
    if (meta && meta.format === 'video') return true;
    const cwd = process.cwd();
    if (fs.existsSync(path.join(cwd, 'remotion.config.ts'))) return true;
    try {
      const pkg = JSON.parse(fs.readFileSync(path.join(cwd, 'package.json'), 'utf-8'));
      const deps = { ...pkg.dependencies, ...pkg.devDependencies };
      return !!deps.remotion;
    } catch {
      return false;
    }
  },
};
