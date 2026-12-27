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

// How the final vowel of the stem changes, by noun type, then [एकवचनम्, द्विवचनम्, बहुवचनम्] of each
// case. null means that it stays as it is. Types whose stem does not change in this way (the अ- and
// आ-stems, where the vowel simply joins the ending) have no entry.
const I = {
  long: 'The इ becomes long ई.',
  guna: 'The इ becomes ए.',
  beforeVowel: 'The इ becomes अय् before a vowel.',
  semivowel: 'The इ becomes य् before ओः.',
  au: 'The ending औ replaces the इ.',
  feminine: 'The इ becomes य् before a vowel.',
}
const U = {
  long: 'The उ becomes long ऊ.',
  guna: 'The उ becomes ओ.',
  beforeVowel: 'The उ becomes अव् before a vowel.',
  semivowel: 'The उ becomes व् before ओः.',
  au: 'The ending औ replaces the उ.',
  addedN: 'A न् is added before the vowel ending.',
  longAddedN: 'The उ becomes long ऊ and a न् is added.',
}
const II = {
  semivowel: 'The ई becomes य् before a vowel.',
  short: 'The ई becomes short इ.',
}
// हरि and गुरु change in the same places, each with its own sounds.
const masculineChanges = (vowel) => ({
  prathama: [null, vowel.long, vowel.beforeVowel],
  dvitiya: [null, vowel.long, vowel.long],
  tritiya: [null, null, null],
  chaturthi: [vowel.beforeVowel, null, null],
  panchami: [vowel.guna, null, null],
  shashthi: [vowel.guna, vowel.semivowel, vowel.long],
  saptami: [vowel.au, vowel.semivowel, null],
  sambodhana: [vowel.guna, vowel.long, vowel.beforeVowel],
})
const STEM_CHANGES = {
  'इकारान्त पुंलिङ्गम्': masculineChanges(I),
  'उकारान्त पुंलिङ्गम्': masculineChanges(U),
  'ईकारान्त स्त्रीलिङ्गम्': {
    prathama: [null, II.semivowel, II.semivowel],
    dvitiya: [null, II.semivowel, null],
    tritiya: [II.semivowel, null, null],
    chaturthi: [II.semivowel, null, null],
    panchami: [II.semivowel, null, null],
    shashthi: [II.semivowel, II.semivowel, null],
    saptami: [II.semivowel, II.semivowel, null],
    sambodhana: [II.short, II.semivowel, II.semivowel],
  },
  'इकारान्त स्त्रीलिङ्गम्': {
    prathama: [null, I.long, I.beforeVowel],
    dvitiya: [null, I.long, I.long],
    tritiya: [I.feminine, null, null],
    chaturthi: [I.feminine, null, null],
    panchami: [I.feminine, null, null],
    shashthi: [I.feminine, I.semivowel, I.long],
    saptami: [I.feminine, I.semivowel, null],
    sambodhana: [I.guna, I.long, I.beforeVowel],
  },
  'उकारान्त नपुंसकलिङ्गम्': {
    prathama: [null, U.addedN, U.longAddedN],
    dvitiya: [null, U.addedN, U.longAddedN],
    tritiya: [null, null, null],
    chaturthi: [U.addedN, null, null],
    panchami: [U.addedN, null, null],
    shashthi: [U.addedN, U.addedN, U.long],
    saptami: [U.addedN, U.addedN, null],
    sambodhana: [null, U.addedN, U.longAddedN],
  },
}

// A short explanation of the sound changes in this form (हर्योः, रामेण, पुष्पाणि), or null. The ण part
// reads the written-out form, so it works for every noun class. Where two forms are correct, the
// note names both, because the learner may have typed either.
export function formNote(noun, caseKey, number) {
  const index = numberKeys.indexOf(number)
  const form = noun.forms[caseKey][index]
  const stemChange = STEM_CHANGES[noun.type]?.[caseKey][index]
  const trigger = endingOf(noun, form).includes('ण') ? natvaTrigger(noun.stem) : null
  const natva = trigger && `The ${trigger} in ${noun.stem} turns न् into ण्.`
  const explanation = [stemChange, natva].filter(Boolean).join(' ')
  const alternative = noun.alternativeForms?.[caseKey]?.[index]
  if (!alternative) return explanation || null
  return explanation
    ? `++${form}++: ${explanation} ++${alternative}++ is also correct.`
    : `++${form}++ and ++${alternative}++ are both correct.`
}
