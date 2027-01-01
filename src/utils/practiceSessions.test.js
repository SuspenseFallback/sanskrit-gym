import assert from 'node:assert/strict'
import test from 'node:test'
import { numberKeys } from '../data/grammar.js'
import { getNounSession, nounClasses, nounSelectionId, nounSessionLabel, nounSessionTitle } from '../data/nouns/nounClasses.js'
import { practiceLengths } from '../data/practiceLengths.js'
import { createNounQuestions, findNounQuestion } from './nounQuestionGenerator.js'
import { describeRecord, MAX_RECORDS, parseRecords, reviewQuestions, upsertRecord } from './practiceRecords.js'
import { countResults, resultOf, summarizeResults } from './results.js'
import { createSessionQuestions, findVerbQuestion, getQuestionBank } from './questionGenerator.js'

const available = nounClasses.filter((nounClass) => nounClass.available)
const tally = (questions, key) => questions.reduce((counts, question) => ({ ...counts, [question[key]]: (counts[question[key]] ?? 0) + 1 }), {})

test('chosen nouns give one session id, using the whole class where all its nouns are chosen', () => {
  const [aMasculine] = available
  assert.equal(nounSelectionId([]), null)
  assert.equal(nounSelectionId(['rama']), 'a-masculine/rama')
  assert.equal(nounSelectionId(['nadi', 'rama']), 'a-masculine/rama+ii-feminine/nadi')
  assert.equal(nounSelectionId([...aMasculine.nouns.map(({ id }) => id), 'hari']), 'a-masculine+i-masculine/hari')
  const everything = getNounSession(nounSelectionId(available.flatMap(({ nouns }) => nouns.map(({ id }) => id))))
  assert.equal(everything.nouns.length, available.length * 6)
  assert.equal(everything.selections.length, available.length)
  // Repeated or overlapping parts are merged; anything unknown is refused.
  assert.equal(getNounSession('a-masculine/rama+a-masculine').id, 'a-masculine')
  for (const bad of [null, '', '+', 'a-masculine+', 'a-masculine+nope', 'a-masculine/nadi', 'a-masculine/rama/x', 'i-neuter']) assert.equal(getNounSession(bad), null, String(bad))
})

test('sessions are named after what they practise', () => {
  const named = (id) => [nounSessionTitle(getNounSession(id)), nounSessionLabel(getNounSession(id))]
  assert.deepEqual(named('i-masculine'), ['Ikārānta puṃliṅgam', 'इकारान्त पुंलिङ्गम्'])
  assert.deepEqual(named('i-masculine/hari+i-masculine/muni'), ['Ikārānta puṃliṅgam', 'इकारान्त पुंलिङ्गम् · हरि, मुनि'])
  assert.deepEqual(named('i-masculine/hari+ii-feminine+u-neuter'), ['Mixed nouns', 'इकारान्त पुंलिङ्गम् + 2'])
})

test('noun sessions of every length have that many questions, only from the chosen nouns', () => {
  for (const id of ['a-masculine/rama', 'i-feminine', 'a-masculine/rama+ii-feminine+u-neuter/madhu']) {
    const nounIds = new Set(getNounSession(id).nouns.map((noun) => noun.id))
    for (const { value } of practiceLengths.filter((option) => typeof option.value === 'number')) {
      for (let run = 0; run < 20; run += 1) {
        const questions = createNounQuestions(id, value)
        assert.equal(questions.length, value)
        assert.ok(questions.every(({ nounId }) => nounIds.has(nounId)))
        assert.equal(new Set(questions.map(({ caseKey }) => caseKey)).size, Math.min(8, value))
        // No form repeats until every form has been asked, and never twice in a row.
        assert.equal(new Set(questions.map((question) => question.id)).size, Math.min(value, nounIds.size * 24))
        questions.forEach((question, index) => assert.notEqual(question.id, questions[index - 1]?.id))
        const perNumber = Object.values(tally(questions, 'numberKey'))
        assert.equal(perNumber.length, numberKeys.length)
        assert.ok(Math.max(...perNumber) - Math.min(...perNumber) <= 2, String(perNumber))
      }
    }
  }
})

