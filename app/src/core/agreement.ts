// Arabic language pack: rule-built forms (issue #8, first slice).
// Pure, deterministic, no data files. Forms are built by rule, never guessed.

const FATHA = 'َ', DAMMA = 'ُ', KASRA = 'ِ', SUKUN = 'ْ', SHADDA = 'ّ';
const TANWIN = /[ًٌٍ]/g;

/** The 14 sun letters: the article's lam assimilates and the letter takes shadda. */
export const SUN_LETTERS = new Set([...'تثدذرزسشصضطظلن']);

const firstLetter = (w: string): string => [...w.normalize('NFC')].find((c) => /[ء-ي]/.test(c)) ?? '';

/**
 * Definite form of a vowelled noun: strips tanwin, adds اَلْ (moon letter) or اَلـ + shadda (sun letter).
 * The article's own alif is wasla-like: `اَل` is written fully vowelled for learners.
 * Input must start with a vowelled first letter (the validator rejects unvowelled input).
 */
export function defineNoun(word: string): string {
  const w = word.normalize('NFC').replace(TANWIN, '');
  const first = firstLetter(w);
  if (!first) throw new Error(`not an Arabic word: ${word}`);
  if (SUN_LETTERS.has(first)) {
    // put shadda straight after the first letter, before its vowel
    const i = w.indexOf(first);
    return `اَل${w.slice(0, i + first.length)}${SHADDA}${w.slice(i + first.length)}`.normalize("NFC");
  }
  return `اَلْ${w}`;
}

/** Is a word already carrying a full-stop-safe article (اَلْ / اَل + shadda)? */
export function hasArticle(word: string): boolean {
  return /^ا[َ]?ل/.test(word.normalize('NFC'));
}

export type Gender = 'm' | 'f';

/**
 * Number–noun polarity: 3–10 take the OPPOSITE gender of the counted noun's singular;
 * 11+ and 1–2 agree. Returns the gender the numeral must have.
 */
export function numeralGender(n: number, nounGender: Gender): Gender {
  if (!Number.isInteger(n) || n < 1) throw new Error(`bad count: ${n}`);
  if (n >= 3 && n <= 10) return nounGender === 'm' ? 'f' : 'm';
  return nounGender;
}

/** Adjective agreement for a plural noun: non-human plurals take the feminine singular; human plurals agree. */
export function pluralAdjectiveGender(humanPlural: boolean): 'f-sg' | 'm-pl' {
  return humanPlural ? 'm-pl' : 'f-sg';
}

/** Sentence-initial/pausal helper: swap final short vowel for sukun (pausal form for audio). */
export function pausal(word: string): string {
  return word.normalize('NFC').replace(TANWIN, '').replace(new RegExp(`[${FATHA}${DAMMA}${KASRA}]$`), '').replace(new RegExp(`${SUKUN}$`), '') + SUKUN;
}

/**
 * Check the article's assimilation in running text. Returns a problem string or null.
 * Sun letter after ال must carry shadda; moon letter must not. Words without the article, or
 * where "ال" is not an article (too short), are ignored.
 */
export function articleProblem(word: string): string | null {
  const w = word.normalize('NFC').replace(/[^ء-ْٰ]/g, '');
  const m = /^[وفبكل]?(?:[َِ]?)ا[َ]?ل[ْ]?([ء-ي])([ً-ْ]*)/.exec(w);
  if (!m || !/^[وفبكل]?[َِ]?ا[َ]?ل/.test(w)) return null;
  const rest = w.slice(w.indexOf('ل') + 1).replace(/^ْ/, '');
  const letters = [...rest].filter((c) => /[ء-ي]/.test(c));
  if (letters.length < 2) return null; // too short to be al- + noun
  const first = m[1];
  const hasShadda = m[2].includes(SHADDA);
  if (SUN_LETTERS.has(first) && !hasShadda) return `sun letter ${first} needs shadda after the article`;
  if (!SUN_LETTERS.has(first) && hasShadda) return `moon letter ${first} must not take shadda after the article`;
  return null;
}

// ---- Noun case forms, built by rule (issue #8, third slice) ----
const FATHATAN = 'ً', DAMMATAN = 'ٌ', KASRATAN = 'ٍ';

export type NounForms = {
  nomIndef: string; accIndef: string; genIndef: string;
  nomDef: string; accDef: string; genDef: string;
};

