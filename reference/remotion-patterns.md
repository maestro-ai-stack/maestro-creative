# Remotion Composition Patterns

> Quick reference for programmatic video in Remotion. All animation MUST use `useCurrentFrame()` — CSS transitions/animations are forbidden.

---

## 1. Core Rule: No CSS Animations

```
FORBIDDEN: transition, animation, @keyframes, CSS transform transitions
REQUIRED:  useCurrentFrame() + interpolate() for ALL motion
```

Remotion renders frame-by-frame. CSS animations run on wall-clock time and produce incorrect output.

---

## 2. Typewriter Effect

```tsx
import { useCurrentFrame, interpolate } from 'remotion';

const Typewriter: React.FC<{ text: string; charsPerSecond?: number }> = ({
  text, charsPerSecond = 20,
}) => {
  const frame = useCurrentFrame();
  const charsPerFrame = charsPerSecond / 30; // assumes 30fps
  const visibleChars = Math.floor(frame * charsPerFrame);
  return <span>{text.slice(0, visibleChars)}</span>;
};
```

For cursor blink: `opacity: Math.floor(frame / 15) % 2 === 0 ? 1 : 0`

---

## 3. Spring Physics

```tsx
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

const value = spring({ frame, fps, config: { damping: 12, mass: 0.5, stiffness: 100 } });
```

### Presets

| Name | damping | mass | stiffness | Feel |
|------|---------|------|-----------|------|
| smooth | 20 | 1 | 100 | Gentle ease-out |
| snappy | 12 | 0.5 | 200 | Quick settle |
| bouncy | 8 | 0.8 | 150 | Visible overshoot |
| heavy | 30 | 2 | 80 | Slow, weighty |

`spring()` returns 0→1 (approximately). Use `interpolate(value, [0, 1], [startVal, endVal])`.

---

## 4. 3D Perspective Transforms

```tsx
const rotateX = interpolate(frame, [0, 30], [15, 0], { extrapolateRight: 'clamp' });
const rotateY = interpolate(frame, [0, 30], [-10, 0], { extrapolateRight: 'clamp' });

<div style={{
  perspective: 1000,
  transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
  transformStyle: 'preserve-3d',
}}>
```

Gotcha: `perspective` goes on the **parent** or the same element with `perspective()` in transform.

---

## 5. Staggered Content Reveal

```tsx
const items = ['A', 'B', 'C', 'D'];
const STAGGER_DELAY = 5; // frames between each item

{items.map((item, i) => {
  const delay = i * STAGGER_DELAY;
  const opacity = interpolate(frame, [delay, delay + 15], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const y = interpolate(frame, [delay, delay + 15], [20, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return <div style={{ opacity, transform: `translateY(${y}px)` }}>{item}</div>;
})}
```

---

## 6. Sequence Composition

| Component | Purpose | Key Prop |
|-----------|---------|----------|
| `<Sequence>` | Offset child's frame=0 to a later time | `from`, `durationInFrames` |
| `<Series>` | Play children back-to-back automatically | `<Series.Sequence>` children |
| `premountFor` | Pre-render before visible (data loading) | frames before `from` |

```tsx
<Series>
  <Series.Sequence durationInFrames={60}><Intro /></Series.Sequence>
  <Series.Sequence durationInFrames={90}><MainContent /></Series.Sequence>
  <Series.Sequence durationInFrames={30}><Outro /></Series.Sequence>
</Series>
```

Gotcha: `useCurrentFrame()` inside a `<Sequence>` returns **local** frame (starts at 0).

---

## 7. @remotion/three Integration

| Concern | Rule |
|---------|------|
| Frame source | `useCurrentFrame()` from `remotion`, never `useFrame` from R3F |
| Layout | `layout="none"` on `<ThreeCanvas>` — canvas does not participate in DOM layout |
| Color space | `linear` prop on ThreeCanvas for correct color |
| Postprocessing | `@react-three/postprocessing` works, drive uniforms with frame |
| Concurrency | Set `concurrency: 1` in render config — GPU renders are not parallelizable |

---

## 8. @remotion/google-fonts

```tsx
import { loadFont } from '@remotion/google-fonts/NotoSerifSC';
const { fontFamily } = loadFont();

// Use in style
<div style={{ fontFamily }}>中文文本</div>
```

---

## 9. Gotchas

| Trap | Fix |
|------|-----|
| CSS `transition` used | Remove. Use `interpolate()` driven by frame. |
| `useFrame` from R3F | Replace with `useCurrentFrame()` from `remotion`. |
| `extrapolateRight` not set | Values keep growing. Add `'clamp'` to bound output. |
| Spring overshoots past 1 | Expected for low damping. Clamp if needed: `Math.min(value, 1)`. |
| Audio sync drift | Use `useCurrentFrame() / fps` for time, not `Date.now()`. |
| Sequence frame confusion | `useCurrentFrame()` is local inside `<Sequence>`. |

Easing: `import { Easing } from 'remotion'` — `Easing.bezier(0.25, 0.1, 0.25, 1)` passed as `easing` option to `interpolate()`.
