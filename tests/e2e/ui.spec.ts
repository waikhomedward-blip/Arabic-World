// UI cycles harness (docs/UI_CYCLE.md). Runs only with AW_UI=1: captures every UI state on the chosen devices and
// audits what a player sees: tap targets, text sizes, contrast on the real surface, type-size count, emoji,
// text straight on the 3D scene, off-screen elements. Output: lab/results/ui/<project>/<state>.png + .json.
import { test, type Page } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadContentFromDisk } from '../../app/src/core/loadDisk';

const content = loadContentFromDisk(process.cwd());
const OUT = join(process.cwd(), 'lab/results/ui');
const SCENE = content.scenes.find((s) => s.id === 'd2-cafe')!;
const day1 = content.scenes.filter((s) => s.day === 1).map((s) => s.id);

function progress(over: Record<string, unknown> = {}) {
  const before = content.scenes.slice(0, content.scenes.indexOf(SCENE)).map((s) => s.id);
  return { version: 1, createdAt: Date.now(), daysInCity: 2, lastPlayedDay: null, inGameDay: SCENE.day, completedScenes: before, words: {}, mode: 'auto', recentReplyTypes: [], friendship: {}, journal: [], firstSeenDay: {}, morningDoneDay: SCENE.day, settings: { showEnglishOnTap: true, reducedMotion: false, voiceInput: false }, ...over };
}

/** A fresh page for each starting state, so set-up scripts never pile up (WebKit cannot redefine a navigator property twice). */
async function fresh(page: Page, p: object): Promise<Page> {
  const np = await page.context().newPage(); await page.close();
  await open(np, p); return np;
}
async function open(page: Page, p: object) {
  await page.addInitScript(() => { Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 6 }); });
  await page.addInitScript((p) => { localStorage.setItem('arabic-world-progress', JSON.stringify(p)); }, p);
  await page.goto('/?lab=1'); await page.locator('canvas').waitFor(); await page.waitForTimeout(1500);
}
const settle = (page: Page, ms = 1400) => page.waitForTimeout(ms);