/** Regular triptote singular noun given in nominative indefinite (ends in dammatan). Throws on anything else. */
export function nounForms(nomIndef: string): NounForms {
  const w = nomIndef.normalize('NFC');
  if (!w.endsWith(DAMMATAN)) throw new Error(`not a regular nominative-indefinite noun: ${nomIndef}`);
  const stem = w.slice(0, -1);
  const noAlif = /[ةء]$/.test(stem.replace(/[ً-ْٰ]/g, '')) ;
  const acc = stem + FATHATAN + (noAlif ? '' : 'ا');
  const def = defineNoun(stem);
  return {
    nomIndef: w, accIndef: acc, genIndef: stem + KASRATAN,
    nomDef: def + DAMMA, accDef: def + FATHA, genDef: def + KASRA,
  };
}

/** Round trip: strip case ending and article from a form -> the bare vowelled stem (tanwin removed). */
export function stemOf(form: string): string {
  let w = form.normalize('NFC').replace(/ًا$/, 'ً');
  w = w.replace(/[ًٌٍُِ]$/, '').replace(/َ$/, '');
  if (/^اَلْ/.test(w)) return w.slice(4);
  if (/^اَل/.test(w)) return w.slice(3).replace(/^(.[َُِ]?)ّ/, '$1');
  return w;
}

export type PastForms = {
  he: string; they2: string; theyM: string; you: string; youPl: string; i: string; we: string;
};

/** Past tense of a sound triliteral Form I verb, from the 3rd-person masculine singular (ends in fatha). Masculine/common persons only. */
export function pastForms(he: string): PastForms {
  const w = he.normalize('NFC');
  if (!w.endsWith(FATHA)) throw new Error(`not a 3ms past verb: ${he}`);
  const base = w.slice(0, -1);
  const SUKUN = 'ْ';
  const closed = base + SUKUN;
  return {
    he: w, they2: base + FATHA + 'ا', theyM: base + DAMMA + 'وا',
    you: closed + 'تَ', youPl: closed + 'تُمْ', i: closed + 'تُ', we: closed + 'نَا',
  };
}

/** Round trip: any past form back to the 3ms lemma form. */
export function pastStemOf(form: string): string {
  const w = form.normalize('NFC');
  const SUKUN = 'ْ';
  for (const suf of [SUKUN + 'تَ', SUKUN + 'تُمْ', SUKUN + 'تُ', SUKUN + 'نَا']) if (w.endsWith(suf)) return w.slice(0, -suf.length) + FATHA;
  if (w.endsWith(DAMMA + 'وا')) return w.slice(0, -3) + FATHA;
  if (w.endsWith(FATHA + 'ا')) return w.slice(0, -2) + FATHA;
  return w;
}

/** Past tense of a hollow verb whose 3ms form has a long ā before the last radical (e.g. أَرَادَ). The ā is shortened before consonant-initial endings. */
export function hollowPastForms(he: string): PastForms {
  const w = he.normalize('NFC');
  const m = /^(.*[ء-ي]َ)ا([ء-ي])َ$/.exec(w);
  if (!m) throw new Error(`not a hollow 3ms past verb: ${he}`);
  const [, head, last] = m;
  const long = head + 'ا' + last;
  const short = head + last + 'ْ';
  return {
    he: w, they2: long + FATHA + 'ا', theyM: long + DAMMA + 'وا',
    you: short + 'تَ', youPl: short + 'تُمْ', i: short + 'تُ', we: short + 'نَا',
  };
}

/** Round trip for hollow verbs: any past form back to the 3ms lemma form (needs the lemma to restore the long ā). */
export function hollowPastStemOf(form: string, lemma: string): string {
  const w = form.normalize('NFC');
  const f = hollowPastForms(lemma);
  return Object.values(f).includes(w) ? lemma.normalize('NFC') : w;
}

// ---- Adjective agreement (issue #8, sixth slice) ----
export type Case = 'nom' | 'acc' | 'gen';

/** Feminine (grammatical) form of a regular adjective given as masculine nominative indefinite: stem + ـَةٌ. */
export function adjectiveForms(adjNomIndef: string, gender: Gender): NounForms {
  const w = adjNomIndef.normalize('NFC');
  if (!w.endsWith(DAMMATAN)) throw new Error(`not a regular nominative-indefinite adjective: ${adjNomIndef}`);
  return nounForms(gender === 'm' ? w : w.slice(0, -1) + FATHA + 'ةٌ');
}

/** Noun + adjective phrase: the adjective copies the noun's gender, definiteness and case. */
export function nounAdjective(nounNomIndef: string, nounGender: Gender, adjNomIndef: string, definite: boolean, kase: Case = 'nom'): string {
  const n = nounForms(nounNomIndef), a = adjectiveForms(adjNomIndef, nounGender);
  const key = (kase + (definite ? 'Def' : 'Indef')) as keyof NounForms;
  return `${n[key]} ${a[key]}`;
}

