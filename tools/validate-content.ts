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

// Paradigm round trip (issue #8): every generated form must map back to its lemma and pass the article check.
import { readFileSync } from 'node:fs';
import { nounForms, stemOf, pastForms, pastStemOf, hollowPastForms, hollowPastStemOf, presentForms, presentStemOf, imperativeForms, imperativeStemOf, nounAdjective, pluralNounAdjective, humanPluralNounAdjective, dualNounAdjective, possessiveForms } from '../app/src/core/agreement';
import { tashkeelReport } from '../app/src/core/arabic';
const paradigms = JSON.parse(readFileSync('content/paradigms.json', 'utf8')) as ({ id: string; label: string } & Record<string, string>)[];
const parBad: string[] = [];
for (const p of paradigms) {
  const lem = content.lemmas.find((l) => l.id === p.id);
  if (!lem) { parBad.push(`${p.id}: unknown lemma`); continue; }
  if (p.label !== lem.label) parBad.push(`${p.id}: label differs from lemma`);
  const fresh = nounForms(lem.ar);
  const stem = lem.ar.normalize('NFC').slice(0, -1);
  for (const k of ['nomIndef', 'accIndef', 'genIndef', 'nomDef', 'accDef', 'genDef'] as const) {
    if (p[k] !== fresh[k]) parBad.push(`${p.id}.${k}: file differs from rule output (rerun tools/build-paradigms.ts)`);
    if (stemOf(p[k]) !== stem) parBad.push(`${p.id}.${k}: does not round-trip to lemma`);
    if (tashkeelReport(p[k]).missing.length) parBad.push(`${p.id}.${k}: missing vowels`);
    if (k.endsWith('Def') && articleProblem(p[k])) parBad.push(`${p.id}.${k}: ${articleProblem(p[k])}`);
  }
}
console.log(`Paradigm round trip: ${parBad.length === 0 ? 'pass' : 'FAIL'} (${paradigms.length} nouns × 6 forms)`);
for (const b of parBad) console.log(' ✗', b);
if (parBad.length) process.exitCode = 1;

// Verb paradigm round trip (issue #8): past forms rebuilt by rule, vowelled, and mapped back to the lemma.
const verbPar = JSON.parse(readFileSync('content/verb-paradigms.json', 'utf8')) as ({ id: string; type: string; label: string } & Record<string, string>)[];
const vBad: string[] = [];
for (const p of verbPar) {
  const lem = content.lemmas.find((l) => l.id === p.id);
  if (!lem) { vBad.push(`${p.id}: unknown lemma`); continue; }
  if (p.label !== lem.label) vBad.push(`${p.id}: label differs from lemma`);
  const hollow = p.type === 'hollow';
  const fresh = (hollow ? hollowPastForms(lem.ar) : pastForms(lem.ar)) as Record<string, string>;
  for (const k of Object.keys(fresh)) {
    if (p[k] !== fresh[k]) vBad.push(`${p.id}.${k}: file differs from rule output (rerun tools/build-paradigms.ts)`);
    if ((hollow ? hollowPastStemOf(p[k], lem.ar) : pastStemOf(p[k])) !== lem.ar.normalize('NFC')) vBad.push(`${p.id}.${k}: does not round-trip to lemma`);
    if (tashkeelReport(p[k]).missing.length) vBad.push(`${p.id}.${k}: missing vowels`);
  }
}
console.log(`Verb paradigm round trip: ${vBad.length === 0 ? 'pass' : 'FAIL'} (${verbPar.length} verbs × 7 forms)`);
for (const b of vBad) console.log(' ✗', b);
if (vBad.length) process.exitCode = 1;

// Noun + adjective agreement (issue #8): phrases rebuilt by rule, vowelled, article-checked, labels not understated.
const phr = JSON.parse(readFileSync('content/phrase-paradigms.json', 'utf8')) as ({ noun: string; gender: 'm' | 'f'; adj: string; label: string } & Record<string, string>)[];
const pBad: string[] = [];
for (const p of phr) {
  const ln = content.lemmas.find((l) => l.id === p.noun), la = content.lemmas.find((l) => l.id === p.adj);
  if (!ln || !la) { pBad.push(`${p.noun} ${p.adj}: unknown lemma`); continue; }
  if (ln.label !== 'universal' && p.label === 'universal') pBad.push(`${p.noun} ${p.adj}: label understated`);
  for (const d of [false, true]) for (const c of ['nom', 'acc', 'gen'] as const) {
    const k = c + (d ? 'Def' : 'Indef');
    if (p[k] !== nounAdjective(ln.ar, p.gender, la.ar, d, c)) pBad.push(`${p.noun} ${p.adj}.${k}: file differs from rule output`);
    if (tashkeelReport(p[k]).missing.length) pBad.push(`${p.noun} ${p.adj}.${k}: missing vowels`);
    for (const w of p[k].split(' ')) { const pr = articleProblem(w); if (pr) pBad.push(`${p.noun} ${p.adj}.${k}: ${pr}`); }
  }
}
console.log(`Noun+adjective agreement: ${pBad.length === 0 ? 'pass' : 'FAIL'} (${phr.length} phrases × 6 forms)`);
for (const b of pBad) console.log(' ✗', b);
if (pBad.length) process.exitCode = 1;