test('combined types share the questions evenly, even when one has a single word', () => {
  for (let run = 0; run < 100; run += 1) {
    const counts = tally(createNounQuestions('a-masculine+ii-feminine/nadi', 20), 'classId')
    assert.ok(Math.abs(counts['a-masculine'] - counts['ii-feminine']) <= 4, JSON.stringify(counts))
  }
  const totals = tally(Array.from({ length: 200 }, () => createNounQuestions('a-masculine+ii-feminine/nadi', 20)).flat(), 'classId')
  assert.ok(Math.abs(totals['a-masculine'] - totals['ii-feminine']) < 200, JSON.stringify(totals))
})

test('an endless noun session asks every form once before any repeats', () => {
  let asked = []
  while (asked.length < 60) asked = [...asked, ...createNounQuestions('a-masculine/rama', 10, Math.random, asked)]
  // The first two batches are all different, and by the third all 24 forms have come up.
  assert.equal(new Set(asked.slice(0, 20).map(({ id }) => id)).size, 20)
  assert.equal(new Set(asked.slice(0, 30).map(({ id }) => id)).size, 24)
  asked.forEach((question, index) => assert.notEqual(question.id, asked[index - 1]?.id))
})

test('verb sessions of every length are distinct, and a continued one brings new questions', () => {
  for (const id of ['lat', 'lan', 'lrt', 'mixed']) {
    for (const length of [5, 10, 15, 20, 25, 30]) {
      const questions = createSessionQuestions(id, length)
      assert.equal(questions.length, length)
      assert.equal(new Set(questions.map((question) => question.id)).size, length)
    }
    let asked = []
    while (asked.length < 100) asked = [...asked, ...createSessionQuestions(id, 10, Math.random, asked)]
    assert.equal(new Set(asked.map((question) => question.id)).size, 100, id)
  }
  // Once a bank runs out, it starts again.
  const bank = getQuestionBank('lat')
  assert.equal(createSessionQuestions('lat', 10, Math.random, bank).length, 10)
})

test('questions can be found again by their id', () => {
  for (const question of createNounQuestions('i-feminine+a-neuter', 30)) assert.deepEqual(findNounQuestion(question.id), question)
  for (const question of createSessionQuestions('mixed', 30)) assert.equal(findVerbQuestion(question.id), question)
  for (const bad of ['', 'nope', 'hari:nope:singular', 'lot:path:रामः', 'lat:nope:रामः']) {
    assert.equal(findNounQuestion(bad), null, bad)
    assert.equal(findVerbQuestion(bad), null, bad)
  }
})

const record = (id, extra = {}) => ({ id, page: 'noun-practice', sessionId: 'i-masculine/hari', length: 10, finished: false, correct: 1, partial: 0, wrong: 0, review: [], ...extra })

test('a session is saved once, updated in place, and only the latest are kept', () => {
  let records = upsertRecord([], record('a'), 1000)
  records = upsertRecord(records, record('b'), 2000)
  records = upsertRecord(records, record('a', { correct: 7, partial: 2, wrong: 1, finished: true }), 3000)
  assert.deepEqual(records.map(({ id }) => id), ['b', 'a'])
  assert.deepEqual([records[1].startedAt, records[1].updatedAt, records[1].correct, records[1].partial, records[1].wrong, records[1].finished], [1000, 3000, 7, 2, 1, true])
  assert.deepEqual(parseRecords(JSON.stringify(records)), records)
  for (let index = 0; index < 80; index += 1) records = upsertRecord(records, record(`n${index}`), 4000 + index)
  assert.equal(records.length, MAX_RECORDS)
  assert.equal(records[0].id, 'n79')
})

test('damaged or foreign saved data is ignored', () => {
  for (const text of [null, '', '{', '{}', '"x"', '[null, 3, {"id":"a"}]']) assert.deepEqual(parseRecords(text), [], String(text))
  const [good] = upsertRecord([], record('a'), 1)
  assert.deepEqual(parseRecords(JSON.stringify([good, { ...good, correct: 'x' }, { ...good, partial: undefined }, { ...good, review: null }, { ...good, page: 'home' }])), [good])
})

