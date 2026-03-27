# Remotion Patterns — Deep Reference

Progressive-load reference for Remotion video production. Read when building compositions, configuring Three.js, or choosing codecs.

## TSX Composition Templates

### Basic Composition
```tsx
import { useCurrentFrame, useVideoConfig, interpolate, Sequence } from 'remotion';

export const BasicComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();

  // Fade in over first 30 frames
  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Slide from bottom over frames 15-45
  const translateY = interpolate(frame, [15, 45], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{
      width, height,
      backgroundColor: '#000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <h1 style={{
        color: '#fff',
        fontSize: 80,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}>
        Hello World
      </h1>
    </div>
  );
};
```

### Multi-Scene Composition
```tsx
import { Sequence, useCurrentFrame } from 'remotion';

export const MultiScene: React.FC = () => {
  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#000' }}>
      {/* Scene 1: Intro (frames 0-90, 3s at 30fps) */}
      <Sequence from={0} durationInFrames={90}>
        <IntroScene />
      </Sequence>

      {/* Scene 2: Content (frames 60-240, overlaps for crossfade) */}
      <Sequence from={60} durationInFrames={180}>
        <ContentScene />
      </Sequence>

      {/* Scene 3: Outro (frames 210-300) */}
      <Sequence from={210} durationInFrames={90}>
        <OutroScene />
      </Sequence>
    </div>
  );
};
```

### Spring Animation
```tsx
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';

export const SpringExample: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Physics-based spring: natural bounce
  const scale = spring({
    frame,
    fps,
    config: {
      damping: 12,    // Lower = more bounce
      stiffness: 100,  // Higher = faster
      mass: 1,         // Higher = heavier feel
    },
  });

  return (
    <div style={{
      transform: `scale(${scale})`,
      // ...
    }}>
      Bouncy
    </div>
  );
};
```

### Data-Driven Composition
```tsx
interface DataPoint {
  label: string;
  value: number;
}

export const DataDriven: React.FC<{ data: DataPoint[] }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div>
      {data.map((point, i) => {
        // Stagger entrance: each bar enters 10 frames after previous
        const delay = i * 10;
        const barWidth = interpolate(
          frame,
          [delay, delay + 30],
          [0, point.value],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

        return (
          <div key={point.label} style={{
            width: `${barWidth}%`,
            height: 40,
            backgroundColor: '#4CAF50',
            marginBottom: 8,
          }}>
            {point.label}
          </div>
        );
      })}
    </div>
  );
};
```

## Three.js Scene Setup for Remotion

### Basic Three.js Canvas
```tsx
import { ThreeCanvas } from '@remotion/three';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { useRef } from 'react';
import * as THREE from 'three';

export const ThreeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      orthographic={false}
      camera={{ fov: 75, position: [0, 0, 5] }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <RotatingCube frame={frame} />
    </ThreeCanvas>
  );
};

const RotatingCube: React.FC<{ frame: number }> = ({ frame }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const rotation = (frame / 60) * Math.PI * 2; // Full rotation per 2s at 30fps

  return (
    <mesh ref={meshRef} rotation={[rotation * 0.5, rotation, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#e74c3c" />
    </mesh>
  );
};
```

### Memory-Safe Three.js Pattern
```tsx
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// IMPORTANT: Dispose resources to prevent VRAM leaks in long compositions
const DisposableScene: React.FC = () => {
  const geometryRef = useRef<THREE.BufferGeometry | null>(null);
  const materialRef = useRef<THREE.Material | null>(null);

  useEffect(() => {
    return () => {
      // Cleanup on unmount — prevents GPU memory leaks
      geometryRef.current?.dispose();
      materialRef.current?.dispose();
    };
  }, []);

  return (
    <mesh>
      <boxGeometry ref={geometryRef} args={[1, 1, 1]} />
      <meshStandardMaterial ref={materialRef} color="#000" />
    </mesh>
  );
};
```

### Render Config for Three.js
```ts
// remotion.config.ts
import { Config } from '@remotion/cli/config';

// REQUIRED for Three.js headless rendering
Config.setChromiumOpenGlRenderer('angle');

// Increase timeout for complex Three.js scenes
Config.setTimeoutInMilliseconds(60000);
```

## Importing AI-Generated Clips

```tsx
import { OffthreadVideo, Sequence } from 'remotion';

export const WithAIClip: React.FC = () => {
  return (
    <div style={{ width: 1920, height: 1080 }}>
      {/* AI-generated hero clip as background */}
      <OffthreadVideo
        src="file:///path/to/ai-hero.mp4"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />

      {/* Overlay Remotion content on top */}
      <Sequence from={30}>
        <div style={{
          position: 'absolute',
          bottom: 100,
          left: 100,
          color: '#fff',
          fontSize: 60,
        }}>
          Overlay Text
        </div>
      </Sequence>
    </div>
  );
};
```

## Audio Integration

```tsx
import { Audio, Sequence, useCurrentFrame, interpolate } from 'remotion';

export const WithAudio: React.FC = () => {
  const frame = useCurrentFrame();

  // Fade audio in over first second
  const volume = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <>
      <Audio src="file:///path/to/music.mp3" volume={volume} />
      {/* Visual content here */}
    </>
  );
};
```

## Codec Recommendations

### H.264 (libx264) — Default
```bash
# Via Remotion CLI
npx remotion render src/index.ts MyComposition --codec h264 --crf 18

# Quality levels:
# CRF 15-18: High quality, larger file (presentations, portfolio)
# CRF 20-23: Good quality, balanced (social media, web)
# CRF 25-28: Smaller file, visible compression (drafts)
```
- **Pros**: Universal playback, good compression, fast encode
- **Cons**: Lossy, generation loss on re-encode
- **Use**: Final delivery to social, web, clients

### ProRes (prores_ks) — Editing
```bash
npx remotion render src/index.ts MyComposition --codec prores --prores-profile 4444
```
- **Pros**: Near-lossless, no generation loss, alpha channel support (4444)
- **Cons**: 10x file size vs H.264
- **Use**: Editing workflows, compositing, archival

### VP9 (libvpx-vp9) — Web
```bash
npx remotion render src/index.ts MyComposition --codec vp9 --crf 30
```
- **Pros**: Better compression than H.264, open format
- **Cons**: Slower encode, not universal playback (no Safari < 15)
- **Use**: Web embedding where file size matters

## Project Scaffold Structure

```
my-video/
  src/
    index.ts          # Register compositions
    compositions/
      Intro.tsx        # Scene components
      Content.tsx
      Outro.tsx
    components/        # Reusable visual components
    lib/
      animations.ts    # Shared interpolation helpers
      springs.ts       # Spring config presets
  public/
    assets/            # Images, audio, AI clips
  remotion.config.ts   # Render configuration
  package.json
```

## Common Interpolation Patterns

```tsx
import { interpolate, Easing } from 'remotion';

// Ease-out entrance (confident)
const x = interpolate(frame, [0, 30], [-100, 0], {
  easing: Easing.out(Easing.cubic),
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});

// Stagger multiple elements
const items = ['A', 'B', 'C'];
items.forEach((item, i) => {
  const delay = i * 10;
  const opacity = interpolate(frame, [delay, delay + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
});

// Loop animation (continuous rotation)
const rotation = interpolate(frame % 60, [0, 60], [0, 360]);

// Ping-pong (back and forth)
const progress = Math.abs(((frame % 60) / 30) - 1); // 0→1→0 every 2s
```
