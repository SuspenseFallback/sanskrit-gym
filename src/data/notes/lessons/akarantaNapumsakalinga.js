// Lesson 11 — अकारान्त नपुंसकलिङ्गम् (neuter nouns in अ, like फल).
import { aNeuterNouns } from '../../nouns/aNeuter.js'
import { endingsNote, endingsTable } from '../nounLessonBlocks.js'

export default {
  intro: 'Neuter nouns ending in अ follow फल. If you know राम, you already know most of this table: only प्रथमा, द्वितीया and सम्बोधनम् are different.',
  sections: [
    {
      id: 'which',
      title: 'Which nouns follow फल',
      blocks: [
        { type: 'text', text: 'These stems end in अ, just like राम, but the nouns are neuter. You cannot tell the gender from the stem alone, so learn each noun with its nominative: ++फलम्++ is neuter, ++रामः++ is masculine.' },
        {
          type: 'table',
          head: ['Stem', 'Meaning', 'Nominative'],
          rows: aNeuterNouns.map(({ stem, meaning, forms }) => [stem, meaning, `++${forms.prathama[0]}++`]),
        },
      ],
    },
    {
      id: 'endings',
      title: 'The 24 endings',
      blocks: [
        endingsTable('a-neuter', 'Endings of अकारान्त नपुंसकलिङ्गम्'),
        endingsNote,
        {
          type: 'flow',
          label: 'Building the nominative plural of वन',
          steps: [
            { label: 'Stem', text: 'वन' },
            { label: 'Without its अ', text: 'वन्' },
            { label: 'Add the ending', text: '!!-आनि!!' },
            { label: 'Form', text: '++वनानि++' },
          ],
        },
      ],
    },
    {
      id: 'compare',
      title: 'What differs from राम',
      blocks: [
        { type: 'text', text: 'Compare with बालक. Only these places are different:' },
        {
          type: 'table',
          head: ['विभक्तिः', 'बालक', 'फल'],
          rows: [
            ['प्रथमा singular', '++बालकः++', '++फलम्++'],
            ['प्रथमा dual', '++बालकौ++', '++फले++'],
            ['प्रथमा plural', '++बालकाः++', '++फलानि++'],
            ['द्वितीया dual', '++बालकौ++', '++फले++'],
            ['द्वितीया plural', '++बालकान्++', '++फलानि++'],
            ['सम्बोधनम् dual', '++बालकौ++', '++फले++'],
            ['सम्बोधनम् plural', '++बालकाः++', '++फलानि++'],
          ],
        },
        {
          type: 'callout',
          title: 'Two rules to remember',
          items: [
            'प्रथमा and द्वितीया are always the same in the neuter: ++फलम्++, ++फले++, ++फलानि++.',
            'From तृतीया to सप्तमी, the endings are the masculine ones: ++फलेन++, ++फलाय++, ++फलात्++, ++फलस्य++, ++फले++.',
          ],
        },
      ],
    },
    {
      id: 'tables',
      title: 'Complete tables',
      blocks: [
        { type: 'text', text: 'All 24 forms of every neuter noun in practice. फल is open; tap another noun to see its table.' },
        { type: 'declensions', ids: aNeuterNouns.map(({ id }) => id) },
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
            ['++फलम्++', 'singular of प्रथमा and द्वितीया'],
            ['++फले++', 'dual of प्रथमा, द्वितीया and सम्बोधनम्; also सप्तमी singular'],
            ['++फलानि++', 'plural of प्रथमा, द्वितीया and सम्बोधनम्'],
            ['++फलाभ्याम्++', 'dual of तृतीया, चतुर्थी and पञ्चमी'],
            ['++फलेभ्यः++', 'plural of चतुर्थी and पञ्चमी'],
            ['++फलयोः++', 'dual of षष्ठी and सप्तमी'],
          ],
        },
        { type: 'text', text: 'Since ++फलम्++ can be the subject or the object, use the verb and the other words to decide.' },
        {
          type: 'examples',
          label: 'The same form as subject and object',
          items: [
            { sa: '++फलम्++ ==पतति==।', english: 'The fruit falls. (subject)' },
            { sa: 'बालकः ++फलम्++ ==खादति==।', english: 'The boy eats a fruit. (object)' },
          ],
        },
      ],
    },
    {
      id: 'natva',
      title: 'When न becomes ण',
      blocks: [
        { type: 'text', text: 'The neuter plural -आनि also has a न, so the change shows up more often here than in the masculine. The rule is explained in [Lesson 9](lesson:akaranta-pumlinga).' },
        {
          type: 'table',
          head: ['Noun', 'Cause', 'प्रथमा plural', 'तृतीया singular', 'षष्ठी plural'],
          rows: [
            ['पुष्प', 'ष्', '++पुष्पाणि++', '++पुष्पेण++', '++पुष्पाणाम्++'],
            ['पत्र', 'र्', '++पत्राणि++', '++पत्रेण++', '++पत्राणाम्++'],
            ['गृह', 'ऋ', '++गृहाणि++', '++गृहेण++', '++गृहाणाम्++'],
            ['फल', 'none', '++फलानि++', '++फलेन++', '++फलानाम्++'],
            ['वन', 'none', '++वनानि++', '++वनेन++', '++वनानाम्++'],
            ['पुस्तक', 'none', '++पुस्तकानि++', '++पुस्तकेन++', '++पुस्तकानाम्++'],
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
          label: 'Neuter nouns in each case',
          items: [
            { sa: '++पत्राणि++ ==पतन्ति==।', english: 'प्रथमा: Leaves fall.' },
            { sa: 'गजः ++पत्राणि++ ==खादति==।', english: 'द्वितीया: The elephant eats leaves.' },
            { sa: 'बालिका ++पुष्पैः++ मालाम् ==करोति==।', english: 'तृतीया: The girl makes a garland with flowers.' },
            { sa: 'नरः ++फलेभ्यः++ वनम् ==गच्छति==।', english: 'चतुर्थी: The man goes to the forest for fruits.' },
            { sa: 'बालकः ++गृहात्++ ==गच्छति==।', english: 'पञ्चमी: The boy goes from the house.' },
            { sa: 'रामः ++वनस्य++ वृक्षान् ==पश्यति==।', english: 'षष्ठी: Rama sees the trees of the forest.' },
            { sa: 'नरौ ++गृहे++ ==तिष्ठतः==।', english: 'सप्तमी: The two men are standing in the house.' },
          ],
        },
        { type: 'text', text: 'सम्बोधनम् is rare with these nouns, because people seldom speak to a fruit or a house. It is found mostly in poetry. The singular is the bare stem: हे ++फल++.' },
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
              prompt: 'पुष्प — प्रथमा, बहुवचनम्', sa: '++पुष्पाणि++', english: 'flowers',
              steps: ['The neuter plural ends in !!-आनि!!.', 'The ष् in पुष्प turns न् into ण्.'],
            },
            {
              prompt: 'वन — सप्तमी, बहुवचनम्', sa: '++वनेषु++', english: 'in the forests',
              steps: ['From तृतीया to सप्तमी, use the masculine endings.', 'सप्तमी plural ends in !!-एषु!!, as in ++रामेषु++.'],
            },
            {
              prompt: 'पुस्तक — द्वितीया, द्विवचनम्', sa: '++पुस्तके++', english: 'two books (as the object)',
              steps: ['In the neuter, द्वितीया is the same as प्रथमा.', 'The dual ends in !!-ए!!, not in the masculine -औ.'],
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
              explanation: 'प्रथमा singular ends in -अम्, not -अः.',
              examples: [{ wrongSa: 'पुष्पः पतति', sa: '++पुष्पम्++ ==पतति==।', english: 'The flower falls.' }],
            },
            {
              title: 'Using -आन् for the object',
              explanation: 'The ending -आन् is only masculine. The neuter plural is -आनि in both प्रथमा and द्वितीया.',
              examples: [{ wrongSa: 'बालकः फलान् खादति', sa: 'बालकः ++फलानि++ ==खादति==।', english: 'The boy eats fruits.' }],
            },
            {
              title: 'Forgetting ण in the plural',
              explanation: 'Check the stem for र्, ऋ or ष्.',
              examples: [{ wrongSa: 'पुष्पानि पतन्ति', sa: '++पुष्पाणि++ ==पतन्ति==।', english: 'Flowers fall.' }],
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'फल is the model for neuter nouns whose stem ends in अ.',
    'प्रथमा and द्वितीया are the same: ++फलम्++, ++फले++, ++फलानि++.',
    'From तृतीया to सप्तमी, use the masculine endings.',
    '++फले++ can be a dual or सप्तमी singular; ++फलम्++ can be a subject or an object.',
    'After र्, ऋ or ष्, -आनि becomes -आणि: ++पुष्पाणि++, ++पत्राणि++, ++गृहाणि++.',
  ],
}
