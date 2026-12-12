import { useEffect } from 'react'
import { lessons, lessonsById, notesSections } from '../data/notes/curriculum.js'
import { verbLakaras } from '../data/verbs/lakaras.js'
import useVisitedLessons from '../hooks/useVisitedLessons.js'
import LessonPage from '../components/notes/LessonPage.jsx'
import NotesSidebar from '../components/notes/NotesSidebar.jsx'
import { NotesNavigationContext } from '../components/notes/notesNavigation.js'

function NotesOverview({ visited, onOpenLesson, missingLessonId }) {
  const nextUnvisited = lessons.find(({ id }) => !visited.has(id)) ?? lessons[0]
  const hasStarted = visited.size > 0

  return (
    <div className="notes-overview">
      <header className="lesson-header">
        <div className="eyebrow"><span className="eyebrow-line" /> NOTES · <span lang="sa">व्याकरणम्</span></div>
        <h1 className="notes-overview-title">Sanskrit grammar notes</h1>
        <p className="lesson-intro">A short textbook to read alongside practice: thirteen lessons on verbs, nouns, pronouns and the grammar that connects them. Each lesson has explanations, tables, examples and a summary.</p>
        {missingLessonId && <p className="notes-missing" role="status">There is no lesson called "{missingLessonId}". Choose one below.</p>}
        <button type="button" className="button-primary" onClick={() => onOpenLesson(nextUnvisited.id)}>
          {hasStarted ? 'Continue' : 'Start'} with lesson {nextUnvisited.number}: <span lang="sa">{nextUnvisited.sanskrit}</span> <span aria-hidden="true">→</span>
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
                    {visited.has(lesson.id) && <span className="notes-nav-visited is-visited" aria-label="visited">✓</span>}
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
export default function NotesPage({ lessonId, focusVerbId, onNavigate, practiceLakara }) {
  const [visited, markVisited] = useVisitedLessons()
  const lesson = lessonId ? lessonsById.get(lessonId) : null

  useEffect(() => {
    if (lesson) markVisited(lesson.id)
  }, [lesson, markVisited])

  useEffect(() => {
    document.title = lesson ? `${lesson.sanskrit} · ${lesson.title} — SanskritGym Notes` : 'Notes — SanskritGym'
  }, [lesson])

  const openLesson = (id) => onNavigate('notes', { lessonId: id })
  // A tense lesson practises its own tense; other lessons open the tense picker.
  const lessonLakara = verbLakaras.find((lakara) => lakara.available && lakara.notesLessonId === lesson?.id)
  const practiseLesson = () => (lessonLakara ? onNavigate('practice', { lakara: lessonLakara.id }) : onNavigate('verbs'))
  const practiseLabel = lessonLakara ? `Practise the ${lessonLakara.english.toLowerCase()}` : 'Practise verb forms'
  // The sidebar button returns to a session in progress; without one it matches the lesson.
  const backToPractice = () => onNavigate('practice', { lakara: practiceLakara })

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
            visited={visited}
            onOpenLesson={openLesson}
            onOpenOverview={() => onNavigate('notes')}
            hasPracticeSession={Boolean(practiceLakara)}
            practiceLabel={practiceLakara ? 'Back to practice' : practiseLabel}
            onPractice={practiceLakara ? backToPractice : practiseLesson}
          />
          <div className="notes-content">
            {lesson
              ? <LessonPage key={`${lesson.id}:${focusVerbId ?? ''}`} lesson={lesson} focusVerbId={focusVerbId} onOpenLesson={openLesson} practiceLabel={lessonLakara && lessonLakara.id === practiceLakara ? 'Back to practice' : practiseLabel} onPractice={practiseLesson} />
              : <NotesOverview visited={visited} onOpenLesson={openLesson} missingLessonId={lessonId} />}
          </div>
        </div>
      </main>
    </NotesNavigationContext.Provider>
  )
}
