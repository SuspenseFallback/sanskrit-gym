// Lesson 21 — पुरुषः (grammatical person).
import { commonMistakes, personExamples, pronounsByPerson } from '../latLakaraNotes.js'

export default {
  intro: 'Person says who the subject is in relation to the speaker: the speaker, the person spoken to, or someone else. Sanskrit\'s names for the persons run the opposite way to English.',
  sections: [
    {
      id: 'three',
      title: 'The three persons',
      blocks: [
        {
          type: 'table',
          head: ['Sanskrit', 'English name', 'Means', 'Pronouns'],
          rows: [
            ['प्रथमपुरुषः', 'third person', 'he, she, it, they', `${pronounsByPerson.prathama.pronouns.join(', ')}, सा, ताः, तत्`],
            ['मध्यमपुरुषः', 'second person', 'you', pronounsByPerson.madhyama.pronouns.join(', ')],
            ['उत्तमपुरुषः', 'first person', 'I, we', pronounsByPerson.uttama.pronouns.join(', ')],
          ],
        },
        { type: 'examples', label: 'The three persons with पठ्', items: personExamples },
      ],
    },
    {
      id: 'terminology',
      title: 'Sanskrit and English terminology',
      blocks: [
        {
          type: 'callout',
          tone: 'warning',
          title: 'The names are reversed',
          items: [
            '**प्रथम** means "first", but प्रथमपुरुषः is the English **third** person.',
            '**मध्यम** means "middle": it is the second person in both systems.',
            '**उत्तम** means "last" or "highest", and it is the English **first** person.',
          ],
        },
        { type: 'text', text: 'Sanskrit grammar simply lists the persons in the opposite order: he → you → I. When you read "प्रथम", think "he/she/they".' },
      ],
    },
    {
      id: 'who',
      title: 'Which subjects are which person?',
      blocks: [
        {
          type: 'list',
          items: [
            'Only अस्मद् forms (अहम्, आवाम्, वयम्) are उत्तमपुरुषः.',
            'Only युष्मद् forms (त्वम्, युवाम्, यूयम्) are मध्यमपुरुषः.',
            'Everything else is प्रथमपुरुषः: तद् in any gender and **every noun**.',
          ],
        },
        {
          type: 'callout',
          title: 'Polite "you" is third person',
          text: 'भवान् (m.) and भवती (f.) mean "you, sir / madam" but take a प्रथमपुरुष verb: भवान् ==पठति==, "you read". Grammatically it works like "Your Honour reads".',
        },
        {
          type: 'callout',
          tone: 'advanced',
          title: 'Mixed persons joined by च',
          text: 'If one subject is "I", the verb is उत्तमपुरुषः; otherwise, if one is "you", it is मध्यमपुरुषः.',
          examples: [
            { sa: 'त्वम् अहम् च ==गच्छावः==।', english: 'You and I go.' },
            { sa: 'सः त्वम् च ==गच्छथः==।', english: 'He and you go.' },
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
              subject: 'युवाम्', dhatu: 'वद्', person: 'madhyama', number: 'dual', english: 'You two speak.',
              steps: ['युवाम् is a युष्मद् form, so मध्यमपुरुषः.', 'It means "you two": द्विवचनम्.', 'मध्यम द्विवचन → -थः.'],
            },
            {
              subject: 'शिक्षकः', dhatu: 'वद्', person: 'prathama', number: 'singular', english: 'The teacher speaks.',
              steps: ['शिक्षकः is a noun, so प्रथमपुरुषः (third person).', '-अः marks the singular.', 'प्रथम एकवचन → -ति.'],
            },
          ],
        },
      ],
    },
    {
      id: 'mistakes',
      title: 'Common mistakes',
      blocks: [{ type: 'mistakes', groups: commonMistakes.filter(({ id }) => id === 'persons') }],
    },
  ],
  summary: [
    'प्रथम = third person (he, she, they); मध्यम = second (you); उत्तम = first (I, we).',
    'Only अस्मद् and युष्मद् forms are उत्तम or मध्यम; every noun is प्रथम.',
    'भवान् / भवती ("you", politely) take a third-person verb.',
  ],
}
