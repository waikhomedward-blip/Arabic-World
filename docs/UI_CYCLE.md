# UI cycles: design thinking for the interface (Edward, 2–3 Dec 2026)

Edward: the UI and UX look "horrible" and like "AI slop"; it must be minimal, stylish, immaculate, designer-brand,
and it must work. 100 cycles, bounded. Method and sources: `reports/Premium minimal game UI design.md`,
`reports/Product design UI and UX lessons.md` and `research_notes/Product design UI and UX lessons/design_canon_checklist.md`.

## One cycle (design thinking, never linear)
1. **Understand:** look at the latest sheet `docs/ui-revisions/UI-NNN.jpg` (9 states × 3 phones) as a first-time player.
2. **Define:** one problem, e.g. "On iPhone SE the title's Arabic overlaps the wordmark".
3. **Ideate:** two or three fixes from the design system; pick the smallest.
4. **Prototype:** one change, using tokens only (no new raw colours, sizes, radii or shadows).
5. **Test:** `sh tools/ui-rev.sh UI-NNN "what changed"` and look at the new sheet.
   Keep it only if rule breaks do not rise **and** it looks better by eye.
   Every 10 cycles: play-through check (`verify.spec.ts`) and Suite R.
6. **Iterate:** if it fails, revert and go back to 3.
7. **Record:** a row in the table below; commit and push.

## The judge (`tools/ui-judge.py`)
Counts rule breaks per screen: targets under 44 px, text under 12 px (English under 14, Arabic under 20), contrast
under 4.5:1 on its own surface, text with no surface behind it, more than 6 font sizes on a screen, emoji, off-screen
controls. It cannot judge beauty, so every kept change must also look better on the sheet.

## Log
| Cycle | Breaks per screen | Kept? | Change |
|---|---|---|---|
| UI-000 | 10.07 | baseline | The UI as it was: 21 font sizes, 93 emoji uses, 44 low-contrast texts, beige pills, jargon mode chips |
| UI-001 | 1.44 | ✅ | Design system: tokens (ink, limewash paper, coral stone, rawasheen-green accent, clay), 4/8 spacing, radii 8/12/20, two soft elevations; Noto Naskh Arabic + Inter (OFL); Phosphor icons instead of emoji; one quiet status strip; labelled "Next"; reply method as a plain segmented control (Choose / Build / Guided / Type) under the answers. Play-through still passes on iPhone and Android |
| UI-002 | 0.59 | ✅ | Journal: reply method as the same plain segmented control (Auto, Choose, Build, Type) with one line explaining Auto; no persona jargon |
| UI-003 | 0.59 | ✅ | Journal fully solid (the hint no longer ghosts through), hint hidden while it is open, the three actions as one grouped list with icons. Same score, clearly calmer by eye |
| UI-004 | 0.26 | ✅ | Title: the street fully visible, a solid ink card at the bottom with the Arabic title, wordmark, a full-width "Tap to begin" and one plain line. While iterating, Noto Naskh Arabic (from UI-001) turned out to draw wrong vowel marks in WebKit (missing kasra and ي dots), so Arabic is back in Scheherazade New at line height 1.9–2.0; English stays Inter |
| UI-005 | 0.04 | ✅ | Keyboard: action keys at least 48 px wide, vowel-mark key at the Arabic size. Only rule break left: the journal's last row needs a scroll on iPhone SE |
| UI-006 | 2.00 | judge v2 | Same UI as UI-005, measured with judge v2 (adds: at most 2 font families, 3 weights, 6 text colours and 4 corner radii per screen; Arabic line height at least 1.7; one primary button). The harness now opens a fresh page per starting state, so all 27 screens are captured on every phone |
| UI-007 | 1.04 | ✅ | Arabic line height at least 1.7 everywhere: speaker names, the place in the hint, reply options on short phones (kept compact by padding instead), tiles, typed line, journal |
| UI-008 | 0.04 | ✅ | Three weights only (400 body, 600 labels, 700 Arabic emphasis); evening heading at line height 1.8. Every judge-v2 rule passes except the journal scroll on iPhone SE |
| UI-009 | 0.04 | ✅ | End-of-morning: the two buttons share the row evenly and never wrap; on short phones the icons step aside so the labels breathe |
| UI-010 | 0.04 | ✅ | The line being answered stays in its speech bubble during the reply (players lost it the moment it was their turn; the automatic round found the same problem). The bubble always stops 14 px above the open panel, so on iPhone SE it no longer covers the speaker's name |
| check 10 | — | ✅ | Play-throughs pass (iPhone 13, iPhone SE, Android); Suite R 100%. The check caught a regression from UI-005: wider key gaps made letter keys 23 px wide on a 320 px phone (below the 24 px minimum); gaps back to 2 px |
| UI-011 | 0.04 | ✅ | Morning check header on one line: "Yesterday's words · 1 of 6" left, the Arabic title right (was wrapping, with "1/6" floating) |
| UI-012 | 0.00 | ✅ | Typing field shows "Type your reply in Arabic" until you type, so the empty band reads as a field; the journal drops the "coming soon" Quran-meter placeholder (it returns when built). Zero rule breaks on all 27 screens |
| UI-013 | 0.00 | ✅ | Reply-method control on narrow phones (≤ 360 px): words only, evenly spaced |
| UI-014 | 0.00 | ✅ | Right answer: a check and "That's it" above the green line, so colour is never the only signal; "They say it for you" as the same quiet status line |
| UI-015 | 0.00 | ✅ | Speaking panel: "Tap to translate" and Next share one row, so the panel is a third shorter and more street shows; hint shortened until it fits one line on iPhone SE |
| UI-016 | 0.00 | ✅ | The hint teaches the place: "Tap Nabil │ اَلْمَقْهَى / The café", the English meaning stacked small under the Arabic |
| UI-017 | 0.00 | ✅ | Title: a hairline eight-pointed-star divider (the khatam of Hijazi woodwork, drawn procedurally; no calligraphy, no religious text) between the Arabic title and the wordmark |
| UI-018 | 0.00 | ✅ | Word list redesigned: the English meaning with thin progress bars on the left, the Arabic word large on the right (was a cramped three-column grid with ●○ dots). Harness now shows the journal with words; the judge no longer counts rows further down a scrolling sheet as off-screen |
| check 20 | — | ✅ | Play-throughs pass (iPhone 13, iPhone SE, Android: d1-home, d4-shop, d7-souq, d10-cafe); unit tests pass; Suite R 100%, Suite V 100% |
| UI-019 | 0.00 | ✅ | The status bar fades away during conversation (progressive disclosure: in a conversation only the street, the line and the replies matter). The bubble may now rise into that space, so on iPhone SE it no longer collides with the status bar above the keyboard |
| UI-020 | 0.00 | ✅ harness | The harness also captures the meaning-revealed bubble (30 screens per run now). It reads cleanly on all three phones: Arabic above, English quietly below, inside the bubble |

Note (3 Dec): the scheduled design-thinking rounds are paused. Round 1 was cut off by the 5-hour usage limit before saving.
The 23:37 round could not push (scheduled sessions have no write access to the repository). Its kept change, English
words under the Arabic reply-method chips, is already covered by UI-001 (plain English labels), so nothing was lost.
