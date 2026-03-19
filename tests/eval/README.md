# Eval — A/B Evaluation Framework

Measures whether maestro-creative skills produce better output than prompting without them.

## How it works

Each scenario has:
- A **prompt** (identical for both modes)
- **Criteria** — regex checks on the generated HTML/CSS/TSX files
- **Weights** — higher weight = more important criterion

Checks are deterministic: same output always gets same score.

## Usage

```bash
cd ~/maestro/projects/maestro-creative

# List available scenarios
node tests/eval/run-eval.js --list

# A: Generate WITH skill, then score
node tests/eval/run-eval.js --scenario web-landing --mode with_skill

# B: Print prompt for manual generation (baseline)
node tests/eval/run-eval.js --scenario web-landing --mode without_skill --output /tmp/eval-baseline

# After manually generating baseline output, score it
node tests/eval/run-eval.js --scenario web-landing --check /tmp/eval-baseline
```

## Scenarios

| ID | Format | Style | Max Score | What it tests |
|----|--------|-------|-----------|---------------|
| `web-landing` | web | art-nouveau | 14 | Anti-slop, tokens, CJK, responsive |
| `brand-guidelines` | doc | ink-wash | 14 | Print-ready, A4, swatches, dual-mode CSS |
| `remotion-video` | video | ink-wash | 12 | Remotion idioms, no CSS animation, tokens |

## Adding a new scenario

1. Add entry to `eval-config.js` SCENARIOS array
2. Define criteria with `type` (html-present, css-absent, tsx-present, etc.) and `pattern` (RegExp)
3. Map CLI command in `run-eval.js` FORMAT_COMMANDS if new format

## Interpreting scores

- **>= 70%**: Pass (exit code 0)
- **< 70%**: Fail (exit code 1)
- Compare with_skill vs without_skill scores to measure skill impact

## Criterion types

| Type | Corpus | Pass condition |
|------|--------|----------------|
| `html-present` | All .html files | Pattern found |
| `html-absent` | All .html files | Pattern NOT found |
| `css-present` | All CSS (inline + .css) | Pattern found |
| `css-absent` | All CSS (inline + .css) | Pattern NOT found |
| `tsx-present` | All .tsx/.jsx files | Pattern found |
| `tsx-absent` | All .tsx/.jsx files | Pattern NOT found |
