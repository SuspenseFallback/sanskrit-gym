import assert from 'node:assert/strict'
import test from 'node:test'
import Sanscript from 'sanscript'
import { numberKeys } from '../data/grammar.js'
import { aaFeminineNouns } from '../data/nouns/aaFeminine.js'
import { aMasculineNouns } from '../data/nouns/aMasculine.js'
import { aNeuterNouns } from '../data/nouns/aNeuter.js'
import { iFeminineNouns } from '../data/nouns/iFeminine.js'
import { iiFeminineNouns } from '../data/nouns/iiFeminine.js'
import { iMasculineNouns } from '../data/nouns/iMasculine.js'
import { uMasculineNouns } from '../data/nouns/uMasculine.js'
import { uNeuterNouns } from '../data/nouns/uNeuter.js'
import { caseKeys, nounDeclensions } from '../data/nouns/declensions.js'
import { formNote, natvaTrigger } from '../data/nouns/declensionRules.js'
import { nounSubjects } from '../data/nouns/subjects.js'
import { getNounSession, nounClasses, nounSessionId } from '../data/nouns/nounClasses.js'
import { consonantRows, semivowelKeys, sequenceToInsert, sibilantKeys, vowelKeys } from '../components/exercises/keyboardLayout.js'
import { routeFromLocation, urlForRoute } from '../hooks/useRoute.js'
import { checkAnswer, toItransPreview } from './answerChecker.js'
import { acceptedAnswers } from './questionGenerator.js'
import { buildNounQuestions, createNounQuestions } from './nounQuestionGenerator.js'

const at = (path) => routeFromLocation({ pathname: path, search: '', hash: '' })
const allNouns = [
  ...aMasculineNouns, ...aaFeminineNouns, ...aNeuterNouns, ...iMasculineNouns,
  ...uMasculineNouns, ...iiFeminineNouns, ...iFeminineNouns, ...uNeuterNouns,
]
const questionFor = (nounId, caseKey, number) => buildNounQuestions(allNouns)
  .find((question) => question.nounId === nounId && question.caseKey === caseKey && question.numberKey === number)

