/**
 * video/showcase-templates.ts — String builders for Showcase Remotion project.
 */
import type { ShowcaseManifest } from './showcase/types';

/**
 * Build package.json for showcase Remotion project.
 */
export function buildShowcasePackageJson(): string {
  const pkg = {
    name: 'maestro-creative-showcase',
    version: '1.0.0',
    private: true,
    scripts: {
      studio: 'remotion studio',
      render: 'remotion render Showcase showcase.mp4',
    },
    dependencies: {
      react: '^18.3.1',
      'react-dom': '^18.3.1',
      remotion: '^4.0.0',
      '@remotion/cli': '^4.0.0',
      '@remotion/media-utils': '^4.0.0',
      zod: '^3.23.0',
    },
    devDependencies: {
      typescript: '^5.6.0',
      '@types/react': '^18.3.0',
    },
  };
  return JSON.stringify(pkg, null, 2) + '\n';
}

/**
 * Build Root.tsx that imports and registers the Showcase composition.
 */
export function buildShowcaseRootTsx(manifest: ShowcaseManifest): string {
  // Calculate total frames: opening(90) + brands*(titleCard(30) + clips*30) + endcard(90)
  let totalFrames = 90; // opening
  for (const brand of manifest.brands) {
    const clipCount = Math.min(manifest.clips.filter(c => c.brand === brand).length, 2);
    totalFrames += 30 + clipCount * 30; // title + clips
  }
  totalFrames += 90; // end card

  // Build brand groups data
  const brandGroups = manifest.brands.map(brand => {
    const clips = manifest.clips
      .filter(c => c.brand === brand)
      .map(c => ({ file: c.file, format: c.format }));
    return { brand, clips };
  });

  return `import { Composition } from 'remotion';
import { ShowcaseComposition } from './showcase/ShowcaseComposition';

const brands = ${JSON.stringify(brandGroups, null, 2)};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Showcase"
      component={ShowcaseComposition}
      durationInFrames={${totalFrames}}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ brands }}
    />
  );
};
`;
}

/**
 * Build remotion.config.ts for showcase project.
 */
export function buildShowcaseRemotionConfig(): string {
  return `import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
`;
}

/**
 * Build tsconfig.json for showcase project.
 */
export function buildShowcaseTsConfig(): string {
  const config = {
    compilerOptions: {
      target: 'ES2022',
      module: 'commonjs',
      jsx: 'react-jsx',
      strict: true,
      esModuleInterop: true,
      skipLibCheck: true,
      forceConsistentCasingInFileNames: true,
      moduleResolution: 'node',
      outDir: './dist',
      rootDir: './src',
    },
    include: ['src/**/*', 'remotion.config.ts'],
  };
  return JSON.stringify(config, null, 2) + '\n';
}
