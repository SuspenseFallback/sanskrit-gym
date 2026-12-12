import Sanscript from 'sanscript'

export const vowelKeys = [
  { character: 'अ', sequence: 'a' },
  { character: 'आ', sequence: 'A' },
  { character: 'इ', sequence: 'i' },
  { character: 'ई', sequence: 'I' },
  { character: 'उ', sequence: 'u' },
  { character: 'ऊ', sequence: 'U' },
  { character: 'ऋ', sequence: 'RRi' },
  { character: 'ॠ', sequence: 'RRI' },
  { character: 'ऌ', sequence: 'LLi' },
  { character: 'ॡ', sequence: 'LLI' },
  { character: 'ए', sequence: 'e' },
  { character: 'ऐ', sequence: 'ai' },
  { character: 'ओ', sequence: 'o' },
  { character: 'औ', sequence: 'au' },
  { character: 'अं', sequence: 'aM' },
  { character: 'अः', sequence: 'aH' },
]

export const consonantRows = [
  [
    { character: 'क', sequence: 'k' },
    { character: 'ख', sequence: 'kh' },
    { character: 'ग', sequence: 'g' },
    { character: 'घ', sequence: 'gh' },
    { character: 'ङ', sequence: '~N' },
  ],
  [
    { character: 'च', sequence: 'ch' },
    { character: 'छ', sequence: 'Ch' },
    { character: 'ज', sequence: 'j' },
    { character: 'झ', sequence: 'jh' },
    { character: 'ञ', sequence: '~n' },
  ],
  [
    { character: 'ट', sequence: 'T' },
    { character: 'ठ', sequence: 'Th' },
    { character: 'ड', sequence: 'D' },
    { character: 'ढ', sequence: 'Dh' },
    { character: 'ण', sequence: 'N' },
  ],
  [
    { character: 'त', sequence: 't' },
    { character: 'थ', sequence: 'th' },
    { character: 'द', sequence: 'd' },
    { character: 'ध', sequence: 'dh' },
    { character: 'न', sequence: 'n' },
  ],
  [
    { character: 'प', sequence: 'p' },
    { character: 'फ', sequence: 'ph' },
    { character: 'ब', sequence: 'b' },
    { character: 'भ', sequence: 'bh' },
    { character: 'म', sequence: 'm' },
  ],
]

// अन्तःस्थाः (semivowels, with ळ) and ऊष्माणः (sibilants and ह), shown as two
// columns beside the five वर्ग rows so the whole consonant table fits in five rows.
export const semivowelKeys = [
  { character: 'य', sequence: 'y' },
  { character: 'र', sequence: 'r' },
  { character: 'ल', sequence: 'l' },
  { character: 'व', sequence: 'v' },
  { character: 'ळ', sequence: 'L' },
]

export const sibilantKeys = [
  { character: 'श', sequence: 'sh' },
  { character: 'ष', sequence: 'Sh' },
  { character: 'स', sequence: 's' },
  { character: 'ह', sequence: 'h' },
]

export function insertAtSelection(value, start, end, insertedText) {
  const safeStart = Math.max(0, Math.min(start, value.length))
  const safeEnd = Math.max(safeStart, Math.min(end, value.length))
  const nextValue = value.slice(0, safeStart) + insertedText + value.slice(safeEnd)

  return { value: nextValue, cursor: safeStart + insertedText.length }
}

// Keys insert ITRANS sequences. Joining two sequences can silently change the letters
// (स + ह -> "sh" = श, अ + इ -> "ai" = ऐ), so Sanscript's "_" separator is inserted between them
// when that happens. A consonant followed by a vowel is meant to merge (त + अ -> त), so it
// never gets a separator.
const ITRANS_SEPARATOR = '_'
const VIRAMA = '\u094D'
const allSequences = [...vowelKeys, ...consonantRows.flat(), ...semivowelKeys, ...sibilantKeys]
  .map(({ sequence }) => sequence)
  .sort((first, second) => second.length - first.length)

function itransToDevanagari(text) {
  return Sanscript.t(text, 'itrans', 'devanagari')
}

export function needsSeparator(textBefore, sequence, isVowel) {
  if (!textBefore || textBefore.endsWith(ITRANS_SEPARATOR) || /\s$/u.test(textBefore)) return false
  if (isVowel && itransToDevanagari(textBefore).endsWith(VIRAMA)) return false
  return itransToDevanagari(textBefore + sequence) !== itransToDevanagari(textBefore + ITRANS_SEPARATOR + sequence)
}

// The अं and अः keys add the mark to the syllable before when it already has a vowel
// (करो + ः → करोः, क्रीणा + ः → क्रीणाः); after a bare consonant they supply the अ too (त् + अः → तः).
const SYLLABLE_MARKS = { aM: 'M', aH: 'H' }
// Independent vowels, consonants (with their inherent अ) and vowel signs all end in a vowel.
function endsInVowel(devanagari) {
  const code = devanagari.codePointAt(devanagari.length - 1)
  if (code === undefined) return false
  return (code >= 0x0904 && code <= 0x0939) || (code >= 0x093E && code <= 0x094C) || (code >= 0x0958 && code <= 0x0963)
}

export function sequenceToInsert(textBefore, sequence, isVowel) {
  if (SYLLABLE_MARKS[sequence] && endsInVowel(itransToDevanagari(textBefore ?? ''))) return SYLLABLE_MARKS[sequence]
  return needsSeparator(textBefore, sequence, isVowel) ? ITRANS_SEPARATOR + sequence : sequence
}

// Length of the text to remove for one Backspace: the last whole key sequence (e.g. "Ch",
// "RRi") together with any separator before it, otherwise one Unicode character.
export function lastSequenceLength(textBefore) {
  const sequence = allSequences.find((candidate) => textBefore.endsWith(candidate))
  if (!sequence) return Array.from(textBefore).at(-1)?.length ?? 0
  const precededBySeparator = textBefore.slice(0, -sequence.length).endsWith(ITRANS_SEPARATOR)
  return sequence.length + (precededBySeparator ? ITRANS_SEPARATOR.length : 0)
}
