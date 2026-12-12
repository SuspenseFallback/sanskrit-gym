// शब्दरूपाणि — complete declensions of model nouns and pronouns, written out in full.
// Each row is [एकवचनम्, द्विवचनम्, बहुवचनम्]. Nouns used in the notes follow one of these models.

export const cases = [
  { key: 'prathama', label: 'प्रथमा', english: 'Nominative', role: 'the subject' },
  { key: 'dvitiya', label: 'द्वितीया', english: 'Accusative', role: 'the object; "to" a place' },
  { key: 'tritiya', label: 'तृतीया', english: 'Instrumental', role: '"with" / "by means of"' },
  { key: 'chaturthi', label: 'चतुर्थी', english: 'Dative', role: '"to" / "for" someone or something' },
  { key: 'panchami', label: 'पञ्चमी', english: 'Ablative', role: '"from"' },
  { key: 'shashthi', label: 'षष्ठी', english: 'Genitive', role: '"of" / possession' },
  { key: 'saptami', label: 'सप्तमी', english: 'Locative', role: '"in" / "on" / "at"' },
  { key: 'sambodhana', label: 'सम्बोधनम्', english: 'Vocative', role: 'addressing someone' },
]

export const caseKeys = cases.map(({ key }) => key)

export const nounDeclensions = [
  {
    id: 'balaka',
    stem: 'बालक',
    meaning: 'boy',
    gender: 'पुंलिङ्गम्',
    type: 'अकारान्त पुंलिङ्गम्',
    forms: {
      prathama: ['बालकः', 'बालकौ', 'बालकाः'],
      dvitiya: ['बालकम्', 'बालकौ', 'बालकान्'],
      tritiya: ['बालकेन', 'बालकाभ्याम्', 'बालकैः'],
      chaturthi: ['बालकाय', 'बालकाभ्याम्', 'बालकेभ्यः'],
      panchami: ['बालकात्', 'बालकाभ्याम्', 'बालकेभ्यः'],
      shashthi: ['बालकस्य', 'बालकयोः', 'बालकानाम्'],
      saptami: ['बालके', 'बालकयोः', 'बालकेषु'],
      sambodhana: ['बालक', 'बालकौ', 'बालकाः'],
    },
    note: 'Nouns like राम and वृक्ष follow this model, but an earlier र, ऋ or ष can turn न into ण: रामेण, रामाणाम्.',
  },
  {
    id: 'balika',
    stem: 'बालिका',
    meaning: 'girl',
    gender: 'स्त्रीलिङ्गम्',
    type: 'आकारान्त स्त्रीलिङ्गम्',
    forms: {
      prathama: ['बालिका', 'बालिके', 'बालिकाः'],
      dvitiya: ['बालिकाम्', 'बालिके', 'बालिकाः'],
      tritiya: ['बालिकया', 'बालिकाभ्याम्', 'बालिकाभिः'],
      chaturthi: ['बालिकायै', 'बालिकाभ्याम्', 'बालिकाभ्यः'],
      panchami: ['बालिकायाः', 'बालिकाभ्याम्', 'बालिकाभ्यः'],
      shashthi: ['बालिकायाः', 'बालिकयोः', 'बालिकानाम्'],
      saptami: ['बालिकायाम्', 'बालिकयोः', 'बालिकासु'],
      sambodhana: ['बालिके', 'बालिके', 'बालिकाः'],
    },
    note: 'लता, माला, सीता, रमा and कन्या follow this model.',
  },
  {
    id: 'phala',
    stem: 'फल',
    meaning: 'fruit',
    gender: 'नपुंसकलिङ्गम्',
    type: 'अकारान्त नपुंसकलिङ्गम्',
    forms: {
      prathama: ['फलम्', 'फले', 'फलानि'],
      dvitiya: ['फलम्', 'फले', 'फलानि'],
      tritiya: ['फलेन', 'फलाभ्याम्', 'फलैः'],
      chaturthi: ['फलाय', 'फलाभ्याम्', 'फलेभ्यः'],
      panchami: ['फलात्', 'फलाभ्याम्', 'फलेभ्यः'],
      shashthi: ['फलस्य', 'फलयोः', 'फलानाम्'],
      saptami: ['फले', 'फलयोः', 'फलेषु'],
      sambodhana: ['फल', 'फले', 'फलानि'],
    },
    note: 'From तृतीया to सप्तमी, neuter अ-nouns take the same endings as masculine ones (फलेन, बालकेन).',
  },
]

