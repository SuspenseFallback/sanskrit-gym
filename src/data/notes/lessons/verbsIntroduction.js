// Introduction to Sanskrit verbs.
import { introExamples } from '../latLakaraNotes.js'

export default {
  intro: 'Verbs are the heart of a Sanskrit sentence. This lesson introduces the building blocks every later verb lesson uses: roots, tenses, endings, person and number.',
  sections: [
    {
      id: 'dhatu',
      title: 'What is a धातु?',
      blocks: [
        { type: 'text', text: 'A **धातु** (plural **धातवः**) is a verb root: the core of a verb that carries its basic meaning, like "read" inside "reads" and "reading".' },
        { type: 'text', text: 'Dictionaries list verbs by their root, but a bare root is never used in a sentence. It always takes an ending first.' },
        {
          type: 'table',
          head: ['Root', 'Meaning', 'A form in a sentence'],
          rows: [
            ['पठ्', 'to read', '==पठति== — he/she reads'],
            ['गम्', 'to go', '==गच्छति== — he/she goes'],
            ['कृ', 'to do', '==करोति== — he/she does'],
          ],
        },
        { type: 'callout', title: 'The root is not always visible', text: 'गम् appears as गच्छ- in the present tense, and कृ as करो-. [Lesson 4](lesson:lat-lakara) explains these special stems.' },
      ],
    },
    {
      id: 'lakaras',
      title: 'What are लकाराः?',
      blocks: [
        { type: 'text', text: 'Sanskrit names its tenses and moods with short labels that all begin with ल. They are called **लकाराः**, and there are ten of them. The notes cover three:' },
        {
          type: 'table',
          head: ['लकारः', 'Use', 'Example', 'Lesson'],
          rows: [
            ['लट्', 'present', '==पठति== — he reads', '[Lesson 4](lesson:lat-lakara)'],
            ['लङ्', 'past', '==अपठत्== — he read', '[Lesson 5](lesson:lan-lakara)'],
            ['लृट्', 'future', '==पठिष्यति== — he will read', '[Lesson 6](lesson:lrt-lakara)'],
          ],
        },
        {
          type: 'callout',
          tone: 'advanced',
          title: 'The other seven',
          text: 'The full list is लट्, लिट्, लुट्, लृट्, लेट्, लोट्, लङ्, लिङ्, लुङ्, लृङ्. After these three, learners usually meet लोट् (commands: "read!") and विधिलिङ् (should / may). लेट् is found only in Vedic Sanskrit.',
        },
      ],
    },
    {
      id: 'conjugation',
      title: 'How conjugation works',
      blocks: [
        { type: 'text', text: 'Conjugating a verb means turning its root into the form a sentence needs. In every tense this happens in two steps: the root becomes a **stem**, and an **ending** is added.' },
        {
          type: 'flow',
          steps: [
            { label: 'Root', text: 'पठ्' },
            { label: 'Stem', text: 'पठ' },
            { label: 'Stem + ending', text: 'पठ + !!ति!!' },
            { label: 'Verb form', text: 'पठति' },
          ],
        },
        { type: 'examples', label: 'Present-tense examples', items: introExamples },
      ],
    },
    {
      id: 'person-number',
      title: 'पुरुषः and वचनम्',
      blocks: [
        { type: 'text', text: 'The ending tells you two things about the subject:' },
        {
          type: 'list',
          items: [
            '**पुरुषः (person)**: is it the speaker, the person spoken to, or someone else? See [Lesson 3](lesson:person).',
            '**वचनम् (number)**: is it one, exactly two, or three or more? See [Lesson 2](lesson:number).',
          ],
        },
        { type: 'text', text: 'Three persons × three numbers = **nine forms** for each verb in each tense. Every verb table in these notes is a 3 × 3 grid.' },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Sanskrit numbers the persons the other way round',
          text: 'प्रथमपुरुषः ("first person") is the English **third** person: he, she, they. उत्तमपुरुषः is "I" and "we".',
        },
      ],
    },
    {
      id: 'endings',
      title: 'How the endings work',
      blocks: [
        { type: 'text', text: 'Because the ending carries person and number, a verb can stand on its own: ==पठामि== already means "I read". The pronoun is often left out.' },
        {
          type: 'table',
          head: ['Form', 'Ending', 'Tells you', 'Meaning'],
          rows: [
            ['==पठति==', '!!-ति!!', 'one person, not you or me', 'he / she reads'],
            ['==पठसि==', '!!-सि!!', 'you, one person', 'you read'],
            ['==पठामि==', '!!-मि!!', 'I', 'I read'],
          ],
        },
        {
          type: 'callout',
          title: 'Two sets of endings',
          text: 'Every verb form in these notes is **परस्मैपदम्**. Some verbs instead take a second set of endings, **आत्मनेपदम्** (for example वन्दते, "he salutes"), and some, such as कृ, पच् and क्री, can take either. Those endings are not covered yet.',
        },
      ],
    },
  ],
  summary: [
    'A धातु is a verb root; it always needs an ending before it can be used.',
    'लकाराः are tenses and moods: लट् (present), लङ् (past), लृट् (future) and seven others.',
    'Root → stem → stem + ending → verb form.',
    'The ending shows person and number, so every tense has nine forms.',
    'प्रथमपुरुषः is the English third person.',
  ],
}
