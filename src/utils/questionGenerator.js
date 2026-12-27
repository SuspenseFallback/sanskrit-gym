import { numbers, persons } from '../data/grammar.js'
import { nounSubjects, pronounSubjects } from '../data/nouns/subjects.js'
import { getLakara, isPractisableLakara, mixedPractice, practiceLakaraIds } from '../data/verbs/lakaras.js'
import { verbsForLakara } from './formBreakdown.js'

const NUMBER_INDEX = { singular: 0, dual: 1, plural: 2 }

function toQuestion(verb, subject, lakara) {
  const numberIndex = NUMBER_INDEX[subject.number]
  // Where Sanskrit allows two forms (नर्तिष्यति / नर्त्स्यति), both are accepted.
  const alternative = verb.alternativeForms?.[subject.person]?.[numberIndex]
  return {
    id: `${lakara.id}:${verb.id}:${subject.form}`,
    verbId: verb.id,
    dhatu: verb.dhatu,
    meaning: verb.meaning,
    lakaraId: lakara.id,
    lakara: lakara.short,
    pada: lakara.pada,
    person: persons[subject.person].label,
    number: numbers[subject.number].label,
    subject: subject.form,
    subjectType: subject.type,
    answer: verb.forms[subject.person][numberIndex],
    alternativeAnswers: alternative ? [alternative] : [],
  }
}

function allSubjects() {
  const pronouns = pronounSubjects.map((pronoun) => ({ ...pronoun, type: 'pronoun' }))
  const nouns = nounSubjects.flatMap((noun) => Object.entries(noun.forms).map(([number, form]) => ({
    form,
    number,
    person: 'prathama',
    gender: noun.gender,
    category: noun.category,
    type: 'noun',
  })))
  return [...pronouns, ...nouns]
}

// Every sensible subject + verb pairing for one लकार. Verbs list the subject categories they
// accept, so an elephant never writes and a fruit only falls, in any tense.
// A few nominative forms are shared between nouns (छात्राः is the plural of both छात्र and
// छात्रा); such prompts have the same answer, so each prompt is kept once.
export function buildQuestionBank(lakaraId = 'lat') {
  if (!isPractisableLakara(lakaraId)) throw new Error(`No practice data for लकार "${lakaraId}"`)
  const lakara = getLakara(lakaraId)
  const subjects = allSubjects()
  const questions = verbsForLakara(lakaraId).flatMap((verb) => subjects
    .filter((subject) => verb.subjects.includes(subject.category))
    .map((subject) => toQuestion(verb, subject, lakara)))
  return [...new Map(questions.map((question) => [question.id, question])).values()]
}

const banks = new Map()

export function getQuestionBank(lakaraId = 'lat') {
  if (!banks.has(lakaraId)) banks.set(lakaraId, buildQuestionBank(lakaraId))
  return banks.get(lakaraId)
}

// The present-tense bank (kept for existing callers and tests).
export const questionBank = getQuestionBank('lat')

export function acceptedAnswers(question) {
  return [question.answer, ...(question.alternativeAnswers ?? [])]
}

export function createQuestion(random = Math.random, bank = questionBank) {
  return bank[Math.floor(random() * bank.length)]
}

// Draws distinct questions, alternating at random between pronoun and noun subjects so that
// first- and second-person forms (only reachable through pronouns) stay well represented.
export function createPracticeSession(length = 10, random = Math.random, bank = questionBank) {
  const pools = {
    pronoun: bank.filter((question) => question.subjectType === 'pronoun'),
    noun: bank.filter((question) => question.subjectType === 'noun'),
  }
  const session = []

  while (session.length < length && (pools.pronoun.length || pools.noun.length)) {
    const preferred = random() < 0.5 ? 'pronoun' : 'noun'
    const pool = pools[preferred].length ? pools[preferred] : pools[preferred === 'pronoun' ? 'noun' : 'pronoun']
    const [question] = pool.splice(Math.floor(random() * pool.length), 1)
    session.push(question)
  }

  return session
}

export function shuffle(items, random) {
  const shuffled = [...items]
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]]
  }
  return shuffled
}

// The questions of a bank that have not been asked yet, or the whole bank once too few are left.
function unaskedQuestions(bank, asked, length) {
  const askedIds = new Set(asked.map(({ id }) => id))
  const unasked = bank.filter(({ id }) => !askedIds.has(id))
  return unasked.length >= length ? unasked : bank
}

// Shares the questions out evenly between the tenses (4 + 3 + 3 for ten questions, with the
// extra one going to a random tense), then mixes the order.
function createMixedSession(length, random, asked) {
  const lakaraIds = shuffle(practiceLakaraIds, random)
  const questions = lakaraIds.flatMap((lakaraId, index) => {
    const share = Math.floor(length / lakaraIds.length) + (index < length % lakaraIds.length ? 1 : 0)
    return createPracticeSession(share, random, unaskedQuestions(getQuestionBank(lakaraId), asked, share))
  })
  return shuffle(questions, random)
}

// The questions for a session id: one लकार, or 'mixed' (see getPracticeSession in lakaras.js).
// `asked` holds the earlier questions of a session that is being continued.
export function createSessionQuestions(sessionId, length = 10, random = Math.random, asked = []) {
  if (sessionId === mixedPractice.id) return createMixedSession(length, random, asked)
  return createPracticeSession(length, random, unaskedQuestions(getQuestionBank(sessionId), asked, length))
}

// The question with this id, or null.
export function findVerbQuestion(id) {
  const [lakaraId] = id.split(':')
  return isPractisableLakara(lakaraId) ? getQuestionBank(lakaraId).find((question) => question.id === id) ?? null : null
}
