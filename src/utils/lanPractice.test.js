import assert from 'node:assert/strict'
import test from 'node:test'
import Sanscript from 'sanscript'
import { numberKeys, persons, personKeys } from '../data/grammar.js'
import { nounSubjects, pronounSubjects } from '../data/nouns/subjects.js'
import { getLakara } from '../data/verbs/lakaras.js'
import { lanParasmaipadaVerbs } from '../data/verbs/lanParasmaipada.js'
import { latParasmaipadaVerbs } from '../data/verbs/latParasmaipada.js'
import { consonantRows, semivowelKeys, sequenceToInsert, sibilantKeys, vowelKeys } from '../components/exercises/keyboardLayout.js'
import { checkAnswer } from './answerChecker.js'
import { acceptedAnswers, createPracticeSession, getQuestionBank } from './questionGenerator.js'

const lanBank = getQuestionBank('lan')

// Past stems (augment + present stem) written out independently of the data file. Every अ-stem
// लङ् परस्मैपद form is this stem + त्/ताम्/न्, ः/तम्/त, म्/आव/आम.
const pastStems = {
  path: 'अपठ', likh: 'अलिख', gam: 'अगच्छ', khad: 'अखाद', pa: 'अपिब', krid: 'अक्रीड', vad: 'अवद',
  has: 'अहस', dhav: 'अधाव', pach: 'अपच', nam: 'अनम', nrt: 'अनृत्य', drsh: 'अपश्य', stha: 'अतिष्ठ',
  pat: 'अपत', ish: 'ऐच्छ', kath: 'अकथय',
}
const pastParadigm = (stem) => ({
  prathama: [`${stem}त्`, `${stem}ताम्`, `${stem}न्`],
  madhyama: [`${stem}ः`, `${stem}तम्`, `${stem}त`],
  uttama: [`${stem}म्`, `${stem}ाव`, `${stem}ाम`],
})
// The two roots that are not अ-stems, written out in full.
const nonThematic = {
  kr: {
    prathama: ['अकरोत्', 'अकुरुताम्', 'अकुर्वन्'],
    madhyama: ['अकरोः', 'अकुरुतम्', 'अकुरुत'],
    uttama: ['अकरवम्', 'अकुर्व', 'अकुर्म'],
  },
  kri: {
    prathama: ['अक्रीणात्', 'अक्रीणीताम्', 'अक्रीणन्'],
    madhyama: ['अक्रीणाः', 'अक्रीणीतम्', 'अक्रीणीत'],
    uttama: ['अक्रीणाम्', 'अक्रीणीव', 'अक्रीणीम'],
  },
}
const expectedForms = (verbId) => nonThematic[verbId] ?? pastParadigm(pastStems[verbId])

const subjectInfo = new Map([
  ...pronounSubjects.map((pronoun) => [pronoun.form, pronoun]),
  ...nounSubjects.flatMap((noun) => Object.entries(noun.forms).map(([number, form]) => [form, { person: 'prathama', number }])),
])
const personKeyByLabel = Object.fromEntries(personKeys.map((key) => [persons[key].label, key]))
const find = (verbId, subject) => lanBank.find((question) => question.verbId === verbId && question.subject === subject)

test('लङ् is labelled and linked to its notes lesson', () => {
  const lan = getLakara('lan')
  assert.equal(lan.available, true)
  assert.equal(lan.label, 'लङ् लकारः')
  assert.equal(lan.notesLessonId, 'lan-lakara')
  assert.equal(lan.pada, 'परस्मैपदम्')
})

test('the roots come from six गणाः, including a vowel-initial root and two non-अ-stems', () => {
  const ganas = new Set(latParasmaipadaVerbs.map(({ gana }) => gana))
  assert.deepEqual([...ganas].sort(), ['चुरादिः', 'तनादिः', 'तुदादिः', 'दिवादिः', 'भ्वादिः', 'क्र्यादिः'].sort())
  assert.equal(latParasmaipadaVerbs.find(({ id }) => id === 'ish').forms.prathama[0], 'इच्छति')
})

test('every root has the full लङ् paradigm, matching independently written forms', () => {
  assert.deepEqual([...Object.keys(pastStems), ...Object.keys(nonThematic)].sort(), lanParasmaipadaVerbs.map(({ id }) => id).sort())
  for (const verb of lanParasmaipadaVerbs) assert.deepEqual(verb.forms, expectedForms(verb.id), verb.id)
})

test('the augment is अ before a consonant and आ (merged by वृद्धि) before a vowel', () => {
  for (const verb of lanParasmaipadaVerbs) {
    const forms = personKeys.flatMap((person) => verb.forms[person])
    if (verb.id === 'ish') assert.ok(forms.every((form) => form.startsWith('ऐ')), verb.id)
    else assert.ok(forms.every((form) => form.startsWith('अ') && !form.startsWith('आ')), verb.id)
  }
})

