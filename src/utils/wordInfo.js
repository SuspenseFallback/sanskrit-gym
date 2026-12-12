import { toIast, toItrans } from './transliteration.js'

// Everything the hover tooltip knows about a Sanskrit word or sentence.
//
// This is the single place the tooltip gets its content from. The planned word-analysis
// feature (meaning, the word's grammatical form, and how it relates to the other words of the
// sentence — विशेष्य/विशेषण, subject and object of a verb) belongs here: add its results as
// extra fields, and the tooltip shows them without any change to how it opens or positions.
export function describeSanskrit(text) {
  return {
    text,
    iast: toIast(text),
    itrans: toItrans(text),
  }
}
