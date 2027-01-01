import { useEffect, useRef, useState } from 'react'
import { lessons, lessonsById, sectionOf } from '../../data/notes/curriculum.js'
import { pathStepsById, stepsAfter } from '../../data/notes/learningPath.js'
import { quickChecks } from '../../data/notes/quickChecks.js'
import LessonBlocks from './LessonBlocks.jsx'
import QuickCheck from './QuickCheck.jsx'
import RichText from './RichText.jsx'

function sectionAnchor(sectionId) {
  return `section-${sectionId}`
}

// Links to the lessons before or after this one on the learning path.
function PathLinks({ title, lessonIds, onOpenLesson }) {
  if (!lessonIds.length) return null
  return (
    <div className="lesson-path-links">
      <h2>{title}</h2>
      <ul>
        {lessonIds.map((id) => {
          const lesson = lessonsById.get(id)
          return (
            <li key={id}>
              <a href={`/notes/${id}`} className="lesson-nav-button" onClick={(event) => { event.preventDefault(); onOpenLesson(id) }}>
                <span className="lesson-nav-title"><span lang="sa">{lesson.sanskrit}</span> · {lesson.title}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

// A way back to the list of sections, shown once that list has scrolled out of view above.
function BackToContents({ contentsRef }) {
  const [isShown, setIsShown] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsShown(!entry.isIntersecting && entry.boundingClientRect.bottom < 0)
    })
    observer.observe(contentsRef.current)
    return () => observer.disconnect()
  }, [contentsRef])

  function goToContents() {
    contentsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    contentsRef.current.querySelector('a').focus({ preventScroll: true })
  }

  if (!isShown) return null
  return <button type="button" className="back-to-contents" onClick={goToContents}><span aria-hidden="true">↑</span> Contents</button>
}

// Renders any lesson from the curriculum data with the same structure: header, contents,
// sections, summary, quick check, and where to go next on the learning path.
export default function LessonPage({ lesson, focusVerbId, onOpenLesson, onOpenPath, practiceLabel, onPractice, isRead, onToggleRead }) {
  const section = sectionOf(lesson)
  const nextIds = stepsAfter(lesson.id).map(({ id }) => id)
  const { content } = lesson
  const contentsRef = useRef(null)

  return (
    <article className="lesson" aria-labelledby="lesson-title">
      <header className="lesson-header">
        <p className="lesson-position">
          Lesson {lesson.number} of {lessons.length} · Section {section.letter}: {section.title} <span lang="sa">({section.sanskrit})</span>
        </p>
        <h1 id="lesson-title">
          <span className="lesson-title-sa" lang="sa">{lesson.sanskrit}</span>
          <span className="lesson-title-en">{lesson.title}</span>
        </h1>
        <p className="lesson-intro"><RichText text={content.intro} /></p>
        <nav className="lesson-contents" ref={contentsRef} aria-label="In this lesson">
          <span className="notes-small-label">In this lesson</span>
          <ol>
            {content.sections.map((lessonSection) => (
              <li key={lessonSection.id}><a href={`#${sectionAnchor(lessonSection.id)}`}><RichText text={lessonSection.title} /></a></li>
            ))}
            <li><a href="#section-summary">Summary</a></li>
            <li><a href="#section-quick-check">Quick check</a></li>
          </ol>
        </nav>
      </header>

      {content.sections.map((lessonSection, index) => (
        <section className="notes-section" id={sectionAnchor(lessonSection.id)} key={lessonSection.id} aria-labelledby={`${sectionAnchor(lessonSection.id)}-title`}>
          <p className="notes-section-letter" aria-hidden="true">{lesson.number}.{index + 1}</p>
          <h2 id={`${sectionAnchor(lessonSection.id)}-title`}><RichText text={lessonSection.title} /></h2>
          <LessonBlocks blocks={lessonSection.blocks} focusVerbId={focusVerbId} />
        </section>
      ))}

      <section className="lesson-summary" id="section-summary" aria-labelledby="section-summary-title">
        <h2 id="section-summary-title">Summary</h2>
        <ul>
          {content.summary.map((point) => <li key={point}><RichText text={point} /></li>)}
        </ul>
      </section>

      <QuickCheck questions={quickChecks[lesson.id]} />

      <div className="lesson-finish">
        <button type="button" className={`button-secondary lesson-read-button ${isRead ? 'is-read' : ''}`} aria-pressed={isRead} onClick={onToggleRead}>
          {isRead ? '✓ Read' : 'Mark as read'}
        </button>
        {lesson.practice && (
          <button type="button" className="button-primary" onClick={onPractice}>{practiceLabel} <span aria-hidden="true">→</span></button>
        )}
      </div>

      <nav className="lesson-nav" aria-label="Where to go next">
        <PathLinks title={nextIds.length > 1 ? 'Next, in any order' : 'Next'} lessonIds={nextIds} onOpenLesson={onOpenLesson} />
        {!nextIds.length && <p className="lesson-path-end">This is the end of a branch. See the learning path for what else is ready to learn.</p>}
        <PathLinks title="Builds on" lessonIds={pathStepsById.get(lesson.id).after} onOpenLesson={onOpenLesson} />
        <button type="button" className="inline-link" onClick={onOpenPath}>See the whole learning path</button>
      </nav>
      <BackToContents contentsRef={contentsRef} />
    </article>
  )
}
