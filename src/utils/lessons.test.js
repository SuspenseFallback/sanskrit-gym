import assert from 'node:assert/strict'
import test from 'node:test'
import Sanscript from 'sanscript'
import { natvaTrigger } from '../data/nouns/declensionRules.js'
import { cases, exampleNounForms, nounDeclensions, pronounDeclensions } from '../data/nouns/declensions.js'
import { nounClasses } from '../data/nouns/nounClasses.js'
import { alternativeNounEndings, nounEndings } from '../data/nouns/nounEndings.js'
import { nounSubjects, pronounSubjects } from '../data/nouns/subjects.js'
import { lessons, lessonsById, notesSections } from '../data/notes/curriculum.js'
import { verbLakaras } from '../data/verbs/lakaras.js'
import { lanParasmaipadaVerbs } from '../data/verbs/lanParasmaipada.js'
import { latParasmaipadaVerbs } from '../data/verbs/latParasmaipada.js'
import { lrtParasmaipadaVerbs } from '../data/verbs/lrtParasmaipada.js'
import { resolveExample, verbFormFor } from './notesExamples.js'
import { markedForms, parseRichText } from './richText.js'

const flatForms = (paradigm) => Object.values(paradigm ?? {}).flat()
const verbForms = new Set([
  ...latParasmaipadaVerbs, ...lanParasmaipadaVerbs, ...lrtParasmaipadaVerbs,
].flatMap((verb) => [...flatForms(verb.forms), ...flatForms(verb.alternativeForms)]))

const nounForms = new Set([
  ...[...nounDeclensions, ...pronounDeclensions].flatMap((entry) => [...flatForms(entry.forms), ...flatForms(entry.shortForms), ...flatForms(entry.alternativeForms)]),
  ...nounSubjects.flatMap((noun) => Object.values(noun.forms)),
  ...pronounSubjects.map(({ form }) => form),
  ...exampleNounForms.map(({ form }) => form),
])
const knownWords = new Set([...verbForms, ...nounForms])

const blockTypes = new Set(['text', 'heading', 'list', 'callout', 'examples', 'table', 'flow', 'endings', 'patternLegend', 'verbTables', 'declensions', 'nominativeTable', 'worked', 'mistakes'])

// Every string of lesson text, with where it came from.
function* lessonStrings(lesson) {
  const { content } = lesson
  yield content.intro
  yield* content.summary
  for (const section of content.sections) {
    yield section.title
    for (const block of section.blocks) {
      for (const key of ['text', 'title', 'caption', 'explanation']) if (block[key]) yield block[key]
      for (const item of block.items ?? []) if (typeof item === 'string') yield item
      for (const row of block.rows ?? []) yield* row
      for (const cell of block.head ?? []) yield cell
      for (const step of block.steps ?? []) yield step.text
      for (const item of block.items ?? []) for (const step of item.steps ?? []) yield step
      for (const group of block.groups ?? []) { yield group.title; if (group.explanation) yield group.explanation }
    }
  }
}

function* lessonExamples(lesson) {
  for (const section of lesson.content.sections) {
    for (const block of section.blocks) {
      if (block.type === 'examples' || block.type === 'worked') yield* block.items
      if (block.examples) yield* block.examples
      for (const group of block.groups ?? []) yield* group.examples
    }
  }
}

test('the curriculum has 21 lessons in four sections, each with content', () => {
  assert.equal(lessons.length, 21)
  assert.deepEqual(notesSections.map(({ id }) => id), ['start', 'verbs', 'nouns', 'pronouns'])
  assert.equal(new Set(lessons.map(({ id }) => id)).size, 21)
  for (const lesson of lessons) {
    assert.ok(notesSections.some(({ id }) => id === lesson.section), lesson.id)
    assert.ok(lesson.content.intro && lesson.content.summary.length >= 3, `${lesson.id} intro/summary`)
    assert.ok(lesson.content.sections.length >= 3, `${lesson.id} has too few sections`)
    assert.equal(new Set(lesson.content.sections.map(({ id }) => id)).size, lesson.content.sections.length, `${lesson.id} section ids`)
    for (const section of lesson.content.sections) {
      assert.ok(section.blocks.length > 0, `${lesson.id}/${section.id} is empty`)
      for (const block of section.blocks) assert.ok(blockTypes.has(block.type), `${lesson.id}: unknown block ${block.type}`)
    }
  }
})

