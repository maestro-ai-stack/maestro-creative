import { AbsoluteFill, OffthreadVideo, useCurrentFrame, interpolate } from 'remotion';

interface BrandClipProps {
  src: string;
  brandName: string;
  formatName: string;
}

export const BrandClip: React.FC<BrandClipProps> = ({ src, brandName, formatName }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 5, 25, 30], [0, 1, 1, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0a0a0a', opacity }}>
      <OffthreadVideo
        src={src}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
      />
      {/* Caption bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          gap: 16,
        }}
      >
        <div
          style={{
            background: 'rgba(0,0,0,0.7)',
            padding: '8px 24px',
            borderRadius: 4,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 18,
            color: '#ccc',
            letterSpacing: '0.05em',
          }}
        >
          {brandName} · {formatName}
        </div>
      </div>
    </AbsoluteFill>
  );
};
