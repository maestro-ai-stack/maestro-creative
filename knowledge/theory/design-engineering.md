# Design Engineering

Systematic approaches to turning aesthetic decisions into maintainable, scalable code.

## Atomic Design (Brad Frost)

Five levels of abstraction:

| Level | Name | Examples | CSS/Code Equivalent |
|-------|------|---------|-------------------|
| 1 | **Atoms** | Button, input, label, icon | Base components, CSS custom properties |
| 2 | **Molecules** | Search bar (input + button), card header | Composed components |
| 3 | **Organisms** | Navigation bar, hero section, footer | Layout sections |
| 4 | **Templates** | Page layouts (content slots empty) | Page templates, `.njk` layouts |
| 5 | **Pages** | Filled templates with real content | Final rendered pages |

### Practical Rules
- Atoms should have NO knowledge of their context (no margin, no positioning)
- Molecules compose atoms and add spatial relationships
- Organisms can contain business logic; atoms/molecules should not
- Templates define the choreography; pages fill in the data

## Design Tokens

### What They Are
Named values that represent design decisions. Not CSS variables — tokens are platform-agnostic.

### Token Tiers

```
┌─────────────────────────────────┐
│  Global Tokens (primitives)      │  color-blue-500: #3B82F6
│  ↓ referenced by                 │  space-4: 16px
├─────────────────────────────────┤
│  Alias Tokens (semantic)         │  color-primary: {color-blue-500}
│  ↓ referenced by                 │  space-component-padding: {space-4}
├─────────────────────────────────┤
│  Component Tokens (specific)     │  button-background: {color-primary}
│                                  │  card-padding: {space-component-padding}
└─────────────────────────────────┘
```

### W3C Design Tokens Format (DTCG)
```json
{
  "color": {
    "primary": {
      "$value": "#3B82F6",
      "$type": "color",
      "$description": "Primary brand color"
    }
  },
  "space": {
    "md": {
      "$value": "16px",
      "$type": "dimension"
    }
  }
}
```

### Token Types (W3C Spec)
| Type | Purpose | Example |
|------|---------|---------|
| `color` | Any color value | `#3B82F6`, `oklch(0.65 0.22 250)` |
| `dimension` | Size/space | `16px`, `1.5rem` |
| `fontFamily` | Font stack | `"Inter", sans-serif` |
| `fontWeight` | Weight | `600` |
| `duration` | Animation timing | `200ms` |
| `cubicBezier` | Easing | `[0.16, 1, 0.3, 1]` |
| `shadow` | Box/text shadow | `{ offsetX, offsetY, blur, spread, color }` |
| `border` | Border shorthand | `{ width, style, color }` |
| `gradient` | Gradient definition | Linear/radial with stops |
| `typography` | Composite type | `{ fontFamily, fontSize, fontWeight, lineHeight, letterSpacing }` |

## CSS Custom Properties Architecture

### The Contract Pattern
```css
/* Theme contract — MUST be implemented by every theme */
:root {
  /* Colors (required) */
  --color-paper: ;
  --color-ink: ;
  --color-ink-light: ;
  --color-accent: ;
  --color-accent-secondary: ;
  --color-rule: ;

  /* Typography (required) */
  --font-heading: ;
  --font-body: ;
  --font-label: ;

  /* Spacing (required) */
  --space-xs: ;
  --space-sm: ;
  --space-md: ;
  --space-lg: ;
  --space-xl: ;
}

/* Art style implementation */
[data-style="art-deco"] {
  --color-paper: #1A1A2E;
  --color-ink: #E8E4D9;
  --color-accent: #C9A84C;
  --font-heading: "Poiret One", serif;
  --font-body: "Libre Baskerville", serif;
  --space-md: 16px;
}
```

### Cascading Override Pattern
```css
/* Base → Theme → Style → Component → Instance */
:root { --radius: 4px; }                    /* base default */
[data-theme="rounded"] { --radius: 12px; }  /* theme override */
[data-style="brutalism"] { --radius: 0; }   /* style override */
.card { --radius: 8px; }                     /* component override */
.card--pill { --radius: 999px; }             /* instance override */
```

## Systematic Spacing

### The 8pt Grid
- Base unit: 8px. All spacing is a multiple: 8, 16, 24, 32, 40, 48, 56, 64
- Why 8? Divides evenly by 2 and 4. Maps cleanly to most screen densities (1x, 1.5x, 2x, 3x)
- Sub-grid: 4px for fine adjustments (icon padding, border width)

### T-Shirt Sizing
```css
:root {
  --space-3xs: 2px;   /* hairline */
  --space-2xs: 4px;   /* sub-grid */
  --space-xs:  8px;   /* tight */
  --space-sm:  12px;  /* compact */
  --space-md:  16px;  /* standard */
  --space-lg:  24px;  /* relaxed */
  --space-xl:  32px;  /* generous */
  --space-2xl: 48px;  /* section gap */
  --space-3xl: 64px;  /* page section */
  --space-4xl: 96px;  /* dramatic */
}
```