// The reference tables, written out in IAST independently of the data files.
const referenceTables = {
  rama: {
    prathama: 'rāmaḥ rāmau rāmāḥ',
    dvitiya: 'rāmam rāmau rāmān',
    tritiya: 'rāmeṇa rāmābhyām rāmaiḥ',
    chaturthi: 'rāmāya rāmābhyām rāmebhyaḥ',
    panchami: 'rāmāt rāmābhyām rāmebhyaḥ',
    shashthi: 'rāmasya rāmayoḥ rāmāṇām',
    saptami: 'rāme rāmayoḥ rāmeṣu',
    sambodhana: 'rāma rāmau rāmāḥ',
  },
  ramaa: {
    prathama: 'ramā rame ramāḥ',
    dvitiya: 'ramām rame ramāḥ',
    tritiya: 'ramayā ramābhyām ramābhiḥ',
    chaturthi: 'ramāyai ramābhyām ramābhyaḥ',
    panchami: 'ramāyāḥ ramābhyām ramābhyaḥ',
    shashthi: 'ramāyāḥ ramayoḥ ramāṇām',
    saptami: 'ramāyām ramayoḥ ramāsu',
    sambodhana: 'rame rame ramāḥ',
  },
  hari: {
    prathama: 'hariḥ harī harayaḥ',
    dvitiya: 'harim harī harīn',
    tritiya: 'hariṇā haribhyām haribhiḥ',
    chaturthi: 'haraye haribhyām haribhyaḥ',
    panchami: 'hareḥ haribhyām haribhyaḥ',
    shashthi: 'hareḥ haryoḥ harīṇām',
    saptami: 'harau haryoḥ hariṣu',
    sambodhana: 'hare harī harayaḥ',
  },
  guru: {
    prathama: 'guruḥ gurū guravaḥ',
    dvitiya: 'gurum gurū gurūn',
    tritiya: 'guruṇā gurubhyām gurubhiḥ',
    chaturthi: 'gurave gurubhyām gurubhyaḥ',
    panchami: 'guroḥ gurubhyām gurubhyaḥ',
    shashthi: 'guroḥ gurvoḥ gurūṇām',
    saptami: 'gurau gurvoḥ guruṣu',
    sambodhana: 'guro gurū guravaḥ',
  },
  nadi: {
    prathama: 'nadī nadyau nadyaḥ',
    dvitiya: 'nadīm nadyau nadīḥ',
    tritiya: 'nadyā nadībhyām nadībhiḥ',
    chaturthi: 'nadyai nadībhyām nadībhyaḥ',
    panchami: 'nadyāḥ nadībhyām nadībhyaḥ',
    shashthi: 'nadyāḥ nadyoḥ nadīnām',
    saptami: 'nadyām nadyoḥ nadīṣu',
    sambodhana: 'nadi nadyau nadyaḥ',
  },
  mati: {
    prathama: 'matiḥ matī matayaḥ',
    dvitiya: 'matim matī matīḥ',
    tritiya: 'matyā matibhyām matibhiḥ',
    chaturthi: 'matyai|mataye matibhyām matibhyaḥ',
    panchami: 'matyāḥ|mateḥ matibhyām matibhyaḥ',
    shashthi: 'matyāḥ|mateḥ matyoḥ matīnām',
    saptami: 'matyām|matau matyoḥ matiṣu',
    sambodhana: 'mate matī matayaḥ',
  },
  madhu: {
    prathama: 'madhu madhunī madhūni',
    dvitiya: 'madhu madhunī madhūni',
    tritiya: 'madhunā madhubhyām madhubhiḥ',
    chaturthi: 'madhune madhubhyām madhubhyaḥ',
    panchami: 'madhunaḥ madhubhyām madhubhyaḥ',
    shashthi: 'madhunaḥ madhunoḥ madhūnām',
    saptami: 'madhuni madhunoḥ madhuṣu',
    sambodhana: 'madhu|madho madhunī madhūni',
  },
  phala: {
    prathama: 'phalam phale phalāni',
    dvitiya: 'phalam phale phalāni',
    tritiya: 'phalena phalābhyām phalaiḥ',
    chaturthi: 'phalāya phalābhyām phalebhyaḥ',
    panchami: 'phalāt phalābhyām phalebhyaḥ',
    shashthi: 'phalasya phalayoḥ phalānām',
    saptami: 'phale phalayoḥ phaleṣu',
    sambodhana: 'phala phale phalāni',
  },
}

for (const [nounId, table] of Object.entries(referenceTables)) {
  test(`all 24 forms of ${nounId} match an independently written table`, () => {
    assert.deepEqual(Object.keys(table), caseKeys)
    let checked = 0
    for (const [caseKey, row] of Object.entries(table)) {
      row.split(' ').forEach((iast, index) => {
        // "a|b" lists two equally correct forms; the first is the one the app shows.
        const forms = iast.split('|').map((form) => Sanscript.t(form, 'iast', 'devanagari'))
        const question = questionFor(nounId, caseKey, numberKeys[index])
        assert.equal(question.answer, forms[0])
        assert.deepEqual(acceptedAnswers(question).filter((form) => !form.startsWith('हे ')), forms)
        checked += 1
      })
    }
    assert.equal(checked, 24)
  })
}

