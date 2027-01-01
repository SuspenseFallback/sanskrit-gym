import assert from 'node:assert/strict'
import test from 'node:test'
import { routeFromLocation, urlForRoute } from './useRoute.js'

const at = (url) => {
  const { pathname, search, hash } = new URL(url, 'https://example.test')
  return routeFromLocation({ pathname, search, hash })
}

test('each page has its own URL, and URLs map back to the same page', () => {
  for (const page of ['home', 'topics', 'verbs', 'nouns', 'recent', 'notes']) {
    assert.equal(at(urlForRoute(page)).page, page)
  }
  assert.equal(urlForRoute('notes', { verbId: 'kr' }), '/notes/lat-lakara?verb=kr')
  assert.equal(urlForRoute('notes', { lessonId: 'lan-lakara' }), '/notes/lan-lakara')
  assert.equal(urlForRoute('home', { hash: 'how-it-works' }), '/#how-it-works')
})

test('notes links carry the verb to open, and only on the notes page', () => {
  assert.deepEqual(at('/notes/lat-lakara?verb=gam'), { page: 'notes', lessonId: 'lat-lakara', verbId: 'gam', lakara: null, nounSession: null, length: null, hash: null, known: true })
  // Older links without a lesson still open the verb tables.
  assert.equal(at('/notes?verb=gam').lessonId, 'lat-lakara')
  assert.deepEqual(at('/notes/eight-cases'), { page: 'notes', lessonId: 'eight-cases', verbId: null, lakara: null, nounSession: null, length: null, hash: null, known: true })
  assert.equal(at('/notes').lessonId, null)
  assert.equal(at('/practice?verb=gam').verbId, null)
})

test('trailing slashes are tolerated and unknown paths fall back to home', () => {
  assert.equal(at('/notes/').page, 'notes')
  assert.deepEqual(at('/no-such-page'), { page: 'home', lessonId: null, verbId: null, lakara: null, nounSession: null, length: null, hash: null, known: false })
})

test('in-page anchors are kept', () => {
  assert.equal(at('/notes#notes-tables').hash, 'notes-tables')
})

test('each practisable लकार has its own session URL; the bare path is the tense picker', () => {
  assert.equal(urlForRoute('practice', { lakara: 'lat' }), '/practice/verb-forms/lat')
  assert.equal(urlForRoute('practice', { lakara: 'lrt' }), '/practice/verb-forms/lrt')
  assert.deepEqual(at('/practice/verb-forms/lrt'), { page: 'practice', lessonId: null, verbId: null, lakara: 'lrt', nounSession: null, length: 10, hash: null, known: true })
  assert.equal(at('/practice/verb-forms/lat/').lakara, 'lat')
  assert.equal(at('/practice/verb-forms').page, 'verbs')
  // A tense with no practice data yet goes to the picker, and the URL is cleaned up.
  assert.deepEqual(at('/practice/verb-forms/lot'), { page: 'verbs', lessonId: null, verbId: null, lakara: null, nounSession: null, length: null, hash: null, known: false })
  assert.equal(urlForRoute('practice', { lakara: 'lot' }), '/')
})

test('mixed practice has its own session URL', () => {
  assert.equal(urlForRoute('practice', { lakara: 'mixed' }), '/practice/verb-forms/mixed')
  assert.deepEqual(at('/practice/verb-forms/mixed'), { page: 'practice', lessonId: null, verbId: null, lakara: 'mixed', nounSession: null, length: 10, hash: null, known: true })
})

test('a session URL carries its length; ten questions is the default', () => {
  assert.equal(urlForRoute('practice', { lakara: 'lat', length: 20 }), '/practice/verb-forms/lat?questions=20')
  assert.equal(urlForRoute('practice', { lakara: 'lat', length: 10 }), '/practice/verb-forms/lat')
  assert.equal(urlForRoute('noun-practice', { nounSession: 'a-masculine', length: 'endless' }), '/practice/noun-forms/a-masculine?questions=endless')
  assert.equal(at('/practice/verb-forms/lat?questions=30').length, 30)
  assert.equal(at('/practice/noun-forms/a-masculine/rama?questions=endless').length, 'endless')
  for (const bad of ['7', '-5', '1000', 'abc', '']) assert.equal(at(`/practice/verb-forms/lat?questions=${bad}`).length, 10, bad)
  assert.equal(urlForRoute('recent', { length: 20 }), '/practice/recent')
})

test('a combined noun session has a URL, and an unknown part sends it to the picker', () => {
  const id = 'a-masculine/rama+ii-feminine'
  assert.equal(urlForRoute('noun-practice', { nounSession: id }), `/practice/noun-forms/${id}`)
  assert.equal(at(`/practice/noun-forms/${id}`).nounSession, id)
  assert.equal(at('/practice/noun-forms/a-masculine+no-sambodhana').nounSession, 'a-masculine+no-sambodhana')
  // Some apps encode the + in shared links; the order of the parts does not matter.
  assert.equal(at('/practice/noun-forms/ii-feminine%2Ba-masculine/rama').nounSession, id)
  assert.deepEqual([at('/practice/noun-forms/a-masculine+i-neuter').page, at('/practice/noun-forms/a-masculine+i-neuter').known], ['nouns', false])
})
