// ईकारान्त स्त्रीलिङ्गम् — feminine nouns ending in ई, every form written out in full.
// Each row is [एकवचनम्, द्विवचनम्, बहुवचनम्]. नदी is the reference noun.
//
// The ई becomes य् before a vowel (नद्यौ, नद्या) and short इ in the vocative singular (नदि). नारी and
// नगरी also have ण in one form (नारीणाम्); in पृथिवी the थ् stands in the way (पृथिवीनाम्).
// लक्ष्मी has a visarga in the nominative singular (लक्ष्मीः), and स्त्री and श्री are irregular, so they do
// not belong in this list without their own forms. Vedic variants of नदी (नद्यम्, नद्यि) are left out.

export const iiFeminineNouns = [
  {
    id: 'nadi',
    stem: 'नदी',
    meaning: 'river',
    forms: {
      prathama: ['नदी', 'नद्यौ', 'नद्यः'],
      dvitiya: ['नदीम्', 'नद्यौ', 'नदीः'],
      tritiya: ['नद्या', 'नदीभ्याम्', 'नदीभिः'],
      chaturthi: ['नद्यै', 'नदीभ्याम्', 'नदीभ्यः'],
      panchami: ['नद्याः', 'नदीभ्याम्', 'नदीभ्यः'],
      shashthi: ['नद्याः', 'नद्योः', 'नदीनाम्'],
      saptami: ['नद्याम्', 'नद्योः', 'नदीषु'],
      sambodhana: ['नदि', 'नद्यौ', 'नद्यः'],
    },
    note: 'The ई becomes य् before a vowel: ++नद्यौ++, ++नद्या++, ++नद्याम्++. Only the vocative singular has a short इ: ++नदि++.',
  },
  {
    id: 'devi',
    stem: 'देवी',
    meaning: 'goddess',
    forms: {
      prathama: ['देवी', 'देव्यौ', 'देव्यः'],
      dvitiya: ['देवीम्', 'देव्यौ', 'देवीः'],
      tritiya: ['देव्या', 'देवीभ्याम्', 'देवीभिः'],
      chaturthi: ['देव्यै', 'देवीभ्याम्', 'देवीभ्यः'],
      panchami: ['देव्याः', 'देवीभ्याम्', 'देवीभ्यः'],
      shashthi: ['देव्याः', 'देव्योः', 'देवीनाम्'],
      saptami: ['देव्याम्', 'देव्योः', 'देवीषु'],
      sambodhana: ['देवि', 'देव्यौ', 'देव्यः'],
    },
  },
  {
    id: 'janani',
    stem: 'जननी',
    meaning: 'mother',
    forms: {
      prathama: ['जननी', 'जनन्यौ', 'जनन्यः'],
      dvitiya: ['जननीम्', 'जनन्यौ', 'जननीः'],
      tritiya: ['जनन्या', 'जननीभ्याम्', 'जननीभिः'],
      chaturthi: ['जनन्यै', 'जननीभ्याम्', 'जननीभ्यः'],
      panchami: ['जनन्याः', 'जननीभ्याम्', 'जननीभ्यः'],
      shashthi: ['जनन्याः', 'जनन्योः', 'जननीनाम्'],
      saptami: ['जनन्याम्', 'जनन्योः', 'जननीषु'],
      sambodhana: ['जननि', 'जनन्यौ', 'जनन्यः'],
    },
  },
  {
    id: 'nari',
    stem: 'नारी',
    meaning: 'woman',
    forms: {
      prathama: ['नारी', 'नार्यौ', 'नार्यः'],
      dvitiya: ['नारीम्', 'नार्यौ', 'नारीः'],
      tritiya: ['नार्या', 'नारीभ्याम्', 'नारीभिः'],
      chaturthi: ['नार्यै', 'नारीभ्याम्', 'नारीभ्यः'],
      panchami: ['नार्याः', 'नारीभ्याम्', 'नारीभ्यः'],
      shashthi: ['नार्याः', 'नार्योः', 'नारीणाम्'],
      saptami: ['नार्याम्', 'नार्योः', 'नारीषु'],
      sambodhana: ['नारि', 'नार्यौ', 'नार्यः'],
    },
  },
  {
    id: 'nagari',
    stem: 'नगरी',
    meaning: 'city',
    forms: {
      prathama: ['नगरी', 'नगर्यौ', 'नगर्यः'],
      dvitiya: ['नगरीम्', 'नगर्यौ', 'नगरीः'],
      tritiya: ['नगर्या', 'नगरीभ्याम्', 'नगरीभिः'],
      chaturthi: ['नगर्यै', 'नगरीभ्याम्', 'नगरीभ्यः'],
      panchami: ['नगर्याः', 'नगरीभ्याम्', 'नगरीभ्यः'],
      shashthi: ['नगर्याः', 'नगर्योः', 'नगरीणाम्'],
      saptami: ['नगर्याम्', 'नगर्योः', 'नगरीषु'],
      sambodhana: ['नगरि', 'नगर्यौ', 'नगर्यः'],
    },
  },
  {
    id: 'prthivi',
    stem: 'पृथिवी',
    meaning: 'earth',
    forms: {
      prathama: ['पृथिवी', 'पृथिव्यौ', 'पृथिव्यः'],
      dvitiya: ['पृथिवीम्', 'पृथिव्यौ', 'पृथिवीः'],
      tritiya: ['पृथिव्या', 'पृथिवीभ्याम्', 'पृथिवीभिः'],
      chaturthi: ['पृथिव्यै', 'पृथिवीभ्याम्', 'पृथिवीभ्यः'],
      panchami: ['पृथिव्याः', 'पृथिवीभ्याम्', 'पृथिवीभ्यः'],
      shashthi: ['पृथिव्याः', 'पृथिव्योः', 'पृथिवीनाम्'],
      saptami: ['पृथिव्याम्', 'पृथिव्योः', 'पृथिवीषु'],
      sambodhana: ['पृथिवि', 'पृथिव्यौ', 'पृथिव्यः'],
    },
  },
].map((noun) => ({ ...noun, gender: 'स्त्रीलिङ्गम्', type: 'ईकारान्त स्त्रीलिङ्गम्' }))
