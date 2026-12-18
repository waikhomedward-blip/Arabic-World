import { describe, it, expect } from 'vitest';
import { defineNoun, numeralGender, pluralAdjectiveGender, SUN_LETTERS, pausal, pastForms, pastStemOf, nounAdjective, adjectiveForms } from '../app/src/core/agreement';

describe('Arabic agreement engine', () => {
  it('has 14 sun letters', () => expect(SUN_LETTERS.size).toBe(14));
  it('moon letter keeps lam with sukun, strips tanwin', () => {
    expect(defineNoun('بَيْتٌ')).toBe('اَلْبَيْت');
  });
  it('sun letter assimilates with shadda', () => {
    expect(defineNoun('شَمْسٌ')).toBe('اَلشَّمْس');
  });
  it('number-noun polarity', () => {
    expect(numeralGender(3, 'm')).toBe('f');
    expect(numeralGender(10, 'f')).toBe('m');
    expect(numeralGender(2, 'm')).toBe('m');
    expect(numeralGender(11, 'f')).toBe('f');
    expect(() => numeralGender(0, 'm')).toThrow();
  });
  it('plural adjective rule', () => {
    expect(pluralAdjectiveGender(false)).toBe('f-sg');
    expect(pluralAdjectiveGender(true)).toBe('m-pl');
  });
  it('pausal form', () => expect(pausal('كِتَابٌ')).toBe('كِتَابْ'));
});

import { articleProblem } from '../app/src/core/agreement';
describe('articleProblem (validator hook)', () => {
  it('accepts correct sun and moon forms', () => {
    expect(articleProblem('اَلشَّمْسُ')).toBeNull();
    expect(articleProblem('اَلْبَيْتُ')).toBeNull();
    expect(articleProblem('السَّلَامُ')).toBeNull();
  });
  it('catches planted faults', () => {
    expect(articleProblem('اَلشَمْسُ')).toMatch(/sun letter/);
    expect(articleProblem('اَلْبَّيْتُ')).toMatch(/moon letter/);
  });
});

import { nounForms, stemOf } from '../app/src/core/agreement';
describe('noun case forms', () => {
  it('builds regular triptote forms', () => {
    const f = nounForms('بَيْتٌ');
    expect(f.accIndef).toBe('بَيْتًا'); expect(f.genIndef).toBe('بَيْتٍ'); expect(f.nomDef).toBe('اَلْبَيْتُ');
  });
  it('adds no alif after ta marbuta or hamza', () => {
    expect(nounForms('قَهْوَةٌ').accIndef).toBe('قَهْوَةً');
    expect(nounForms('مَاءٌ').accIndef).toBe('مَاءً');
  });
  it('sun letter gets shadda; round trip returns the stem', () => {
    expect(nounForms('شَمْسٌ').nomDef).toBe('اَلشَّمْسُ');
    for (const w of ['شَمْسٌ', 'بَيْتٌ', 'قَهْوَةٌ']) for (const v of Object.values(nounForms(w))) expect(stemOf(v)).toBe(w.slice(0, -1));
  });
  it('rejects non-regular input', () => { expect(() => nounForms('مَقْهًى')).toThrow(); });
});

describe('past-tense verb forms', () => {
  const f = pastForms('ذَهَبَ');
  it('builds persons by rule', () => {
    expect(f.you).toBe('ذَهَبْتَ');
    expect(f.i).toBe('ذَهَبْتُ');
    expect(f.we).toBe('ذَهَبْنَا');
    expect(f.theyM).toBe('ذَهَبُوا');
  });
  it('round-trips every form to the lemma', () => {
    for (const v of Object.values(f)) expect(pastStemOf(v)).toBe('ذَهَبَ');
  });
  it('rejects a non-past lemma', () => expect(() => pastForms('اِذْهَبْ')).toThrow());
});