test('lesson links point to real lessons', () => {
  for (const lesson of lessons) {
    for (const text of lessonStrings(lesson)) {
      // A number outside a link would not be checked, so it could go out of date unnoticed.
      assert.doesNotMatch(text.replace(/\[[^\]]*\]\(lesson:[a-z-]+\)/gu, ''), /Lesson \d/u, lesson.id)
      for (const part of parseRichText(text).filter(({ type }) => type === 'link')) {
        assert.ok(lessonsById.has(part.lessonId), `${lesson.id} links to missing lesson ${part.lessonId}`)
        // "Lesson 11" in a link must be that lesson's current number.
        const written = part.text.match(/Lesson (\d+)/u)?.[1]
        if (written) assert.equal(Number(written), lessonsById.get(part.lessonId).number, `${lesson.id}: ${part.text}`)
      }
    }
  }
})

test('every highlighted verb and noun form is a verified form', () => {
  for (const lesson of lessons) {
    const texts = [...lessonStrings(lesson), ...[...lessonExamples(lesson)].map((example) => example.sa ?? '')]
    for (const text of texts) {
      for (const { type, form } of markedForms(text)) {
        const known = type === 'verb' ? verbForms : nounForms
        assert.ok(known.has(form), `${lesson.id}: ${type} form "${form}" is not in the verified data`)
      }
    }
  }
})

test('every word in a literal example sentence is a known form', () => {
  for (const lesson of lessons) {
    for (const example of lessonExamples(lesson)) {
      const sentence = example.sa ?? example.rightSa
      if (!sentence) continue
      const words = sentence.replace(/[=+!।,?]/gu, ' ').split(/\s+/u).filter((word) => /[ऀ-ॿ]/u.test(word))
      for (const word of words) assert.ok(knownWords.has(word), `${lesson.id}: "${word}" in "${sentence}"`)
    }
  }
})

test('every computed example resolves, agrees with its subject, and every mistake is really wrong', () => {
  const pronounByForm = new Map(pronounSubjects.map((pronoun) => [pronoun.form, pronoun]))
  const nounNumber = new Map(nounSubjects.flatMap((noun) => Object.entries(noun.forms).map(([number, form]) => [form, number])))
  for (const lesson of lessons) {
    for (const example of lessonExamples(lesson)) {
      if (example.sa) continue
      const resolved = resolveExample(example)
      assert.ok(resolved, `${lesson.id}: ${example.subject} (${example.dhatu}) did not resolve`)
      for (const word of (example.middle ?? '').split(' ').filter(Boolean)) assert.ok(knownWords.has(word), `${lesson.id}: "${word}"`)
      const pronoun = pronounByForm.get(example.subject)
      if (pronoun) {
        assert.equal(example.person, pronoun.person, `${lesson.id}: ${example.subject}`)
        assert.equal(example.number, pronoun.number, `${lesson.id}: ${example.subject}`)
      } else if (nounNumber.has(example.subject)) {
        assert.equal(example.person, 'prathama', `${lesson.id}: ${example.subject}`)
        assert.equal(example.number, nounNumber.get(example.subject), `${lesson.id}: ${example.subject}`)
      }
      if (example.wrong) {
        assert.notEqual(example.wrong, verbFormFor(example.dhatu, example.person, example.number, example.lakara), `${lesson.id}: ${example.wrong}`)
        assert.ok(!verbForms.has(example.wrong) || example.wrong !== resolved.verb, example.wrong)
      }
    }
  }
})

test('lessons do not repeat the same example sentence within themselves', () => {
  for (const lesson of lessons) {
    const sentences = [...lessonExamples(lesson)].filter((example) => !example.wrong).map((example) => resolveExample(example)?.sanskrit)
    const seen = new Set()
    for (const sentence of sentences) {
      assert.ok(!seen.has(sentence), `${lesson.id} repeats "${sentence}"`)
      seen.add(sentence)
    }
  }
})

test('lists that claim to cover every practice verb are complete', () => {
  const groups = lessonsById.get('lrt-lakara').content.sections.find(({ id }) => id === 'it').blocks.find(({ type }) => type === 'table').rows
  const rootsIn = (row) => row[1].split(', ').sort()
  const rootsWith = (it) => lrtParasmaipadaVerbs.filter((verb) => verb.it === it)
    .map(({ id }) => latParasmaipadaVerbs.find((verb) => verb.id === id).dhatu).sort()
  assert.deepEqual(groups.map(rootsIn), ['set', 'anit', 'optional'].map(rootsWith))

  const summary = lessonsById.get('lat-lakara').content.summary.join(' ')
  for (const { dhatu, pattern } of latParasmaipadaVerbs) {
    if (['special-stem', 'root-na', 'irregular'].includes(pattern)) assert.ok(summary.includes(dhatu), `लट् summary leaves out ${dhatu}`)
  }
})

test('every tense that can be practised has a practice button in its lesson', () => {
  for (const { notesLessonId, available } of verbLakaras) {
    if (available) assert.ok(lessonsById.get(notesLessonId).practice, notesLessonId)
  }
})

