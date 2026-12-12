import assert from 'node:assert/strict'
import test from 'node:test'
import { sentenceText, wordBoundsAt } from './devanagariWords.js'
import { toIast, toItrans } from './transliteration.js'
import { describeSanskrit } from './wordInfo.js'

test('the word under an offset spans conjuncts, vowel signs, virama and visarga', () => {
  const text = 'रामः सीता च गच्छतः।'
  const wordAt = (offset) => {
    const bounds = wordBoundsAt(text, offset)
    return bounds && text.slice(bounds.start, bounds.end)
  }
  assert.equal(wordAt(0), 'रामः')
  assert.equal(wordAt(3), 'रामः') // the visarga belongs to the word
  assert.equal(wordAt(text.indexOf('च्छ') + 1), 'गच्छतः') // inside a conjunct
  assert.equal(wordAt(4), null) // the space
  assert.equal(wordAt(text.indexOf('।')), null) // the danda is punctuation, not part of a word
  assert.equal(wordBoundsAt('Rama पठति', 1), null) // Latin text is ignored
})

test('a sentence keeps its Devanagari words and drops highlights, Latin text and dandas', () => {
  assert.equal(sentenceText('हे बालक, त्वम् पठसि।'), 'हे बालक, त्वम् पठसि')
  assert.equal(sentenceText('पठ + ति a note'), 'पठ ति')
  assert.equal(sentenceText('  सः\n पठति ।  '), 'सः पठति')
})

test('transliteration gives IAST for reading and ITRANS for typing', () => {
  assert.equal(toIast('पठति'), 'paṭhati')
  assert.equal(toIast('गच्छन्ति'), 'gacchanti')
  assert.equal(toIast('कृ'), 'kṛ')
  assert.equal(toIast('नंस्यति'), 'naṃsyati')
  assert.equal(toIast('रामः सीता च गच्छतः।'), 'rāmaḥ sītā ca gacchataḥ')
  assert.equal(toItrans('गच्छतः।'), 'gachChataH')
  assert.equal(toIast(''), '')
  assert.deepEqual(describeSanskrit('ज्ञानाय'), { text: 'ज्ञानाय', iast: 'jñānāya', itrans: 'j~nAnAya' })
})