test('a record says what was practised and gives the answers to review from the grammar data', () => {
  const noun = record('a', { length: 'endless', review: [{ questionId: 'hari:chaturthi:singular', result: 'partial', typed: 'हराय' }, { questionId: 'gone:x:y', typed: '' }, null] })
  assert.deepEqual(describeRecord(noun), { kind: 'Noun forms', title: 'Ikārānta puṃliṅgam', details: ['इकारान्त पुंलिङ्गम् · हरि'], leftOut: null, length: 'endless' })
  assert.deepEqual(reviewQuestions(noun).map(({ question, result, typed }) => [question.answer, result, typed]), [['हरये', 'partial', 'हराय']])
  const verb = record('b', { page: 'practice', sessionId: 'lrt', review: [{ questionId: 'lrt:path:रामः' }] })
  assert.equal(describeRecord(verb).title, 'Future tense')
  assert.deepEqual(reviewQuestions(verb).map(({ question, result }) => [question.answer, result]), [['पठिष्यति', 'wrong']])
  assert.equal(describeRecord(record('c', { sessionId: 'removed-class' })), null)
})

test('right first time is correct, right later is partial, and never right is wrong', () => {
  assert.equal(resultOf({ isSolved: true, hadWrongAttempt: false }), 'correct')
  assert.equal(resultOf({ isSolved: true, hadWrongAttempt: true }), 'partial')
  assert.equal(resultOf({ isSolved: false, hadWrongAttempt: true }), 'wrong')
  assert.equal(resultOf({ isSolved: false, hadWrongAttempt: false }), 'wrong')
  const results = ['correct', 'partial', 'wrong', 'correct'].map((result, index) => ({ questionId: `q${index}`, result, typed: '' }))
  assert.deepEqual(countResults(results), { correct: 2, partial: 1, wrong: 1 })
  assert.deepEqual(summarizeResults(results).review.map(({ questionId }) => questionId), ['q1', 'q2'])
})

test('records saved before there were three categories are still read', () => {
  const rest = { id: 'old', page: 'noun-practice', sessionId: 'i-masculine/hari', length: 10, startedAt: 1, updatedAt: 1, finished: true }
  const [upgraded] = parseRecords(JSON.stringify([{ ...rest, answered: 10, score: 8, missed: [{ questionId: 'hari:chaturthi:singular', typed: '' }, null] }]))
  assert.deepEqual([upgraded.correct, upgraded.partial, upgraded.wrong], [8, 0, 2])
  assert.equal('score' in upgraded, false)
  assert.deepEqual(reviewQuestions(upgraded).map(({ question, result }) => [question.answer, result]), [['हरये', 'wrong']])
})

test('सम्बोधनम् can be left out of any noun session', () => {
  assert.equal(nounSelectionId([], false), null)
  const id = nounSelectionId(['rama', 'nadi'], false)
  assert.equal(id, 'a-masculine/rama+ii-feminine/nadi+no-sambodhana')
  const session = getNounSession(id)
  assert.deepEqual([session.id, session.hasSambodhana, session.cases.length], [id, false, 7])
  assert.equal(getNounSession('a-masculine').cases.length, 8)
  assert.equal(getNounSession('no-sambodhana'), null)
  for (const length of [5, 10, 30]) {
    const questions = createNounQuestions('a-masculine/rama+no-sambodhana', length)
    assert.equal(questions.length, length)
    assert.ok(questions.every(({ caseKey }) => caseKey !== 'sambodhana'))
    assert.equal(new Set(questions.map((question) => question.id)).size, Math.min(length, 21))
    assert.equal(new Set(questions.map(({ caseKey }) => caseKey)).size, Math.min(length, 7))
  }
  assert.equal(describeRecord(record('d', { sessionId: id })).leftOut, 'सम्बोधनम्')
})

test('the seven विभक्तयः are numbered, and सम्बोधनम् is not', () => {
  const ordinals = new Map(createNounQuestions('a-masculine/rama', 24).map(({ caseKey, caseOrdinal }) => [caseKey, caseOrdinal]))
  assert.deepEqual(getNounSession('a-masculine').cases.map(({ key }) => ordinals.get(key)), ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', null])
})

test('each noun type has its transliteration', () => {
  assert.deepEqual(available.map(({ transliteration }) => transliteration), [
    'Akārānta puṃliṅgam', 'Ikārānta puṃliṅgam', 'Ukārānta puṃliṅgam',
    'Ākārānta strīliṅgam', 'Īkārānta strīliṅgam', 'Ikārānta strīliṅgam',
    'Akārānta napuṃsakaliṅgam', 'Ukārānta napuṃsakaliṅgam',
  ])
})
