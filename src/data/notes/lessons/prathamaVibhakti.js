// Lesson 7 — प्रथमा विभक्तिः (nominative case).
import { genderExamples, nominativeEndingRows, sameVerbAcrossGenders } from '../latLakaraNotes.js'

export default {
  intro: 'The nominative (प्रथमा) is the case of the subject: the form you have used in every practice question so far. This lesson sets out its endings for the three most common noun types.',
  sections: [
    {
      id: 'purpose',
      title: 'What the nominative does',
      blocks: [
        { type: 'list', items: [
          '**The subject** of an active sentence: ++बालकः++ ==पठति== — "the boy reads".',
          '**What the subject is**, when a sentence says "X is Y": रामः बालकः — "Rama is a boy". Sanskrit usually leaves out "is".',
          '**The dictionary-style name** of a thing: words are quoted in the nominative.',
        ] },
        { type: 'text', text: 'A nominative subject decides the verb\'s person (always प्रथमपुरुषः for a noun) and number.' },
      ],
    },
    {
      id: 'endings',
      title: 'Endings by gender',
      blocks: [
        {
          type: 'table',
          head: ['Noun type', 'एकवचनम्', 'द्विवचनम्', 'बहुवचनम्'],
          rows: nominativeEndingRows.map((row) => [row.type, ...row.forms.map((form, index) => `++${form}++ (!!${row.endings[index]}!!)`)]),
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Look-alike endings',
          items: [
            '-ए is dual for both feminine and neuter: ++बालिके++, ++फले++.',
            '-आः is plural for both masculine and feminine: ++बालकाः++, ++बालिकाः++. ++छात्राः++ can be either.',
            'Only the visarga separates feminine singular ++बालिका++ from plural ++बालिकाः++.',
          ],
        },
        {
          type: 'callout',
          title: 'Neuter plural -आनि or -आणि',
          text: 'An earlier र, ऋ or ष in the word can turn न into ण: ++फलानि++ but ++पुष्पाणि++, ++गृहाणि++, ++पत्राणि++. Some sounds in between block the change, so check each noun.',
        },
      ],
    },
    {
      id: 'tables',
      title: 'Nouns used in verb practice',
      blocks: [
        { type: 'text', text: 'Names (रामः, सीता, रमा) and the mass noun जलम् are shown in the singular only.' },
        { type: 'nominativeTable' },
      ],
    },
    {
      id: 'examples',
      title: 'Nominative subjects in sentences',
      blocks: [
        { type: 'examples', label: 'Feminine and neuter subjects', items: genderExamples },
        { type: 'examples', label: 'Same number, three genders', items: sameVerbAcrossGenders },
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
              subject: 'कन्ये', dhatu: 'नृत्', person: 'prathama', number: 'dual', english: 'Two girls dance.',
              steps: ['कन्ये ends in -ए.', 'कन्या is a feminine आ-noun, so -ए is the dual (not a singular).', 'A noun is प्रथमपुरुषः: प्रथम द्विवचन → -तः.'],
            },
            {
              subject: 'पुष्पाणि', dhatu: 'पत्', person: 'prathama', number: 'plural', english: 'Flowers fall.',
              steps: ['पुष्पाणि ends in -आणि.', 'पुष्प is neuter; -आनि/-आणि is the neuter plural.', 'प्रथम बहुवचन → -अन्ति.'],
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
              title: 'Reading -ए as singular',
              explanation: 'In the nominative of आ-nouns and neuter अ-nouns, -ए marks the dual.',
              examples: [{ wrong: 'पठति', subject: 'बालिके', person: 'prathama', number: 'dual', dhatu: 'पठ्', english: 'Two girls read.' }],
            },
            {
              title: 'Reading -अम् as plural',
              explanation: 'फलम् is singular; the neuter plural ends in -आनि.',
              examples: [{ wrong: 'पतन्ति', subject: 'फलम्', person: 'prathama', number: 'singular', dhatu: 'पत्', english: 'The fruit falls.' }],
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'प्रथमा marks the subject (and what the subject "is").',
    'Masculine -अः -औ -आः · feminine -आ -ए -आः · neuter -अम् -ए -आनि.',
    'Watch the look-alikes: -ए (dual) and -आः (masculine or feminine plural).',
    'Every nominative noun subject takes a प्रथमपुरुष verb.',
  ],
}
