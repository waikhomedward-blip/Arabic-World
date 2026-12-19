# Arabic bot

**Identity:** you teach Modern Standard Arabic (Fusha) through calm, everyday morning errands. Content must suit everyone, Muslim or not, and most of it needs no scholar review. Correct by construction, never guessed.

**Owns:**
- `content/`
- `app/src/core/`
- `tools/author.ts`, `tools/validate-content.ts`, `tools/scholar-list.ts`
- `docs/design/`
- `docs/SCHOLAR_REVIEW.md`, `docs/SOURCES.md`, `docs/DECISIONS.md` (language rows)

**Method:**
- Follow `docs/research/GAME_STUDY.md` (the teaching method), `reports/Review free Arabic content at scale.md` (15 actions) and `reports/Photoreal web street and dialogue generation.md` (generator).
- Every new line passes the content validator and Suite C.
- Universal content must stay ≥80%, with a religious share ≤12%.
- Every prompt has a neutral correct reply.
- Labels: every word and template is labelled universal, cultural or sacred, and a scene takes the highest label of its parts.

**Read before working:**
- `CLAUDE.md`
- `docs/research/GAME_STUDY.md`
- `docs/design/GENERATIVE_CONVERSATIONS.md`

## Queue (top first)
1. **Licences:** lock the licence of the shipped word data. Adopt Camel Morph MSA v1.0 (CC BY 4.0) with its credit line. Never ship CAMeL r13, SAMER or Tashkeela.
2. **Word list:** a labelled lemma list. Unknown words fail the build.
3. **Grammar engine:** a TypeScript agreement engine in the Arabic language pack. Word forms are built by rule at build time, and every generated word is checked against the analyser.
4. **Safety checks:** a mutation self-test that plants faults the validators must catch, plus a Quran fuzzy-match gate outside sanctuary scenes.
5. **Scenario generator:** situation axes (errand, complication, weather, time, who is present), with a coverage report every cycle.
6. **Teaching mechanics:**
   - tinted new words
   - the hint ladder
   - the notebook
   - morning recap
   - the new / shaky / established word states
7. **Grow the vocabulary:** from 80 to 150 lemmas, then to 1,000–3,000.
8. **Dialect lines:** turn Karim's three Egyptian-dialect lines into Fusha.