// Endings added to the stem (for the other stems, to the stem without its final vowel), by class.
const classEndings = {
  'a-masculine': (n) => ({
    prathama: ['ः', 'ौ', 'ाः'], dvitiya: ['म्', 'ौ', 'ान्'], tritiya: [`े${n}`, 'ाभ्याम्', 'ैः'], chaturthi: ['ाय', 'ाभ्याम्', 'ेभ्यः'],
    panchami: ['ात्', 'ाभ्याम्', 'ेभ्यः'], shashthi: ['स्य', 'योः', `ा${n}ाम्`], saptami: ['े', 'योः', 'ेषु'], sambodhana: ['', 'ौ', 'ाः'],
  }),
  'i-masculine': (n) => ({
    prathama: ['िः', 'ी', 'यः'], dvitiya: ['िम्', 'ी', 'ीन्'], tritiya: [`ि${n}ा`, 'िभ्याम्', 'िभिः'], chaturthi: ['ये', 'िभ्याम्', 'िभ्यः'],
    panchami: ['ेः', 'िभ्याम्', 'िभ्यः'], shashthi: ['ेः', '्योः', `ी${n}ाम्`], saptami: ['ौ', '्योः', 'िषु'], sambodhana: ['े', 'ी', 'यः'],
  }),
  'aa-feminine': (n) => ({
    prathama: ['ा', 'े', 'ाः'], dvitiya: ['ाम्', 'े', 'ाः'], tritiya: ['या', 'ाभ्याम्', 'ाभिः'], chaturthi: ['ायै', 'ाभ्याम्', 'ाभ्यः'],
    panchami: ['ायाः', 'ाभ्याम्', 'ाभ्यः'], shashthi: ['ायाः', 'योः', `ा${n}ाम्`], saptami: ['ायाम्', 'योः', 'ासु'], sambodhana: ['े', 'े', 'ाः'],
  }),
  'u-masculine': (n) => ({
    prathama: ['ुः', 'ू', 'वः'], dvitiya: ['ुम्', 'ू', 'ून्'], tritiya: [`ु${n}ा`, 'ुभ्याम्', 'ुभिः'], chaturthi: ['वे', 'ुभ्याम्', 'ुभ्यः'],
    panchami: ['ोः', 'ुभ्याम्', 'ुभ्यः'], shashthi: ['ोः', '्वोः', `ू${n}ाम्`], saptami: ['ौ', '्वोः', 'ुषु'], sambodhana: ['ो', 'ू', 'वः'],
  }),
  'ii-feminine': (n) => ({
    prathama: ['ी', '्यौ', '्यः'], dvitiya: ['ीम्', '्यौ', 'ीः'], tritiya: ['्या', 'ीभ्याम्', 'ीभिः'], chaturthi: ['्यै', 'ीभ्याम्', 'ीभ्यः'],
    panchami: ['्याः', 'ीभ्याम्', 'ीभ्यः'], shashthi: ['्याः', '्योः', `ी${n}ाम्`], saptami: ['्याम्', '्योः', 'ीषु'], sambodhana: ['ि', '्यौ', '्यः'],
  }),
  'i-feminine': (n) => ({
    prathama: ['िः', 'ी', 'यः'], dvitiya: ['िम्', 'ी', 'ीः'], tritiya: ['्या', 'िभ्याम्', 'िभिः'], chaturthi: ['्यै', 'िभ्याम्', 'िभ्यः'],
    panchami: ['्याः', 'िभ्याम्', 'िभ्यः'], shashthi: ['्याः', '्योः', `ी${n}ाम्`], saptami: ['्याम्', '्योः', 'िषु'], sambodhana: ['े', 'ी', 'यः'],
  }),
  'u-neuter': (n) => ({
    prathama: ['ु', `ु${n}ी`, `ू${n}ि`], dvitiya: ['ु', `ु${n}ी`, `ू${n}ि`], tritiya: [`ु${n}ा`, 'ुभ्याम्', 'ुभिः'], chaturthi: [`ु${n}े`, 'ुभ्याम्', 'ुभ्यः'],
    panchami: [`ु${n}ः`, 'ुभ्याम्', 'ुभ्यः'], shashthi: [`ु${n}ः`, `ु${n}ोः`, `ू${n}ाम्`], saptami: [`ु${n}ि`, `ु${n}ोः`, 'ुषु'], sambodhana: ['ु', `ु${n}ी`, `ू${n}ि`],
  }),
  'a-neuter': (n) => ({
    prathama: ['म्', 'े', `ा${n}ि`], dvitiya: ['म्', 'े', `ा${n}ि`], tritiya: [`े${n}`, 'ाभ्याम्', 'ैः'], chaturthi: ['ाय', 'ाभ्याम्', 'ेभ्यः'],
    panchami: ['ात्', 'ाभ्याम्', 'ेभ्यः'], shashthi: ['स्य', 'योः', `ा${n}ाम्`], saptami: ['े', 'योः', 'ेषु'], sambodhana: ['', 'े', `ा${n}ि`],
  }),
}
const retroflex = new Set(['rama', 'nara', 'vrksha', 'ramaa', 'chatra-f', 'pushpa', 'patra', 'grha', 'hari', 'rishi', 'giri',
  'guru', 'shatru', 'taru', 'nari', 'nagari', 'ratri', 'ashru', 'daru'])

