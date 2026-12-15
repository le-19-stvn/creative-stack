---
name: brand-identity
description: Build a complete brand identity — platform, personality, creative territories, palette, typography, logo direction, graphic language, imagery, motion and voice — bound to the project's TASTE.md, and deliver it as BRAND.md, design tokens and a visual brand board. Use when the user works on a brand, a rebrand, a visual identity, a style guide or charte graphique, a logo, a palette, typography, naming, or tone of voice ("identité de marque", "plateforme de marque", "charte graphique"). Reads TASTE.md and POSITIONING.md first and produces BRAND.md.
---

# Brand Identity

Produce an identity a designer could hand to a client: every decision traces to the human's taste or to a choice they made, and nothing is left at the AI default. Claude directs, proposes and builds the system; the human chooses at every gate.

## Before anything

1. **Read `TASTE.md`.** If it doesn't exist, run the core `taste-layer` skill first: no identity work begins without a declared taste. Its references and anti-references govern every choice below.
2. **Read `POSITIONING.md` if it exists.** Positioning belongs to the marketing department: build on it, don't redefine it. If it's missing, BRAND.md holds a minimal platform (round 2) and you say that the marketing `positioning` skill can deepen it.
3. **Look at what already exists**: current logo, website, social accounts, decks, photos, signage, and any competitor the human names. A rebrand starts from what must be kept.
4. **If `BRAND.md` already exists**, this is an update: change only what was asked, keep the rest, and add a line to its decision log.

Check for and open these files with your Read/Glob tools, not shell commands (OS portability).

## Four rounds, each closed by a human decision

Never start a round before the previous one is chosen. Show, don't describe: anything visual is presented as a rendered board or mockup (HTML file, widget or artifact), not as prose.

### Round 1 — Discovery

Skip whatever TASTE.md, POSITIONING.md and the existing material already answer. Ask one question at a time, in the human's own words. Cover:

- **Who meets the brand, where, and in what moment**: the touchpoints that matter most (social, video, website, print, signage, packaging, events). They decide what the system must be good at.
- **What people should feel, then do.**
- **The field**: 2 to 4 competitors or peers. Look at them (web, if available) and fill a short table: colours, type, imagery, tone. The identity must not look like any of them.
- **Constraints**: assets to keep, font licences, budget, deadlines, print vs screen, accessibility needs.

Interview techniques:
- **Laddering**: after a "what", ask "why does that matter?" two to four times, until a value appears.
- **Thin answer** (generic, jargon): ask for one concrete example, a client story, or a number.
- **Stuck**: one projective question, e.g. "Name a peer you admire but must never become. What exactly makes them the wrong model?"

Close with a 150 to 250 word playback and ask what's wrong or missing.

### Round 2 — Platform and personality

Short and decided:

- **Purpose**: why it exists beyond selling. **Promise**: what the audience concretely gets. **Proof**: why it's believable. **For whom, and not for whom.** If POSITIONING.md covers a line, point to it instead.
- **Personality**: 3 to 5 traits, each as "we are X, not Y". The "not Y" is the useful half.

Get it validated.

### Round 3 — Creative territories

This is the creative heart of the work. Propose **2 or 3 genuinely different territories**, not three shades of one idea. For each one:

- a name and a one-line idea, traced to a reference in TASTE.md;
- 3 to 5 mood words, and what it rejects (from the anti-references);
- a colour direction (4 to 5 swatches with HEX), a named type pairing, an image or graphic direction, and how it moves (motion);
- **one key touchpoint rendered** with that territory (for example a social post and a website hero), side by side with the others;
- what it sacrifices.

Recommend one and say why, traced to TASTE.md and the positioning. The human picks one, or explicitly combines elements; write down which.

### Round 4 — The identity system

Build the chosen territory in this order, and lock each part before the next.

