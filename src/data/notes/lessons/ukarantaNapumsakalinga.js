// Lesson 16 — उकारान्त नपुंसकलिङ्गम् (neuter nouns in उ, like मधु).
import { uNeuterNouns } from '../../nouns/uNeuter.js'
import { endingsNote, endingsTable } from '../nounLessonBlocks.js'

export default {
  intro: 'Neuter nouns ending in उ follow मधु. As in every neuter noun, प्रथमा and द्वितीया are the same. The new feature is a न् that appears before endings beginning with a vowel.',
  sections: [
    {
      id: 'which',
      title: 'Which nouns follow मधु',
      blocks: [
        { type: 'text', text: 'These stems end in short उ, like गुरु, but the nouns are neuter. प्रथमा singular is the bare stem: there is no visarga, and no -म् as in ++फलम्++.' },
        {
          type: 'table',
          head: ['Stem', 'Meaning', 'Nominative'],
          rows: uNeuterNouns.map(({ stem, meaning, forms }) => [stem, meaning, `++${forms.prathama[0]}++`]),
        },
      ],
    },
    {
      id: 'changes',
      title: 'What happens to the stem',
      blocks: [
        { type: 'text', text: 'Every form of मधु belongs to one of four groups:' },
        {
          type: 'table',
          head: ['The stem …', 'Forms'],
          rows: [
            ['stays the same', '++मधु++, ++मधुना++, ++मधुभ्याम्++, ++मधुभिः++, ++मधुभ्यः++, ++मधुषु++'],
            ['adds न्', '++मधुनी++, ++मधुने++, ++मधुनः++, ++मधुनोः++, ++मधुनि++'],
            ['becomes long ऊ', '++मधूनि++, ++मधूनाम्++'],
            ['becomes ओ', '++मधो++'],
          ],
        },
        {
          type: 'callout',
          tone: 'advanced',
          title: 'The added न्',
          text: 'In the neuter, a न् comes between the stem and an ending that begins with a vowel: मधु + ए → ++मधुने++. This is called नुम्. ++मधुना++ looks the same but is different: there, ना is the ending itself, as in ++साधुना++.',
        },
      ],
    },
    {
      id: 'endings',
      title: 'The 24 endings',
      blocks: [
        endingsTable('u-neuter', 'Endings of उकारान्त नपुंसकलिङ्गम्'),
        endingsNote,
        {
          type: 'flow',
          label: 'Building the dative singular of वस्तु',
          steps: [
            { label: 'Stem', text: 'वस्तु' },
            { label: 'Without its उ', text: 'वस्त्' },
            { label: 'Add the ending', text: '!!-उने!!' },
            { label: 'Form', text: '++वस्तुने++' },
          ],
        },
      ],
    },
    {
      id: 'compare',
      title: 'प्रथमा, द्वितीया and सम्बोधनम्',
      blocks: [
        { type: 'text', text: 'These three cases are the same in each number:' },
        {
          type: 'table',
          head: ['विभक्तिः', 'Singular', 'Dual', 'Plural'],
          rows: [
            ['प्रथमा', '++मधु++', '++मधुनी++', '++मधूनि++'],
            ['द्वितीया', '++मधु++', '++मधुनी++', '++मधूनि++'],
            ['सम्बोधनम्', '++मधु++ / ++मधो++', '++मधुनी++', '++मधूनि++'],
          ],
        },
        { type: 'text', text: 'The one exception is सम्बोधनम् singular, which has two correct forms: हे ++मधु++ or हे ++मधो++. Some books give only the first. Practice accepts both.' },
      ],
    },
    {
      id: 'tables',
      title: 'Complete tables',
      blocks: [
        { type: 'text', text: 'All 24 forms of every neuter उ-noun in practice. मधु is open; tap another noun to see its table.' },
        { type: 'declensions', ids: uNeuterNouns.map(({ id }) => id) },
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
            ['++मधु++', 'singular of प्रथमा, द्वितीया and सम्बोधनम्'],
            ['++मधुनी++', 'dual of प्रथमा, द्वितीया and सम्बोधनम्'],
            ['++मधूनि++', 'plural of प्रथमा, द्वितीया and सम्बोधनम्'],
            ['++मधुनः++', 'singular of पञ्चमी and षष्ठी'],
            ['++मधुभ्याम्++', 'dual of तृतीया, चतुर्थी and पञ्चमी'],
            ['++मधुभ्यः++', 'plural of चतुर्थी and पञ्चमी'],
            ['++मधुनोः++', 'dual of षष्ठी and सप्तमी'],
          ],
        },
      ],
    },
    {
      id: 'natva',
      title: 'When न becomes ण',
      blocks: [
        { type: 'text', text: 'Most endings here have a न, so the change is common in this type. The rule is explained in [Lesson 9](lesson:akaranta-pumlinga).' },
        {
          type: 'table',
          head: ['Noun', 'Cause', 'प्रथमा dual', 'प्रथमा plural', 'चतुर्थी singular'],
          rows: [
            ['अश्रु', 'र्', '++अश्रुणी++', '++अश्रूणि++', '++अश्रुणे++'],
            ['दारु', 'र्', '++दारुणी++', '++दारूणि++', '++दारुणे++'],
            ['मधु', 'none', '++मधुनी++', '++मधूनि++', '++मधुने++'],
            ['वस्तु', 'none', '++वस्तुनी++', '++वस्तूनि++', '++वस्तुने++'],
            ['जानु', 'none', '++जानुनी++', '++जानूनि++', '++जानुने++'],
            ['तालु', 'none', '++तालुनी++', '++तालूनि++', '++तालुने++'],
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
          label: 'Neuter उ-nouns in each case',
          items: [
            { sa: '++अश्रूणि++ ==पतन्ति==।', english: 'प्रथमा: Tears fall.' },
            { sa: 'बालकः ++मधु++ ==खादति==।', english: 'द्वितीया: The boy eats honey.' },
            { sa: 'बालकः ++मधुना++ सह फलम् ==खादति==।', english: 'तृतीया: The boy eats a fruit with honey.' },
            { sa: 'नरः ++मधुने++ वनम् ==गच्छति==।', english: 'चतुर्थी: The man goes to the forest for honey.' },
            { sa: 'पत्रम् ++दारुणः++ ==पतति==।', english: 'पञ्चमी: A leaf falls from the wood.' },
            { sa: 'नरः ++दारुणः++ गृहम् ==पश्यति==।', english: 'षष्ठी: The man sees a house of wood.' },
            { sa: 'पुष्पम् ++दारुणि++ ==तिष्ठति==।', english: 'सप्तमी: The flower stays on the wood.' },
          ],
        },
        { type: 'text', text: 'सम्बोधनम् is rare with these nouns, because people seldom speak to a thing. It is found mostly in poetry: हे ++मधु++ or हे ++मधो++.' },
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
              prompt: 'वस्तु — प्रथमा, बहुवचनम्', sa: '++वस्तूनि++', english: 'things',
              steps: ['The neuter plural ends in !!-ऊनि!!.', 'The उ becomes long and a न् is added.'],
            },
            {
              prompt: 'मधु — षष्ठी, एकवचनम्', sa: '++मधुनः++', english: 'of honey',
              steps: ['The ending is अः, which begins with a vowel.', 'So a न् is added: मधु + न् + अः.'],
            },
            {
              prompt: 'अश्रु — प्रथमा, बहुवचनम्', sa: '++अश्रूणि++', english: 'tears',
              steps: ['The neuter plural ends in !!-ऊनि!!.', 'The र् in अश्रु turns न् into ण्.'],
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
              title: 'Giving a neuter noun a visarga',
              explanation: 'प्रथमा singular is the bare stem.',
              examples: [{ wrongSa: 'अश्रुः पतति', sa: '++अश्रु++ ==पतति==।', english: 'A tear falls.' }],
            },
            {
              title: 'Using the masculine -अवे and -ओः',
              explanation: 'गुरु has ++गुरवे++ and ++गुरोः++, but neuter nouns add a न् instead.',
              examples: [{ wrongSa: 'नरः मधवे गच्छति', sa: 'नरः ++मधुने++ ==गच्छति==।', english: 'The man goes for honey.' }],
            },
            {
              title: 'Keeping the उ short in the plural',
              explanation: 'The plural has a long ऊ: -ऊनि. The short उ is for the dual -उनी.',
              examples: [{ wrongSa: 'वस्तुनि पतन्ति', sa: '++वस्तूनि++ ==पतन्ति==।', english: 'Things fall.' }],
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'मधु is the model for neuter nouns whose stem ends in उ.',
    'प्रथमा and द्वितीया are the same: ++मधु++, ++मधुनी++, ++मधूनि++.',
    'Before an ending that begins with a vowel, a न् is added: ++मधुने++, ++मधुनः++, ++मधुनि++.',
    'सम्बोधनम् singular can be ++मधु++ or ++मधो++.',
    'After र्, the न becomes ण: ++अश्रूणि++, ++दारुणा++.',
  ],
}