test('every noun follows the endings of its own class, with ण exactly where the rule requires it', () => {
  for (const { id, nouns } of nounClasses.filter(({ available }) => available)) {
    for (const noun of nouns) {
      assert.equal(Boolean(natvaTrigger(noun.stem)), retroflex.has(noun.id), noun.stem)
      const base = noun.stem.replace(/[ािीु]$/u, '')
      const endings = classEndings[id](retroflex.has(noun.id) ? 'ण' : 'न')
      assert.deepEqual(noun.forms, Object.fromEntries(caseKeys.map((key) => [key, endings[key].map((ending) => base + ending)])), noun.id)
    }
  }
})

test('nominatives agree with the subjects used in verb practice', () => {
  let compared = 0
  for (const noun of allNouns) {
    const subject = nounSubjects.find(({ stem }) => stem === noun.stem)
    if (!subject) continue
    for (const [number, form] of Object.entries(subject.forms)) {
      assert.equal(noun.forms.prathama[numberKeys.indexOf(number)], form)
      compared += 1
    }
  }
  assert.ok(compared > 30, String(compared))
})

test('the णत्व rule gives the standard results for other words, and notes only the forms it changes', () => {
  assert.equal(natvaTrigger('राम'), 'र्')
  assert.equal(natvaTrigger('वृक्ष'), 'ष्')
  for (const stem of ['छात्र', 'शिक्षक', 'पुत्र', 'सूर्य', 'नृप']) assert.ok(natvaTrigger(stem), stem)
  for (const stem of ['रथ', 'अर्जुन', 'लक्ष्मण', 'कृष्ण', 'जन', 'राजस']) assert.equal(natvaTrigger(stem), null, stem)
  const noted = (nouns) => [...new Set(buildNounQuestions(nouns).filter(({ note }) => note).map(({ answer }) => answer))].sort()
  assert.deepEqual(noted(aMasculineNouns), ['नराणाम्', 'नरेण', 'रामाणाम्', 'रामेण', 'वृक्षाणाम्', 'वृक्षेण'])
  assert.deepEqual(noted(aaFeminineNouns), ['रमाणाम्', 'छात्राणाम्'].sort())
  assert.deepEqual(noted(aNeuterNouns), ['गृहाणाम्', 'गृहाणि', 'गृहेण', 'पत्राणाम्', 'पत्राणि', 'पत्रेण', 'पुष्पाणाम्', 'पुष्पाणि', 'पुष्पेण'].sort())
  assert.equal(formNote(aMasculineNouns[0], 'dvitiya', 'plural'), null)
})

test('the notes on इकारान्त nouns describe the change each form really has', () => {
  // What stands in the place of the stem's इ, read from the form itself.
  const changeIn = (noun, form) => {
    const rest = form.slice(noun.stem.length - 1)
    if (rest.startsWith('ि')) return null
    if (rest.startsWith('ी')) return 'becomes long ई'
    if (rest.startsWith('े')) return 'becomes ए'
    if (rest.startsWith('य')) return 'becomes अय्'
    if (rest.startsWith('्य')) return 'becomes य्'
    return rest.startsWith('ौ') ? 'औ replaces' : 'unexpected'
  }
  for (const noun of iMasculineNouns) {
    for (const question of buildNounQuestions([noun])) {
      const change = changeIn(noun, question.answer)
      if (change) assert.ok(question.note.includes(change), `${question.id}: ${question.note}`)
      else assert.ok(!/इ/u.test(question.note ?? ''), `${question.id}: ${question.note}`)
      assert.equal(Boolean(question.note?.includes('ण्')), question.answer.slice(noun.stem.length).includes('ण'), question.id)
    }
  }
  assert.equal(questionFor('hari', 'shashthi', 'plural').note, 'The इ becomes long ई. The र् in हरि turns न् into ण्.')
})

