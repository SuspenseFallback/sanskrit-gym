import { numberKeys, numbers } from '../data/grammar.js'
import { cases } from '../data/nouns/declensions.js'
import { formNote } from '../data/nouns/declensionRules.js'
import { getNounSession } from '../data/nouns/nounClasses.js'
import { shuffle } from './questionGenerator.js'

function toQuestion(noun, caseInfo, number) {
  const index = numberKeys.indexOf(number)
  const answer = noun.forms[caseInfo.key][index]
  // Where Sanskrit allows two forms (मत्यै / मतये), both are accepted.
  const alternative = noun.alternativeForms?.[caseInfo.key]?.[index]
  const forms = alternative ? [answer, alternative] : [answer]
  return {
    id: `${noun.id}:${caseInfo.key}:${number}`,
    nounId: noun.id,
    stem: noun.stem,
    meaning: noun.meaning,
    caseKey: caseInfo.key,
    caseLabel: caseInfo.label,
    caseEnglish: caseInfo.english,
    numberKey: number,
    number: numbers[number].label,
    answer,
    // The notes and most grammars print the vocative after हे, so "हे राम" is right too.
    alternativeAnswers: [...forms.slice(1), ...(caseInfo.key === 'sambodhana' ? forms.map((form) => `हे ${form}`) : [])],
    note: formNote(noun, caseInfo.key, number),
  }
}

// Every case and number of every given noun.
export function buildNounQuestions(nouns) {
  return nouns.flatMap((noun) => cases
    .filter(({ key }) => noun.forms[key])
    .flatMap((caseInfo) => numberKeys.map((number) => toQuestion(noun, caseInfo, number))))
}

// Draws distinct questions at random while keeping the session balanced: each pick comes from
// the case used least so far, then the number, then the noun. Ten questions therefore cover all
// eight cases, with three or four questions in each number.
export function createNounQuestions(sessionId, length = 10, random = Math.random) {
  const session = getNounSession(sessionId)
  if (!session) throw new Error(`No noun practice for "${sessionId}"`)

  const pool = shuffle(buildNounQuestions(session.nouns), random)
  const balancedBy = ['caseKey', 'numberKey', 'nounId']
  const questions = []
  while (questions.length < length && pool.length) {
    const timesUsed = (question, key) => questions.filter((chosen) => chosen[key] === question[key]).length
    let best = 0
    let bestCounts = balancedBy.map((key) => timesUsed(pool[0], key))
    for (let index = 1; index < pool.length; index += 1) {
      const counts = balancedBy.map((key) => timesUsed(pool[index], key))
      const difference = counts.map((count, position) => count - bestCounts[position]).find(Boolean) ?? 0
      if (difference < 0) {
        best = index
        bestCounts = counts
      }
    }
    questions.push(...pool.splice(best, 1))
  }
  return shuffle(questions, random)
}