import { hollowPastForms, hollowPastStemOf } from '../app/src/core/agreement';
describe('hollow past verbs', () => {
  it('shortens the long ā before consonant endings', () => {
    const f = hollowPastForms('أَرَادَ');
    expect(f.you).toBe('أَرَدْتَ');
    expect(f.we).toBe('أَرَدْنَا');
    expect(f.theyM).toBe('أَرَادُوا');
    expect(f.they2).toBe('أَرَادَا');
  });
  it('round-trips and rejects non-hollow input', () => {
    expect(hollowPastStemOf('أَرَدْتُ', 'أَرَادَ')).toBe('أَرَادَ');
    expect(() => hollowPastForms('ذَهَبَ')).toThrow();
  });
});

describe('noun + adjective agreement', () => {
  it('masculine definite nominative', () => expect(nounAdjective('بَيْتٌ', 'm', 'كَبِيرٌ', true)).toBe('اَلْبَيْتُ اَلْكَبِيرُ'));
  it('feminine indefinite accusative', () => expect(nounAdjective('تُفَّاحَةٌ', 'f', 'جَمِيلٌ', false, 'acc')).toBe('تُفَّاحَةً جَمِيلَةً'));
  it('feminine definite genitive, sun letter', () => expect(nounAdjective('قَهْوَةٌ', 'f', 'صَغِيرٌ', true, 'gen')).toBe('اَلْقَهْوَةِ اَلصَّغِيرَةِ'));
  it('rejects non-nominative-indefinite input', () => expect(() => adjectiveForms('كَبِير', 'm')).toThrow());
});

import { pluralNounAdjective } from '../app/src/core/agreement';
describe('plural agreement', () => {
  it('non-human plural takes the singular feminine-form adjective', () => {
    expect(pluralNounAdjective('بُيُوتٌ', 'كَبِيرٌ', false)).toBe('بُيُوتٌ كَبِيرَةٌ');
    expect(pluralNounAdjective('كُتُبٌ', 'جَمِيلٌ', true, 'gen')).toBe('اَلْكُتُبِ اَلْجَمِيلَةِ');
  });
  it('rejects a plural without nominative tanwin', () => {
    expect(() => pluralNounAdjective('بُيُوت', 'كَبِيرٌ', false)).toThrow();
  });
});

import { soundMasculinePlural, humanPluralNounAdjective } from '../app/src/core/agreement';
describe('human sound masculine plural', () => {
  it('builds nominative and oblique plurals', () => {
    const f = soundMasculinePlural('مُعَلِّمٌ');
    expect(f.nom).toBe('مُعَلِّمُونَ');
    expect(f.accGen).toBe('مُعَلِّمِينَ');
    expect(f.nomDef).toBe('اَلْمُعَلِّمُونَ');
  });
  it('noun and adjective agree in case and definiteness', () => {
    expect(humanPluralNounAdjective('مُعَلِّمٌ', 'جَمِيلٌ', false)).toBe('مُعَلِّمُونَ جَمِيلُونَ');
    expect(humanPluralNounAdjective('مُعَلِّمٌ', 'كَبِيرٌ', true, 'gen')).toBe('اَلْمُعَلِّمِينَ اَلْكَبِيرِينَ');
  });
  it('rejects feminine endings and bare input', () => {
    expect(() => soundMasculinePlural('قَهْوَةٌ')).toThrow();
    expect(() => soundMasculinePlural('مُعَلِّم')).toThrow();
  });
});

