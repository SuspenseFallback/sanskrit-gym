import assert from 'node:assert/strict'
import test from 'node:test'
import { numberKeys, personKeys } from '../data/grammar.js'
import { nounSubjects, pronounSubjects } from '../data/nouns/subjects.js'
import * as notes from '../data/notes/latLakaraNotes.js'
import { latParasmaipadaVerbs } from '../data/verbs/latParasmaipada.js'
import { formBreakdown } from './formBreakdown.js'
import { resolveExample, verbFormFor } from './notesExamples.js'

const nounNumberByEnding = (subject) => {
  // Nominative endings of the noun types used in the notes.
  if (/ाः$/u.test(subject)) return 'plural'
  if (/ौ$/u.test(subject)) return 'dual'
  if (/(?:ानि|ाणि)$/u.test(subject)) return 'plural'
  if (/े$/u.test(subject)) return 'dual'
  if (/(?:ः|ा|म्)$/u.test(subject)) return 'singular'
  return null
}

const pronounByForm = new Map(pronounSubjects.map((pronoun) => [pronoun.form, pronoun]))
const knownNounForms = new Map(nounSubjects.flatMap((noun) => Object.entries(noun.forms).map(([number, form]) => [form, number])))

function expectedAgreement(subject) {
  if (subject === 'रामः सीता च') return { person: 'prathama', number: 'dual' }
  const pronoun = pronounByForm.get(subject)
  if (pronoun) return { person: pronoun.person, number: pronoun.number }
  return { person: 'prathama', number: knownNounForms.get(subject) ?? nounNumberByEnding(subject) }
}

const allExamples = [
  ...notes.introExamples, ...notes.personExamples, ...notes.numberExamples, ...notes.dualPronounExamples,
  ...notes.agreementExamples, ...notes.genderExamples, ...notes.sameVerbAcrossGenders, ...notes.workedExamples,
  ...notes.commonMistakes.flatMap(({ examples }) => examples),
]

test('every अ-stem breakdown rebuilds the stored form', () => {
  for (const verb of latParasmaipadaVerbs.filter(({ stem }) => stem)) {
    personKeys.forEach((person) => numberKeys.forEach((_, index) => {
      const { base, ending } = formBreakdown(verb, person, index)
      const form = verb.forms[person][index]
      // -अन्ति merges with the stem's final अ, leaving -न्ति on the written word.
      const rebuilt = ending === 'अन्ति' ? `${base}न्ति` : base + ending
      assert.equal(rebuilt, form, `${verb.dhatu} ${person} ${index}`)
    }))
  }
})

test('कृ breakdowns match the stored forms after the stated sound changes', () => {
  const kr = latParasmaipadaVerbs.find(({ dhatu }) => dhatu === 'कृ')
  const rebuilt = personKeys.map((person) => [0, 1, 2].map((index) => {
    const { base, ending } = formBreakdown(kr, person, index)
    return `${base}+${ending}`
  }))
  assert.deepEqual(rebuilt, [
    ['करो+ति', 'कुरु+तः', 'कुरु+अन्ति'],
    ['करो+सि', 'कुरु+थः', 'कुरु+थ'],
    ['करो+मि', 'कुरु+वः', 'कुरु+मः'],
  ])
  assert.deepEqual(kr.forms.prathama, ['करोति', 'कुरुतः', 'कुर्वन्ति'])
  assert.deepEqual(kr.forms.madhyama, ['करोषि', 'कुरुथः', 'कुरुथ'])
  assert.deepEqual(kr.forms.uttama, ['करोमि', 'कुर्वः', 'कुर्मः'])
})

test('every verb has a pattern, and only कृ and क्री lack an अ-stem', () => {
  const patterns = Object.fromEntries(latParasmaipadaVerbs.map(({ dhatu, pattern }) => [dhatu, pattern]))
  assert.deepEqual(Object.entries(patterns).filter(([, pattern]) => pattern === 'special-stem').map(([root]) => root), ['गम्', 'पा', 'दृश्', 'स्था', 'इष्'])
  assert.equal(patterns['नृत्'], 'root-ya')
  assert.equal(patterns['कथ्'], 'root-aya')
  assert.deepEqual(Object.entries(patterns).filter(([, pattern]) => pattern === 'irregular').map(([root]) => root), ['कृ'])
  assert.equal(patterns['क्री'], 'root-na')
  assert.ok(latParasmaipadaVerbs.every(({ pattern, stem, breakdown }) => (['irregular', 'root-na'].includes(pattern) ? breakdown && !stem : stem && /[क-ह]$/u.test(stem))))
})

test('every notes example resolves to a verified form that agrees with its subject', () => {
  for (const example of allExamples) {
    const resolved = resolveExample(example)
    assert.ok(resolved, `${example.subject} (${example.dhatu}) did not resolve`)
    const agreement = expectedAgreement(example.subject)
    assert.equal(example.person, agreement.person, `${example.subject} person`)
    assert.equal(example.number, agreement.number, `${example.subject} number`)
    assert.match(resolved.sanskrit, /।$/u)
    assert.ok(resolved.itrans && !/[ऀ-ॿ]/u.test(resolved.itrans), resolved.itrans)
  }
})

test('the sentences requested in the brief appear exactly', () => {
  const sentences = new Set(allExamples.map((example) => resolveExample(example).sanskrit))
  for (const sentence of ['सः पठति।', 'त्वम् पठसि।', 'अहम् पठामि।', 'रामः पठति।', 'रामौ पठतः।', 'रामाः पठन्ति।', 'सीता लिखति।', 'बालिके लिखतः।', 'फलानि पतन्ति।']) {
    assert.ok(sentences.has(sentence), sentence)
  }
})

test('every "wrong" form in Common mistakes really differs from the correct form', () => {
  for (const mistake of notes.commonMistakes) {
    for (const example of mistake.examples) {
      const correct = verbFormFor(example.dhatu, example.person, example.number)
      assert.notEqual(example.wrong, correct, `${mistake.id}: ${example.subject} ${example.wrong}`)
    }
  }
})

test('the nominative endings table matches the noun data', () => {
  for (const row of notes.nominativeEndingRows) {
    const noun = nounSubjects.find(({ stem }) => stem === row.example)
    assert.deepEqual(row.forms, [noun.forms.singular, noun.forms.dual, noun.forms.plural], row.example)
  }
})

test('worked examples reach the form in the table', () => {
  const answers = notes.workedExamples.map((example) => resolveExample(example).verb)
  assert.deepEqual(answers, ['क्रीडतः', 'पश्यथ', 'कुर्मः', 'पतन्ति'])
})
