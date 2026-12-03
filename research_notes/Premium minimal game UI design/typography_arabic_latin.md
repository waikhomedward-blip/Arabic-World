# Typography for a bilingual Arabic–English phone game UI (free fonts, late 2026)

Research date: 3 Dec 2026. Network note: w3.org, software.sil.org, material.io, fonts.google.com specimen pages and most blogs could not be reached from this session. Two sources could: `raw.githubusercontent.com/google/fonts` (the official Google Fonts source repo: METADATA.pb and OFL.txt per family) and the Google Fonts CSS2 API (`fonts.googleapis.com/css2`). Much of the evidence below is therefore **my own measurement** of the exact woff2 files Google Fonts serves, using fontTools 4.69.1 and HarfBuzz (uharfbuzz). These are labelled "own measurement". Method: the Arabic-subset woff2 was downloaded from the CSS2 API on 3 Dec 2026 and converted to TTF. Nine vowelled test phrases were then shaped (e.g. كَتَبَ الطَّالِبُ دَرْسَهُ، شُكْرًا، خُبْزٌ وَمَاءٌ، أَنَا بِخَيْرٍ، فِي ٱلْبَيْتِ), and the highest and lowest ink, including every mark, was recorded in em units. Scripts: scratchpad `scripts/an.py`. The current game ships `app/public/fonts/scheherazade-new-arabic-400.woff2` (79,168 B) and `-700.woff2` (89,488 B), both Scheherazade New v4.500, 1,425 glyphs (own measurement of the repo files).

Designers are credited by foundry/project where possible; full credits are in each family's METADATA.pb linked below.

---

## 1. Candidate Arabic typefaces: tashkeel, weights, look, learner-friendliness

### Takeaway
Two families stand out for vowelled learner text. **Noto Naskh Arabic** (variable 400–700, no Reserved Font Name, all tashkeel stays inside its own line box) is clean, contemporary-neutral and sized well. **Scheherazade New**, the current font, has the most generous mark spacing but a more traditional, bookish look, separate static files per weight, and a Reserved Font Name. For an Arabic sans companion or Arabic UI labels, **IBM Plex Sans Arabic** (premium, matched to IBM Plex Sans) and **Readex Pro** (legibility-research sans, tiny file) are the strongest. Both need extra line-height because their marks overflow the font's default line box.