import { presentForms, presentStemOf } from '../app/src/core/agreement';
describe('present-tense verb forms', () => {
  const f = presentForms('ذَهَبَ', 'a');
  it('builds persons by rule', () => {
    expect(f.he).toBe('يَذْهَبُ');
    expect(f.you).toBe('تَذْهَبُ');
    expect(f.i).toBe('أَذْهَبُ');
    expect(f.we).toBe('نَذْهَبُ');
    expect(f.theyM).toBe('يَذْهَبُونَ');
    expect(f.they2).toBe('يَذْهَبَانِ');
  });
  it('takes the lexical stem vowel', () => expect(presentForms('كَتَبَ', 'u').he).toBe('يَكْتُبُ'));
  it('round-trips every form to the lemma', () => {
    for (const v of Object.values(f)) expect(presentStemOf(v, 'a')).toBe('ذَهَبَ');
  });
  it('rejects a hollow verb', () => expect(() => presentForms('أَرَادَ', 'a')).toThrow());
});

import { imperativeForms, imperativeStemOf } from '../app/src/core/agreement';
describe('imperative forms', () => {
  const f = imperativeForms('ذَهَبَ', 'a');
  it('builds the three masculine forms', () => {
    expect(f.you).toBe('اِذْهَبْ');
    expect(f.you2).toBe('اِذْهَبَا');
    expect(f.youPl).toBe('اِذْهَبُوا');
  });
  it('uses damma on the hamza after a u-stem', () => expect(imperativeForms('كَتَبَ', 'u').you).toBe('أُكْتُبْ'));
  it('round-trips every form to the lemma', () => {
    for (const v of Object.values(f)) expect(imperativeStemOf(v, 'a')).toBe('ذَهَبَ');
    expect(imperativeStemOf('أُكْتُبْ', 'u')).toBe('كَتَبَ');
  });
  it('rejects a hollow verb', () => expect(() => imperativeForms('أَرَادَ', 'a')).toThrow());
});

import { dualForms, dualNounAdjective } from '../app/src/core/agreement';
describe('dual', () => {
  it('builds nominative and oblique duals', () => {
    const f = dualForms('بَيْتٌ');
    expect(f.nom).toBe('بَيْتَانِ');
    expect(f.accGen).toBe('بَيْتَيْنِ');
    expect(f.nomDef).toBe('اَلْبَيْتَانِ');
  });
  it('ة becomes ت and sun letters assimilate', () => {
    expect(dualForms('قَهْوَةٌ').nom).toBe('قَهْوَتَانِ');
    expect(dualForms('شَمْسٌ').nomDef).toBe('اَلشَّمْسَانِ');
  });
  it('noun and adjective agree in gender, case and definiteness', () => {
    expect(dualNounAdjective('بَيْتٌ', 'm', 'كَبِيرٌ', false)).toBe('بَيْتَانِ كَبِيرَانِ');
    expect(dualNounAdjective('قَهْوَةٌ', 'f', 'جَمِيلٌ', true, 'gen')).toBe('اَلْقَهْوَتَيْنِ اَلْجَمِيلَتَيْنِ');
  });
  it('rejects bare input', () => {
    expect(() => dualForms('بَيْت')).toThrow();
  });
});

import { possessiveForms } from '../app/src/core/agreement';
describe('possessive suffixes (masculine owners)', () => {
  it('builds my / your / his / our in the nominative', () => {
    expect(possessiveForms('بَيْتٌ')).toEqual({ my: 'بَيْتِي', your: 'بَيْتُكَ', his: 'بَيْتُهُ', our: 'بَيْتُنَا' });
  });
  it('takes the case vowel, and ـهِ after kasra', () => {
    expect(possessiveForms('كِتَابٌ', 'acc').his).toBe('كِتَابَهُ');
    expect(possessiveForms('كِتَابٌ', 'gen').his).toBe('كِتَابِهِ');
    expect(possessiveForms('كِتَابٌ', 'gen').your).toBe('كِتَابِكَ');
  });
  it('ة becomes ت', () => {
    expect(possessiveForms('قَهْوَةٌ').his).toBe('قَهْوَتُهُ');
    expect(possessiveForms('قَهْوَةٌ').my).toBe('قَهْوَتِي');
  });
  it('rejects bare input', () => expect(() => possessiveForms('بَيْت')).toThrow());
});