// Pronouns have no vocative. `shortForms` are the optional enclitic forms of अस्मद् and
// युष्मद् (मा, मे, नौ …): they are never used at the start of a sentence.
export const pronounDeclensions = [
  {
    id: 'asmad',
    stem: 'अस्मद्',
    meaning: 'I / we',
    gender: 'all genders',
    forms: {
      prathama: ['अहम्', 'आवाम्', 'वयम्'],
      dvitiya: ['माम्', 'आवाम्', 'अस्मान्'],
      tritiya: ['मया', 'आवाभ्याम्', 'अस्माभिः'],
      chaturthi: ['मह्यम्', 'आवाभ्याम्', 'अस्मभ्यम्'],
      panchami: ['मत्', 'आवाभ्याम्', 'अस्मत्'],
      shashthi: ['मम', 'आवयोः', 'अस्माकम्'],
      saptami: ['मयि', 'आवयोः', 'अस्मासु'],
    },
    shortForms: {
      dvitiya: ['मा', 'नौ', 'नः'],
      chaturthi: ['मे', 'नौ', 'नः'],
      shashthi: ['मे', 'नौ', 'नः'],
    },
  },
  {
    id: 'yushmad',
    stem: 'युष्मद्',
    meaning: 'you',
    gender: 'all genders',
    forms: {
      prathama: ['त्वम्', 'युवाम्', 'यूयम्'],
      dvitiya: ['त्वाम्', 'युवाम्', 'युष्मान्'],
      tritiya: ['त्वया', 'युवाभ्याम्', 'युष्माभिः'],
      chaturthi: ['तुभ्यम्', 'युवाभ्याम्', 'युष्मभ्यम्'],
      panchami: ['त्वत्', 'युवाभ्याम्', 'युष्मत्'],
      shashthi: ['तव', 'युवयोः', 'युष्माकम्'],
      saptami: ['त्वयि', 'युवयोः', 'युष्मासु'],
    },
    shortForms: {
      dvitiya: ['त्वा', 'वाम्', 'वः'],
      chaturthi: ['ते', 'वाम्', 'वः'],
      shashthi: ['ते', 'वाम्', 'वः'],
    },
  },
  {
    id: 'tad-m',
    stem: 'तद्',
    meaning: 'he / that',
    gender: 'पुंलिङ्गम्',
    forms: {
      prathama: ['सः', 'तौ', 'ते'],
      dvitiya: ['तम्', 'तौ', 'तान्'],
      tritiya: ['तेन', 'ताभ्याम्', 'तैः'],
      chaturthi: ['तस्मै', 'ताभ्याम्', 'तेभ्यः'],
      panchami: ['तस्मात्', 'ताभ्याम्', 'तेभ्यः'],
      shashthi: ['तस्य', 'तयोः', 'तेषाम्'],
      saptami: ['तस्मिन्', 'तयोः', 'तेषु'],
    },
  },
  {
    id: 'tad-f',
    stem: 'तद्',
    meaning: 'she / that',
    gender: 'स्त्रीलिङ्गम्',
    forms: {
      prathama: ['सा', 'ते', 'ताः'],
      dvitiya: ['ताम्', 'ते', 'ताः'],
      tritiya: ['तया', 'ताभ्याम्', 'ताभिः'],
      chaturthi: ['तस्यै', 'ताभ्याम्', 'ताभ्यः'],
      panchami: ['तस्याः', 'ताभ्याम्', 'ताभ्यः'],
      shashthi: ['तस्याः', 'तयोः', 'तासाम्'],
      saptami: ['तस्याम्', 'तयोः', 'तासु'],
    },
  },
  {
    id: 'tad-n',
    stem: 'तद्',
    meaning: 'it / that',
    gender: 'नपुंसकलिङ्गम्',
    forms: {
      prathama: ['तत्', 'ते', 'तानि'],
      dvitiya: ['तत्', 'ते', 'तानि'],
      tritiya: ['तेन', 'ताभ्याम्', 'तैः'],
      chaturthi: ['तस्मै', 'ताभ्याम्', 'तेभ्यः'],
      panchami: ['तस्मात्', 'ताभ्याम्', 'तेभ्यः'],
      shashthi: ['तस्य', 'तयोः', 'तेषाम्'],
      saptami: ['तस्मिन्', 'तयोः', 'तेषु'],
    },
  },
]

// Individual forms used in lesson example sentences, outside the full model tables above.
// Each is checked in tests against the model it follows.
export const exampleNounForms = [
  { form: 'पुस्तकम्', stem: 'पुस्तक', model: 'phala', case: 'dvitiya', number: 'singular' },
  { form: 'वनम्', stem: 'वन', model: 'phala', case: 'dvitiya', number: 'singular' },
  { form: 'हस्तेन', stem: 'हस्त', model: 'balaka', case: 'tritiya', number: 'singular' },
  { form: 'सीतया', stem: 'सीता', model: 'balika', case: 'tritiya', number: 'singular' },
  { form: 'ज्ञानाय', stem: 'ज्ञान', model: 'phala', case: 'chaturthi', number: 'singular' },
  { form: 'वृक्षात्', stem: 'वृक्ष', model: 'balaka', case: 'panchami', number: 'singular' },
  { form: 'वने', stem: 'वन', model: 'phala', case: 'saptami', number: 'singular' },
  { form: 'उद्याने', stem: 'उद्यान', model: 'phala', case: 'saptami', number: 'singular' },
  { form: 'जलम्', stem: 'जल', model: 'phala', case: 'dvitiya', number: 'singular' },
  { form: 'राम', stem: 'राम', model: 'balaka', case: 'sambodhana', number: 'singular' },
  { form: 'लक्ष्मणः', stem: 'लक्ष्मण', model: 'balaka', case: 'prathama', number: 'singular' },
  { form: 'ह्यः', indeclinable: true, meaning: 'yesterday' },
  { form: 'श्वः', indeclinable: true, meaning: 'tomorrow' },
  { form: 'प्रतिदिनम्', indeclinable: true, meaning: 'every day' },
  { form: 'सह', indeclinable: true, meaning: 'together with (takes तृतीया)' },
  { form: 'च', indeclinable: true, meaning: 'and' },
  { form: 'हे', indeclinable: true, meaning: 'O (when addressing someone)' },
]
