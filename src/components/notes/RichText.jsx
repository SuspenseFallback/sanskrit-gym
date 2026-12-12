import { useContext } from 'react'
import { parseRichText, splitScripts } from '../../utils/richText.js'
import { NotesNavigationContext } from './notesNavigation.js'

function ScriptText({ text }) {
  return splitScripts(text).map((part, index) => (
    part.sanskrit ? <span key={index} lang="sa">{part.text}</span> : part.text
  ))
}

export default function RichText({ text }) {
  const openLesson = useContext(NotesNavigationContext)
  if (text == null) return null

  return parseRichText(text).map((part, index) => {
    switch (part.type) {
      case 'bold':
        return <strong key={index}><ScriptText text={part.text} /></strong>
      case 'verb':
        return <mark key={index} className="notes-verb" lang="sa">{part.text}</mark>
      case 'noun':
        return <mark key={index} className="notes-noun" lang="sa">{part.text}</mark>
      case 'ending':
        return <span key={index} className="notes-ending" lang="sa">{part.text}</span>
      case 'link':
        return (
          <a key={index} className="lesson-link" href={`/notes/${part.lessonId}`} onClick={(event) => { event.preventDefault(); openLesson(part.lessonId) }}>
            <ScriptText text={part.text} />
          </a>
        )
      default:
        return <ScriptText key={index} text={part.text} />
    }
  })
}
