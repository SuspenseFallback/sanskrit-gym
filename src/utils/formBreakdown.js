import { lanParasmaipadaVerbs } from '../data/verbs/lanParasmaipada.js'
import { latParasmaipadaVerbs } from '../data/verbs/latParasmaipada.js'
import { lrtParasmaipadaVerbs } from '../data/verbs/lrtParasmaipada.js'

// Splits a परस्मैपद form into the stem it is built on and its ending, for the Notes tables.
// The ending is shown separately (never by splitting the Devanagari word itself, which would
// break up conjuncts and vowel signs).

// The primary endings (लट् and लृट्), by person, as [एकवचनम्, द्विवचनम्, बहुवचनम्].
export const latParasmaipadaEndings = {
  prathama: ['ति', 'तः', 'अन्ति'],
  madhyama: ['सि', 'थः', 'थ'],
  uttama: ['मि', 'वः', 'मः'],
}

// The secondary endings (लङ्).
export const lanParasmaipadaEndings = {
  prathama: ['त्', 'ताम्', 'अन्'],
  madhyama: ['स्', 'तम्', 'त'],
  uttama: ['अम्', 'व', 'म'],
}

export const lakaras = {
  lat: { id: 'lat', label: 'लट् लकारः', english: 'Present tense', endings: latParasmaipadaEndings },
  lan: { id: 'lan', label: 'लङ् लकारः', english: 'Past tense', endings: lanParasmaipadaEndings },
  lrt: { id: 'lrt', label: 'लृट् लकारः', english: 'Future tense', endings: latParasmaipadaEndings },
}

const VOWEL_SIGN_AA = 'ा'
const LENGTHENING_NOTE = 'अ becomes आ before म and व'
const MERGE_NOTE = 'अ + अ merge into one अ'

// The stem each tense builds on, for verbs whose forms follow the अ-stem pattern.
function stemFor(verb, lakara) {
  if (lakara === 'lan') return verb.augmentedStem
  if (lakara === 'lrt') return verb.futureStem
  return verb.stem
}

export function formBreakdown(verb, personKey, numberIndex, lakara = 'lat') {
  if (verb.breakdown) return verb.breakdown[personKey][numberIndex]
  const stem = stemFor(verb, lakara)
  if (!stem) return null

  const ending = lakaras[lakara].endings[personKey][numberIndex]

  if (lakara === 'lan') {
    if (personKey === 'prathama' && numberIndex === 2) return { base: stem, ending, note: MERGE_NOTE }
    if (personKey === 'madhyama' && numberIndex === 0) return { base: stem, ending, note: 'final स् is written ः' }
    if (personKey === 'uttama' && numberIndex === 0) return { base: stem, ending, note: MERGE_NOTE }
    if (personKey === 'uttama') return { base: stem + VOWEL_SIGN_AA, ending, note: LENGTHENING_NOTE }
    return { base: stem, ending }
  }

  // लट् and लृट्: the stem's final अ is lengthened before endings beginning with म or व
  // (पठ -> पठा + मि), and merges with the अ of -अन्ति (पठ + अन्ति -> पठन्ति).
  if (personKey === 'uttama') return { base: stem + VOWEL_SIGN_AA, ending, note: LENGTHENING_NOTE }
  if (personKey === 'prathama' && numberIndex === 2) return { base: stem, ending, note: MERGE_NOTE }
  return { base: stem, ending }
}

// Verb entries for one tense: the shared root, meaning and type, with that tense's forms.
export function verbsForLakara(lakara) {
  if (lakara === 'lat') return latParasmaipadaVerbs
  const tenseData = new Map((lakara === 'lan' ? lanParasmaipadaVerbs : lrtParasmaipadaVerbs).map((verb) => [verb.id, verb]))
  return latParasmaipadaVerbs.map((verb) => {
    const tense = tenseData.get(verb.id)
    return {
      id: verb.id,
      dhatu: verb.dhatu,
      meaning: verb.meaning,
      gana: verb.gana,
      pattern: verb.pattern,
      // Which subjects make sense with the verb does not depend on the tense.
      subjects: verb.subjects,
      ...tense,
      // The present-tense breakdown and note do not apply to other tenses.
      breakdown: tense.breakdown,
      stemNote: tense.note,
    }
  })
}
