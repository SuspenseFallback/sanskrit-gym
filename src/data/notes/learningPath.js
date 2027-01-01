// The order in which the lessons build on each other, drawn as a tree on the Notes page.
//
// Each step names the lessons to read before it (`after`), so lessons that share a parent can be
// learned in any order, side by side. `column` (0 to 6) and `row` place it in the drawing. On
// narrow screens the steps are listed strand by strand in this order, indented by `indent`. The same
// order gives the lessons their numbers, and the strands are the sections of the lesson list.
// Every lesson of the curriculum must have a step: see learningPath.test.js.

export const pathStrands = [
  {
    id: 'start',
    title: 'First steps',
    sanskrit: 'आरम्भः',
    steps: [
      { id: 'verbs-introduction', after: [], column: 2, row: 1 },
      { id: 'number', after: ['verbs-introduction'], column: 2, row: 2 },
    ],
  },
  {
    id: 'verbs',
    title: 'Verbs',
    sanskrit: 'धातवः',
    label: { column: 0.5, row: 2 },
    steps: [
      { id: 'person', after: ['number'], column: 0.5, row: 3 },
      { id: 'lat-lakara', after: ['person'], column: 0.5, row: 4 },
      { id: 'lan-lakara', after: ['lat-lakara'], column: 0, row: 5, indent: 1 },
      { id: 'lrt-lakara', after: ['lat-lakara'], column: 1, row: 5, indent: 1 },
      { id: 'conjugation-guide', after: ['lan-lakara', 'lrt-lakara'], column: 0.5, row: 6 },
    ],
  },
  {
    id: 'nouns',
    title: 'Nouns',
    sanskrit: 'शब्दरूपाणि',
    label: { column: 4.5, row: 2 },
    steps: [
      { id: 'nouns-introduction', after: ['number'], column: 4.5, row: 3 },
      { id: 'gender', after: ['nouns-introduction'], column: 4.5, row: 4 },
      { id: 'prathama-vibhakti', after: ['gender'], column: 4.5, row: 5 },
      { id: 'eight-cases', after: ['prathama-vibhakti'], column: 4.5, row: 6 },
      { id: 'akaranta-pumlinga', after: ['eight-cases'], column: 4.5, row: 7 },
      { id: 'akaranta-strilinga', after: ['akaranta-pumlinga'], column: 6, row: 8, indent: 1 },
      { id: 'akaranta-napumsakalinga', after: ['akaranta-pumlinga'], column: 3, row: 8, indent: 1 },
      { id: 'ikaranta-pumlinga', after: ['akaranta-pumlinga'], column: 4, row: 8, indent: 1 },
      { id: 'ukaranta-pumlinga', after: ['ikaranta-pumlinga'], column: 4, row: 9, indent: 2 },
      { id: 'ukaranta-napumsakalinga', after: ['akaranta-napumsakalinga', 'ukaranta-pumlinga'], column: 3, row: 10, indent: 2 },
      { id: 'iikaranta-strilinga', after: ['akaranta-pumlinga'], column: 5, row: 8, indent: 1 },
      { id: 'ikaranta-strilinga', after: ['ikaranta-pumlinga', 'iikaranta-strilinga'], column: 5, row: 9, indent: 2 },
    ],
  },
  {
    id: 'pronouns',
    title: 'Pronouns',
    sanskrit: 'सर्वनामानि',
    label: { column: 2, row: 3 },
    steps: [
      { id: 'personal-pronouns', after: ['person'], column: 2, row: 4 },
      { id: 'pronoun-declensions', after: ['personal-pronouns', 'eight-cases'], column: 2, row: 7 },
    ],
  },
]

export const pathSteps = pathStrands.flatMap(({ steps }) => steps)
export const pathStepsById = new Map(pathSteps.map((step) => [step.id, step]))
export const pathSize = { columns: 7, rows: Math.max(...pathSteps.map(({ row }) => row)) }

// The lessons that build directly on this one.
export function stepsAfter(lessonId) {
  return pathSteps.filter(({ after }) => after.includes(lessonId))
}

// 'read', 'ready' (everything before it has been read) or 'later'. Only a suggestion: every
// lesson can be opened at any time.
export function stepStatus(step, readLessons) {
  if (readLessons.has(step.id)) return 'read'
  return step.after.every((id) => readLessons.has(id)) ? 'ready' : 'later'
}
