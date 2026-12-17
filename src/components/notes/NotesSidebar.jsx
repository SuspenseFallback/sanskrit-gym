import { useEffect, useRef, useState } from 'react'
import { lessons, lessonsById, notesSections } from '../../data/notes/curriculum.js'

// The lesson list shown beside every Notes page. On narrow screens it collapses behind a
// button that names the current lesson.
export default function NotesSidebar({ currentLessonId, readLessons, onOpenLesson, onOpenOverview, practiceLabel, hasPracticeSession, onPractice }) {
  const [isOpen, setIsOpen] = useState(false)
  const panelRef = useRef(null)
  const current = currentLessonId ? lessonsById.get(currentLessonId) : null
  const readCount = lessons.filter(({ id }) => readLessons.has(id)).length

  // Keep the current lesson visible in the list, which scrolls separately from the page.
  useEffect(() => {
    const panel = panelRef.current
    const link = panel.querySelector('.notes-nav-link.is-active')
    if (!link) return
    const top = link.getBoundingClientRect().top - panel.getBoundingClientRect().top + panel.scrollTop
    const isVisible = top >= panel.scrollTop && top + link.offsetHeight <= panel.scrollTop + panel.clientHeight
    if (!isVisible) panel.scrollTop = top - (panel.clientHeight - link.offsetHeight) / 2
  }, [currentLessonId, isOpen])

  function open(lessonId) {
    setIsOpen(false)
    onOpenLesson(lessonId)
  }

  return (
    <aside className={`notes-sidebar ${isOpen ? 'is-open' : ''}`}>
      <button
        type="button"
        className="notes-sidebar-toggle"
        aria-expanded={isOpen}
        aria-controls="notes-lesson-list"
        onClick={() => setIsOpen((value) => !value)}
      >
        <span className="notes-sidebar-toggle-label">Lessons</span>
        <span className="notes-sidebar-toggle-current">
          {current ? <>{current.number}. <span lang="sa">{current.sanskrit}</span> · {current.title}</> : 'Overview'}
        </span>
        <span className="notes-sidebar-toggle-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
      </button>

      <div className="notes-sidebar-panel" ref={panelRef} id="notes-lesson-list">
        <button type="button" className={`notes-overview-link ${current ? '' : 'is-active'}`} aria-current={current ? undefined : 'page'} onClick={() => { setIsOpen(false); onOpenOverview() }}>
          Notes overview
        </button>
        <nav aria-label="Lessons">
          {notesSections.map((section) => (
            <div className="notes-nav-section" key={section.id}>
              <p className="notes-nav-heading">
                <span className="notes-nav-letter">{section.letter}</span>
                <span>{section.title}</span>
                <span className="notes-nav-sanskrit" lang="sa">{section.sanskrit}</span>
              </p>
              <ol>
                {lessons.filter((lesson) => lesson.section === section.id).map((lesson) => {
                  const isCurrent = lesson.id === currentLessonId
                  const isRead = readLessons.has(lesson.id)
                  return (
                    <li key={lesson.id}>
                      <a
                        href={`/notes/${lesson.id}`}
                        className={`notes-nav-link ${isCurrent ? 'is-active' : ''}`}
                        aria-current={isCurrent ? 'page' : undefined}
                        onClick={(event) => { event.preventDefault(); open(lesson.id) }}
                      >
                        <span className="notes-nav-number">{lesson.number}</span>
                        <span className="notes-nav-title">
                          <span lang="sa">{lesson.sanskrit}</span>
                          <small>{lesson.title}</small>
                        </span>
                        <span className="notes-nav-read">{isRead && <><span aria-hidden="true">✓</span><span className="visually-hidden">read</span></>}</span>
                      </a>
                    </li>
                  )
                })}
              </ol>
            </div>
          ))}
        </nav>
        <p className="notes-progress-text">{readCount} of {lessons.length} lessons read</p>
        <div className="notes-progress-bar" aria-hidden="true"><span style={{ width: `${(readCount / lessons.length) * 100}%` }} /></div>
      </div>

      <button className={`button-primary notes-practice-button ${hasPracticeSession ? 'is-return' : ''}`} type="button" onClick={onPractice}>
        {practiceLabel} <span aria-hidden="true">→</span>
      </button>
    </aside>
  )
}
