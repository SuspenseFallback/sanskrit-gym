import assert from 'node:assert/strict'
import test from 'node:test'
import { numberKeys } from '../data/grammar.js'
import { nounDeclensions, pronounDeclensions } from '../data/nouns/declensions.js'
import { lessons } from '../data/notes/curriculum.js'
import { quickChecks } from '../data/notes/quickChecks.js'
import { lrtParasmaipadaVerbs } from '../data/verbs/lrtParasmaipada.js'
import { toItransPreview } from './answerChecker.js'
import { verbsForLakara } from './formBreakdown.js'
import { itransSyllables } from './itransSyllables.js'
import { verbFormFor } from './notesExamples.js'
import { markedForms } from './richText.js'

const declensions = new Map([...nounDeclensions, ...pronounDeclensions].map((entry) => [entry.id, entry]))
const verbForms = new Set(['lat', 'lan', 'lrt'].flatMap((lakara) => verbsForLakara(lakara)).flatMap(({ forms }) => Object.values(forms).flat()))
const nounForms = new Set([...declensions.values()].flatMap(({ forms, alternativeForms = {} }) => [...Object.values(forms), ...Object.values(alternativeForms)].flat()).filter(Boolean))
const allQuestions = Object.entries(quickChecks).flatMap(([lessonId, questions]) => questions.map((question) => ({ lessonId, ...question })))

test('every lesson has three well-formed questions', () => {
  assert.deepEqual(Object.keys(quickChecks).sort(), lessons.map(({ id }) => id).sort())
  for (const questions of Object.values(quickChecks)) assert.equal(questions.length, 3)
  for (const { lessonId, prompt, options, answer, why } of allQuestions) {
    assert.equal(new Set(options).size, 3, `${lessonId}: ${prompt}`)
    assert.ok(options.includes(answer), `${lessonId}: ${prompt}`)
    assert.ok(why, `${lessonId}: ${prompt}`)
  }
})

test('answers that are Sanskrit forms match the verified paradigms', () => {
  let checked = 0
  for (const { lessonId, prompt, answer, verb, noun } of allQuestions) {
    if (verb) assert.equal(answer, verbFormFor(...verb), `${lessonId}: ${prompt}`)
    if (noun) assert.equal(answer, declensions.get(noun[0]).forms[noun[1]][numberKeys.indexOf(noun[2])], `${lessonId}: ${prompt}`)
    if (verb || noun) checked += 1
  }
  assert.ok(checked >= 19, `${checked} checked`)
  const noConnectingI = quickChecks['lrt-lakara'][1]
  const itOf = (root) => lrtParasmaipadaVerbs.find(({ id }) => id === verbsForLakara('lat').find(({ dhatu }) => dhatu === root).id).it
  for (const option of noConnectingI.options) assert.equal(itOf(option) === 'anit', option === noConnectingI.answer, option)
})

test('forms quoted in the explanations are verified forms', () => {
  for (const { lessonId, why } of allQuestions) {
    for (const { type, form } of markedForms(why)) assert.ok((type === 'verb' ? verbForms : nounForms).has(form), `${lessonId}: ${form}`)
  }
})

test('the correct option is not always in the same place', () => {
  const positions = allQuestions.map(({ options, answer }) => options.indexOf(answer))
  for (const position of [0, 1, 2]) assert.ok(positions.filter((value) => value === position).length >= 8, `position ${position}`)
})

test('ITRANS breaks between syllables and loses nothing', () => {
  assert.deepEqual(itransSyllables('kathayiShyati'), ['ka', 'tha', 'yi', 'Shya', 'ti'])
  assert.deepEqual(itransSyllables('naMsyataH'), ['naM', 'sya', 'taH'])
  assert.deepEqual(itransSyllables('bAlakAbhyAm'), ['bA', 'la', 'kA', 'bhyAm'])
  for (const form of [...verbForms, ...nounForms]) {
    const itrans = toItransPreview(form)
    const syllables = itransSyllables(itrans)
    assert.equal(syllables.join(''), itrans)
    for (const syllable of syllables) assert.ok(/[aAiIuUeo]/u.test(syllable) || syllable.includes('RR'), `${itrans}: ${syllable}`)
  }
})
