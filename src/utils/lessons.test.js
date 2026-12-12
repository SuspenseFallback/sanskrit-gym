import assert from 'node:assert/strict'
import test from 'node:test'
import { exampleNounForms, nounDeclensions, pronounDeclensions } from '../data/nouns/declensions.js'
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
  ...[...nounDeclensions, ...pronounDeclensions].flatMap((entry) => [...flatForms(entry.forms), ...flatForms(entry.shortForms)]),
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

test('the curriculum has 13 lessons in four sections, each with content', () => {
  assert.equal(lessons.length, 13)
  assert.deepEqual(notesSections.map(({ id }) => id), ['verbs', 'nouns', 'pronouns', 'foundations'])
  assert.equal(new Set(lessons.map(({ id }) => id)).size, 13)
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
      for (const part of parseRichText(text).filter(({ type }) => type === 'link')) {
        assert.ok(lessonsById.has(part.lessonId), `${lesson.id} links to missing lesson ${part.lessonId}`)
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