test('the notes on the other changing stems describe the change each form really has', () => {
  // What follows the consonant before the stem's last vowel, and what the note must then say.
  const changes = {
    'उकारान्त पुंलिङ्गम्': [[/^ु/u, null], [/^ू/u, 'becomes long ऊ'], [/^ो/u, 'becomes ओ'], [/^व/u, 'becomes अव्'], [/^्व/u, 'becomes व्'], [/^ौ/u, 'औ replaces']],
    'ईकारान्त स्त्रीलिङ्गम्': [[/^ी/u, null], [/^्य/u, 'becomes य्'], [/^ि$/u, 'becomes short इ']],
    'इकारान्त स्त्रीलिङ्गम्': [[/^ि/u, null], [/^ी/u, 'becomes long ई'], [/^े/u, 'becomes ए'], [/^य/u, 'becomes अय्'], [/^्य/u, 'becomes य्']],
    'उकारान्त नपुंसकलिङ्गम्': [[/^ु[नण](?!ा)/u, 'न् is added before'], [/^ू[नण]ि/u, 'long ऊ and a न् is added'], [/^ू/u, 'becomes long ऊ'], [/^ु/u, null]],
  }
  for (const noun of [...uMasculineNouns, ...iiFeminineNouns, ...iFeminineNouns, ...uNeuterNouns]) {
    for (const question of buildNounQuestions([noun])) {
      const rest = question.answer.slice(noun.stem.length - 1)
      const [, expected] = changes[noun.type].find(([pattern]) => pattern.test(rest))
      if (expected) assert.ok(question.note.includes(expected), `${question.id}: ${question.note}`)
      else assert.ok(!/becomes|added|replaces/u.test(question.note ?? ''), `${question.id}: ${question.note}`)
      assert.equal(Boolean(question.note?.includes('turns न् into ण्')), rest.includes('ण'), question.id)
    }
  }
})

test('both forms are accepted where Sanskrit allows two, and only there', () => {
  const pairs = allNouns.flatMap((noun) => Object.entries(noun.alternativeForms ?? {})
    .flatMap(([caseKey, forms]) => forms.flatMap((form, index) => (form ? [[noun, caseKey, numberKeys[index], form]] : []))))
  assert.equal(pairs.length, iFeminineNouns.length * 4 + uNeuterNouns.length)
  for (const [noun, caseKey, number, alternative] of pairs) {
    for (const question of buildNounQuestions([noun])) {
      const accepted = question.caseKey === caseKey && question.numberKey === number
        // मतेः is the second form of both पञ्चमी and षष्ठी singular.
        || (noun.alternativeForms[question.caseKey]?.[numberKeys.indexOf(question.numberKey)] === alternative)
      assert.equal(checkAnswer(alternative, acceptedAnswers(question)), accepted, `${question.id}: ${alternative}`)
      if (accepted) {
        assert.match(question.note, new RegExp(`\\+\\+${alternative}\\+\\+ (is also|are both) correct`, 'u'), question.id)
        assert.equal(checkAnswer(toItransPreview(alternative), acceptedAnswers(question)), true)
      }
    }
  }
  const vocative = acceptedAnswers(questionFor('madhu', 'sambodhana', 'singular'))
  assert.deepEqual(vocative, ['मधु', 'मधो', 'हे मधु', 'हे मधो'])
})

