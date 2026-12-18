// Builds content/paradigms.json from lemmas by rule (issue #8). Usage: tsx tools/build-paradigms.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { nounForms, pastForms, hollowPastForms, presentForms, imperativeForms, nounAdjective, pluralNounAdjective, humanPluralNounAdjective, dualNounAdjective, possessiveForms } from '../app/src/core/agreement';
const lemmas = JSON.parse(readFileSync('content/lemmas.json', 'utf8')) as { id: string; ar: string; label: string }[];
// Regular triptote singular nouns only (listed explicitly; others need their own rules).
const NOUNS = ['bayt','maa','tuffaha','qahwa','kitab','katib','sadiq','sabah','nur','yawm','khubz','shay','sukkar','suq','dirham','qalam','ilm','muallim','lugha','sama','shams','hawa','tair','sahaba','saha','salam','salama'];
const out = NOUNS.map((id) => {
  const l = lemmas.find((x) => x.id === id);
  if (!l) throw new Error(`unknown lemma ${id}`);
  return { id, label: l.label, ...nounForms(l.ar) };
});
writeFileSync('content/paradigms.json', JSON.stringify(out, null, 1) + '\n');
console.log(`paradigms: ${out.length} nouns`);
// Sound Form I verbs (past tense, masculine/common persons).
const VERBS: [string, 'sound' | 'hollow'][] = [['idhhab', 'sound'], ['arada', 'hollow']];
const verbs = VERBS.map(([id, type]) => {
  const l = lemmas.find((x) => x.id === id);
  if (!l) throw new Error(`unknown lemma ${id}`);
  return { id, type, label: l.label, ...(type === 'hollow' ? hollowPastForms(l.ar) : pastForms(l.ar)) };
});
writeFileSync('content/verb-paradigms.json', JSON.stringify(verbs, null, 1) + '\n');
console.log(`paradigms: ${verbs.length} verbs`);
// Noun + adjective phrases (agreement in gender, definiteness, case). [noun id, noun gender, adjective id]
const PHRASES: [string, 'm' | 'f', string][] = [['bayt', 'm', 'kabir'], ['bayt', 'm', 'saghir'], ['tuffaha', 'f', 'jamil'], ['qahwa', 'f', 'kabir'], ['suq', 'm', 'jamil'], ['sabah', 'm', 'jamil']];
const phrases = PHRASES.map(([n, g, a]) => {
  const ln = lemmas.find((x) => x.id === n), la = lemmas.find((x) => x.id === a);
  if (!ln || !la) throw new Error(`unknown lemma in phrase ${n} ${a}`);
  const label = ln.label === 'universal' && la.label === 'universal' ? 'universal' : ln.label !== 'universal' ? ln.label : la.label;
  const f: Record<string, string> = {};
  for (const d of [false, true]) for (const c of ['nom', 'acc', 'gen'] as const) f[c + (d ? 'Def' : 'Indef')] = nounAdjective(ln.ar, g, la.ar, d, c);
  return { noun: n, gender: g, adj: a, label, ...f };
});
writeFileSync('content/phrase-paradigms.json', JSON.stringify(phrases, null, 1) + '\n');
console.log(`paradigms: ${phrases.length} noun+adjective phrases`);
// Non-human plural noun + adjective: adjective takes the singular feminine form. [singular id, plural (lexical data), adjective id]
const PLURALS: [string, string, string][] = [['bayt', 'بُيُوتٌ', 'kabir'], ['kitab', 'كُتُبٌ', 'jamil'], ['suq', 'أَسْوَاقٌ', 'kabir']];
const plurals = PLURALS.map(([n, pl, a]) => {
  const ln = lemmas.find((x) => x.id === n), la = lemmas.find((x) => x.id === a);
  if (!ln || !la) throw new Error(`unknown lemma in plural phrase ${n} ${a}`);
  const label = ln.label !== 'universal' ? ln.label : la.label;
  const f: Record<string, string> = {};
  for (const d of [false, true]) for (const c of ['nom', 'acc', 'gen'] as const) f[c + (d ? 'Def' : 'Indef')] = pluralNounAdjective(pl, la.ar, d, c);
  return { noun: n, plural: pl, adj: a, label, ...f };
});
writeFileSync('content/plural-phrase-paradigms.json', JSON.stringify(plurals, null, 1) + '\n');
console.log(`paradigms: ${plurals.length} plural noun+adjective phrases`);
// Human sound masculine plural noun + adjective, built entirely by rule. [noun id, adjective id]
const HUMAN: [string, string][] = [['muallim', 'jamil'], ['muallim', 'kabir']];
const human = HUMAN.map(([n, a]) => {
  const ln = lemmas.find((x) => x.id === n), la = lemmas.find((x) => x.id === a);
  if (!ln || !la) throw new Error(`unknown lemma in human plural phrase ${n} ${a}`);
  const label = ln.label !== 'universal' ? ln.label : la.label;
  const f: Record<string, string> = {};
  for (const d of [false, true]) for (const c of ['nom', 'acc', 'gen'] as const) f[c + (d ? 'Def' : 'Indef')] = humanPluralNounAdjective(ln.ar, la.ar, d, c);
  return { noun: n, adj: a, label, ...f };
});
writeFileSync('content/human-plural-paradigms.json', JSON.stringify(human, null, 1) + '\n');
console.log(`paradigms: ${human.length} human plural noun+adjective phrases`);
// Present tense of sound Form I verbs (stem vowel is lexical data). [lemma id, vowel]
const PRESENT: [string, 'a' | 'u' | 'i'][] = [['idhhab', 'a']];
const present = PRESENT.map(([id, vowel]) => {
  const l = lemmas.find((x) => x.id === id);
  if (!l) throw new Error(`unknown lemma ${id}`);
  return { id, vowel, label: l.label, ...presentForms(l.ar, vowel) };
});
writeFileSync('content/present-paradigms.json', JSON.stringify(present, null, 1) + '\n');
console.log(`paradigms: ${present.length} present-tense verbs`);
// Imperative (masculine) of the same sound verbs, built by rule.
const imperatives = PRESENT.map(([id, vowel]) => {
  const l = lemmas.find((x) => x.id === id);
  if (!l) throw new Error(`unknown lemma ${id}`);
  return { id, vowel, label: l.label, ...imperativeForms(l.ar, vowel) };
});
writeFileSync('content/imperative-paradigms.json', JSON.stringify(imperatives, null, 1) + '\n');
console.log(`paradigms: ${imperatives.length} imperative verbs`);
// Dual noun + adjective, built entirely by rule. [noun id, gender, adjective id]
const DUAL: [string, 'm' | 'f', string][] = [['bayt', 'm', 'kabir'], ['kitab', 'm', 'jamil'], ['qahwa', 'f', 'jamil']];
const dual = DUAL.map(([n, g, a]) => {
  const ln = lemmas.find((x) => x.id === n), la = lemmas.find((x) => x.id === a);
  if (!ln || !la) throw new Error(`unknown lemma in dual phrase ${n} ${a}`);
  const label = ln.label !== 'universal' ? ln.label : la.label;
  const f: Record<string, string> = {};
  for (const d of [false, true]) for (const c of ['nom', 'acc', 'gen'] as const) f[c + (d ? 'Def' : 'Indef')] = dualNounAdjective(ln.ar, g, la.ar, d, c);
  return { noun: n, gender: g, adj: a, label, ...f };
});
writeFileSync('content/dual-paradigms.json', JSON.stringify(dual, null, 1) + '\n');
console.log(`paradigms: ${dual.length} dual noun+adjective phrases`);
// Possessive suffixes (my / your / his / our, masculine owners only), built by rule. [noun id]
const POSS = ['bayt', 'kitab', 'qahwa', 'qalam', 'sadiq'];
const poss = POSS.map((id) => {
  const l = lemmas.find((x) => x.id === id);
  if (!l) throw new Error(`unknown lemma ${id}`);
  const f: Record<string, string> = {};
  for (const c of ['nom', 'acc', 'gen'] as const) for (const [k, v] of Object.entries(possessiveForms(l.ar, c))) f[c + '_' + k] = v;
  return { id, label: l.label, ...f };
});
writeFileSync('content/possessive-paradigms.json', JSON.stringify(poss, null, 1) + '\n');
console.log(`paradigms: ${poss.length} possessive nouns`);
