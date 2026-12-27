// Lesson 8 — The eight विभक्तयः.

export default {
  intro: 'Each of the eight cases gives a noun a different role in the sentence. This lesson shows the main use of each case with an example, and the complete declensions of the three model nouns.',
  sections: [
    {
      id: 'overview',
      title: 'The eight cases at a glance',
      blocks: [
        {
          type: 'table',
          head: ['विभक्तिः', 'Case', 'Main use', 'बालक'],
          rows: [
            ['प्रथमा', 'Nominative', 'the subject', '++बालकः++'],
            ['द्वितीया', 'Accusative', 'the object; where to', '++बालकम्++'],
            ['तृतीया', 'Instrumental', 'with, by means of', '++बालकेन++'],
            ['चतुर्थी', 'Dative', 'to, for', '++बालकाय++'],
            ['पञ्चमी', 'Ablative', 'from', '++बालकात्++'],
            ['षष्ठी', 'Genitive', 'of, \'s', '++बालकस्य++'],
            ['सप्तमी', 'Locative', 'in, on, at', '++बालके++'],
            ['सम्बोधनम्', 'Vocative', 'addressing: "O …!"', 'हे ++बालक++'],
          ],
        },
        {
          type: 'callout',
          tone: 'advanced',
          title: 'Main uses only',
          text: 'Each case has further uses: some verbs and words require a particular case (सह "with" takes तृतीया), and Sanskrit often uses a case where English uses a preposition. The table gives the core meaning to start from.',
        },
      ],
    },
    {
      id: 'in-sentences',
      title: 'Each case in a sentence',
      blocks: [
        { type: 'heading', text: 'प्रथमा — Nominative' },
        { type: 'examples', label: 'प्रथमा', items: [{ sa: '++बालकः++ ==पठति==।', english: 'The boy reads.' }] },
        { type: 'heading', text: 'द्वितीया — Accusative' },
        { type: 'text', text: 'The object of the action, or the place someone goes to.' },
        { type: 'examples', label: 'द्वितीया', items: [
          { sa: 'बालकः ++पुस्तकम्++ ==पठति==।', english: 'The boy reads a book.' },
          { sa: 'रामः ++वनम्++ ==गच्छति==।', english: 'Rama goes to the forest.' },
        ] },
        { type: 'heading', text: 'तृतीया — Instrumental' },
        { type: 'text', text: 'The means or instrument; also the person "together with" whom, using सह.' },
        { type: 'examples', label: 'तृतीया', items: [
          { sa: 'बालकः ++हस्तेन++ ==लिखति==।', english: 'The boy writes with his hand.' },
          { sa: 'रामः ++सीतया++ सह ==गच्छति==।', english: 'Rama goes with Sita.' },
        ] },
        { type: 'heading', text: 'चतुर्थी — Dative' },
        { type: 'text', text: 'The person something is given to, or the purpose of an action.' },
        { type: 'examples', label: 'चतुर्थी', items: [{ sa: 'छात्रः ++ज्ञानाय++ ==पठति==।', english: 'The student studies for (the sake of) knowledge.' }] },
        { type: 'heading', text: 'पञ्चमी — Ablative' },
        { type: 'text', text: 'Movement away from something.' },
        { type: 'examples', label: 'पञ्चमी', items: [{ sa: 'पत्रम् ++वृक्षात्++ ==पतति==।', english: 'A leaf falls from the tree.' }] },
        { type: 'heading', text: 'षष्ठी — Genitive' },
        { type: 'text', text: 'Possession and relationship: English "of" or \'s.' },
        { type: 'examples', label: 'षष्ठी', items: [{ sa: '++बालकस्य++ पुस्तकम् ==पतति==।', english: 'The boy\'s book falls.' }] },
        { type: 'heading', text: 'सप्तमी — Locative' },
        { type: 'text', text: 'Where something is or happens.' },
        { type: 'examples', label: 'सप्तमी', items: [
          { sa: 'बालकाः ++उद्याने++ ==क्रीडन्ति==।', english: 'The boys play in the garden.' },
          { sa: 'गजाः ++वने++ ==तिष्ठन्ति==।', english: 'The elephants stand in the forest.' },
        ] },
        { type: 'heading', text: 'सम्बोधनम् — Vocative' },
        { type: 'text', text: 'Calling or addressing someone, often after हे ("O").' },
        { type: 'examples', label: 'सम्बोधनम्', items: [{ sa: 'हे ++बालक++, त्वम् ==पठसि==।', english: 'O boy, you are reading.' }] },
      ],
    },
    {
      id: 'tables',
      title: 'Complete declensions',
      blocks: [
        { type: 'text', text: 'All 24 forms of each model noun, with राम and रमा to show the change from न to ण. The first table is open; tap the others to expand them.' },
        { type: 'declensions', ids: ['balaka', 'rama', 'balika', 'ramaa', 'phala'] },
        { type: 'text', text: 'Each type has its own lesson with endings, more nouns and examples: [Lesson 9](lesson:akaranta-pumlinga) (masculine), [Lesson 10](lesson:akaranta-strilinga) (feminine) and [Lesson 11](lesson:akaranta-napumsakalinga) (neuter). The lessons after those cover stems in इ, ई and उ: [Lesson 12](lesson:ikaranta-pumlinga) (हरि), [Lesson 13](lesson:ukaranta-pumlinga) (गुरु), [Lesson 14](lesson:iikaranta-strilinga) (नदी), [Lesson 15](lesson:ikaranta-strilinga) (मति) and [Lesson 16](lesson:ukaranta-napumsakalinga) (मधु).' },
        {
          type: 'callout',
          title: 'Patterns that save effort',
          items: [
            'In every declension, तृतीया, चतुर्थी and पञ्चमी share one dual form (++बालकाभ्याम्++), and षष्ठी and सप्तमी share another (++बालकयोः++).',
            'चतुर्थी and पञ्चमी share the plural: ++बालकेभ्यः++.',
            'Neuter nouns use the same form for प्रथमा and द्वितीया (++फलम्++, ++फले++, ++फलानि++), and from तृतीया to सप्तमी they match the masculine.',
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Same spelling, different case',
          items: [
            '++बालके++ is the locative singular of बालक ("in the boy"), but ++बालिके++ is the nominative or accusative dual of बालिका ("two girls"), or its vocative singular ("O girl!").',
            '++फले++ can be nominative/accusative dual or locative singular. Context and the verb decide.',
          ],
        },
      ],
    },
  ],
  summary: [
    'Eight cases: प्रथमा, द्वितीया, तृतीया, चतुर्थी, पञ्चमी, षष्ठी, सप्तमी and सम्बोधनम्.',
    'Main uses: subject · object · with · to/for · from · of · in · O…!',
    'Many forms are shared, so use the verb and the context to tell them apart.',
    'Learn the model nouns बालक, बालिका and फल; the nouns in practice follow them.',
  ],
}
