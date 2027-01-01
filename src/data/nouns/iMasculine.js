// इकारान्त पुंलिङ्गम् — masculine nouns ending in इ, every form written out in full.
// Each row is [एकवचनम्, द्विवचनम्, बहुवचनम्]. हरि is the reference noun.
//
// The stem itself changes: its इ may lengthen (हरी), become ए (हरेः), अय् (हरये) or य् (हर्योः), or
// give way to औ (हरौ). declensionRules.js explains each change. हरि, ऋषि and गिरि also have ण in
// two forms (हरिणा, हरीणाम्) because of their र or ष.
// पति "husband" (पत्या, पत्ये, पत्युः) and सखि "friend" (सखा, सख्या) are irregular, so they do not
// belong in this list without their own forms.

export const iMasculineNouns = [
  {
    id: 'hari',
    stem: 'हरि',
    meaning: 'Hari',
    forms: {
      prathama: ['हरिः', 'हरी', 'हरयः'],
      dvitiya: ['हरिम्', 'हरी', 'हरीन्'],
      tritiya: ['हरिणा', 'हरिभ्याम्', 'हरिभिः'],
      chaturthi: ['हरये', 'हरिभ्याम्', 'हरिभ्यः'],
      panchami: ['हरेः', 'हरिभ्याम्', 'हरिभ्यः'],
      shashthi: ['हरेः', 'हर्योः', 'हरीणाम्'],
      saptami: ['हरौ', 'हर्योः', 'हरिषु'],
      sambodhana: ['हरे', 'हरी', 'हरयः'],
    },
    note: 'The final इ of the stem changes in many forms: ++हरयः++, ++हरये++, ++हरेः++, ++हर्योः++, ++हरौ++. The र also turns न into ण in ++हरिणा++ and ++हरीणाम्++.',
  },
  {
    id: 'muni',
    stem: 'मुनि',
    meaning: 'sage',
    forms: {
      prathama: ['मुनिः', 'मुनी', 'मुनयः'],
      dvitiya: ['मुनिम्', 'मुनी', 'मुनीन्'],
      tritiya: ['मुनिना', 'मुनिभ्याम्', 'मुनिभिः'],
      chaturthi: ['मुनये', 'मुनिभ्याम्', 'मुनिभ्यः'],
      panchami: ['मुनेः', 'मुनिभ्याम्', 'मुनिभ्यः'],
      shashthi: ['मुनेः', 'मुन्योः', 'मुनीनाम्'],
      saptami: ['मुनौ', 'मुन्योः', 'मुनिषु'],
      sambodhana: ['मुने', 'मुनी', 'मुनयः'],
    },
  },
  {
    id: 'kavi',
    stem: 'कवि',
    meaning: 'poet',
    forms: {
      prathama: ['कविः', 'कवी', 'कवयः'],
      dvitiya: ['कविम्', 'कवी', 'कवीन्'],
      tritiya: ['कविना', 'कविभ्याम्', 'कविभिः'],
      chaturthi: ['कवये', 'कविभ्याम्', 'कविभ्यः'],
      panchami: ['कवेः', 'कविभ्याम्', 'कविभ्यः'],
      shashthi: ['कवेः', 'कव्योः', 'कवीनाम्'],
      saptami: ['कवौ', 'कव्योः', 'कविषु'],
      sambodhana: ['कवे', 'कवी', 'कवयः'],
    },
  },
  {
    id: 'rishi',
    stem: 'ऋषि',
    meaning: 'seer',
    forms: {
      prathama: ['ऋषिः', 'ऋषी', 'ऋषयः'],
      dvitiya: ['ऋषिम्', 'ऋषी', 'ऋषीन्'],
      tritiya: ['ऋषिणा', 'ऋषिभ्याम्', 'ऋषिभिः'],
      chaturthi: ['ऋषये', 'ऋषिभ्याम्', 'ऋषिभ्यः'],
      panchami: ['ऋषेः', 'ऋषिभ्याम्', 'ऋषिभ्यः'],
      shashthi: ['ऋषेः', 'ऋष्योः', 'ऋषीणाम्'],
      saptami: ['ऋषौ', 'ऋष्योः', 'ऋषिषु'],
      sambodhana: ['ऋषे', 'ऋषी', 'ऋषयः'],
    },
  },
  {
    id: 'agni',
    stem: 'अग्नि',
    meaning: 'fire',
    forms: {
      prathama: ['अग्निः', 'अग्नी', 'अग्नयः'],
      dvitiya: ['अग्निम्', 'अग्नी', 'अग्नीन्'],
      tritiya: ['अग्निना', 'अग्निभ्याम्', 'अग्निभिः'],
      chaturthi: ['अग्नये', 'अग्निभ्याम्', 'अग्निभ्यः'],
      panchami: ['अग्नेः', 'अग्निभ्याम्', 'अग्निभ्यः'],
      shashthi: ['अग्नेः', 'अग्न्योः', 'अग्नीनाम्'],
      saptami: ['अग्नौ', 'अग्न्योः', 'अग्निषु'],
      sambodhana: ['अग्ने', 'अग्नी', 'अग्नयः'],
    },
  },
  {
    id: 'giri',
    stem: 'गिरि',
    meaning: 'mountain',
    forms: {
      prathama: ['गिरिः', 'गिरी', 'गिरयः'],
      dvitiya: ['गिरिम्', 'गिरी', 'गिरीन्'],
      tritiya: ['गिरिणा', 'गिरिभ्याम्', 'गिरिभिः'],
      chaturthi: ['गिरये', 'गिरिभ्याम्', 'गिरिभ्यः'],
      panchami: ['गिरेः', 'गिरिभ्याम्', 'गिरिभ्यः'],
      shashthi: ['गिरेः', 'गिर्योः', 'गिरीणाम्'],
      saptami: ['गिरौ', 'गिर्योः', 'गिरिषु'],
      sambodhana: ['गिरे', 'गिरी', 'गिरयः'],
    },
  },
].map((noun) => ({ ...noun, gender: 'पुंलिङ्गम्', type: 'इकारान्त पुंलिङ्गम्' }))
