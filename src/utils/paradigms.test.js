import assert from 'node:assert/strict'
import test from 'node:test'
import { personKeys } from '../data/grammar.js'
import { caseKeys, exampleNounForms, nounDeclensions, pronounDeclensions } from '../data/nouns/declensions.js'
import { nounSubjects } from '../data/nouns/subjects.js'
import { lanParasmaipadaVerbs } from '../data/verbs/lanParasmaipada.js'
import { latParasmaipadaVerbs } from '../data/verbs/latParasmaipada.js'
import { lrtParasmaipadaVerbs } from '../data/verbs/lrtParasmaipada.js'
import { checkAnswer, toItransPreview } from './answerChecker.js'

const latById = Object.fromEntries(latParasmaipadaVerbs.map((verb) => [verb.id, verb]))

test('लङ् and लृट् cover exactly the same verbs as लट्', () => {
  const ids = latParasmaipadaVerbs.map(({ id }) => id).sort()
  assert.deepEqual(lanParasmaipadaVerbs.map(({ id }) => id).sort(), ids)
  assert.deepEqual(lrtParasmaipadaVerbs.map(({ id }) => id).sort(), ids)
})

// The augment: अ before a consonant; before a vowel, आ, which merges with it by वृद्धि
// (Pāṇini 6.4.72 आडजादीनाम्, 6.1.90 आटश्च).
const VRIDDHI_AFTER_AUGMENT = { 'अ': 'आ', 'आ': 'आ', 'इ': 'ऐ', 'ई': 'ऐ', 'उ': 'औ', 'ऊ': 'औ', 'ए': 'ऐ', 'ओ': 'औ' }
function augment(stem) {
  const initial = stem[0]
  return VRIDDHI_AFTER_AUGMENT[initial] ? VRIDDHI_AFTER_AUGMENT[initial] + stem.slice(1) : `अ${stem}`
}

test('every लङ् form is the augment + the लट् stem + the secondary endings', () => {
  assert.equal(augment('पठ'), 'अपठ')
  assert.equal(augment('इच्छ'), 'ऐच्छ')
  for (const verb of lanParasmaipadaVerbs.filter(({ id }) => !['kr', 'kri'].includes(id))) {
    const stem = latById[verb.id].stem
    assert.equal(verb.augmentedStem, augment(stem), verb.id)
    const S = verb.augmentedStem
    assert.deepEqual(verb.forms, {
      prathama: [`${S}त्`, `${S}ताम्`, `${S}न्`],
      madhyama: [`${S}ः`, `${S}तम्`, `${S}त`],
      uttama: [`${S}म्`, `${S}ाव`, `${S}ाम`],
    }, verb.id)
  }
})

test('क्री (क्र्यादि) in लट् and लङ्', () => {
  assert.deepEqual(latById.kri.forms, {
    prathama: ['क्रीणाति', 'क्रीणीतः', 'क्रीणन्ति'],
    madhyama: ['क्रीणासि', 'क्रीणीथः', 'क्रीणीथ'],
    uttama: ['क्रीणामि', 'क्रीणीवः', 'क्रीणीमः'],
  })
  assert.deepEqual(lanParasmaipadaVerbs.find(({ id }) => id === 'kri').forms, {
    prathama: ['अक्रीणात्', 'अक्रीणीताम्', 'अक्रीणन्'],
    madhyama: ['अक्रीणाः', 'अक्रीणीतम्', 'अक्रीणीत'],
    uttama: ['अक्रीणाम्', 'अक्रीणीव', 'अक्रीणीम'],
  })
})

test('कृ in लङ्', () => {
  const kr = lanParasmaipadaVerbs.find(({ id }) => id === 'kr')
  assert.deepEqual(kr.forms, {
    prathama: ['अकरोत्', 'अकुरुताम्', 'अकुर्वन्'],
    madhyama: ['अकरोः', 'अकुरुतम्', 'अकुरुत'],
    uttama: ['अकरवम्', 'अकुर्व', 'अकुर्म'],
  })
})

test('every लृट् form is the future stem + the लट् endings', () => {
  for (const verb of lrtParasmaipadaVerbs) {
    for (const [key, stem] of [['forms', verb.futureStem], ...(verb.alternativeForms ? [['alternativeForms', 'नर्त्स्य']] : [])]) {
      assert.deepEqual(verb[key], {
        prathama: [`${stem}ति`, `${stem}तः`, `${stem}न्ति`],
        madhyama: [`${stem}सि`, `${stem}थः`, `${stem}थ`],
        uttama: [`${stem}ामि`, `${stem}ावः`, `${stem}ामः`],
      }, `${verb.id} ${key}`)
    }
  }
})

test('लृट् third-person singulars match the standard forms', () => {
  const expected = {
    path: 'पठिष्यति', likh: 'लेखिष्यति', gam: 'गमिष्यति', khad: 'खादिष्यति', pa: 'पास्यति',
    krid: 'क्रीडिष्यति', vad: 'वदिष्यति', has: 'हसिष्यति', dhav: 'धाविष्यति', pach: 'पक्ष्यति',
    nam: 'नंस्यति', nrt: 'नर्तिष्यति', drsh: 'द्रक्ष्यति', stha: 'स्थास्यति', kr: 'करिष्यति', pat: 'पतिष्यति',
    ish: 'एषिष्यति', kath: 'कथयिष्यति', kri: 'क्रेष्यति',
  }
  for (const verb of lrtParasmaipadaVerbs) assert.equal(verb.forms.prathama[0], expected[verb.id], verb.id)
  // Roots with the connecting इ have it in the stem; the others do not.
  for (const verb of lrtParasmaipadaVerbs) {
    assert.equal(verb.futureStem.endsWith('िष्य'), verb.it !== 'anit', verb.id)
  }
  assert.equal(lrtParasmaipadaVerbs.find(({ id }) => id === 'nrt').alternativeForms.prathama[0], 'नर्त्स्यति')
})

