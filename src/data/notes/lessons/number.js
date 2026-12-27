// Lesson 20 — वचनम् (grammatical number).
import { agreementExamples, commonMistakes, dualPronounExamples, numberExamples } from '../latLakaraNotes.js'

export default {
  intro: 'Sanskrit counts in three grammatical numbers: one, two, and three or more. Nouns, pronouns and verbs all change with number, and they must agree.',
  sections: [
    {
      id: 'three',
      title: 'Three numbers',
      blocks: [
        {
          type: 'table',
          head: ['वचनम्', 'English', 'How many'],
          rows: [
            ['एकवचनम्', 'singular', 'one'],
            ['द्विवचनम्', 'dual', 'exactly two'],
            ['बहुवचनम्', 'plural', 'three or more'],
          ],
        },
        { type: 'callout', tone: 'warning', title: 'The dual is not optional', text: 'English uses the plural for two. In Sanskrit, two is always dual, and the plural only starts at three.' },
      ],
    },
    {
      id: 'what-changes',
      title: 'What changes with number',
      blocks: [
        {
          type: 'table',
          head: ['', 'एकवचनम्', 'द्विवचनम्', 'बहुवचनम्'],
          rows: [
            ['Noun (m.)', '++बालकः++', '++बालकौ++', '++बालकाः++'],
            ['Noun (f.)', '++बालिका++', '++बालिके++', '++बालिकाः++'],
            ['Noun (n.)', '++फलम्++', '++फले++', '++फलानि++'],
            ['Pronoun', '++अहम्++', '++आवाम्++', '++वयम्++'],
            ['Verb', '==पठति==', '==पठतः==', '==पठन्ति=='],
          ],
        },
      ],
    },
    {
      id: 'agreement',
      title: 'Subject–verb agreement',
      blocks: [
        { type: 'text', text: 'The verb takes the number of its subject:' },
        { type: 'examples', label: 'Number agreement', items: numberExamples },
        { type: 'examples', label: 'Agreement with a name', items: agreementExamples },
        { type: 'heading', text: 'Subjects joined by च ("and")' },
        { type: 'text', text: 'Count the people or things: two singular subjects joined by च take the dual, and three take the plural.' },
        { type: 'examples', label: 'Duals', items: dualPronounExamples },
        { type: 'examples', label: 'Three subjects', items: [{ sa: 'रामः सीता लक्ष्मणः च ==गच्छन्ति==।', english: 'Rama, Sita and Lakshmana go.' }] },
      ],
    },
    {
      id: 'plural-only',
      title: 'Words that are normally plural',
      blocks: [
        {
          type: 'callout',
          tone: 'advanced',
          title: 'Grammatically plural, meaning singular',
          items: ['दाराः "wife" (masculine, always plural).', 'प्राणाः "life" (masculine; plural in this sense, while the singular प्राणः is "breath").', 'आपः "water" (feminine, normally plural; the singular जलम् is a different word).'],
        },
      ],
    },
    {
      id: 'mistakes',
      title: 'Common mistakes',
      blocks: [{ type: 'mistakes', groups: commonMistakes.filter(({ id }) => id === 'dual' || id === 'number') }],
    },
  ],
  summary: [
    'एकवचनम् (one), द्विवचनम् (exactly two), बहुवचनम् (three or more).',
    'Nouns, pronouns and verbs all change with number.',
    'The verb agrees with the number of its subject; two singular subjects joined by च take the dual.',
  ],
}
