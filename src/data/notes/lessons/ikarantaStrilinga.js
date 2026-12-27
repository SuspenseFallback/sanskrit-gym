// Lesson 15 — इकारान्त स्त्रीलिङ्गम् (feminine nouns in इ, like मति).
import { iFeminineNouns } from '../../nouns/iFeminine.js'
import { endingsNote, endingsTable } from '../nounLessonBlocks.js'

export default {
  intro: 'Feminine nouns ending in short इ follow मति. They look like हरि in some forms and like नदी in others, and four singular cases have two correct forms.',
  sections: [
    {
      id: 'which',
      title: 'Which nouns follow मति',
      blocks: [
        { type: 'text', text: 'These stems end in short इ, just like हरि, but the nouns are feminine. Many are abstract nouns ending in ति, such as भक्ति and शक्ति.' },
        {
          type: 'table',
          head: ['Stem', 'Meaning', 'Nominative'],
          rows: iFeminineNouns.map(({ stem, meaning, forms }) => [stem, meaning, `++${forms.prathama[0]}++`]),
        },
      ],
    },
    {
      id: 'changes',
      title: 'What happens to the इ',
      blocks: [
        { type: 'text', text: 'Every form of मति belongs to one of six groups:' },
        {
          type: 'table',
          head: ['The इ …', 'Forms'],
          rows: [
            ['stays इ', '++मतिः++, ++मतिम्++, ++मतिभ्याम्++, ++मतिभिः++, ++मतिभ्यः++, ++मतिषु++'],
            ['becomes long ई', '++मती++, ++मतीः++, ++मतीनाम्++'],
            ['becomes ए', '++मते++, ++मतेः++'],
            ['becomes अय्', '++मतयः++, ++मतये++'],
            ['becomes य्', '++मत्या++, ++मत्यै++, ++मत्याः++, ++मत्याम्++, ++मत्योः++'],
            ['gives way to औ', '++मतौ++'],
          ],
        },
      ],
    },
    {
      id: 'endings',
      title: 'The 24 endings',
      blocks: [
        endingsTable('i-feminine', 'Endings of इकारान्त स्त्रीलिङ्गम्'),
        endingsNote,
        {
          type: 'callout',
          title: 'Two correct forms',
          items: [
            'चतुर्थी singular: ++मत्यै++ or ++मतये++.',
            'पञ्चमी and षष्ठी singular: ++मत्याः++ or ++मतेः++.',
            'सप्तमी singular: ++मत्याम्++ or ++मतौ++.',
            'The first form has the endings of नदी and the second those of हरि. The meaning is the same, and practice accepts both.',
          ],
        },
        {
          type: 'flow',
          label: 'Building the instrumental singular of भक्ति',
          steps: [
            { label: 'Stem', text: 'भक्ति' },
            { label: 'Without its इ', text: 'भक्त्' },
            { label: 'Add the ending', text: '!!-या!!' },
            { label: 'Form', text: '++भक्त्या++' },
          ],
        },
      ],
    },
    {
      id: 'compare',
      title: 'What differs from हरि',
      blocks: [
        { type: 'text', text: 'Compare with मुनि, which follows हरि. Only these places are different:' },
        {
          type: 'table',
          head: ['विभक्तिः', 'मुनि', 'मति'],
          rows: [
            ['द्वितीया plural', '++मुनीन्++', '++मतीः++'],
            ['तृतीया singular', '++मुनिना++', '++मत्या++'],
            ['चतुर्थी singular', '++मुनये++', '++मत्यै++ / ++मतये++'],
            ['पञ्चमी singular', '++मुनेः++', '++मत्याः++ / ++मतेः++'],
            ['षष्ठी singular', '++मुनेः++', '++मत्याः++ / ++मतेः++'],
            ['सप्तमी singular', '++मुनौ++', '++मत्याम्++ / ++मतौ++'],
          ],
        },
        { type: 'text', text: 'So only two feminine forms are always different from the masculine: तृतीया singular and द्वितीया plural. In the other four places, the form like हरि is also correct.' },
      ],
    },
    {
      id: 'tables',
      title: 'Complete tables',
      blocks: [
        { type: 'text', text: 'All 24 forms of every feminine इ-noun in practice, with the second correct form where there is one. मति is open; tap another noun to see its table.' },
        { type: 'declensions', ids: iFeminineNouns.map(({ id }) => id) },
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
            ['++मती++', 'dual of प्रथमा, द्वितीया and सम्बोधनम्'],
            ['++मतयः++', 'plural of प्रथमा and सम्बोधनम्'],
            ['++मत्याः++', 'singular of पञ्चमी and षष्ठी'],
            ['++मतिभ्याम्++', 'dual of तृतीया, चतुर्थी and पञ्चमी'],
            ['++मतिभ्यः++', 'plural of चतुर्थी and पञ्चमी'],
            ['++मत्योः++', 'dual of षष्ठी and सप्तमी'],
          ],
        },
        { type: 'text', text: 'The second form ++मतेः++ is likewise used for both पञ्चमी and षष्ठी singular.' },
      ],
    },
    {
      id: 'natva',
      title: 'When न becomes ण',
      blocks: [
        { type: 'text', text: 'Only षष्ठी plural, -ईनाम्, has a न that can change. The rule is explained in [Lesson 9](lesson:akaranta-pumlinga). In कीर्ति, the त् comes between the र् and the न्, so nothing changes.' },
        {
          type: 'table',
          head: ['Noun', 'Cause', 'षष्ठी plural'],
          rows: [
            ['रात्रि', 'र्', '++रात्रीणाम्++'],
            ['मति', 'none', '++मतीनाम्++'],
            ['भूमि', 'none', '++भूमीनाम्++'],
            ['शक्ति', 'none', '++शक्तीनाम्++'],
            ['भक्ति', 'none', '++भक्तीनाम्++'],
            ['कीर्ति', 'none', '++कीर्तीनाम्++'],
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
          label: 'Feminine इ-nouns in each case',
          items: [
            { sa: '++कीर्तिः++ ==तिष्ठति==।', english: 'प्रथमा: Fame remains.' },
            { sa: 'नरः ++भूमिम्++ ==पश्यति==।', english: 'द्वितीया: The man sees the ground.' },
            { sa: 'बालिका ++भक्त्या++ ==नमति==।', english: 'तृतीया: The girl bows with devotion.' },
            { sa: 'नरः ++कीर्त्यै++ ==लिखति==।', english: 'चतुर्थी: The man writes for fame.' },
            { sa: 'गजः ++भूमेः++ ==गच्छति==।', english: 'पञ्चमी: The elephant goes from the land.' },
            { sa: 'छात्रः ++भक्त्याः++ शक्तिम् ==पश्यति==।', english: 'षष्ठी: The student sees the power of devotion.' },
            { sa: 'पुष्पाणि ++भूम्याम्++ ==पतन्ति==।', english: 'सप्तमी: Flowers fall on the ground.' },
            { sa: 'हे ++भूमे++, अहम् ==नमामि==।', english: 'सम्बोधनम्: O Earth, I bow.' },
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
              prompt: 'भूमि — सप्तमी, एकवचनम्', sa: '++भूम्याम्++', english: 'on the ground',
              steps: ['सप्तमी singular ends in !!-याम्!!, as in ++नद्याम्++.', '++भूमौ++, like ++हरौ++, is also correct.'],
            },
            {
              prompt: 'शक्ति — द्वितीया, बहुवचनम्', sa: '++शक्तीः++', english: 'powers (as the object)',
              steps: ['The feminine plural ends in !!-ईः!!.', 'The masculine -ईन् does not apply.'],
            },
            {
              prompt: 'रात्रि — षष्ठी, बहुवचनम्', sa: '++रात्रीणाम्++', english: 'of the nights',
              steps: ['षष्ठी plural ends in !!-ईनाम्!!, with a long ई.', 'The र् in रात्रि turns न् into ण्.'],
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
              title: 'Using the masculine तृतीया',
              explanation: 'The ending -इना is only masculine. The feminine is -या.',
              examples: [{ wrongSa: 'नरः शक्तिना धावति', sa: 'नरः ++शक्त्या++ ==धावति==।', english: 'The man runs with power.' }],
            },
            {
              title: 'Using the masculine plural for the object',
              explanation: 'द्वितीया plural is -ईः, not -ईन्.',
              examples: [{ wrongSa: 'छात्रः शक्तीन् पश्यति', sa: 'छात्रः ++शक्तीः++ ==पश्यति==।', english: 'The student sees the powers.' }],
            },
            {
              title: 'Mixing up मति and नदी in प्रथमा',
              explanation: 'A short इ-noun has a visarga in प्रथमा singular; नदी does not.',
              examples: [{ wrongSa: 'भूमि तिष्ठति', sa: '++भूमिः++ ==तिष्ठति==।', english: 'The earth stands firm.' }],
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'मति is the model for feminine nouns whose stem ends in short इ.',
    'तृतीया singular is ++मत्या++ and द्वितीया plural is ++मतीः++, unlike हरि.',
    'Four singular cases have two correct forms: ++मत्यै++ / ++मतये++, ++मत्याः++ / ++मतेः++ (पञ्चमी and षष्ठी), ++मत्याम्++ / ++मतौ++.',
    'The dual, and the rest of the plural, match हरि.',
  ],
}
