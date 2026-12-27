// Lesson 12 — इकारान्त पुंलिङ्गम् (masculine nouns in इ, like हरि).
import { iMasculineNouns } from '../../nouns/iMasculine.js'
import { endingsNote, endingsTable } from '../nounLessonBlocks.js'

export default {
  intro: 'Masculine nouns ending in इ follow हरि. Their endings are not simply added to the stem: the इ itself changes in about half of the forms. The changes follow a few regular patterns, and this lesson groups the forms by them.',
  sections: [
    {
      id: 'which',
      title: 'Which nouns follow हरि',
      blocks: [
        { type: 'text', text: 'इकारान्त means "ending in इ". These nouns are masculine and their stem ends in short इ.' },
        {
          type: 'table',
          head: ['Stem', 'Meaning', 'Nominative'],
          rows: iMasculineNouns.map(({ stem, meaning, forms }) => [stem, meaning, `++${forms.prathama[0]}++`]),
        },
        {
          type: 'callout',
          tone: 'advanced',
          title: 'Two common exceptions',
          text: 'पति "husband" and सखि "friend" end in इ but are irregular in several forms: तृतीया singular is पत्या and सख्या, not पतिना and सखिना. At the end of a compound, पति does follow हरि. Neither noun is in practice.',
        },
      ],
    },
    {
      id: 'changes',
      title: 'What happens to the इ',
      blocks: [
        { type: 'text', text: 'Every form of हरि belongs to one of six groups:' },
        {
          type: 'table',
          head: ['The इ …', 'Forms'],
          rows: [
            ['stays इ', '++हरिः++, ++हरिम्++, ++हरिणा++, ++हरिभ्याम्++, ++हरिभिः++, ++हरिभ्यः++, ++हरिषु++'],
            ['becomes long ई', '++हरी++, ++हरीन्++, ++हरीणाम्++'],
            ['becomes ए', '++हरेः++, ++हरे++'],
            ['becomes अय्', '++हरयः++, ++हरये++'],
            ['becomes य्', '++हर्योः++'],
            ['gives way to औ', '++हरौ++'],
          ],
        },
        {
          type: 'callout',
          tone: 'advanced',
          title: 'Why these changes happen',
          items: [
            'इ strengthens to ए. This is called गुणः, and it gives ++हरेः++ and ++हरे++.',
            'When a vowel follows, that ए becomes अय्: हरे + ए → ++हरये++, हरे + अः → ++हरयः++.',
            'इ before a different vowel becomes य्: हरि + ओः → ++हर्योः++. This is called यण्.',
          ],
        },
      ],
    },
    {
      id: 'endings',
      title: 'The 24 endings',
      blocks: [
        endingsTable('i-masculine', 'Endings of इकारान्त पुंलिङ्गम्'),
        endingsNote,
        {
          type: 'flow',
          label: 'Building the dative singular of मुनि',
          steps: [
            { label: 'Stem', text: 'मुनि' },
            { label: 'Without its इ', text: 'मुन्' },
            { label: 'Add the ending', text: '!!-अये!!' },
            { label: 'Form', text: '++मुनये++' },
          ],
        },
      ],
    },
    {
      id: 'tables',
      title: 'Complete tables',
      blocks: [
        { type: 'text', text: 'All 24 forms of every masculine इ-noun in practice. हरि is open; tap another noun to see its table.' },
        { type: 'declensions', ids: iMasculineNouns.map(({ id }) => id) },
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
            ['++हरी++', 'dual of प्रथमा, द्वितीया and सम्बोधनम्'],
            ['++हरयः++', 'plural of प्रथमा and सम्बोधनम्'],
            ['++हरेः++', 'singular of पञ्चमी and षष्ठी'],
            ['++हरिभ्याम्++', 'dual of तृतीया, चतुर्थी and पञ्चमी'],
            ['++हरिभ्यः++', 'plural of चतुर्थी and पञ्चमी'],
            ['++हर्योः++', 'dual of षष्ठी and सप्तमी'],
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'हरे and रामे look alike',
          text: '++रामे++ is सप्तमी singular ("in Rama"), but ++हरे++ is सम्बोधनम् singular ("O Hari!"). The सप्तमी singular of हरि is ++हरौ++.',
        },
      ],
    },
    {
      id: 'natva',
      title: 'When न becomes ण',
      blocks: [
        { type: 'text', text: 'Two endings have a न that can change: -इना in तृतीया singular and -ईनाम् in षष्ठी plural. The rule is explained in [Lesson 9](lesson:akaranta-pumlinga). The final न् of ++हरीन्++ never changes.' },
        {
          type: 'table',
          head: ['Noun', 'Cause', 'तृतीया singular', 'षष्ठी plural'],
          rows: [
            ['हरि', 'र्', '++हरिणा++', '++हरीणाम्++'],
            ['गिरि', 'र्', '++गिरिणा++', '++गिरीणाम्++'],
            ['ऋषि', 'ष्', '++ऋषिणा++', '++ऋषीणाम्++'],
            ['मुनि', 'none', '++मुनिना++', '++मुनीनाम्++'],
            ['कवि', 'none', '++कविना++', '++कवीनाम्++'],
            ['अग्नि', 'none', '++अग्निना++', '++अग्नीनाम्++'],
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
          label: 'Masculine इ-nouns in each case',
          items: [
            { sa: '++हरिः++ ==पठति==।', english: 'प्रथमा: Hari reads.' },
            { sa: 'बालकः ++मुनिम्++ ==नमति==।', english: 'द्वितीया: The boy bows to the sage.' },
            { sa: 'बालकः ++हरिणा++ सह ==क्रीडति==।', english: 'तृतीया: The boy plays with Hari.' },
            { sa: 'नरः ++हरये++ पुस्तकम् ==क्रीणाति==।', english: 'चतुर्थी: The man buys a book for Hari.' },
            { sa: 'वृक्षः ++गिरेः++ ==पतति==।', english: 'पञ्चमी: A tree falls from the mountain.' },
            { sa: '++कवेः++ पुस्तकम् ==पतति==।', english: 'षष्ठी: The poet\'s book falls.' },
            { sa: 'गजाः ++गिरौ++ ==तिष्ठन्ति==।', english: 'सप्तमी: The elephants stand on the mountain.' },
            { sa: 'हे ++हरे++, त्वम् ==लिखसि==।', english: 'सम्बोधनम्: O Hari, you are writing.' },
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
              prompt: 'कवि — चतुर्थी, एकवचनम्', sa: '++कवये++', english: 'for the poet',
              steps: ['चतुर्थी singular: the इ becomes अय् before the ending ए.', 'कव् + अय् + ए.'],
            },
            {
              prompt: 'हरि — षष्ठी, बहुवचनम्', sa: '++हरीणाम्++', english: 'of the Haris',
              steps: ['षष्ठी plural ends in !!-ईनाम्!!, with a long ई.', 'The र् in हरि turns न् into ण्.'],
            },
            {
              prompt: 'अग्नि — सप्तमी, द्विवचनम्', sa: '++अग्न्योः++', english: 'in the two fires',
              steps: ['The dual of षष्ठी and सप्तमी ends in ओः.', 'The इ becomes य् before it: अग्न् + य् + ओः.'],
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
              explanation: 'तृतीया singular is -इना (-इणा), not -एन (-एण).',
              examples: [{ wrongSa: 'नरः हरेण सह गच्छति', sa: 'नरः ++हरिणा++ सह ==गच्छति==।', english: 'The man goes with Hari.' }],
            },
            {
              title: 'Lengthening the इ for the plural',
              explanation: 'प्रथमा plural ends in -अयः. The long ई by itself is the dual: ++मुनी++.',
              examples: [{ wrongSa: 'मुनीः पठन्ति', sa: '++मुनयः++ ==पठन्ति==।', english: 'The sages read.' }],
            },
            {
              title: 'Calling someone with the plain stem',
              explanation: 'सम्बोधनम् singular ends in -ए.',
              examples: [{ wrongSa: 'हे मुनि, त्वम् पठसि', sa: 'हे ++मुने++, त्वम् ==पठसि==।', english: 'O sage, you are reading.' }],
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'हरि is the model for masculine nouns whose stem ends in इ.',
    'Singular: ++हरिः++, ++हरिम्++, ++हरिणा++, ++हरये++, ++हरेः++, ++हरेः++, ++हरौ++, हे ++हरे++.',
    'The इ can stay, become ई, ए, अय् or य्, or give way to औ.',
    '++हरेः++ is both पञ्चमी and षष्ठी singular. ++हरे++ is सम्बोधनम्, not सप्तमी.',
    'पति and सखि are irregular and do not follow this table.',
  ],
}
