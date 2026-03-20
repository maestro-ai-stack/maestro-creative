import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, from: 0.9, to: 1, config: { damping: 15, mass: 0.5 } });
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0a0a0a',
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
      }}
    >
      <div style={{ textAlign: 'center', transform: `scale(${scale})` }}>
        <div
          style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 56,
            fontWeight: 700,
            color: '#fff',
            marginBottom: 24,
          }}
        >
          maestro-creative
        </div>
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 20,
            color: '#888',
            letterSpacing: '0.1em',
          }}
        >
          github.com/anthropics/maestro-creative
        </div>
      </div>
    </AbsoluteFill>
  );
};
