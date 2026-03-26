import type { FormatModule } from '../../types/format';

const logo: FormatModule = {
  name: 'logo',
  commands: {
    gen: require('./commands').genLogo,
    'from-image': require('./commands').fromImage,
  },
  detect: (meta: Record<string, unknown>) => meta && meta.format === 'logo',
};

export default logo;
