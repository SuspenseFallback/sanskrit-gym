// Lesson 3 — लङ् लकारः (past tense).

export default {
  intro: 'लङ् is the past tense most learners meet first. It reuses the present stem from लट्, adds the past marker अ in front, and uses a shorter set of endings.',
  sections: [
    {
      id: 'usage',
      title: 'When to use लङ्',
      blocks: [
        { type: 'text', text: 'Use लङ् for an action in the past:' },
        {
          type: 'examples',
          label: 'लङ् examples',
          items: [
            { sa: 'रामः ह्यः ++वनम्++ ==अगच्छत्==।', english: 'Rama went to the forest yesterday.' },
            { subject: 'बालकाः', person: 'prathama', number: 'plural', dhatu: 'क्रीड्', lakara: 'lan', english: 'The boys played.' },
            { subject: 'अहम्', middle: 'पुस्तकम्', person: 'uttama', number: 'singular', dhatu: 'पठ्', lakara: 'lan', english: 'I read a book.' },
          ],
        },
        {
          type: 'callout',
          tone: 'advanced',
          title: 'Which past?',
          text: 'Traditional grammar uses लङ् for a past event **not of today** (अनद्यतन भूत). Sanskrit has two other past tenses, लिट् (the remote past) and लुङ्, and often uses the past participle instead (रामः वनम् गतः, "Rama has gone to the forest"). For beginners, लङ् is the standard past.',
        },
      ],
    },
    {
      id: 'structure',
      title: 'How लङ् is built',
      blocks: [
        { type: 'text', text: 'A लङ् form has three parts: the **augment अ**, the **present stem**, and a **past ending**.' },
        {
          type: 'flow',
          steps: [
            { label: 'Root', text: 'पठ्' },
            { label: 'Present stem', text: 'पठ' },
            { label: 'अ + stem', text: 'अपठ' },
            { label: '+ ending', text: 'अपठ + !!त्!!' },
            { label: 'Verb form', text: 'अपठत्' },
          ],
        },
        { type: 'text', text: 'Because लङ् starts from the present stem, the special stems carry over: गम् → ==अगच्छत्==, दृश् → ==अपश्यत्==, स्था → ==अतिष्ठत्==, पा → ==अपिबत्==. Class changes carry over too: कथ् → ==अकथयत्==, क्री → ==अक्रीणात्==.' },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Roots that begin with a vowel',
          text: 'Before a vowel the augment is **आ**, not अ, and it merges with that vowel: आ + इ → **ऐ**, आ + उ → **औ**, आ + अ → **आ**. So इष् (present ==इच्छति==) has the past ==ऐच्छत्==, never "अइच्छत्".',
        },
        {
          type: 'callout',
          tone: 'advanced',
          title: 'Verbs with a prefix',
          text: 'With a prefixed verb, the अ goes between the prefix and the stem: आ + अ + गच्छत् → **आगच्छत्** ("he came"). The notes only use unprefixed verbs.',
        },
      ],
    },
    {
      id: 'endings',
      title: 'The endings',
      blocks: [
        { type: 'endings', lakara: 'lan', sample: 'पठ्' },
        { type: 'text', text: 'The ending -स् is always written as a visarga (ः): अपठ + स् → ==अपठः==. As in लट्, the stem\'s अ merges with the अ of -अन् and -अम्, and becomes आ before -व and -म.' },
        { type: 'text', text: 'Compare them with the present: most past endings are shortened versions of the लट् endings.' },
        {
          type: 'table',
          head: ['', 'लट्', 'लङ्'],
          rows: [
            ['he / she', '==पठति== (!!-ति!!)', '==अपठत्== (!!-त्!!)'],
            ['they', '==पठन्ति== (!!-अन्ति!!)', '==अपठन्== (!!-अन्!!)'],
            ['you (one)', '==पठसि== (!!-सि!!)', '==अपठः== (!!-स्!! → ः)'],
            ['I', '==पठामि== (!!-मि!!)', '==अपठम्== (!!-अम्!!)'],
            ['we', '==पठामः== (!!-मः!!)', '==अपठाम== (!!-म!!)'],
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'One stroke changes the meaning',
          text: '==अपठत्== (with ्) means "he read"; ==अपठत== (no ्) means "you (all) read". Always check the final letter.',
        },
      ],
    },
    {
      id: 'tables',
      title: 'Complete tables',
      blocks: [
        { type: 'text', text: 'Choose any of the nineteen verbs from practice. Every अ-stem verb follows the same pattern; only कृ and क्री are built differently, and इष् shows the augment before a vowel.' },
        { type: 'verbTables', lakara: 'lan' },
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
              subject: 'वयम्', dhatu: 'गम्', person: 'uttama', number: 'plural', lakara: 'lan', english: 'We went.',
              steps: ['वयम् is उत्तमपुरुषः, बहुवचनम्.', 'गम् uses the present stem गच्छ.', 'Add the augment: अगच्छ.', 'The उत्तम बहुवचन ending is -म, and अ becomes आ before म.'],
            },
            {
              subject: 'युवाम्', dhatu: 'कृ', person: 'madhyama', number: 'dual', lakara: 'lan', english: 'You two did.',
              steps: ['युवाम् is मध्यमपुरुषः, द्विवचनम्.', 'कृ is irregular: outside the singular it uses कुरु.', 'Add the augment: अकुरु.', 'The मध्यम द्विवचन ending is -तम्.'],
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
              title: 'Forgetting the augment अ',
              explanation: 'Every लङ् form begins with the augment: अ, or आ merged into a first vowel (==ऐच्छत्==).',
              examples: [{ wrong: 'पठत्', subject: 'सः', person: 'prathama', number: 'singular', dhatu: 'पठ्', lakara: 'lan', english: 'He read.' }],
            },
            {
              title: 'Using present endings in the past',
              explanation: 'The past third-person plural ends in -न्, not -न्ति.',
              examples: [{ wrong: 'अगच्छन्ति', subject: 'ते', person: 'prathama', number: 'plural', dhatu: 'गम्', lakara: 'lan', english: 'They went.' }],
            },
            {
              title: 'Building from the root instead of the stem',
              explanation: 'लङ् uses the present stem, so the special stems apply.',
              examples: [{ wrong: 'अदृशत्', subject: 'सा', person: 'prathama', number: 'singular', dhatu: 'दृश्', lakara: 'lan', english: 'She saw.' }],
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'लङ् is the basic past tense: अ + present stem + past ending. Before a vowel the augment is आ: ऐच्छत्.',
    'Endings: -त् -ताम् -अन् · -स् (written ः) -तम् -त · -अम् -व -म.',
    'Special present stems carry over: अगच्छत्, अपश्यत्, अतिष्ठत्, अपिबत्.',
    'कृ: अकरोत्, अकुरुताम्, अकुर्वन् … अकरवम्, अकुर्व, अकुर्म.',
    'Watch the final letter: अपठत् (he read) vs अपठत (you all read).',
  ],
}
