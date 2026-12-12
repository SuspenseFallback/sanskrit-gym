import assert from 'node:assert/strict'
import test from 'node:test'
import Sanscript from 'sanscript'
import { numberKeys, persons, personKeys } from '../data/grammar.js'
import { nounSubjects, pronounSubjects } from '../data/nouns/subjects.js'
import { getLakara, practiceLakaraIds, verbLakaras } from '../data/verbs/lakaras.js'
import { lrtParasmaipadaVerbs } from '../data/verbs/lrtParasmaipada.js'
import { consonantRows, semivowelKeys, sequenceToInsert, sibilantKeys, vowelKeys } from '../components/exercises/keyboardLayout.js'
import { checkAnswer, matchAnswer } from './answerChecker.js'
import { acceptedAnswers, createPracticeSession, getQuestionBank } from './questionGenerator.js'

const lrtBank = getQuestionBank('lrt')
const latBank = getQuestionBank('lat')

// Future stems written out independently of the data file. Every लृट् परस्मैपद form is
// stem + the primary endings, with the stem's final अ lengthened before म and व.
const futureStems = {
  path: 'पठिष्य', likh: 'लेखिष्य', gam: 'गमिष्य', khad: 'खादिष्य', pa: 'पास्य', krid: 'क्रीडिष्य',
  vad: 'वदिष्य', has: 'हसिष्य', dhav: 'धाविष्य', pach: 'पक्ष्य', nam: 'नंस्य', nrt: 'नर्तिष्य',
  drsh: 'द्रक्ष्य', stha: 'स्थास्य', kr: 'करिष्य', pat: 'पतिष्य',
  ish: 'एषिष्य', kath: 'कथयिष्य', kri: 'क्रेष्य',
}
const futureParadigm = (stem) => ({
  prathama: [`${stem}ति`, `${stem}तः`, `${stem}न्ति`],
  madhyama: [`${stem}सि`, `${stem}थः`, `${stem}थ`],
  uttama: [`${stem}ामि`, `${stem}ावः`, `${stem}ामः`],
})

const subjectInfo = new Map([
  ...pronounSubjects.map((pronoun) => [pronoun.form, pronoun]),
  ...nounSubjects.flatMap((noun) => Object.entries(noun.forms).map(([number, form]) => [form, { person: 'prathama', number }])),
])
const personKeyByLabel = Object.fromEntries(personKeys.map((key) => [persons[key].label, key]))

test('लृट् is practisable alongside लट् and लङ्, and the later tenses are listed but not yet practisable', () => {
  assert.deepEqual(practiceLakaraIds, ['lat', 'lan', 'lrt'])
  assert.deepEqual(verbLakaras.map(({ id }) => id), ['lat', 'lan', 'lrt', 'lot', 'vidhilin'])
  assert.equal(getLakara('lrt').label, 'लृट् लकारः')
  assert.throws(() => getQuestionBank('lot'))
})

test('all 19 roots have the full लृट् paradigm, matching the independently written future stems', () => {
  assert.deepEqual(Object.keys(futureStems).sort(), lrtParasmaipadaVerbs.map(({ id }) => id).sort())
  for (const verb of lrtParasmaipadaVerbs) {
    assert.deepEqual(verb.forms, futureParadigm(futureStems[verb.id]), verb.id)
  }
  // नृत् takes इ optionally (Pāṇini 7.2.57): नर्त्स्यति is equally correct.
  assert.deepEqual(lrtParasmaipadaVerbs.find(({ id }) => id === 'nrt').alternativeForms, futureParadigm('नर्त्स्य'))
  assert.ok(lrtParasmaipadaVerbs.filter(({ id }) => id !== 'nrt').every(({ alternativeForms }) => !alternativeForms))
})

test('every लृट् question is labelled लृट् and its answer agrees with the subject', () => {
  const formsById = Object.fromEntries(lrtParasmaipadaVerbs.map((verb) => [verb.id, verb]))
  assert.ok(lrtBank.length > 150, `${lrtBank.length} questions`)
  assert.equal(new Set(lrtBank.map(({ id }) => id)).size, lrtBank.length)
  for (const question of lrtBank) {
    const subject = subjectInfo.get(question.subject)
    const index = numberKeys.indexOf(subject.number)
    assert.equal(question.lakaraId, 'lrt')
    assert.equal(question.lakara, 'लृट्')
    assert.equal(personKeyByLabel[question.person], subject.person, question.id)
    assert.equal(question.answer, formsById[question.verbId].forms[subject.person][index], question.id)
    assert.equal(question.answer, futureParadigm(futureStems[question.verbId])[subject.person][index], question.id)
  }
})

test('every root is asked in all three persons and all three numbers', () => {
  for (const verbId of Object.keys(futureStems)) {
    const cells = new Set(lrtBank.filter((question) => question.verbId === verbId).map(({ person, number }) => `${person} ${number}`))
    assert.equal(cells.size, 9, verbId)
  }
})

