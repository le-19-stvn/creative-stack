# Example: a finished BRAND.md

**Atelier Sillon is a fictional brand**, invented to show the level of precision expected. Never copy its choices: they trace to *its* TASTE.md, not to the project at hand. Brand copy is in French because the brand is; the structure is the same in any language.

Its TASTE.md (summarised): references — the raw edges of hand-thrown stoneware, the restraint of a well-kept workshop, risograph print imperfections. Anti-references — the pastel "cosy craft" Instagram look, script fonts, stock photos of hands in clay with bokeh. Feel: patient, exact, warm. Must not feel: cute, luxurious, rustic.

---

```markdown
# Atelier Sillon — Brand identity

> Version 1 · 2026-03-02 · Taste: `TASTE.md` · Position: `POSITIONING.md` · Board: `brand/board.html` · Tokens: `brand/tokens.css`

## 1. Platform
- **Purpose:** give adults back the right to be slow and bad at something, with their hands.
- **Promise:** in three hours, you leave with a piece you made, and the feeling of having been somewhere else.
- **Proof:** 6 people per workshop maximum; every piece is fired and ready to collect within 10 days.
- **For:** working adults in Nantes looking for a non-screen evening activity, and teams booking an off-site.
- **Not for:** collectors looking for signed pieces; children's birthday parties.

## 2. Personality
| We are | Not |
|---|---|
| Patient | Slow |
| Exact | Cold |
| Warm | Cute |
| Open to beginners | Amateur |

## 3. Territory
**Trace** — the mark left by the hand and the tool on the clay.
- Mood: incised, matte, unhurried, honest, precise · Rejects: pastel, glossy, decorative script
- Why this one: closest to the "raw edges" and "risograph imperfection" references; chosen by Léa over *Four* (dark, kiln contrasts) and *Atelier ouvert* (bright, playful), which read as too dramatic and too childlike.

## 4. Colour
| Role | Name | HEX | RGB | CMYK | Use |
|---|---|---|---|---|---|
| Background | Argile | #F2EBE1 | 242, 235, 225 | to proof on paper | 60% of every surface |
| Text | Encre de four | #23201C | 35, 32, 28 | to proof on paper | all body text, logo dark |
| Accent | Terre cuite | #B4532A | 180, 83, 42 | to proof on paper | shapes, lines, large titles |
| Accent, text-safe | Terre cuite profonde | #9C4521 | 156, 69, 33 | to proof on paper | links, buttons, small accent text |
| Secondary | Engobe | #5E6B58 | 94, 107, 88 | to proof on paper | captions, secondary panels |
| Neutral | Cendre | #8C857B | 140, 133, 123 | to proof on paper | dividers, inactive UI |

Proportions: 60 Argile / 30 Encre and Engobe / 10 Terre cuite. Never pure white or pure black.

| Text | Background | Ratio (computed) | Allowed for |
|---|---|---|---|
| Encre de four | Argile | 13.71:1 | any text |
| Argile | Encre de four | 13.71:1 | any text |
| Terre cuite profonde | Argile | 5.40:1 | body text |
| Argile | Terre cuite profonde | 5.40:1 | body text (buttons) |
| Engobe | Argile | 4.77:1 | body text |
| Terre cuite | Argile | 4.21:1 | large text and UI only |
| Cendre | Argile | 3.08:1 | large text and UI only |

## 5. Typography
| Role | Family | Weights | Source and licence | Web fallback | Office fallback |
|---|---|---|---|---|---|
| Display | Fraunces | 400, 600 (soft, wonk on) | Google Fonts, OFL | Georgia, serif | Georgia |
| Text | Instrument Sans | 400, 600 | Google Fonts, OFL | Arial, sans-serif | Arial |

| Token | Size | Line height | Use |
|---|---|---|---|
| display | 52px | 1.05 | one per page or visual |
| h1 | 33px | 1.15 | page and slide titles |
| h2 | 27px | 1.2 | sections |
| h3 | 21px | 1.3 | sub-sections, card titles |
| body | 17px | 1.55 | running text |
| small | 14px | 1.45 | captions, legal |

Scale ratio 1.25 from a 17px base. Rules: Fraunces never below 21px and never in caps; Instrument Sans caps tracked +8%; lines of 60–75 characters.

## 6. Logo
- **Concept:** the lowercase wordmark "sillon" in Fraunces 600, cut by one incised line through the x-height of the double "l": the furrow a tool leaves in clay.
- **Versions:** primary wordmark · stacked "atelier / sillon" · symbol "ll" with its line · avatar/favicon: the symbol alone — files in `brand/logo/`
- **Clear space:** the height of the "o" on every side · **Minimum size:** wordmark 24px / 8mm; symbol 16px / 5mm
- **Colour versions:** Encre on Argile · Argile on Encre · Terre cuite line on the mono versions only when printed above 20mm
- **Don't:** recolour the line in any other colour (it's the signature); straighten or smooth the line (it must look cut by hand); set the wordmark in caps (it loses its softness); add a pot illustration (literal, and every competitor does it); place it on a photo without an Argile band (the line disappears); stretch or condense it.

## 7. Graphic language
Single continuous lines, 1.5px at 1x, slightly irregular, used as underlines, dividers and frames. Off-centre circles, as seen when looking down into a thrown bowl. 12-column grid with wide margins; at least 30% empty space on any layout. Recognisable without the logo: the cut line + Argile ground + one Terre cuite element.

## 8. Imagery
Natural side light from a window, close-ups of surfaces, tools and hands at work; people seen from the shoulders down or in profile; slightly warm, low saturation, real dust left in. Don't: bokeh, smiling-at-camera shots, glossy finished products on white. AI prompt style: "35mm documentary photograph, side window light, matte stoneware surface, visible clay dust, muted warm tones, no bokeh".

## 9. Motion and video
Easing `cubic-bezier(0.2, 0, 0, 1)`; durations 200 / 400 / 800ms. Logo animation (2.5 s): the line is drawn left to right in 1.2 s, then the letters appear around it. Transitions: a wipe along a hand-drawn line. Lower thirds: Instrument Sans 600 caps on an Argile band with a 2px Terre cuite line. End card: symbol + "atelier-sillon.example", 3 s on Argile. Sound: workshop room tone and wheel hum; no stock ukulele.

## 10. Voice and tone
| Trait | Write like this | Not like this |
|---|---|---|
| Patient | « Vous allez rater votre premier bol. C'est prévu. » | « Réalisez une pièce parfaite dès la première séance ! » |
| Exact | « 3 heures, 6 personnes, 45 € terre et cuisson comprises. » | « Une expérience unique à prix doux. » |
| Warm | « On garde votre place au chaud jusqu'à jeudi. » | « Votre réservation a été enregistrée. » |

- Words we use: tourner, émailler, cuire, la main, rater, recommencer · Words we avoid: unique, passion, artisanat d'exception, cocooning, « expérience »
- By context: social — one fact and one image, no hashtags walls · customer service — first name, a date, a solution · ads — the price and the time, always
- Taglines (options): « Ce que la main retient. » / « Tourner, rater, recommencer. » / « La terre a le temps. »
- Boilerplate (25 words): Atelier Sillon est un atelier de céramique à Nantes. Ateliers de 3 heures pour adultes débutants, 6 personnes maximum, pièces cuites et prêtes sous 10 jours.
- Boilerplate (100 words): Atelier Sillon est un atelier de céramique installé à Nantes, ouvert aux adultes qui n'ont jamais touché la terre. Chaque atelier dure trois heures et réunit six personnes au plus, autour du tour ou du modelage à la main. On y apprend à centrer, à tourner, à rater, puis à recommencer. Les pièces sont émaillées et cuites sur place, prêtes à être récupérées sous dix jours. L'atelier accueille aussi des équipes pour des sessions privées. Atelier Sillon défend une idée simple : prendre le temps de mal faire quelque chose avec ses mains est une façon sérieuse de se reposer.

## 11. Applications
Instagram post 1080×1080 (workshop date), story 1080×1920, business card 85×55mm, website hero, video end card 16:9 — all on the board. Social rule: one photo, one line of text, the cut line; never more than one Terre cuite element per visual.

## 12. Decision log
| Date | Decision | Why (trace) | By |
|---|---|---|---|
| 2026-02-20 | Territory *Trace* | closest to "raw edges" and "risograph" references | Léa |
| 2026-02-24 | Added Terre cuite profonde | Terre cuite fails 4.5:1 on Argile (4.21) | Claude's call, approved |
| 2026-02-24 | Fraunces + Instrument Sans | soft craft serif against an exact sans: "patient" + "exact" | Léa, from 3 pairings |
| 2026-03-02 | Engobe for captions instead of Cendre | Cendre fails body text (3.08) | Claude's call |
```
