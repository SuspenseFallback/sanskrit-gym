import { useEffect } from 'react'
import { lessons, lessonsById, notesSections } from '../data/notes/curriculum.js'
import { getNounSession, nounClasses } from '../data/nouns/nounClasses.js'
import { verbLakaras } from '../data/verbs/lakaras.js'
import useReadLessons from '../hooks/useReadLessons.js'
import LessonPage from '../components/notes/LessonPage.jsx'
import NotesSidebar from '../components/notes/NotesSidebar.jsx'
import { NotesNavigationContext } from '../components/notes/notesNavigation.js'

function NotesOverview({ readLessons, onOpenLesson, missingLessonId }) {
  const nextUnread = lessons.find(({ id }) => !readLessons.has(id))
  const nextLesson = nextUnread ?? lessons[0]
  const action = !nextUnread ? 'Read again from' : readLessons.size > 0 ? 'Continue with' : 'Start with'

  return (
    <div className="notes-overview">
      <header className="lesson-header">
        <div className="eyebrow"><span className="eyebrow-line" /> NOTES · <span lang="sa">व्याकरणम्</span></div>
        <h1 className="notes-overview-title">Sanskrit grammar notes</h1>
        <p className="lesson-intro">A short textbook to read alongside practice: {lessons.length} lessons on verbs, nouns, pronouns and the grammar that connects them. Each lesson has explanations, tables, examples and a summary.</p>
        {missingLessonId && <p className="notes-missing" role="status">There is no lesson called "{missingLessonId}". Choose one below.</p>}
        <button type="button" className="button-primary" onClick={() => onOpenLesson(nextLesson.id)}>
          {action} lesson {nextLesson.number}: <span lang="sa">{nextLesson.sanskrit}</span> <span aria-hidden="true">→</span>
        </button>
      </header>

      <div className="notes-overview-sections">
        {notesSections.map((section) => (
          <section className="notes-overview-card" key={section.id} aria-labelledby={`overview-${section.id}`}>
            <p className="notes-section-letter" aria-hidden="true">SECTION {section.letter}</p>
            <h2 id={`overview-${section.id}`}>{section.title} <span lang="sa">{section.sanskrit}</span></h2>
            <ol>
              {lessons.filter((lesson) => lesson.section === section.id).map((lesson) => (
                <li key={lesson.id}>
                  <a href={`/notes/${lesson.id}`} onClick={(event) => { event.preventDefault(); onOpenLesson(lesson.id) }}>
                    <span className="notes-nav-number">{lesson.number}</span>
                    <span className="notes-nav-title"><span lang="sa">{lesson.sanskrit}</span><small>{lesson.title}</small></span>
                    {readLessons.has(lesson.id) && <span className="notes-nav-read"><span aria-hidden="true">✓</span><span className="visually-hidden">read</span></span>}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  )
}

// The Notes section: a lesson sidebar plus either the overview or one lesson.
export default function NotesPage({ lessonId, focusVerbId, onNavigate, session }) {
  const [readLessons, toggleRead] = useReadLessons()
  const lesson = lessonId ? lessonsById.get(lessonId) : null

  useEffect(() => {
    document.title = lesson ? `${lesson.sanskrit} · ${lesson.title} — SanskritGym Notes` : 'Notes — SanskritGym'
  }, [lesson])

  const openLesson = (id) => onNavigate('notes', { lessonId: id })
  const practiceLakara = session?.page === 'practice' ? session.id : null
  const practiceNounClass = session?.page === 'noun-practice' ? getNounSession(session.id).nounClass : null
  // A tense or declension lesson practises its own forms; other lessons open the noun or tense picker.
  const lessonLakara = verbLakaras.find((lakara) => lakara.available && lakara.notesLessonId === lesson?.id)
  const lessonNounClass = nounClasses.find((nounClass) => nounClass.available && nounClass.notes.lessonId === lesson?.id)
  const isNounLesson = lesson?.section === 'nouns'
  // This lesson's forms are already being practised, so its button returns to that session.
  const isPractisingLesson = Boolean((lessonLakara && lessonLakara.id === practiceLakara) || (lessonNounClass && lessonNounClass === practiceNounClass))
  const practiseLesson = () => {
    if (isPractisingLesson) backToPractice()
    else if (lessonLakara) onNavigate('practice', { lakara: lessonLakara.id })
    else if (lessonNounClass) onNavigate('noun-practice', { nounSession: lessonNounClass.id })
    else onNavigate(isNounLesson ? 'nouns' : 'verbs')
  }
  const practiseLabel = lessonLakara ? `Practise the ${lessonLakara.english.toLowerCase()}`
    : lessonNounClass ? 'Practise these nouns'
      : isNounLesson ? 'Practise noun forms' : 'Practise verb forms'
  // The sidebar button returns to a session in progress; without one it matches the lesson.
  const backToPractice = () => onNavigate(session.page, session.page === 'practice' ? { lakara: session.id } : { nounSession: session.id })

  return (
    <NotesNavigationContext.Provider value={openLesson}>
      <main className="page-main notes-page section-wrap">
        <div className="breadcrumb">
          <button onClick={() => onNavigate('home')}>Home</button><span>/</span>
          {lesson ? <><button onClick={() => onNavigate('notes')}>Notes</button><span>/</span><span>{lesson.title}</span></> : <span>Notes</span>}
        </div>
        <div className="notes-layout">
          <NotesSidebar
            currentLessonId={lesson?.id ?? null}
            readLessons={readLessons}
            onOpenLesson={openLesson}
            onOpenOverview={() => onNavigate('notes')}
            hasPracticeSession={Boolean(session)}
            practiceLabel={session ? 'Back to practice' : practiseLabel}
            onPractice={session ? backToPractice : practiseLesson}
          />
          <div className="notes-content">
            {lesson
              ? <LessonPage key={`${lesson.id}:${focusVerbId ?? ''}`} lesson={lesson} focusVerbId={focusVerbId} onOpenLesson={openLesson} practiceLabel={isPractisingLesson ? 'Back to practice' : practiseLabel} onPractice={practiseLesson} isRead={readLessons.has(lesson.id)} onToggleRead={() => toggleRead(lesson.id)} />
              : <NotesOverview readLessons={readLessons} onOpenLesson={openLesson} missingLessonId={lessonId} />}
          </div>
        </div>
      </main>
    </NotesNavigationContext.Provider>
  )
}
