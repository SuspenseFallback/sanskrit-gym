// Splits an ITRANS word after each syllable (kathayiShyati → ka, tha, yi, Shya, ti), so that a
// long spelling can wrap between syllables instead of in the middle of one. A syllable ends in a
// vowel, with any anusvāra (M) or visarga (H); the next begins with a consonant and
// has a vowel of its own, so a final consonant stays where it is (bhyAm).
const SYLLABLE_BREAK = /(?<=[aAiIuUeoMH])(?=[bcdfghjklmnpqrstvyzDGJLNSTY~]+[aAiIuUeoR])/u

export function itransSyllables(text) {
  return text.split(SYLLABLE_BREAK)
}
