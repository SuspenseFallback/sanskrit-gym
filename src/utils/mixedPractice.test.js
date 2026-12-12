import assert from 'node:assert/strict'
import test from 'node:test'
import { getPracticeSession, mixedPractice, practiceLakaraIds } from '../data/verbs/lakaras.js'
import { matchAnswer } from './answerChecker.js'
import { acceptedAnswers, createSessionQuestions, getQuestionBank } from './questionGenerator.js'

const countByLakara = (session) => practiceLakaraIds.map((id) => session.filter((question) => question.lakaraId === id).length)

test('a mixed session has ten distinct questions shared evenly between the tenses', () => {
  const extraWentTo = new Set()
  for (let run = 0; run < 200; run += 1) {
    const session = createSessionQuestions('mixed')
    assert.equal(session.length, 10)
    assert.equal(new Set(session.map(({ id }) => id)).size, 10)
    const counts = countByLakara(session)
    assert.deepEqual([...counts].sort(), [3, 3, 4])
    extraWentTo.add(counts.indexOf(4))
  }
  assert.equal(extraWentTo.size, practiceLakaraIds.length, 'every tense sometimes gets the extra question')
})

test('the tenses are interleaved, not served in blocks', () => {
  const switches = Array.from({ length: 200 }, () => {
    const session = createSessionQuestions('mixed')
    return session.filter((question, index) => index > 0 && question.lakaraId !== session[index - 1].lakaraId).length
  })
  const average = switches.reduce((sum, count) => sum + count, 0) / switches.length
  assert.ok(average > 5, `average of ${average} tense changes`)
})

test('mixed questions come unchanged from the verified banks', () => {
  for (const question of createSessionQuestions('mixed', 60)) {
    assert.ok(getQuestionBank(question.lakaraId).includes(question))
  }
})

test('the answer for another tense is not accepted', () => {
  const find = (lakaraId) => getQuestionBank(lakaraId).find(({ verbId, subject }) => verbId === 'path' && subject === 'सः')
  const questions = practiceLakaraIds.map(find)
  for (const question of questions) {
    for (const other of questions) {
      assert.equal(Boolean(matchAnswer(other.answer, acceptedAnswers(question))), other === question)
    }
  }
})

test('single-tense sessions stay in their tense', () => {
  for (const id of practiceLakaraIds) {
    assert.ok(createSessionQuestions(id).every(({ lakaraId }) => lakaraId === id))
    assert.equal(getPracticeSession(id).id, id)
  }
  assert.equal(getPracticeSession('mixed'), mixedPractice)
  assert.equal(getPracticeSession('lot'), null)
})