test('every लङ्/लृट् form round-trips through ITRANS so it can be typed', () => {
  for (const verb of [...lanParasmaipadaVerbs, ...lrtParasmaipadaVerbs]) {
    for (const form of personKeys.flatMap((person) => verb.forms[person])) {
      assert.equal(checkAnswer(toItransPreview(form), form), true, form)
    }
  }
})

test('noun declensions are complete and internally consistent', () => {
  for (const noun of nounDeclensions) {
    assert.deepEqual(Object.keys(noun.forms), caseKeys, noun.id)
    assert.ok(Object.values(noun.forms).every((row) => row.length === 3 && row.every(Boolean)), noun.id)
  }
  const [balaka, balika, phala] = ['balaka', 'balika', 'phala'].map((id) => nounDeclensions.find((noun) => noun.id === id))
  // Nominative forms agree with the subject data used in practice.
  for (const model of [balaka, balika, phala]) {
    const subject = nounSubjects.find(({ stem }) => stem === model.stem)
    assert.deepEqual(model.forms.prathama, [subject.forms.singular, subject.forms.dual, subject.forms.plural], model.id)
  }
  // Neuter अ-nouns: nominative = accusative = vocative (except the singular vocative);
  // from the instrumental on they match the masculine model.
  assert.deepEqual(phala.forms.dvitiya, phala.forms.prathama)
  for (const caseKey of ['tritiya', 'chaturthi', 'panchami', 'shashthi', 'saptami']) {
    assert.deepEqual(phala.forms[caseKey], balaka.forms[caseKey].map((form) => form.replace('बालक', 'फल')), caseKey)
  }
  // Duals share forms in pairs in every declension.
  for (const model of [balaka, balika, phala]) {
    assert.equal(model.forms.tritiya[1], model.forms.chaturthi[1])
    assert.equal(model.forms.chaturthi[1], model.forms.panchami[1])
    assert.equal(model.forms.shashthi[1], model.forms.saptami[1])
  }
  assert.deepEqual(balika.forms.sambodhana, ['बालिके', 'बालिके', 'बालिकाः'])
})

test('pronoun declensions: seven cases, no vocative, and तद् neuter = masculine outside प्रथमा/द्वितीया', () => {
  for (const pronoun of pronounDeclensions) {
    assert.deepEqual(Object.keys(pronoun.forms), caseKeys.filter((key) => key !== 'sambodhana'), pronoun.id)
  }
  const byId = Object.fromEntries(pronounDeclensions.map((pronoun) => [pronoun.id, pronoun]))
  for (const caseKey of ['tritiya', 'chaturthi', 'panchami', 'shashthi', 'saptami']) {
    assert.deepEqual(byId['tad-n'].forms[caseKey], byId['tad-m'].forms[caseKey], caseKey)
  }
  assert.deepEqual(byId['tad-n'].forms.dvitiya, byId['tad-n'].forms.prathama)
  assert.deepEqual(byId.asmad.forms.shashthi, ['मम', 'आवयोः', 'अस्माकम्'])
  assert.deepEqual(byId.yushmad.forms.chaturthi, ['तुभ्यम्', 'युवाभ्याम्', 'युष्मभ्यम्'])
  // Nominative pronouns agree with the practice subjects.
  assert.deepEqual(byId['tad-f'].forms.prathama, ['सा', 'ते', 'ताः'])
})

test('individual example forms follow their model noun', () => {
  const models = Object.fromEntries(nounDeclensions.map((noun) => [noun.id, noun]))
  const numberIndex = { singular: 0, dual: 1, plural: 2 }
  for (const entry of exampleNounForms.filter(({ indeclinable }) => !indeclinable)) {
    const model = models[entry.model]
    const modelForm = model.forms[entry.case][numberIndex[entry.number]]
    // आ-stems share only the part before the final आ (बालिक-या), so compare on that base.
    const base = (stem) => stem.replace(/ा$/u, '')
    const expected = base(entry.stem) + modelForm.slice(base(model.stem).length)
    // These stems avoid the न → ण change, so the model applies directly.
    assert.equal(entry.form, expected, entry.form)
  }
})

test('लङ् and लृट् breakdowns rebuild every stored form', async () => {
  const { formBreakdown, verbsForLakara } = await import('./formBreakdown.js')
  const join = (base, ending) => {
    // Sound changes the breakdown notes describe: अ + अ… merges, a consonant takes the vowel,
    // आ + अ merges into आ, final स् is written ः.
    if (ending.startsWith('अ') && base.endsWith('्')) return base.slice(0, -1) + ending.slice(1)
    if (ending.startsWith('अ') && base.endsWith('ा')) return base + ending.slice(1)
    if (ending.startsWith('अ') && base.endsWith('ा') === false && !/[ुो]$/u.test(base)) return base + ending.slice(1).replace(/^न्/u, 'न्')
    if (ending === 'स्') return `${base}ः`
    return base + ending
  }
  for (const lakara of ['lan', 'lrt']) {
    for (const verb of verbsForLakara(lakara).filter(({ id }) => id !== 'kr' || lakara === 'lrt')) {
      personKeys.forEach((person) => [0, 1, 2].forEach((index) => {
        const { base, ending } = formBreakdown(verb, person, index, lakara)
        const rebuilt = ending === 'अन्ति' ? `${base}न्ति` : join(base, ending)
        assert.equal(rebuilt, verb.forms[person][index], `${lakara} ${verb.id} ${person} ${index}`)
      }))
    }
  }
})