/**
 * Plural noun + adjective (issue #8, seventh slice). A non-human plural (houses, books, markets) takes the
 * singular feminine-form adjective; a human plural takes the masculine plural (not built here).
 * The plural noun is lexical data (broken plurals are irregular), given as nominative indefinite.
 */
export function pluralNounAdjective(pluralNomIndef: string, adjNomIndef: string, definite: boolean, kase: Case = 'nom'): string {
  const n = nounForms(pluralNomIndef), a = adjectiveForms(adjNomIndef, 'f');
  const key = (kase + (definite ? 'Def' : 'Indef')) as keyof NounForms;
  return `${n[key]} ${a[key]}`;
}

// ---- Human sound masculine plural (issue #8, eighth slice) ----
export type SoundPluralForms = { nom: string; accGen: string; nomDef: string; accGenDef: string };

/**
 * Sound masculine plural of a human noun/adjective given as singular nominative indefinite:
 * stem + ـُونَ (nominative) / ـِينَ (accusative and genitive). No tanwin; the nūn takes fatḥa.
 */
export function soundMasculinePlural(sgNomIndef: string): SoundPluralForms {
  const w = sgNomIndef.normalize('NFC');
  if (!w.endsWith(DAMMATAN)) throw new Error(`not a regular nominative-indefinite noun: ${sgNomIndef}`);
  const stem = w.slice(0, -1);
  if (/[ةء]$/.test(stem.replace(/[ً-ْٰ]/g, ''))) throw new Error(`feminine/hamza ending has no sound masculine plural: ${sgNomIndef}`);
  const nom = stem + 'ُونَ', accGen = stem + 'ِينَ';
  return { nom, accGen, nomDef: defineNoun(stem) + 'ُونَ', accGenDef: defineNoun(stem) + 'ِينَ' };
}

/** Human plural noun + adjective: both take the sound masculine plural and agree in case and definiteness. */
export function humanPluralNounAdjective(nounSgNomIndef: string, adjSgNomIndef: string, definite: boolean, kase: Case = 'nom'): string {
  const n = soundMasculinePlural(nounSgNomIndef), a = soundMasculinePlural(adjSgNomIndef);
  const k = (kase === 'nom' ? (definite ? 'nomDef' : 'nom') : (definite ? 'accGenDef' : 'accGen')) as keyof SoundPluralForms;
  return `${n[k]} ${a[k]}`;
}

export type PresentForms = { he: string; they2: string; theyM: string; you: string; youPl: string; i: string; we: string };
const PRES_ENDINGS: [keyof PresentForms, string, string][] = [
  ['he', 'يَ', 'ُ'], ['they2', 'يَ', 'َانِ'], ['theyM', 'يَ', 'ُونَ'],
  ['you', 'تَ', 'ُ'], ['youPl', 'تَ', 'ُونَ'], ['i', 'أَ', 'ُ'], ['we', 'نَ', 'ُ'],
];
const RADICALS = /^([ء-ي])َ([ء-ي])َ([ء-ي])َ$/u;

/** Present tense of a sound triliteral Form I verb from its 3ms past. `vowel` is the stem vowel of the present (a/u/i), lexical data. */
export function presentForms(pastHe: string, vowel: 'a' | 'u' | 'i'): PresentForms {
  const m = RADICALS.exec(pastHe.normalize('NFC'));
  if (!m) throw new Error(`not a sound triliteral 3ms past verb: ${pastHe}`);
  const v = { a: FATHA, u: DAMMA, i: 'ِ' }[vowel];
  const stem = m[1] + 'ْ' + m[2] + v + m[3];
  const out = {} as PresentForms;
  for (const [k, pre, end] of PRES_ENDINGS) out[k] = pre + stem + end;
  return out;
}

/** Round trip: any present form back to the 3ms past lemma form. */
export function presentStemOf(form: string, vowel: 'a' | 'u' | 'i'): string {
  const w = form.normalize('NFC');
  const v = { a: FATHA, u: DAMMA, i: 'ِ' }[vowel];
  for (const [, pre, end] of PRES_ENDINGS) {
    if (!w.startsWith(pre) || !w.endsWith(end)) continue;
    const m = new RegExp(`^([ء-ي])ْ([ء-ي])${v}([ء-ي])$`, 'u').exec(w.slice(pre.length, w.length - end.length));
    if (m) return m[1] + FATHA + m[2] + FATHA + m[3] + FATHA;
  }
  return w;
}

export type ImperativeForms = { you: string; you2: string; youPl: string };
const IMP_ENDINGS: [keyof ImperativeForms, string][] = [['you', 'ْ'], ['you2', 'َا'], ['youPl', 'ُوا']];

