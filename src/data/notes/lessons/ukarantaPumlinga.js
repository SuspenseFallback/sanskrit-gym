// Lesson 13 — उकारान्त पुंलिङ्गम् (masculine nouns in उ, like गुरु).
import { uMasculineNouns } from '../../nouns/uMasculine.js'
import { endingsNote, endingsTable } from '../nounLessonBlocks.js'

export default {
  intro: 'Masculine nouns ending in उ follow गुरु. The stem changes in the same places as हरि, but with different sounds: where इ becomes ए, उ becomes ओ. If you know हरि, you can work out this whole table.',
  sections: [
    {
      id: 'which',
      title: 'Which nouns follow गुरु',
      blocks: [
        { type: 'text', text: 'उकारान्त means "ending in उ". These nouns are masculine and their stem ends in short उ. Some neuter nouns also end in उ, and they follow मधु instead: see [Lesson 16](lesson:ukaranta-napumsakalinga).' },
        {
          type: 'table',
          head: ['Stem', 'Meaning', 'Nominative'],
          rows: uMasculineNouns.map(({ stem, meaning, forms }) => [stem, meaning, `++${forms.prathama[0]}++`]),
        },
      ],
    },
    {
      id: 'changes',
      title: 'What happens to the उ',
      blocks: [
        { type: 'text', text: 'Every form of गुरु belongs to one of six groups:' },
        {
          type: 'table',
          head: ['The उ …', 'Forms'],
          rows: [
            ['stays उ', '++गुरुः++, ++गुरुम्++, ++गुरुणा++, ++गुरुभ्याम्++, ++गुरुभिः++, ++गुरुभ्यः++, ++गुरुषु++'],
            ['becomes long ऊ', '++गुरू++, ++गुरून्++, ++गुरूणाम्++'],
            ['becomes ओ', '++गुरोः++, ++गुरो++'],
            ['becomes अव्', '++गुरवः++, ++गुरवे++'],
            ['becomes व्', '++गुर्वोः++'],
            ['gives way to औ', '++गुरौ++'],
          ],
        },
        {
          type: 'callout',
          title: 'हरि and गुरु side by side',
          items: [
            'ए and ओ: ++हरेः++, ++गुरोः++.',
            'अय् and अव्: ++हरये++, ++गुरवे++.',
            'य् and व्: ++हर्योः++, ++गुर्वोः++.',
            'सप्तमी singular is औ in both: ++हरौ++, ++गुरौ++.',
          ],
        },
      ],
    },
    {
      id: 'endings',
      title: 'The 24 endings',
      blocks: [
        endingsTable('u-masculine', 'Endings of उकारान्त पुंलिङ्गम्'),
        endingsNote,
        {
          type: 'flow',
          label: 'Building the dative singular of साधु',
          steps: [
            { label: 'Stem', text: 'साधु' },
            { label: 'Without its उ', text: 'साध्' },
            { label: 'Add the ending', text: '!!-अवे!!' },
            { label: 'Form', text: '++साधवे++' },
          ],
        },
      ],
    },
    {
      id: 'tables',
      title: 'Complete tables',
      blocks: [
        { type: 'text', text: 'All 24 forms of every masculine उ-noun in practice. गुरु is open; tap another noun to see its table.' },
        { type: 'declensions', ids: uMasculineNouns.map(({ id }) => id) },
      ],
    },
    {
      id: 'shared',
      title: 'Forms that repeat',
      blocks: [
        {
          type: 'table',
          head: ['Form', 'Where it is used'],
          rows: [
            ['++गुरू++', 'dual of प्रथमा, द्वितीया and सम्बोधनम्'],
            ['++गुरवः++', 'plural of प्रथमा and सम्बोधनम्'],
            ['++गुरोः++', 'singular of पञ्चमी and षष्ठी'],
            ['++गुरुभ्याम्++', 'dual of तृतीया, चतुर्थी and पञ्चमी'],
            ['++गुरुभ्यः++', 'plural of चतुर्थी and पञ्चमी'],
            ['++गुर्वोः++', 'dual of षष्ठी and सप्तमी'],
          ],
        },
      ],
    },
    {
      id: 'natva',
      title: 'When न becomes ण',
      blocks: [
        { type: 'text', text: 'Two endings have a न that can change: -उना in तृतीया singular and -ऊनाम् in षष्ठी plural. The rule is explained in [Lesson 9](lesson:akaranta-pumlinga).' },
        {
          type: 'table',
          head: ['Noun', 'Cause', 'तृतीया singular', 'षष्ठी plural'],
          rows: [
            ['गुरु', 'र्', '++गुरुणा++', '++गुरूणाम्++'],
            ['शत्रु', 'र्', '++शत्रुणा++', '++शत्रूणाम्++'],
            ['तरु', 'र्', '++तरुणा++', '++तरूणाम्++'],
            ['साधु', 'none', '++साधुना++', '++साधूनाम्++'],
            ['शिशु', 'none', '++शिशुना++', '++शिशूनाम्++'],
            ['वायु', 'none', '++वायुना++', '++वायूनाम्++'],
          ],
        },
      ],
    },
    {
      id: 'sentences',
      title: 'Each case in a sentence',
      blocks: [
        {
          type: 'examples',
          label: 'Masculine उ-nouns in each case',
          items: [
            { sa: '++गुरुः++ ==पठति==।', english: 'प्रथमा: The teacher reads.' },
            { sa: 'छात्रः ++गुरुम्++ ==नमति==।', english: 'द्वितीया: The student bows to the teacher.' },
            { sa: 'छात्रः ++गुरुणा++ सह ==गच्छति==।', english: 'तृतीया: The student goes with the teacher.' },
            { sa: 'छात्रः ++गुरवे++ पुस्तकम् ==क्रीणाति==।', english: 'चतुर्थी: The student buys a book for the teacher.' },
            { sa: 'फलम् ++तरोः++ ==पतति==।', english: 'पञ्चमी: A fruit falls from the tree.' },
            { sa: '++गुरोः++ पुस्तकम् ==पतति==।', english: 'षष्ठी: The teacher\'s book falls.' },
            { sa: 'बालकः ++तरौ++ ==तिष्ठति==।', english: 'सप्तमी: The boy is standing in the tree.' },
            { sa: 'हे ++गुरो++, त्वम् ==लिखसि==।', english: 'सम्बोधनम्: O teacher, you are writing.' },
          ],
        },
      ],
    },
    {
      id: 'worked',
      title: 'Worked examples',
      blocks: [
        {
          type: 'worked',
          items: [
            {
              prompt: 'साधु — चतुर्थी, एकवचनम्', sa: '++साधवे++', english: 'for the holy man',
              steps: ['चतुर्थी singular: the उ becomes अव् before the ending ए.', 'साध् + अव् + ए.'],
            },
            {
              prompt: 'गुरु — षष्ठी, बहुवचनम्', sa: '++गुरूणाम्++', english: 'of the teachers',
              steps: ['षष्ठी plural ends in !!-ऊनाम्!!, with a long ऊ.', 'The र् in गुरु turns न् into ण्.'],
            },
            {
              prompt: 'शत्रु — सप्तमी, द्विवचनम्', sa: '++शत्र्वोः++', english: 'in the two enemies',
              steps: ['The dual of षष्ठी and सप्तमी ends in ओः.', 'The उ becomes व् before it: शत्र् + व् + ओः.'],
            },
          ],
        },
      ],
    },
    {
      id: 'mistakes',
      title: 'Common mistakes',
      blocks: [
        {
          type: 'mistakes',
          groups: [
            {
              title: 'Using the endings of राम',
              explanation: 'तृतीया singular is -उना (-उणा), not -एन (-एण).',
              examples: [{ wrongSa: 'बालकः शिशेन सह क्रीडति', sa: 'बालकः ++शिशुना++ सह ==क्रीडति==।', english: 'The boy plays with the child.' }],
            },
            {
              title: 'Lengthening the उ for the plural',
              explanation: 'प्रथमा plural ends in -अवः. The long ऊ by itself is the dual: ++साधू++.',
              examples: [{ wrongSa: 'साधूः पठन्ति', sa: '++साधवः++ ==पठन्ति==।', english: 'The holy men read.' }],
            },
            {
              title: 'Calling someone with the plain stem',
              explanation: 'सम्बोधनम् singular ends in -ओ.',
              examples: [{ wrongSa: 'हे गुरु, त्वम् पठसि', sa: 'हे ++गुरो++, त्वम् ==पठसि==।', english: 'O teacher, you are reading.' }],
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'गुरु is the model for masculine nouns whose stem ends in उ.',
    'Singular: ++गुरुः++, ++गुरुम्++, ++गुरुणा++, ++गुरवे++, ++गुरोः++, ++गुरोः++, ++गुरौ++, हे ++गुरो++.',
    'The उ can stay, become ऊ, ओ, अव् or व्, or give way to औ.',
    'The changes come in the same places as in हरि.',
  ],
}
