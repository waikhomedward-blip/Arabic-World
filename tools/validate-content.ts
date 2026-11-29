// Content validator: runs Suite C and prints failures. Usage: npm run validate
import { loadContentFromDisk } from '../app/src/core/loadDisk';
import { findForbidden } from './licence-guard';
import { suiteC } from '../lab/suites/C';
const r = suiteC(loadContentFromDisk(process.cwd()));
const fails = r.cases.filter((c) => c.status === 'fail');
console.log(`Suite C: ${r.cases.length - fails.length}/${r.cases.length} pass`, r.metrics);
for (const f of fails) console.log(' ✗', f.id, f.detail ?? '');
const bad = findForbidden(process.cwd());
console.log(`Licence guard: ${bad.length === 0 ? 'pass' : 'FAIL'}`);
for (const b of bad) console.log(' ✗ forbidden data file', b);
if (bad.length) process.exitCode = 1;

// Article assimilation check (issue #8): every Arabic string in every scene.
import { articleProblem } from '../app/src/core/agreement';
const content = loadContentFromDisk(process.cwd());
const texts: string[] = [];
const walk = (o: unknown): void => {
  if (Array.isArray(o)) o.forEach(walk);
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) { if (k === 'ar' && typeof v === 'string') texts.push(v); else walk(v); }
};
walk(content.scenes);
const artBad: string[] = [];
for (const t of texts) for (const w of t.split(/\s+/)) { const p = articleProblem(w); if (p) artBad.push(`${w}: ${p}`); }
console.log(`Article check: ${artBad.length === 0 ? 'pass' : 'FAIL'} (${texts.length} strings)`);
for (const b of artBad) console.log(' ✗', b);
if (artBad.length) process.exitCode = 1;
