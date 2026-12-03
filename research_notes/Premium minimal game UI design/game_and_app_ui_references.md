# Premium minimal game and app UI: references and techniques for Arabic World

Research date: 2 Dec 2026. Note on method: in this cloud session, web *search* worked, but page *fetch* was blocked for most hosts (gamedeveloper.com, gamesradar.com, learn.microsoft.com, gameaccessibilityguidelines.com, linear.app). Only developer.apple.com fetched fully. Many findings below come from search snippets of the cited pages, not from full reads. Treat exact numbers as "to confirm" where flagged.

Project-rule note: games are described only by their UI, world and studio. Character details and any named people who would break the project's all-male rule are left out. Florence, Gris, Unpacking and A Short Hike were not researched: describing them meaningfully needs details about their protagonists, so they are left out on purpose (see Gaps).

## 1. Games admired for minimal, beautiful UI: what they did and how

### Takeaway
The best-regarded calm games get their "premium" look mostly by **removing** UI and moving guidance into the world: wind, light, landmarks, sound. What UI is left has one consistent shape language, very little chrome, and a strict "show it only when relevant" rule. A small team (ustwo's Monument Valley team had 8 people) achieved this by treating every screen as a finished illustration and testing with non-gamers.

### Cited Findings
**Ghost of Tsushima (Sucker Punch)**
- Guiding Wind replaces waypoint markers. Information appears only when relevant instead of staying on screen. The stated goal was to keep players "tied into the beauty of Tsushima" rather than playing it "like a video game." — [Twinfinite: open world without the intrusive HUD](https://twinfinite.net/features/things-know-before-starting-ghost-of-tsushima/4); [Android Central creative director interview](https://www.androidcentral.com/ghost-tsushima-creative-director-interview)
- Menus can be adjusted for an even more minimal experience (player-controlled HUD reduction). — [Android Central interview](https://www.androidcentral.com/ghost-tsushima-creative-director-interview)
- Technically the wind is simple: mostly one vector pointing from the player to the current goal, using heuristics and no fluid simulation (Bill Rockenbeck, GDC 2021). — [GDC: How Guiding Wind came to life](https://gdconf.com/news/see-how-ghost-tsushima’s-guiding-wind-came-life-gdc-2021); [Game Developer: vorticles wind](https://gamedeveloper.com/design/using-vorticles-to-simulate-wind-in-i-ghost-of-tsushima-i-)
- Navigation was also carried by landmarks ("Weenies", a theme-park term) in Parker Hamilton's GDC 2021 level-design talk. A secondary summary says some playtesters got lost following the wind, so a traditional fallback stayed available. — [Game Developer: taxonomy of weenies](https://gamedeveloper.com/design/a-taxonomy-of-weenies-the-landmarks-that-define-i-ghost-of-tsushima-i-); [gcores summary (secondary, Chinese)](https://www.gcores.com/articles/168695)

**Journey and Sky (thatgamecompany)**
- For Journey, thatgamecompany removed most traditional online-game features, including the HUD and lobby, to remove distractions. — [MCV: Chen reveals secrets of Journey design](https://www.mcvuk.com/jenova-chen-reveals-secrets-of-journey-design/)
- Journey borrows theme-park guidance and makes it "nearly impossible" to feel lost without a HUD. — [Game Developer: Pixel Pilgrim, exploring Journey](https://www.gamedeveloper.com/design/pixel-pilgrim-exploring-journey)
- Journey rewards cooperation without "the standard bag of goodies (XP, treasure, weapon upgrades)". This is directly relevant to the project's no-XP rule. — [Game Developer: In-Depth, TGC's Journey](https://www.gamedeveloper.com/game-platforms/in-depth-hunicke-and-chen-talk-tgc-s-intriguing-new-i-journey-i-)
- Sky (thatgamecompany's first touch game) had to support movement in 3D "without on-screen controls blocking the graphics." The final design uses "subtle interface rings in each corner" that expand and contract to show range and speed. Casual players "would never put two hands on the screen at the same time," so a two-hand mode was added only later as an option. — [Apple Developer: Behind the Design, Sky](https://developer.apple.com/news/?id=zm47it7t) (fetched in full)
- Chen's principles, quoted by Apple: "The best design is a nudge, rather than a leash." "We are not here to distract you. We are not here to force and bully you to do anything." — [Apple Developer: Behind the Design, Sky](https://developer.apple.com/news/?id=zm47it7t)
- In Sky, text chat is gated behind sitting together on benches. Asynchronous notes are folded paper boats placed in the world, an example of diegetic text. — [PC Gamer: Dark Souls inspired Sky's messages](https://pcgamer.com/games/mmo/somehow-dark-souls-was-the-inspiration-for-player-messages-in-the-kindest-mmo-around); [80.lv on Sky message system](https://80.lv/articles/dark-souls-inspired-sky-children-of-the-light-s-message-system)
- An 80.lv art interview covers Sky's visual development, a Figma workflow and a 245-page art book. Its UI details were not visible in the snippets. — [80.lv: deep dive into the art of Sky](https://80.lv/articles/interview-a-deep-dive-into-the-art-of-sky-children-of-the-light-with-thatgamecompany)

**Monument Valley (ustwo games)**
- Guiding idea: each screen should work as a printable piece of art. — [Kill Screen: A Monument to Experience](https://killscreen.com/lea-schonfelder) (URL only; the author is not named here because of the project rule)
- Influences were M.C. Escher, Japanese prints and minimalist 3D design. Each level was designed as a mix of puzzle, graphic design and architecture. — [Creative Bloq: The making of Monument Valley](https://creativebloq.com/computer-arts/making-monument-valley-71412213)
- The team built a minimal UI system because the game was almost entirely 3D. ustwo's UI/UX background shaped the game. — [Unity case study: The Improbable Valley](https://activation.unity3d.com/case-study/monument-valley)
- An 8-person team iterated rapidly and expected frequent failure. Non-game interaction specialists helped make it intuitive to non-gamers. Testers ranged from toddlers to grandparents. — [InVision: secrets behind the success](https://invisionapp.com/inside-design/secrets-behind-the-success-of-monument-valley); [PocketGamer.biz: Stairway to heaven](https://www.pocketgamer.biz/feature/58906/stairway-to-heaven-the-making-of-monument-valley/); [TechCrunch](https://techcrunch.com/?p=1031546)
- The game was deliberately pared back, with minimal dialogue and interaction, and personality added through small animated details. — [TechCrunch](https://techcrunch.com/?p=977064)

**Assassin's Creed Mirage (Ubisoft Bordeaux): Baghdad, Arabic in the UI**
- Calligrapher Hatem Arafa's Arabic-calligraphy insignia was chosen over classical alternatives. He also designed the skill tree. The art director (Jean-Luc Sala) promised "some wonderful Arabic calligraphy on the UI." — [GamesRadar: Mirage logo and Arabic calligraphy](https://gamesradar.com/assassins-creed-mirage-on-the-radar-logo-interview)
- Full Arabic localisation covered menus, subtitles and voice, with some UI elements mirrored for RTL. Localisation lead Mohammed Alemam called it "the most ambitious Arabic localization in games." — [Axios: Mirage defies Arab stereotypes](https://www.axios.com/2023/10/05/assassins-creed-mirage-arab-world); [Ubisoft News: Building an authentic Baghdad](https://news.ubisoft.com/en-us/article/YJZekvzJH1XyKlygfhSbF/assassins-creed-mirage-building-an-authentic-baghdad)
- An in-game "History of Baghdad" codex adds educational context alongside play. — [Ubisoft News](https://news.ubisoft.com/en-us/article/YJZekvzJH1XyKlygfhSbF/assassins-creed-mirage-building-an-authentic-baghdad)
- Ubisoft's XDefiant team also wrote about tailoring the UI for Arabic players (RTL). — [Ubisoft: XDefiant Arabic experience](https://winnipeg.ubisoft.com/?p=171607)

**Chants of Sennaar (Rundisc): language-learning UI**
- Glyphs are treated as puzzle objects, "on the same footing as doors, keys, and machines." The languages were designed as game design, without linguists. — [Exputer interview](https://exputer.com/interviews/chants-of-sennaar-no-plan-for-dlc/)
- Each glyph is tied to a picture of a word or action in a journal. You confirm a guess by matching glyphs to illustrated pages. Heaven's Vault was a named inspiration. — [Gamereactor BIG Conference 2024 interview](https://embed.gamereactor.eu/video/715643/Spinning+the+Tower+of+Babel+Myth+on+its+Head+-+Chants+of+Sennaar+Interview+at+BIG+Conference+2024/); [Game Developer: visual tapestry deep dive](https://gamedeveloper.com/design/deep-dive-the-visual-tapestry-of-i-chants-of-sennaar-i-)
- The mobile version has a revamped, mobile-exclusive UI with full touch control. — [Epic Games Store listing](https://store.epicgames.com/p/chants-of-sennaar-android-681b80)
- Analysis piece on its "show, not tell" teaching. — [Medium: Show Not Tell, Chants of Sennaar](https://medium.com/@jonlangcommissions/show-not-tell-an-analysis-of-chants-of-sennaar-4e283252558d)

**Firewatch (Campo Santo)**
- The UI is mostly diegetic (map, compass and radio held in hand). Non-diegetic elements are used only where there was no other option. — [Game Developer: How Firewatch's UI enhances immersion](https://gamedeveloper.com/design/how-firewatch-s-ui-enhances-player-immersion)
- Dialogue choices are timed and brief, and silence is a valid choice that the game reacts to. — [Red Bull interview with Campo Santo](https://www.redbull.com/int-en/firewatch-interview-with-campo-santo); [Kotaku: how people actually talk](https://kotaku.com/a-video-game-about-how-people-actually-talk-to-each-oth-1629656934)
- Development started from a single painting by Olly Moss, the key art that set the palette. — [Wikipedia: Firewatch](https://Www.Wikipedia.org/wiki/Firewatch)

**Kentucky Route Zero (Cardboard Computer)**
- Jake Elliott: typographic choices "can have a surprising impact on player experience." — [Boing Boing: text games and Saul Bass](https://boingboing.net/2015/04/23/text-game-ideas-for-typography.html)
- Its stark text presentation, limited palette and sparse characters put the focus on the writing. — [EGM: As Above, So Below](https://egmnow.com/as-above-so-below-kentucky-route-zero/)

**Hades (Supergiant)**
- UI design and animation are credited to Josh Barnett. The game's dialogue system carries about 20,000 voiced lines. No primary source on its dialogue-box design was found. — [MCV: Behind the art of Hades](https://mcvuk.com/business-news/behind-the-art-of-hades-we-value-artistic-integrity-and-excellence-in-artistic-craft-at-supergiant-however-were-first-and-foremost-a-game-design-lead-team/); [Medium: How Hades creates a responsive underworld](https://medium.com/@Nat.Rowley/how-hades-creates-a-responsive-underworld-915715a7c2a)

### Inferences
- The common pattern across Tsushima, Journey/Sky, Monument Valley and Firewatch is **UI subtraction plus world guidance**. For Arabic World this means a light-shaft, doorway glow or breeze (leaves, cloth) toward the next conversation, in place of a persistent hint banner or arrow.
- Sky shows the touch-specific version: controls are faint corner rings that react to touch and are otherwise nearly invisible. This is a direct model for a phone-browser game.
- Mirage shows that "Islamic-world identity" in UI comes from **one real calligraphic or geometric motif used sparingly** (an emblem, a skill tree), not from patterned borders on every panel. Running UI text stays in clean fonts.
- Chants of Sennaar is the closest analogue to a language journal. Words are objects, and the journal pairs each word with a picture. A word-picture journal fits the no-faces rule if the pictures are objects such as a water jug or bread.

### Gaps
- No primary source (talk or art book) was readable on Journey's or Sky's typography, Alto's Odyssey UI, Return of the Obra Dinn's UI, or Hades' dialogue-box construction. All fetches of gamedeveloper.com and GDC pages were blocked.
- Florence, Gris, Unpacking and A Short Hike were deliberately not covered (project rule; their UI discussion leans on their protagonists).
- The typeface Mirage uses for Arabic running text (subtitles and menus) was not found.

## 2. Apps admired for craft and calm: design systems worth learning from

### Takeaway
Calm premium apps share a few habits. Chrome recedes so content leads. Colour is generated systematically (Linear uses the LCH colour space). Translucent materials are used only for controls floating above content, with a dimming layer when legibility suffers (Apple). Illustration is built from a tiny set of shapes (Duolingo).

### Cited Findings
- **Linear (Mar 2026, "A calmer interface for a product in motion"):** the main task areas stay prominent while navigation "recedes". Sidebars were made slightly dimmer so content stands out, and borders and separators show relationships. — [Linear: behind the latest design refresh](https://linear.app/now/behind-the-latest-design-refresh); [Linear changelog 2026-03-12](https://linear.app/changelog/2026-03-12-ui-refresh)
- **Linear (2024 redesign):** the redesign focused on hierarchy, balance and density, and moved theme generation from HSL to the **LCH** colour space. LCH gives perceptually even lightness steps. — [Linear: how we redesigned the Linear UI](https://linear.app/now/how-we-redesigned-the-linear-ui); [Linear: A design reset](https://linear.app/now/a-design-reset)
- **Apple materials / Liquid Glass (HIG, WWDC25):** Liquid Glass is for controls and navigation that sit **above** content. Don't use it in the content layer, and consider a **dimming layer** behind clear glass to improve legibility. Use only vibrant (system) colours on materials. Quaternary labels have too little contrast on thin and ultra-thin materials. — [Apple HIG: Materials](https://developer.apple.com/design/human-interface-guidelines/materials); [WWDC25 session 219](https://developer.apple.com/videos/play/wwdc2025/219/)
- **Apple (WWDC23):** vibrancy pulls light and colour forward from behind a material. Stacking lighter materials on each other hurts legibility and contrast. — [WWDC23 session 10076](https://developer.apple.com/videos/play/wwdc2023/10076/)
- **Duolingo illustration system (learn the method, not the look):** everything is built from three shapes (rounded rectangle, circle, rounded triangle), with the rounded rectangle most common. Pointy shapes are off-brand. Use "the fewest shapes possible" and a flat perspective. — [Duolingo design: Illustration](https://design.duolingo.com/illustration); [Duolingo blog: shape language](https://blog.duolingo.com/shape-language-duolingos-art-style/)
- Duolingo's character guide puts expressiveness in mouths. That part clashes with this project's no-faces rule and should not be copied. — [Duolingo design: Characters](https://design.duolingo.com/illustration/characters)
- **Shortcut** published a parallel "calmer, clearer, faster" redesign write-up. — [Shortcut blog](https://shortcut.com/blog/designing-a-calmer-clearer-faster-shortcut)

### Inferences
- For Arabic World, "calm premium" means three things. (a) The 3D street is the content, and the UI is the receding navigation layer. (b) There are two or three surface levels at most, never glass on glass. (c) The palette is generated in OKLCH/LCH from two or three ART_BIBLE colours, so every tint shares the same perceived lightness steps.
- Headspace, Things 3, Apple Weather/Journal, Airbnb, Arc and Raycast were not researched in depth here (search budget). They are commonly cited for craft, but no claims about them are made without sources.

### Gaps
- No sourced specifics on Things 3, Headspace/Calm, Airbnb DLS, Arc or Raycast spacing, radii or motion tokens.
- Linear's exact token values (radii, spacing, font sizes) were not readable because the page fetch was blocked.

## 3. Dialogue and speech-bubble readability over 3D scenes

### Takeaway
Subtitle standards broadly agree: sentence case, sans-serif, two lines maximum, about 37–42 characters per line for subtitles, 4.5:1 contrast (7:1 for a high-contrast mode), and a background box (about 50% opacity in BBC-derived guidance) that the player can adjust. Speaker identification and an adjustable text size are expected options. Arabic needs a slightly larger size and more line height than Latin text.

### Cited Findings
- Text contrast should be at least 4.5:1 for standard text and 3:1 for large text, aiming for 7:1+ in a high-contrast mode. — [Xbox Accessibility Guideline 102: Contrast](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/102)
- XAG text display: provide a plain-font option when stylised fonts are used, include full character sets for every supported language, and measure size by body height. — [XAG 101: Text display](https://devdocs.xbox.com/gaming/accessibility/xbox-accessibility-guidelines/101)
- Typical subtitle options: on/off, speaker identification, font size, mixed case, sans-serif font, solid background. — [Xbox Accessibility Feature Tags](https://learn.microsoft.com/en-us/gaming/accessibility/accessibility-feature-tags)
- Game Accessibility Guidelines: present subtitles clearly, with a background (about 50% opacity in BBC-derived advice), a player-adjustable background, mixed case, and a large default size. One cited figure is no smaller than 46 px at 1080p (secondary source; confirm). — [GAG: present subtitles in a clear, easy-to-read way](https://gameaccessibilityguidelines.com/if-any-subtitles-captions-are-used-present-them-in-a-clear-easy-to-read-way/); [Game Developer: subtitles and accessibility](https://gamedeveloper.com/audio/subtitles-increasing-game-accessibility-comprehension)
- BBC reading speed is about 160–180 wpm (about 0.33–0.375 s per word). A line is about 68% of a 16:9 frame width (about 37–38 characters). Two lines maximum. These come from secondary summaries. Netflix uses 42 characters per line. — [Clevercast: BBC subtitling guidelines](https://clevercast.com/bbc-subtitling-guidelines); [Subtitle reading speed guide](https://subtitle-toolset.pages.dev/guides/subtitle-reading-speed/). Sources conflict on 37 vs 38 characters, and the official BBC PDF was not reached.
- Mobile subtitle do's and don'ts. — [GameAnalytics: subtitles in mobile games](https://www.gameanalytics.com/blog/adding-subtitles-to-your-mobile-game-dos-and-donts)
- **Arabic:** Material Design classes Arabic as a "tall" script that needs extra line height. Arabic glyphs look smaller at the same font-size. — [Material: language support](https://m2.material.io/design/typography/language-support.html)
- **Arabic:** Apple suggests about +2 pt for RTL text paired with Latin in some cases. — [Apple HIG: Right to left](https://developer-rno.apple.com/design/human-interface-guidelines/foundations/right-to-left)
- **Arabic:** the Dubai Design System uses one family designed for both scripts so the UI stays unified. — [Dubai Design System: typography](https://designsystem.dubai.ae/foundations/typography)
- **Arabic:** W3C Arabic layout requirements give the technical background on baselines and line height. — [W3C ALReq](https://www.w3.org/TR/2023/DNOTE-alreq-20231212/)

### Inferences
- A frosted or blurred panel should still carry a **dim scrim underneath** (Apple's dimming-layer advice). Bright morning sky and whitewashed walls are the worst case for contrast, so test against them.
- Speech bubbles over characters must stay short: one line, a few words. Longer text belongs in the bottom dialogue panel, which follows subtitle rules (two lines, about 38–42 Latin characters).
- Since the heads are smooth (no faces), speaker identification must come from placement (tail or anchor) plus a name or colour cue, never a portrait with features.

### Gaps
- The official BBC Subtitle Guidelines PDF and the full XAG 104 (subtitles) page could not be fetched, so the 37/38-character and 46 px figures should be confirmed.
- No sourced study on the best reveal timing (typewriter vs instant) for language learners was found.

## 4. Cheap vs premium game UI, and how teams test it

### Takeaway
Practitioners say "cheap" usually comes from **inconsistency, clutter, bad spacing and linear motion**, not from a lack of decoration. A modest style applied everywhere reads as deliberate. Teams test with mood boards and UI theme exploration, reference libraries such as the Game UI Database, squint tests, and reviews at real device scale.

### Cited Findings
- A modest style applied consistently reads as deliberate, while a patchwork of great assets reads as cheap. Spacing and alignment are "80% of polished." Squint test: the most prominent blob should be the thing you want players to do. — [Bugnet: UI design basics for indie developers](https://bugnet.io/blog/ui-design-basics-for-indie-developers)
- Use one shape language everywhere: if corners are rounded in one place, round them everywhere. Avoid plain linear tweens and everything sliding in from the top; prefer quick, asymmetric easing. — [Roblox DevForum: polished and crisp UI](https://devforum.roblox.com/t/what-makes-a-ui-have-that-polished-and-crisp-look-and-how-do-i-get-that/703624)
- A UI that doesn't fit the game's theme makes the whole game look lesser. Mighty Bear describes its UI theme exploration process. — [Mighty Bear Games: How to find a UI theme](https://medium.com/mighty-bear-games/how-to-find-a-ui-theme-for-your-game-3dc7ce3599fb)
- Clutter is the number-one reason game UI fails. — [UX Studio: make or break in game UI](https://www.uxstudioteam.com/ux-blog/whats-make-or-break-in-game-ui-design)
- Mobile UI "look good and feel great" practices. — [PocketGamer.biz](https://www.pocketgamer.biz/the-magic-that-makes-mobile-ui-look-good-and-feel-great)
- The Game UI Database (by Edd Coates) is free and searchable, with about 55,000 screenshots and 1,700 videos from 1,300+ games (v2.0, Aug 2024). Filters cover screen type, colour, layout and genre. — [Creative Bloq: Game UI Database 2.0](https://www.creativebloq.com/3d/video-game-design/game-ui-database-20-is-the-ultimate-free-reference-tool-for-game-designers); [80.lv](https://80.lv/articles/game-ui-database-2-0-has-been-released)
- Monument Valley's test was whether each screen works as a print. Its playtests ran from toddlers to grandparents. — see section 1 sources.

### Inferences (concrete "cheap" tells to remove in Arabic World)
- Several radii, shadow styles or border weights in use at once.
- Pure #000/#FFF or saturated default colours instead of palette-derived tints.
- Default system emoji or icons mixed with custom ones.
- All-caps or bold everywhere, and too many font sizes.
- Panels hugging the screen edges, with no safe-area margin.
- Glass-on-glass, heavy drop shadows, and gradients that don't match the scene's light direction.
- Linear or bouncy tweens.
- Several simultaneous highlights competing for attention.
- Text with uneven padding.

### Gaps
- No primary studio postmortem on "style tiles" for a game UI was found. Style tiles are a web-design practice, and their transfer to games is inference.

## 5. Concrete rules for Arabic World's dialogue UI, HUD and panels (synthesis)

### Takeaway
These rules are derived from the cited findings above plus design inference. They are proposals for the team to test against phone screenshots, not sourced facts in themselves.

### Cited Findings
- Each rule's basis is cited in sections 1–4: Tsushima and Journey (subtraction, world guidance), Sky (touch-first, faint controls), Apple materials (dimming layer, no glass-on-glass), Linear (recede chrome, LCH palette), XAG/GAG/BBC (contrast, two lines, sizes, options), Material/Apple (Arabic size and line height), Duolingo (few shapes), and the practitioner sources (consistency, easing).

### Inferences: the rules
**Overall layer**
1. The 3D street is the hero. Total UI coverage at rest should be under about 10% of the screen. The status row and hint fade out after a few seconds idle and return on touch (Tsushima "only when relevant"; Sky corner rings).
2. Replace persistent hint text with world cues first: a soft light patch, a breeze in an awning or a doorway glow toward the next speaker. Text hints are the fallback only (Tsushima, Journey).
3. Use exactly **two surface levels**: (a) a floating scrim panel for dialogue, journal and keyboard; (b) chips and buttons on that panel. Never stack translucent on translucent (Apple WWDC23).
4. Every translucent panel gets a dim tint layer underneath the blur (for example warm ink at about 55–70% opacity). Text contrast must be 4.5:1 or more, checked over the brightest sky and whitewash in the scene (XAG 102; Apple dimming layer).
5. One radius scale only, for example 20 px for panels, 14 px for buttons and chips, full pill for tiny tags, used everywhere. One border style: 1 px at about 10% white, or none.
6. One shadow style (soft, large blur, low opacity, falling the same direction as the morning sun in the scene), or no shadows at all.
7. Generate the palette in OKLCH from the ART_BIBLE: one ink, one paper, one accent (for example a deep teal or indigo from Hijazi woodwork) and their tints. Never use pure #000 or #FFF. The accent appears only on the one thing to act on now (Linear; squint test).
8. Use a 4 or 8 px spacing grid. Keep outer margins of 16–20 px plus the safe-area insets. Never let a panel touch the screen edge.

**Typography**
9. Two families at most: one Arabic and one Latin, designed to pair. A matched Arabic and Latin superfamily is ideal (Dubai Design System's single-family approach). Never use a decorative calligraphic face for running text. Keep calligraphy for one emblem or title moment (AC Mirage).
10. Arabic is the hero line: set it about 15–25% larger than the English line with line-height of about 1.6–1.8. English sits beneath it, smaller and lower contrast (for example 70% opacity) (Material "tall scripts"; Apple RTL).
11. Use sentence case only, no all-caps and no bold for whole lines. Use weight changes for one word at most, such as highlighting the target word (XAG mixed case).
12. Use at most three text sizes in the whole UI (title, body, caption). Body text should be no smaller than about 17 px CSS on phone. Offer a text-size option (GAG; XAG).
13. Use tabular, calm numerals for the clock. The status row is one quiet line, not a bar of widgets.

**Dialogue panel and bubbles**
14. Bottom dialogue panel: two lines per language maximum, about 38–42 Latin characters per line. Split longer lines into beats the player taps through (BBC/Netflix limits).
15. Speech bubbles over characters hold a single short phrase (about 1–5 words) or just a soft indicator. The full text lives in the panel, so the scene is never covered with paragraphs.
16. Bubbles get a small rounded tail pointing to the speaker's head or shoulder. They are clamped to stay on screen, get a scale and opacity fade with distance, and never overlap each other (only the active speaker's bubble is shown).
17. Identify the speaker without faces: a name label and a subtle colour key matching the bubble tail, never a portrait. Hold the camera on the speaker's silhouette when they speak.
18. Reveal text instantly or in a quick fade of about 150–250 ms. If a typewriter effect is used, the first tap completes it. Never gate reading speed (BBC reading-speed reasoning; inference).
19. Reply buttons: two or three stacked full-width pills, Arabic first, with the English gloss small underneath. Each target is at least 44–48 px tall. The neutral option has equal visual weight (project rule; Apple target sizes).
20. No portraits, no frames with ornate borders and no parchment textures on the dialogue box. If one ornament is wanted, use a single thin geometric hairline motif at the panel top, used the same everywhere.

**Motion and feedback**
21. Use one easing curve family (ease-out, for example cubic-bezier(.2,.8,.2,1)) and two durations (about 180 ms for small items, about 320 ms for panels). Panels rise about 8–12 px while fading in. No bounce, no shake, no linear tweens (practitioner sources).
22. Respect prefers-reduced-motion: switch to crossfades only.
23. Feedback for a correct answer is calm: the word settles into the journal with a soft glow, and a plain click sound is optional (no-music rule). No confetti, stars, XP or counters (Journey's no "bag of goodies").

**Journal and keyboard**
24. The journal is a word-picture notebook (Chants of Sennaar): each word is paired with a simple object pictogram built from a few rounded shapes (Duolingo shape-economy method), with no faces.
25. The Arabic keyboard uses the same panel material and radius. Keys are flat with a pressed state and no 3D bevels. The letter forms come from the same Arabic UI font.
26. Mirror layout correctly for RTL content (text alignment, reading order). Keep icons that represent physical direction unmirrored (AC Mirage did partial UI inversion; Apple HIG RTL).

**Process**
27. Before restyling, make one **style tile** per surface: panel, bubble, button, journal card, keyboard key. Review them as phone-size screenshots on the real morning scene. The bar is that each screenshot works as a print (Monument Valley).
28. Squint test every screen: the most prominent blob should be the next action (Bugnet).
29. Keep a reference board of about 10 captures (list below). Compare a new screenshot side by side with them at the same phone size before merging.
30. Add Suite-style automated checks where feasible: contrast ratio of the panel text over the sampled background, count of distinct radii and font sizes in CSS, maximum characters per line.

### Gaps
- The numeric values above (radii, durations, the 15–25% Arabic size bump) are starting points chosen by inference and need on-device testing.

## 6. Reference screenshots and videos to study

### Takeaway
Use the Game UI Database for side-by-side captures, and the developers' own talks and features for reasoning.

### Cited Findings
- Game UI Database (search Ghost of Tsushima, Journey, Sky, Monument Valley, Firewatch, Chants of Sennaar, Hades, Assassin's Creed Mirage, Kentucky Route Zero): https://www.gameuidatabase.com — [about the database](https://www.creativebloq.com/3d/video-game-design/game-ui-database-20-is-the-ultimate-free-reference-tool-for-game-designers)
- GDC 2021, Ghost of Tsushima Guiding Wind (feature and talk links): [gdconf.com news](https://gdconf.com/news/see-how-ghost-tsushima’s-guiding-wind-came-life-gdc-2021); [GDC Vault](https://www.gdcvault.com/play/1027124/contactUs)
- Apple, Behind the Design: Sky (touch UI, corner rings): [developer.apple.com/news/?id=zm47it7t](https://developer.apple.com/news/?id=zm47it7t)
- Apple, WWDC25 "Meet Liquid Glass" / materials (legibility of translucent UI over content): [WWDC25 session 219](https://developer.apple.com/videos/play/wwdc2025/219/); [HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
- Assassin's Creed Mirage, Arabic calligraphy in logo and UI, and Arabic localisation: [GamesRadar](https://gamesradar.com/assassins-creed-mirage-on-the-radar-logo-interview); [Game Informer world-design video](https://www.gameinformer.com/video-feature/2023/09/12/exclusive-interview-designing-the-world-of-assassins-creed-mirage); [ArtStation art blast](https://magazine.artstation.com/2023/10/ubisoft-assassins-creed-mirage-art-blast/)
- Monument Valley, Unity case study and Wallpaper* 10-year retrospective: [Unity](https://activation.unity3d.com/case-study/monument-valley); [Wallpaper*](https://www.wallpaper.com/tech/monument-valley-at-10-the-story-of-the-most-meticulous-puzzle-game-ever-created); [Unity: Monument Valley 3 art and design](https://unity.com/pt/resources/monument-valley-3-blurring-art-and-design)
- Chants of Sennaar visual deep dive and postmortem: [Game Developer](https://gamedeveloper.com/design/deep-dive-the-visual-tapestry-of-i-chants-of-sennaar-i-); [80.lv postmortem](https://80.lv/articles/postmortem-chants-of-sennaar-s-story-road-to-success)
- Firewatch UI and immersion: [Game Developer](https://gamedeveloper.com/design/how-firewatch-s-ui-enhances-player-immersion); [GDC video: designing for exploration and choice](https://gamedeveloper.com/design/video-designing-for-exploration-and-choice-in-i-firewatch-i-)
- Linear calm-interface write-ups: [behind the latest design refresh](https://linear.app/now/behind-the-latest-design-refresh); [how we redesigned the Linear UI](https://linear.app/now/how-we-redesigned-the-linear-ui)
- Duolingo illustration system (method only): [design.duolingo.com/illustration](https://design.duolingo.com/illustration)
- Accessibility references: [XAG index](https://learn.microsoft.com/en-us/gaming/accessibility/guidelines); [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/if-any-subtitles-captions-are-used-present-them-in-a-clear-easy-to-read-way/)

### Inferences
- When pulling captures from the Game UI Database, check each one for faces and female characters before adding it to an internal board. Those are internal reference only and must never be committed (licence, and the project's hard rules).

### Gaps
- No direct video links to specific dialogue-UI clips were verified (YouTube was not searched or fetched).