const joinEnding = (stem, ending) => {
  // राम + एन → rām + ena, in IAST so that consonant and vowel simply join.
  const base = Sanscript.t(stem, 'devanagari', 'iast').replace(/[aāiīu]$/u, '')
  return Sanscript.t(base + Sanscript.t(ending, 'devanagari', 'iast'), 'iast', 'devanagari')
}

test('the endings taught in the notes build every form of every noun in the class', () => {
  const classes = nounClasses.filter(({ available }) => available)
  assert.deepEqual(Object.keys(nounEndings).sort(), classes.map(({ id }) => id).sort())
  for (const { id, nouns } of classes) {
    for (const noun of nouns) {
      const pairs = [...Object.entries(noun.forms).map((entry) => [...entry, nounEndings]), ...Object.entries(noun.alternativeForms ?? {}).map((entry) => [...entry, alternativeNounEndings])]
      assert.deepEqual(Object.keys(noun.alternativeForms ?? {}), Object.keys(alternativeNounEndings[id] ?? {}))
      for (const [caseKey, forms, endings] of pairs) {
        forms.forEach((form, index) => {
          assert.equal(Boolean(form), Boolean(endings[id][caseKey][index]), `${noun.id} ${caseKey}`)
          if (!form) return
          const joined = joinEnding(noun.stem, endings[id][caseKey][index])
          // न् inside the ending becomes ण् when the stem requires it; a final न् never does.
          const expected = natvaTrigger(noun.stem) ? noun.stem.slice(0, -1) + joined.slice(noun.stem.length - 1).replace(/न(?!्$)/u, 'ण') : joined
          assert.equal(form, expected, `${noun.id} ${caseKey}`)
        })
      }
    }
  }
})

test('every noun class in practice has its own lesson, covering all its nouns', () => {
  for (const { id, available, notes, nouns } of nounClasses) {
    if (!available) continue
    const lesson = lessonsById.get(notes.lessonId)
    assert.ok(lesson.practice, id)
    assert.ok(lesson.content.sections.some((section) => `section-${section.id}` === notes.hash), id)
    const tables = lesson.content.sections.flatMap(({ blocks }) => blocks).find(({ type }) => type === 'declensions')
    assert.deepEqual(tables.ids, nouns.map((noun) => noun.id))
    // The न → ण table lists exactly the nouns that change, with the right cause.
    const natva = lesson.content.sections.find((section) => section.id === 'natva').blocks.find(({ type }) => type === 'table')
    assert.deepEqual(natva.rows.map(([stem, cause]) => [stem, cause]).sort(), nouns.map(({ stem }) => [stem, natvaTrigger(stem) ?? 'none']).sort())
  }
})

test('"Forms that repeat" lists every repeated form of the model noun, in every place it is used', () => {
  const numberNames = ['singular', 'dual', 'plural']
  const places = (text) => text.replace('; also ', ' | ').split(' | ').flatMap((part) => {
    const number = numberNames.find((name) => part.includes(name))
    return cases.filter(({ label }) => part.includes(label)).map(({ key }) => `${key} ${number}`)
  }).sort()
  for (const { available, notes, nouns: [model] } of nounClasses) {
    if (!available) continue
    const cells = new Map()
    for (const [caseKey, forms] of Object.entries(model.forms)) {
      forms.forEach((form, index) => cells.set(form, [...(cells.get(form) ?? []), `${caseKey} ${numberNames[index]}`]))
    }
    const repeated = new Map([...cells].filter(([, used]) => used.length > 1).map(([form, used]) => [form, used.sort()]))
    const table = lessonsById.get(notes.lessonId).content.sections.find(({ id }) => id === 'shared').blocks.find(({ type }) => type === 'table')
    assert.deepEqual(new Map(table.rows.map(([form, where]) => [markedForms(form)[0].form, places(where)])), repeated, model.stem)
  }
})

test('worked declensions give the form their prompt asks for, and wrong examples contain a wrong form', () => {
  const nouns = nounClasses.flatMap((nounClass) => nounClass.nouns)
  let worked = 0
  for (const lesson of lessons) {
    for (const example of lessonExamples(lesson)) {
      const asked = example.prompt?.match(/^(\S+) — (\S+), (\S+)$/u)
      if (asked) {
        const noun = nouns.find(({ stem }) => stem === asked[1])
        const caseKey = cases.find(({ label }) => label === asked[2]).key
        const index = ['एकवचनम्', 'द्विवचनम्', 'बहुवचनम्'].indexOf(asked[3])
        assert.equal(markedForms(example.sa)[0].form, noun.forms[caseKey][index], example.prompt)
        worked += 1
      }
      if (example.wrongSa) assert.notEqual(example.wrongSa, resolveExample(example).sanskrit.replace('।', ''), example.wrongSa)
    }
  }
  assert.equal(worked, 24)
})

