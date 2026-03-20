import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const OpeningTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, from: 0.8, to: 1, config: { damping: 15, mass: 0.4 } });
  const opacity = interpolate(frame, [0, 15, 75, 90], [0, 1, 1, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0a0a0a',
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          fontFamily: "'EB Garamond', serif",
          fontSize: 84,
          fontWeight: 700,
          color: '#ffffff',
          letterSpacing: '0.04em',
          textAlign: 'center',
        }}
      >
        maestro-creative
      </div>
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 24,
          color: '#666',
          marginTop: 20,
          letterSpacing: '0.1em',
        }}
      >
        18 STYLES × 9 FORMATS
      </div>
    </AbsoluteFill>
  );
};
