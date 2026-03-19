/**
 * video/templates.js — String builders for Remotion project scaffold files.
 */

/**
 * Build package.json with Remotion + React Three Fiber dependencies.
 * @param {string} projectName
 * @returns {string}
 */
function buildPackageJson(projectName) {
  const pkg = {
    name: projectName,
    version: '1.0.0',
    private: true,
    scripts: {
      studio: 'remotion studio',
      render: 'remotion render BrandIntro out.mp4',
      build: 'remotion render BrandIntro out.mp4',
    },
    dependencies: {
      react: '^18.3.1',
      'react-dom': '^18.3.1',
      remotion: '^4.0.0',
      '@remotion/cli': '^4.0.0',
      '@remotion/three': '^4.0.0',
      '@remotion/google-fonts': '^4.0.0',
      three: '^0.170.0',
      '@react-three/fiber': '^8.17.0',
      zod: '^3.23.0',
    },
    devDependencies: {
      typescript: '^5.6.0',
      '@types/react': '^18.3.0',
      '@types/three': '^0.170.0',
    },
  };
  return JSON.stringify(pkg, null, 2) + '\n';
}

/**
 * Build Root.tsx — Composition registry with Folder.
 * @param {Array<{id: string, component: string, durationInFrames: number, width: number, height: number}>} compositions
 * @returns {string}
 */
function buildRootTsx(compositions) {
  const imports = compositions.map(c => `import { ${c.component} } from './${c.component}';`).join('\n');
  const comps = compositions.map(c =>
    `      <Composition\n` +
    `        id="${c.id}"\n` +
    `        component={${c.component}}\n` +
    `        durationInFrames={${c.durationInFrames}}\n` +
    `        fps={30}\n` +
    `        width={${c.width}}\n` +
    `        height={${c.height}}\n` +
    `      />`
  ).join('\n');

  return `import { Composition, Folder } from 'remotion';
${imports}

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Brand">
${comps}
    </Folder>
  );
};
`;
}

/**
 * Build BrandIntro.tsx — Brand intro composition with spring animations.
 * @param {{ style: object, title: string, titleZh: string }} opts
 * @returns {string}
 */
function buildBrandIntroTsx({ style, title, titleZh }) {
  const safeTitle = title.replace(/'/g, "\\'");
  const safeTitleZh = (titleZh || '').replace(/'/g, "\\'");

  return `import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { tokens } from './tokens';

/**
 * BrandIntro — Animated brand introduction composition.
 * Style: ${style.name}
 */
export const BrandIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Spring-driven entrance animation
  const titleScale = spring({ frame, fps, from: 0, to: 1, config: { damping: 12, mass: 0.5 } });
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [20, 45], [0, 1], { extrapolateRight: 'clamp' });

  // Exit animation (last 30 frames)
  const exitOpacity = interpolate(frame, [120, 150], [1, 0], { extrapolateLeft: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: tokens.bg }}>
      {/* 3D background element */}
      <ThreeCanvas
        orthographic={false}
        width={width}
        height={height}
        style={{ position: 'absolute', top: 0, left: 0 }}
        camera={{ position: [0, 0, 5], fov: 50 }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <mesh rotation={[frame * 0.005, frame * 0.008, 0]}>
          <icosahedronGeometry args={[1.5, 1]} />
          <meshStandardMaterial color={tokens.accent} wireframe transparent opacity={0.3} />
        </mesh>
      </ThreeCanvas>

      {/* Title overlay */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          opacity: exitOpacity,
        }}
      >
        <div
          style={{
            transform: \`scale(\${titleScale})\`,
            opacity: titleOpacity,
            fontFamily: tokens.fontDisplay,
            fontSize: 72,
            fontWeight: 700,
            color: tokens.text,
            textAlign: 'center',
            letterSpacing: '0.02em',
          }}
        >
          {'${safeTitle}'}
        </div>
        ${safeTitleZh ? `<div
          style={{
            opacity: subtitleOpacity,
            fontFamily: tokens.fontCJK,
            fontSize: 48,
            color: tokens.textSecondary,
            textAlign: 'center',
            marginTop: 16,
          }}
        >
          {'${safeTitleZh}'}
        </div>` : `{/* No CJK subtitle */}`}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
`;
}

/**
 * Build tokens.ts — Convert art style CSS variables to TypeScript constants.
 * @param {{ style: object, cssVars: string }} opts
 * @returns {string}
 */
function buildTokensTs({ style, cssVars }) {
  // Extract key color values from cssVars string
  const extract = (varName, fallback) => {
    const match = cssVars.match(new RegExp(`${varName}:\\s*([^;]+);`));
    return match ? match[1].trim() : fallback;
  };

  const bg = extract('--color-bg', '#0a0a0a');
  const text = extract('--color-text', '#ffffff');
  const accent = extract('--color-accent', '#e63946');
  const secondary = extract('--color-secondary', '#999999');
  const fontDisplay = extract('--font-display', "'EB Garamond', serif");
  const fontCJK = extract('--font-cjk', "'Noto Serif SC', serif");

  return `/**
 * Design tokens derived from art style: ${style.name}
 * Auto-generated — edit the style definition to change values.
 */
export const tokens = {
  // Colors
  bg: '${bg}',
  text: '${text}',
  textSecondary: '${secondary}',
  accent: '${accent}',

  // Typography
  fontDisplay: "${fontDisplay}",
  fontCJK: "${fontCJK}",
  fontMono: "'JetBrains Mono', monospace",

  // Animation
  springDamping: 12,
  springMass: 0.5,
  fps: 30,

  // Canvas
  width: 1920,
  height: 1080,
} as const;
`;
}

/**
 * Build remotion.config.ts
 * @returns {string}
 */
function buildRemotionConfig() {
  return `import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
`;
}

/**
 * Build tsconfig.json for Remotion projects.
 * @returns {string}
 */
function buildTsConfig() {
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

module.exports = {
  buildPackageJson,
  buildRootTsx,
  buildBrandIntroTsx,
  buildTokensTs,
  buildRemotionConfig,
  buildTsConfig,
};
