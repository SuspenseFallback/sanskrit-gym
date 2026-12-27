import { useState } from 'react'
import LengthSelect from '../components/common/LengthSelect.jsx'
import RecentSessions from '../components/exercises/RecentSessions.jsx'
import { DEFAULT_LENGTH } from '../data/practiceLengths.js'
import { mixedPractice, verbLakaras } from '../data/verbs/lakaras.js'

function LakaraCard({ lakara, topline, className = '', inProgress, onSelect }) {
  return (
    <button type="button" className={`topic-card topic-available ${className}`} onClick={onSelect}>
      <span className="topic-topline">
        <span className="topic-number">{topline}</span>
        {inProgress && <span className="topic-status">In progress</span>}
      </span>
      <span className="topic-sanskrit" lang="sa">{lakara.label}</span>
      <span className="topic-title">{lakara.english}</span>
      <span className="topic-description">{lakara.description}</span>
      <span className="lakara-example">
        <span lang="sa">{lakara.example.subject} <strong>{lakara.example.form}</strong></span>
        {lakara.example.english && <span className="lakara-example-english">{lakara.example.english}</span>}
      </span>
      <span className="topic-bottom">
        <span className="topic-meta" lang="sa">{lakara.pada}</span>
        <span className="card-cta">{inProgress ? 'Continue session' : 'Start practice'} <span aria-hidden="true">→</span></span>
      </span>
    </button>
  )
}

// Choosing which लकार to practise. Tenses without practice data yet are listed as coming soon.
// `activeSession` is the verb session in progress, if any.
export default function VerbFormsPage({ activeSession, records, currentId, onNavigate, onStart, onContinue }) {
  const [length, setLength] = useState(activeSession?.length ?? DEFAULT_LENGTH)
  const isInProgress = (id) => activeSession?.id === id && activeSession?.length === length
  const select = (id) => (isInProgress(id) ? onContinue() : onStart('practice', id, length))
  const available = verbLakaras.filter((lakara) => lakara.available)
  const upcoming = verbLakaras.filter((lakara) => !lakara.available)

  return (
    <main className="page-main section-wrap">
      <div className="breadcrumb">
        <button onClick={() => onNavigate('home')}>Home</button><span>/</span>
        <button onClick={() => onNavigate('topics')}>Practice</button><span>/</span>
        <span>Verb forms</span>
      </div>
      <div className="page-intro">
        <div className="eyebrow"><span className="eyebrow-line" /> धातुरूपाणि · VERB FORMS</div>
        <h1>Which tense<br /><em>would you like to practise?</em></h1>
        <p>Questions range across every person and number.</p>
        <LengthSelect value={length} onChange={setLength} />
      </div>
      <div className="topic-grid lakara-grid">
        {available.map((lakara, index) => (
          <LakaraCard
            key={lakara.id}
            lakara={lakara}
            topline={`TENSE ${String(index + 1).padStart(2, '0')}`}
            inProgress={isInProgress(lakara.id)}
            onSelect={() => select(lakara.id)}
          />
        ))}
        <LakaraCard
          lakara={mixedPractice}
          topline="ALL TENSES"
          className="mixed-card"
          inProgress={isInProgress(mixedPractice.id)}
          onSelect={() => select(mixedPractice.id)}
        />
      </div>
      <RecentSessions page="practice" records={records} currentId={currentId} onNavigate={onNavigate} onStart={onStart} onContinue={onContinue} />
      {upcoming.length > 0 && (
        <div className="lakara-upcoming" aria-label="Tenses coming later">
          <span className="lakara-upcoming-label">Coming later</span>
          <ul>
            {upcoming.map((lakara) => (
              <li key={lakara.id}><span lang="sa">{lakara.label}</span> <span className="lakara-upcoming-english">{lakara.english}</span></li>
            ))}
          </ul>
        </div>
      )}
      <div className="selection-note">
        <span className="note-check">i</span>
        <span>New to the tenses? <button className="inline-link" onClick={() => onNavigate('notes', { lessonId: 'verbs-introduction' })}>Read the notes first</button>.</span>
      </div>
    </main>
  )
}
