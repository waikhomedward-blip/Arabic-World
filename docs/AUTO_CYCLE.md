# Automatic design-thinking rounds (Edward, 2 Dec 2026)

Edward wants improvement to run by itself, in rounds, like design thinking: understand, define, ideate, prototype,
test, and go back whenever a test says so. It is **not endless**: it stops at the finish line below and reports.
Each round is one fresh cloud session started by a scheduled task. It follows this file exactly.

## 0. Before anything
1. Work on branch **`auto/design-cycles`** (fetch it; never push to `main`). Read `CLAUDE.md`, `LESSONS.md`,
   `docs/ART_BIBLE.md`, `STATE.md`, `docs/auto-cycle/STATE.md`, the last entry of `docs/CYCLE_LOG.md`, and
   **`docs/auto-cycle/EDWARD.md`** (Edward's notes: they come first).
2. **Finish line check.** Stop now (go to section 8) if `docs/auto-cycle/STATE.md` says `status: finished`, or
   round ≥ max rounds, or the nothing-kept streak ≥ its limit.
3. Setup check: `node_modules` and the Playwright browsers come from the environment's setup script. If the visual
   judge is needed, run `python3 tools/fetch-references.py`, then
   `python3 -m venv research-private/.venv && research-private/.venv/bin/pip -q install pillow numpy`.

## 1. Understand (empathise)
- Run the measures: WebKit devices in parallel, Android Chromium with `--workers=1` (this 4-core runner times out
  in parallel), then `npm run lab:fast`. Run the visual judge: `sh tools/visual-rev.sh REV-AUTO-NN-0 "baseline"`.
- Look at screenshots as a first-time player on a phone (`lab/results/e2e/*/`): what is confusing, ugly, slow, or fake?
- Read open items in `docs/auto-cycle/EDWARD.md` and `docs/auto-cycle/WAITING.md`.

## 2. Define
Write **one** problem statement in the form *"A player on a phone … because …"*, chosen by player impact: Edward's
notes first, then broken checks, then the biggest gap the measures show. At most two problems per round.

## 3. Ideate
List three ways to fix it and pick the smallest one that can be tested. Research first when the answer is not
obvious (sourcing rule in `CLAUDE.md`; log in `docs/SOURCES.md`, takeaways in `docs/DECISIONS.md`).

## 4. Prototype
Make **one** small change. Keep language-specific code in the language pack. Never loosen a check.

## 5. Test (every change is wrong until proven right)
- Same measures as step 1. Keep it only if **all** of these hold:
  - the target measure improves;
  - it looks better by eye (look at the screenshots);
  - Suite R is 100% and Suite V has 0 visibility problems;
  - draw calls stay ≤150 (≤100 on budget Android).
- **Judge noise:** the visual judge varies by about ±0.01. A gain under 0.02 must hold on a repeat run.
- **Sky artefact:** if the judge's `sky_share` moves, the gain does not count (bluish shade is not sky).
- **Changes the judge can't see:** motion and UI are judged by eye on a frame sequence. The score must not get worse.

## 6. Iterate
If the test fails, revert and go back to **3 (Ideate)** with what you learned (back to **2** if the problem itself was
wrong). Up to **3 prototypes per round**. This loop is the point: never linear.

## 7. Record (every round, kept or not)
- Append an honest entry to `docs/CYCLE_LOG.md` and to the visual table in `docs/visual-revisions/README.md` if visual.
- Update `docs/auto-cycle/STATE.md`: round +1; nothing-kept streak (reset to 0 when anything was kept); best scores.
- Put a 5-line phone summary at the **top** of `docs/auto-cycle/REPORT.md` (newest first): problem, what was tried,
  what was kept, the scores, anything for Edward.
- Anything only Edward can decide (rule 'Ask Edward only for' in `CLAUDE.md`) goes in `docs/auto-cycle/WAITING.md`,
  then carry on with something else; never block the round on it.
- Commit and push to `auto/design-cycles`. Every 5th round: `docs/reports/milestone-NN.html` (phone-friendly, ≤2 screens).

## 8. Finishing
When the finish line is reached: set `status: finished` in `docs/auto-cycle/STATE.md`, write `docs/auto-cycle/FINAL.md`
(best before/after, what changed, what is unverified, what needs Edward), commit and push, and disable the scheduled
task with `update_trigger` (`enabled: false`) using the trigger id in `docs/auto-cycle/STATE.md`. If that tool is not
available, say so in FINAL.md: later rounds will read `status: finished` and stop at once.

## Never
Push to `main`; loosen or skip a check; add music, faces, or non-morning scenes; add anything female, in the game or in
notes, reports, presets or animation sets; pay for or use anything that is not free (Edward: "everything free"); ship media
without a free source (CC0 first; a credit-only licence such as CC-BY only with its credit) and a row in `docs/ASSET_LOG.md`;
commit `research-private/`; commit secrets.
