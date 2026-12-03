# The design canon as a testable checklist for Arabic World's phone UI

Date: 2 Dec 2026. Scope: classic UI/UX principles turned into checkable rules for the game's thin UI layer over the 3D street. That layer is the HUD pills, the hint pill, the dialogue panel and speech bubble, reply buttons, the journal, the morning word check and the Arabic keyboard.

**How this was researched (honest note).** This sandbox could not reach www.w3.org, www.nngroup.com or m3.material.io (DNS blocked). For those sources the summaries below come from my knowledge of the published texts, which are stable and widely quoted. Links are given so the numbers can be re-checked. Where a number is a working value of mine rather than a published one, it is marked **[my value]**. Arabic numbers were cross-checked against the earlier notes in this folder (`bubbles_and_fonts.md`, `game_ui_dialogue_arabic.md`). Those notes did reach W3C (WCAG 2.5.8, ALReq) and a Huddersfield Arabic font-size study. Books are cited by title, first author and edition.

---

## Part 1 — What each source says (core principles)

### 1. Universal Principles of Design (Lidwell et al., Rockport, 2003; revised 2nd ed. 2010)
An encyclopedia of 100 to 125 one-page principles. Publisher page: https://www.quarto.com (search "Universal Principles of Design"). These are the ones that matter for a phone UI:
- **Hierarchy.** The visual structure shows how things relate. Size, weight, position and contrast tell the eye what to read first.
- **Alignment.** Elements should line up on shared edges or axes. Aligned layouts read as one designed whole, while misaligned layouts look accidental.
- **Proximity.** Things close together are seen as related. Distance shows that things belong to different groups.
- **Consistency.** Aesthetic, functional, internal and external consistency. The same thing should always look and behave the same way, and follow platform conventions.
- **Affordance.** The form should suggest how to use it. A raised button looks pressable.
- **Signal-to-noise ratio.** Maximise signal by removing what is not needed, and minimise noise by de-emphasising what must stay (thin lines, light colours).
- **Progressive disclosure.** Show only what is needed now and reveal more on request. This lowers errors and the feeling of complexity.
- **Hick's law.** Decision time grows with the number of choices (roughly logarithmically). It applies to simple choices, not to searching or reading.
- **Fitts' law.** Time to hit a target depends on its distance and size. Make frequent targets big and close, and use screen edges.
- **Legibility and readability.** Legibility means clear letterforms: adequate size, contrast, and no over-decoration. Readability means plain words and short lines. The book recommends roughly 9 to 12 pt for print body text, and screens need more.
- **Aesthetic-usability effect.** Beautiful designs are *perceived* as easier to use and are more readily forgiven. (This draws on research by Kurosu and Kashimura, 1995, and by Tractinsky.) Prettiness is therefore functional.
- **Also relevant:** *Figure-ground* (text must separate clearly from the busy 3D scene), *Chunking*, *Recognition over recall*, *Mental model*, *Feedback loop*, *Constraint*, *Mapping*, *Highlighting* (highlight at most about 10% of the visible design, with at most 2 or 3 techniques), *Wayfinding*, *Forgiveness* and *Iconic representation*.

### 2. Norman, *The Design of Everyday Things* (revised and expanded ed., Basic Books, 2013)
- **Affordances.** These are the possible actions in the relationship between a person and an object.
- **Signifiers.** These are the perceivable cues that show where and how to act. Norman added this term in the 2013 edition because designers misused "affordance". On a flat screen, what we design are signifiers.
- **Mapping.** Controls should relate spatially and naturally to their effects. A reply button should sit near the speaker's bubble, not far from it.
- **Feedback.** Every action needs an immediate, informative response. Feedback that is too slow or too vague counts as no feedback.
- **Constraints.** Physical, cultural, semantic and logical constraints limit what can be done, so errors are hard to make.
- **Conceptual model.** The user needs a simple story of how the system works. The UI (the "system image") must communicate it.
- **The two gulfs.** The gulf of execution asks "how do I do it?". The gulf of evaluation asks "did it work?". Good design bridges both.
- **Errors.** Norman separates slips from mistakes. Design for error: make actions reversible and confirmations rare but meaningful.

