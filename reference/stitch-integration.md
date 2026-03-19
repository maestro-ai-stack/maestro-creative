# Stitch Integration Guide

## What is Google Stitch?

AI-native UI design canvas from Google Labs. Generates high-fidelity UI from
text/images via Gemini. Outputs structured design systems (DESIGN.md) that map
directly to maestro-creative style tokens.

## MCP Server

- `stitch-mcp` enables real-time design system access for coding agents
- Install: add to Claude Code MCP config or use `npx stitch-mcp`
- Provides: screen listing, design token extraction, component inspection
- Community fork: `github.com/Kargatharaakash/stitch-mcp` (extra endpoints)

### MCP Config Example

```json
{
  "mcpServers": {
    "stitch": {
      "command": "npx",
      "args": ["stitch-mcp"]
    }
  }
}
```

## Agent Skills (installed at .agents/skills/)

| Skill | Purpose |
|-------|---------|
| `stitch-design` | Prompt enhancement + DESIGN.md synthesis |
| `stitch-loop` | Multi-page website from single prompt |
| `design-md` | Analyze Stitch project → extract design system → DESIGN.md |
| `enhance-prompt` | Vague idea → Stitch-optimized UI prompt |
| `react-components` | Screens → React component system |
| `remotion` | Walkthrough video from Stitch designs |
| `shadcn-ui` | shadcn integration guidance |

## Workflow: Stitch → maestro-creative

Design-first flow. Start in Stitch, extract tokens, generate all formats.

1. Design in Stitch → export DESIGN.md via `design-md` skill
2. Extract color/font tokens from DESIGN.md
3. Create maestro-creative style from tokens:
   ```bash
   creative style export-design-md <slug>
   ```
4. Generate all 11 format outputs with the new style
5. Run QA: `creative qa` to verify token consistency

## Workflow: maestro-creative → Stitch

Style-first flow. Export existing style as DESIGN.md for Stitch consumption.

1. Export style as DESIGN.md:
   ```bash
   creative style export-design-md ink-wash --output DESIGN.md
   ```
2. Import DESIGN.md into Stitch project
3. Generate new screens consistent with the style
4. Iterate in Stitch, re-export to sync changes

## Token Mapping

| DESIGN.md Token | maestro-creative CSS Variable |
|-----------------|-------------------------------|
| `colors.primary` | `--color-accent` |
| `colors.background` | `--color-paper` |
| `colors.text` | `--color-ink` |
| `colors.secondary` | `--color-accent-secondary` |
| `typography.heading.fontFamily` | `--font-heading` |
| `typography.body.fontFamily` | `--font-body` |
| `typography.label.fontFamily` | `--font-label` |
| `spacing.base` | `--spacing-unit` |

## Remotion Integration

The `remotion` skill generates walkthrough videos from Stitch designs.
Combined with maestro-creative's video format:

```bash
# From Stitch designs → Remotion composition
creative video new <dir> --style <stitch-derived-slug> --title "Walkthrough"
creative video render Walkthrough --output walkthrough.mp4
```

## Key Repos

- Skills: `github.com/google-labs-code/stitch-skills`
- MCP: `github.com/davideast/stitch-mcp`
- Community MCP: `github.com/Kargatharaakash/stitch-mcp`
