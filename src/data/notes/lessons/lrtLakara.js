// Lesson 4 — लृट् लकारः (simple future).

export default {
  intro: 'लृट् is the simple future. Its endings are exactly the लट् endings you already know; what is new is the future stem, which is built from the root itself.',
  sections: [
    {
      id: 'usage',
      title: 'When to use लृट्',
      blocks: [
        { type: 'text', text: 'Use लृट् for something that will happen:' },
        {
          type: 'examples',
          label: 'लृट् examples',
          items: [
            { subject: 'अहम्', middle: 'श्वः', person: 'uttama', number: 'singular', dhatu: 'गम्', lakara: 'lrt', english: 'I will go tomorrow.' },
            { subject: 'छात्राः', middle: 'पुस्तकम्', person: 'prathama', number: 'plural', dhatu: 'पठ्', lakara: 'lrt', english: 'The students will read a book.' },
            { subject: 'सीता', middle: 'जलम्', person: 'prathama', number: 'singular', dhatu: 'पा', lakara: 'lrt', english: 'Sita will drink water.' },
          ],
        },
        {
          type: 'callout',
          tone: 'advanced',
          title: 'Which future?',
          text: 'Traditional grammar has a second future, लुट्, for events **not of today** (अनद्यतन भविष्यत्), so a strict style would use it with श्वः, "tomorrow". लृट् is the general future and by far the more common one.',
        },
      ],
    },
    {
      id: 'structure',
      title: 'How लृट् is built',
      blocks: [
        { type: 'text', text: 'Future stem = **root** + **स्य** (often with a connecting इ: **इष्य**). Then add the लट् endings.' },
        {
          type: 'flow',
          steps: [
            { label: 'Root', text: 'पठ्' },
            { label: '+ इष्य', text: 'पठिष्य' },
            { label: '+ ending', text: 'पठिष्य + !!ति!!' },
            { label: 'Verb form', text: 'पठिष्यति' },
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Built on the root, not the present stem',
          text: 'The special present stems do **not** carry over: गम् → ==गमिष्यति== (not गच्छ-), पा → ==पास्यति== (not पिब-), स्था → ==स्थास्यति== (not तिष्ठ-), दृश् → ==द्रक्ष्यति== (not पश्य-).',
        },
        { type: 'text', text: 'The root vowel is often strengthened: लिख् → ==लेखिष्यति==, कृ → ==करिष्यति==, नृत् → ==नर्तिष्यति==.' },
      ],
    },
    {
      id: 'it',
      title: 'With or without इ',
      blocks: [
        { type: 'text', text: 'Whether a root takes the connecting इ is a fixed property of that root, so it has to be learnt with the verb. Among the practice verbs:' },
        {
          type: 'table',
          head: ['Group', 'Roots', 'Example'],
          rows: [
            ['With इ (-इष्य-)', 'पठ्, लिख्, गम्, खाद्, क्रीड्, वद्, हस्, धाव्, कृ, पत्, इष्, कथ्', '==वदिष्यति=='],
            ['No इ (-स्य- / -ष्य-)', 'पा, पच्, नम्, दृश्, स्था, क्री', '==पास्यति=='],
            ['Either', 'नृत्', '==नर्तिष्यति== or ==नर्त्स्यति=='],
          ],
        },
        {
          type: 'callout',
          title: 'Sound changes before स्य',
          items: [
            'पच् → ==पक्ष्यति==: च् becomes क्, and क् + स becomes क्ष.',
            'दृश् → ==द्रक्ष्यति==: the root becomes द्रश्, and श् + स becomes क्ष.',
            'नम् → ==नंस्यति==: म् becomes the anusvāra ं before स.',
            'क्री → ==क्रेष्यति==: ई is strengthened to ए, and स becomes ष after ए.',
          ],
        },
        {
          type: 'callout',
          tone: 'advanced',
          title: 'Why गम् and कृ take इ',
          text: 'Both roots normally take no इ, but specific rules add it in this future: for गम् in परस्मैपद forms (Pāṇini 7.2.58), and for roots ending in ऋ such as कृ (7.2.70). For नृत्, 7.2.57 makes the इ optional.',
        },
      ],
    },
    {
      id: 'endings',
      title: 'The endings',
      blocks: [
        { type: 'text', text: 'The same nine endings as लट्, with the same lengthening to आ before म and व:' },
        { type: 'endings', lakara: 'lrt', sample: 'पठ्' },
      ],
    },
    {
      id: 'tables',
      title: 'Complete tables',
      blocks: [
        { type: 'text', text: 'Choose a verb, or filter by whether the root takes इ. नृत् lists both correct forms.' },
        { type: 'verbTables', lakara: 'lrt' },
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
              subject: 'यूयम्', dhatu: 'दृश्', person: 'madhyama', number: 'plural', lakara: 'lrt', english: 'You (all) will see.',
              steps: ['यूयम् is मध्यमपुरुषः, बहुवचनम्.', 'Start from the root दृश्, not the present stem पश्य.', 'दृश् takes no इ; its future stem is द्रक्ष्य.', 'The मध्यम बहुवचन ending is -थ.'],
            },
            {
              subject: 'आवाम्', dhatu: 'कृ', person: 'uttama', number: 'dual', lakara: 'lrt', english: 'We two will do.',
              steps: ['आवाम् is उत्तमपुरुषः, द्विवचनम्.', 'कृ strengthens to कर् and takes इ: करिष्य.', 'The उत्तम द्विवचन ending is -वः, and अ becomes आ before व.'],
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
              title: 'Using the present stem',
              explanation: 'The future starts from the root.',
              examples: [
                { wrong: 'गच्छिष्यति', subject: 'सः', person: 'prathama', number: 'singular', dhatu: 'गम्', lakara: 'lrt', english: 'He will go.' },
                { wrong: 'तिष्ठिष्यन्ति', subject: 'ते', person: 'prathama', number: 'plural', dhatu: 'स्था', lakara: 'lrt', english: 'They will stand.' },
              ],
            },
            {
              title: 'Forgetting to strengthen the vowel',
              examples: [{ wrong: 'नृतिष्यति', subject: 'बालिका', person: 'prathama', number: 'singular', dhatu: 'नृत्', lakara: 'lrt', english: 'The girl will dance.' }],
            },
            {
              title: 'Adding इ to a root that takes none',
              examples: [{ wrong: 'पचिष्यति', subject: 'सा', person: 'prathama', number: 'singular', dhatu: 'पच्', lakara: 'lrt', english: 'She will cook.' }],
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'लृट् = root + (इ)ष्य/स्य + the लट् endings.',
    'It starts from the root, so गम् → गमिष्यति and पा → पास्यति.',
    'Some roots take इ, some do not, and a few (नृत्) allow both: learn this with each root.',
    'Watch the sound changes: पक्ष्यति, द्रक्ष्यति, नंस्यति, क्रेष्यति.',
  ],
}
