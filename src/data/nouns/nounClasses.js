import { aaFeminineNouns } from './aaFeminine.js'
import { aMasculineNouns } from './aMasculine.js'
import { aNeuterNouns } from './aNeuter.js'
import { cases } from './declensions.js'
import { iFeminineNouns } from './iFeminine.js'
import { iiFeminineNouns } from './iiFeminine.js'
import { iMasculineNouns } from './iMasculine.js'
import { uMasculineNouns } from './uMasculine.js'
import { uNeuterNouns } from './uNeuter.js'
import { toIast } from '../../utils/transliteration.js'

// The noun classes of शब्दरूपाणि practice, by gender and stem ending.
//
// To add a class: write its nouns out in full in their own file (as in aMasculine.js), then set
// `nouns` below. The picker, the practice URLs and the question generator all read this list, so
// nothing else needs to change. A class without nouns is listed as coming later.

export const nounGenders = [
  { key: 'masculine', label: 'पुंलिङ्गम्', english: 'Masculine' },
  { key: 'feminine', label: 'स्त्रीलिङ्गम्', english: 'Feminine' },
  { key: 'neuter', label: 'नपुंसकलिङ्गम्', english: 'Neuter' },
]

export const nounClasses = [
  {
    id: 'a-masculine',
    gender: 'masculine',
    short: 'अकारान्त',
    model: 'राम',
    // An example of ITRANS typing; a word from another class, so that it never gives away an answer.
    inputHint: 'phalam',
    notes: { lessonId: 'akaranta-pumlinga', hash: 'section-tables' },
    nouns: aMasculineNouns,
  },
  {
    id: 'i-masculine',
    gender: 'masculine',
    short: 'इकारान्त',
    model: 'हरि',
    inputHint: 'phalam',
    notes: { lessonId: 'ikaranta-pumlinga', hash: 'section-tables' },
    nouns: iMasculineNouns,
  },
  {
    id: 'u-masculine',
    gender: 'masculine',
    short: 'उकारान्त',
    model: 'गुरु',
    inputHint: 'phalam',
    notes: { lessonId: 'ukaranta-pumlinga', hash: 'section-tables' },
    nouns: uMasculineNouns,
  },
  {
    id: 'aa-feminine',
    gender: 'feminine',
    short: 'आकारान्त',
    model: 'रमा',
    inputHint: 'phalam',
    notes: { lessonId: 'akaranta-strilinga', hash: 'section-tables' },
    nouns: aaFeminineNouns,
  },
  {
    id: 'ii-feminine',
    gender: 'feminine',
    short: 'ईकारान्त',
    model: 'नदी',
    inputHint: 'phalam',
    notes: { lessonId: 'iikaranta-strilinga', hash: 'section-tables' },
    nouns: iiFeminineNouns,
  },
  {
    id: 'i-feminine',
    gender: 'feminine',
    short: 'इकारान्त',
    model: 'मति',
    inputHint: 'phalam',
    notes: { lessonId: 'ikaranta-strilinga', hash: 'section-tables' },
    nouns: iFeminineNouns,
  },
  {
    id: 'a-neuter',
    gender: 'neuter',
    short: 'अकारान्त',
    model: 'फल',
    inputHint: 'rAmaH',
    notes: { lessonId: 'akaranta-napumsakalinga', hash: 'section-tables' },
    nouns: aNeuterNouns,
  },
  { id: 'i-neuter', gender: 'neuter', short: 'इकारान्त', model: 'वारि', nouns: [] },
  {
    id: 'u-neuter',
    gender: 'neuter',
    short: 'उकारान्त',
    model: 'मधु',
    inputHint: 'rAmaH',
    notes: { lessonId: 'ukaranta-napumsakalinga', hash: 'section-tables' },
    nouns: uNeuterNouns,
  },
].map((nounClass) => {
  const gender = nounGenders.find(({ key }) => key === nounClass.gender)
  const label = `${nounClass.short} ${gender.label}`
  const iast = toIast(label)
  return {
    ...nounClass,
    genderEnglish: gender.english,
    label,
    // 'Akārānta puṃliṅgam'
    transliteration: iast[0].toUpperCase() + iast.slice(1),
    available: nounClass.nouns.length > 0,
  }
})

const classByNounId = new Map(nounClasses.flatMap((nounClass) => nounClass.nouns.map((noun) => [noun.id, nounClass])))

export function nounClassOf(nounId) {
  return classByNounId.get(nounId) ?? null
}

// A session practises any mix of whole classes and single nouns. Its id lists them, joined by +:
// 'a-masculine' (all its nouns), 'a-masculine/rama' (one noun), 'a-masculine/rama+ii-feminine'.
// The extra part 'no-sambodhana' leaves out the vocative.
const NO_SAMBODHANA = 'no-sambodhana'

export function nounSessionId(classId, nounId = null) {
  return nounId ? `${classId}/${nounId}` : classId
}

// The session id for a set of chosen noun ids, or null if there are none.
export function nounSelectionId(nounIds, hasSambodhana = true) {
  const chosen = new Set(nounIds)
  const parts = nounClasses.filter(({ available }) => available).flatMap(({ id, nouns }) => {
    const picked = nouns.filter((noun) => chosen.has(noun.id))
    return picked.length === nouns.length ? [id] : picked.map((noun) => nounSessionId(id, noun.id))
  })
  if (!parts.length) return null
  return [...parts, ...(hasSambodhana ? [] : [NO_SAMBODHANA])].join('+')
}

// What a noun practice URL can open, or null if any part of it does not exist.
//   selections   the chosen nouns of each class: [{ nounClass, nouns }]
//   nouns        all of them together
//   cases        the cases to practise: all eight, or seven without सम्बोधनम्
export function getNounSession(id) {
  const chosen = new Set()
  const parts = (id ?? '').split('+')
  const hasSambodhana = !parts.includes(NO_SAMBODHANA)
  for (const part of parts.filter((entry) => entry !== NO_SAMBODHANA)) {
    const [classId, nounId, ...rest] = part.split('/')
    const nounClass = nounClasses.find((entry) => entry.id === classId && entry.available)
    const nouns = nounId === undefined ? nounClass?.nouns : nounClass?.nouns.filter((noun) => noun.id === nounId)
    if (!nouns?.length || rest.length) return null
    nouns.forEach((noun) => chosen.add(noun.id))
  }
  if (!chosen.size) return null
  const selections = nounClasses
    .map((nounClass) => ({ nounClass, nouns: nounClass.nouns.filter((noun) => chosen.has(noun.id)) }))
    .filter(({ nouns }) => nouns.length)
  return {
    id: nounSelectionId(chosen, hasSambodhana),
    selections,
    nouns: selections.flatMap(({ nouns }) => nouns),
    hasSambodhana,
    cases: hasSambodhana ? cases : cases.filter(({ key }) => key !== 'sambodhana'),
  }
}

// 'Ikārānta puṃliṅgam', or 'Mixed nouns' when several classes are combined.
export function nounSessionTitle({ selections }) {
  return selections.length === 1 ? selections[0].nounClass.transliteration : 'Mixed nouns'
}

// 'इकारान्त पुंलिङ्गम् · हरि, मुनि'; the words are named only when they are not the whole class.
export function nounSessionLabel({ selections }) {
  const [{ nounClass, nouns }, ...others] = selections
  if (others.length) return `${nounClass.label} + ${others.length}`
  return nouns.length === nounClass.nouns.length ? nounClass.label : `${nounClass.label} · ${nouns.map(({ stem }) => stem).join(', ')}`
}