### Cited Findings
**Licences and axes (all are SIL OFL 1.1 per Google Fonts METADATA.pb):**
- Noto Naskh Arabic: designer "Google", licence OFL, axis wght 400–700, added 2020-11-19. — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/notonaskharabic/METADATA.pb)
- Noto Sans Arabic: OFL, axes wdth 62.5–100 and wght 100–900. — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/notosansarabic/METADATA.pb)
- Noto Kufi Arabic: OFL, wght 100–900. — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/notokufiarabic/METADATA.pb)
- Amiri (Khaled Hosny, Sebastian Kosch): OFL, static 400/700, with italics. — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/amiri/METADATA.pb)
- Scheherazade New (SIL): OFL, static 400/500/600/700. — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/scheherazadenew/METADATA.pb). Medium and SemiBold were added in v4.000. — [SIL font news](https://groups.google.com/a/groups.sil.org/g/sil-font-news/c/GwH067InYRU)
- IBM Plex Sans Arabic (Mike Abbink, Bold Monday, Khajag Apelian, Wael Morcos): OFL, static 100–700 (7 weights). — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexsansarabic/METADATA.pb)
- Readex Pro: OFL, axes wght 160–700 and HEXP 0–100, Arabic + Latin. — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/readexpro/METADATA.pb). It is described as a legibility-focused Arabic extension of the Lexend research approach. — [Material blog via search](https://material.io/blog/readex-pro-legibility-arabic-type-design)
- Alexandria (Mohamed Gaber and co-designer): OFL, wght 100–900. Cairo (Mohamed Gaber, Accademia di Belle Arti di Urbino): OFL, wght 200–1000, slnt −11–11. El Messiri: OFL, wght 400–700. — [Alexandria](https://raw.githubusercontent.com/google/fonts/main/ofl/alexandria/METADATA.pb), [Cairo](https://raw.githubusercontent.com/google/fonts/main/ofl/cairo/METADATA.pb), [El Messiri](https://raw.githubusercontent.com/google/fonts/main/ofl/elmessiri/METADATA.pb)
- Tajawal (Boutros Fonts): OFL, static 200–900. Almarai (Boutros Fonts, Mourad Boutros): OFL, 300/400/700/800. — [Tajawal](https://raw.githubusercontent.com/google/fonts/main/ofl/tajawal/METADATA.pb), [Almarai](https://raw.githubusercontent.com/google/fonts/main/ofl/almarai/METADATA.pb)
- Rubik: OFL, wght 300–900, Arabic + Hebrew + Cyrillic + Latin. Vazirmatn (Saber Rastikerdar): OFL, wght 100–900. Markazi Text: OFL, wght 400–700. Reem Kufi (Khaled Hosny, Santiago Orozco): OFL, wght 400–700. — [Rubik](https://raw.githubusercontent.com/google/fonts/main/ofl/rubik/METADATA.pb), [Vazirmatn](https://raw.githubusercontent.com/google/fonts/main/ofl/vazirmatn/METADATA.pb), [Markazi Text](https://raw.githubusercontent.com/google/fonts/main/ofl/markazitext/METADATA.pb), [Reem Kufi](https://raw.githubusercontent.com/google/fonts/main/ofl/reemkufi/METADATA.pb)
- Harmattan (SIL): OFL, 400–700 static. Lateef (SIL): OFL, 200–800 static. Baloo Bhaijaan 2 (Ek Type): OFL, wght 400–800. Mada (Khaled Hosny, Paul D. Hunt): OFL, wght 200–900. — [Harmattan](https://raw.githubusercontent.com/google/fonts/main/ofl/harmattan/METADATA.pb), [Lateef](https://raw.githubusercontent.com/google/fonts/main/ofl/lateef/METADATA.pb), [Baloo Bhaijaan 2](https://raw.githubusercontent.com/google/fonts/main/ofl/baloobhaijaan2/METADATA.pb), [Mada](https://raw.githubusercontent.com/google/fonts/main/ofl/mada/METADATA.pb)
- **New in 2026:** **Firjar** (Yazeed Omar; project repo github.com/Mestaratype/Firjar). OFL, Arabic + Latin, axes wdth 75–125 and wght 100–800. The METADATA.pb gives date_added 2026-10-15. — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/firjar/METADATA.pb). A blog dates its arrival to 10 Nov 2026. — [fontalternatives.com via search](https://fontalternatives.com/blog/new-free-fonts-november-2026/) (conflicting date; the repo metadata is primary).
- The same blog calls **Agrave Pro** (Daan Jobsis, wght 100–700) a bilingual Arabic/Latin face. The Google Fonts METADATA.pb lists only latin, latin-ext and menu subsets, so it is **not an Arabic font**. — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/agravepro/METADATA.pb), contradicting [fontalternatives.com](https://fontalternatives.com/blog/new-free-fonts-november-2026/)
- Google's Arabic catalogue was reviewed by Mohamed Gaber for "the placement of diacritic marks and ligatures". — [Google Design, "Modernizing Arabic Type for a Digital Audience"](https://www.design.google/library/modernizing-arabic-typography-type-design)

**Own measurement: tashkeel ink vs the font's default line box.** All values are in em, from the Google Fonts Arabic-subset files. "Normal line" is hhea ascent + descent + gap, the line box at CSS `line-height: normal`. "Ink" is the highest and lowest ink in the vowelled test phrases. If ink is taller than the normal line, marks overflow it: they collide with the line above or below, or are clipped by `overflow:hidden` boxes. "Alef" is the alef height, a rough guide to how big the font looks.

| Font | Alef height | Normal line | Ink (low…high) | Ink height | Overflows default box? | Notes |
|---|---|---|---|---|---|---|
| Scheherazade New | 0.70 | 2.04 | −0.69…+1.25 | 1.94 | no | the most room for marks; very tall line |
| Noto Naskh Arabic | 0.67 | 1.70 | −0.43…+1.06 | 1.49 | no | compact, all marks inside the box |
| Noto Sans Arabic | 0.71 | 2.11 | −0.49…+1.13 | 1.62 | no | |
| Noto Kufi Arabic | 0.76 | 1.90 | −0.56…+1.14 | 1.70 | no | |
| Amiri | 0.70 | 1.76 | −0.63…+1.22 | 1.85 | above | |
| Harmattan | 0.53 | 1.70 | −0.47…+0.83 | 1.30 | no | looks small |
| Lateef | 0.53 | 1.45 | −0.45…+0.86 | 1.30 | no | looks small |
| Baloo Bhaijaan 2 | 0.67 | 1.71 | −0.51…+1.07 | 1.59 | no | rounded, playful |
| Cairo | 0.72 | 1.87 | −0.43…+1.05 | 1.48 | no | |
| Firjar (2026) | 0.64 | 1.40 | −0.35…+0.94 | 1.29 | no | compact |
| IBM Plex Sans Arabic | 0.74 | 1.50 | −0.59…+1.11 | 1.70 | yes, both | needs line-height ≥1.8 |
| Readex Pro | 0.74 | 1.25 | −0.54…+1.18 | 1.73 | yes, both | needs ≥1.8 |
| Alexandria | 0.82 | 1.22 | −0.57…+1.20 | 1.77 | yes, both | very large-looking |
| Almarai | 0.72 | 1.12 | −0.56…+1.16 | 1.72 | yes, both | |
| Rubik | 0.75 | 1.19 | −0.50…+1.01 | 1.51 | yes, both | |
| Mada | 0.62 | 1.30 | −0.58…+1.01 | 1.60 | yes, both | |
| Markazi Text | 0.51 | 1.20 | −0.49…+0.85 | 1.34 | yes, both | looks small |
| Reem Kufi | 0.80 | 1.50 | −0.49…+1.32 | 1.81 | yes, both | display only |
| Tajawal | 0.65 | 1.20 | −0.42…+0.98 | 1.41 | yes, both | USE_TYPO_METRICS off; typo ascender only 0.64 |
| Vazirmatn | 0.67 | 1.56 | −0.52…+1.05 | 1.56 | above (just) | |
| El Messiri | 0.66 | 1.56 | −0.49…+1.06 | 1.55 | above | |

**Own measurement: coverage.** Every font above covers the harakat U+064B–0652, superscript alef U+0670, maddah and hamza marks U+0653–0655, the Arabic comma, semicolon and question mark, and Arabic-Indic digits U+0660–0669. Exceptions: **Tajawal lacks alef wasla U+0671** (used in Quranic and fully vowelled text, e.g. ٱلْبَيْت) and the Persian digit U+06F0. Readex Pro also lacks U+06F0 (irrelevant for Arabic).

**Own measurement: Arabic-subset glyph counts** as Google serves them: Amiri 5,429; Scheherazade New 1,425; Noto Naskh Arabic 1,348; Noto Sans Arabic 1,340; IBM Plex Sans Arabic 1,304; Vazirmatn 541; Markazi Text 461; Readex Pro 228. Readex Pro's low count means it uses mark positioning rather than many precomposed forms. That is fine for rendering, but it hints at a simpler ligature set.

### Inferences
- **Best for vowelled learner text: Noto Naskh Arabic** (first choice) or Scheherazade New (keep). Naskh is the style of printed books and textbooks. Of the two, Noto Naskh has the more modern, even colour and is the more "minimal designer" look. All its marks fit inside its own 1.70 em line box, it is one variable file for all weights 400–700, and it has no Reserved Font Name (see Q5). Scheherazade New has the most vertical room for stacked marks (shadda + vowel, tanwin), which suits beginners. But its 2.04 em line box makes dialogue panels tall, and its look is more traditional and calligraphic.
- **Best Arabic sans (UI labels, buttons, small Arabic chrome): IBM Plex Sans Arabic** (the most "premium brand" look, designed with IBM Plex Sans) or **Readex Pro** (legibility research, tiny file, variable). Both need line-height ≥1.8 for vowelled text. Use them for unvowelled or lightly vowelled UI words, not the main learning text.
- **Not recommended for the core learner text:** Tajawal (bad vertical metrics, no alef wasla), Alexandria and Reem Kufi (display/geometric; marks overflow a lot), Markazi Text, Harmattan and Lateef (small optical size, so they need much bigger px for the same apparent size), Amiri (beautiful but ornate, the heaviest file, marks overflow), Baloo Bhaijaan 2 (playful, childish tone).
- **Firjar** (Oct 2026) is promising: a modern Arabic–Latin pair, wdth+wght variable, 10.5 KB after subsetting. But it is brand-new and has no independent review. Its Latin x-height (0.44) is unusually small, so it will look small next to other Latin faces. Treat it as an experiment, not the default.
- Kufi and geometric sans styles (Noto Kufi, Reem Kufi, Alexandria, Cairo, Almarai) flatten letter shapes. For learners, Naskh letterforms match textbooks and handwriting models better. This is an inference with no study found; see Gaps.

### Gaps
- No independent, published head-to-head legibility test of these Google Fonts families with full tashkeel was found. The search results said the same. — [search summary](https://www.design.google/library/modernizing-arabic-typography-type-design)
- Dot size, dot distinctness and the position of i'jam dots relative to kasra were not measured. They need a visual check of rendered screenshots at 18 px and 24 px on a real phone.
- Could not read SIL's own Scheherazade New page (software.sil.org blocked). SIL's full builds have character-variant features; the Google build has none (own measurement: no ss/cv features in the Google Arabic subset). It also has adjustable line-spacing builds. Neither was verified.

---

## 2. Latin companions and designed Arabic–Latin pairs

### Takeaway
For a minimal, premium look, pair a Naskh Arabic with a quiet humanist or neo-grotesque sans. **Inter** (variable, with an optical-size axis, x-height 0.546) is the safest and best-hinted. **Instrument Sans** gives a more distinctive "design studio" feel. If a single matched system matters more than Naskh warmth, **IBM Plex Sans + IBM Plex Sans Arabic** is the most premium designed pair. Noto Sans + Noto Naskh/Sans Arabic is the most neutral pair.

### Cited Findings
- Inter (Rasmus Andersson): OFL, axes opsz 14–32 and wght 100–900. — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/inter/METADATA.pb)
- Instrument Sans: OFL, wdth 75–100, wght 400–700 (no light weights). — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentsans/METADATA.pb)
- Manrope: OFL, wght 200–800. DM Sans (Colophon Foundry): OFL, opsz 9–40, wght 100–1000. Figtree (Erik Kennedy): OFL, wght 300–900. — [Manrope](https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/METADATA.pb), [DM Sans](https://raw.githubusercontent.com/google/fonts/main/ofl/dmsans/METADATA.pb), [Figtree](https://raw.githubusercontent.com/google/fonts/main/ofl/figtree/METADATA.pb)
- IBM Plex Sans (Mike Abbink, Bold Monday): OFL, wdth 75–100, wght 100–700. The Reserved Font Name "Plex" also applies to Plex Sans Arabic. — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexsans/METADATA.pb), [Plex Arabic OFL.txt](https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexsansarabic/OFL.txt)
- Noto Sans: OFL, wdth 62.5–100, wght 100–900. — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/notosans/METADATA.pb)
- Serifs: Source Serif 4 (Frank Grießhammer), OFL, opsz 8–60, wght 200–900. Newsreader (Production Type), OFL, opsz 6–72, wght 200–800. Fraunces (Undercase Type and team), OFL, opsz 9–144, wght 100–900 plus SOFT and WONK axes. — [Source Serif 4](https://raw.githubusercontent.com/google/fonts/main/ofl/sourceserif4/METADATA.pb), [Newsreader](https://raw.githubusercontent.com/google/fonts/main/ofl/newsreader/METADATA.pb), [Fraunces](https://raw.githubusercontent.com/google/fonts/main/ofl/fraunces/METADATA.pb)
- Lexend (the Latin parent of Readex Pro's approach): OFL, wght 100–900. — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/lexend/METADATA.pb)
- **Own measurement, Latin x-height and cap-height** (OS/2, in em): Inter 0.546/0.728; Manrope 0.540/0.720; Noto Sans 0.536/0.714; Alexandria 0.531/0.700; Vazirmatn 0.528/0.800; Readex Pro 0.525/0.700; Rubik 0.520/0.700; IBM Plex Sans 0.516/0.698; Instrument Sans 0.510/0.720; DM Sans 0.504/0.700; Figtree 0.500/0.700; Fraunces 0.482/0.700; Source Serif 4 0.475/0.670; Firjar 0.440/0.640; Newsreader 0.426/0.670.
- **Own measurement, Latin-subset woff2 size** (Google Fonts, regular, latin subset only; variable files hold all weights): Figtree 11.4 KB; Firjar 10.3 KB; Alexandria 12.8 KB; Noto Sans 13.1 KB; DM Sans 14.2 KB; Manrope 14.4 KB; Readex Pro 14.4 KB; Vazirmatn 16.1 KB; Instrument Sans 16.9 KB; Fraunces 18.0 KB; Rubik 18.9 KB; Source Serif 4 20.1 KB; Newsreader 22.5 KB; IBM Plex Sans 22.6 KB (static, one weight); Inter 23.7 KB.

### Inferences
- **Families with an Arabic and Latin version from the same designers:** IBM Plex Sans + Plex Sans Arabic, Noto Sans + Noto Sans/Naskh Arabic, Readex Pro (both scripts in one file), Rubik, Vazirmatn, Alexandria, Cairo and Firjar. These share weight and colour by design. Of these, only Noto Naskh is a Naskh. The rest pair the Latin with a sans or Kufi Arabic.
- Naskh Arabic is a calligraphic, contrasted style, so its natural Latin partner is either a calm sans, which gives clear contrast between roles, or a contrasted serif. For "minimal and stylish", the sans route (Arabic = content, Latin = UI) reads clearer on a phone.
- Avoid Fraunces and Newsreader for UI glosses: low x-heights and display personality. Source Serif 4 could suit one elegant English title only.
- Serifs and glosses at 12–14 px want a high x-height sans. Inter, Manrope and Noto Sans are best. Instrument Sans and DM Sans are slightly smaller-looking but more characterful.

### Gaps
- Could not view rendered specimens on fonts.google.com (blocked), so judgements of "premium feel" are design inference, not a cited survey.
- No source compared Arabic–Latin optical matching numerically. The size ratios in Q4 come from my own metric measurements.

---

## 3. Rules for vowelled Arabic on screens

### Takeaway
Never letter-space Arabic. Give vowelled lines about 1.7–2.0× line-height, depending on the font's measured ink height. Set Arabic about 1.2–1.35× the Latin px size for equal apparent size. Never put vowelled text in a fixed-height `overflow:hidden` box. Full tashkeel costs readers a little speed (visual crowding) but adds clarity, which justifies generous size and spacing for learners.

### Cited Findings
- CSS Text requires that browsers not insert letter-spacing between the joined letters of cursive scripts. Practice is inconsistent: any non-zero value can disconnect Arabic letters, so tools force `letter-spacing: 0` on Arabic. — [Mozilla bug 1342835](https://bugzilla.mozilla.org/show_bug.cgi?id=1342835); [Arabic Type add-on](https://addons.mozilla.org/en-US/firefox/addon/arabic-type/); W3C i18n tracker [ISSUE-333](https://www.w3.org/International/track/issues/333)
- Breaks depend on the font: with Tahoma, letter-spacing left lam-alif joined but broke lam-meem. — [www-style mailing list via search](https://lists.w3.org/Archives/Public/www-style/2013Jun/0301.html)
- The "100%" size of Arabic fonts varies from one font to another, so Arabic size must be tuned per font. — [www-style list via search](https://lists.w3.org/Archives/Public/www-style/2013Jun/0284.html)
- Diacritic positioning and line height are layout concerns covered in alreq: section 7.3 "Text spacing" and 7.4 "Baselines, line height". — [W3C Arabic Script Resources (2026 draft)](https://www.w3.org/TR/2026/DNOTE-arab-lreq-20260319/); [alreq](https://www.w3.org/TR/alreq/) (full text not reachable)
- Eye-tracking study: with fully diacritised sentences, readers "incurred only a small cost, likely due to increased visual crowding". — [Hermena et al. 2015](https://eprints.whiterose.ac.uk/99470/1/Hermena_et_al._2015_author_final.pdf)
- Follow-up eye-tracking study tested whether disambiguating diacritics change word frequency, length and predictability effects. — [Hermena et al. 2021, PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8592420/)
- Leiden dissertation (2012), "Reading Arabic: legibility studies for the Arabic script" (eye tracking, 72 participants, Beirut): more complex word forms reduce legibility, and "short vowels add a cost to word processing even though they bring with them extra clarity". — [Leiden University](https://www.universiteitleiden.nl/en/research/research-output/humanities/reading-arabic-legibility-studies-for-the-arabic-script)
- General guidance: test fonts at several screen sizes so that diacritics do not overlap ascenders or descenders. — [Medium guide via search](https://medium.com/@harbbaraa15/the-comprehensive-guide-for-arabic-web-font-8c6e382a7119) (secondary source)
- Own measurement: vowelled ink heights range from 1.29 em (Firjar) to 1.94 em (Scheherazade New). Eleven of the 21 fonts tested overflow their own default line box (table in Q1).

### Inferences
- **Line-height.** Use line-height ≥ the measured ink height + about 0.15 em. For Noto Naskh Arabic, multi-line dialogue ≈ **1.75** and a single-line hero word ≈ **1.6** with vertical padding. For Scheherazade New, about **2.0**. For IBM Plex Sans Arabic and Readex Pro, **1.85**. Set the Arabic line-height on the Arabic element itself (unitless), never inherited from Latin UI.
- **Avoid clipping.** No `overflow:hidden` or fixed `height` on vowelled text. Allow bubble padding of about 0.35 em above and below. In canvas or WebGL text, measure with `actualBoundingBoxAscent/Descent`, not font size.
- **Minimum sizes.** Treat **20 px** as the floor for any vowelled Arabic and **24 px** for reading lines. These are inferences from mark size: at 18 px a fatha in Noto Naskh is roughly 2 px thick. Unvowelled Arabic UI labels can go to 16–18 px. Latin glosses: 13 px minimum, 14 px preferred.
- **Letter-spacing.** Use `:lang(ar), [dir=rtl] { letter-spacing: 0 !important; word-spacing: normal; }`. Do not use `text-transform` or `font-variant: small-caps` on Arabic. Do not use justification with kashida in UI.
- **Optical size.** Arabic needs about 1.2–1.35× the Latin px to look equal. Example: Noto Naskh alef height 0.67 em vs Inter cap height 0.728 em, but Arabic letter bodies sit far below the alef, so match the body visually, not the alef.
- **Numerals.** Show Western digits (0–9) in English UI. When teaching numbers, show Arabic-Indic (٠–٩) and Western side by side. All the top candidates cover U+0660–0669.
- **Punctuation.** Use the Arabic comma ، (U+060C), semicolon ؛ (U+061B) and question mark ؟ (U+061F) in Arabic strings, never the Latin ones.
- **Bidi.** Put `lang="ar" dir="rtl"` on every Arabic element and `dir="auto"` on user input. Wrap mixed inline runs in `<bdi>` or use `unicode-bidi: isolate`. Use CSS logical properties (`margin-inline-start`, `text-align: start`). Isolate English glosses inside Arabic bubbles so punctuation does not jump sides.
- **Aligning mixed scripts.** Put Arabic and its English gloss on separate lines (stacked) rather than inline. This avoids baseline and size mismatch. If inline is needed, align on the baseline and scale Arabic up by about 1.25×.
- **Shaping safety.** Never split a vowelled word across spans, for example to colour one letter or a root. In most browsers that breaks joining or mark attachment. Colour whole words, or use ZWJ (U+200D) carefully and test.

### Gaps
- Could not fetch the alreq text (w3.org blocked), so no direct quotes on line height or mark stacking from it.
- No study found that gives a numeric minimum px size for vowelled Arabic on phones. The 20/24 px floors are inferences.
- Apple HIG and Material guidance for Arabic were not reachable.

---

## 4. Recommended type system for Arabic World

### Takeaway
Use two families only. **Arabic content: Noto Naskh Arabic, variable 400–700.** It replaces the two Scheherazade files with one smaller file, keeps all marks inside the line box, and looks more modern and minimal. **Latin UI and glosses: Inter, variable** (or Instrument Sans for more character). Use a 1.25 (major-third) scale anchored at 16 px Latin, with Arabic one step larger than the Latin in the same role.

### Cited Findings
- Noto Naskh Arabic wght 400–700 variable, OFL, no Reserved Font Name. — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/notonaskharabic/METADATA.pb), [OFL.txt](https://raw.githubusercontent.com/google/fonts/main/ofl/notonaskharabic/OFL.txt)
- Inter opsz 14–32, wght 100–900, OFL. — [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/inter/METADATA.pb)
- Own measurement: Noto Naskh ink height 1.49 em within a 1.70 em line; Inter x-height 0.546 and cap-height 0.728.

### Inferences
**Proposed scale** (Latin base 16 px, ratio 1.25; Arabic sizes rounded):

| Role | Script | Size px | Weight | Line-height | Notes |
|---|---|---|---|---|---|
| Hero / featured word | Arabic | 44 (up to 48 on wide phones) | 500 | 1.5 + padding | single line, fully vowelled |
| Hero gloss | Latin | 15 | 500 | 1.3 | under the hero word; uppercase not needed |
| Dialogue line (bubble/panel) | Arabic | 26 | 400 | 1.75 | max ~22 characters per line on phones |
| Dialogue translation/gloss | Latin | 14 | 400 | 1.4 | muted ink (~65% contrast tone, still WCAG AA) |
| Answer option / button | Arabic | 24 | 500 | 1.6 | min tap target 48 px tall |
| Option gloss | Latin | 13 | 400 | 1.3 | |
| UI label / chip (Latin) | Latin | 16 | 500 | 1.25 | sentence case |
| UI label (Arabic, unvowelled) | Arabic | 20 | 500 | 1.5 | |
| Caption / meta | Latin | 12–13 | 400 | 1.35 | slight +0.01 em tracking allowed on Latin only |
| Title (Latin) | Latin | 32–40 | 600 | 1.1 | −0.01 to −0.02 em tracking on Latin only |

- **Weights:** keep to three: 400, 500 and 600/700. The variable Arabic file makes 500 free. Use 500 for featured Arabic: it reads crisper on phone screens without looking heavy.
- **Font stacks:** Arabic: `"AW Naskh", "Noto Naskh Arabic", "Geeza Pro", serif`. Latin: `"AW Sans", Inter, system-ui, sans-serif`. Add `size-adjust` in the `@font-face` for the system fallback to limit layout shift.
- **Alternatives:**
  - (a) Keep Scheherazade New for maximum mark spacing and add Inter. Raise dialogue line-height to 2.0.
  - (b) One-system premium look: IBM Plex Sans Arabic + IBM Plex Sans. Vowelled line-height 1.85. Note the "Plex" Reserved Font Name (Q5).
  - (c) Readex Pro only, one file for both scripts. Very light and legibility-researched, but its Arabic is a sans, which is less like textbook Naskh.
- Verify on real phone screenshots before adopting (project Definition of Done). In particular, check shadda+kasra, tanwin kasra under ي, and hamza-under-alef with kasra at 20 px.

### Gaps
- The scale has not been tested in the game yet. Values come from metric measurements and common practice, not from a cited style guide.

---

## 5. Web performance and licensing for self-hosting

### Takeaway
Self-host woff2, subset to the Arabic characters actually used, preload only the regular Arabic face, and use `font-display: swap` with a metric-matched fallback. Noto Naskh Arabic subset to the game's range is **22 KB for all weights 400–700**, against 168.6 KB shipped today for Scheherazade 400 + 700. Mind the Reserved Font Names: Scheherazade New ("Scheherazade", "SIL") and IBM Plex ("Plex") have them, Noto does not.

### Cited Findings
- OFL text: fonts "can be bundled, embedded, redistributed and/or sold with any software provided that any reserved names are not used by derivative works". Condition 2: each copy must contain the copyright notice and licence, which can be included "as stand-alone text files, human-readable headers or" metadata. — [OFL.txt (Noto Naskh Arabic)](https://raw.githubusercontent.com/google/fonts/main/ofl/notonaskharabic/OFL.txt)
- Scheherazade New: "Copyright (c) 1994-2026, SIL Global … with Reserved Font Names "Scheherazade" and "SIL"". — [OFL.txt](https://raw.githubusercontent.com/google/fonts/main/ofl/scheherazadenew/OFL.txt)
- IBM Plex Sans Arabic: "Copyright © 2017 IBM Corp. with Reserved Font Name "Plex"". — [OFL.txt](https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexsansarabic/OFL.txt)
- Readex Pro: Reserved Font Name "RevReading Lexend". — [OFL.txt](https://raw.githubusercontent.com/google/fonts/main/ofl/readexpro/OFL.txt)
- No Reserved Font Name: Noto Naskh Arabic and Noto Sans Arabic ("The Noto Project Authors"), Amiri, Vazirmatn, Markazi Text, Inter, Instrument Sans, Firjar. — OFL.txt files under [google/fonts/ofl](https://github.com/google/fonts/tree/main/ofl)
- Google Fonts serves each family as separate woff2 files per subset ("arabic", "latin", "latin-ext", "math", "symbols"…), each with `unicode-range` and `font-display: swap`. Variable families are served as one file with `font-weight: 400 700`. — [Google Fonts CSS2 API response](https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400..700&display=swap) (own fetch)
- **Own measurement, Google's Arabic-subset woff2 sizes** (one file per weight for static fonts, one file for all weights if variable). Variable files: Noto Naskh Arabic 94.0 KB; Noto Sans Arabic 166.0 KB; Noto Kufi 123.7 KB; Readex Pro 22.9 KB; Vazirmatn 46.3 KB; Markazi 41.3 KB; Alexandria 31.3 KB; Cairo 30.9 KB; Rubik 32.5 KB; Mada 27.4 KB; Baloo Bhaijaan 2 38.4 KB; El Messiri 22.3 KB; Reem Kufi 12.3 KB; Firjar 17.5 KB. Static files, 400 / 700: Scheherazade New 79.4 / 89.4 KB; Amiri 108.6 / 100.0 KB; IBM Plex Sans Arabic 42.8 / 44.3 KB; Harmattan 135.7 / 132.5 KB; Lateef 62.0 / 67.7 KB; Almarai 31.7 / 32.9 KB; Tajawal 8.9 / 9.0 KB.
- **Own measurement, after subsetting with `pyftsubset`** to U+0020–002F, U+0621–0652, U+0660–066C, U+0670–0671, U+060C, U+061B, U+061F, U+0640, U+200C–200F and U+25CC, with all layout features kept, as woff2: Noto Naskh Arabic (variable, all weights) **22.0 KB**; Noto Sans Arabic (variable 100–900 + wdth) 34.1 KB; Readex Pro (variable) 20.7 KB; Vazirmatn (variable) 27.0 KB; Markazi (variable) 27.9 KB; Alexandria (variable) 23.0 KB; Firjar (variable) 10.5 KB; Scheherazade New (400 only) 18.2 KB; IBM Plex Sans Arabic (400 only) 15.6 KB; Amiri (400 only) 42.8 KB.

### Inferences
- **Subset and rename for safety.** Subsetting creates a "Modified Version" under the OFL. For fonts with a Reserved Font Name (Scheherazade New, IBM Plex, Readex Pro), self-subsetting may require renaming the font's internal names away from the reserved name. Noto Naskh Arabic has no reserved name, which avoids the issue. The game currently ships files with 1,425 glyphs, identical to Google's own Arabic subset of Scheherazade New v4.500, so they are probably unmodified Google-served files. Ship `OFL.txt` next to every font in `app/public/fonts/`.
- **Recommended setup:**
  - One `@font-face` for the Arabic variable woff2: `font-weight: 400 700`, `font-display: swap`, `unicode-range` for Arabic.
  - `<link rel="preload" as="font" type="font/woff2" crossorigin>` for that Arabic file only.
  - Latin Inter variable woff2, latin subset (~24 KB), not preloaded, `font-display: swap` (or `optional` for the UI if layout shift is visible).
  - Fallback `@font-face` with `size-adjust`, `ascent-override` and `descent-override` mapped to system fonts to cut layout shift.
- **Total font budget** for the recommendation: about 22 KB Arabic + about 24 KB Latin, roughly 46 KB, against 168.6 KB today.
- Do not subset away GSUB/GPOS features (`mark`, `mkmk`, `init`/`medi`/`fina`, `rlig`, `ccmp`). Keep U+25CC (dotted circle), needed for showing a lone haraka in lessons. Regenerate the subset whenever new characters enter the content; add a lab check that every Arabic codepoint in content is in the shipped font.
- Quran text (sanctuary scenes, ٱ and Quranic marks U+06D6–06ED) needs a wider subset or a separate lazily loaded file. Noto Naskh and Scheherazade cover these. Tajawal does not even have U+0671.

### Gaps
- Could not read the OFL-FAQ on whether web subsetting counts as using a Reserved Font Name (scripts.sil.org/software.sil.org blocked). Needs checking before self-subsetting Scheherazade New or Plex.
- Did not measure real-device load times. Did not check whether the Noto Naskh variable file renders identically in iOS Safari at intermediate weights such as 500.
