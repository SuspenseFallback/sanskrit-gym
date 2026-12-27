// उकारान्त पुंलिङ्गम् — masculine nouns ending in उ, every form written out in full.
// Each row is [एकवचनम्, द्विवचनम्, बहुवचनम्]. गुरु is the reference noun.
//
// The stem changes as हरि does, with the sounds that belong to उ: it may lengthen (गुरू), become ओ
// (गुरोः), अव् (गुरवे) or व् (गुर्वोः), or give way to औ (गुरौ). declensionRules.js explains each
// change. गुरु, शत्रु and तरु also have ण in two forms (गुरुणा, गुरूणाम्) because of their र.

export const uMasculineNouns = [
  {
    id: 'guru',
    stem: 'गुरु',
    meaning: 'teacher',
    forms: {
      prathama: ['गुरुः', 'गुरू', 'गुरवः'],
      dvitiya: ['गुरुम्', 'गुरू', 'गुरून्'],
      tritiya: ['गुरुणा', 'गुरुभ्याम्', 'गुरुभिः'],
      chaturthi: ['गुरवे', 'गुरुभ्याम्', 'गुरुभ्यः'],
      panchami: ['गुरोः', 'गुरुभ्याम्', 'गुरुभ्यः'],
      shashthi: ['गुरोः', 'गुर्वोः', 'गुरूणाम्'],
      saptami: ['गुरौ', 'गुर्वोः', 'गुरुषु'],
      sambodhana: ['गुरो', 'गुरू', 'गुरवः'],
    },
    note: 'The final उ of the stem changes in many forms: ++गुरवः++, ++गुरवे++, ++गुरोः++, ++गुर्वोः++, ++गुरौ++. The र also turns न into ण in ++गुरुणा++ and ++गुरूणाम्++.',
  },
  {
    id: 'sadhu',
    stem: 'साधु',
    meaning: 'holy man',
    forms: {
      prathama: ['साधुः', 'साधू', 'साधवः'],
      dvitiya: ['साधुम्', 'साधू', 'साधून्'],
      tritiya: ['साधुना', 'साधुभ्याम्', 'साधुभिः'],
      chaturthi: ['साधवे', 'साधुभ्याम्', 'साधुभ्यः'],
      panchami: ['साधोः', 'साधुभ्याम्', 'साधुभ्यः'],
      shashthi: ['साधोः', 'साध्वोः', 'साधूनाम्'],
      saptami: ['साधौ', 'साध्वोः', 'साधुषु'],
      sambodhana: ['साधो', 'साधू', 'साधवः'],
    },
  },
  {
    id: 'shishu',
    stem: 'शिशु',
    meaning: 'child',
    forms: {
      prathama: ['शिशुः', 'शिशू', 'शिशवः'],
      dvitiya: ['शिशुम्', 'शिशू', 'शिशून्'],
      tritiya: ['शिशुना', 'शिशुभ्याम्', 'शिशुभिः'],
      chaturthi: ['शिशवे', 'शिशुभ्याम्', 'शिशुभ्यः'],
      panchami: ['शिशोः', 'शिशुभ्याम्', 'शिशुभ्यः'],
      shashthi: ['शिशोः', 'शिश्वोः', 'शिशूनाम्'],
      saptami: ['शिशौ', 'शिश्वोः', 'शिशुषु'],
      sambodhana: ['शिशो', 'शिशू', 'शिशवः'],
    },
  },
  {
    id: 'vayu',
    stem: 'वायु',
    meaning: 'wind',
    forms: {
      prathama: ['वायुः', 'वायू', 'वायवः'],
      dvitiya: ['वायुम्', 'वायू', 'वायून्'],
      tritiya: ['वायुना', 'वायुभ्याम्', 'वायुभिः'],
      chaturthi: ['वायवे', 'वायुभ्याम्', 'वायुभ्यः'],
      panchami: ['वायोः', 'वायुभ्याम्', 'वायुभ्यः'],
      shashthi: ['वायोः', 'वाय्वोः', 'वायूनाम्'],
      saptami: ['वायौ', 'वाय्वोः', 'वायुषु'],
      sambodhana: ['वायो', 'वायू', 'वायवः'],
    },
  },
  {
    id: 'shatru',
    stem: 'शत्रु',
    meaning: 'enemy',
    forms: {
      prathama: ['शत्रुः', 'शत्रू', 'शत्रवः'],
      dvitiya: ['शत्रुम्', 'शत्रू', 'शत्रून्'],
      tritiya: ['शत्रुणा', 'शत्रुभ्याम्', 'शत्रुभिः'],
      chaturthi: ['शत्रवे', 'शत्रुभ्याम्', 'शत्रुभ्यः'],
      panchami: ['शत्रोः', 'शत्रुभ्याम्', 'शत्रुभ्यः'],
      shashthi: ['शत्रोः', 'शत्र्वोः', 'शत्रूणाम्'],
      saptami: ['शत्रौ', 'शत्र्वोः', 'शत्रुषु'],
      sambodhana: ['शत्रो', 'शत्रू', 'शत्रवः'],
    },
  },
  {
    id: 'taru',
    stem: 'तरु',
    meaning: 'tree',
    forms: {
      prathama: ['तरुः', 'तरू', 'तरवः'],
      dvitiya: ['तरुम्', 'तरू', 'तरून्'],
      tritiya: ['तरुणा', 'तरुभ्याम्', 'तरुभिः'],
      chaturthi: ['तरवे', 'तरुभ्याम्', 'तरुभ्यः'],
      panchami: ['तरोः', 'तरुभ्याम्', 'तरुभ्यः'],
      shashthi: ['तरोः', 'तर्वोः', 'तरूणाम्'],
      saptami: ['तरौ', 'तर्वोः', 'तरुषु'],
      sambodhana: ['तरो', 'तरू', 'तरवः'],
    },
  },
].map((noun) => ({ ...noun, gender: 'पुंलिङ्गम्', type: 'उकारान्त पुंलिङ्गम्' }))