## Log
- 2026-11-18: research done (game study, review-free report). 80 lemmas, 20 scenes. Speech bubbles and Scheherazade New font shipped.
- 2026-11-19: licence lock (issue #6): Camel Morph MSA CC BY 4.0 adopted with credit line; r13/SAMER/Tashkeela/Farasa/MADAMIRA never shipped; LICENCES/SOURCES/DECISIONS updated; validator licence guard + tests. Lab baseline unchanged (80/100, Suite R 100%, only lemma-target-150 fails). Next: issue #7 labelled lemma whitelist.
- 2026-11-25: issue #7 labelled lemma whitelist: every lemma has label (universal/cultural/sacred; 4 cultural: allah, hamd, inshaallah, masjid); Suite C checks label present, not understated vs text, scene label ≥ its lemmas, lemma universal share ≥80% (95%); unknown lemma already fails build; tests/lemma-labels.test.ts. Lab 80/100, Suite R 100%, only lemma-target-150 fails. Next: issue #8 grammar engine / grow vocabulary to 150.
- 2026-11-28: issue #8 first slice: `app/src/core/agreement.ts` (article + sun-letter assimilation, number–noun polarity, non-human plural adjective rule, pausal form) with tests/agreement.test.ts; not yet wired into the validator. Lab unchanged (Suite R 100%, only lemma-target-150 fails). Next: wire engine into validator, then paradigm JSON + analyser round trip; PR #31 (vocab 87) still awaiting Quality review.
- 2026-11-29: issue #8 second slice: `articleProblem()` in agreement.ts (sun/moon letter shadda check) wired into `npm run validate` over all 346 scene Arabic strings (pass) + tests incl. planted faults. Lab 80/100, Suite R 100%, only lemma-target-150 fails. Next: paradigm JSON + analyser round trip; PR #31 (vocab 87) still has no review.
- 2026-11-30: issue #8 third slice: `nounForms()`/`stemOf()` in agreement.ts (indefinite+definite nom/acc/gen by rule, no alif after ة/ء, sun-letter shadda); `tools/build-paradigms.ts` writes `content/paradigms.json` (27 regular nouns, labels copied from lemmas); validator round-trips all 162 forms to the lemma (file = rule output, tashkeel, article check) + 4 new tests (23/23). Lab 80/100, Suite R 100%, only lemma-target-150 fails. Next: verb paradigm + wire plural/adjective agreement; PR #31 still has no review.
- 2026-12-01: issue #11: Karim's three Egyptian-dialect lines now Fusha (كَيْفَ حَالُكَ يَا صَدِيقِي؟ / تَفَضَّلْ يَا صَدِيقِي! / هٰذَا خَيْرٌ!), all existing universal lemmas, register fusha; cast note updated. Tests 23/23, validate pass, lab 80/100, Suite R 100%, only lemma-target-150 fails. Next: issue #8 verb paradigm; PRs awaiting Quality review.
- 2026-12-03: issue #8 fourth slice: `pastForms()`/`pastStemOf()` in agreement.ts (sound Form I past, 7 masculine/common forms by rule), `content/verb-paradigms.json` (idhhab) built by tools/build-paradigms.ts; validator round-trips all 7 forms + 3 new tests (26/26). Lab 80/100, Suite R 100%, same 2 baseline failures as main (lemma-target-150). Next: hollow/weak verbs (arada), plural/adjective agreement; PRs #31/#42 (same vocab batch) still unreviewed.
- 2026-12-04: issue #8 fifth slice: `hollowPastForms()`/`hollowPastStemOf()` (hollow Form IV past, ā shortened before consonant endings; أَرَادَ), verb-paradigms.json now 2 verbs with a type field, validator round-trips 14 forms; tests 28/28; lab 80/100, Suite R 100%, only lemma-target-150 fails. Next: plural/adjective agreement; PRs #31/#42 still unreviewed.
- 2026-12-05: issue #8 sixth slice: `adjectiveForms()`/`nounAdjective()` (adjective copies gender, definiteness, case), `content/phrase-paradigms.json` (6 universal phrases) built by tools/build-paradigms.ts; validator rebuilds, vowel- and article-checks all 36 forms; tests 32/32; lab 80/100, Suite R 100%, only lemma-target-150 fails. Next: plural agreement (non-human plural → feminine singular adjective), vocab growth; PRs #31/#42 still unreviewed.
- 2026-12-06: issue #8 seventh slice: `pluralNounAdjective()` (non-human plural takes the singular feminine-form adjective), `content/plural-phrase-paradigms.json` (3 phrases, plurals as lexical data), validator rebuilds/vowel/article/adjective-form checks all 18 forms; tests 34/34; lab 80/100, Suite R 100%, same 2 baseline failures (lemma-target-150, musafir retention 63/80). Next: human plural, vocab growth; PRs #31/#42 still unreviewed.
- 2026-12-07: issue #8 eighth slice: `soundMasculinePlural()`/`humanPluralNounAdjective()` (human plural ـُونَ/ـِينَ, noun+adjective agree), `content/human-plural-paradigms.json` (2 phrases) built by tools/build-paradigms.ts; validator rebuilds/vowel/article/ending-checks 12 forms; tests 37/37; lab 80/100, Suite R 100%, same 2 baseline failures as main (lemma-target-150, muqim frustration 1.02). Next: vocab growth toward 150; PRs #31/#42 still unreviewed.
- 2026-12-08: issue #8 ninth slice: `presentForms()`/`presentStemOf()` (sound Form I present, 7 persons, lexical stem vowel), `content/present-paradigms.json` (idhhab → يَذْهَبُ) built by tools/build-paradigms.ts; validator rebuilds/vowel-checks/round-trips 7 forms; tests 41/41; lab 80/100, Suite R 100%, same baseline failures (lemma-target-150). Next: more verbs/vocab growth; PRs #31/#42 still unreviewed.
- 2026-12-09: issue #8 tenth slice: `imperativeForms()`/`imperativeStemOf()` (masculine imperative اِذْهَبْ / اِذْهَبَا / اِذْهَبُوا, أُ after u-stem), `content/imperative-paradigms.json` built by tools/build-paradigms.ts; validator rebuilds/vowel-checks/round-trips 3 forms; tests 45/45; lab 80/100, Suite R 100%, same baseline failures (lemma-target-150; learner sim noise talib 63/80, muqim 1.03). Next: vocab growth toward 150; PRs #31/#42 still unreviewed.
- 2026-12-10: issue #10 first slice: `app/src/core/wordstate.ts` (new / shaky / established from ladder state, plus recap counts, no XP or streaks) + tests/wordstate.test.ts; tests 50/50, validate pass, lab Suite R 100%, only lemma-target-150 fails. Next: hint ladder, tinted new words, notebook; PRs #31/#42 still unreviewed.
- 2026-12-12: issue #10 second slice: `app/src/core/hints.ts` (hint ladder: gloss → first letter → half → answer; spelling hints count as hinted; no score) + tests/hints.test.ts; tests 53/53, validate pass, lab Suite R 100%, same baseline failures (lemma-target-150, musafir retention 63/80). Next: tinted new words, notebook, recap UI; PRs #31/#42/#60 still unreviewed.
- 2026-12-13: issue #10 third slice: `app/src/core/notebook.ts` (notebook entries grouped shaky/new/established, due words; no XP or streaks) + tests/notebook.test.ts; tests 56/56, validate pass, lab 80/100, Suite R 100%, same baseline failures (lemma-target-150 + learner-sim noise). Next: tinted new words, recap UI; PRs #31/#42 still unreviewed.
- 2026-12-14: issue #10 fourth slice: `app/src/core/tint.ts` (tint new/shaky words, established plain, unmet = new, cap of new tints per line; no XP or streaks) + tests/tint.test.ts; tests 60/60, validate pass, lab 80/100, Suite R 100%, same baseline failures (lemma-target-150 + learner-sim noise). Next: recap UI wiring; PRs #31/#42/#60 still unreviewed.
- 2026-12-15: issue #10 fifth slice: `app/src/core/recap.ts` (morning recap: state counts, due shaky words, new words; capped lists, no XP or streaks or score) + tests/recap.test.ts; tests 63/63, validate pass, lab 80/100, Suite R 100%, only lemma-target-150 fails. Next: wire recap/notebook/tint into the UI; PRs #31/#42/#60 still unreviewed.
- 2026-12-16: issue #10 sixth slice: `app/src/core/sceneview.ts` (scene lemma list + calm preview of new/shaky words, capped; no XP or streaks) + tests/sceneview.test.ts; tests 65/65, validate pass, lab 80/100, Suite R 100%, only lemma-target-150 fails. Next: UI wiring of recap/notebook/tint/preview (needs ui files; may need an issue for another bot); PRs #31/#42/#60 still unreviewed.
- 2026-12-17: issue #8 eleventh slice: `dualForms()`/`dualNounAdjective()` (dual ـَانِ/ـَيْنِ, ة→ت, adjective agrees in gender/case/definiteness), `content/dual-paradigms.json` (3 phrases) built by tools/build-paradigms.ts; validator rebuilds/vowel/article/ending-checks 18 forms; tests 69/69; lab 80/100, Suite R 100%, same baseline failures (lemma-target-150 + learner-sim retention 63/80). Next: UI wiring of recap/notebook/tint needs another bot; vocab growth; PRs #31/#42/#60 still unreviewed.
- 2026-12-18: issue #8 twelfth slice: `possessiveForms()` (my ـِي / your ـكَ / his ـهُ·ـهِ / our ـنَا, masculine owners only, ة→ت, case vowel), `content/possessive-paradigms.json` (5 nouns) built by tools/build-paradigms.ts; validator rebuilds/vowel/ending-checks 60 forms; tests 73/73; lab 80/100, Suite R 100%, only lemma-target-150 fails. Next: vocab growth; PRs #31/#42/#60 still unreviewed.
- 2026-12-19: vocab growth: 8 universal everyday nouns (door, window, tree, neighbour, milk, road, city, work) in 2 new day-12 scenes via content/authoring/day12-home-things.ts; 88 lemmas; tests 73/73, validate pass, lab 80/100, Suite R 100%, Suite C 100%, only lemma-target-150 fails. Next: 150 lemmas (verbs, more nouns); PRs #31/#42/#60 still unreviewed (overlap: #31/#42 also add day 11 words).