test('neuter nouns have the same प्रथमा, द्वितीया and सम्बोधनम्, apart from the vocative singular', () => {
  for (const noun of [...aNeuterNouns, ...uNeuterNouns]) {
    const { prathama, dvitiya, sambodhana } = noun.forms
    assert.deepEqual(dvitiya, prathama, noun.id)
    assert.deepEqual(sambodhana.slice(1), prathama.slice(1), noun.id)
    // The vocative singular is the bare stem: हे फल (not फलम्), हे मधु.
    assert.equal(sambodhana[0], noun.stem, noun.id)
  }
})

test('feminine इ-nouns do not take the masculine endings of हरि', () => {
  for (const [caseKey, number, masculine] of [['tritiya', 'singular', 'मतिना'], ['dvitiya', 'plural', 'मतीन्']]) {
    assert.equal(checkAnswer(masculine, acceptedAnswers(questionFor('mati', caseKey, number))), false, masculine)
  }
})

test('the examples in the briefs have the expected answers', () => {
  assert.equal(questionFor('ramaa', 'dvitiya', 'singular').answer, 'रमाम्')
  assert.equal(questionFor('ramaa', 'tritiya', 'plural').answer, 'रमाभिः')
  assert.equal(questionFor('rama', 'tritiya', 'dual').answer, 'रामाभ्याम्')
  assert.equal(questionFor('rama', 'shashthi', 'plural').answer, 'रामाणाम्')
})

test('every form is accepted in Devanagari, NFD and ITRANS; the other forms of the noun are not', () => {
  const questions = buildNounQuestions(allNouns)
  assert.equal(questions.length, allNouns.length * 24)
  for (const question of questions) {
    const accepted = acceptedAnswers(question)
    for (const typed of [question.answer, ` ${question.answer}\n`, question.answer.normalize('NFD'), toItransPreview(question.answer)]) {
      assert.equal(checkAnswer(typed, accepted), true, `${question.id}: ${typed}`)
    }
    const noun = allNouns.find(({ id }) => id === question.nounId)
    for (const other of Object.values(noun.forms).flat()) {
      assert.equal(checkAnswer(other, accepted), other === question.answer, `${question.id}: ${other}`)
    }
  }
})

test('harmless spacing and invisible characters are ignored; real mistakes are not', () => {
  const genitive = acceptedAnswers(questionFor('rama', 'shashthi', 'plural'))
  assert.equal(checkAnswer(' रामाणाम्‌ ', genitive), true)
  assert.equal(checkAnswer('﻿रामा‍णाम्', genitive), true)
  for (const wrong of ['रामानाम्', 'रामाणां', 'रामाणाम', 'रमाणाम्', 'रामा णाम्', 'rAmANam', 'rāmāṇām', '']) {
    assert.equal(checkAnswer(wrong, genitive), false, wrong)
  }
  const vocative = acceptedAnswers(questionFor('rama', 'sambodhana', 'singular'))
  for (const right of ['राम', 'हे राम', 'हे  राम', 'he rAma', 'rAma']) assert.equal(checkAnswer(right, vocative), true, right)
  for (const wrong of ['रामः', 'हे रामः', 'हेराम', 'हे']) assert.equal(checkAnswer(wrong, vocative), false, wrong)
  // हे belongs to the vocative only.
  assert.equal(checkAnswer('हे रामः', acceptedAnswers(questionFor('rama', 'prathama', 'singular'))), false)
})

