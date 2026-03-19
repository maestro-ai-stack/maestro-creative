# Cosmic Visualization Patterns

Reference for generating cosmic/space-themed visual elements in CSS/SVG.

## 1. Cosmic Web (Large-Scale Structure)

The observable universe's large-scale structure resembles a neural network:
- **Filaments**: Thread-like structures of galaxy clusters, spanning 50-80 Mpc (megaparsecs)
- **Nodes**: Dense galaxy clusters at filament intersections (like neurons)
- **Voids**: Empty regions between filaments, occupying ~80% of volume
- Visual reference: Millennium Simulation, Illustris TNG

### SVG Implementation
- Scatter 40-80 node points (varying sizes: 1-4px)
- Connect nearby nodes with thin lines (stroke: 0.3-0.5px, opacity: 0.05-0.15)
- Use Delaunay triangulation or proximity-based connections (connect if distance < threshold)
- Larger nodes = galaxy clusters (gold accent), smaller = individual galaxies (white/blue)
- Add subtle radial glow behind major nodes

### CSS-Only Approximation
```css
/* Filament lines via repeating linear gradients at various angles */
background:
  repeating-linear-gradient(32deg, transparent, transparent 80px, rgba(212,168,76,0.03) 80px, transparent 81px),
  repeating-linear-gradient(148deg, transparent, transparent 120px, rgba(107,142,193,0.02) 120px, transparent 121px),
  repeating-linear-gradient(75deg, transparent, transparent 95px, rgba(232,228,220,0.02) 95px, transparent 96px);
```

## 2. CMB (Cosmic Microwave Background)

The oldest light in the universe — temperature fluctuations at 380,000 years after Big Bang.
- Characteristic pattern: mottled/stippled texture, warm and cool regions
- Color map: traditionally blue (cool, ~2.7249K) to red (warm, ~2.7251K)
- ΔT ≈ ±200 μK — extremely subtle variations

### CSS Implementation
```css
/* CMB-like texture via layered radial gradients with noise-like distribution */
.cmb-texture {
  background:
    radial-gradient(ellipse at 20% 30%, rgba(212,168,76,0.06) 0%, transparent 40%),
    radial-gradient(ellipse at 70% 20%, rgba(107,142,193,0.05) 0%, transparent 35%),
    radial-gradient(ellipse at 40% 70%, rgba(212,168,76,0.04) 0%, transparent 45%),
    radial-gradient(ellipse at 80% 60%, rgba(107,142,193,0.06) 0%, transparent 30%),
    radial-gradient(ellipse at 15% 80%, rgba(212,168,76,0.03) 0%, transparent 50%);
  /* Layer many more for denser CMB effect */
}
```

## 3. Galaxy Distribution / Neural Network Pattern

The cosmic web metaphor works because:
- Galaxy clusters = neurons (bright nodes)
- Filaments = axons (connecting threads)
- Voids = synaptic gaps
- Information flow = gravitational influence

### SVG Pattern Template
```svg
<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <!-- Nodes: scatter with varying radius -->
  <circle cx="120" cy="80" r="2.5" fill="rgba(212,168,76,0.6)"/>
  <circle cx="340" cy="150" r="1.5" fill="rgba(232,228,220,0.4)"/>
  <!-- ... 40-80 nodes -->

  <!-- Filaments: connect nearby nodes -->
  <line x1="120" y1="80" x2="340" y2="150" stroke="rgba(232,228,220,0.06)" stroke-width="0.5"/>
  <!-- ... proximity-based connections -->

  <!-- Major cluster glow -->
  <circle cx="120" cy="80" r="15" fill="radial-gradient(...)"/>
</svg>
```

## 4. Concentric Epoch Rings

Expanding rings from a central point representing time epochs.
- Each ring = a cosmic era
- Color coding: gold (energy events), blue-white (stellar), teal (life), white (human)
- Slight rotation per ring for dynamism
- Dashed outer ring = unknown future

## 5. Starfield Layers

Three-layer parallax starfield:
- Layer 1: Fine dust (0.4-0.8px, low opacity)
- Layer 2: Medium stars (0.8-1.2px, medium opacity, include gold/blue accents)
- Layer 3: Bright stars (1.2-1.8px, high opacity, with glow on key stars)

Implementation: CSS radial-gradient per star (no images needed).

## Usage in Templates

These patterns are composable:
- **Poster**: Cosmic web as full background + epoch rings as focal point + data overlay
- **Web hero**: Animated starfield + cosmic web SVG with hover interactions
- **Slides cover**: CMB texture as subtle background
- **Generative art**: Algorithmic cosmic web via Delaunay triangulation in p5.js
- **Brand pattern**: Tileable cosmic web segment

## Color Tokens for Cosmic Themes

| Token | Value | Use |
|-------|-------|-----|
| Deep space | `#0A0E1A` | Background |
| Starlight | `#E8E4DC` | Primary text, bright stars |
| Nebula blue | `#6B8EC1` | Cool accents, distant stars |
| Cosmic gold | `#D4A84C` | Warm accents, energy, Big Bang |
| Life teal | `#5AB4A0` | Life-related epochs |
| Void | `#2A3050` | Rules, borders, subtle structure |
| CMB warm | `rgba(212,168,76,0.04)` | Background warm patches |
| CMB cool | `rgba(107,142,193,0.03)` | Background cool patches |
