import { numberKeys } from '../grammar.js'

// Grammatical rules for noun declension. They explain and cross-check the forms written out in
// the data files; practice answers always come from those files, never from here.

// णत्वम्: र्, ऋ, ॠ or ष् turns a later न् in the same word into ण्, unless a letter of the च, ट or
// त series, or ल्, श् or स्, stands between them. A न् at the end of a word (रामान्) never changes.
// (The vowel signs ृ and ॄ are written as escapes.)
const NATVA = /([\u0943\u0944रऋॠष])[^\u0943\u0944रऋॠषचछजझञटठडढणतथदधनलशस]*$/u
const NATVA_LETTERS = { 'र': 'र्', 'ऋ': 'ऋ', 'ृ': 'ऋ', 'ॠ': 'ॠ', 'ॄ': 'ॠ', 'ष': 'ष्' }

// The letter of the stem that turns न् into ण् in its endings, or null.
export function natvaTrigger(stem) {
  return NATVA_LETTERS[stem.match(NATVA)?.[1]] ?? null
}

// The part of a form that the declension adds: everything after the letters it shares with the stem.
function endingOf(noun, form) {
  let shared = 0
  while (shared < noun.stem.length && form[shared] === noun.stem[shared]) shared += 1
  return form.slice(shared)
}

// A short explanation of the sound change in this form (रामेण, रमाणाम्, पुष्पाणि), or null. It reads
// the written-out form, so it works for every noun class.
export function formNote(noun, caseKey, number) {
  const form = noun.forms[caseKey][numberKeys.indexOf(number)]
  const trigger = endingOf(noun, form).includes('ण') ? natvaTrigger(noun.stem) : null
  return trigger ? `The ${trigger} in ${noun.stem} turns न् into ण्.` : null
}
