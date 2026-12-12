// A tiny inline markup for lesson text, so lessons can stay plain data:
//   **bold**              emphasis
//   ==पठति==              a verb form (checked in tests against the verb paradigms)
//   ++बालकेन++            a noun or pronoun form (checked against the declension data)
//   !!ति!!                an ending
//   [text](lesson:id)     a link to another lesson
// Devanagari runs are tagged separately by the renderer so they get lang="sa".

const TOKEN = /(\*\*[^*]+\*\*|==[^=]+==|\+\+[^+]+\+\+|!![^!]+!!|\[[^\]]+\]\(lesson:[a-z0-9-]+\))/u

export function parseRichText(text) {
  return String(text).split(new RegExp(TOKEN, 'gu')).filter(Boolean).map((part) => {
    if (part.startsWith('**')) return { type: 'bold', text: part.slice(2, -2) }
    if (part.startsWith('==')) return { type: 'verb', text: part.slice(2, -2) }
    if (part.startsWith('++')) return { type: 'noun', text: part.slice(2, -2) }
    if (part.startsWith('!!')) return { type: 'ending', text: part.slice(2, -2) }
    const link = part.match(/^\[([^\]]+)\]\(lesson:([a-z0-9-]+)\)$/u)
    if (link) return { type: 'link', text: link[1], lessonId: link[2] }
    return { type: 'text', text: part }
  })
}

// Text with the markup removed (for transliteration and searching).
export function stripRichText(text) {
  return parseRichText(text).map(({ text: content }) => content).join('')
}

// Every form marked as a verb (==…==) or noun/pronoun (++…++) in a piece of text.
export function markedForms(text) {
  return parseRichText(text)
    .filter(({ type }) => type === 'verb' || type === 'noun')
    .map(({ type, text: form }) => ({ type, form }))
}

const DEVANAGARI_RUN = /([ऀ-ॿ]+(?:[\sऀ-ॿ]*[ऀ-ॿ])?)/u

// Splits plain text into Devanagari and other runs.
export function splitScripts(text) {
  return text.split(new RegExp(DEVANAGARI_RUN, 'gu')).filter(Boolean).map((part) => ({
    text: part,
    sanskrit: /^[ऀ-ॿ]/u.test(part),
  }))
}
