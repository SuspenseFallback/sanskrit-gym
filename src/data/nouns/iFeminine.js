// इकारान्त स्त्रीलिङ्गम् — feminine nouns ending in इ, every form written out in full.
// Each row is [एकवचनम्, द्विवचनम्, बहुवचनम्]. मति is the reference noun.
//
// These are not declined like the masculine हरि: compare मत्या with हरिणा, and मतीः with हरीन्. Four
// singular cases have two equally correct forms, one like नदी (मत्यै) and one like हरि (मतये). The
// second is listed in `alternativeForms`, and practice accepts both. रात्रि also has ण (रात्रीणाम्).

export const iFeminineNouns = [
  {
    id: 'mati',
    stem: 'मति',
    meaning: 'intellect',
    forms: {
      prathama: ['मतिः', 'मती', 'मतयः'],
      dvitiya: ['मतिम्', 'मती', 'मतीः'],
      tritiya: ['मत्या', 'मतिभ्याम्', 'मतिभिः'],
      chaturthi: ['मत्यै', 'मतिभ्याम्', 'मतिभ्यः'],
      panchami: ['मत्याः', 'मतिभ्याम्', 'मतिभ्यः'],
      shashthi: ['मत्याः', 'मत्योः', 'मतीनाम्'],
      saptami: ['मत्याम्', 'मत्योः', 'मतिषु'],
      sambodhana: ['मते', 'मती', 'मतयः'],
    },
    alternativeForms: {
      chaturthi: ['मतये', null, null],
      panchami: ['मतेः', null, null],
      shashthi: ['मतेः', null, null],
      saptami: ['मतौ', null, null],
    },
    note: 'Four singular cases have two correct forms: one like नदी (++मत्यै++) and one like हरि (++मतये++).',
  },
  {
    id: 'bhumi',
    stem: 'भूमि',
    meaning: 'earth, ground',
    forms: {
      prathama: ['भूमिः', 'भूमी', 'भूमयः'],
      dvitiya: ['भूमिम्', 'भूमी', 'भूमीः'],
      tritiya: ['भूम्या', 'भूमिभ्याम्', 'भूमिभिः'],
      chaturthi: ['भूम्यै', 'भूमिभ्याम्', 'भूमिभ्यः'],
      panchami: ['भूम्याः', 'भूमिभ्याम्', 'भूमिभ्यः'],
      shashthi: ['भूम्याः', 'भूम्योः', 'भूमीनाम्'],
      saptami: ['भूम्याम्', 'भूम्योः', 'भूमिषु'],
      sambodhana: ['भूमे', 'भूमी', 'भूमयः'],
    },
    alternativeForms: {
      chaturthi: ['भूमये', null, null],
      panchami: ['भूमेः', null, null],
      shashthi: ['भूमेः', null, null],
      saptami: ['भूमौ', null, null],
    },
  },
  {
    id: 'shakti',
    stem: 'शक्ति',
    meaning: 'power',
    forms: {
      prathama: ['शक्तिः', 'शक्ती', 'शक्तयः'],
      dvitiya: ['शक्तिम्', 'शक्ती', 'शक्तीः'],
      tritiya: ['शक्त्या', 'शक्तिभ्याम्', 'शक्तिभिः'],
      chaturthi: ['शक्त्यै', 'शक्तिभ्याम्', 'शक्तिभ्यः'],
      panchami: ['शक्त्याः', 'शक्तिभ्याम्', 'शक्तिभ्यः'],
      shashthi: ['शक्त्याः', 'शक्त्योः', 'शक्तीनाम्'],
      saptami: ['शक्त्याम्', 'शक्त्योः', 'शक्तिषु'],
      sambodhana: ['शक्ते', 'शक्ती', 'शक्तयः'],
    },
    alternativeForms: {
      chaturthi: ['शक्तये', null, null],
      panchami: ['शक्तेः', null, null],
      shashthi: ['शक्तेः', null, null],
      saptami: ['शक्तौ', null, null],
    },
  },
  {
    id: 'bhakti',
    stem: 'भक्ति',
    meaning: 'devotion',
    forms: {
      prathama: ['भक्तिः', 'भक्ती', 'भक्तयः'],
      dvitiya: ['भक्तिम्', 'भक्ती', 'भक्तीः'],
      tritiya: ['भक्त्या', 'भक्तिभ्याम्', 'भक्तिभिः'],
      chaturthi: ['भक्त्यै', 'भक्तिभ्याम्', 'भक्तिभ्यः'],
      panchami: ['भक्त्याः', 'भक्तिभ्याम्', 'भक्तिभ्यः'],
      shashthi: ['भक्त्याः', 'भक्त्योः', 'भक्तीनाम्'],
      saptami: ['भक्त्याम्', 'भक्त्योः', 'भक्तिषु'],
      sambodhana: ['भक्ते', 'भक्ती', 'भक्तयः'],
    },
    alternativeForms: {
      chaturthi: ['भक्तये', null, null],
      panchami: ['भक्तेः', null, null],
      shashthi: ['भक्तेः', null, null],
      saptami: ['भक्तौ', null, null],
    },
  },
  {
    id: 'kirti',
    stem: 'कीर्ति',
    meaning: 'fame',
    forms: {
      prathama: ['कीर्तिः', 'कीर्ती', 'कीर्तयः'],
      dvitiya: ['कीर्तिम्', 'कीर्ती', 'कीर्तीः'],
      tritiya: ['कीर्त्या', 'कीर्तिभ्याम्', 'कीर्तिभिः'],
      chaturthi: ['कीर्त्यै', 'कीर्तिभ्याम्', 'कीर्तिभ्यः'],
      panchami: ['कीर्त्याः', 'कीर्तिभ्याम्', 'कीर्तिभ्यः'],
      shashthi: ['कीर्त्याः', 'कीर्त्योः', 'कीर्तीनाम्'],
      saptami: ['कीर्त्याम्', 'कीर्त्योः', 'कीर्तिषु'],
      sambodhana: ['कीर्ते', 'कीर्ती', 'कीर्तयः'],
    },
    alternativeForms: {
      chaturthi: ['कीर्तये', null, null],
      panchami: ['कीर्तेः', null, null],
      shashthi: ['कीर्तेः', null, null],
      saptami: ['कीर्तौ', null, null],
    },
  },
  {
    id: 'ratri',
    stem: 'रात्रि',
    meaning: 'night',
    forms: {
      prathama: ['रात्रिः', 'रात्री', 'रात्रयः'],
      dvitiya: ['रात्रिम्', 'रात्री', 'रात्रीः'],
      tritiya: ['रात्र्या', 'रात्रिभ्याम्', 'रात्रिभिः'],
      chaturthi: ['रात्र्यै', 'रात्रिभ्याम्', 'रात्रिभ्यः'],
      panchami: ['रात्र्याः', 'रात्रिभ्याम्', 'रात्रिभ्यः'],
      shashthi: ['रात्र्याः', 'रात्र्योः', 'रात्रीणाम्'],
      saptami: ['रात्र्याम्', 'रात्र्योः', 'रात्रिषु'],
      sambodhana: ['रात्रे', 'रात्री', 'रात्रयः'],
    },
    alternativeForms: {
      chaturthi: ['रात्रये', null, null],
      panchami: ['रात्रेः', null, null],
      shashthi: ['रात्रेः', null, null],
      saptami: ['रात्रौ', null, null],
    },
  },
].map((noun) => ({ ...noun, gender: 'स्त्रीलिङ्गम्', type: 'इकारान्त स्त्रीलिङ्गम्' }))
