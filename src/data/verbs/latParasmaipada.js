// लट् लकारः, परस्मैपदम् — complete paradigms, written out in full.
// Each row is [एकवचनम्, द्विवचनम्, बहुवचनम्].
//
// `stem` is the present stem (अङ्ग) the endings attach to; `pattern` says how it is formed:
//   root-a        root + अ (पठ् -> पठ)
//   root-ya       दिवादि root + य (नृत् -> नृत्य)
//   root-aya      चुरादि root + अय (कथ् -> कथय)
//   special-stem  the root is replaced by a different stem (गम् -> गच्छ, दृश् -> पश्य, स्था -> तिष्ठ, पा -> पिब, इष् -> इच्छ)
//   root-na       क्र्यादि root + ना/नी/न्; not an अ-stem, listed with an explicit breakdown (क्री)
//   irregular     not an अ-stem; forms are listed with an explicit breakdown (कृ)
//
// `subjects` lists the kinds of subject the verb is paired with in questions, so that generated
// sentences stay sensible (e.g. an elephant does not write). Categories are defined in
// ../nouns/subjects.js.

export const latParasmaipadaVerbs = [
  {
    id: 'path',
    stem: 'पठ',
    pattern: 'root-a',
    dhatu: 'पठ्',
    meaning: 'to read',
    gana: 'भ्वादिः',
    forms: {
      prathama: ['पठति', 'पठतः', 'पठन्ति'],
      madhyama: ['पठसि', 'पठथः', 'पठथ'],
      uttama: ['पठामि', 'पठावः', 'पठामः'],
    },
    subjects: ['person'],
  },
  {
    id: 'likh',
    stem: 'लिख',
    pattern: 'root-a',
    dhatu: 'लिख्',
    meaning: 'to write',
    gana: 'तुदादिः',
    forms: {
      prathama: ['लिखति', 'लिखतः', 'लिखन्ति'],
      madhyama: ['लिखसि', 'लिखथः', 'लिखथ'],
      uttama: ['लिखामि', 'लिखावः', 'लिखामः'],
    },
    subjects: ['person'],
  },
  {
    id: 'gam',
    stem: 'गच्छ',
    pattern: 'special-stem',
    dhatu: 'गम्',
    meaning: 'to go',
    gana: 'भ्वादिः',
    stemNote: 'In लट् the root गम् is replaced by the stem गच्छ.',
    forms: {
      prathama: ['गच्छति', 'गच्छतः', 'गच्छन्ति'],
      madhyama: ['गच्छसि', 'गच्छथः', 'गच्छथ'],
      uttama: ['गच्छामि', 'गच्छावः', 'गच्छामः'],
    },
    subjects: ['person', 'deity', 'animal'],
  },
  {
    id: 'khad',
    stem: 'खाद',
    pattern: 'root-a',
    dhatu: 'खाद्',
    meaning: 'to eat',
    gana: 'भ्वादिः',
    forms: {
      prathama: ['खादति', 'खादतः', 'खादन्ति'],
      madhyama: ['खादसि', 'खादथः', 'खादथ'],
      uttama: ['खादामि', 'खादावः', 'खादामः'],
    },
    subjects: ['person', 'animal'],
  },
  {
    id: 'pa',
    stem: 'पिब',
    pattern: 'special-stem',
    dhatu: 'पा',
    meaning: 'to drink',
    gana: 'भ्वादिः',
    stemNote: 'In लट् the root पा is replaced by the stem पिब, which is why some lists give the verb as पिब्.',
    forms: {
      prathama: ['पिबति', 'पिबतः', 'पिबन्ति'],
      madhyama: ['पिबसि', 'पिबथः', 'पिबथ'],
      uttama: ['पिबामि', 'पिबावः', 'पिबामः'],
    },
    subjects: ['person', 'animal'],
  },
  {
    id: 'krid',
    stem: 'क्रीड',
    pattern: 'root-a',
    dhatu: 'क्रीड्',
    meaning: 'to play',
    gana: 'भ्वादिः',
    forms: {
      prathama: ['क्रीडति', 'क्रीडतः', 'क्रीडन्ति'],
      madhyama: ['क्रीडसि', 'क्रीडथः', 'क्रीडथ'],
      uttama: ['क्रीडामि', 'क्रीडावः', 'क्रीडामः'],
    },
    subjects: ['person', 'deity', 'animal'],
  },
  {
    id: 'vad',
    stem: 'वद',
    pattern: 'root-a',
    dhatu: 'वद्',
    meaning: 'to speak',
    gana: 'भ्वादिः',
    forms: {
      prathama: ['वदति', 'वदतः', 'वदन्ति'],
      madhyama: ['वदसि', 'वदथः', 'वदथ'],
      uttama: ['वदामि', 'वदावः', 'वदामः'],
    },
    subjects: ['person', 'deity'],
  },
  {
    id: 'has',
    stem: 'हस',
    pattern: 'root-a',
    dhatu: 'हस्',
    meaning: 'to laugh',
    gana: 'भ्वादिः',
    forms: {
      prathama: ['हसति', 'हसतः', 'हसन्ति'],
      madhyama: ['हससि', 'हसथः', 'हसथ'],
      uttama: ['हसामि', 'हसावः', 'हसामः'],
    },
    subjects: ['person', 'deity'],
  },
  {
    id: 'dhav',
    stem: 'धाव',
    pattern: 'root-a',
    dhatu: 'धाव्',
    meaning: 'to run',
    gana: 'भ्वादिः',
    forms: {
      prathama: ['धावति', 'धावतः', 'धावन्ति'],
      madhyama: ['धावसि', 'धावथः', 'धावथ'],
      uttama: ['धावामि', 'धावावः', 'धावामः'],
    },
    subjects: ['person', 'animal'],
  },
  {
    id: 'pach',
    stem: 'पच',
    pattern: 'root-a',
    dhatu: 'पच्',
    meaning: 'to cook',
    gana: 'भ्वादिः',
    forms: {
      prathama: ['पचति', 'पचतः', 'पचन्ति'],
      madhyama: ['पचसि', 'पचथः', 'पचथ'],
      uttama: ['पचामि', 'पचावः', 'पचामः'],
    },
    subjects: ['person'],
  },
  {
    id: 'nam',
    stem: 'नम',
    pattern: 'root-a',
    dhatu: 'नम्',
    meaning: 'to bow',
    gana: 'भ्वादिः',
    forms: {
      prathama: ['नमति', 'नमतः', 'नमन्ति'],
      madhyama: ['नमसि', 'नमथः', 'नमथ'],
      uttama: ['नमामि', 'नमावः', 'नमामः'],
    },
    subjects: ['person'],
  },
  {
    id: 'nrt',
    stem: 'नृत्य',
    pattern: 'root-ya',
    dhatu: 'नृत्',
    meaning: 'to dance',
    gana: 'दिवादिः',
    stemNote: 'दिवादि roots add य to form the stem.',
    forms: {
      prathama: ['नृत्यति', 'नृत्यतः', 'नृत्यन्ति'],
      madhyama: ['नृत्यसि', 'नृत्यथः', 'नृत्यथ'],
      uttama: ['नृत्यामि', 'नृत्यावः', 'नृत्यामः'],
    },
    subjects: ['person', 'deity'],
  },
  {
    id: 'drsh',
    stem: 'पश्य',
    pattern: 'special-stem',
    dhatu: 'दृश्',
    meaning: 'to see',
    gana: 'भ्वादिः',
    stemNote: 'In लट् the root दृश् is replaced by the stem पश्य.',
    forms: {
      prathama: ['पश्यति', 'पश्यतः', 'पश्यन्ति'],
      madhyama: ['पश्यसि', 'पश्यथः', 'पश्यथ'],
      uttama: ['पश्यामि', 'पश्यावः', 'पश्यामः'],
    },
    subjects: ['person', 'deity', 'animal'],
  },
  {
    id: 'stha',
    stem: 'तिष्ठ',
    pattern: 'special-stem',
    dhatu: 'स्था',
    meaning: 'to stand',
    gana: 'भ्वादिः',
    stemNote: 'In लट् the root स्था is replaced by the stem तिष्ठ.',
    forms: {
      prathama: ['तिष्ठति', 'तिष्ठतः', 'तिष्ठन्ति'],
      madhyama: ['तिष्ठसि', 'तिष्ठथः', 'तिष्ठथ'],
      uttama: ['तिष्ठामि', 'तिष्ठावः', 'तिष्ठामः'],
    },
    subjects: ['person', 'deity', 'animal', 'building'],
  },
  {
    id: 'kr',
    pattern: 'irregular',
    // कृ is not an अ-stem, so each form is shown with the stem it uses and the sound change.
    breakdown: {
      prathama: [
        { base: 'करो', ending: 'ति' },
        { base: 'कुरु', ending: 'तः' },
        { base: 'कुरु', ending: 'अन्ति', note: 'उ becomes व् before a vowel' },
      ],
      madhyama: [
        { base: 'करो', ending: 'सि', note: 'स becomes ष after ओ' },
        { base: 'कुरु', ending: 'थः' },
        { base: 'कुरु', ending: 'थ' },
      ],
      uttama: [
        { base: 'करो', ending: 'मि' },
        { base: 'कुरु', ending: 'वः', note: 'उ is dropped before व and म' },
        { base: 'कुरु', ending: 'मः', note: 'उ is dropped before व and म' },
      ],
    },
    dhatu: 'कृ',
    meaning: 'to do',
    gana: 'तनादिः',
    stemNote: 'कृ is not an अ-stem. It uses करो in the singular and कुरु elsewhere, with small sound changes — learn these forms individually.',
    forms: {
      prathama: ['करोति', 'कुरुतः', 'कुर्वन्ति'],
      madhyama: ['करोषि', 'कुरुथः', 'कुरुथ'],
      uttama: ['करोमि', 'कुर्वः', 'कुर्मः'],
    },
    subjects: ['person', 'deity'],
  },
  {
    id: 'pat',
    stem: 'पत',
    pattern: 'root-a',
    dhatu: 'पत्',
    meaning: 'to fall',
    gana: 'भ्वादिः',
    forms: {
      prathama: ['पतति', 'पततः', 'पतन्ति'],
      madhyama: ['पतसि', 'पतथः', 'पतथ'],
      uttama: ['पतामि', 'पतावः', 'पतामः'],
    },
    subjects: ['person', 'animal', 'object'],
  },
  {
    id: 'ish',
    stem: 'इच्छ',
    pattern: 'special-stem',
    dhatu: 'इष्',
    meaning: 'to wish',
    gana: 'तुदादिः',
    stemNote: 'In लट् the root इष् is replaced by the stem इच्छ.',
    forms: {
      prathama: ['इच्छति', 'इच्छतः', 'इच्छन्ति'],
      madhyama: ['इच्छसि', 'इच्छथः', 'इच्छथ'],
      uttama: ['इच्छामि', 'इच्छावः', 'इच्छामः'],
    },
    subjects: ['person', 'deity'],
  },
  {
    id: 'kath',
    stem: 'कथय',
    pattern: 'root-aya',
    dhatu: 'कथ्',
    meaning: 'to tell',
    gana: 'चुरादिः',
    stemNote: 'चुरादि roots add अय to form the stem: कथ् → कथय.',
    forms: {
      prathama: ['कथयति', 'कथयतः', 'कथयन्ति'],
      madhyama: ['कथयसि', 'कथयथः', 'कथयथ'],
      uttama: ['कथयामि', 'कथयावः', 'कथयामः'],
    },
    subjects: ['person', 'deity'],
  },
  {
    id: 'kri',
    pattern: 'root-na',
    // क्री (क्र्यादि) adds ना to the root: क्रीणा before singular endings, क्रीणी before other
    // endings beginning with a consonant, क्रीण् before a vowel. न becomes ण after र (णत्वम्).
    breakdown: {
      prathama: [
        { base: 'क्रीणा', ending: 'ति' },
        { base: 'क्रीणी', ending: 'तः' },
        { base: 'क्रीण्', ending: 'अन्ति', note: 'आ is dropped before a vowel' },
      ],
      madhyama: [
        { base: 'क्रीणा', ending: 'सि' },
        { base: 'क्रीणी', ending: 'थः' },
        { base: 'क्रीणी', ending: 'थ' },
      ],
      uttama: [
        { base: 'क्रीणा', ending: 'मि' },
        { base: 'क्रीणी', ending: 'वः' },
        { base: 'क्रीणी', ending: 'मः' },
      ],
    },
    dhatu: 'क्री',
    meaning: 'to buy',
    gana: 'क्र्यादिः',
    stemNote: 'क्र्यादि roots add ना, so they are not अ-stems. क्री uses क्रीणा in the singular, क्रीणी before other consonant endings and क्रीण् before a vowel.',
    forms: {
      prathama: ['क्रीणाति', 'क्रीणीतः', 'क्रीणन्ति'],
      madhyama: ['क्रीणासि', 'क्रीणीथः', 'क्रीणीथ'],
      uttama: ['क्रीणामि', 'क्रीणीवः', 'क्रीणीमः'],
    },
    subjects: ['person'],
  },
]
