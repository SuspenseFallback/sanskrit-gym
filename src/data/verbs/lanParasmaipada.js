// लङ् लकारः (past tense), परस्मैपदम् — complete paradigms, keyed by the same ids as the लट् data.
// Each row is [एकवचनम्, द्विवचनम्, बहुवचनम्].
//
// लङ् = the augment अ + the present stem + the secondary endings
// त्/ताम्/अन् · स्(ः)/तम्/त · अम्/व/म (the stem's अ becomes आ before व and म).
// A root beginning with a vowel takes the augment आ instead, which merges with that vowel by
// वृद्धि (आ + इ → ऐ: इच्छ → ऐच्छ; Pāṇini 6.4.72, 6.1.90).
// `augmentedStem` is the augment + stem; कृ and क्री are listed with an explicit breakdown.

export const lanParasmaipadaVerbs = [
  {
    id: 'path',
    augmentedStem: 'अपठ',
    forms: {
      prathama: ['अपठत्', 'अपठताम्', 'अपठन्'],
      madhyama: ['अपठः', 'अपठतम्', 'अपठत'],
      uttama: ['अपठम्', 'अपठाव', 'अपठाम'],
    },
  },
  {
    id: 'likh',
    augmentedStem: 'अलिख',
    forms: {
      prathama: ['अलिखत्', 'अलिखताम्', 'अलिखन्'],
      madhyama: ['अलिखः', 'अलिखतम्', 'अलिखत'],
      uttama: ['अलिखम्', 'अलिखाव', 'अलिखाम'],
    },
  },
  {
    id: 'gam',
    augmentedStem: 'अगच्छ',
    forms: {
      prathama: ['अगच्छत्', 'अगच्छताम्', 'अगच्छन्'],
      madhyama: ['अगच्छः', 'अगच्छतम्', 'अगच्छत'],
      uttama: ['अगच्छम्', 'अगच्छाव', 'अगच्छाम'],
    },
  },
  {
    id: 'khad',
    augmentedStem: 'अखाद',
    forms: {
      prathama: ['अखादत्', 'अखादताम्', 'अखादन्'],
      madhyama: ['अखादः', 'अखादतम्', 'अखादत'],
      uttama: ['अखादम्', 'अखादाव', 'अखादाम'],
    },
  },
  {
    id: 'pa',
    augmentedStem: 'अपिब',
    forms: {
      prathama: ['अपिबत्', 'अपिबताम्', 'अपिबन्'],
      madhyama: ['अपिबः', 'अपिबतम्', 'अपिबत'],
      uttama: ['अपिबम्', 'अपिबाव', 'अपिबाम'],
    },
  },
  {
    id: 'krid',
    augmentedStem: 'अक्रीड',
    forms: {
      prathama: ['अक्रीडत्', 'अक्रीडताम्', 'अक्रीडन्'],
      madhyama: ['अक्रीडः', 'अक्रीडतम्', 'अक्रीडत'],
      uttama: ['अक्रीडम्', 'अक्रीडाव', 'अक्रीडाम'],
    },
  },
  {
    id: 'vad',
    augmentedStem: 'अवद',
    forms: {
      prathama: ['अवदत्', 'अवदताम्', 'अवदन्'],
      madhyama: ['अवदः', 'अवदतम्', 'अवदत'],
      uttama: ['अवदम्', 'अवदाव', 'अवदाम'],
    },
  },
  {
    id: 'has',
    augmentedStem: 'अहस',
    forms: {
      prathama: ['अहसत्', 'अहसताम्', 'अहसन्'],
      madhyama: ['अहसः', 'अहसतम्', 'अहसत'],
      uttama: ['अहसम्', 'अहसाव', 'अहसाम'],
    },
  },
  {
    id: 'dhav',
    augmentedStem: 'अधाव',
    forms: {
      prathama: ['अधावत्', 'अधावताम्', 'अधावन्'],
      madhyama: ['अधावः', 'अधावतम्', 'अधावत'],
      uttama: ['अधावम्', 'अधावाव', 'अधावाम'],
    },
  },
  {
    id: 'pach',
    augmentedStem: 'अपच',
    forms: {
      prathama: ['अपचत्', 'अपचताम्', 'अपचन्'],
      madhyama: ['अपचः', 'अपचतम्', 'अपचत'],
      uttama: ['अपचम्', 'अपचाव', 'अपचाम'],
    },
  },
  {
    id: 'nam',
    augmentedStem: 'अनम',
    forms: {
      prathama: ['अनमत्', 'अनमताम्', 'अनमन्'],
      madhyama: ['अनमः', 'अनमतम्', 'अनमत'],
      uttama: ['अनमम्', 'अनमाव', 'अनमाम'],
    },
  },
  {
    id: 'nrt',
    augmentedStem: 'अनृत्य',
    forms: {
      prathama: ['अनृत्यत्', 'अनृत्यताम्', 'अनृत्यन्'],
      madhyama: ['अनृत्यः', 'अनृत्यतम्', 'अनृत्यत'],
      uttama: ['अनृत्यम्', 'अनृत्याव', 'अनृत्याम'],
    },
  },
  {
    id: 'drsh',
    augmentedStem: 'अपश्य',
    forms: {
      prathama: ['अपश्यत्', 'अपश्यताम्', 'अपश्यन्'],
      madhyama: ['अपश्यः', 'अपश्यतम्', 'अपश्यत'],
      uttama: ['अपश्यम्', 'अपश्याव', 'अपश्याम'],
    },
  },
  {
    id: 'stha',
    augmentedStem: 'अतिष्ठ',
    forms: {
      prathama: ['अतिष्ठत्', 'अतिष्ठताम्', 'अतिष्ठन्'],
      madhyama: ['अतिष्ठः', 'अतिष्ठतम्', 'अतिष्ठत'],
      uttama: ['अतिष्ठम्', 'अतिष्ठाव', 'अतिष्ठाम'],
    },
  },
  {
    id: 'pat',
    augmentedStem: 'अपत',
    forms: {
      prathama: ['अपतत्', 'अपतताम्', 'अपतन्'],
      madhyama: ['अपतः', 'अपततम्', 'अपतत'],
      uttama: ['अपतम्', 'अपताव', 'अपताम'],
    },
  },
  {
    id: 'kr',
    note: 'कृ is not an अ-stem: अ + करो in the singular, अ + कुरु elsewhere, with the same sound changes as in लट्.',
    forms: {
      prathama: ['अकरोत्', 'अकुरुताम्', 'अकुर्वन्'],
      madhyama: ['अकरोः', 'अकुरुतम्', 'अकुरुत'],
      uttama: ['अकरवम्', 'अकुर्व', 'अकुर्म'],
    },
    breakdown: {
      prathama: [
        { base: 'अकरो', ending: 'त्' },
        { base: 'अकुरु', ending: 'ताम्' },
        { base: 'अकुरु', ending: 'अन्', note: 'उ becomes व् before a vowel' },
      ],
      madhyama: [
        { base: 'अकरो', ending: 'स्', note: 'final स् is written ः' },
        { base: 'अकुरु', ending: 'तम्' },
        { base: 'अकुरु', ending: 'त' },
      ],
      uttama: [
        { base: 'अकरो', ending: 'अम्', note: 'ओ becomes अव् before a vowel' },
        { base: 'अकुरु', ending: 'व', note: 'उ is dropped before व and म' },
        { base: 'अकुरु', ending: 'म', note: 'उ is dropped before व and म' },
      ],
    },
  },
  {
    id: 'ish',
    augmentedStem: 'ऐच्छ',
    note: 'इष् begins with a vowel, so it takes the augment आ, and आ + इ becomes ऐ: ऐच्छत्, not अइच्छत्.',
    forms: {
      prathama: ['ऐच्छत्', 'ऐच्छताम्', 'ऐच्छन्'],
      madhyama: ['ऐच्छः', 'ऐच्छतम्', 'ऐच्छत'],
      uttama: ['ऐच्छम्', 'ऐच्छाव', 'ऐच्छाम'],
    },
  },
  {
    id: 'kath',
    augmentedStem: 'अकथय',
    forms: {
      prathama: ['अकथयत्', 'अकथयताम्', 'अकथयन्'],
      madhyama: ['अकथयः', 'अकथयतम्', 'अकथयत'],
      uttama: ['अकथयम्', 'अकथयाव', 'अकथयाम'],
    },
  },
  {
    id: 'kri',
    note: 'क्री is not an अ-stem: अ + क्रीणा in the singular, अ + क्रीणी before other consonant endings, अ + क्रीण् before a vowel.',
    forms: {
      prathama: ['अक्रीणात्', 'अक्रीणीताम्', 'अक्रीणन्'],
      madhyama: ['अक्रीणाः', 'अक्रीणीतम्', 'अक्रीणीत'],
      uttama: ['अक्रीणाम्', 'अक्रीणीव', 'अक्रीणीम'],
    },
    breakdown: {
      prathama: [
        { base: 'अक्रीणा', ending: 'त्' },
        { base: 'अक्रीणी', ending: 'ताम्' },
        { base: 'अक्रीण्', ending: 'अन्', note: 'आ is dropped before a vowel' },
      ],
      madhyama: [
        { base: 'अक्रीणा', ending: 'स्', note: 'final स् is written ः' },
        { base: 'अक्रीणी', ending: 'तम्' },
        { base: 'अक्रीणी', ending: 'त' },
      ],
      uttama: [
        { base: 'अक्रीणा', ending: 'अम्', note: 'आ + अ merge into आ' },
        { base: 'अक्रीणी', ending: 'व' },
        { base: 'अक्रीणी', ending: 'म' },
      ],
    },
  },
]
