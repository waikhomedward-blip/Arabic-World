// Day 12: eight everyday universal nouns (door, window, tree, neighbour, milk, road, city, work). Run: npx tsx content/authoring/day12-home-things.ts
import { L, greet, yn, scene, save, addLemmas } from '../../tools/author';

const u = 'universal' as const;
addLemmas([
  { id: 'bab', ar: 'بَابٌ', en: 'door', tier: 'everyday', root: 'ب و ب', targetRung: 2, label: u },
  { id: 'nafidha', ar: 'نَافِذَةٌ', en: 'window', tier: 'everyday', root: 'ن ف ذ', targetRung: 2, label: u },
  { id: 'shajara', ar: 'شَجَرَةٌ', en: 'tree', tier: 'everyday', root: 'ش ج ر', targetRung: 2, label: u },
  { id: 'jar', ar: 'جَارٌ', en: 'neighbour', tier: 'everyday', root: 'ج و ر', targetRung: 2, label: u },
  { id: 'halib', ar: 'حَلِيبٌ', en: 'milk', tier: 'everyday', root: 'ح ل ب', targetRung: 2, label: u },
  { id: 'tariq', ar: 'طَرِيقٌ', en: 'road, way', tier: 'everyday', root: 'ط ر ق', targetRung: 2, label: u },
  { id: 'madina', ar: 'مَدِينَةٌ', en: 'city', tier: 'everyday', root: 'م د ن', targetRung: 2, label: u },
  { id: 'amal', ar: 'عَمَلٌ', en: 'work', tier: 'everyday', root: 'ع م ل', targetRung: 2, label: u },
] as never);

save([
  scene('d12-home', 12, 'home', { ar: 'اَلْبَابُ وَالنَّافِذَةُ', en: 'The door and the window' }, ['abu_faisal', 'faisal'], [
    L('abu_faisal', 'هٰذَا بَابٌ كَبِيرٌ.', 'This is a big door.', ['hadha', 'bab', 'kabir'], 'point:door'),
    L('abu_faisal', 'وَهٰذِهِ نَافِذَةٌ جَمِيلَةٌ.', 'And this is a lovely window.', ['wa', 'hadhihi', 'nafidha', 'jamil'], 'point:window'),
    yn('d12h-door', 'abu_faisal', { ar: 'هَلِ الْبَابُ كَبِيرٌ؟', en: 'Is the door big?', lemmas: ['hal', 'bab', 'kabir'] },
      ['نَعَمْ، الْبَابُ كَبِيرٌ.', 'Yes, the door is big.', ['naam', 'bab', 'kabir']], ['لَا، الْبَابُ صَغِيرٌ.', 'No, the door is small.', ['la', 'bab', 'saghir']],
      ['نَعَمْ', 'الْبَابُ', 'كَبِيرٌ', 'صَغِيرٌ'], { ar: 'الْبَابُ… كَبِيرٌ؟', en: 'The door… big?', gesture: 'point:door' }),
    L('faisal', 'مِنَ النَّافِذَةِ شَجَرَةٌ.', 'From the window, a tree.', ['min', 'nafidha', 'shajara'], 'point:tree'),
    L('abu_faisal', 'اَلْجَارُ صَدِيقِي.', 'The neighbour is my friend.', ['jar', 'sadiq', 'ii'], 'hand_on_heart'),
    L('abu_faisal', 'هٰذَا حَلِيبٌ.', 'This is milk.', ['hadha', 'halib'], 'hold_up:milk'),
    L('faisal', 'هٰذَا الطَّرِيقُ إِلَى الْمَدِينَةِ.', 'This is the road to the city.', ['hadha', 'tariq', 'ila', 'madina'], 'point:road'),
    L('abu_faisal', 'اَلْعَمَلُ فِي الْمَدِينَةِ.', 'The work is in the city.', ['amal', 'fi', 'madina'], 'point:city'),
  ]),
  scene('d12-souq', 12, 'souq', { ar: 'اَلْجَارُ فِي السُّوقِ', en: 'The neighbour at the souq' }, ['saeed', 'faisal'], [
    L('saeed', 'السَّلَامُ عَلَيْكُمْ! هٰذِهِ مَدِينَةٌ جَمِيلَةٌ.', 'Peace be upon you! This is a lovely city.', ['salam', 'ala', 'kum', 'hadhihi', 'madina', 'jamil'], 'raise_hand'),
    greet('d12s-greet', 'saeed'),
    L('saeed', 'هٰذَا بَابُ السُّوقِ.', 'This is the door of the souq.', ['hadha', 'bab', 'suq'], 'point:door'),
    L('saeed', 'شَجَرَةٌ كَبِيرَةٌ فِي السُّوقِ.', 'A big tree in the souq.', ['shajara', 'kabir', 'fi', 'suq'], 'point:tree'),
    L('faisal', 'جَارِي فِي السُّوقِ.', 'My neighbour is in the souq.', ['jar', 'ii', 'fi', 'suq'], 'point:souq'),
    L('saeed', 'هٰذَا حَلِيبٌ لِلْجَارِ.', 'This is milk for the neighbour.', ['hadha', 'halib', 'li', 'jar'], 'hold_up:milk'),
    L('faisal', 'اَلْعَمَلُ فِي السُّوقِ جَمِيلٌ.', 'The work in the souq is lovely.', ['amal', 'fi', 'suq', 'jamil'], 'open_palms'),
    L('saeed', 'اَلطَّرِيقُ كَبِيرٌ، وَنَافِذَةُ الْبَيْتِ صَغِيرَةٌ.', 'The road is big, and the window of the house is small.', ['tariq', 'kabir', 'wa', 'nafidha', 'bayt', 'saghir'], 'point:road'),
  ]),
]);