/** Masculine imperative of a sound triliteral Form I verb: hamzat al-wasl (kasra, or damma after a u-stem) + jussive stem. */
export function imperativeForms(pastHe: string, vowel: 'a' | 'u' | 'i'): ImperativeForms {
  const m = RADICALS.exec(pastHe.normalize('NFC'));
  if (!m) throw new Error(`not a sound triliteral 3ms past verb: ${pastHe}`);
  const v = { a: FATHA, u: DAMMA, i: 'ِ' }[vowel];
  const stem = (vowel === 'u' ? 'أُ' : 'اِ') + m[1] + 'ْ' + m[2] + v + m[3];
  const out = {} as ImperativeForms;
  for (const [k, end] of IMP_ENDINGS) out[k] = stem + end;
  return out;
}

/** Round trip: any imperative form back to the 3ms past lemma form. */
export function imperativeStemOf(form: string, vowel: 'a' | 'u' | 'i'): string {
  const w = form.normalize('NFC');
  const v = { a: FATHA, u: DAMMA, i: 'ِ' }[vowel];
  const pre = vowel === 'u' ? 'أُ' : 'اِ';
  if (!w.startsWith(pre)) return w;
  for (const [, end] of IMP_ENDINGS) {
    if (!w.endsWith(end)) continue;
    const m = new RegExp(`^([ء-ي])ْ([ء-ي])${v}([ء-ي])$`, 'u').exec(w.slice(pre.length, w.length - end.length));
    if (m) return m[1] + FATHA + m[2] + FATHA + m[3] + FATHA;
  }
  return w;
}

// ---- Dual (issue #8, eleventh slice) ----
export type DualForms = { nom: string; accGen: string; nomDef: string; accGenDef: string };

/**
 * Dual of a regular noun/adjective given as singular nominative indefinite: stem + ـَانِ (nominative) /
 * ـَيْنِ (accusative and genitive). Final ة becomes ت; the article drops tanwin as usual. Dual adjectives agree fully.
 */
export function dualForms(sgNomIndef: string): DualForms {
  const w = sgNomIndef.normalize('NFC');
  if (!w.endsWith(DAMMATAN)) throw new Error(`not a regular nominative-indefinite noun: ${sgNomIndef}`);
  let stem = w.slice(0, -1);
  stem = stem.replace(/ة([ً-ْ]*)$/, 'ت$1');
  const base = stem.replace(/[ً-ِْ]$/, '');
  const d = defineNoun(base);
  return { nom: base + 'َانِ', accGen: base + 'َيْنِ', nomDef: d + 'َانِ', accGenDef: d + 'َيْنِ' };
}

/** Dual noun + adjective: both dual, same case and definiteness; a feminine noun takes the feminine adjective. */
export function dualNounAdjective(nounSgNomIndef: string, nounGender: Gender, adjSgNomIndef: string, definite: boolean, kase: Case = 'nom'): string {
  const n = dualForms(nounSgNomIndef), a = dualForms(adjectiveForms(adjSgNomIndef, nounGender).nomIndef);
  const k = (kase === 'nom' ? (definite ? 'nomDef' : 'nom') : (definite ? 'accGenDef' : 'accGen')) as keyof DualForms;
  return `${n[k]} ${a[k]}`;
}

export type PossessiveForms = { my: string; your: string; his: string; our: string };

/**
 * Possessive suffixes on a regular singular noun given in nominative indefinite (issue #8).
 * Owners are masculine/common only: my ـِي, your (m.) ـَ, his ـهُ/ـهِ, our ـنَا.
 * The noun takes its case vowel before the suffix (nom ـُ, acc ـَ, gen ـِ); ة becomes ت; ـهُ becomes ـهِ after kasra.
 * "my" shows no case vowel (the kasra before ـِي is fixed).
 */
export function possessiveForms(nomIndef: string, c: 'nom' | 'acc' | 'gen' = 'nom'): PossessiveForms {
  const w = nomIndef.normalize('NFC');
  if (!w.endsWith(DAMMATAN)) throw new Error(`not a regular nominative-indefinite noun: ${nomIndef}`);
  const stem = w.slice(0, -1).replace(/ةَ?$/, (m) => 'ت' + (m.length > 1 ? FATHA : ''));
  const v = c === 'nom' ? DAMMA : c === 'acc' ? FATHA : KASRA;
  return {
    my: stem + KASRA + 'ي',
    your: stem + v + 'كَ',
    his: stem + v + (c === 'gen' ? 'هِ' : 'هُ'),
    our: stem + v + 'نَا',
  };
}
