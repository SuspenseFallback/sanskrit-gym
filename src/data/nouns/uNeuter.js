// उकारान्त नपुंसकलिङ्गम् — neuter nouns ending in उ, every form written out in full.
// Each row is [एकवचनम्, द्विवचनम्, बहुवचनम्]. मधु is the reference noun.
//
// प्रथमा, द्वितीया and सम्बोधनम् are the same in each number, except that the vocative singular may also
// be मधो (in `alternativeForms`; practice accepts both). A न् is added before every ending that
// begins with a vowel (मधुनी, मधुने). अश्रु and दारु have ण in all these places because of their र.

export const uNeuterNouns = [
  {
    id: 'madhu',
    stem: 'मधु',
    meaning: 'honey',
    forms: {
      prathama: ['मधु', 'मधुनी', 'मधूनि'],
      dvitiya: ['मधु', 'मधुनी', 'मधूनि'],
      tritiya: ['मधुना', 'मधुभ्याम्', 'मधुभिः'],
      chaturthi: ['मधुने', 'मधुभ्याम्', 'मधुभ्यः'],
      panchami: ['मधुनः', 'मधुभ्याम्', 'मधुभ्यः'],
      shashthi: ['मधुनः', 'मधुनोः', 'मधूनाम्'],
      saptami: ['मधुनि', 'मधुनोः', 'मधुषु'],
      sambodhana: ['मधु', 'मधुनी', 'मधूनि'],
    },
    alternativeForms: {
      sambodhana: ['मधो', null, null],
    },
    note: 'A न् is added before endings that begin with a vowel: ++मधुनी++, ++मधुने++, ++मधुनः++. प्रथमा and द्वितीया are the same.',
  },
  {
    id: 'vastu',
    stem: 'वस्तु',
    meaning: 'thing',
    forms: {
      prathama: ['वस्तु', 'वस्तुनी', 'वस्तूनि'],
      dvitiya: ['वस्तु', 'वस्तुनी', 'वस्तूनि'],
      tritiya: ['वस्तुना', 'वस्तुभ्याम्', 'वस्तुभिः'],
      chaturthi: ['वस्तुने', 'वस्तुभ्याम्', 'वस्तुभ्यः'],
      panchami: ['वस्तुनः', 'वस्तुभ्याम्', 'वस्तुभ्यः'],
      shashthi: ['वस्तुनः', 'वस्तुनोः', 'वस्तूनाम्'],
      saptami: ['वस्तुनि', 'वस्तुनोः', 'वस्तुषु'],
      sambodhana: ['वस्तु', 'वस्तुनी', 'वस्तूनि'],
    },
    alternativeForms: {
      sambodhana: ['वस्तो', null, null],
    },
  },
  {
    id: 'ashru',
    stem: 'अश्रु',
    meaning: 'tear',
    forms: {
      prathama: ['अश्रु', 'अश्रुणी', 'अश्रूणि'],
      dvitiya: ['अश्रु', 'अश्रुणी', 'अश्रूणि'],
      tritiya: ['अश्रुणा', 'अश्रुभ्याम्', 'अश्रुभिः'],
      chaturthi: ['अश्रुणे', 'अश्रुभ्याम्', 'अश्रुभ्यः'],
      panchami: ['अश्रुणः', 'अश्रुभ्याम्', 'अश्रुभ्यः'],
      shashthi: ['अश्रुणः', 'अश्रुणोः', 'अश्रूणाम्'],
      saptami: ['अश्रुणि', 'अश्रुणोः', 'अश्रुषु'],
      sambodhana: ['अश्रु', 'अश्रुणी', 'अश्रूणि'],
    },
    alternativeForms: {
      sambodhana: ['अश्रो', null, null],
    },
  },
  {
    id: 'janu',
    stem: 'जानु',
    meaning: 'knee',
    forms: {
      prathama: ['जानु', 'जानुनी', 'जानूनि'],
      dvitiya: ['जानु', 'जानुनी', 'जानूनि'],
      tritiya: ['जानुना', 'जानुभ्याम्', 'जानुभिः'],
      chaturthi: ['जानुने', 'जानुभ्याम्', 'जानुभ्यः'],
      panchami: ['जानुनः', 'जानुभ्याम्', 'जानुभ्यः'],
      shashthi: ['जानुनः', 'जानुनोः', 'जानूनाम्'],
      saptami: ['जानुनि', 'जानुनोः', 'जानुषु'],
      sambodhana: ['जानु', 'जानुनी', 'जानूनि'],
    },
    alternativeForms: {
      sambodhana: ['जानो', null, null],
    },
  },
  {
    id: 'daru',
    stem: 'दारु',
    meaning: 'wood',
    forms: {
      prathama: ['दारु', 'दारुणी', 'दारूणि'],
      dvitiya: ['दारु', 'दारुणी', 'दारूणि'],
      tritiya: ['दारुणा', 'दारुभ्याम्', 'दारुभिः'],
      chaturthi: ['दारुणे', 'दारुभ्याम्', 'दारुभ्यः'],
      panchami: ['दारुणः', 'दारुभ्याम्', 'दारुभ्यः'],
      shashthi: ['दारुणः', 'दारुणोः', 'दारूणाम्'],
      saptami: ['दारुणि', 'दारुणोः', 'दारुषु'],
      sambodhana: ['दारु', 'दारुणी', 'दारूणि'],
    },
    alternativeForms: {
      sambodhana: ['दारो', null, null],
    },
  },
  {
    id: 'talu',
    stem: 'तालु',
    meaning: 'palate',
    forms: {
      prathama: ['तालु', 'तालुनी', 'तालूनि'],
      dvitiya: ['तालु', 'तालुनी', 'तालूनि'],
      tritiya: ['तालुना', 'तालुभ्याम्', 'तालुभिः'],
      chaturthi: ['तालुने', 'तालुभ्याम्', 'तालुभ्यः'],
      panchami: ['तालुनः', 'तालुभ्याम्', 'तालुभ्यः'],
      shashthi: ['तालुनः', 'तालुनोः', 'तालूनाम्'],
      saptami: ['तालुनि', 'तालुनोः', 'तालुषु'],
      sambodhana: ['तालु', 'तालुनी', 'तालूनि'],
    },
    alternativeForms: {
      sambodhana: ['तालो', null, null],
    },
  },
].map((noun) => ({ ...noun, gender: 'नपुंसकलिङ्गम्', type: 'उकारान्त नपुंसकलिङ्गम्' }))
