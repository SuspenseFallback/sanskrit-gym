import assert from 'node:assert/strict'
import test from 'node:test'
import { checkAnswer, toDevanagariPreview } from '../../utils/answerChecker.js'
import {
  consonantRows,
  insertAtSelection,
  lastSequenceLength,
  sequenceToInsert,
  semivowelKeys,
  sibilantKeys,
  vowelKeys,
} from './keyboardLayout.js'

test('every vowel key maps to its displayed Devanagari character', () => {
  for (const { character, sequence } of vowelKeys) {
    assert.equal(checkAnswer(toDevanagariPreview(sequence), character), true, sequence)
  }
})

test('every consonant key maps to its displayed Devanagari character', () => {
  const consonants = [...consonantRows.flat(), ...semivowelKeys, ...sibilantKeys]
  assert.equal(consonantRows.length, 5)
  assert.ok(consonantRows.every((row) => row.length === 5))
  assert.equal(consonants.length, 34)

  for (const { character, sequence } of consonants) {
    assert.equal(checkAnswer(toDevanagariPreview(`${sequence}a`), character), true, sequence)
  }
})

test('keyboard insertion replaces the selection and preserves the resulting cursor', () => {
  const result = insertAtSelection('gachati', 1, 4, 'RRi')
  assert.deepEqual(result, { value: 'gRRiati', cursor: 4 })
})

test('multi-character consonants and vowels are inserted as complete sequences', () => {
  assert.deepEqual(insertAtSelection('k', 1, 1, 'h'), { value: 'kh', cursor: 2 })
  assert.deepEqual(insertAtSelection('', 0, 0, 'RRi'), { value: 'RRi', cursor: 3 })
})

function typeKeys(keys) {
  return keys.reduce((text, [sequence, isVowel]) => text + sequenceToInsert(text, sequence, isVowel), '')
}

test('keyboard sequences that would merge into a different letter are kept apart', () => {
  // स + ह must not become श, क + ह must not become ख, अ + इ must not become ऐ.
  assert.equal(toDevanagariPreview(typeKeys([['s'], ['h'], ['a', true]])), 'स्ह')
  assert.equal(toDevanagariPreview(typeKeys([['k'], ['h'], ['a', true]])), 'क्ह')
  assert.equal(toDevanagariPreview(typeKeys([['a', true], ['i', true]])), 'अइ')
  assert.equal(toDevanagariPreview(typeKeys([['a', true], ['a', true]])), 'अअ')
})

test('consonant + vowel keys still combine, and answers typed on the keyboard stay plain ITRANS', () => {
  const keys = [['g'], ['a', true], ['ch'], ['Ch'], ['A', true], ['m'], ['aH', true]]
  assert.equal(typeKeys(keys), 'gachChAmaH')
  assert.equal(checkAnswer(typeKeys(keys), 'गच्छामः'), true)
  assert.equal(sequenceToInsert('', 'k', false), 'k')
})

test('backspace removes a whole key sequence and any separator before it', () => {
  assert.equal(lastSequenceLength('gachCh'), 2)
  assert.equal(lastSequenceLength('gaRRi'), 3)
  assert.equal(lastSequenceLength('s_h'), 2)
  assert.equal(lastSequenceLength('गच्छ'), 1)
  assert.equal(lastSequenceLength(''), 0)
})

test('the अः and अं keys add their mark to a syllable that already has a vowel', () => {
  assert.equal(typeKeys([['a', true], ['k'], ['a', true], ['r'], ['o', true], ['aH', true]]), 'akaroH')
  assert.equal(typeKeys([['k'], ['r'], ['I', true], ['N'], ['A', true], ['aH', true]]), 'krINAH')
  assert.equal(typeKeys([['t'], ['aH', true]]), 'taH')
  assert.equal(typeKeys([['t'], ['a', true], ['aH', true]]), 'taH')
  assert.equal(typeKeys([['aH', true]]), 'aH')
  assert.equal(typeKeys([['n'], ['a', true], ['aM', true], ['s'], ['y'], ['a', true]]), 'naMsya')
})
