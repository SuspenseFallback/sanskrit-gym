import Sanscript from 'sanscript'

// IAST is the standard scholarly romanisation (paṭhati, gacchanti); ITRANS is what learners type
// in practice (paThati, gachChati). Danda punctuation is dropped from both.
function clean(text) {
  return String(text ?? '').replace(/[।॥]/gu, '').replace(/\s+/gu, ' ').trim()
}

export function toIast(text) {
  const value = clean(text)
  return value ? Sanscript.t(value, 'devanagari', 'iast') : ''
}

export function toItrans(text) {
  const value = clean(text)
  return value ? Sanscript.t(value, 'devanagari', 'itrans') : ''
}