// Plural agreement (issue #8): non-human plural + adjective in the singular feminine form, rebuilt by rule.
const plr = JSON.parse(readFileSync('content/plural-phrase-paradigms.json', 'utf8')) as ({ noun: string; plural: string; adj: string; label: string } & Record<string, string>)[];
const plBad: string[] = [];
for (const p of plr) {
  const ln = content.lemmas.find((l) => l.id === p.noun), la = content.lemmas.find((l) => l.id === p.adj);
  if (!ln || !la) { plBad.push(`${p.noun} ${p.adj}: unknown lemma`); continue; }
  if (ln.label !== 'universal' && p.label === 'universal') plBad.push(`${p.noun} ${p.adj}: label understated`);
  if (tashkeelReport(p.plural).missing.length) plBad.push(`${p.noun}: plural missing vowels`);
  for (const d of [false, true]) for (const c of ['nom', 'acc', 'gen'] as const) {
    const k = c + (d ? 'Def' : 'Indef');
    if (p[k] !== pluralNounAdjective(p.plural, la.ar, d, c)) plBad.push(`${p.noun} ${p.adj}.${k}: file differs from rule output`);
    if (tashkeelReport(p[k]).missing.length) plBad.push(`${p.noun} ${p.adj}.${k}: missing vowels`);
    for (const w of p[k].split(' ')) { const pr = articleProblem(w); if (pr) plBad.push(`${p.noun} ${p.adj}.${k}: ${pr}`); }
    if (!/ة[ً-ُِ]$/.test(p[k].split(' ')[1])) plBad.push(`${p.noun} ${p.adj}.${k}: adjective not in the singular feminine form`);
  }
}
console.log(`Plural agreement: ${plBad.length === 0 ? 'pass' : 'FAIL'} (${plr.length} phrases × 6 forms)`);
for (const b of plBad) console.log(' ✗', b);
if (plBad.length) process.exitCode = 1;

// Human plural agreement (issue #8): sound masculine plural noun + adjective, rebuilt by rule.
const hpl = JSON.parse(readFileSync('content/human-plural-paradigms.json', 'utf8')) as ({ noun: string; adj: string; label: string } & Record<string, string>)[];
const hBad: string[] = [];
for (const p of hpl) {
  const ln = content.lemmas.find((l) => l.id === p.noun), la = content.lemmas.find((l) => l.id === p.adj);
  if (!ln || !la) { hBad.push(`${p.noun} ${p.adj}: unknown lemma`); continue; }
  if (ln.label !== 'universal' && p.label === 'universal') hBad.push(`${p.noun} ${p.adj}: label understated`);
  for (const d of [false, true]) for (const c of ['nom', 'acc', 'gen'] as const) {
    const k = c + (d ? 'Def' : 'Indef');
    if (p[k] !== humanPluralNounAdjective(ln.ar, la.ar, d, c)) hBad.push(`${p.noun} ${p.adj}.${k}: file differs from rule output`);
    if (tashkeelReport(p[k]).missing.length) hBad.push(`${p.noun} ${p.adj}.${k}: missing vowels`);
    for (const w of p[k].split(' ')) { const pr = articleProblem(w); if (pr) hBad.push(`${p.noun} ${p.adj}.${k}: ${pr}`); }
    if (!p[k].split(' ').every((w) => /(ُونَ|ِينَ)$/.test(w))) hBad.push(`${p.noun} ${p.adj}.${k}: not in the sound masculine plural`);
  }
}
console.log(`Human plural agreement: ${hBad.length === 0 ? 'pass' : 'FAIL'} (${hpl.length} phrases × 6 forms)`);
for (const b of hBad) console.log(' ✗', b);
if (hBad.length) process.exitCode = 1;

// Dual agreement (issue #8): dual noun + adjective, rebuilt by rule.
const dua = JSON.parse(readFileSync('content/dual-paradigms.json', 'utf8')) as ({ noun: string; gender: 'm' | 'f'; adj: string; label: string } & Record<string, string>)[];
const dBad: string[] = [];
for (const p of dua) {
  const ln = content.lemmas.find((l) => l.id === p.noun), la = content.lemmas.find((l) => l.id === p.adj);
  if (!ln || !la) { dBad.push(`${p.noun} ${p.adj}: unknown lemma`); continue; }
  if (ln.label !== 'universal' && p.label === 'universal') dBad.push(`${p.noun} ${p.adj}: label understated`);
  for (const d of [false, true]) for (const c of ['nom', 'acc', 'gen'] as const) {
    const k = c + (d ? 'Def' : 'Indef');
    if (p[k] !== dualNounAdjective(ln.ar, p.gender, la.ar, d, c)) dBad.push(`${p.noun} ${p.adj}.${k}: file differs from rule output`);
    if (tashkeelReport(p[k]).missing.length) dBad.push(`${p.noun} ${p.adj}.${k}: missing vowels`);
    for (const w of p[k].split(' ')) { const pr = articleProblem(w); if (pr) dBad.push(`${p.noun} ${p.adj}.${k}: ${pr}`); }
    if (!p[k].split(' ').every((w) => (c === 'nom' ? /َانِ$/ : /َيْنِ$/).test(w))) dBad.push(`${p.noun} ${p.adj}.${k}: not in the dual`);
  }
}
console.log(`Dual agreement: ${dBad.length === 0 ? 'pass' : 'FAIL'} (${dua.length} phrases × 6 forms)`);
for (const b of dBad) console.log(' ✗', b);
if (dBad.length) process.exitCode = 1;

