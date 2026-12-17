// Lesson 12 — Personal pronouns (nominative).

export default {
  intro: 'Pronouns stand in for nouns: "I", "you", "he", "she", "it". This lesson covers their nominative forms and how they pair with verbs.',
  sections: [
    {
      id: 'forms',
      title: 'The nominative forms',
      blocks: [
        { type: 'text', text: 'Sanskrit has three pronoun stems for these meanings: **अस्मद्** (I/we), **युष्मद्** (you) and **तद्** (he/she/it/they, literally "that").' },
        {
          type: 'table',
          head: ['Stem', 'पुरुषः', 'एकवचनम्', 'द्विवचनम्', 'बहुवचनम्'],
          rows: [
            ['अस्मद् (I, we)', 'उत्तमः', '++अहम्++', '++आवाम्++', '++वयम्++'],
            ['युष्मद् (you)', 'मध्यमः', '++त्वम्++', '++युवाम्++', '++यूयम्++'],
            ['तद् (masculine)', 'प्रथमः', '++सः++', '++तौ++', '++ते++'],
            ['तद् (feminine)', 'प्रथमः', '++सा++', '++ते++', '++ताः++'],
            ['तद् (neuter)', 'प्रथमः', '++तत्++', '++ते++', '++तानि++'],
          ],
        },
        { type: 'callout', title: 'No gender for "I" and "you"', text: 'अस्मद् and युष्मद् have one set of forms for all genders: अहम् is "I" whether the speaker is a man or a woman. Only तद् changes with gender.' },
      ],
    },
    {
      id: 'with-verbs',
      title: 'Pronouns with verbs',
      blocks: [
        { type: 'examples', label: 'First and second person', items: [
          { subject: 'अहम्', person: 'uttama', number: 'singular', dhatu: 'पठ्', english: 'I read.' },
          { subject: 'आवाम्', person: 'uttama', number: 'dual', dhatu: 'गम्', english: 'We two go.' },
          { subject: 'वयम्', person: 'uttama', number: 'plural', dhatu: 'नम्', english: 'We bow.' },
          { subject: 'त्वम्', person: 'madhyama', number: 'singular', dhatu: 'लिख्', english: 'You write.' },
          { subject: 'युवाम्', person: 'madhyama', number: 'dual', dhatu: 'क्रीड्', english: 'You two play.' },
          { subject: 'यूयम्', person: 'madhyama', number: 'plural', dhatu: 'हस्', english: 'You (all) laugh.' },
        ] },
        { type: 'examples', label: 'Third person', items: [
          { subject: 'सः', person: 'prathama', number: 'singular', dhatu: 'धाव्', english: 'He runs.' },
          { subject: 'सा', person: 'prathama', number: 'singular', dhatu: 'पठ्', english: 'She reads.' },
          { subject: 'ताः', person: 'prathama', number: 'plural', dhatu: 'वद्', english: 'They (women) speak.' },
          { sa: '++तत्++ ==पतति==।', english: 'It falls.' },
          { sa: '++तानि++ पुष्पाणि ==पतन्ति==।', english: 'Those flowers fall.' },
        ] },
      ],
    },
    {
      id: 'te',
      title: 'Three meanings of ते',
      blocks: [
        { type: 'text', text: '++ते++ is the masculine plural, the feminine dual and the neuter dual. A plural verb means the masculine plural; with a dual verb, the noun beside it or the context shows whether it is feminine or neuter:' },
        { type: 'examples', label: 'ते', items: [
          { sa: '++ते++ ==पठन्ति==।', english: 'They (three or more men) read.' },
          { sa: '++ते++ बालिके ==पठतः==।', english: 'Those two girls read.' },
          { sa: '++ते++ फले ==पततः==।', english: 'Those two fruits fall.' },
        ] },
      ],
    },
    {
      id: 'that',
      title: 'तद् also means "that"',
      blocks: [
        { type: 'text', text: 'Placed next to a noun, तद् means "that", and it matches the noun\'s gender and number:' },
        { type: 'examples', label: 'तद् as "that"', items: [
          { sa: '++सः++ बालकः ==पठति==।', english: 'That boy reads.' },
          { sa: '++सा++ बालिका ==लिखति==।', english: 'That girl writes.' },
          { sa: '++तत्++ फलम् ==पतति==।', english: 'That fruit falls.' },
        ] },
      ],
    },
    {
      id: 'notes',
      title: 'Two things to know',
      blocks: [
        {
          type: 'callout',
          title: 'Polite "you" takes the third person',
          text: 'The respectful pronoun भवान् (m.) / भवती (f.), "you, sir / madam", takes a प्रथमपुरुष verb: भवान् ==पठति== — "you read". See [Lesson 16](lesson:person).',
        },
        {
          type: 'callout',
          tone: 'advanced',
          title: 'सः before a consonant',
          text: 'In continuous text, सः loses its visarga before a consonant: स पठति. These notes write words separately, so you will see सः पठति here and स पठति in many books. Both are the same sentence.',
        },
      ],
    },
  ],
  summary: [
    'अस्मद्: अहम् आवाम् वयम् · युष्मद्: त्वम् युवाम् यूयम्, with no gender.',
    'तद्: सः तौ ते (m.) · सा ते ताः (f.) · तत् ते तानि (n.).',
    'ते has three meanings; a plural verb means "they" (m.), a dual verb means "those two" (f. or n.).',
    'तद् also means "that"; भवान् ("you, sir") takes a third-person verb.',
  ],
}
