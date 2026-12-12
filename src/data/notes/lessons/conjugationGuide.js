// Lesson 5 — Verb conjugation practice guide.
import { commonMistakes, nominativeEndingRows } from '../latLakaraNotes.js'

const nominativeRows = nominativeEndingRows.map((row) => [
  row.type,
  ...row.forms.map((form, index) => `++${form}++ (!!${row.endings[index]}!!)`),
])

export default {
  intro: 'A step-by-step method for choosing the right verb form, in any of the three tenses, plus the mistakes learners make most often.',
  sections: [
    {
      id: 'method',
      title: 'The five steps',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Identify the subject.** Who or what is doing the action?',
            '**Find its person.** अहम्/आवाम्/वयम् → उत्तमपुरुषः; त्वम्/युवाम्/यूयम् → मध्यमपुरुषः; everything else, including every noun → प्रथमपुरुषः.',
            '**Find its number.** One, exactly two, or three or more? Read it from the subject\'s ending.',
            '**Identify the root and the tense.** Find the stem that tense uses.',
            '**Add the matching ending.**',
          ],
        },
      ],
    },
    {
      id: 'root',
      title: 'Steps 3 and 4: number, root and stem',
      blocks: [
        { type: 'text', text: 'Practice prompts give the root, but in reading you see the form. Some forms hide their root:' },
        {
          type: 'table',
          head: ['You see', 'Root', 'Why'],
          rows: [
            ['==गच्छति==', 'गम्', 'special present stem गच्छ'],
            ['==पश्यति==', 'दृश्', 'special present stem पश्य'],
            ['==तिष्ठति==', 'स्था', 'special present stem तिष्ठ'],
            ['==पिबति==', 'पा', 'special present stem पिब'],
            ['==इच्छति==', 'इष्', 'special present stem इच्छ'],
            ['==करोति== / ==कुर्वन्ति==', 'कृ', 'irregular'],
            ['==द्रक्ष्यति==', 'दृश्', 'future stem द्रक्ष्य'],
          ],
        },
        { type: 'text', text: 'Read the number from the noun\'s ending:' },
        { type: 'table', head: ['Noun type', 'एकवचनम्', 'द्विवचनम्', 'बहुवचनम्'], rows: nominativeRows },
      ],
    },
    {
      id: 'endings',
      title: 'Step 5: the endings in three tenses',
      blocks: [
        { type: 'text', text: 'The same slot in each tense, using पठ्:' },
        {
          type: 'table',
          head: ['Person, number', 'लट् (present)', 'लङ् (past)', 'लृट् (future)'],
          rows: [
            ['प्रथम, एक', '==पठति==', '==अपठत्==', '==पठिष्यति=='],
            ['प्रथम, द्वि', '==पठतः==', '==अपठताम्==', '==पठिष्यतः=='],
            ['प्रथम, बहु', '==पठन्ति==', '==अपठन्==', '==पठिष्यन्ति=='],
            ['मध्यम, एक', '==पठसि==', '==अपठः==', '==पठिष्यसि=='],
            ['मध्यम, द्वि', '==पठथः==', '==अपठतम्==', '==पठिष्यथः=='],
            ['मध्यम, बहु', '==पठथ==', '==अपठत==', '==पठिष्यथ=='],
            ['उत्तम, एक', '==पठामि==', '==अपठम्==', '==पठिष्यामि=='],
            ['उत्तम, द्वि', '==पठावः==', '==अपठाव==', '==पठिष्यावः=='],
            ['उत्तम, बहु', '==पठामः==', '==अपठाम==', '==पठिष्यामः=='],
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
              subject: 'छात्रे', dhatu: 'पठ्', person: 'prathama', number: 'dual', english: 'The two (female) students read.',
              steps: ['The subject छात्रे is a noun, so प्रथमपुरुषः.', 'छात्रा is a feminine आ-noun; -ए marks the dual.', 'पठ् in the present: stem पठ.', 'प्रथम द्विवचन: -तः.'],
            },
            {
              subject: 'त्वम्', dhatu: 'स्था', person: 'madhyama', number: 'singular', lakara: 'lan', english: 'You stood.',
              steps: ['त्वम् is मध्यमपुरुषः, एकवचनम्.', 'स्था uses the present stem तिष्ठ, and the past adds अ: अतिष्ठ.', 'मध्यम एकवचन in the past: -स्, which becomes ः.'],
            },
            {
              subject: 'गजौ', dhatu: 'पा', person: 'prathama', number: 'dual', lakara: 'lrt', english: 'The two elephants will drink.',
              steps: ['गजौ is a masculine noun ending in -औ: प्रथमपुरुषः, द्विवचनम्.', 'The future starts from the root पा, which takes no इ: पास्य.', 'प्रथम द्विवचन: -तः.'],
            },
          ],
        },
      ],
    },
    {
      id: 'mistakes',
      title: 'Common mistakes',
      blocks: [
        { type: 'mistakes', groups: commonMistakes },
        { type: 'text', text: 'Also note: पठत without a visarga is not a लट् form at all; it is a command ("read!", said to several people). That final ः matters.' },
      ],
    },
  ],
  summary: [
    'Subject → person → number → root and tense → ending.',
    'Every noun is प्रथमपुरुषः; only अस्मद् and युष्मद् forms are उत्तम or मध्यम.',
    'Read the number from the noun\'s ending, and remember the dual.',
    'Present and past share the present stem; the future starts from the root.',
  ],
}
