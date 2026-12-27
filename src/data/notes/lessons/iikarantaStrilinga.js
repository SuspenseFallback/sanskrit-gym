// Lesson 14 — ईकारान्त स्त्रीलिङ्गम् (feminine nouns in ई, like नदी).
import { iiFeminineNouns } from '../../nouns/iiFeminine.js'
import { endingsNote, endingsTable } from '../nounLessonBlocks.js'

export default {
  intro: 'Feminine nouns ending in long ई follow नदी. One change explains most of the table: before a vowel, the ई becomes य्.',
  sections: [
    {
      id: 'which',
      title: 'Which nouns follow नदी',
      blocks: [
        { type: 'text', text: 'ईकारान्त means "ending in ई". Nouns with a stem in long ई are almost always feminine. Their प्रथमा singular is the bare stem, with no visarga.' },
        {
          type: 'table',
          head: ['Stem', 'Meaning', 'Nominative'],
          rows: iiFeminineNouns.map(({ stem, meaning, forms }) => [stem, meaning, `++${forms.prathama[0]}++`]),
        },
        {
          type: 'callout',
          tone: 'advanced',
          title: 'Common exceptions',
          text: 'लक्ष्मी follows नदी but has a visarga in प्रथमा singular: लक्ष्मीः. The short words स्त्री "woman" and श्री "splendour" are irregular in several forms. None of the three is in practice.',
        },
      ],
    },
    {
      id: 'changes',
      title: 'What happens to the ई',
      blocks: [
        { type: 'text', text: 'Every form of नदी belongs to one of three groups:' },
        {
          type: 'table',
          head: ['The ई …', 'Forms'],
          rows: [
            ['stays ई', '++नदी++, ++नदीम्++, ++नदीः++, ++नदीभ्याम्++, ++नदीभिः++, ++नदीभ्यः++, ++नदीनाम्++, ++नदीषु++'],
            ['becomes य्', '++नद्यौ++, ++नद्यः++, ++नद्या++, ++नद्यै++, ++नद्याः++, ++नद्योः++, ++नद्याम्++'],
            ['becomes short इ', '++नदि++'],
          ],
        },
        { type: 'text', text: 'The ई stays before a consonant and in ++नदीम्++ and ++नदीः++. It becomes य् before the other vowels. Only सम्बोधनम् singular has a short इ.' },
      ],
    },
    {
      id: 'endings',
      title: 'The 24 endings',
      blocks: [
        endingsTable('ii-feminine', 'Endings of ईकारान्त स्त्रीलिङ्गम्'),
        endingsNote,
        {
          type: 'flow',
          label: 'Building the locative singular of देवी',
          steps: [
            { label: 'Stem', text: 'देवी' },
            { label: 'Without its ई', text: 'देव्' },
            { label: 'Add the ending', text: '!!-याम्!!' },
            { label: 'Form', text: '++देव्याम्++' },
          ],
        },
      ],
    },
    {
      id: 'tables',
      title: 'Complete tables',
      blocks: [
        { type: 'text', text: 'All 24 forms of every feminine ई-noun in practice. नदी is open; tap another noun to see its table.' },
        { type: 'declensions', ids: iiFeminineNouns.map(({ id }) => id) },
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
            ['++नद्यौ++', 'dual of प्रथमा, द्वितीया and सम्बोधनम्'],
            ['++नद्यः++', 'plural of प्रथमा and सम्बोधनम्'],
            ['++नद्याः++', 'singular of पञ्चमी and षष्ठी'],
            ['++नदीभ्याम्++', 'dual of तृतीया, चतुर्थी and पञ्चमी'],
            ['++नदीभ्यः++', 'plural of चतुर्थी and पञ्चमी'],
            ['++नद्योः++', 'dual of षष्ठी and सप्तमी'],
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'नद्यः, नदीः and नद्याः',
          text: '++नद्यः++ is प्रथमा plural ("rivers" as the subject), ++नदीः++ is द्वितीया plural ("rivers" as the object), and ++नद्याः++ is singular ("from the river" or "of the river").',
        },
      ],
    },
    {
      id: 'natva',
      title: 'When न becomes ण',
      blocks: [
        { type: 'text', text: 'Only षष्ठी plural, -ईनाम्, has a न that can change. The rule is explained in [Lesson 9](lesson:akaranta-pumlinga). In पृथिवी, the थ् comes between the ऋ and the न्, so nothing changes.' },
        {
          type: 'table',
          head: ['Noun', 'Cause', 'षष्ठी plural'],
          rows: [
            ['नारी', 'र्', '++नारीणाम्++'],
            ['नगरी', 'र्', '++नगरीणाम्++'],
            ['नदी', 'none', '++नदीनाम्++'],
            ['देवी', 'none', '++देवीनाम्++'],
            ['जननी', 'none', '++जननीनाम्++'],
            ['पृथिवी', 'none', '++पृथिवीनाम्++'],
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
          label: 'Feminine ई-nouns in each case',
          items: [
            { sa: '++जननी++ ==पठति==।', english: 'प्रथमा: The mother reads.' },
            { sa: 'गजः ++नदीम्++ ==गच्छति==।', english: 'द्वितीया: The elephant goes to the river.' },
            { sa: 'बालिका ++जनन्या++ सह ==गच्छति==।', english: 'तृतीया: The girl goes with her mother.' },
            { sa: 'बालिका ++जनन्यै++ पुष्पम् ==क्रीणाति==।', english: 'चतुर्थी: The girl buys a flower for her mother.' },
            { sa: 'नरः ++नगर्याः++ ==गच्छति==।', english: 'पञ्चमी: The man goes from the city.' },
            { sa: '++जनन्याः++ पुस्तकम् ==पतति==।', english: 'षष्ठी: The mother\'s book falls.' },
            { sa: 'गजाः ++नद्याम्++ ==तिष्ठन्ति==।', english: 'सप्तमी: The elephants are standing in the river.' },
            { sa: 'हे ++देवि++, त्वम् ==पश्यसि==।', english: 'सम्बोधनम्: O goddess, you see.' },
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
              prompt: 'देवी — चतुर्थी, एकवचनम्', sa: '++देव्यै++', english: 'for the goddess',
              steps: ['चतुर्थी singular ends in ऐ.', 'The ई becomes य् before it: देव् + य् + ऐ.'],
            },
            {
              prompt: 'नदी — द्वितीया, बहुवचनम्', sa: '++नदीः++', english: 'rivers (as the object)',
              steps: ['द्वितीया plural keeps the long ई and adds a visarga.', '++नद्यः++ would be प्रथमा plural.'],
            },
            {
              prompt: 'नारी — षष्ठी, बहुवचनम्', sa: '++नारीणाम्++', english: 'of the women',
              steps: ['षष्ठी plural ends in !!-ईनाम्!!.', 'The र् in नारी turns न् into ण्.'],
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
              title: 'Adding a visarga to the subject',
              explanation: 'प्रथमा singular is the bare stem. ++नदीः++ is द्वितीया plural.',
              examples: [{ wrongSa: 'नारीः गच्छति', sa: '++नारी++ ==गच्छति==।', english: 'The woman goes.' }],
            },
            {
              title: 'Using the subject plural for the object',
              explanation: 'प्रथमा plural is -यः, but द्वितीया plural is -ईः.',
              examples: [{ wrongSa: 'बालकः नद्यः पश्यति', sa: 'बालकः ++नदीः++ ==पश्यति==।', english: 'The boy sees the rivers.' }],
            },
            {
              title: 'Keeping the long ई when calling someone',
              explanation: 'सम्बोधनम् singular ends in short इ.',
              examples: [{ wrongSa: 'हे जननी, त्वम् पठसि', sa: 'हे ++जननि++, त्वम् ==पठसि==।', english: 'O mother, you are reading.' }],
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'नदी is the model for feminine nouns whose stem ends in ई.',
    'Singular: ++नदी++, ++नदीम्++, ++नद्या++, ++नद्यै++, ++नद्याः++, ++नद्याः++, ++नद्याम्++, हे ++नदि++.',
    'Before most vowels the ई becomes य्.',
    '++नद्यः++ is प्रथमा plural; ++नदीः++ is द्वितीया plural.',
    'लक्ष्मी, स्त्री and श्री have forms of their own.',
  ],
}
