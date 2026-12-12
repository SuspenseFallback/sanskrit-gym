// Finding the Sanskrit word under the pointer, anywhere on the page.

// Letters, vowel signs, virama, anusvara, visarga and digits — but not the danda (।, ॥),
// which ends a sentence rather than belonging to a word.
const WORD_CHARACTER = /[ऀ-ॣ०-ॿ‌‍]/u

export function isWordCharacter(character) {
  return Boolean(character) && WORD_CHARACTER.test(character)
}

// The bounds of the Devanagari word around `offset` in `text`, or null if there is none there.
export function wordBoundsAt(text, offset) {
  if (!isWordCharacter(text[offset])) return null
  let start = offset
  let end = offset + 1
  while (start > 0 && isWordCharacter(text[start - 1])) start -= 1
  while (end < text.length && isWordCharacter(text[end])) end += 1
  return { start, end }
}

// The Devanagari words of a sentence, as plain text: Latin text, symbols and dandas are dropped,
// while commas and question marks are kept.
export function sentenceText(text) {
  return String(text ?? '')
    .replace(/[^ऀ-ॣ०-ॿ‌‍\s,?!]/gu, ' ')
    .replace(/\s+([,?!])/gu, '$1')
    .replace(/\s+/gu, ' ')
    .trim()
}

function caretAt(x, y) {
  if (document.caretPositionFromPoint) {
    const position = document.caretPositionFromPoint(x, y)
    return position && { node: position.offsetNode, offset: position.offset }
  }
  if (document.caretRangeFromPoint) {
    const range = document.caretRangeFromPoint(x, y)
    return range && { node: range.startContainer, offset: range.startOffset }
  }
  return null
}

function rectContains(rect, x, y, tolerance = 2) {
  return x >= rect.left - tolerance && x <= rect.right + tolerance && y >= rect.top - tolerance && y <= rect.bottom + tolerance
}

// The word whose glyphs are actually under (x, y), with its on-screen rectangle and, when it is
// inside an element marked data-gloss-sentence, the whole sentence.
export function wordAtPoint(x, y) {
  const caret = caretAt(x, y)
  if (!caret || caret.node?.nodeType !== Node.TEXT_NODE) return null

  const text = caret.node.textContent
  // The caret sits between characters: the one under the pointer is on either side of it.
  for (const offset of [caret.offset, caret.offset - 1]) {
    const bounds = offset >= 0 ? wordBoundsAt(text, offset) : null
    if (!bounds) continue
    const range = document.createRange()
    range.setStart(caret.node, bounds.start)
    range.setEnd(caret.node, bounds.end)
    const rects = [...range.getClientRects()]
    if (!rects.some((rect) => rectContains(rect, x, y))) continue

    const sentenceElement = caret.node.parentElement?.closest('[data-gloss-sentence]')
    const sentence = sentenceElement ? sentenceText(sentenceElement.textContent) : ''
    return {
      word: text.slice(bounds.start, bounds.end),
      key: `${bounds.start}:${text.slice(bounds.start, bounds.end)}`,
      node: caret.node,
      rect: range.getBoundingClientRect(),
      sentence: sentence.includes(' ') ? sentence : '',
    }
  }
  return null
}
