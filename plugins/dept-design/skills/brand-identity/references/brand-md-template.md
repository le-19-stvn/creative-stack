# BRAND.md template

Copy this structure. Keep every section short and declarative: other skills read this file at the start of their work. Replace each `<...>`; delete a section only if the human decided it doesn't apply, and say so in the decision log.

```markdown
# <Brand> — Brand identity

> Version <n> · <YYYY-MM-DD> · Taste: `TASTE.md` · Position: `POSITIONING.md` (if any) · Board: `brand/board.html` · Tokens: `brand/tokens.css`

## 1. Platform
- **Purpose:** <why it exists beyond selling>
- **Promise:** <what the audience concretely gets>
- **Proof:** <why it's believable: a fact, a mechanism, a number>
- **For:** <who> — **Not for:** <who>
<or: "See POSITIONING.md" for the lines it already covers>

## 2. Personality
| We are | Not |
|---|---|
| <trait> | <the opposite we refuse> |

## 3. Territory
**<Name>** — <one-line idea>
- Mood: <3 to 5 words> · Rejects: <from the anti-references>
- Why this one: <trace to TASTE.md / positioning / human decision>

## 4. Colour
| Role | Name | HEX | RGB | CMYK | Use |
|---|---|---|---|---|---|
| Text | <name> | <#> | <r, g, b> | <if print> | <where> |
| Background | | | | | |
| Accent | | | | | |
| Accent, text-safe | | | | | <only if the accent fails 4.5:1> |
| Secondary | | | | | |

Proportions: <e.g. 60 background / 30 text and neutrals / 10 accent>

| Text | Background | Ratio (computed) | Allowed for |
|---|---|---|---|
| <name> | <name> | <x.xx:1> | <body text / large text and UI / decoration only> |

## 5. Typography
| Role | Family | Weights | Source and licence | Web fallback | Office fallback |
|---|---|---|---|---|---|
| Display | | | | | |
| Text | | | | | |

| Token | Size | Line height | Use |
|---|---|---|---|
| display | | | |
| h1 … h3 | | | |
| body | | | |
| small | | | |

Rules: <caps tracking, maximum line length, what never gets set in the display face…>

## 6. Logo
- **Concept:** <the idea behind the mark>
- **Versions:** primary · horizontal/secondary · symbol/monogram · avatar/favicon — files in `brand/logo/`
- **Clear space:** <in units of a letter or element> · **Minimum size:** <px> / <mm>
- **Colour versions:** full · mono dark · mono reverse
- **Don't:** <six rules, each with its reason>

## 7. Graphic language
<shapes, patterns, grid, iconography style; the 2 or 3 rules that make the brand recognisable without its logo>

## 8. Imagery
<subjects, light, framing, colour treatment; do / don't; AI prompt style if used>

## 9. Motion and video
<easing, durations, logo animation (≤ 3 s), transitions, titles and lower thirds, end card, sound mood>

## 10. Voice and tone
| Trait | Write like this | Not like this |
|---|---|---|
| | | |

- Words we use: <…> · Words we avoid: <…>
- By context: social <…> · customer service <…> · ads <…>
- Taglines (options): <1> / <2> / <3>
- Boilerplate (25 words): <…>
- Boilerplate (100 words): <…>

## 11. Applications
<each touchpoint mocked on the board, with any rule specific to it>

## 12. Decision log
| Date | Decision | Why (trace) | By |
|---|---|---|---|
| | | <TASTE.md reference, positioning, or human choice> | <human / Claude's call> |
```
