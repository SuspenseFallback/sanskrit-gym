import { resolveExample } from '../../utils/notesExamples.js'
import RichText from './RichText.jsx'

// One example sentence: Devanagari (key forms highlighted), ITRANS, and the English meaning.
export function SanskritExample({ example }) {
  const resolved = resolveExample(example)
  if (!resolved) return null

  return (
    <li className="notes-example">
      <p className="notes-example-sa" lang="sa" data-gloss-sentence><RichText text={resolved.markup} /></p>
      <p className="notes-example-tr">{resolved.itrans}</p>
      <p className="notes-example-en">{resolved.english}</p>
    </li>
  )
}

export function ExampleList({ examples, label }) {
  return (
    <ul className="notes-example-list" aria-label={label}>
      {examples.map((example) => <SanskritExample key={example.sa ?? `${example.subject}-${example.dhatu}-${example.number}-${example.lakara ?? 'lat'}`} example={example} />)}
    </ul>
  )
}