test('every लङ् question is labelled लङ् and its answer agrees with the subject', () => {
  assert.ok(lanBank.length > 150, `${lanBank.length} questions`)
  assert.equal(new Set(lanBank.map(({ id }) => id)).size, lanBank.length)
  for (const question of lanBank) {
    const subject = subjectInfo.get(question.subject)
    const index = numberKeys.indexOf(subject.number)
    assert.equal(question.lakaraId, 'lan')
    assert.equal(question.lakara, 'लङ्')
    assert.equal(personKeyByLabel[question.person], subject.person, question.id)
    assert.equal(question.answer, expectedForms(question.verbId)[subject.person][index], question.id)
    assert.deepEqual(acceptedAnswers(question), [question.answer], question.id)
  }
})

test('representative forms across all nine person–number cells and several गणाः', () => {
  const cases = [
    ['path', 'सः', 'अपठत्'], ['gam', 'तौ', 'अगच्छताम्'], ['krid', 'ते', 'अक्रीडन्'],
    ['ish', 'त्वम्', 'ऐच्छः'], ['nrt', 'युवाम्', 'अनृत्यतम्'], ['kath', 'यूयम्', 'अकथयत'],
    ['kri', 'अहम्', 'अक्रीणाम्'], ['kr', 'आवाम्', 'अकुर्व'], ['likh', 'वयम्', 'अलिखाम'],
    ['kri', 'सः', 'अक्रीणात्'], ['kr', 'ते', 'अकुर्वन्'], ['ish', 'वयम्', 'ऐच्छाम'],
  ]
  for (const [verbId, subject, form] of cases) {
    const question = find(verbId, subject)
    assert.ok(question, `${verbId} ${subject}`)
    assert.equal(question.answer, form, `${verbId} ${subject}`)
  }
  for (const verbId of Object.keys(pastStems).concat(Object.keys(nonThematic))) {
    const cells = new Set(lanBank.filter((question) => question.verbId === verbId).map(({ person, number }) => `${person} ${number}`))
    assert.equal(cells.size, 9, verbId)
  }
})

test('every लङ् answer can be entered in Devanagari, in ITRANS and on the on-screen keyboard', () => {
  // A lone ITRANS H or M (after a vowel other than अ) is typed with the अः or अं key.
  const keys = [...vowelKeys.map((key) => ({ ...key, isVowel: true })), ...consonantRows.flat(), ...semivowelKeys, ...sibilantKeys,
    { sequence: 'H', press: 'aH', isVowel: true }, { sequence: 'M', press: 'aM', isVowel: true }]
    .sort((first, second) => second.sequence.length - first.sequence.length)
  for (const answer of new Set(lanBank.map(({ answer }) => answer))) {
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

test('missing augments, wrong augments, other tenses and dropped viramas are rejected', () => {
  const rejects = [
    ['path', 'सः', ['पठत्', 'पठति', 'पठिष्यति', 'अपठत', 'अपठः', 'paThat', 'apaThati']],
    ['path', 'यूयम्', ['अपठत्', 'अपठथ']],
    ['ish', 'सः', ['अइच्छत्', 'आइच्छत्', 'इच्छत्', 'एच्छत्', 'a_ichChat']],
    ['kri', 'अहम्', ['अक्रीणम्', 'अक्रीणामि']],
    ['kr', 'अहम्', ['अकरोम्', 'अकुरुम्']],
  ]
  for (const [verbId, subject, wrongs] of rejects) {
    const question = find(verbId, subject)
    for (const wrong of wrongs) assert.equal(checkAnswer(wrong, acceptedAnswers(question)), false, `${verbId} ${subject}: ${wrong}`)
  }
  // The correct ITRANS spellings are accepted.
  assert.equal(checkAnswer('apaThat', 'अपठत्'), true)
  assert.equal(checkAnswer('aichChat', 'ऐच्छत्'), true)
})

test('लङ् sessions have ten distinct questions and reach every root over time', () => {
  for (let seed = 1; seed <= 50; seed += 1) {
    let state = seed
    const random = () => ((state = (state * 16807) % 2147483647) / 2147483647)
    const session = createPracticeSession(10, random, lanBank)
    assert.equal(new Set(session.map(({ id }) => id)).size, 10)
    assert.ok(session.every(({ lakaraId }) => lakaraId === 'lan'))
  }
  const roots = new Set()
  const counts = { pronoun: 0, noun: 0 }
  for (let index = 0; index < 200; index += 1) {
    for (const question of createPracticeSession(10, Math.random, lanBank)) {
      roots.add(question.verbId)
      counts[question.subjectType] += 1
    }
  }
  assert.equal(roots.size, lanParasmaipadaVerbs.length)
  assert.ok(counts.pronoun > 700 && counts.noun > 700, JSON.stringify(counts))
})
