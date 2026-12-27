// Lesson 6 — Introduction to Sanskrit nouns.
import { cases } from '../../nouns/declensions.js'

export default {
  intro: 'Sanskrit nouns change their endings to show how they are used in a sentence. This lesson introduces the three things every noun form expresses: gender, number and case.',
  sections: [
    {
      id: 'noun',
      title: 'What is a noun?',
      blocks: [
        { type: 'text', text: 'A noun names a person, animal, place, thing or idea: boy, elephant, forest, book, knowledge.' },
        { type: 'text', text: 'Every Sanskrit noun has a **stem** (प्रातिपदिकम्), such as बालक "boy". Like a verb root, the stem is not used on its own: it takes an ending, and the ending shows the noun\'s number and its role in the sentence.' },
        {
          type: 'table',
          head: ['Form', 'Ending as written', 'Meaning'],
          rows: [
            ['++बालकः++', '!!-ः!!', 'the boy (doing the action)'],
            ['++बालकम्++', '!!-म्!!', 'the boy (receiving the action)'],
            ['++बालकेन++', '!!-एन!!', 'by / with the boy'],
          ],
        },
      ],
    },
    {
      id: 'gender',
      title: 'Three genders',
      blocks: [
        { type: 'text', text: 'Every noun belongs to one gender (लिङ्गम्). It is a grammatical class, not always related to sex.' },
        {
          type: 'table',
          head: ['लिङ्गम्', 'English', 'Example'],
          rows: [
            ['पुंलिङ्गम्', 'masculine', '++बालकः++ — boy'],
            ['स्त्रीलिङ्गम्', 'feminine', '++बालिका++ — girl'],
            ['नपुंसकलिङ्गम्', 'neuter', '++फलम्++ — fruit'],
          ],
        },
        { type: 'text', text: 'More in [Lesson 19 (gender)](lesson:gender).' },
      ],
    },
    {
      id: 'number',
      title: 'Three numbers',
      blocks: [
        { type: 'text', text: 'Nouns, like verbs, have three numbers:' },
        {
          type: 'table',
          head: ['वचनम्', 'How many', 'Example'],
          rows: [
            ['एकवचनम्', 'one', '++बालकः++ — a boy'],
            ['द्विवचनम्', 'exactly two', '++बालकौ++ — two boys'],
            ['बहुवचनम्', 'three or more', '++बालकाः++ — boys'],
          ],
        },
        { type: 'text', text: 'More in [Lesson 20 (number)](lesson:number).' },
      ],
    },
    {
      id: 'declension',
      title: 'Declension: the eight विभक्तयः',
      blocks: [
        { type: 'text', text: 'The **case** (विभक्तिः) shows a noun\'s role: subject, object, instrument, and so on. English uses word order and words like "with" or "from"; Sanskrit uses endings.' },
        {
          type: 'table',
          head: ['विभक्तिः', 'English name', 'Main role'],
          rows: cases.map((caseInfo) => [caseInfo.label, caseInfo.english, caseInfo.role]),
        },
        { type: 'text', text: '8 cases × 3 numbers = **24 forms** for each noun. The full set of a noun\'s forms is its **declension** (शब्दरूपम्).' },
        {
          type: 'callout',
          tone: 'advanced',
          title: 'Is सम्बोधनम् a separate case?',
          text: 'Pāṇini treats the vocative as a special use of प्रथमा, which is why there are traditionally seven विभक्तयः. Most textbooks list सम्बोधनम् separately as an eighth because its forms differ.',
        },
      ],
    },
    {
      id: 'types',
      title: 'Noun types',
      blocks: [
        { type: 'text', text: 'Nouns are grouped by the last sound of their stem and their gender. Each group follows a **model noun**, so learning one declension teaches many words:' },
        {
          type: 'table',
          head: ['Type', 'Model', 'Others like it'],
          rows: [
            ['अकारान्त पुंलिङ्गम्', 'बालक', 'राम, छात्र, शिक्षक, गज, अश्व, देव'],
            ['इकारान्त पुंलिङ्गम्', 'हरि', 'मुनि, कवि, ऋषि, अग्नि, गिरि'],
            ['उकारान्त पुंलिङ्गम्', 'गुरु', 'साधु, शिशु, वायु, शत्रु, तरु'],
            ['आकारान्त स्त्रीलिङ्गम्', 'बालिका', 'सीता, रमा, लता, माला, कन्या'],
            ['ईकारान्त स्त्रीलिङ्गम्', 'नदी', 'देवी, जननी, नारी, नगरी, पृथिवी'],
            ['इकारान्त स्त्रीलिङ्गम्', 'मति', 'भूमि, शक्ति, भक्ति, कीर्ति, रात्रि'],
            ['अकारान्त नपुंसकलिङ्गम्', 'फल', 'पुस्तक, गृह, जल, पुष्प, वन, पत्र'],
            ['उकारान्त नपुंसकलिङ्गम्', 'मधु', 'वस्तु, अश्रु, जानु, दारु, तालु'],
          ],
        },
        { type: 'text', text: 'These eight types cover every noun in practice, and each has its own lesson: [Lesson 9](lesson:akaranta-pumlinga) (राम), [Lesson 10](lesson:akaranta-strilinga) (रमा), [Lesson 11](lesson:akaranta-napumsakalinga) (फल), [Lesson 12](lesson:ikaranta-pumlinga) (हरि), [Lesson 13](lesson:ukaranta-pumlinga) (गुरु), [Lesson 14](lesson:iikaranta-strilinga) (नदी), [Lesson 15](lesson:ikaranta-strilinga) (मति) and [Lesson 16](lesson:ukaranta-napumsakalinga) (मधु). The nominative is in [Lesson 7](lesson:prathama-vibhakti), and all eight cases are in [Lesson 8](lesson:eight-cases).' },
      ],
    },
  ],
  summary: [
    'A noun has a stem plus an ending; the ending shows number and case.',
    'Three genders: masculine, feminine, neuter. Three numbers, including the dual.',
    'Eight cases (विभक्तयः) give 24 forms per noun.',
    'Nouns follow model declensions by stem type and gender.',
  ],
}
