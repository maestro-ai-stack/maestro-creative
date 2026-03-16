# Typography Rules for Print Handbooks

## Type Scale — Perfect Fourth (1.333 ratio)
| Role       | Size  | Usage                        |
|------------|-------|------------------------------|
| Caption    | 8pt   | Photo credits, footnotes     |
| Body       | 11pt  | Main text (ZH), 10pt (EN)   |
| Subsection | 14pt  | H3 within pages              |
| Section    | 18pt  | H2 page titles               |
| Chapter    | 24pt  | Chapter openers              |
| Hero       | 36pt  | Cover, full-bleed titles     |

## CJK Body Text
- Size: 10.5–11pt
- Line-height: 1.85–2.0 (wider for dense hanzi)
- `text-justify: inter-ideograph`
- `line-break: strict` — no period at line start
- `hanging-punctuation: first last allow-end` — punctuation outside margin
- `text-autospace: ideograph-alpha` — auto space between CJK and Latin

## English Body Text
- Size: 9–9.5pt
- Line-height: 1.6–1.7
- Use italic for secondary/descriptive text
- Never bold body text; use weight contrast in headings only

## Bilingual Ratio
- Optimal ZH/EN size ratio: 0.91 (11pt ZH / 10pt EN)
- ZH always primary (larger), EN secondary (smaller, lighter weight)

## Font Pairing
- Serif ZH (Noto Serif SC) + Serif EN (EB Garamond) + Sans labels (Futura)
- NEVER mix sans-serif into body text
- Labels, page numbers, meta info → sans-serif OK

## Special Effects
- **Drop caps**: `initial-letter: 3` — Chromium-only, safe for Puppeteer PDF
- **Vertical text**: `writing-mode: vertical-rl` — accent elements ONLY, not body
- **Tate-chu-yoko**: `text-combine-upright: digits 2` — keep 2-digit numbers horizontal in vertical text