test('neuter nouns differ from masculine ones exactly where the lesson says', () => {
  const rows = lessonsById.get('akaranta-napumsakalinga').content.sections.find(({ id }) => id === 'compare').blocks.find(({ type }) => type === 'table').rows
  const [balaka, phala] = ['balaka', 'phala'].map((id) => nounDeclensions.find((noun) => noun.id === id))
  const differing = cases.flatMap(({ key, label }) => ['singular', 'dual', 'plural']
    .map((number, index) => [`${label} ${number}`, balaka.forms[key][index], phala.forms[key][index]])
    .filter(([, masculine, neuter]) => masculine.slice('बालक'.length) !== neuter.slice('फल'.length)))
  assert.deepEqual(rows.map(([place, ...forms]) => [place, ...forms.map((form) => markedForms(form)[0].form)]), differing)
})

test('the हरि lesson sorts every one of its forms by what happens to the इ', () => {
  const rows = lessonsById.get('ikaranta-pumlinga').content.sections.find(({ id }) => id === 'changes').blocks.find(({ type }) => type === 'table').rows
  const patterns = { 'stays इ': /^हरि/u, 'becomes long ई': /^हरी/u, 'becomes ए': /^हरे/u, 'becomes अय्': /^हरय/u, 'becomes य्': /^हर्य/u, 'gives way to औ': /^हरौ/u }
  const listed = rows.flatMap(([change, forms]) => markedForms(forms).map(({ form }) => {
    assert.match(form, patterns[change])
    return form
  }))
  assert.deepEqual(listed.sort(), [...new Set(flatForms(nounDeclensions.find(({ id }) => id === 'hari').forms))].sort())
})

test('the lessons on गुरु, नदी, मति and मधु sort every form of their model noun by how the stem changes', () => {
  const groups = {
    'ukaranta-pumlinga': ['guru', { 'stays उ': /^गुरु/u, 'becomes long ऊ': /^गुरू/u, 'becomes ओ': /^गुरो/u, 'becomes अव्': /^गुरव/u, 'becomes व्': /^गुर्व/u, 'gives way to औ': /^गुरौ/u }],
    'iikaranta-strilinga': ['nadi', { 'stays ई': /^नदी/u, 'becomes य्': /^नद्य/u, 'becomes short इ': /^नदि$/u }],
    'ikaranta-strilinga': ['mati', { 'stays इ': /^मति/u, 'becomes long ई': /^मती/u, 'becomes ए': /^मते/u, 'becomes अय्': /^मतय/u, 'becomes य्': /^मत्य/u, 'gives way to औ': /^मतौ/u }],
    'ukaranta-napumsakalinga': ['madhu', { 'stays the same': /^मधु(?!न[^ा])/u, 'adds न्': /^मधुन[^ा]/u, 'becomes long ऊ': /^मधू/u, 'becomes ओ': /^मधो/u }],
  }
  for (const [lessonId, [nounId, patterns]] of Object.entries(groups)) {
    const rows = lessonsById.get(lessonId).content.sections.find(({ id }) => id === 'changes').blocks.find(({ type }) => type === 'table').rows
    const listed = rows.flatMap(([change, forms]) => markedForms(forms).map(({ form }) => {
      assert.match(form, patterns[change], `${lessonId}: ${form}`)
      return form
    }))
    const noun = nounDeclensions.find(({ id }) => id === nounId)
    const expected = new Set([...flatForms(noun.forms), ...flatForms(noun.alternativeForms)].filter(Boolean))
    assert.deepEqual(listed.sort(), [...expected].sort(), lessonId)
  }
})

test('मति differs from the masculine इ-nouns exactly where its lesson says', () => {
  const rows = lessonsById.get('ikaranta-strilinga').content.sections.find(({ id }) => id === 'compare').blocks.find(({ type }) => type === 'table').rows
  const [muni, mati] = ['muni', 'mati'].map((id) => nounDeclensions.find((noun) => noun.id === id))
  const differing = cases.flatMap(({ key, label }) => ['singular', 'dual', 'plural']
    .map((number, index) => [`${label} ${number}`, muni.forms[key][index], [mati.forms[key][index], mati.alternativeForms[key]?.[index]].filter(Boolean)])
    .filter(([, masculine, [feminine]]) => masculine.slice('मुन'.length) !== feminine.slice('मत'.length)))
  assert.deepEqual(rows.map(([place, masculine, feminine]) => [place, markedForms(masculine)[0].form, markedForms(feminine).map(({ form }) => form)]), differing)
})
