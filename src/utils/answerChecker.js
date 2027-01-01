import Sanscript from 'sanscript'

const DEVANAGARI = /[\u0900-\u097F]/u
const LATIN = /[A-Za-z]/u
// Joiners, zero-width spaces and byte-order marks that some keyboards and copied text add. They
// affect how letters are drawn, never which letters they are.
const INVISIBLE = /[\u200B-\u200D\u2060\uFEFF]/gu

// One Unicode form, no invisible characters, no outer spaces, and single spaces between words.
// A space inside a word is kept: it is a real mistake.
function cleanInput(value) {
  return value.replace(INVISIBLE, '').normalize('NFC').trim().replace(/\s+/gu, ' ')
}

export function toDevanagariPreview(value) {
  if (typeof value !== 'string') return ''

  const trimmed = cleanInput(value)
  if (!trimmed || (DEVANAGARI.test(trimmed) && LATIN.test(trimmed))) return ''
  if (DEVANAGARI.test(trimmed)) return trimmed

  return Sanscript.t(trimmed, 'itrans', 'devanagari').normalize('NFC')
}

export function toItransPreview(value) {
  if (typeof value !== 'string') return ''

  const trimmed = cleanInput(value)
  if (!trimmed) return ''

  return Sanscript.t(trimmed, 'devanagari', 'itrans').normalize('NFC')
}

export function normalizeAnswer(value) {
  if (typeof value !== 'string') return ''

  const trimmed = cleanInput(value)
  if (!trimmed) return ''

  if (DEVANAGARI.test(trimmed)) {
    // Do not silently ignore mixed-script input or alter internal spacing.
    return LATIN.test(trimmed) ? '' : trimmed
  }

  return toDevanagariPreview(trimmed)
}

// The accepted form the submission matches, or null. `expected` is one form or a list of
// equally correct forms (for roots with optional variants).
export function matchAnswer(submitted, expected) {
  const accepted = (Array.isArray(expected) ? expected : [expected])
    .filter((form) => typeof form === 'string' && form.trim())
    .map(cleanInput)
  const normalized = normalizeAnswer(submitted)
  if (normalized === '') return null
  return accepted.find((form) => form === normalized) ?? null
}

export function checkAnswer(submitted, expected) {
  return matchAnswer(submitted, expected) !== null
}
