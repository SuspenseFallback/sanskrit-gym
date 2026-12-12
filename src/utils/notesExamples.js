import { numberKeys } from '../data/grammar.js'
import { latParasmaipadaVerbs } from '../data/verbs/latParasmaipada.js'
import { toItransPreview } from './answerChecker.js'
import { verbsForLakara } from './formBreakdown.js'
import { stripRichText } from './richText.js'

const verbsByRoot = new Map(latParasmaipadaVerbs.map((verb) => [verb.dhatu, verb]))

export function findVerb(dhatu) {
  return verbsByRoot.get(dhatu) ?? null
}

// The verified form for a root, person, number and tense, or null if the data has no such form.
export function verbFormFor(dhatu, person, number, lakara = 'lat') {
  const verb = verbsForLakara(lakara).find((entry) => entry.dhatu === dhatu)
  return verb?.forms[person]?.[numberKeys.indexOf(number)] ?? null
}

function transliterate(text) {
  return toItransPreview(text.replace(/[।॥]/gu, '').trim())
}

// Turns an example from the notes data into display text. Two kinds of example exist:
//   computed — { subject, middle?, dhatu, person, number, lakara? }: the verb is looked up,
//              never typed, so it always matches the verified paradigms;
//   literal  — { sa: 'बालकः ++हस्तेन++ ==लिखति==।' }: a full sentence in the inline markup,
//              whose marked forms are checked in tests.
export function resolveExample(example) {
  if (example.sa) {
    const sanskrit = stripRichText(example.sa)
    return { ...example, markup: example.sa, sanskrit, itrans: transliterate(sanskrit) }
  }

  const verb = verbFormFor(example.dhatu, example.person, example.number, example.lakara)
  if (!verb) return null

  const before = [example.subject, example.middle].filter(Boolean).join(' ')
  const sanskrit = `${before} ${verb}।`
  return {
    ...example,
    verb,
    sanskrit,
    markup: `${before} ==${verb}==।`,
    itrans: transliterate(sanskrit),
  }
}
