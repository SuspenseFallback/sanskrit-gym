import { Fragment } from 'react'
import { itransSyllables } from '../../utils/itransSyllables.js'

// An ITRANS spelling that may only wrap between syllables.
export default function ItransText({ text }) {
  return itransSyllables(text).map((syllable, index) => (
    <Fragment key={index}>{index > 0 && <wbr />}{syllable}</Fragment>
  ))
}
