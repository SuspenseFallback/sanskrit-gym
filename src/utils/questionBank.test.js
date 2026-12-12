import assert from 'node:assert/strict'
import test from 'node:test'
import Sanscript from 'sanscript'
import { numberKeys, personKeys } from '../data/grammar.js'
import { nounSubjects, pronounSubjects } from '../data/nouns/subjects.js'
import { latParasmaipadaVerbs } from '../data/verbs/latParasmaipada.js'
import {
  consonantRows,
  semivowelKeys,
  sequenceToInsert,
  sibilantKeys,
  vowelKeys,
} from '../components/exercises/keyboardLayout.js'
import { checkAnswer } from './answerChecker.js'
import { createPracticeSession, questionBank } from './questionGenerator.js'

const verbByRoot = Object.fromEntries(latParasmaipadaVerbs.map((verb) => [verb.dhatu, verb]))

// Thematic (अ-stem) present: stem + ति/तः/अन्ति, सि/थः/थ, आमि/आवः/आमः.
function thematicParadigm(stem) {
  return {
    prathama: [`${stem}ति`, `${stem}तः`, `${stem}न्ति`],
    madhyama: [`${stem}सि`, `${stem}थः`, `${stem}थ`],
    uttama: [`${stem}ामि`, `${stem}ावः`, `${stem}ामः`],
  }
}

const thematicStems = {
  'पठ्': 'पठ', 'लिख्': 'लिख', 'गम्': 'गच्छ', 'खाद्': 'खाद', 'पा': 'पिब',
  'क्रीड्': 'क्रीड', 'वद्': 'वद', 'हस्': 'हस', 'धाव्': 'धाव', 'पच्': 'पच',
  'नम्': 'नम', 'नृत्': 'नृत्य', 'दृश्': 'पश्य', 'स्था': 'तिष्ठ', 'पत्': 'पत',
  'इष्': 'इच्छ', 'कथ्': 'कथय',
}

test('the bank has the 15 requested roots plus पत्, इष्, कथ् and क्री, each with a unique id', () => {
  const requested = ['पठ्', 'लिख्', 'गम्', 'खाद्', 'पा', 'क्रीड्', 'वद्', 'हस्', 'धाव्', 'पच्', 'नम्', 'नृत्', 'दृश्', 'स्था', 'कृ']
  for (const root of requested) assert.ok(verbByRoot[root], root)
  assert.equal(latParasmaipadaVerbs.length, 19)
  assert.equal(new Set(latParasmaipadaVerbs.map(({ id }) => id)).size, 19)
  assert.ok(latParasmaipadaVerbs.every(({ meaning }) => /^to [a-z]+$/u.test(meaning)))
})

test('every thematic verb matches the अ-stem लट् परस्मैपद pattern from its stem', () => {
  for (const [root, stem] of Object.entries(thematicStems)) {
    assert.deepEqual(verbByRoot[root].forms, thematicParadigm(stem), root)
  }
})

test('कृ uses its strong and weak तनादि stems', () => {
  assert.deepEqual(verbByRoot['कृ'].forms, {
    prathama: ['करोति', 'कुरुतः', 'कुर्वन्ति'],
    madhyama: ['करोषि', 'कुरुथः', 'कुरुथ'],
    uttama: ['करोमि', 'कुर्वः', 'कुर्मः'],
  })
})

test('every verb has all nine forms, all distinct', () => {
  for (const verb of latParasmaipadaVerbs) {
    const forms = personKeys.flatMap((person) => verb.forms[person])
    assert.equal(forms.length, 9, verb.dhatu)
    assert.equal(new Set(forms).size, 9, verb.dhatu)
  }
})

test('noun nominative forms follow their declension and gender', () => {
  const endings = {
    'पुंलिङ्गम्': { singular: 'ः', dual: 'ौ', plural: 'ाः' },
    'स्त्रीलिङ्गम्': { singular: 'ा', dual: 'े', plural: 'ाः' },
    'नपुंसकलिङ्गम्': { singular: 'म्', dual: 'े', plural: /ा[नण]ि$/u },
  }
  for (const noun of nounSubjects) {
    for (const [number, form] of Object.entries(noun.forms)) {
      const ending = endings[noun.gender][number]
      const base = noun.stem.replace(/ा$/u, '')
      assert.ok(form.startsWith(base), `${form} starts with ${base}`)
      assert.ok(ending instanceof RegExp ? ending.test(form) : form.endsWith(ending), `${form} (${noun.gender} ${number})`)
    }
  }
  // णत्वम्: न becomes ण after ऋ, र् or ष् in the same word.
  const neuterPlurals = Object.fromEntries(nounSubjects.filter(({ gender }) => gender === 'नपुंसकलिङ्गम्').map(({ stem, forms }) => [stem, forms.plural]))
  assert.deepEqual(neuterPlurals, {
    'फल': 'फलानि', 'पुस्तक': 'पुस्तकानि', 'पुष्प': 'पुष्पाणि', 'पत्र': 'पत्राणि',
    'जल': undefined, 'गृह': 'गृहाणि', 'वन': 'वनानि',
  })
})

