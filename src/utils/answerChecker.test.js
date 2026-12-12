import assert from 'node:assert/strict'
import test from 'node:test'
import { latParasmaipadaVerbs } from '../data/verbs/latParasmaipada.js'
import { checkAnswer, normalizeAnswer, toDevanagariPreview, toItransPreview } from './answerChecker.js'
import { createPracticeSession, questionBank } from './questionGenerator.js'

const romanAnswers = {
  गच्छति: 'gachChati',
  गच्छतः: 'gachChataH',
  गच्छन्ति: 'gachChanti',
  गच्छसि: 'gachChasi',
  गच्छथः: 'gachChathaH',
  गच्छथ: 'gachChatha',
  गच्छामि: 'gachChAmi',
  गच्छावः: 'gachChAvaH',
  गच्छामः: 'gachChAmaH',
}

const allForms = Object.values(latParasmaipadaVerbs.find(({ dhatu }) => dhatu === 'गम्').forms).flat()

test('paradigm contains the nine supplied forms', () => {
  assert.deepEqual(allForms, [
    'गच्छति', 'गच्छतः', 'गच्छन्ति',
    'गच्छसि', 'गच्छथः', 'गच्छथ',
    'गच्छामि', 'गच्छावः', 'गच्छामः',
  ])
})

test('the original nine गम् pronoun questions are still in the bank', () => {
  const pronounGam = questionBank.filter((question) => question.dhatu === 'गम्' && question.subjectType === 'pronoun')
  const expected = {
    'सः': 'गच्छति', 'तौ': 'गच्छतः', 'ते': 'गच्छन्ति',
    'त्वम्': 'गच्छसि', 'युवाम्': 'गच्छथः', 'यूयम्': 'गच्छथ',
    'अहम्': 'गच्छामि', 'आवाम्': 'गच्छावः', 'वयम्': 'गच्छामः',
  }
  for (const [subject, answer] of Object.entries(expected)) {
    assert.equal(pronounGam.find((question) => question.subject === subject)?.answer, answer, subject)
  }
})

test('practice session generates ten distinct questions from the bank', () => {
  let seed = 1
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  const session = createPracticeSession(10, random)
  assert.equal(session.length, 10)
  assert.equal(new Set(session.map(({ id }) => id)).size, 10)
  assert.ok(session.every((question) => questionBank.includes(question)))
})

test('accepts each of the nine correct Devanagari answers', () => {
  for (const expected of allForms) {
    assert.equal(checkAnswer(expected, expected), true, expected)
  }
})

test('accepts each of the nine correct ITRANS answers', () => {
  for (const expected of allForms) {
    assert.equal(checkAnswer(romanAnswers[expected], expected), true, romanAnswers[expected])
  }
})

test('renders ITRANS and Devanagari input in the Devanagari preview', () => {
  assert.equal(toDevanagariPreview('gachChati'), 'गच्छति')
  assert.equal(toDevanagariPreview(' गच्छति '), 'गच्छति')
  assert.equal(toDevanagariPreview(''), '')
  assert.equal(toDevanagariPreview('गच्छतिabc'), '')
})

test('transliterates the verb root through Sanscript for the prompt', () => {
  assert.equal(toItransPreview('गम्'), 'gam')
})

test('rejects different grammatical forms and meaningful sound distinctions', () => {
  assert.equal(checkAnswer('गच्छसि', 'गच्छति'), false)
  assert.equal(checkAnswer('gachChIti', 'गच्छति'), false)
  assert.equal(checkAnswer('gachChata', 'गच्छतः'), false)
})

test('normalizes outer whitespace and canonical Unicode composition', () => {
  assert.equal(checkAnswer('  gachChati\n', 'गच्छति'), true)
  assert.equal(normalizeAnswer('  गच्छति  '), 'गच्छति')
  assert.equal(normalizeAnswer('गच्छति'.normalize('NFD')), 'गच्छति')
})

test('does not ignore internal spaces, mixed scripts, or empty input', () => {
  assert.equal(checkAnswer('gach Chati', 'गच्छति'), false)
  assert.equal(checkAnswer('गच्छति g', 'गच्छति'), false)
  assert.equal(checkAnswer('   ', 'गच्छति'), false)
  assert.equal(checkAnswer(null, 'गच्छति'), false)
})

test('invalid expected answers cannot pass', () => {
  assert.equal(checkAnswer('गच्छति', ''), false)
  assert.equal(checkAnswer('गच्छति', null), false)
})
