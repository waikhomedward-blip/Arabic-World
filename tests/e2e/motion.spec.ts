// Motion harness (realistic-cast cycles): a burst of frames from one scene so movement can be judged by eye.
// Runs only with AW_MOTION=1. Output: lab/results/motion/<project>/<scene>-NN.png
// AW_MOTION_SCENE (default d1-home), AW_MOTION_FRAMES (default 8), AW_MOTION_GAP ms (default 250), AW_MOTION_TALK=1 opens the dialogue first.
import { test } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { loadContentFromDisk } from '../../app/src/core/loadDisk';

const content = loadContentFromDisk(process.cwd());
test('motion burst', async ({ page }, info) => {
  test.skip(!process.env.AW_MOTION, 'only with AW_MOTION=1');
  const scene = content.scenes.find((s) => s.id === (process.env.AW_MOTION_SCENE ?? 'd1-home'))!;
  const before = content.scenes.slice(0, content.scenes.indexOf(scene)).map((s) => s.id);
  const p = { version: 1, createdAt: Date.now(), daysInCity: 1, lastPlayedDay: null, inGameDay: scene.day, completedScenes: before, words: {}, mode: 'auto', recentReplyTypes: [], friendship: {}, journal: [], firstSeenDay: {}, morningDoneDay: scene.day, settings: { showEnglishOnTap: true, reducedMotion: false, voiceInput: false } };
  await page.addInitScript(() => { Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 6 }); });
  await page.addInitScript((p) => { localStorage.setItem('arabic-world-progress', JSON.stringify(p)); }, p);
  await page.goto('/?lab=1'); await page.locator('canvas').waitFor();
  await page.getByText('Tap to begin').click(); await page.waitForTimeout(2500);
  if (process.env.AW_MOTION_TALK) { await page.locator('.hint').click(); await page.locator('.dialogue').waitFor(); await page.waitForTimeout(800); }
  const dir = join(process.cwd(), 'lab/results/motion', info.project.name); mkdirSync(dir, { recursive: true });
  const n = +(process.env.AW_MOTION_FRAMES ?? 8), gap = +(process.env.AW_MOTION_GAP ?? 250);
  for (let i = 0; i < n; i++) { await page.screenshot({ path: join(dir, `${scene.id}-${String(i).padStart(2, '0')}.png`) }); await page.waitForTimeout(gap); }
});
