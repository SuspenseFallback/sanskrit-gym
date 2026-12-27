// Lesson 19 — लिङ्गम् (grammatical gender).
import { sameVerbAcrossGenders } from '../latLakaraNotes.js'

export default {
  intro: 'Every Sanskrit noun has a grammatical gender. This lesson explains what gender means grammatically, how to recognise it from a word\'s form, and where the patterns break.',
  sections: [
    {
      id: 'grammatical',
      title: 'Grammatical, not natural, gender',
      blocks: [
        { type: 'text', text: 'Gender is a grammatical class that decides which endings a noun takes. For people it usually matches sex, but for things it is simply a property of the word.' },
        {
          type: 'table',
          head: ['Word', 'Gender', 'Meaning'],
          rows: [
            ['दाराः', 'पुंलिङ्गम् (always plural)', 'wife'],
            ['भार्या', 'स्त्रीलिङ्गम्', 'wife'],
            ['कलत्रम्', 'नपुंसकलिङ्गम्', 'wife'],
          ],
          caption: 'Three words for "wife", one in each gender',
        },
        { type: 'text', text: 'Likewise मित्रम् ("friend") is neuter, while मित्रः is a masculine word meaning "the sun".' },
      ],
    },
    {
      id: 'patterns',
      title: 'Recognising gender from the form',
      blocks: [
        { type: 'text', text: 'The nominative singular is the best clue:' },
        {
          type: 'table',
          head: ['Nominative singular ends in', 'Usually', 'Example'],
          rows: [
            ['-अः', 'पुंलिङ्गम्', '++बालकः++, ++गजः++'],
            ['-अम्', 'नपुंसकलिङ्गम्', '++फलम्++, ++पुस्तकम्++'],
            ['-आ', 'स्त्रीलिङ्गम्', '++बालिका++, ++माला++'],
            ['-ई', 'स्त्रीलिङ्गम्', 'नदी (river)'],
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Exceptions',
          items: [
            'पिता ("father") and राजा ("king") end in -आ but are masculine: they come from the stems पितृ and राजन्.',
            'मनः ("mind") ends in -ः but is neuter: its stem is मनस्.',
            'देवता ("deity") is feminine, even though देवः ("god") is masculine.',
          ],
        },
        { type: 'text', text: 'Dictionaries mark the gender of every noun (m., f., n.): learn it together with the word.' },
      ],
    },
    {
      id: 'agreement',
      title: 'What gender affects',
      blocks: [
        { type: 'text', text: 'Gender decides the noun\'s endings, and words that describe a noun take its gender: ++सः++ बालकः, ++सा++ बालिका, ++तत्++ फलम्.' },
        { type: 'callout', title: 'Gender does not change the verb', text: 'A लट् verb shows only person and number. Two boys, two girls and two fruits all take the same dual:', examples: sameVerbAcrossGenders },
      ],
    },
  ],
  summary: [
    'Gender is a grammatical class; for things it is a property of the word.',
    'Typical endings: -अः masculine, -अम् neuter, -आ and -ई feminine.',
    'Exceptions exist (पिता, राजा, मनः, देवता), so learn the gender with each noun.',
    'Pronouns and describing words follow the noun\'s gender; the verb does not.',
  ],
}
