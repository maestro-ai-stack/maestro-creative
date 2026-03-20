import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

interface TitleCardProps {
  brandName: string;
  index: number;
  total: number;
}

export const TitleCard: React.FC<TitleCardProps> = ({ brandName, index, total }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideIn = spring({ frame, fps, from: -50, to: 0, config: { damping: 12, mass: 0.5 } });
  const opacity = interpolate(frame, [0, 8, 22, 30], [0, 1, 1, 0], { extrapolateRight: 'clamp' });

  const displayName = brandName
    .split('-')
    .map((w: string) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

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
          transform: `translateY(${slideIn}px)`,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 16,
            color: '#555',
            letterSpacing: '0.15em',
            marginBottom: 12,
          }}
        >
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </div>
        <div
          style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 64,
            fontWeight: 700,
            color: '#fff',
            letterSpacing: '0.03em',
          }}
        >
          {displayName}
        </div>
      </div>
    </AbsoluteFill>
  );
};