test('लृट् uses the same sensible subject pairings as लट्, with different answers', () => {
  const pairs = (bank) => bank.map(({ verbId, subject }) => `${verbId} ${subject}`).sort()
  assert.deepEqual(pairs(lrtBank), pairs(latBank))
  const latAnswer = new Map(latBank.map((question) => [`${question.verbId} ${question.subject}`, question.answer]))
  for (const question of lrtBank) assert.notEqual(question.answer, latAnswer.get(`${question.verbId} ${question.subject}`), question.id)
  assert.ok(lrtBank.some(({ subject, answer }) => subject === 'रामः' && answer === 'पठिष्यति'))
  assert.ok(lrtBank.some(({ subject, answer }) => subject === 'अहम्' && answer === 'गमिष्यामि'))
  assert.ok(lrtBank.some(({ subject, answer }) => subject === 'फलानि' && answer === 'पतिष्यन्ति'))
})

test('every accepted लृट् answer can be entered in Devanagari, in ITRANS and on the on-screen keyboard', () => {
  // A lone ITRANS H or M (after a vowel other than अ) is typed with the अः or अं key.
  const keys = [...vowelKeys.map((key) => ({ ...key, isVowel: true })), ...consonantRows.flat(), ...semivowelKeys, ...sibilantKeys,
    { sequence: 'H', press: 'aH', isVowel: true }, { sequence: 'M', press: 'aM', isVowel: true }]
    .sort((first, second) => second.sequence.length - first.sequence.length)
  const answers = new Set(lrtBank.flatMap(acceptedAnswers))
  assert.ok(answers.has('नर्त्स्यति'))
  for (const answer of answers) {
    const itrans = Sanscript.t(answer, 'devanagari', 'itrans')
    assert.equal(checkAnswer(answer, answer), true, answer)
    assert.equal(checkAnswer(itrans, answer), true, `${itrans} -> ${answer}`)
    let remaining = itrans
    let typed = ''
    while (remaining) {
      const key = keys.find(({ sequence }) => remaining.startsWith(sequence))
      assert.ok(key, `no key for "${remaining}" in ${answer}`)
      typed += sequenceToInsert(typed, key.press ?? key.sequence, Boolean(key.isVowel))
      remaining = remaining.slice(key.sequence.length)
    }
    assert.equal(checkAnswer(typed, answer), true, `keyboard ${typed} -> ${answer}`)
  }
})

test('both forms of नृत् are accepted, and the one typed is reported', () => {
  const question = lrtBank.find(({ verbId, subject }) => verbId === 'nrt' && subject === 'सः')
  assert.deepEqual(acceptedAnswers(question), ['नर्तिष्यति', 'नर्त्स्यति'])
  assert.equal(matchAnswer('nartiShyati', acceptedAnswers(question)), 'नर्तिष्यति')
  assert.equal(matchAnswer('nartsyati', acceptedAnswers(question)), 'नर्त्स्यति')
  assert.equal(matchAnswer('नृत्यति', acceptedAnswers(question)), null)
  // Other roots have exactly one accepted form.
  assert.ok(lrtBank.filter(({ verbId }) => verbId !== 'nrt').every((entry) => acceptedAnswers(entry).length === 1))
})

test('wrong tenses and near-misses are rejected for लृट् questions', () => {
  const question = lrtBank.find(({ verbId, subject }) => verbId === 'path' && subject === 'सः')
  const accepted = acceptedAnswers(question)
  assert.equal(checkAnswer('पठिष्यति', accepted), true)
  for (const wrong of ['पठति', 'अपठत्', 'पठिश्यति', 'पठिष्यती', 'पठिष्यतः', 'paThiShyanti', 'paThishyati']) {
    assert.equal(checkAnswer(wrong, accepted), false, wrong)
  }
  const gam = lrtBank.find(({ verbId, subject }) => verbId === 'gam' && subject === 'सः')
  assert.equal(checkAnswer('गच्छिष्यति', acceptedAnswers(gam)), false)
  assert.equal(checkAnswer('gamiShyati', acceptedAnswers(gam)), true)
})

test('लृट् sessions have ten distinct questions mixing pronoun and noun subjects', () => {
  for (let seed = 1; seed <= 50; seed += 1) {
    let state = seed
    const random = () => ((state = (state * 16807) % 2147483647) / 2147483647)
    const session = createPracticeSession(10, random, lrtBank)
    assert.equal(session.length, 10)
    assert.equal(new Set(session.map(({ id }) => id)).size, 10)
    assert.ok(session.every(({ lakaraId }) => lakaraId === 'lrt'))
  }
  const counts = { pronoun: 0, noun: 0 }
  const roots = new Set()
  for (let index = 0; index < 200; index += 1) {
    for (const question of createPracticeSession(10, Math.random, lrtBank)) {
      counts[question.subjectType] += 1
      roots.add(question.verbId)
    }
  }
  assert.ok(counts.pronoun > 700 && counts.noun > 700, JSON.stringify(counts))
  assert.equal(roots.size, Object.keys(futureStems).length)
})
