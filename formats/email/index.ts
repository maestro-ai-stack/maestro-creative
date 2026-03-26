import type { FormatModule } from '../../types/format';
import { newEmail } from './commands';

const email: FormatModule = {
  name: 'email',
  commands: {
    new: newEmail,
  },
  detect: (meta: Record<string, unknown>) => meta && meta.format === 'email',
};

export default email;
