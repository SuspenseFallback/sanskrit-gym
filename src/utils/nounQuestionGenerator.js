import { numberKeys, numbers } from '../data/grammar.js'
import { cases, nounDeclensions } from '../data/nouns/declensions.js'
import { formNote } from '../data/nouns/declensionRules.js'
import { getNounSession, nounClassOf } from '../data/nouns/nounClasses.js'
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
    classId: nounClassOf(noun.id).id,
    stem: noun.stem,
    meaning: noun.meaning,
    caseKey: caseInfo.key,
    caseLabel: caseInfo.label,
    caseEnglish: caseInfo.english,
    caseOrdinal: caseInfo.ordinal ?? null,
    numberKey: number,
    number: numbers[number].label,
    answer,
    // The notes and most grammars print the vocative after हे, so "हे राम" is right too.
    alternativeAnswers: [...forms.slice(1), ...(caseInfo.key === 'sambodhana' ? forms.map((form) => `हे ${form}`) : [])],
    note: formNote(noun, caseInfo.key, number),
  }
}

// Every number of the given cases (all of them by default) of every given noun.
export function buildNounQuestions(nouns, chosenCases = cases) {
  return nouns.flatMap((noun) => chosenCases
    .filter(({ key }) => noun.forms[key])
    .flatMap((caseInfo) => numberKeys.map((number) => toQuestion(noun, caseInfo, number))))
}

// The question with this id, or null.
export function findNounQuestion(id) {
  const noun = nounDeclensions.find((entry) => entry.id === id.split(':')[0])
  return noun ? buildNounQuestions([noun]).find((question) => question.id === id) ?? null : null
}

const repeatsNextToEachOther = (questions) => questions.some(({ id }, index) => id === questions[index - 1]?.id)

// Draws questions at random while keeping the session balanced: each pick comes from the forms
// asked least so far, then the least used case, number, class and noun. So no form repeats until
// every form has been asked, ten questions cover every case, and combined classes share the
// questions evenly. `asked` holds the earlier questions of a session that is being continued.
export function createNounQuestions(sessionId, length = 10, random = Math.random, asked = []) {
  const session = getNounSession(sessionId)
  if (!session) throw new Error(`No noun practice for "${sessionId}"`)

  const pool = shuffle(buildNounQuestions(session.nouns, session.cases), random)
  const balancedBy = ['id', 'caseKey', 'numberKey', 'classId', 'nounId']
  const used = new Map()
  const usesOf = (question) => balancedBy.map((key) => used.get(`${key}=${question[key]}`) ?? 0)
  const countUse = (question) => balancedBy.forEach((key) => used.set(`${key}=${question[key]}`, (used.get(`${key}=${question[key]}`) ?? 0) + 1))
  asked.forEach(countUse)

  const questions = []
  while (questions.length < length) {
    let best = pool[0]
    let bestUses = usesOf(best)
    for (const question of pool.slice(1)) {
      const uses = usesOf(question)
      const difference = uses.map((count, position) => count - bestUses[position]).find(Boolean) ?? 0
      if (difference < 0) {
        best = question
        bestUses = uses
      }
    }
    questions.push(best)
    countUse(best)
  }

  // Mix the order. In a long session on one noun a form can come up twice, but never twice in a row.
  let mixed = shuffle(questions, random)
  for (let attempt = 0; attempt < 50 && repeatsNextToEachOther([...asked.slice(-1), ...mixed]); attempt += 1) mixed = shuffle(questions, random)
  return mixed
}
