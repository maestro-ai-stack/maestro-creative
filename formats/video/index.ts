import fs from 'node:fs';
import path from 'node:path';
import type { FormatModule } from '../../types/format';

const video: FormatModule = {
  name: 'video',
  commands: {
    new: require('./commands').newVideo,
    render: require('./commands').renderVideo,
    preview: require('./commands').previewVideo,
    showcase: require('./commands').showcaseVideo,
    'gen-hero': require('./ai-commands').genHero,
    'gen-animate': require('./ai-commands').genAnimate,
  },
  detect: (meta: Record<string, unknown>): boolean => {
    if (meta && meta.format === 'video') return true;
    const cwd = process.cwd();
    if (fs.existsSync(path.join(cwd, 'remotion.config.ts'))) return true;
    try {
      const pkg = JSON.parse(fs.readFileSync(path.join(cwd, 'package.json'), 'utf-8'));
      const deps: Record<string, string> = { ...pkg.dependencies, ...pkg.devDependencies };
      return !!deps.remotion;
    } catch {
      return false;
    }
  },
};

export default video;