// Present-tense round trip (issue #8): rebuilt by rule, vowelled, mapped back to the past lemma.
const presPar = JSON.parse(readFileSync('content/present-paradigms.json', 'utf8')) as ({ id: string; vowel: 'a' | 'u' | 'i'; label: string } & Record<string, string>)[];
const prBad: string[] = [];
for (const p of presPar) {
  const lem = content.lemmas.find((l) => l.id === p.id);
  if (!lem) { prBad.push(`${p.id}: unknown lemma`); continue; }
  if (p.label !== lem.label) prBad.push(`${p.id}: label differs from lemma`);
  const fresh = presentForms(lem.ar, p.vowel) as Record<string, string>;
  for (const k of Object.keys(fresh)) {
    if (p[k] !== fresh[k]) prBad.push(`${p.id}.${k}: file differs from rule output (rerun tools/build-paradigms.ts)`);
    if (presentStemOf(p[k], p.vowel) !== lem.ar.normalize('NFC')) prBad.push(`${p.id}.${k}: does not round-trip to lemma`);
    if (tashkeelReport(p[k]).missing.length) prBad.push(`${p.id}.${k}: missing vowels`);
  }
}
console.log(`Present paradigm round trip: ${prBad.length === 0 ? 'pass' : 'FAIL'} (${presPar.length} verbs × 7 forms)`);
for (const b of prBad) console.log(' ✗', b);
if (prBad.length) process.exitCode = 1;

// Imperative round trip (issue #8): rebuilt by rule, vowelled, mapped back to the past lemma.
const impPar = JSON.parse(readFileSync('content/imperative-paradigms.json', 'utf8')) as ({ id: string; vowel: 'a' | 'u' | 'i'; label: string } & Record<string, string>)[];
const imBad: string[] = [];
for (const p of impPar) {
  const lem = content.lemmas.find((l) => l.id === p.id);
  if (!lem) { imBad.push(`${p.id}: unknown lemma`); continue; }
  if (p.label !== lem.label) imBad.push(`${p.id}: label differs from lemma`);
  const fresh = imperativeForms(lem.ar, p.vowel) as Record<string, string>;
  for (const k of Object.keys(fresh)) {
    if (p[k] !== fresh[k]) imBad.push(`${p.id}.${k}: file differs from rule output (rerun tools/build-paradigms.ts)`);
    if (imperativeStemOf(p[k], p.vowel) !== lem.ar.normalize('NFC')) imBad.push(`${p.id}.${k}: does not round-trip to lemma`);
    if (tashkeelReport(p[k]).missing.length) imBad.push(`${p.id}.${k}: missing vowels`);
  }
}
console.log(`Imperative paradigm round trip: ${imBad.length === 0 ? 'pass' : 'FAIL'} (${impPar.length} verbs × 3 forms)`);
for (const b of imBad) console.log(' ✗', b);
if (imBad.length) process.exitCode = 1;

// Possessive suffixes (issue #8): rebuilt by rule, vowelled, ending-checked.
const pos = JSON.parse(readFileSync('content/possessive-paradigms.json', 'utf8')) as ({ id: string; label: string } & Record<string, string>)[];
const poBad: string[] = [];
for (const p of pos) {
  const lem = content.lemmas.find((l) => l.id === p.id);
  if (!lem) { poBad.push(`${p.id}: unknown lemma`); continue; }
  if (lem.label !== 'universal' && p.label === 'universal') poBad.push(`${p.id}: label understated`);
  for (const c of ['nom', 'acc', 'gen'] as const) for (const [k, v] of Object.entries(possessiveForms(lem.ar, c))) {
    const key = c + '_' + k;
    if (p[key] !== v) poBad.push(`${p.id}.${key}: file differs from rule output`);
    if (tashkeelReport(p[key]).missing.length) poBad.push(`${p.id}.${key}: missing vowels`);
    if (!/(ِي|كَ|هُ|هِ|نَا)$/.test(p[key])) poBad.push(`${p.id}.${key}: no possessive suffix`);
  }
}
console.log(`Possessive suffixes: ${poBad.length === 0 ? 'pass' : 'FAIL'} (${pos.length} nouns × 12 forms)`);
for (const b of poBad) console.log(' ✗', b);
if (poBad.length) process.exitCode = 1;