test('proper names and जलम् are only used in the singular', () => {
  for (const stem of ['राम', 'सीता', 'रमा', 'जल']) {
    assert.deepEqual(Object.keys(nounSubjects.find((noun) => noun.stem === stem).forms), ['singular'], stem)
  }
})

test('every question agrees in person and number with its subject', () => {
  const subjectInfo = new Map([
    ...pronounSubjects.map((pronoun) => [pronoun.form, pronoun]),
    ...nounSubjects.flatMap((noun) => Object.entries(noun.forms).map(([number, form]) => [form, { person: 'prathama', number, category: noun.category }])),
  ])
  for (const question of questionBank) {
    const subject = subjectInfo.get(question.subject)
    const verb = verbByRoot[question.dhatu]
    assert.ok(subject && verb, question.id)
    assert.equal(question.answer, verb.forms[subject.person][numberKeys.indexOf(subject.number)], question.id)
    assert.ok(verb.subjects.includes(subject.category), `${question.id} is not a sensible pairing`)
    if (subjectInfo.get(question.subject) && question.subjectType === 'noun') assert.equal(question.person, 'प्रथमपुरुषः')
  }
})

test('inanimate subjects only fall or stand; animals never read, write or speak', () => {
  const nounCategory = new Map(nounSubjects.flatMap((noun) => Object.values(noun.forms).map((form) => [form, noun.category])))
  for (const question of questionBank.filter(({ subjectType }) => subjectType === 'noun')) {
    const category = nounCategory.get(question.subject)
    if (category === 'object') assert.equal(question.dhatu, 'पत्', question.id)
    if (category === 'building') assert.equal(question.dhatu, 'स्था', question.id)
    if (category === 'animal') assert.ok(!['पठ्', 'लिख्', 'वद्', 'हस्', 'पच्', 'नम्', 'नृत्', 'कृ'].includes(question.dhatu), question.id)
    assert.ok(!['plant', 'place'].includes(category), question.id)
  }
})

test('the example sentences from the brief are in the bank', () => {
  const has = (subject, answer) => questionBank.some((question) => question.subject === subject && question.answer === answer)
  for (const [subject, answer] of [['रामः', 'पठति'], ['बालकौ', 'गच्छतः'], ['छात्राः', 'लिखन्ति'], ['सीता', 'हसति'], ['बालिके', 'क्रीडतः'], ['शिक्षकाः', 'वदन्ति'], ['फलानि', 'पतन्ति']]) {
    assert.ok(has(subject, answer), `${subject} ${answer}`)
  }
})

test('the bank has no duplicate questions', () => {
  assert.equal(new Set(questionBank.map(({ id }) => id)).size, questionBank.length)
  assert.equal(new Set(questionBank.map(({ subject, dhatu }) => `${subject} ${dhatu}`)).size, questionBank.length)
})

test('every answer is accepted in Devanagari, in ITRANS, and when typed on the on-screen keyboard', () => {
  // A lone ITRANS H or M (after a vowel other than अ) is typed with the अः or अं key.
  const keys = [...vowelKeys.map((key) => ({ ...key, isVowel: true })), ...consonantRows.flat(), ...semivowelKeys, ...sibilantKeys,
    { sequence: 'H', press: 'aH', isVowel: true }, { sequence: 'M', press: 'aM', isVowel: true }]
    .sort((first, second) => second.sequence.length - first.sequence.length)
  const answers = new Set(questionBank.map(({ answer }) => answer))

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

test('sessions mix pronoun and noun subjects and never repeat a question', () => {
  for (let seed = 1; seed <= 50; seed += 1) {
    let state = seed
    const random = () => ((state = (state * 16807) % 2147483647) / 2147483647)
    const session = createPracticeSession(10, random)
    assert.equal(new Set(session.map(({ id }) => id)).size, 10)
  }
  const counts = { pronoun: 0, noun: 0 }
  for (let index = 0; index < 200; index += 1) {
    for (const question of createPracticeSession(10)) counts[question.subjectType] += 1
  }
  assert.ok(counts.pronoun > 700 && counts.noun > 700, JSON.stringify(counts))
})