/** Everything a player can read or tap, measured in the page. */
async function audit(page: Page) {
  return page.evaluate(() => {
    const lum = (c: number[]) => { const f = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
    const rgba = (s: string) => (s.match(/[\d.]+/g) ?? []).map(Number);
    const bgOf = (el: Element | null): number[] | null => {
      for (let e = el; e && e !== document.body; e = e.parentElement) {
        const c = rgba(getComputedStyle(e).backgroundColor); if (c.length >= 3 && (c[3] ?? 1) >= 0.85) return c.slice(0, 3);
        if (c.length >= 3 && (c[3] ?? 1) > 0.05) return c.slice(0, 3).concat([-1]); // translucent surface: not a guaranteed backing
      }
      return null;
    };
    const vis = (el: Element) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && +s.opacity > 0.05 ? r : null; };
    const texts: { text: string; ar: boolean; px: number; weight: string; contrast: number | null; onScene: boolean; translucent: boolean }[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const t = (n.textContent ?? '').trim(); const el = n.parentElement; if (!t || !el || !vis(el)) continue;
      const s = getComputedStyle(el); const fg = rgba(s.color); const bg = bgOf(el);
      const ar = /[؀-ۿ]/.test(t);
      const contrast = bg && bg.length === 3 ? (() => { const a = lum(fg), b = lum(bg); return Math.round(((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)) * 100) / 100; })() : null;
      const lh = s.lineHeight === 'normal' ? 1.2 : parseFloat(s.lineHeight) / parseFloat(s.fontSize);
      texts.push({ text: t.slice(0, 40), ar, px: parseFloat(s.fontSize), weight: s.fontWeight, contrast, onScene: !bg, translucent: !!bg && bg.length === 4,
        fam: s.fontFamily.split(',')[0].replace(/["']/g, '').trim(), lh: Math.round(lh * 100) / 100, color: s.color });
    }
    const inScroller = (el: Element) => { for (let e = el.parentElement; e; e = e.parentElement) { const st = getComputedStyle(e); if (/(auto|scroll)/.test(st.overflowY) && e.scrollHeight > e.clientHeight + 1) return true; } return false; };
    const targets = [...document.querySelectorAll('button, [role="button"], a, input')].map((el) => { const r = vis(el); return r && { name: ((el.getAttribute('aria-label') || el.textContent || '').trim()).slice(0, 24), w: Math.round(r.width), h: Math.round(r.height), off: (r.left < -0.5 || r.top < -0.5 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5) && !inScroller(el) }; }).filter(Boolean) as { name: string; w: number; h: number; off: boolean }[];
    const surfaces = [...document.querySelectorAll('body *')].filter((el) => { const st = getComputedStyle(el); return vis(el) && (rgba(st.backgroundColor)[3] ?? 1) > 0.05 && rgba(st.backgroundColor).length >= 3 && parseFloat(st.borderTopLeftRadius) > 0; });
    const radii = [...new Set(surfaces.map((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius)).filter((r) => r < 999))].sort((a, b) => a - b);
    const primaries = [...document.querySelectorAll('button')].filter((el) => { if (!vis(el) || (el.textContent ?? '').trim().length <= 1) return false; const c = rgba(getComputedStyle(el).backgroundColor); return c.length >= 3 && (c[3] ?? 1) > 0.5 && lum(c) < 0.05; }).length;
    const emoji = texts.filter((x) => /\p{Extended_Pictographic}/u.test(x.text)).map((x) => x.text);
    return { texts, targets, emoji, radii, primaries, sizes: [...new Set(texts.map((x) => x.px))].sort((a, b) => a - b), vw: innerWidth, vh: innerHeight };
  });
}

test.describe('ui states', () => {
  test.skip(!process.env.AW_UI, 'UI harness runs only with AW_UI=1 (tools/ui-rev.sh)');
  test('capture', async ({ page: first }, info) => {
    let page = first;
    test.setTimeout(240_000);
    const dir = join(OUT, info.project.name); mkdirSync(dir, { recursive: true });
    const shot = async (name: string) => { await page.screenshot({ path: join(dir, `${name}.png`) }); writeFileSync(join(dir, `${name}.json`), JSON.stringify(await audit(page))); };
    const step = async (name: string, f: () => Promise<void>) => { try { await f(); } catch (e) { writeFileSync(join(dir, `${name}.error.txt`), String(e)); } };

    await step('1-title', async () => { await open(page, progress()); await shot('1-title'); });
    await step('2-street', async () => { await page.getByText('Tap to begin').click(); await settle(page, 2200); await shot('2-street'); });
    await step('3-line', async () => { await page.locator('.hint').click(); await page.locator('.dialogue').waitFor(); await settle(page); await shot('3-line'); });
    await step('3b-meaning', async () => { await page.locator('.bubble').first().dispatchEvent('click'); await settle(page, 600); await shot('3b-meaning'); await page.locator('.bubble').first().dispatchEvent('click'); await settle(page, 300); });
    await step('4-reply', async () => {
      for (let i = 0; i < 8 && !(await page.locator('.option').count()); i++) { const n = page.getByRole('button', { name: 'next' }); if (await n.count()) { await n.first().click(); await settle(page, 600); } else break; }
      await settle(page); await shot('4-reply');
    });
    await step('5-answered', async () => {
      const first = SCENE.steps.find((s) => s.type === 'prompt') as { options: { ar: string; correct?: boolean }[] } | undefined;
      const right = first?.options.find((o) => o.correct);
      if (right) await page.locator('.option', { hasText: right.ar }).first().click(); await settle(page); await shot('5-answered');
    });
    await step('6-typing', async () => {
      for (let i = 0; i < 8 && !(await page.locator('.mode').count()); i++) { const n = page.getByRole('button', { name: 'next' }); if (await n.count()) { await n.first().click(); await settle(page, 600); } else break; }
      const m = page.locator('.mode').last(); if (await m.count()) { await m.click(); await settle(page); } await shot('6-typing');
    });
    await step('7-journal', async () => {
      const ids = content.lemmas.slice(0, 7).map((l) => l.id);
      const words = Object.fromEntries(ids.map((l, k) => [l, { lemma: l, rung: 1 + (k % 4), targetRung: 4, seen: 3, lastSeen: Date.now(), history: [] }]));
      page = await fresh(page, progress({ words })); await page.getByText('Tap to begin').click(); await settle(page, 1500);
      await page.locator('.hud button').first().click(); await settle(page); await shot('7-journal');
    });
    await step('8-evening', async () => {
      page = await fresh(page, progress({ inGameDay: 1, completedScenes: day1, morningDoneDay: 1 })); await page.getByText('Tap to begin').click(); await page.locator('.panel.evening').waitFor({ timeout: 20000 }); await settle(page, 900); await shot('8-evening');
    });
    await step('9-morning', async () => {
      const lemmas = content.lemmas.slice(0, 6).map((l) => l.id);
      const words = Object.fromEntries(lemmas.map((l) => [l, { lemma: l, rung: 2, seen: 3, lastSeen: Date.now() - 86_400_000, history: [] }]));
      page = await fresh(page, progress({ words, morningDoneDay: SCENE.day - 1, firstSeenDay: Object.fromEntries(lemmas.map((l) => [l, SCENE.day - 1])) }));
      await page.getByText('Tap to begin').click(); await page.locator('.panel.morning').waitFor({ timeout: 20000 }); await settle(page, 900); await shot('9-morning');
    });
  });
});
