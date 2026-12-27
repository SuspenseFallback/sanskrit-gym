// Lesson 2 — लट् लकारः (present tense).
import {
  agreementExamples,
  dualPronounExamples,
  genderExamples,
  introExamples,
  numberExamples,
  personExamples,
  sameVerbAcrossGenders,
  workedExamples,
} from '../latLakaraNotes.js'

export default {
  intro: 'लट् is the present tense. This lesson covers when to use it, its nine endings, how each verb forms its stem, and complete tables for every verb used in practice.',
  sections: [
    {
      id: 'usage',
      title: 'When to use लट्',
      blocks: [
        { type: 'text', text: 'लट् describes:' },
        { type: 'list', items: ['an action happening now,', 'something done regularly or habitually,', 'a general fact.'] },
        // सः पठति appears below with the persons, so it is not repeated here.
        { type: 'examples', label: 'लट् examples', items: introExamples.slice(1) },
        { type: 'text', text: 'English has several present forms ("reads", "is reading", "does read"). Sanskrit has one: ==पठति== covers all of them.' },
      ],
    },
    {
      id: 'persons-numbers',
      title: 'Persons and numbers',
      blocks: [
        { type: 'text', text: 'The three persons, using पठ् (to read):' },
        { type: 'examples', label: 'The three persons', items: personExamples },
        { type: 'text', text: 'The three numbers, using बालक (boy):' },
        { type: 'examples', label: 'The three numbers', items: numberExamples },
        { type: 'callout', tone: 'warning', title: 'The dual is for exactly two', text: 'English says "two boys read" with a plural verb. Sanskrit always uses the dual for exactly two, in every person:', examples: dualPronounExamples },
        { type: 'text', text: 'More detail: [Lesson 21 (person)](lesson:person) and [Lesson 20 (number)](lesson:number).' },
      ],
    },
    {
      id: 'endings',
      title: 'The endings',
      blocks: [
        { type: 'text', text: 'Every verb in these notes uses the same nine endings. Learn this table first; the stems come second.' },
        { type: 'endings', lakara: 'lat', sample: 'पठ्' },
        {
          type: 'callout',
          title: 'Two sound changes in अ-stems',
          items: [
            '**-अन्ति**: the stem\'s final अ and the अ of the ending merge into one (पठ + अन्ति → ==पठन्ति==).',
            '**उत्तमपुरुषः**: before -मि, -वः and -मः the stem\'s अ becomes आ (पठा + मि → ==पठामि==).',
          ],
        },
      ],
    },
    {
      id: 'stems',
      title: 'Regular and irregular stems',
      blocks: [
        { type: 'text', text: 'The endings never change, but the stem does. The verbs in these notes fall into six groups:' },
        { type: 'patternLegend' },
      ],
    },
    {
      id: 'tables',
      title: 'Complete tables',
      blocks: [
        { type: 'text', text: 'Choose a verb to see all nine forms, each with its ITRANS spelling (what you type in practice) and how it is built.' },
        { type: 'verbTables', lakara: 'lat' },
      ],
    },
    {
      id: 'agreement',
      title: 'The subject decides the form',
      blocks: [
        { type: 'text', text: 'The verb must **agree** with its subject in person and number. The action stays the same; only the ending changes.' },
        { type: 'examples', label: 'Agreement', items: agreementExamples },
        { type: 'examples', label: 'Feminine and neuter subjects', items: genderExamples },
        { type: 'callout', title: 'Gender does not change the verb', text: 'In लट् the verb shows only person and number, so all three genders take the same form:', examples: sameVerbAcrossGenders },
      ],
    },
    {
      id: 'worked',
      title: 'Worked examples',
      blocks: [
        // फलानि पतन्ति is already shown above, so its worked version is left out here.
        { type: 'worked', items: workedExamples.filter(({ subject }) => subject !== 'फलानि') },
        { type: 'text', text: 'For a full method and the most common errors, see [Lesson 5](lesson:conjugation-guide).' },
      ],
    },
  ],
  summary: [
    'लट् is the present: actions happening now, habits and general facts.',
    'Nine endings: -ति -तः -अन्ति · -सि -थः -थ · -मि -वः -मः.',
    'अ-stems: अ + अन्ति merge (पठन्ति), and अ becomes आ before म and व (पठामि).',
    'Most stems here are root + अ; गम्, दृश्, स्था, पा and इष् use special stems; क्री adds ना; कृ is irregular.',
    'The verb agrees with its subject in person and number, never in gender.',
  ],
}