### 3. Nielsen's 10 usability heuristics (Nielsen, 1994; NN/g article updated 2020/2024)
https://www.nngroup.com/articles/ten-usability-heuristics/
1. Visibility of system status
2. Match between system and the real world
3. User control and freedom
4. Consistency and standards
5. Error prevention
6. Recognition rather than recall
7. Flexibility and efficiency of use
8. Aesthetic and minimalist design
9. Help users recognise, diagnose and recover from errors
10. Help and documentation

### 4. Dieter Rams, 10 principles of good design (late 1970s and 1980s)
Source: Vitsœ, https://www.vitsoe.com/gb/about/good-design

Good design:
1. is innovative
2. makes a product useful
3. is aesthetic
4. makes a product understandable
5. is unobtrusive
6. is honest
7. is long-lasting
8. is thorough down to the last detail
9. is environmentally friendly
10. is as little design as possible ("Weniger, aber besser": less, but better)

For this game, 5 and 10 matter most. The UI is a tool and should recede behind the street.

### 5. Apple Human Interface Guidelines
Source: https://developer.apple.com/design/human-interface-guidelines (Layout, Accessibility, Typography, Motion).
- **Hit targets.** At least **44 × 44 pt**. The tappable area may be larger than the visible glyph.
- **Text sizes.** Default Body is **17 pt** (Dynamic Type "Large"). Other sizes: Callout 16, Subhead 15, Footnote 13, Caption 12/11, Title 3 20, Title 2 22, Title 1 28, Large Title 34. Text should not go below about 11 pt.
- **Safe areas.** Respect safe areas and layout margins. Keep controls clear of the notch, Dynamic Island and home indicator. On the web this is done with `env(safe-area-inset-*)`.
- **Contrast.** Aim for at least WCAG AA (4.5:1 for small text). Support Increase Contrast and Reduce Motion.
- **Motion.** Motion should be purposeful, brief and realistic, never gratuitous. Respect Reduce Motion with cross-fades instead of sliding or zooming.
- **Hierarchy.** Use clarity, deference and depth (the iOS 7 to iOS 18 framing). The UI defers to the content, and depth communicates layers. (Apple's 2025 "Liquid Glass" refresh keeps deference to content as a theme. Translucent panels still need legible contrast, so test them.)

### 6. Google Material Design 3
Source: https://m3.material.io (Foundations → Layout, Accessibility, Typography).
- **Touch targets.** At least **48 × 48 dp**, with about 8 dp between targets. The visible icon can be 24 dp inside a 48 dp target.
- **Spacing.** A **4 dp baseline grid**, with most spacing in multiples of 8. Compact-window margins are 16 dp.
- **Type scale.** 15 roles: Display, Headline, Title, Body and Label, each in L, M and S. Body L is 16 sp with a 24 sp line height (1.5), Body M is 14/20, Label L is 14/20 and Title L is 22/28. In practice a screen uses only a few of the roles.
- **Colour roles.** Primary, secondary, tertiary and surface containers, each with an "on-" colour designed to pass contrast. Use **tonal elevation** (lighter surface tones) rather than heavy shadows.
- **Motion.** Use easing and duration tokens: short 50 to 200 ms for small UI, medium 250 to 400 ms for panels. Container transforms show where things come from.

### 7. *Refactoring UI* (Wathan & Schoger, 2018)
Source: https://www.refactoringui.com
- **Start with too much white space,** then remove some.
- **Hierarchy is not just size.** Use weight and colour too (dark, grey and lighter grey text). De-emphasise secondary items instead of shouting the primary one. Labels are often unnecessary: let the value speak.
- **Spacing and sizing system.** Use a hand-picked, non-linear scale, e.g. 4, 8, 12, 16, 24, 32, 48, 64. Never pick values ad hoc.
- **Type scale.** Hand-pick about 6 to 8 sizes, e.g. 12, 14, 16, 18, 20, 24, 30, 36. Use 2 weights in UI (normal and bold). Keep line length about 45 to 75 characters. Line height should be larger for small text and smaller for large text.
- **Colour.** Define shades up front: 8 to 10 per hue and a slightly saturated set of greys. Don't rely on colour alone. Don't put grey text on coloured backgrounds; use a same-hue lighter or darker tone instead.
- **Depth.** Use a consistent elevation scale of about 5 shadows. Use light from above: a top highlight and a soft bottom shadow. Overlap elements to create layers.
- **Images.** For text over images, add an overlay, lower the image contrast, or use a text shadow or "scrim". This applies directly to text over the 3D scene.
- **Buttons.** Use a primary, secondary and tertiary button hierarchy. Destructive actions are not automatically big and red.
- **Finishing.** Add accent borders and better empty states, and use fewer borders (separate with spacing, background tint or shadow).

### 8. Gestalt principles (Wertheimer, Köhler, Koffka, 1920s; see Wagemans et al., *Psychological Bulletin* 2012, a century review)
- **Proximity, similarity, common region** (a shared box or background groups things; this is the strongest cue for UI cards), **continuity, closure, figure-ground, common fate** (things that move together are grouped), and **Prägnanz** (simplicity).
- **For the game:** the speaker name, bubble and reply options must read as one group, through common region or proximity. The HUD pills must read as one quiet group, separate from the action area.

### 9. Tufte: data-ink and chartjunk (*The Visual Display of Quantitative Information*, 1983/2001)
- **Data-ink ratio.** This is the ink used for data divided by all the ink. Maximise it, and erase non-data and redundant ink.
- **Chartjunk.** Avoid decoration that carries no information.
- **Applied to HUDs.** Every pixel of HUD chrome (borders, icons, labels, backgrounds) must earn its place. "Day 3" needs no label "Day:" plus an icon plus a border. Small multiples and consistent encodings help.

### 10. WCAG 2.2 (W3C Recommendation, Oct 2023)
Source: https://www.w3.org/TR/WCAG22/
- **1.4.3 Contrast (Minimum), AA.** Text needs **4.5:1**. Large text (≥ 24 px, or ≥ 18.66 px bold) needs 3:1.
- **1.4.6 Contrast (Enhanced), AAA.** Text needs 7:1, or 4.5:1 for large text.
- **1.4.11 Non-text Contrast, AA.** UI component boundaries and states need 3:1 against adjacent colours.
- **1.4.12 Text Spacing, AA.** Content must survive these overrides without loss: line height 1.5×, paragraph spacing 2×, letter spacing 0.12×, word spacing 0.16×.
- **1.4.4 Resize Text, AA.** Text must work at 200%.
- **1.4.10 Reflow, AA.** Content must work at 320 CSS px wide.
- **2.5.8 Target Size (Minimum), AA, new in 2.2.** Targets must be **24 × 24 CSS px** or have spacing equivalent to that. **2.5.5 Target Size (Enhanced), AAA:** 44 × 44 CSS px.
- **2.2.1 Timing Adjustable.** Time limits must be adjustable. **2.3.3 Animation from Interactions:** honour reduced motion.
- **1.4.1 Use of Color.** Colour must not be the only cue.

### 11. Game-UI specialists
- **Hodent, *The Gamer's Brain* (CRC Press, 2017)** (https://celiahodent.com/the-gamers-brain/). Hodent brings cognitive-science UX to games.
  - Perception is subjective.
  - Attention is scarce: players have *inattentional blindness* to HUD elements during action.
  - Memory is fragile, so teach in context and use "learning by doing".
  - Usability pillars: **signs and feedback, clarity, form follows function, consistency, minimum workload** (cognitive and physical), **error prevention and recovery, flexibility.**
  - Engage-ability pillars: motivation, emotion, game flow.
- **Diegetic UI taxonomy (Fagerholt & Lorentzon, *Beyond the HUD*, Chalmers MSc thesis 2009).**
  - Four kinds: **diegetic** (in the world and in the fiction), **meta** (in the fiction but on screen), **spatial** (in the 3D world but not in the fiction, like a marker above an NPC) and **non-diegetic** (classic HUD).
  - Calm, immersive games lean on spatial and diegetic cues and keep non-diegetic chrome minimal.
  - For this game: the speech bubble over the speaker is *spatial*, and the HUD pills are *non-diegetic*.
- **Game Accessibility Guidelines** (https://gameaccessibilityguidelines.com).
  - Subtitles and text should be large, high contrast and on a background, with readable size options.
  - Avoid time pressure, allow remapping, and avoid flashing.
- **Xbox Accessibility Guidelines (XAG 104 Text).** Microsoft recommends a minimum of about **28 px at 1080p** for console text, a different context. The principle is the same: game text is usually too small.

### 12. Arabic and RTL typography for UI
- **W3C *Arabic Layout Requirements* (ALReq)** (https://www.w3.org/TR/alreq/).
  - Arabic ascenders, descenders and marks extend further than Latin, so mixed lines need careful vertical alignment (§7.4).
  - Small screens may need larger x-height-like proportions (§4.1).
- **W3C *Inline markup and bidirectional text*** (https://www.w3.org/International/articles/inline-bidi-markup/).
  - Set `dir="rtl"` on Arabic blocks, and use `dir="auto"` or `<bdi>` for mixed or unknown strings.
  - Use CSS **logical properties** (`margin-inline-start`, `padding-inline-end`, `text-align: start`) instead of left and right.
  - Isolate each run so punctuation and numbers don't jump.
- **Mixed-script sizing.** At the same CSS px, Arabic *looks* smaller than Latin, because more of the em is used by tall letters and marks. Common practice is to set Arabic about **20 to 25% larger** than adjacent Latin, or to choose fonts designed as a pair (e.g. Noto Naskh Arabic with Noto Sans, or IBM Plex Sans Arabic with IBM Plex Sans). **[practitioner rule, not a standard]**
- **Tashkeel (vowel marks)** sit above and below the letters and collide with tight line boxes.
  - Earlier notes in this folder found reports of mark clipping at tight line heights and an example of Amiri at line height 2.0.
  - A Huddersfield study (children aged 9 to 12) recommends at least 18 pt Arabic.
  - Working values: **Arabic with full tashkeel ≥ 20 px, line height 1.8 to 2.1, no `overflow: hidden` on text, and padding of at least 8 px above and below.**
  - Don't use letter-spacing on Arabic, because it breaks the joins. Don't use synthetic bold. Don't use all-caps-style tricks.
- **Numerals.** Pick one numeral style per context and keep it, either Western (0-9) or Arabic-Indic (٠-٩).
- **Mirroring.** In an RTL context, direction icons (back and next arrows) mirror. A "next" chevron points left in an Arabic-primary panel. Clocks and media-play glyphs don't mirror. Since this game's UI chrome is English-primary with Arabic content, choose one chrome direction and apply it consistently.

---

## Part 2 — Consolidated checklist (45 rules)

Each rule gives the **test** that checks it. "Phone" means a 360 × 640 to 430 × 932 CSS px viewport in portrait. Most tests can be automated in Playwright: query `getBoundingClientRect`, use `getComputedStyle`, and sample the canvas pixels behind text for contrast.

### A. Touch and reach (Fitts, Apple HIG, Material, WCAG 2.5.8)
1. **Every tap target is ≥ 44 × 44 CSS px** (Apple 44 pt; Material 48 dp is better). *Test:* every `button` or `[role=button]` element has a bounding box of at least 44 × 44, with the hit area counted, not the glyph. Fail the build on any target under 24 × 24 (the WCAG 2.5.8 floor).
2. **Gaps between adjacent targets are ≥ 8 px.** *Test:* the minimum distance between any two target boxes is at least 8.
3. **Keyboard keys are ≥ 32 px wide and ≥ 44 px tall,** using as many rows as needed. *Test:* measure the key boxes at a 360 px width. Note that 44 px wide is impossible with 28 or more keys per portrait row, so height and spacing make up for it.
4. **The primary action sits in the bottom 40% of the screen** (the thumb zone), above the safe-area inset. *Test:* the centre y of the "next" button and the reply buttons is greater than 0.6 × viewport height, and their bottom is at most viewport height minus `safe-area-inset-bottom` minus 8.
5. **Nothing interactive or readable lies under the notch or home indicator.** *Test:* with a simulated inset (e.g. 47 px top and 34 px bottom), no text or target box crosses the inset.
6. **The whole button is tappable, not only its label.** *Test:* tapping at each corner of the button's box (inset 4 px) fires the action.

### B. Hierarchy and focus (Lidwell hierarchy and highlighting, Refactoring UI, Nielsen 8)
7. **One primary action per state.** Each UI state (exploring, talking, choosing a reply, word check, journal) has exactly one visually primary control (filled accent). *Test:* count elements with the primary class per state = 1.
8. **The Arabic line is the most prominent text on screen whenever dialogue is open.** *Test:* its computed font size is greater than every other text on screen, and its contrast is the highest.
9. **At most 3 levels of text emphasis per screen:** primary, secondary and muted. *Test:* the number of distinct (size, weight, colour) combinations among visible text is at most 5.
10. **At most 2 font weights per script** (normal and bold). *Test:* the computed `font-weight` set has size 2 or less.
11. **Highlight sparingly.** Accent colour covers at most about 10% of the UI area, using at most 2 highlight techniques (Lidwell). *Test:* the pixel count of the accent hue in UI-only screenshots is at most 10% of the UI layer.
12. **The HUD is quieter than the content.** HUD pills use a smaller size and lower contrast than dialogue, but still at least 4.5:1. *Test:* HUD font size is less than dialogue font size, and the pill's background alpha is at most the panel's.

### C. Typography (HIG, Material, WCAG 1.4.12, ALReq)
13. **English body text is ≥ 16 px, and no text is below 12 px** (labels or captions). *Test:* the minimum computed `font-size` over visible text is at least 12, and dialogue and button text is at least 16.
14. **Arabic with full tashkeel is ≥ 20 px in dialogue and the journal** (≥ 24 px for the line being taught), and keyboard key glyphs are ≥ 20 px. *Test:* computed font size on `[lang=ar]` elements.
15. **Arabic line height is 1.8 to 2.1, and English line height is 1.4 to 1.6.** *Test:* `lineHeight / fontSize` in range.
16. **No tashkeel is clipped.** Arabic text containers have `overflow: visible` (or padding of at least 0.4 em), and no ancestor clips them. *Test:* `scrollHeight` is at most `clientHeight` and the overflow style is checked. Also do a visual check of a fixture line rich in shadda and kasra, e.g. a word with shadda+kasra and tanween.
17. **Type scale:** at most 5 distinct font sizes in the whole UI, from one scale [my value]: 12, 14, 16, 20, 24 and 28 (Arabic display). *Test:* the set of computed font sizes has size 6 or less.
18. **Arabic is about 1.2 to 1.3 times the size of the English shown beside it** (same visual weight). *Test:* the ratio of the speaker's Arabic name size to their English name size is between 1.15 and 1.35.
19. **Line length:** English is at most 60 characters per line and the Arabic dialogue is at most about 45 characters per line [my value]. A dialogue line wraps to at most 3 lines. *Test:* line count from `getClientRects` is 3 or less.
20. **The layout survives WCAG text spacing** (line height 1.5, letter spacing 0.12 em on Latin, word spacing 0.16 em). *Test:* inject the override stylesheet, then check that no element overflows its box.
21. **No letter-spacing on Arabic, and no synthetic bold or italic.** *Test:* `letter-spacing` on `[lang=ar]` is `normal`, and the font has a real bold if bold is used.
22. **One Arabic font family and one Latin family,** paired and self-hosted and OFL-licensed, with `font-display: swap`. *Test:* the computed `font-family` set has size 2 or less, and the licence file is present.

### D. Bidirectional and mixed-language layout (W3C i18n)
23. **Every Arabic string is in an element with `lang="ar" dir="rtl"`,** and mixed or user strings use `dir="auto"` or `<bdi>`. *Test:* a DOM scan finds no Arabic-script text node in an element whose resolved `direction` is not `rtl`.
24. **Use logical CSS only (no left or right)** for layout that should mirror. *Test:* a lint rule rejects `margin-left`, `padding-right` and similar in UI CSS, except where marked.
25. **Bilingual pairs have a fixed order and position:** Arabic first and larger, English second, smaller and muted, always in the same place (e.g. the speaker name tag shows Arabic on the right and English under it). *Test:* the DOM order and class pattern is identical in all dialogue snapshots.
26. **Directional icons follow one documented rule** (the chrome direction), and the "next" arrow points the same way everywhere. *Test:* a snapshot of icon transforms.

### E. Contrast and legibility over the 3D world (WCAG 1.4.3 and 1.4.11, Refactoring UI, figure-ground)
27. **All text is ≥ 4.5:1 against its actual background,** and Arabic dialogue aims for at least 7:1. *Test:* sample the rendered pixels behind each text box (canvas plus panel) at 5 camera positions and in the brightest morning light, and compute the WCAG ratio against the worst-case pixel.
28. **No text sits directly on the 3D scene.** Every text has a solid or ≥ 85%-opaque panel, pill or bubble behind it [my value]. *Test:* every text element has an ancestor with background alpha of at least 0.85.
29. **UI boundaries and states are ≥ 3:1** (button edges, the selected reply, focus ring). *Test:* the contrast of the border or fill against the adjacent colour is at least 3.
30. **Colour is never the only signal.** Correct and incorrect answers, and the selected state, also change shape, icon or text. *Test:* a grayscale screenshot still distinguishes the states (manual check, or a diff of the luminance channel).

### F. Spacing, alignment and grouping (Gestalt, Lidwell alignment and proximity, Material 4 dp)
31. **All padding, margins, gaps and radii come from one scale:** 4, 8, 12, 16, 24, 32, 48. *Test:* a CSS lint, or the computed values of all UI elements, are members of the scale (±0.5 px).
32. **Screen-edge margin is ≥ 16 px** (Material compact) plus the safe-area inset. *Test:* the minimum box x of UI elements is at least 16 + inset.
33. **Things that belong together are inside one container** (common region). The speaker name, Arabic line, English gloss and replies form one dialogue card, or the bubble and replies are visually linked. Distance inside a group is at most half the distance between groups. *Test:* compare the inner and outer gap measurements.
34. **Everything snaps to a few alignment lines.** At most 2 vertical alignment axes per panel (start edge and centre). *Test:* the count of distinct left and right edge x values of panel children is 3 or less.
35. **HUD pills share one height, one radius and one padding,** and sit on one baseline row. *Test:* the variance of pill heights and radii is 0.

### G. Feedback, status and control (Norman, Nielsen 1 and 3, Hodent)
36. **Every tap gives feedback within 100 ms:** a pressed state (scale 0.96 or a darker tone) plus a non-melodic click if sound is on. *Test:* Playwright checks that the style change occurs within 100 ms of `pointerdown`.
37. **The system status is always visible but quiet:** the clock, the day, and what to do next (hint pill). The hint is shown only when the player has been idle for more than N seconds or is at a new step. *Test:* the hint pill is present in the exploring state and absent while dialogue is open.
38. **Every overlay has an obvious way out** (close or back button in the same corner for the journal and word check), and closing never loses progress. *Test:* each overlay has exactly one close control in the same position. Closing and reopening restores the state.
39. **No timed pressure in learning UI.** Word checks and replies never time out (WCAG 2.2.1, calm tone). *Test:* no timers in those states.
40. **Errors are kind and constructive.** A wrong answer shows the right form and a retry, never red flashes or shaking. *Test:* the copy review finds no "wrong!"-style strings, and there is no shake animation.

### H. Less, but better (Rams, Tufte, Lidwell signal-to-noise, progressive disclosure, Hick)
41. **At most 3 HUD elements are visible while exploring, and at most 4 reply options at once** (Hick; Hoober's docked-bar limit). *Test:* count them per state.
42. **No redundant chrome.** No pill has both an icon and a word label meaning the same thing, unless one is the Arabic being taught. There are no borders and shadows together on the same small element. *Test:* manual audit list.
43. **Progressive disclosure.** The journal, settings and word details are one tap away and never shown by default. The first-run screen shows one instruction at a time. *Test:* the first screen has 2 or fewer text blocks and 1 primary action.

### I. Motion and consistency (HIG, Material motion, Nielsen 4)
44. **UI motion lasts 150 to 300 ms, uses ease-out, and has no bounce or loop on text.** With `prefers-reduced-motion`, everything becomes a fade of 150 ms or less. *Test:* computed transition and animation durations, and an emulated reduced-motion run.
45. **The same component always looks the same:** one button style per role, one panel style, one pill style. These are defined as CSS tokens (colours, radii, shadows, spacing) in one file. *Test:* lint that UI CSS uses only `var(--token)` values for colour, radius and shadow.

---

## Part 3 — The 10 highest-impact rules for a calm, beautiful, phone-first language game

These are ranked by how much they would change Edward's "horrible" verdict on text placement, hierarchy, prettiness and usability:

1. **Text never floats on the 3D scene.** Every word sits on a calm, near-opaque surface with ≥ 4.5:1 contrast (7:1 for Arabic). (Rules 27 and 28.) This is the single biggest legibility and prettiness fix.
2. **The Arabic line is the hero:** ≥ 22 to 24 px, line height of about 2.0, never clipped, and the largest and highest-contrast text on screen. (Rules 8, 14, 15 and 16.) This is the point of the game.
3. **One dialogue card, one group.** The speaker name, Arabic, English and replies are visually one unit (common region), anchored in the thumb zone. (Rules 4 and 33.)
4. **One primary action per state.** "Next" or the replies, never both competing. (Rule 7.)
5. **A strict spacing and type system:** spacing on a 4/8 px scale, at most 5 or 6 font sizes, 2 weights, and 16 px edge margins plus safe areas. (Rules 17, 31 and 32.) Consistency is most of what "pretty" means.
6. **Thumb-sized targets:** ≥ 44 × 44 px with ≥ 8 px gaps, and keyboard keys ≥ 44 px tall. (Rules 1, 2 and 3.)
7. **A quiet HUD:** at most 3 small, matching pills, quieter than the content, with no redundant icons or labels. (Rules 12, 35, 41 and 42.) Use Tufte's data-ink idea to make the street the star.
8. **Fixed bilingual pattern with correct bidi:** Arabic first and larger, English second and muted, using `lang` and `dir` plus logical CSS. (Rules 18, 23, 24 and 25.)
9. **Instant, gentle feedback:** a pressed state within 100 ms, kind correction, no timers, and no flashing or shaking. (Rules 36, 39 and 40.)
10. **Calm motion and one token file:** 150 to 300 ms ease-out, fades under reduced motion, and every colour, radius and shadow from shared tokens. (Rules 44 and 45.) This keeps it peaceful and keeps it consistent as the game grows.

---

## Sources (for `docs/SOURCES.md`)
- Lidwell et al., *Universal Principles of Design*, Rockport, 2003; 2nd ed. 2010. Affiliation unconfirmed. Non-Muslim source, used because no Muslim source covers general UI principles.
- D. Norman, *The Design of Everyday Things*, revised ed., Basic Books, 2013.
- J. Nielsen, "10 Usability Heuristics for User Interface Design", NN/g. https://www.nngroup.com/articles/ten-usability-heuristics/ (not fetched this session; host blocked).
- D. Rams, "Ten principles for good design", Vitsœ. https://www.vitsoe.com/gb/about/good-design
- Apple, Human Interface Guidelines. https://developer.apple.com/design/human-interface-guidelines (the page body did not render in the fetch tool; numbers are from my knowledge of the HIG).
- Google, Material Design 3. https://m3.material.io (host blocked this session).
- A. Wathan & S. Schoger, *Refactoring UI*, 2018. https://www.refactoringui.com
- J. Wagemans et al., "A century of Gestalt psychology in visual perception", *Psychological Bulletin* 138(6), 2012.
- E. Tufte, *The Visual Display of Quantitative Information*, 2nd ed., Graphics Press, 2001.
- W3C, WCAG 2.2 (2023). https://www.w3.org/TR/WCAG22/ and the 2.5.8 Understanding page (verified in the earlier note `game_ui_dialogue_arabic.md`).
- Hodent, *The Gamer's Brain*, CRC Press, 2017.
- E. Fagerholt & M. Lorentzon, *Beyond the HUD*, Chalmers University of Technology, 2009.
- Game Accessibility Guidelines. https://gameaccessibilityguidelines.com
- Microsoft, Xbox Accessibility Guideline 104 (Text display). https://learn.microsoft.com/gaming/accessibility/xbox-accessibility-guidelines/104
- W3C, Arabic Layout Requirements (ALReq). https://www.w3.org/TR/alreq/
- W3C i18n, "Inline markup and bidirectional text in HTML". https://www.w3.org/International/articles/inline-bidi-markup/

## Not verified / open
- The exact current numbers on the NN/g, Material 3 and Apple HIG pages could not be re-fetched in this session (network). They match long-standing published values, but re-check them when the hosts are reachable.
- The Arabic size and line-height values (20 to 24 px, 1.8 to 2.1) are working values triangulated from practitioner reports and one children's study. No controlled adult study on phones was found. Confirm them with a real-phone screenshot comparison (see `bubbles_and_fonts.md`).
- Values marked [my value] are design choices, not published standards.
