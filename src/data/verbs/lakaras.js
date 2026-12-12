// The लकाराः (tenses and moods) that verb practice is organised by.
//
// To make another लकार practisable:
//   1. add its verified paradigms in src/data/verbs/ (keyed by the same verb ids as the लट् data),
//   2. return them from verbsForLakara() in src/utils/formBreakdown.js,
//   3. set `available: true` here and fill in the example.
// The question bank, routes, practice screen and tense picker all read from this list.

export const verbLakaras = [
  {
    id: 'lat',
    label: 'लट् लकारः',
    short: 'लट्',
    english: 'Present tense',
    tag: 'PRESENT TENSE',
    description: 'What is happening now: “Rāma reads.”',
    pada: 'परस्मैपदम्',
    notesLessonId: 'lat-lakara',
    example: { subject: 'रामः', form: 'पठति', english: 'Rāma reads.' },
    inputHint: 'gachChati',
    available: true,
  },
  {
    id: 'lan',
    label: 'लङ् लकारः',
    short: 'लङ्',
    english: 'Past tense',
    tag: 'PAST TENSE',
    description: 'What happened: “Rāma read.”',
    pada: 'परस्मैपदम्',
    notesLessonId: 'lan-lakara',
    example: { subject: 'रामः', form: 'अपठत्', english: 'Rāma read.' },
    inputHint: 'agachChat',
    available: true,
  },
  {
    id: 'lrt',
    label: 'लृट् लकारः',
    short: 'लृट्',
    english: 'Future tense',
    tag: 'FUTURE TENSE',
    description: 'What will happen: “Rāma will read.”',
    pada: 'परस्मैपदम्',
    notesLessonId: 'lrt-lakara',
    example: { subject: 'रामः', form: 'पठिष्यति', english: 'Rāma will read.' },
    inputHint: 'gamiShyati',
    available: true,
  },
  {
    id: 'lot',
    label: 'लोट् लकारः',
    short: 'लोट्',
    english: 'Imperative',
    tag: 'IMPERATIVE',
    description: 'Commands and requests: “Read!”',
    available: false,
  },
  {
    id: 'vidhilin',
    label: 'विधिलिङ् लकारः',
    short: 'विधिलिङ्',
    english: 'Optative',
    tag: 'OPTATIVE',
    description: 'What should or might happen: “Rāma should read.”',
    available: false,
  },
]

export const practiceLakaraIds = verbLakaras.filter(({ available }) => available).map(({ id }) => id)

export function getLakara(id) {
  return verbLakaras.find((lakara) => lakara.id === id) ?? null
}

export function isPractisableLakara(id) {
  return practiceLakaraIds.includes(id)
}

// Mixed practice: one session drawing on every practisable लकार. It is a kind of session, not a
// लकार, so it stays out of verbLakaras; a tense made available above joins it automatically.
const mixedLakaras = verbLakaras.filter(({ available }) => available)

export const mixedPractice = {
  id: 'mixed',
  label: mixedLakaras.map(({ short }) => short).join(' · '),
  english: 'Mixed tenses',
  tag: 'MIXED TENSES',
  description: 'All the tenses in one session. Each question tells you which one to use.',
  pada: 'परस्मैपदम्',
  example: {
    subject: mixedLakaras[0].example.subject,
    form: mixedLakaras.map(({ example }) => example.form).join(' · '),
  },
}

// What a practice URL or card can open: one लकार, or the mixed session.
export function getPracticeSession(id) {
  if (id === mixedPractice.id) return mixedPractice
  return isPractisableLakara(id) ? getLakara(id) : null
}
