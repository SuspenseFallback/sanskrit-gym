// Three short questions at the end of each lesson, keyed by lesson id.
//
// `answer` is the text of the correct option. Where the answer is a Sanskrit form, `verb` or
// `noun` says which cell of the verified paradigms it comes from; tests check that the answer is
// that form and that no other option is.
//   verb: [root, person, number, lakara]      noun: [declension id, case, number]

export const quickChecks = {
  'verbs-introduction': [
    { prompt: 'What is a धातु?', options: ['A verb root', 'A verb ending', 'A tense'], answer: 'A verb root', why: 'A धातु carries the basic meaning; it needs an ending before it can be used.' },
    { prompt: 'Which लकारः is the past tense in these notes?', options: ['लट्', 'लृट्', 'लङ्'], answer: 'लङ्', why: 'लट् is the present, लङ् the past and लृट् the future.' },
    { prompt: 'प्रथमपुरुषः is which person in English?', options: ['First person', 'Third person', 'Second person'], answer: 'Third person', why: 'प्रथम means "first", but प्रथमपुरुषः covers he, she, it and they.' },
  ],
  'lat-lakara': [
    { prompt: 'वयम् ______ (पठ्)', options: ['पठामि', 'पठामः', 'पठावः'], answer: 'पठामः', verb: ['पठ्', 'uttama', 'plural', 'lat'], why: 'वयम् is उत्तमपुरुषः, बहुवचनम्, so the ending is -मः.' },
    { prompt: 'Which present stem does गम् use?', options: ['गम', 'गमिष्य', 'गच्छ'], answer: 'गच्छ', why: 'गम् is replaced by गच्छ in the present: ==गच्छति==.' },
    { prompt: 'बालिके ______ (लिख्)', options: ['लिखतः', 'लिखति', 'लिखन्ति'], answer: 'लिखतः', verb: ['लिख्', 'prathama', 'dual', 'lat'], why: 'The subject बालिके means "two girls", so the verb is dual: -तः.' },
  ],
  'lan-lakara': [
    { prompt: 'Which form means "he read"?', options: ['अपठत', 'पठति', 'अपठत्'], answer: 'अपठत्', verb: ['पठ्', 'prathama', 'singular', 'lan'], why: 'The final ् matters: ==अपठत== means "you (all) read".' },
    { prompt: 'What is the past of इच्छति?', options: ['अइच्छत्', 'ऐच्छत्', 'इच्छत्'], answer: 'ऐच्छत्', verb: ['इष्', 'prathama', 'singular', 'lan'], why: 'Before a vowel the augment is आ, and आ + इ becomes ऐ.' },
    { prompt: 'ते ______ (गम्), "they went"', options: ['अगच्छन्', 'अगच्छन्ति', 'अगच्छत्'], answer: 'अगच्छन्', verb: ['गम्', 'prathama', 'plural', 'lan'], why: 'The past ending is -अन्, not the present -अन्ति.' },
  ],
  'lrt-lakara': [
    { prompt: 'Which form means "he will drink"?', options: ['पिबति', 'पास्यति', 'पिबिष्यति'], answer: 'पास्यति', verb: ['पा', 'prathama', 'singular', 'lrt'], why: 'The future is built on the root पा, not on the present stem पिब.' },
    { prompt: 'Which of these roots takes no connecting इ?', options: ['पच्', 'पठ्', 'गम्'], answer: 'पच्', why: 'पच् adds स्य directly: ==पक्ष्यति==. Compare ==पठिष्यति== and ==गमिष्यति==.' },
    { prompt: 'त्वम् ______ (दृश्), "you will see"', options: ['पश्यिष्यसि', 'द्रक्ष्यति', 'द्रक्ष्यसि'], answer: 'द्रक्ष्यसि', verb: ['दृश्', 'madhyama', 'singular', 'lrt'], why: 'The future stem is द्रक्ष्य, and त्वम् takes -सि.' },
  ],
  'conjugation-guide': [
    { prompt: 'What do you look for first?', options: ['The tense', 'The subject', 'The ending'], answer: 'The subject', why: 'The subject gives you the person and the number, and those decide the ending.' },
    { prompt: 'What is the root of तिष्ठन्ति?', options: ['दृश्', 'पा', 'स्था'], answer: 'स्था', why: 'तिष्ठ is the special present stem of स्था.' },
    { prompt: 'आवाम् ______ (गम्), "we two went"', options: ['अगच्छाव', 'अगच्छाम', 'अगच्छताम्'], answer: 'अगच्छाव', verb: ['गम्', 'uttama', 'dual', 'lan'], why: 'आवाम् is उत्तमपुरुषः, द्विवचनम्: -व, with अ becoming आ before it.' },
  ],
  'nouns-introduction': [
    { prompt: 'How many forms are there in a full noun table?', options: ['8', '9', '24'], answer: '24', why: 'Eight cases × three numbers = 24 forms.' },
    { prompt: 'What shows a noun\'s role in a Sanskrit sentence?', options: ['Its case ending', 'Its place in the sentence', 'Its gender'], answer: 'Its case ending', why: 'English relies on word order; Sanskrit uses the विभक्तिः.' },
    { prompt: 'Which model noun does कन्या follow?', options: ['बालक', 'बालिका', 'फल'], answer: 'बालिका', why: 'Both are feminine nouns ending in आ.' },
  ],
  'prathama-vibhakti': [
    { prompt: 'In the nominative, how many fruits is फले?', options: ['One', 'Three or more', 'Exactly two'], answer: 'Exactly two', why: 'The nominative forms are ++फलम्++, ++फले++, ++फलानि++.' },
    { prompt: 'What is the nominative plural of पुष्प?', options: ['पुष्पाणि', 'पुष्पानि', 'पुष्पाः'], answer: 'पुष्पाणि', why: 'पुष्प is neuter, and the earlier ष turns न into ण.' },
    { prompt: 'Which form means "girls" (three or more), as the subject?', options: ['बालिका', 'बालिकाः', 'बालिके'], answer: 'बालिकाः', noun: ['balika', 'prathama', 'plural'], why: 'Only the visarga separates the plural ++बालिकाः++ from the singular ++बालिका++.' },
  ],
  'eight-cases': [
    { prompt: 'Which form means "with the boy"?', options: ['बालकस्य', 'बालकाय', 'बालकेन'], answer: 'बालकेन', noun: ['balaka', 'tritiya', 'singular'], why: 'तृतीया (the instrumental) means "with" or "by means of".' },
    { prompt: 'रामः ______ गच्छति, "Rama goes to the forest"', options: ['वनम्', 'वनस्य', 'वनात्'], answer: 'वनम्', why: 'The place someone goes to is in द्वितीया.' },
    { prompt: 'पत्रम् ______ पतति, "A leaf falls from the tree"', options: ['वृक्षम्', 'वृक्षात्', 'वृक्षस्य'], answer: 'वृक्षात्', why: 'पञ्चमी (the ablative) means "from".' },
  ],
  'akaranta-pumlinga': [
    { prompt: 'राम — तृतीया, एकवचनम्', options: ['रामेन', 'रामेण', 'रामया'], answer: 'रामेण', noun: ['rama', 'tritiya', 'singular'], why: 'The ending is -एन, and the र् in राम turns न् into ण्.' },
    { prompt: 'गज — षष्ठी, बहुवचनम्', options: ['गजानाम्', 'गजाणाम्', 'गजान्'], answer: 'गजानाम्', noun: ['gaja', 'shashthi', 'plural'], why: 'गज has no र्, ऋ or ष्, so न् stays as it is.' },
    { prompt: 'Which cases share the dual रामाभ्याम्?', options: ['षष्ठी and सप्तमी', 'प्रथमा and द्वितीया', 'तृतीया, चतुर्थी and पञ्चमी'], answer: 'तृतीया, चतुर्थी and पञ्चमी', why: 'The other two dual forms are ++रामौ++ and ++रामयोः++.' },
  ],
  'akaranta-strilinga': [
    { prompt: 'रमा — द्वितीया, एकवचनम्', options: ['रमाम्', 'रमम्', 'रमाः'], answer: 'रमाम्', noun: ['ramaa', 'dvitiya', 'singular'], why: 'The आ stays long before म्.' },
    { prompt: 'माला — तृतीया, एकवचनम्', options: ['मालेन', 'मालाया', 'मालया'], answer: 'मालया', noun: ['mala', 'tritiya', 'singular'], why: 'The ending is -अया, with a short अ. -एन is for masculine and neuter nouns.' },
    { prompt: 'How do you call out to a girl (बालिका)?', options: ['हे बालिका', 'हे बालिके', 'हे बालिकाः'], answer: 'हे बालिके', why: 'सम्बोधनम् singular of a feminine आ-noun ends in -ए: ++बालिके++.' },
  ],
  'akaranta-napumsakalinga': [
    { prompt: 'पुष्प — द्वितीया, बहुवचनम्', options: ['पुष्पान्', 'पुष्पानि', 'पुष्पाणि'], answer: 'पुष्पाणि', noun: ['pushpa', 'dvitiya', 'plural'], why: 'द्वितीया is the same as प्रथमा in the neuter, and ष् turns न् into ण्.' },
    { prompt: 'फल — पञ्चमी, एकवचनम्', options: ['फलात्', 'फलस्य', 'फलाय'], answer: 'फलात्', noun: ['phala', 'panchami', 'singular'], why: 'From तृतीया to सप्तमी the endings are the masculine ones, as in ++रामात्++.' },
    { prompt: 'Which of these can फले be?', options: ['प्रथमा plural', 'सप्तमी singular', 'तृतीया singular'], answer: 'सप्तमी singular', why: '++फले++ is सप्तमी singular, and also the dual of प्रथमा, द्वितीया and सम्बोधनम्.' },
  ],
  'ikaranta-pumlinga': [
    { prompt: 'हरि — चतुर्थी, एकवचनम्', options: ['हराय', 'हरेः', 'हरये'], answer: 'हरये', noun: ['hari', 'chaturthi', 'singular'], why: 'The इ becomes अय् before the ending ए.' },
    { prompt: 'मुनि — प्रथमा, बहुवचनम्', options: ['मुनयः', 'मुनी', 'मुनीन्'], answer: 'मुनयः', noun: ['muni', 'prathama', 'plural'], why: '++मुनी++ is the dual, and ++मुनीन्++ is द्वितीया plural.' },
    { prompt: 'Which form means "in Hari"?', options: ['हरे', 'हरौ', 'हरिणा'], answer: 'हरौ', noun: ['hari', 'saptami', 'singular'], why: '++हरे++ is used for calling out to Hari; it is not सप्तमी as ++रामे++ is.' },
  ],
  'ukaranta-pumlinga': [
    { prompt: 'गुरु — चतुर्थी, एकवचनम्', options: ['गुरवे', 'गुरोः', 'गुरुणा'], answer: 'गुरवे', noun: ['guru', 'chaturthi', 'singular'], why: 'The उ becomes अव् before the ending ए.' },
    { prompt: 'साधु — प्रथमा, बहुवचनम्', options: ['साधू', 'साधवः', 'साधून्'], answer: 'साधवः', noun: ['sadhu', 'prathama', 'plural'], why: '++साधू++ is the dual, and ++साधून्++ is द्वितीया plural.' },
    { prompt: 'How do you call out to a teacher?', options: ['हे गुरु', 'हे गुरुः', 'हे गुरो'], answer: 'हे गुरो', why: 'In सम्बोधनम् singular the उ becomes ओ: हे ++गुरो++.' },
  ],
  'iikaranta-strilinga': [
    { prompt: 'नदी — सप्तमी, एकवचनम्', options: ['नद्याः', 'नद्याम्', 'नदीम्'], answer: 'नद्याम्', noun: ['nadi', 'saptami', 'singular'], why: '++नद्याः++ is पञ्चमी or षष्ठी, and ++नदीम्++ is द्वितीया.' },
    { prompt: 'देवी — द्वितीया, बहुवचनम्', options: ['देव्यः', 'देव्याः', 'देवीः'], answer: 'देवीः', noun: ['devi', 'dvitiya', 'plural'], why: '++देव्यः++ is प्रथमा plural, and ++देव्याः++ is singular.' },
    { prompt: 'What is the प्रथमा singular of नदी?', options: ['नदी', 'नदीः', 'नदि'], answer: 'नदी', noun: ['nadi', 'prathama', 'singular'], why: 'The subject is the bare stem, with no visarga.' },
  ],
  'ikaranta-strilinga': [
    { prompt: 'मति — तृतीया, एकवचनम्', options: ['मतिना', 'मत्या', 'मत्यै'], answer: 'मत्या', noun: ['mati', 'tritiya', 'singular'], why: 'The ending -इना is only for masculine nouns such as हरि.' },
    { prompt: 'Which pair are both correct for चतुर्थी singular?', options: ['मत्यै and मतये', 'मत्याः and मतेः', 'मत्याम् and मतौ'], answer: 'मत्यै and मतये', why: '++मत्यै++ is like नदी, and ++मतये++ is like हरि.' },
    { prompt: 'शक्ति — द्वितीया, बहुवचनम्', options: ['शक्तीन्', 'शक्तयः', 'शक्तीः'], answer: 'शक्तीः', noun: ['shakti', 'dvitiya', 'plural'], why: 'The ending -ईन् is only masculine. ++शक्तयः++ is प्रथमा plural.' },
  ],
  'ukaranta-napumsakalinga': [
    { prompt: 'मधु — प्रथमा, बहुवचनम्', options: ['मधूनि', 'मधुनी', 'मधवः'], answer: 'मधूनि', noun: ['madhu', 'prathama', 'plural'], why: '++मधुनी++ is the dual, and -अवः is only for masculine nouns.' },
    { prompt: 'मधु — चतुर्थी, एकवचनम्', options: ['मधवे', 'मधुने', 'मधुनः'], answer: 'मधुने', noun: ['madhu', 'chaturthi', 'singular'], why: 'A न् is added before the vowel ending. ++मधुनः++ is पञ्चमी or षष्ठी.' },
    { prompt: 'Which case is the same as प्रथमा in every neuter noun?', options: ['तृतीया', 'षष्ठी', 'द्वितीया'], answer: 'द्वितीया', why: '++मधु++ and ++फलम्++ can each be a subject or an object.' },
  ],
  'personal-pronouns': [
    { prompt: 'Which pronoun means "you two"?', options: ['यूयम्', 'त्वम्', 'युवाम्'], answer: 'युवाम्', noun: ['yushmad', 'prathama', 'dual'], why: 'त्वम् is one, युवाम् exactly two, यूयम् three or more.' },
    { prompt: 'Who reads in ते पठन्ति?', options: ['Three or more people', 'Two girls', 'You'], answer: 'Three or more people', why: 'The verb is plural, so ते is the masculine plural "they".' },
    { prompt: '______ बालिका, "that girl"', options: ['सः', 'सा', 'तत्'], answer: 'सा', noun: ['tad-f', 'prathama', 'singular'], why: 'तद् takes the gender of its noun, and बालिका is feminine.' },
  ],
  'pronoun-declensions': [
    { prompt: 'Which form means "my"?', options: ['मया', 'मम', 'माम्'], answer: 'मम', noun: ['asmad', 'shashthi', 'singular'], why: 'षष्ठी (the genitive) shows possession.' },
    { prompt: 'Which form means "to him" or "for him"?', options: ['तस्मै', 'तस्मात्', 'तस्मिन्'], answer: 'तस्मै', noun: ['tad-m', 'chaturthi', 'singular'], why: 'The pronoun dative ends in -स्मै, unlike the noun ++बालकाय++.' },
    { prompt: 'Which case do pronouns not have?', options: ['Genitive', 'Locative', 'Vocative'], answer: 'Vocative', why: 'Pronouns have seven cases, with no सम्बोधनम्.' },
  ],
  gender: [
    { prompt: 'What is the gender of दाराः, "wife"?', options: ['Feminine', 'Neuter', 'Masculine'], answer: 'Masculine', why: 'Grammatical gender belongs to the word, not to the person it names.' },
    { prompt: '______ फलम्, "that fruit"', options: ['तत्', 'सः', 'सा'], answer: 'तत्', noun: ['tad-n', 'prathama', 'singular'], why: 'फलम् is neuter, so तद् is neuter too.' },
    { prompt: 'Does a लट् verb change with the gender of its subject?', options: ['Yes', 'No', 'Only in the plural'], answer: 'No', why: 'It shows only person and number.' },
  ],
  number: [
    { prompt: 'From how many does बहुवचनम् begin?', options: ['Two', 'Three', 'Four'], answer: 'Three', why: 'Exactly two is always द्विवचनम्.' },
    { prompt: 'रामः सीता च ______ (गम्)', options: ['गच्छतः', 'गच्छति', 'गच्छन्ति'], answer: 'गच्छतः', verb: ['गम्', 'prathama', 'dual', 'lat'], why: 'Two singular subjects joined by च make a dual.' },
    { prompt: 'What is the dual of अहम्?', options: ['वयम्', 'युवाम्', 'आवाम्'], answer: 'आवाम्', noun: ['asmad', 'prathama', 'dual'], why: 'अहम् is "I", आवाम् "we two", वयम् "we".' },
  ],
  person: [
    { prompt: 'Which person in English is उत्तमपुरुषः?', options: ['First person', 'Second person', 'Third person'], answer: 'First person', why: 'उत्तमपुरुषः is "I" and "we".' },
    { prompt: 'भवान् ______ (पठ्), "you read, sir"', options: ['पठसि', 'पठामि', 'पठति'], answer: 'पठति', verb: ['पठ्', 'prathama', 'singular', 'lat'], why: 'भवान् means "you" but takes a प्रथमपुरुष verb.' },
    { prompt: 'त्वम् अहम् च ______ (गम्)', options: ['गच्छथः', 'गच्छावः', 'गच्छतः'], answer: 'गच्छावः', verb: ['गम्', 'uttama', 'dual', 'lat'], why: 'If one of the subjects is "I", the verb is उत्तमपुरुषः.' },
  ],
}
