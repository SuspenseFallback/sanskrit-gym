import { useEffect } from 'react'
import { lessons, lessonsById } from '../data/notes/curriculum.js'
import { pathSteps, stepStatus } from '../data/notes/learningPath.js'
import { getNounSession, nounClasses } from '../data/nouns/nounClasses.js'
import { verbLakaras } from '../data/verbs/lakaras.js'
import useReadLessons from '../hooks/useReadLessons.js'
import LearningPath from '../components/notes/LearningPath.jsx'
import LessonPage from '../components/notes/LessonPage.jsx'
import NotesSidebar from '../components/notes/NotesSidebar.jsx'
import { NotesNavigationContext } from '../components/notes/notesNavigation.js'

// Where to start, what comes next, and how the lessons lead on to each other.
function NotesOverview({ readLessons, onOpenLesson, missingLessonId, hasPracticeSession, onContinue }) {
  const readCount = lessons.filter(({ id }) => readLessons.has(id)).length
  const nextStep = pathSteps.find((step) => stepStatus(step, readLessons) === 'ready')
  const nextLesson = lessonsById.get(nextStep?.id ?? pathSteps[0].id)
  const action = !nextStep ? 'Read again from' : readCount > 0 ? 'Continue with' : 'Start with'

  return (
    <div className="notes-overview">
      <header className="lesson-header">
        <div className="eyebrow"><span className="eyebrow-line" /> NOTES · <span lang="sa">व्याकरणम्</span></div>
        <h1 className="notes-overview-title">Your path through Sanskrit</h1>
        <p className="lesson-intro">Start at the top and follow the lines down. Where the path splits, the branches can be learned in any order or side by side. Mark a lesson as read to see what it leads to; you can still open any lesson at any time.</p>
        {missingLessonId && <p className="notes-missing" role="status">There is no lesson called "{missingLessonId}". Choose one below.</p>}
        <div className="notes-overview-actions">
          <button type="button" className="button-primary" onClick={() => onOpenLesson(nextLesson.id)}>
            {action} <span lang="sa">{nextLesson.sanskrit}</span> <span aria-hidden="true">→</span>
          </button>
          {hasPracticeSession && <button type="button" className="button-secondary" onClick={onContinue}>Back to practice</button>}
          <span className="notes-overview-count">{readCount} of {lessons.length} lessons read</span>
        </div>
      </header>
      <LearningPath readLessons={readLessons} nextId={nextStep?.id ?? null} onOpenLesson={onOpenLesson} />
    </div>
  )
}

// The Notes section: the learning path, or one lesson beside the lesson list. `session` is the
// practice session in progress, if any.
export default function NotesPage({ lessonId, focusVerbId, onNavigate, session, onStart, onContinue }) {
  const [readLessons, toggleRead] = useReadLessons()
  const lesson = lessonId ? lessonsById.get(lessonId) : null

  useEffect(() => {
    document.title = lesson ? `${lesson.sanskrit} · ${lesson.title} — SanskritGym Notes` : 'Notes — SanskritGym'
  }, [lesson])

  const openLesson = (id) => onNavigate('notes', { lessonId: id })
  const practiceLakara = session?.page === 'practice' ? session.id : null
  const practiceNounClasses = session?.page === 'noun-practice' ? getNounSession(session.id).selections.map(({ nounClass }) => nounClass) : []
  // A tense or declension lesson practises its own forms; other lessons open the noun or tense picker.
  const lessonLakara = verbLakaras.find((lakara) => lakara.available && lakara.notesLessonId === lesson?.id)
  const lessonNounClass = nounClasses.find((nounClass) => nounClass.available && nounClass.notes.lessonId === lesson?.id)
  const isNounLesson = lesson?.section === 'nouns'
  // This lesson's forms are already being practised, so its button returns to that session.
  const isPractisingLesson = Boolean((lessonLakara && lessonLakara.id === practiceLakara) || practiceNounClasses.includes(lessonNounClass))
  const practiseLesson = () => {
    if (isPractisingLesson) onContinue()
    else if (lessonLakara) onStart('practice', lessonLakara.id)
    else if (lessonNounClass) onStart('noun-practice', lessonNounClass.id)
    else onNavigate(isNounLesson ? 'nouns' : 'verbs')
  }
  const practiseLabel = lessonLakara ? `Practise the ${lessonLakara.english.toLowerCase()}`
    : lessonNounClass ? 'Practise these nouns'
      : isNounLesson ? 'Practise noun forms' : 'Practise verb forms'

  return (
    <NotesNavigationContext.Provider value={openLesson}>
      <main className="page-main notes-page section-wrap">
        <div className="breadcrumb">
          <button onClick={() => onNavigate('home')}>Home</button><span>/</span>
          {lesson ? <><button onClick={() => onNavigate('notes')}>Notes</button><span>/</span><span>{lesson.title}</span></> : <span>Notes</span>}
        </div>
        {lesson ? (
          <div className="notes-layout">
            <NotesSidebar
              currentLessonId={lesson.id}
              readLessons={readLessons}
              onOpenLesson={openLesson}
              onOpenOverview={() => onNavigate('notes')}
              hasPracticeSession={Boolean(session)}
              /* Returns to a session in progress; without one it matches the lesson. */
              practiceLabel={session ? 'Back to practice' : practiseLabel}
              onPractice={session ? onContinue : practiseLesson}
            />
            <div className="notes-content">
              <LessonPage key={`${lesson.id}:${focusVerbId ?? ''}`} lesson={lesson} focusVerbId={focusVerbId} onOpenLesson={openLesson} onOpenPath={() => onNavigate('notes')} practiceLabel={isPractisingLesson ? 'Back to practice' : practiseLabel} onPractice={practiseLesson} isRead={readLessons.has(lesson.id)} onToggleRead={() => toggleRead(lesson.id)} />
            </div>
          </div>
        ) : (
          <NotesOverview readLessons={readLessons} onOpenLesson={openLesson} missingLessonId={lessonId} hasPracticeSession={Boolean(session)} onContinue={onContinue} />
        )}
      </main>
    </NotesNavigationContext.Provider>
  )
}
