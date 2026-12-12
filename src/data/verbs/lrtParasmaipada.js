// लृट् लकारः (simple future), परस्मैपदम् — complete paradigms, keyed by the same ids as the लट् data.
// Each row is [एकवचनम्, द्विवचनम्, बहुवचनम्].
//
// लृट् = future stem (root + स्य, often with इ: इष्य) + the same endings as लट्.
// `it` records whether the root takes the connecting इ: 'set' (with इ), 'anit' (without),
// or 'optional' (both forms are correct; the alternative is listed in `alternativeForms`).

export const lrtParasmaipadaVerbs = [
  {
    id: 'path',
    futureStem: 'पठिष्य',
    it: 'set',
    forms: {
      prathama: ['पठिष्यति', 'पठिष्यतः', 'पठिष्यन्ति'],
      madhyama: ['पठिष्यसि', 'पठिष्यथः', 'पठिष्यथ'],
      uttama: ['पठिष्यामि', 'पठिष्यावः', 'पठिष्यामः'],
    },
  },
  {
    id: 'likh',
    futureStem: 'लेखिष्य',
    it: 'set',
    note: 'The root vowel इ is strengthened to ए: लिख् → लेख्.',
    forms: {
      prathama: ['लेखिष्यति', 'लेखिष्यतः', 'लेखिष्यन्ति'],
      madhyama: ['लेखिष्यसि', 'लेखिष्यथः', 'लेखिष्यथ'],
      uttama: ['लेखिष्यामि', 'लेखिष्यावः', 'लेखिष्यामः'],
    },
  },
  {
    id: 'gam',
    futureStem: 'गमिष्य',
    it: 'set',
    note: 'गम् normally takes no इ, but in the परस्मैपद future it does (Pāṇini 7.2.58).',
    forms: {
      prathama: ['गमिष्यति', 'गमिष्यतः', 'गमिष्यन्ति'],
      madhyama: ['गमिष्यसि', 'गमिष्यथः', 'गमिष्यथ'],
      uttama: ['गमिष्यामि', 'गमिष्यावः', 'गमिष्यामः'],
    },
  },
  {
    id: 'khad',
    futureStem: 'खादिष्य',
    it: 'set',
    forms: {
      prathama: ['खादिष्यति', 'खादिष्यतः', 'खादिष्यन्ति'],
      madhyama: ['खादिष्यसि', 'खादिष्यथः', 'खादिष्यथ'],
      uttama: ['खादिष्यामि', 'खादिष्यावः', 'खादिष्यामः'],
    },
  },
  {
    id: 'pa',
    futureStem: 'पास्य',
    it: 'anit',
    note: 'The future is built on पा itself, not on the present stem पिब.',
    forms: {
      prathama: ['पास्यति', 'पास्यतः', 'पास्यन्ति'],
      madhyama: ['पास्यसि', 'पास्यथः', 'पास्यथ'],
      uttama: ['पास्यामि', 'पास्यावः', 'पास्यामः'],
    },
  },
  {
    id: 'krid',
    futureStem: 'क्रीडिष्य',
    it: 'set',
    forms: {
      prathama: ['क्रीडिष्यति', 'क्रीडिष्यतः', 'क्रीडिष्यन्ति'],
      madhyama: ['क्रीडिष्यसि', 'क्रीडिष्यथः', 'क्रीडिष्यथ'],
      uttama: ['क्रीडिष्यामि', 'क्रीडिष्यावः', 'क्रीडिष्यामः'],
    },
  },
  {
    id: 'vad',
    futureStem: 'वदिष्य',
    it: 'set',
    forms: {
      prathama: ['वदिष्यति', 'वदिष्यतः', 'वदिष्यन्ति'],
      madhyama: ['वदिष्यसि', 'वदिष्यथः', 'वदिष्यथ'],
      uttama: ['वदिष्यामि', 'वदिष्यावः', 'वदिष्यामः'],
    },
  },
  {
    id: 'has',
    futureStem: 'हसिष्य',
    it: 'set',
    forms: {
      prathama: ['हसिष्यति', 'हसिष्यतः', 'हसिष्यन्ति'],
      madhyama: ['हसिष्यसि', 'हसिष्यथः', 'हसिष्यथ'],
      uttama: ['हसिष्यामि', 'हसिष्यावः', 'हसिष्यामः'],
    },
  },
  {
    id: 'dhav',
    futureStem: 'धाविष्य',
    it: 'set',
    forms: {
      prathama: ['धाविष्यति', 'धाविष्यतः', 'धाविष्यन्ति'],
      madhyama: ['धाविष्यसि', 'धाविष्यथः', 'धाविष्यथ'],
      uttama: ['धाविष्यामि', 'धाविष्यावः', 'धाविष्यामः'],
    },
  },
  {
    id: 'pach',
    futureStem: 'पक्ष्य',
    it: 'anit',
    note: 'No इ: च् becomes क् before स्य, and क् + स्य becomes क्ष्य.',
    forms: {
      prathama: ['पक्ष्यति', 'पक्ष्यतः', 'पक्ष्यन्ति'],
      madhyama: ['पक्ष्यसि', 'पक्ष्यथः', 'पक्ष्यथ'],
      uttama: ['पक्ष्यामि', 'पक्ष्यावः', 'पक्ष्यामः'],
    },
  },
  {
    id: 'nam',
    futureStem: 'नंस्य',
    it: 'anit',
    note: 'No इ: म् becomes the anusvāra ं before स्य.',
    forms: {
      prathama: ['नंस्यति', 'नंस्यतः', 'नंस्यन्ति'],
      madhyama: ['नंस्यसि', 'नंस्यथः', 'नंस्यथ'],
      uttama: ['नंस्यामि', 'नंस्यावः', 'नंस्यामः'],
    },
  },
  {
    id: 'nrt',
    futureStem: 'नर्तिष्य',
    it: 'optional',
    note: 'ऋ is strengthened to अर्: नृत् → नर्त्. The इ is optional here (Pāṇini 7.2.57), so नर्त्स्यति is equally correct.',
    forms: {
      prathama: ['नर्तिष्यति', 'नर्तिष्यतः', 'नर्तिष्यन्ति'],
      madhyama: ['नर्तिष्यसि', 'नर्तिष्यथः', 'नर्तिष्यथ'],
      uttama: ['नर्तिष्यामि', 'नर्तिष्यावः', 'नर्तिष्यामः'],
    },
    alternativeForms: {
      prathama: ['नर्त्स्यति', 'नर्त्स्यतः', 'नर्त्स्यन्ति'],
      madhyama: ['नर्त्स्यसि', 'नर्त्स्यथः', 'नर्त्स्यथ'],
      uttama: ['नर्त्स्यामि', 'नर्त्स्यावः', 'नर्त्स्यामः'],
    },
  },
  {
    id: 'drsh',
    futureStem: 'द्रक्ष्य',
    it: 'anit',
    note: 'दृश् becomes द्रश् before स्य, and श् + स्य becomes क्ष्य: द्रक्ष्यति.',
    forms: {
      prathama: ['द्रक्ष्यति', 'द्रक्ष्यतः', 'द्रक्ष्यन्ति'],
      madhyama: ['द्रक्ष्यसि', 'द्रक्ष्यथः', 'द्रक्ष्यथ'],
      uttama: ['द्रक्ष्यामि', 'द्रक्ष्यावः', 'द्रक्ष्यामः'],
    },
  },
  {
    id: 'stha',
    futureStem: 'स्थास्य',
    it: 'anit',
    note: 'The future is built on स्था itself, not on the present stem तिष्ठ.',
    forms: {
      prathama: ['स्थास्यति', 'स्थास्यतः', 'स्थास्यन्ति'],
      madhyama: ['स्थास्यसि', 'स्थास्यथः', 'स्थास्यथ'],
      uttama: ['स्थास्यामि', 'स्थास्यावः', 'स्थास्यामः'],
    },
  },
  {
    id: 'kr',
    futureStem: 'करिष्य',
    it: 'set',
    note: 'ऋ is strengthened to अर्: कृ → कर्. Roots ending in ऋ take इ in this future (Pāṇini 7.2.70).',
    forms: {
      prathama: ['करिष्यति', 'करिष्यतः', 'करिष्यन्ति'],
      madhyama: ['करिष्यसि', 'करिष्यथः', 'करिष्यथ'],
      uttama: ['करिष्यामि', 'करिष्यावः', 'करिष्यामः'],
    },
  },
  {
    id: 'pat',
    futureStem: 'पतिष्य',
    it: 'set',
    forms: {
      prathama: ['पतिष्यति', 'पतिष्यतः', 'पतिष्यन्ति'],
      madhyama: ['पतिष्यसि', 'पतिष्यथः', 'पतिष्यथ'],
      uttama: ['पतिष्यामि', 'पतिष्यावः', 'पतिष्यामः'],
    },
  },
  {
    id: 'ish',
    futureStem: 'एषिष्य',
    it: 'set',
    note: 'The future is built on इष् itself, not on the present stem इच्छ; इ is strengthened to ए.',
    forms: {
      prathama: ['एषिष्यति', 'एषिष्यतः', 'एषिष्यन्ति'],
      madhyama: ['एषिष्यसि', 'एषिष्यथः', 'एषिष्यथ'],
      uttama: ['एषिष्यामि', 'एषिष्यावः', 'एषिष्यामः'],
    },
  },
  {
    id: 'kath',
    futureStem: 'कथयिष्य',
    it: 'set',
    note: 'चुरादि roots keep अय in the future and always take इ; the final अ of कथय drops: कथय् + इष्य.',
    forms: {
      prathama: ['कथयिष्यति', 'कथयिष्यतः', 'कथयिष्यन्ति'],
      madhyama: ['कथयिष्यसि', 'कथयिष्यथः', 'कथयिष्यथ'],
      uttama: ['कथयिष्यामि', 'कथयिष्यावः', 'कथयिष्यामः'],
    },
  },
  {
    id: 'kri',
    futureStem: 'क्रेष्य',
    it: 'anit',
    note: 'No इ, and no ना: ई is strengthened to ए, and स becomes ष after ए: क्रे + ष्य.',
    forms: {
      prathama: ['क्रेष्यति', 'क्रेष्यतः', 'क्रेष्यन्ति'],
      madhyama: ['क्रेष्यसि', 'क्रेष्यथः', 'क्रेष्यथ'],
      uttama: ['क्रेष्यामि', 'क्रेष्यावः', 'क्रेष्यामः'],
    },
  },
]
