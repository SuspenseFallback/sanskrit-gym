import { aaFeminineNouns } from './aaFeminine.js'
import { aMasculineNouns } from './aMasculine.js'
import { aNeuterNouns } from './aNeuter.js'
import { iFeminineNouns } from './iFeminine.js'
import { iiFeminineNouns } from './iiFeminine.js'
import { iMasculineNouns } from './iMasculine.js'
import { uMasculineNouns } from './uMasculine.js'
import { uNeuterNouns } from './uNeuter.js'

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
    english: 'Masculine nouns in -a',
    description: 'Masculine nouns ending in अ, the most common type. All eight cases in all three numbers.',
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
    english: 'Masculine nouns in -i',
    description: 'Masculine nouns ending in इ. The इ itself changes in many forms: हरयः, हरये, हरेः, हर्योः, हरौ.',
    inputHint: 'phalam',
    notes: { lessonId: 'ikaranta-pumlinga', hash: 'section-tables' },
    nouns: iMasculineNouns,
  },
  {
    id: 'u-masculine',
    gender: 'masculine',
    short: 'उकारान्त',
    model: 'गुरु',
    english: 'Masculine nouns in -u',
    description: 'Masculine nouns ending in उ. The उ itself changes in many forms: गुरवः, गुरवे, गुरोः, गुर्वोः, गुरौ.',
    inputHint: 'phalam',
    notes: { lessonId: 'ukaranta-pumlinga', hash: 'section-tables' },
    nouns: uMasculineNouns,
  },
  {
    id: 'aa-feminine',
    gender: 'feminine',
    short: 'आकारान्त',
    model: 'रमा',
    english: 'Feminine nouns in -ā',
    description: 'Feminine nouns ending in आ. Their endings differ from the masculine ones in most cases: रमया, रमायै, रमायाः.',
    inputHint: 'phalam',
    notes: { lessonId: 'akaranta-strilinga', hash: 'section-tables' },
    nouns: aaFeminineNouns,
  },
  {
    id: 'ii-feminine',
    gender: 'feminine',
    short: 'ईकारान्त',
    model: 'नदी',
    english: 'Feminine nouns in -ī',
    description: 'Feminine nouns ending in ई. The ई becomes य् before a vowel: नद्यौ, नद्या, नद्याम्.',
    inputHint: 'phalam',
    notes: { lessonId: 'iikaranta-strilinga', hash: 'section-tables' },
    nouns: iiFeminineNouns,
  },
  {
    id: 'i-feminine',
    gender: 'feminine',
    short: 'इकारान्त',
    model: 'मति',
    english: 'Feminine nouns in -i',
    description: 'Feminine nouns ending in इ. Not the same as हरि: मत्या, मतीः. Where two forms are correct (मत्यै, मतये), both are accepted.',
    inputHint: 'phalam',
    notes: { lessonId: 'ikaranta-strilinga', hash: 'section-tables' },
    nouns: iFeminineNouns,
  },
  {
    id: 'a-neuter',
    gender: 'neuter',
    short: 'अकारान्त',
    model: 'फल',
    english: 'Neuter nouns in -a',
    description: 'Neuter nouns ending in अ. प्रथमा and द्वितीया are the same, and the cases from तृतीया to सप्तमी match राम.',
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
    english: 'Neuter nouns in -u',
    description: 'Neuter nouns ending in उ. प्रथमा and द्वितीया are the same, and a न् is added before vowels: मधुनी, मधुने, मधुनः.',
    inputHint: 'rAmaH',
    notes: { lessonId: 'ukaranta-napumsakalinga', hash: 'section-tables' },
    nouns: uNeuterNouns,
  },
].map((nounClass) => {
  const gender = nounGenders.find(({ key }) => key === nounClass.gender)
  return { ...nounClass, genderEnglish: gender.english, label: `${nounClass.short} ${gender.label}`, available: nounClass.nouns.length > 0 }
})

// A session practises one noun ('a-masculine/rama') or every noun of a class ('a-masculine').
export function nounSessionId(classId, nounId = null) {
  return nounId ? `${classId}/${nounId}` : classId
}

// What a noun practice URL can open, or null if there is no such class or noun to practise.
export function getNounSession(id) {
  const [classId, nounId, ...rest] = (id ?? '').split('/')
  const nounClass = nounClasses.find((entry) => entry.id === classId && entry.available)
  if (!nounClass || rest.length) return null
  if (nounId === undefined) return { id, nounClass, noun: null, nouns: nounClass.nouns }
  const noun = nounClass.nouns.find((entry) => entry.id === nounId)
  return noun ? { id, nounClass, noun, nouns: [noun] } : null
}