1. **Colour.** Roles: primary, accent, neutrals (a near-black and a near-white, not pure #000/#fff unless chosen), and semantic colours if there's a digital product. HEX and RGB; CMYK if print matters, flagged "to proof on paper". Usage proportions (for example 60/30/10). Run `scripts/contrast.mjs` (in this skill's directory) on **every** text/background pair and record the ratios: body text needs 4.5:1, large text (24px+, or 19px+ bold) 3:1. When an accent fails, add a darker or lighter text-safe variant rather than dropping it. Never write a ratio you didn't compute.
2. **Typography.** One display and one text family at most (plus a mono if needed), each justified by the territory. Weights, a type scale (ratio and sizes), line heights, caps tracking. Source and licence (prefer open licences such as Google Fonts unless the client owns others), web fallbacks, and an office fallback for Word and PowerPoint users.
3. **Logo direction.** The concept and the idea behind it. The family: primary lockup, horizontal or secondary, symbol or monogram, avatar/favicon. Clear space (in units of a letter or element), minimum sizes in px and mm, colour versions (full, mono dark, mono reverse), and six don'ts with reasons. Execution: draft wordmark and monogram directions as SVG; for an illustrative mark, write a brief and prompts for an image tool. Present them as directions; the human chooses, and the final mark may be produced by a designer.
4. **Graphic language.** Shapes, patterns, grid, iconography style (stroke, corners, fill), and 2 or 3 rules that make the brand recognisable without its logo.
5. **Imagery.** Photo or illustration direction: subjects, light, framing, colour treatment, do and don't. If AI imagery is used, a reusable prompt style.
6. **Motion and video.** Easing and durations, a logo animation idea (3 seconds or less), transitions, titles and lower thirds, end card, sound or music mood. Required whenever video is one of the touchpoints.
7. **Voice and tone.** Voice lives in BRAND.md, and POSITIONING.md points to it. 3 or 4 traits, each with a "write like this / not like this" pair; words to use and to avoid; how the tone shifts by context (social, customer service, ads); three tagline options; a boilerplate in 25 and 100 words.
8. **Applications.** Mock 3 to 5 of the touchpoints from round 1 (for example an Instagram post and story, a LinkedIn banner, a business card or email signature, a website hero, a video end card), using nothing but the system.

## Deliverables

Write them at the project root, or in an existing brand folder (say where):

- **`BRAND.md`**, following `references/brand-md-template.md`. Short and declarative: frontend-design, ui-system, content and marketing skills read it.
- **`brand/tokens.css` and `brand/tokens.json`**: colours, font families, type scale, spacing base, radii, motion durations and easings, with semantic names (`--color-accent`, `--color-text`, not `--orange`); the board template lists the required ones. ui-system extends them; it doesn't redefine them.
- **`brand/board.html`**, built from `references/board-template.html` and using only the tokens: palette with ratios, type specimen, logo directions, graphic language, applications. Open or preview it and look at it before handing over.
- **`brand/logo/`**: the SVG directions, if drafted.

Offer, don't do: register the brand in a brand-layer connector if one is connected (Bloom, for example), or rebuild the board in Figma if the Figma connector is available.

`references/example-brand.md` shows the expected level of precision on a fictional brand.

## Quality bar

Check every line before handing off to the critic:

- Each choice traces to TASTE.md, POSITIONING.md or a logged decision, and BRAND.md says which.
- No unchosen default: no Inter, Roboto or system stack, no pure black on pure white, no blue-violet gradient, unless decided and justified.
- Every contrast ratio was computed by the script.
- The logo works in one colour and at 32px; you checked both on the board.
- The system covers every touchpoint from round 1, including video when relevant.
- Put next to the competitor table, it doesn't look like any of them.
- A stranger could apply the identity from BRAND.md alone.

## Before calling it done

Hand `BRAND.md` and `brand/board.html` to the `design-critic` agent. Fix whatever it flags as generic or off-taste. Then hand over with: a summary of the decisions, the list of calls you made yourself (so the human can check them), and what is still open.

## Principle

Every colour, font, shape and word traces to a stated reference or a decision by the human. If it traces only to "what looks good by default", it's slop: redo it.