test('every form can be typed on the on-screen keyboard', () => {
  const keys = new Map([...vowelKeys.map((key) => [key.character, { ...key, isVowel: true }]),
    ...[...consonantRows.flat(), ...semivowelKeys, ...sibilantKeys].map((key) => [key.character, key])])
  const signs = { 'ा': 'आ', 'ि': 'इ', 'ी': 'ई', 'े': 'ए', 'ै': 'ऐ', 'ो': 'ओ', 'ौ': 'औ', 'ु': 'उ', 'ू': 'ऊ', 'ृ': 'ऋ' }
  const everyForm = allNouns.flatMap((noun) => [noun.forms, noun.alternativeForms ?? {}]).flatMap((forms) => Object.values(forms).flat()).filter(Boolean)
  for (const answer of everyForm) {
    const pressed = []
    const letters = [...answer]
    letters.forEach((letter, index) => {
      if (letter === '्') return
      if (letter === 'ः') pressed.push('अः')
      else if (signs[letter]) pressed.push(signs[letter])
      else if (keys.get(letter).isVowel) pressed.push(letter)
      else {
        pressed.push(letter)
        // A bare consonant needs the अ key, unless the अः key supplies it.
        const next = letters[index + 1]
        if (next !== '्' && next !== 'ः' && !signs[next]) pressed.push('अ')
      }
    })
    const typed = pressed.reduce((text, character) => {
      const { sequence, isVowel = false } = keys.get(character)
      return text + sequenceToInsert(text, sequence, isVowel)
    }, '')
    assert.equal(checkAnswer(typed, answer), true, `${answer}: ${pressed.join(' ')} → ${typed}`)
  }
})

test('sessions are distinct, cover all eight cases, balance the numbers and stay in their class', () => {
  for (const { id: classId, nouns } of nounClasses.filter(({ available }) => available)) {
    const seen = new Set()
    for (let run = 0; run < 200; run += 1) {
      for (const id of [classId, nounSessionId(classId, nouns[0].id)]) {
        const questions = createNounQuestions(id)
        assert.equal(questions.length, 10)
        assert.equal(new Set(questions.map((question) => question.id)).size, 10)
        assert.equal(new Set(questions.map(({ caseKey }) => caseKey)).size, 8)
        for (const number of numberKeys) {
          const count = questions.filter(({ numberKey }) => numberKey === number).length
          assert.ok(count >= 3 && count <= 4, `${number}: ${count}`)
        }
        const used = new Set(questions.map(({ nounId }) => nounId))
        if (id === classId) assert.deepEqual([...used].sort(), nouns.map((noun) => noun.id).sort())
        else {
          assert.deepEqual([...used], [nouns[0].id])
          questions.forEach((question) => seen.add(question.id))
        }
      }
    }
    assert.equal(seen.size, 24, classId)
  }
})

test('nine noun classes are planned, and only those with data can be practised', () => {
  assert.equal(new Set(nounClasses.map(({ id }) => id)).size, 9)
  assert.deepEqual(nounClasses.filter(({ available }) => available).map(({ id }) => id), ['a-masculine', 'i-masculine', 'u-masculine', 'aa-feminine', 'ii-feminine', 'i-feminine', 'a-neuter', 'u-neuter'])
  assert.equal(new Set(nounDeclensions.map(({ id }) => id)).size, nounDeclensions.length)
  for (const nounClass of nounClasses) {
    assert.equal(Boolean(getNounSession(nounClass.id)), nounClass.available)
    if (nounClass.available) assert.equal(nounClass.nouns[0].stem, nounClass.model)
    for (const noun of nounClass.nouns) {
      assert.deepEqual(Object.keys(noun.forms), caseKeys)
      assert.equal(noun.type, nounClass.label)
      assert.ok(nounDeclensions.includes(noun), `${noun.id} is in the notes data`)
    }
  }
})

test('noun practice has its own URLs, separate from verb practice', () => {
  for (const id of nounClasses.filter(({ available }) => available).flatMap(({ id: classId, nouns }) => [classId, ...nouns.map((noun) => nounSessionId(classId, noun.id))])) {
    const url = urlForRoute('noun-practice', { nounSession: id })
    assert.equal(url, `/practice/noun-forms/${id}`)
    const route = at(url)
    assert.deepEqual([route.page, route.nounSession, route.lakara, route.known], ['noun-practice', id, null, true])
  }
  for (const path of ['/practice/noun-forms/i-neuter', '/practice/noun-forms/a-masculine/ramaa']) {
    assert.deepEqual([at(path).page, at(path).known], ['nouns', false], path)
  }
})