### Fluid Spacing
```css
/* Spacing that breathes with viewport */
:root {
  --space-md: clamp(12px, 1vw + 8px, 20px);
  --space-lg: clamp(20px, 2vw + 12px, 36px);
  --space-xl: clamp(32px, 3vw + 16px, 56px);
}
```

## Component API Design

### Props as Design Decisions
```tsx
// ❌ Bad: too many low-level props
<Button color="#3B82F6" hoverColor="#2563EB" fontSize={14} padding="8px 16px" />

// ✅ Good: semantic design decisions
<Button variant="primary" size="md" />
```

### The Variant Pattern
```css
/* Size variants */
.btn--sm { --btn-h: 32px; --btn-px: 12px; --btn-fs: 13px; }
.btn--md { --btn-h: 40px; --btn-px: 16px; --btn-fs: 14px; }
.btn--lg { --btn-h: 48px; --btn-px: 24px; --btn-fs: 16px; }

/* Visual variants */
.btn--primary { --btn-bg: var(--color-accent); --btn-fg: var(--color-paper); }
.btn--ghost   { --btn-bg: transparent; --btn-fg: var(--color-ink); }
.btn--outline { --btn-bg: transparent; --btn-fg: var(--color-accent); border: 1px solid; }
```

### Compound Components
Instead of mega-props, compose:
```html
<!-- ❌ Bad: God component -->
<Card title="..." subtitle="..." image="..." badge="..." actions="..." />

<!-- ✅ Good: Compound composition -->
<Card>
  <Card.Image src="..." />
  <Card.Body>
    <Card.Title>...</Card.Title>
    <Card.Text>...</Card.Text>
  </Card.Body>
  <Card.Actions>...</Card.Actions>
</Card>
```

## Theming Architecture

### Multi-Layer Theming
```css
/* Layer 1: Color mode (light/dark) */
@media (prefers-color-scheme: dark) {
  :root { --color-paper: #0D0F18; --color-ink: #E8E4D9; }
}

/* Layer 2: Art style */
[data-style="cyberpunk"] {
  --color-accent: #FF6B35;
  --font-heading: "Orbitron", sans-serif;
}

/* Layer 3: Brand override */
[data-brand="shiyu"] {
  --color-accent: #C9A84C;
  --brand-zh: "时宇";
}
```

### Theme Switching (runtime)
```javascript
// Set theme via data attribute
document.documentElement.dataset.style = 'art-deco';
document.documentElement.dataset.colorMode = 'dark';

// Read computed values
const accent = getComputedStyle(document.documentElement)
  .getPropertyValue('--color-accent');
```

## Design System Metrics

| Metric | What It Measures | Target |
|--------|-----------------|--------|
| **Adoption** | % of components from system vs. custom | >80% |
| **Consistency** | Visual deviation across pages | <5% variance |
| **Token coverage** | % of hardcoded values vs. tokens | >90% tokens |
| **Accessibility** | WCAG AA+ compliance | 100% |
| **Performance** | CSS size, render time | <50KB CSS, <100ms FCP |

## Design Systems at Scale

| System | Philosophy | Strength | Weakness |
|--------|-----------|----------|----------|
| **Material Design** (Google) | Science of surfaces | Comprehensive, well-documented | Looks "Googley", hard to customize |
| **Human Interface** (Apple) | Clarity, deference, depth | Platform-native feel | Apple-only, less flexible |
| **Fluent** (Microsoft) | Light, depth, motion, material, scale | Multi-platform tokens | Complex, sometimes inconsistent |
| **Carbon** (IBM) | Purposeful, expressive | Excellent accessibility | Enterprise-heavy |
| **Polaris** (Shopify) | Merchant-first | Great component docs | Commerce-specific |
| **Ant Design** (Alibaba) | Enterprise information products | CJK-first, comprehensive | Opinionated look |

## Design-to-Code Pipeline

```
Design Tool (Figma/Sketch)
  ↓ export tokens
Tokens Studio (Figma plugin)
  ↓ JSON tokens
Style Dictionary (transform)
  ↓ platform-specific output
CSS Variables + JSON + iOS + Android
  ↓ consumed by
Components (React/Vue/Svelte/HTML)
  ↓ composed into
Pages/Templates
  ↓ rendered to
Output (Web, PDF, Video, Print)
```

### maestro-creative Pipeline
```
Art Style (YAML frontmatter + CSS variables)
  ↓ loaded by
core/style-loader.js
  ↓ injected into
Format template (web/slides/handbook/infographic/poster)
  ↓ built by
Format build system (Vite/Eleventy/Puppeteer)
  ↓ output
HTML/PDF/MP4/GIF
```

## Anti-Patterns

- Tokens without adoption → unused abstraction layer
- One-off overrides that bypass the system → token sprawl
- Theme contract with optional fields → inconsistent implementations
- Component that does everything → unmaintainable, untestable
- Design system as constraint → creativity killer. System should enable, not restrict
- Premature abstraction → making everything a token before patterns emerge
