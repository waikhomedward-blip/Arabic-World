// Builds content/paradigms.json from lemmas by rule (issue #8). Usage: tsx tools/build-paradigms.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { nounForms } from '../app/src/core/agreement';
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
