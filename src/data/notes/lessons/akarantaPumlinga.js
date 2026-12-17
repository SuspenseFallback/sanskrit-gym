// Lesson 9 — अकारान्त पुंलिङ्गम् (masculine nouns in अ, like राम).
import { aMasculineNouns } from '../../nouns/aMasculine.js'
import { endingsNote, endingsTable } from '../nounLessonBlocks.js'

export default {
  intro: 'Masculine nouns ending in अ are the most common type, and राम is the traditional model. Learn this table first: the neuter nouns share most of it, and the feminine ones are easiest to learn by comparing them with it.',
  sections: [
    {
      id: 'which',
      title: 'Which nouns follow राम',
      blocks: [
        { type: 'text', text: 'अकारान्त means "ending in अ". The stem राम ends in the vowel अ, which is not written separately: it is part of the letter म. Any masculine noun whose stem ends this way takes the endings in this lesson.' },
        {
          type: 'table',
          head: ['Stem', 'Meaning', 'Nominative'],
          rows: aMasculineNouns.map(({ stem, meaning, forms }) => [stem, meaning, `++${forms.prathama[0]}++`]),
        },
      ],
    },
    {
      id: 'endings',
      title: 'The 24 endings',
      blocks: [
        endingsTable('a-masculine', 'Endings of अकारान्त पुंलिङ्गम्'),
        endingsNote,
        {
          type: 'flow',
          label: 'Building the instrumental singular of बालक',
          steps: [
            { label: 'Stem', text: 'बालक' },
            { label: 'Without its अ', text: 'बालक्' },
            { label: 'Add the ending', text: '!!-एन!!' },
            { label: 'Form', text: '++बालकेन++' },
          ],
        },
      ],
    },
    {
      id: 'tables',
      title: 'Complete tables',
      blocks: [
        { type: 'text', text: 'All 24 forms of every masculine noun in practice. राम is open; tap another noun to see its table.' },
        { type: 'declensions', ids: aMasculineNouns.map(({ id }) => id) },
      ],
    },
    {
      id: 'shared',
      title: 'Forms that repeat',
      blocks: [
        { type: 'text', text: 'राम has 24 places in its table but only 17 different forms. Learning which ones repeat saves a lot of work:' },
        {
          type: 'table',
          head: ['Form', 'Where it is used'],
          rows: [
            ['++रामौ++', 'dual of प्रथमा, द्वितीया and सम्बोधनम्'],
            ['++रामाभ्याम्++', 'dual of तृतीया, चतुर्थी and पञ्चमी'],
            ['++रामयोः++', 'dual of षष्ठी and सप्तमी'],
            ['++रामेभ्यः++', 'plural of चतुर्थी and पञ्चमी'],
            ['++रामाः++', 'plural of प्रथमा and सम्बोधनम्'],
          ],
        },
        { type: 'text', text: 'So the dual has only three forms to learn. In the singular, all eight cases are different.' },
      ],
    },
    {
      id: 'natva',
      title: 'When न becomes ण',
      blocks: [
        { type: 'text', text: 'राम has ++रामेण++ and ++रामाणाम्++, but बालक has ++बालकेन++ and ++बालकानाम्++. An earlier र्, ऋ or ष् in the same word turns न् into ण्. The rule is called णत्वम्.' },
        {
          type: 'table',
          head: ['Noun', 'Cause', 'तृतीया singular', 'षष्ठी plural'],
          rows: [
            ['राम', 'र्', '++रामेण++', '++रामाणाम्++'],
            ['नर', 'र्', '++नरेण++', '++नराणाम्++'],
            ['वृक्ष', 'ष्', '++वृक्षेण++', '++वृक्षाणाम्++'],
            ['बालक', 'none', '++बालकेन++', '++बालकानाम्++'],
            ['देव', 'none', '++देवेन++', '++देवानाम्++'],
            ['गज', 'none', '++गजेन++', '++गजानाम्++'],
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'A न् at the end of a word stays',
          text: 'द्वितीया plural ends in न्, and that न् never changes: ++रामान्++, ++नरान्++, ++वृक्षान्++.',
        },
        {
          type: 'callout',
          tone: 'advanced',
          title: 'Sounds that block the change',
          text: 'Vowels, and letters of the क and प series, य्, व् and ह् may stand between the र् and the न्. A letter of the च, ट or त series, or ल्, श् or स्, blocks the change. अर्जुन has a र्, but the ज् comes between, so the form is ++अर्जुनेन++.',
        },
      ],
    },
    {
      id: 'sentences',
      title: 'Each case in a sentence',
      blocks: [
        {
          type: 'examples',
          label: 'Masculine nouns in each case',
          items: [
            { sa: '++रामः++ ==पठति==।', english: 'प्रथमा: Rama reads.' },
            { sa: 'बालकः ++गजान्++ ==पश्यति==।', english: 'द्वितीया: The boy sees the elephants.' },
            { sa: 'बालकः ++रामेण++ सह ==गच्छति==।', english: 'तृतीया: The boy goes with Rama.' },
            { sa: 'नरः ++बालकाय++ फलम् ==क्रीणाति==।', english: 'चतुर्थी: The man buys a fruit for the boy.' },
            { sa: 'फलम् ++वृक्षात्++ ==पतति==।', english: 'पञ्चमी: The fruit falls from the tree.' },
            { sa: '++रामस्य++ गजः ==धावति==।', english: 'षष्ठी: Rama\'s elephant runs.' },
            { sa: 'नरः ++गजे++ ==तिष्ठति==।', english: 'सप्तमी: The man stands on the elephant.' },
            { sa: 'हे ++राम++, त्वम् ==गच्छसि==।', english: 'सम्बोधनम्: O Rama, you are going.' },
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
              prompt: 'राम — तृतीया, एकवचनम्', sa: '++रामेण++', english: 'with Rama, by Rama',
              steps: ['तृतीया singular ends in !!-एन!!.', 'राम without its अ, plus -एन, would give रामेन.', 'The र् turns न् into ण्.'],
            },
            {
              prompt: 'गज — षष्ठी, बहुवचनम्', sa: '++गजानाम्++', english: 'of the elephants',
              steps: ['षष्ठी plural ends in !!-आनाम्!!.', 'गज has no र्, ऋ or ष्, so न् does not change.'],
            },
            {
              prompt: 'नर — द्वितीया, बहुवचनम्', sa: '++नरान्++', english: 'the men (as the object)',
              steps: ['द्वितीया plural ends in !!-आन्!!.', 'नर has a र्, but a न् at the end of a word never becomes ण्.'],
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
              title: 'Forgetting ण',
              explanation: 'Check the stem for र्, ऋ or ष् whenever the ending contains न.',
              examples: [{ wrongSa: 'गजः नरेन सह गच्छति', sa: 'गजः ++नरेण++ सह ==गच्छति==।', english: 'The elephant goes with the man.' }],
            },
            {
              title: 'Using -आभिः for the plural "with"',
              explanation: 'The masculine ending is -ऐः. The ending -आभिः belongs to feminine nouns.',
              examples: [{ wrongSa: 'रामः बालकाभिः सह गच्छति', sa: 'रामः ++बालकैः++ सह ==गच्छति==।', english: 'Rama goes with the boys.' }],
            },
            {
              title: 'Keeping the visarga when calling someone',
              explanation: 'सम्बोधनम् singular is the bare stem.',
              examples: [{ wrongSa: 'हे बालकः, त्वम् पठसि', sa: 'हे ++बालक++, त्वम् ==पठसि==।', english: 'O boy, you are reading.' }],
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'राम is the model for masculine nouns whose stem ends in अ.',
    'Singular: ++रामः++, ++रामम्++, ++रामेण++, ++रामाय++, ++रामात्++, ++रामस्य++, ++रामे++, हे ++राम++.',
    'The dual has only three forms: ++रामौ++, ++रामाभ्याम्++, ++रामयोः++.',
    'An earlier र्, ऋ or ष् turns न् into ण् (++रामेण++, ++रामाणाम्++), but not at the end of a word (++रामान्++).',
  ],
}
