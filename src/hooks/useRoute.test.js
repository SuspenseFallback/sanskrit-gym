import assert from 'node:assert/strict'
import test from 'node:test'
import { routeFromLocation, urlForRoute } from './useRoute.js'

const at = (url) => {
  const { pathname, search, hash } = new URL(url, 'https://example.test')
  return routeFromLocation({ pathname, search, hash })
}

test('each page has its own URL, and URLs map back to the same page', () => {
  for (const page of ['home', 'topics', 'verbs', 'nouns', 'notes']) {
    assert.equal(at(urlForRoute(page)).page, page)
  }
  assert.equal(urlForRoute('notes', { verbId: 'kr' }), '/notes/lat-lakara?verb=kr')
  assert.equal(urlForRoute('notes', { lessonId: 'lan-lakara' }), '/notes/lan-lakara')
  assert.equal(urlForRoute('home', { hash: 'how-it-works' }), '/#how-it-works')
})

test('notes links carry the verb to open, and only on the notes page', () => {
  assert.deepEqual(at('/notes/lat-lakara?verb=gam'), { page: 'notes', lessonId: 'lat-lakara', verbId: 'gam', lakara: null, nounSession: null, hash: null, known: true })
  // Older links without a lesson still open the verb tables.
  assert.equal(at('/notes?verb=gam').lessonId, 'lat-lakara')
  assert.deepEqual(at('/notes/eight-cases'), { page: 'notes', lessonId: 'eight-cases', verbId: null, lakara: null, nounSession: null, hash: null, known: true })
  assert.equal(at('/notes').lessonId, null)
  assert.equal(at('/practice?verb=gam').verbId, null)
})

test('trailing slashes are tolerated and unknown paths fall back to home', () => {
  assert.equal(at('/notes/').page, 'notes')
  assert.deepEqual(at('/no-such-page'), { page: 'home', lessonId: null, verbId: null, lakara: null, nounSession: null, hash: null, known: false })
})

test('in-page anchors are kept', () => {
  assert.equal(at('/notes#notes-tables').hash, 'notes-tables')
})

test('each practisable लकार has its own session URL; the bare path is the tense picker', () => {
  assert.equal(urlForRoute('practice', { lakara: 'lat' }), '/practice/verb-forms/lat')
  assert.equal(urlForRoute('practice', { lakara: 'lrt' }), '/practice/verb-forms/lrt')
  assert.deepEqual(at('/practice/verb-forms/lrt'), { page: 'practice', lessonId: null, verbId: null, lakara: 'lrt', nounSession: null, hash: null, known: true })
  assert.equal(at('/practice/verb-forms/lat/').lakara, 'lat')
  assert.equal(at('/practice/verb-forms').page, 'verbs')
  // A tense with no practice data yet goes to the picker, and the URL is cleaned up.
  assert.deepEqual(at('/practice/verb-forms/lot'), { page: 'verbs', lessonId: null, verbId: null, lakara: null, nounSession: null, hash: null, known: false })
  assert.equal(urlForRoute('practice', { lakara: 'lot' }), '/')
})

test('mixed practice has its own session URL', () => {
  assert.equal(urlForRoute('practice', { lakara: 'mixed' }), '/practice/verb-forms/mixed')
  assert.deepEqual(at('/practice/verb-forms/mixed'), { page: 'practice', lessonId: null, verbId: null, lakara: 'mixed', nounSession: null, hash: null, known: true })
})
