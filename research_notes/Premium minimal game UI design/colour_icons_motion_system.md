# Premium minimal visual system for a calm Hijazi phone game UI (colour, icons, surfaces, ornament, motion, tokens)

Research date: 2 Dec 2026. Method: web search (about 15 queries) plus local contrast maths. Network note: m3.material.io, www.w3.org and isohedral.ca could not be fetched from this session (host not allowed), so those pages are cited from search snippets or well-known references and marked where unverified. All contrast ratios below were computed locally with the WCAG 2.x relative-luminance formula (script in session scratchpad, not committed).

## Colour: deriving a refined palette from the place and its crafts

### Takeaway
No official Al-Balad / Jeddah Historic District colour palette was found publicly. The Saudi cultural brands that do publish colour thinking (Diriyah, AlUla) derive one hero colour from a local building material and keep everything else earthy and quiet. Do the same: ink from sea-shadow, neutrals from limewash and coral stone, one accent from green rawasheen teak, and a terracotta "clay" for warnings. Build and check it in OKLCH, and verify with WCAG 2.2 ratios, not by eye.

### Cited Findings
- Rawasheen colours: one source lists three main colours, "the natural brown, which is the most common; green, which started to be widely used since 1932", plus blue. Another lists "wooden, shades of brown, and green". — [Saudipedia: Al-Rawashin](https://saudipedia.com/en/al-rawashin); [Travel Tomorrow](https://traveltomorrow.com/discovering-jeddahs-rawashin-a-heritage-that-defies-history/)
- Rawasheen were mostly teak imported from India, Indonesia and Malaysia. Coloured glass panels (blue, green, amber) are mentioned as part of the Hejazi style. — [Saudi Gazette](https://saudigazette.com.sa/article/177433); [Bayut blog](https://www.bayut.sa/blog/en/explore-saudi/al-rawashin-saudi-arabia/) (blog, secondary)
- The Jeddah Historic District programme is run under the Ministry of Culture. Its signage and architecture are documented on Google Arts & Culture. No published colour codes were found. — [Vision 2030: Jeddah Historic District](https://vision2030.gov.sa/en/projects/jeddah-historic-district/); [Google Arts & Culture: Historical Jeddah signages](https://artsandculture.google.com/incognito/asset/historical-jeddah-signages-jeddah-historic-district-ministry-of-culture/FwF8x6uyxuJvQQ)
- A 2026 Leeds PhD thesis studies Al-Balad shop-sign standardisation and visual identity (relevant, but colour values were not in the snippet). — [White Rose eTheses](https://etheses.whiterose.ac.uk/id/eprint/39137/)
- Diriyah: Diriyah Company and the Pantone Color Institute made "Diriyah Tan", a single golden-tan colour "derived from a rich blend of mud brick materials" to anchor the "City of Earth" brand across marketing. — [Pantone case study](https://www.pantone.com/na/en-us/articles/case-studies/diriyah-tan-pantone-color); [Arab News](https://www.arabnews.pk/node/2596465)
- A document titled "Diriyah Brand Guidelines" (authorship unverified) lists values such as "earth", "human scale" and "modest magnificence". — [PDF](https://strapi.wasmenia.com/uploads/Diriyah_Brand_Guidelines_e66b973fc5.pdf)
- AlUla: the Royal Commission for AlUla's rebrand uses "a palette of earthy colours" that reflects the landscape and monuments. RCU's AlUla Design Studio publishes an "AlUla natural colours" document (May 2020). Design Space AlUla's identity (Clara Sancho Studio with 29Letters) grew out of photographic research on site. — [sa-fe.org](https://sa-fe.org/new-brand-identity-for-alula/); [RCU natural colours PDF](https://uds.rcu.gov.sa/media/zijb1ole/rcu_alulanaturalcolours.pdf); [29LT blog](https://blog.29lt.com/2024/02/18/design-space-alula-logo-custom-type)
- OKLCH tooling: Evil Martians argue that OKLCH lets a team "define a formula, choose a few colors, and an entire design system palette is automatically generated". Their open-source Harmony palette pairs OKLCH with APCA contrast and ships CSS variables with RGB fallbacks. Their oklch-picker and apcach (which supports both WCAG and APCA) are free tools. — [Evil Martians: OKLCH in CSS](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl); [Harmony on GitHub](https://github.com/evilmartians/harmony); [OKLCH ecosystem](https://evilmartians.com/chronicles/exploring-the-oklch-ecosystem-and-its-tools)
- APCA is not yet a WCAG standard, so for compliance check WCAG 2 ratios as well. — [Evil Martians Harmony](https://evilmartians.com/opensource/harmony) (as summarised in search results)
- WCAG 2.2 thresholds (standard reference; page not fetchable from this session): text 4.5:1 (1.4.3 AA), large text 3:1, and non-text UI components and meaningful graphics 3:1 against adjacent colours (1.4.11). — [W3C Understanding 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- Computed here for the CURRENT UI: brown #2b1d14 on beige #f6ead6 = 13.7:1 (fine). Gold #ffd38a on beige = 1.18:1, which fails any use as text or icon on light surfaces. Gold on brown = 11.6:1. (Local calculation.)

### Inferences
- The premium Saudi heritage brands use restraint: one material-derived signature colour and earthy neutrals, not many saturated hues. For Arabic World, the obvious signature is rawasheen green (teak painted green), with coral-stone and limewash as neutrals. Gold should drop to a small brass detail.
- Over a 3D scene you cannot guarantee the background, so text must never sit straight on the scene. Put it on a solid or near-solid panel whose colour is a token. Contrast is then checked panel-to-text, which is deterministic and can be unit-tested.
- Status colours: "correct" = rawasheen green, "try again" = clay/terracotta (warm and calm, not alarm red). Always pair the colour with an icon or text, because red/green alone fails colour-blind players.

### Gaps
- No official hex/Pantone values were found for Jeddah Historic District, Ithra or the AlUla palettes (the PDFs only gave tables of contents or copyright lines in snippets). The proposed colours are derived by eye from descriptions, not sampled from licensed photographs.
- Coral-stone and limewash colour measurements (spectral or photographic) were not found.

## Iconography: free families, licences, consistency, replacing emoji

### Takeaway
Use **Phosphor** (MIT), one weight only ("regular", or "light" for a more refined look), as the single icon family. It has six weights, a 256-unit grid and a wide set of everyday objects (water, sun, bread, house, book, clock). Lucide (ISC) and Tabler (MIT) are good fallbacks. Avoid SF Symbols, which are licensed for Apple-platform apps. Replace every emoji, because emoji render differently on each OS and break the look.

### Cited Findings
- Phosphor is MIT ("MIT © Phosphor Icons"). Tabler Icons are MIT (© Paweł Kuna). Lucide is ISC, with parts derived from Feather (MIT, © Cole Bemis), so both notices must be kept. Practically, all three only require keeping the licence notice in the source or distribution; UI attribution is optional. — [dev.to licence write-up](https://dev.to/usapopopooon/what-i-didnt-know-about-icon-library-licenses-and-you-might-not-either-30of); [Lucide licence discussion](https://github.com/lucide-icons/lucide/discussions/4236); [Phosphor LICENSE mirror on CTAN](https://ctan.uib.no/fonts/phosphoricons/LICENSE)
- Comparison of Lucide, Tabler and Phosphor for UI fit. — [dev.to: Lucide vs Tabler vs Phosphor](https://dev.to/svgicons/lucide-vs-tabler-vs-phosphor-which-free-icon-set-fits-your-ui-4ocl)
- Material Symbols are "licensed under the Apache License Version 2.0" (variable font with fill, weight, grade and optical-size axes). — [Google Fonts: Material Symbols guide](https://developers.google.com/fonts/docs/material_symbols)
- SF Symbols: Apple's terms treat them as "system-provided images" under the Xcode/Apple SDK licence. They cannot be used in app icons or logos, and forum posters read the licence as limited to apps for Apple platforms. A cross-platform web game is therefore at best unclear. Exclude them. — [Apple Developer Forums 757407](https://developer.apple.com/forums/thread/757407); [Apple Developer Forums 706089](https://developer.apple.com/forums/thread/706089)
- Heroicons (MIT) and Iconoir (MIT): licences not confirmed by search this session. They are widely known as MIT but should be checked in each repo's LICENSE file before use. — (no source retrieved; see Gaps)

### Inferences
- Consistency rules: one family, one weight, one stroke (Phosphor regular is about 1.5px at 24px, light about 1px), sizes 20/24/32 only, `currentColor` fill so icons take token colours, and icons centred on the same grid. Do not mix families. If an icon is missing, draw it on Phosphor's grid with its stroke and corner style.
- Check every icon against the hard rules. Phosphor includes `smiley`, `user`, `person` and animal heads; ban those, because they are figures or faces. Keep an allow-list of icon names in code and test it.
- Ship icons as inline SVG via a small sprite of only the icons used, not the whole font. Keep the MIT notice in `THIRD_PARTY_LICENSES` / `docs/SOURCES.md`.
- Suggested mapping from current emoji: 📖 → `book-open`, 📅 → `calendar-blank`, 🕘 → `clock`, ✨ → `sparkle` (or drop it; sparkles read as gamified), ☀️ → `sun`.

### Gaps
- No up-to-date (late-2026) icon counts verified. Heroicons/Iconoir licence text not retrieved.

## Surfaces and depth: frosted vs solid, radii, borders vs shadows, backdrop-filter cost

### Takeaway
Over a live WebGL scene on phones, prefer **solid or 92–96% opaque tinted panels with a 1px hairline border and one soft shadow level**, not real `backdrop-filter` blur. Blur over a constantly changing canvas is a known GPU cost, varies across browsers, and looks different on each engine. If blur is used at all, use it on one small element, behind a feature query, and switch it off for reduced transparency and low-end devices.

### Cited Findings
- Developers report "low performance when backdrop-filter: blur(...) is present on top of changing content" on Firefox for Android. — [Mozilla Bugzilla 1732817](https://bugzilla.mozilla.org/show_bug.cgi?id=1732817)
- A Babylon.js forum thread found a small navbar with `backdrop-filter: blur(5px)` over a canvas was a major CPU/GPU cost. — [Babylon.js forum](https://forum.babylonjs.com/t/any-tricks-for-reducing-photodome-cpu-usage/18495)
- Firefox shows "a big slowdown … when enabling the blur filter on an element containing a WebGL canvas". A backdrop-filter animation used "2x more GPU than Chrome". — [Bugzilla 925025](https://bugzilla.mozilla.org/show_bug.cgi?id=925025); [Bugzilla 1769944](https://bugzilla.mozilla.org/show_bug.cgi?id=1769944)
- Chromium developers note that the visual result of blur backdrop-filters "is currently quite different between Chrome, Firefox and Safari". — [blink-dev thread](https://groups.google.com/a/chromium.org/g/blink-dev/c/ZtMnFCHZhMQ)
- web.dev's guide on backdrop-filter covers OS-style frosted surfaces and recommends falling back gracefully when unsupported. — [web.dev: backdrop-filter](https://web.dev/articles/backdrop-filter); support table at [caniuse](https://caniuse.com/backdrop-filter)
- The CSS WG is standardising `prefers-reduced-transparency` ("detects if the user prefers reduced transparency"). — [web.dev: prefers-reduced-motion](https://web.dev/articles/prefers-reduced-motion)

### Inferences
- What reads as "premium": few surface types (2 at most), a consistent small radius family, hairline borders in a warm tone instead of heavy drop shadows, generous padding, and no pill shape on everything. Pills only for chips/tags. Buttons and cards get a medium radius (10–14px), sheets 20px on the top corners only.
- Elevation: e0 flat (inline), e1 hairline plus very soft shadow (cards over the scene), e2 sheet/modal. Shadows should be tinted with the ink colour at low alpha, not pure black.
- Hairline borders separate surfaces; a decorative divider does not need 3:1. Any border that is the only cue for a control (e.g. an outline button, input field) must reach 3:1 per WCAG 1.4.11.

### Gaps
- No controlled benchmark (FPS on a mid-range Android phone) for backdrop-filter over WebGL was found. Evidence is bug reports and forums. The project's own Playwright lab could measure it.

## Ornament: Islamic geometric / rawasheen lattice as subtle UI texture

### Takeaway
Use geometry, never text: a thin 8-fold star or rawasheen-style lattice line generated as SVG, at very low contrast (hairline, 6–12% opacity) for dividers, sheet headers and the loading state. Generate it procedurally with Hankin's "polygons-in-contact" method, which is well documented academically, rather than copying a pattern of unclear licence.

### Cited Findings
- Hankin's method: start from a polygon tiling, take edge midpoints, and send two rays from each at a "contact angle". One real parameter generates a family of star patterns. Kaplan formalised it for design software (Taprats). He no longer develops Taprats and points to Pierre Baillargeon's Alhambra software. — [Kaplan 2005 paper](https://cs.uwaterloo.ca/~csk/publications/Papers/kaplan_2005.pdf); [Kaplan: Islamic Star Patterns page](https://cs.uwaterloo.ca/~csk/other/starpatterns/); [Kaplan 2000](https://cs.uwaterloo.ca/~csk/publications/Papers/kaplan_2000.pdf)
- Bridges paper on recreating a decagonal design with Hankin's grid. Lin and Kaplan (2023) extend it with circle-packing scaffolds. — [Bridges 2008](https://archive.bridgesmathart.org/2008/bridges2008-21.html); [arXiv 2301.01471](https://ar5iv.labs.arxiv.org/html/2301.01471)
- Kaplan's "Generative Zellij" (web) is a procedural pattern project. Open-source candidates include mdgeorge4153/stars (JS/d3 SVG star patterns) and gorenje/islamic_patterns. Their licences were NOT verified. — [Generative Zellij](https://isohedral.ca/generative-zellij/); [github.com/mdgeorge4153/stars](https://github.com/mdgeorge4153/stars); [gorenje/islamic_patterns](https://awesome.ecosyste.ms/projects/github.com%2Fgorenje%2Fislamic_patterns)
- Rawasheen lattices were built for climate: they "diffuse sunlight, let in breezes", which supports using the lattice as a "light-filtering" motif (e.g. panel headers). — [Bayut blog](https://www.bayut.sa/blog/en/explore-saudi/al-rawashin-saudi-arabia/); [Saudipedia](https://saudipedia.com/en/what-are-al-rawashin)

### Inferences
- Implement our own around 60-line generator: square tiling plus contact angle 67.5° gives the classic 8-pointed star. Output one SVG `<pattern>` tile, use `stroke="currentColor"` and `vector-effect: non-scaling-stroke`. It is then CC0/our own, with no licence risk.
- Uses: (a) a 1-line "girih" divider under sheet titles; (b) a faint corner frame on the reward/rest screen; (c) the loading indicator, where the star draws itself once (stroke-dashoffset, 1.2s) or stays static under reduced motion. Never put it behind body text at more than about 8% opacity, never on floors near any Quran content, and never combine it with calligraphy or verses.
- Rawasheen motif: thin vertical slats plus small square grid (mashrabiya-like) work well as a texture on the top of bottom sheets, echoing the balconies in the 3D world. This ties UI to world.

### Gaps
- No well-documented "done well" UI case study (app or game) using Islamic geometry as micro-texture was found within this session's budget.
- Licences of the GitHub generators were not checked; prefer writing our own.

## Motion and micro-interaction for a calm interface

### Takeaway
Calm motion means short, decelerating movements (150–300ms), small distances (4–12px), opacity plus slight translate rather than scale or bounce, and nothing looping. Right/wrong feedback should be a colour/icon change plus at most a 200ms settle or a gentle 2-cycle horizontal nudge, never confetti or stars. Honour `prefers-reduced-motion` by replacing movement with fades.

### Cited Findings
- Material 3's emphasized-decelerate easing is `cubic-bezier(0.05, 0.7, 0.1, 1.0)` (Flutter `Easing.emphasizedDecelerate`). M3 duration tokens run from Short1 = 50ms to ExtraLong4 = 1000ms. — [Flutter Easing class](https://api.flutter.dev/flutter/material/Easing-class.html); [Material Components Android Motion docs](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md)
- Other mature systems publish motion tokens: Shopify Polaris, eBay Playbook, Atlassian ("Applying motion"). These are useful references for naming. — [Polaris motion tokens](https://polaris-react.shopify.com/tokens/motion); [eBay motion tokens](https://playbook.ebay.com/design-system/tokens/motion-tokens); [Atlassian motion](https://atlassian.design/foundations/motion/applying-motion)
- `prefers-reduced-motion` has been "available across browsers since January 2020". Safari introduced it in 2017. iOS setting: Settings > Accessibility > Motion. — [MDN prefers-reduced-motion](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion); [John Kavanagh](https://johnkavanagh.co.uk/articles/respecting-reduced-motion-preferences-in-css/)
- WebKit's "Responsive Design for Motion" explains that vestibular disorders are triggered by large-scale motion, parallax and zooming, and recommends replacing them. — [WebKit blog](https://webkit.org/blog/7551/responsive-design-for-motion/); [web.dev Learn: motion](https://web.dev/learn/accessibility/motion.md.txt)

### Inferences
- Unverified this session (m3.material.io blocked), widely published M3 values: standard `cubic-bezier(0.2, 0, 0, 1)`, medium2 = 300ms, short4 = 200ms. Confirm against the M3 site before quoting as official.
- Apple HIG motion guidance was not retrievable here. Its general principle (purposeful, brief, optional, respectful of Reduce Motion) is consistent with the WebKit article above.
- Disney-principle use in UI: keep only "slow-in/slow-out" (easing), "follow-through" (a 1–2px overshoot at most) and "staging" (one thing moves at a time). Drop "squash and stretch" and "exaggeration", which read as playful/gamified.
- Feedback: correct → the answer chip turns green, a check icon fades in (150ms), optional soft non-melodic click. Wrong → chip turns clay, gentle 2× ±4px horizontal nudge (240ms total), the right answer is revealed calmly. Under reduced motion: no nudge, colour plus icon only. No sounds with pitch sequences (hard rule 4: no music).

### Gaps
- Apple HIG motion page and the official M3 token table were not fetchable. Values above marked accordingly.

## Brand coherence: one-page style guide, token file and automatic enforcement

### Takeaway
Keep one `tokens.css` (custom properties, OKLCH with hex fallback) as the single source of truth, a one-page `docs/STYLE_GUIDE.md` that shows the tokens, and enforce them with Stylelint: raw colours, radii, shadows and durations outside `tokens.css` fail the build. Add a unit test that recomputes WCAG ratios for every declared text/background pair.

### Cited Findings
- `stylelint-declaration-strict-value` (rule `scale-unlimited/declaration-strict-value`) requires that listed properties (e.g. `/color$/`, `z-index`, `border-radius`) use a variable, function or keyword instead of raw values. It checks that a variable is used, not which one. — [npm: stylelint-declaration-strict-value](https://npmjs.com/package/stylelint-declaration-strict-value); [README](https://unpkg.com/stylelint-declaration-strict-value@1.11.1/README.md)
- Mozilla's Firefox codebase uses a `use-design-tokens` Stylelint rule that checks declarations use design-token variables, and `no-base-design-tokens` that forbids using base (primitive) tokens directly. This is a model for "primitive vs semantic" token layers. — [Firefox docs: use-design-tokens](https://firefox-source-docs.mozilla.org/code-quality/lint/linters/stylelint-plugin-mozilla/rules/use-design-tokens.html); [no-base-design-tokens](https://firefox-source-docs.mozilla.org/code-quality/lint/linters/stylelint-plugin-mozilla/rules/no-base-design-tokens.html)
- Evil Martians' Harmony shows the pattern of shipping a palette as CSS variables with fallbacks. — [Harmony on GitHub](https://github.com/evilmartians/harmony)

### Inferences
- Two layers: primitives (`--sand-50`, `--teak-600`) used only inside `tokens.css`, and semantic tokens (`--surface`, `--text`, `--accent`, `--ok`, `--retry`) used everywhere else. That mirrors Mozilla's rule.
- Suite-style checks that fit the existing lab: (1) Stylelint strict-value on colour/radius/shadow/transition properties; (2) a Vitest that parses `tokens.css` and asserts contrast pairs (≥4.5 text, ≥3 UI); (3) a grep test that fails on emoji code points in `app/src/ui`; (4) an icon allow-list test that blocks face/figure icons.

### Gaps
- No published example of a game-specific one-page token guide was reviewed. The format above is a recommendation.

---

### Proposed starting token set (Arabic World, "Morning in Al-Balad")
Contrast ratios computed locally (WCAG 2.x formula).

**Colour (semantic → hex)**
| Token | Hex | Source idea | Key contrast |
|---|---|---|---|
| `--ink` (text, dark surface) | #1C2629 | sea-shadow blue-black | on paper 13.84:1; on stone 10.98:1 |
| `--ink-2` (secondary text) | #4F5B5E | weathered teak grey | on paper 6.29:1; on stone 4.99:1 |
| `--paper` (main surface) | #F6F2EA | limewash in morning light | — |
| `--stone` (raised/alt surface) | #E4D8C4 | coral stone | — |
| `--line` (hairline, decorative only) | #CDBFA8 | stone joint | on paper 1.62:1 (decorative only; never the only cue) |
| `--line-strong` (input/outline borders) | #8A7A62 | — | on paper 3.73:1 (meets 1.4.11) |
| `--accent` / `--ok` (rawasheen green) | #2E6A5C | green-painted teak | on paper 5.64:1; paper text on it 5.64:1; white on it 6.30:1; on stone 4.48:1 (use only for large text/icons on stone) |
| `--sea` (secondary accent, links/info) | #276C69 | Red Sea turquoise, darkened | on paper 5.47:1 |
| `--retry` (wrong answer, warnings) | #93402A | terracotta / clay | on paper 6.25:1; on stone 4.96:1; paper text on it 6.25:1 |
| `--brass` (rare highlight, small details) | #865C17 | brass fittings | on paper 5.29:1 |
| Dark-surface variants (on `--ink`) | `--accent-on-dark` #7CC4BC (7.71:1), `--retry-on-dark` #F0A58F (7.72:1), `--brass-on-dark` #E2BE7A (8.74:1), `--stone` on ink 10.98:1 | | |

OKLCH conversion: author them in OKLCH via the Evil Martians picker, keep these hex values as fallbacks, and keep chroma low (about ≤0.08) for neutrals. Retire #ffd38a gold as a light-surface colour (1.18:1 on beige).

**Type scale** (out of scope for this note; reserve tokens) `--fs-12/14/16/20/24/32`, line-height 1.4 body / 1.2 headings.

**Spacing** (4-pt base): `--space-1` 4, `-2` 8, `-3` 12, `-4` 16, `-5` 24, `-6` 32, `-7` 48 px. Minimum touch target 44×44px.

**Radii**: `--radius-s` 6px (chips, inputs), `--radius-m` 12px (buttons, cards), `--radius-l` 20px (bottom-sheet top corners only), `--radius-full` only for tags and the round icon buttons. No pill buttons by default.

**Borders**: `--border-hair: 1px solid var(--line)`; `--border-control: 1px solid var(--line-strong)`.

**Elevation** (ink-tinted, not black):
- `--elev-0`: none
- `--elev-1`: `0 1px 2px rgb(28 38 41 / .08), 0 2px 8px rgb(28 38 41 / .06)` (cards over the scene)
- `--elev-2`: `0 -2px 24px rgb(28 38 41 / .14)` (bottom sheet / modal)
- Panels over 3D: `--surface-overlay: rgb(246 242 234 / .94)` with no backdrop-filter by default; optional `blur(8px)` only inside `@supports (backdrop-filter: blur(1px))` and `@media (prefers-reduced-transparency: no-preference)`, and only on one element at a time.

**Motion**:
- Durations: `--dur-instant` 100ms (press state), `--dur-fast` 160ms (fades, icon swaps), `--dur-base` 240ms (chips, toasts), `--dur-slow` 360ms (sheets in), `--dur-exit` 200ms (sheets out: exits faster than entries).
- Easings: `--ease-out` `cubic-bezier(0.05, 0.7, 0.1, 1)` (enter; M3 emphasized decelerate), `--ease-standard` `cubic-bezier(0.2, 0, 0, 1)` (move; M3 standard, unverified this session), `--ease-in` `cubic-bezier(0.3, 0, 1, 1)` (exit).
- Distances: 4–12px translate; no scale above 1.02; no loops; one moving element at a time.
- `@media (prefers-reduced-motion: reduce)`: all translate/nudge → opacity-only at `--dur-fast`; loader static.

**Icons**: Phosphor Icons (MIT, © Phosphor Icons), "regular" weight (or "light" across the whole game, never mixed), sizes 20/24/32, `currentColor`, inline SVG sprite of used icons only, allow-list that excludes face/person/animal-head glyphs. Fallback: Lucide (ISC, keep Feather MIT notice).

**Ornament**: own procedural 8-fold star / rawasheen-slat SVG (Hankin method), `stroke: currentColor`, opacity 0.06–0.12, hairline width; dividers, sheet headers, loader only.

### Do / Don't
**Do**
- Put every text element on a token surface, never directly on the 3D scene.
- Use one accent (rawasheen green) and let neutrals do the work. Brass is a rare detail.
- Pair status colour with icon plus words (green check "Right", clay arrow "Try again").
- Use hairline borders and one soft ink-tinted shadow level. Mix radii by role (6/12/20).
- Use one icon family and one weight, a 24px grid and `currentColor`.
- Keep motion short, decelerating and single. Make reduced-motion a fade.
- Generate ornament procedurally and keep it faint and geometric.
- Enforce with Stylelint and a contrast unit test. Keep tokens in one file.

**Don't**
- Don't use emoji as UI icons, or icons with faces, people or animal heads (hard rule 1).
- Don't use calligraphy, verses or religious phrases as decoration. Don't place ornament on floors or near Quran content.
- Don't put pills on everything, use default grey/black drop shadows, or stack several glows/gradients.
- Don't use `backdrop-filter` on multiple or animated elements over the WebGL canvas.
- Don't use gold/yellow text on light surfaces (1.18:1).
- Don't use confetti, stars, bouncing, shaking screens, streak counters or melodic jingles for answers (no gamification, no music).
- Don't use SF Symbols (Apple-platform licence) or any asset whose licence is unclear.
