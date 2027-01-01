// Blocks shared by the noun declension lessons.
import { cases } from '../nouns/declensions.js'
import { alternativeNounEndings, nounEndings } from '../nouns/nounEndings.js'

// The 24 endings of a class as a table. Where two endings are correct, both are shown.
export function endingsTable(classId, caption) {
  return {
    type: 'table',
    className: 'declension-table',
    caption,
    head: ['विभक्तिः', 'एकवचनम्', 'द्विवचनम्', 'बहुवचनम्'],
    rows: cases.map(({ key, label }) => [label, ...nounEndings[classId][key].map((ending, index) => {
      const alternative = alternativeNounEndings[classId]?.[key]?.[index]
      return alternative ? `!!-${ending}!! / !!-${alternative}!!` : `!!-${ending}!!`
    })]),
  }
}

// How to use the table; the same for every class.
export const endingsNote = {
  type: 'text',
  text: 'Each ending here includes the last vowel of the stem, so take that vowel off before adding it. Where न is shown, some nouns have ण instead; see below.',
}
