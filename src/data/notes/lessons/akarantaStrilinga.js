// Lesson 10 — आकारान्त स्त्रीलिङ्गम् (feminine nouns in आ, like रमा).
import { aaFeminineNouns } from '../../nouns/aaFeminine.js'
import { endingsNote, endingsTable } from '../nounLessonBlocks.js'

export default {
  intro: 'Feminine nouns ending in आ follow रमा. Several of their endings look nothing like the masculine ones, especially in the singular, so this lesson sets the two side by side.',
  sections: [
    {
      id: 'which',
      title: 'Which nouns follow रमा',
      blocks: [
        { type: 'text', text: 'आकारान्त means "ending in आ". Nouns with a stem in long आ are almost always feminine, and they take the endings in this lesson.' },
        {
          type: 'table',
          head: ['Stem', 'Meaning', 'Nominative'],
          rows: aaFeminineNouns.map(({ stem, meaning, forms }) => [stem, meaning, `++${forms.prathama[0]}++`]),
        },
        { type: 'text', text: 'The nominative singular is the same as the stem: there is no visarga.' },
      ],
    },
    {
      id: 'endings',
      title: 'The 24 endings',
      blocks: [
        endingsTable('aa-feminine', 'Endings of आकारान्त स्त्रीलिङ्गम्'),
        endingsNote,
        {
          type: 'flow',
          label: 'Building the dative singular of माला',
          steps: [
            { label: 'Stem', text: 'माला' },
            { label: 'Without its आ', text: 'माल्' },
            { label: 'Add the ending', text: '!!-आयै!!' },
            { label: 'Form', text: '++मालायै++' },
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Two endings have a short अ',
          text: 'The long आ becomes short in -अया and -अयोः: ++रमया++ and ++रमयोः++. Everywhere else before य it stays long: ++रमायै++, ++रमायाः++, ++रमायाम्++.',
        },
      ],
    },
    {
      id: 'compare',
      title: 'रमा beside राम',
      blocks: [
        {
          type: 'table',
          head: ['विभक्तिः', 'राम (singular)', 'रमा (singular)'],
          rows: [
            ['प्रथमा', '++रामः++', '++रमा++'],
            ['द्वितीया', '++रामम्++', '++रमाम्++'],
            ['तृतीया', '++रामेण++', '++रमया++'],
            ['चतुर्थी', '++रामाय++', '++रमायै++'],
            ['पञ्चमी', '++रामात्++', '++रमायाः++'],
            ['षष्ठी', '++रामस्य++', '++रमायाः++'],
            ['सप्तमी', '++रामे++', '++रमायाम्++'],
            ['सम्बोधनम्', '++राम++', '++रमे++'],
          ],
        },
        {
          type: 'table',
          head: ['विभक्तिः', 'राम (plural)', 'रमा (plural)'],
          rows: [
            ['द्वितीया', '++रामान्++', '++रमाः++'],
            ['तृतीया', '++रामैः++', '++रमाभिः++'],
            ['चतुर्थी, पञ्चमी', '++रामेभ्यः++', '++रमाभ्यः++'],
            ['सप्तमी', '++रामेषु++', '++रमासु++'],
          ],
        },
        { type: 'text', text: 'The other plurals use the same endings: प्रथमा and सम्बोधनम् in -आः (++रामाः++, ++रमाः++), and षष्ठी in -आनाम् (++रामाणाम्++, ++रमाणाम्++).' },
      ],
    },
    {
      id: 'tables',
      title: 'Complete tables',
      blocks: [
        { type: 'text', text: 'All 24 forms of every feminine noun in practice. रमा is open; tap another noun to see its table.' },
        { type: 'declensions', ids: aaFeminineNouns.map(({ id }) => id) },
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
            ['++रमे++', 'dual of प्रथमा, द्वितीया and सम्बोधनम्; also सम्बोधनम् singular'],
            ['++रमाः++', 'plural of प्रथमा, द्वितीया and सम्बोधनम्'],
            ['++रमायाः++', 'singular of पञ्चमी and षष्ठी'],
            ['++रमाभ्याम्++', 'dual of तृतीया, चतुर्थी and पञ्चमी'],
            ['++रमाभ्यः++', 'plural of चतुर्थी and पञ्चमी'],
            ['++रमयोः++', 'dual of षष्ठी and सप्तमी'],
          ],
        },
        { type: 'text', text: 'The rest of the sentence tells you which is meant. ++रमायाः++ is "from Ramā" or "of Ramā".' },
      ],
    },
    {
      id: 'natva',
      title: 'When न becomes ण',
      blocks: [
        { type: 'text', text: 'Only one feminine ending has a न that can change: -आनाम् in षष्ठी plural. An earlier र्, ऋ or ष् turns it into ण, as explained in [Lesson 9](lesson:akaranta-pumlinga).' },
        {
          type: 'table',
          head: ['Noun', 'Cause', 'षष्ठी plural'],
          rows: [
            ['रमा', 'र्', '++रमाणाम्++'],
            ['छात्रा', 'र्', '++छात्राणाम्++'],
            ['बालिका', 'none', '++बालिकानाम्++'],
            ['माला', 'none', '++मालानाम्++'],
            ['लता', 'none', '++लतानाम्++'],
            ['कन्या', 'none', '++कन्यानाम्++'],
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
          label: 'Feminine nouns in each case',
          items: [
            { sa: '++रमा++ ==हसति==।', english: 'प्रथमा: Ramā laughs.' },
            { sa: 'बालिका ++मालाम्++ ==क्रीणाति==।', english: 'द्वितीया: The girl buys a garland.' },
            { sa: 'कन्या ++रमया++ सह ==गच्छति==।', english: 'तृतीया: The girl goes with Ramā.' },
            { sa: 'नरः ++बालिकायै++ पुस्तकम् ==क्रीणाति==।', english: 'चतुर्थी: The man buys a book for the girl.' },
            { sa: 'पुष्पम् ++लतायाः++ ==पतति==।', english: 'पञ्चमी: A flower falls from the creeper.' },
            { sa: '++रमायाः++ माला ==पतति==।', english: 'षष्ठी: Ramā\'s garland falls.' },
            { sa: 'बालिका ++लतायाम्++ पुष्पाणि ==पश्यति==।', english: 'सप्तमी: The girl sees flowers on the creeper.' },
            { sa: 'हे ++बालिके++, त्वम् ==हससि==।', english: 'सम्बोधनम्: O girl, you are laughing.' },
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
              prompt: 'रमा — तृतीया, बहुवचनम्', sa: '++रमाभिः++', english: 'with the Ramās',
              steps: ['तृतीया plural of a feminine आ-noun ends in !!-आभिः!!.', 'The masculine -ऐः does not apply.'],
            },
            {
              prompt: 'लता — सप्तमी, एकवचनम्', sa: '++लतायाम्++', english: 'on the creeper',
              steps: ['सप्तमी singular ends in !!-आयाम्!!.', 'The आ stays long, unlike in ++लतया++.'],
            },
            {
              prompt: 'छात्रा — षष्ठी, बहुवचनम्', sa: '++छात्राणाम्++', english: 'of the (female) students',
              steps: ['षष्ठी plural ends in !!-आनाम्!!.', 'The र् in छात्रा turns न् into ण्.'],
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
              title: 'Using a masculine ending',
              explanation: 'The ending -एन (-एण) is only for masculine and neuter अ-nouns.',
              examples: [{ wrongSa: 'बालिका रमेण सह क्रीडति', sa: 'बालिका ++रमया++ सह ==क्रीडति==।', english: 'The girl plays with Ramā.' }],
            },
            {
              title: 'Calling someone with the plain stem',
              explanation: 'सम्बोधनम् singular ends in -ए.',
              examples: [{ wrongSa: 'हे रमा, त्वम् पठसि', sa: 'हे ++रमे++, त्वम् ==पठसि==।', english: 'O Ramā, you are reading.' }],
            },
            {
              title: 'Keeping आ long before -योः',
              explanation: 'The dual of षष्ठी and सप्तमी has a short अ.',
              examples: [{ wrongSa: 'बालिकायोः माला पतति', sa: '++बालिकयोः++ माला ==पतति==।', english: 'The two girls\' garland falls.' }],
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'रमा is the model for feminine nouns whose stem ends in आ.',
    'Singular: ++रमा++, ++रमाम्++, ++रमया++, ++रमायै++, ++रमायाः++, ++रमायाः++, ++रमायाम्++, हे ++रमे++.',
    'The आ is short only in ++रमया++ and ++रमयोः++.',
    'पञ्चमी and षष्ठी singular are the same: ++रमायाः++. So are प्रथमा and द्वितीया plural: ++रमाः++.',
    'न becomes ण only in षष्ठी plural: ++रमाणाम्++, ++छात्राणाम्++.',
  ],
}
