import { useState } from 'react'
import RecentSessions from '../components/exercises/RecentSessions.jsx'
import StudyPlan from '../components/exercises/StudyPlan.jsx'
import { DEFAULT_LENGTH } from '../data/practiceLengths.js'
import { getNounSession, nounClasses, nounGenders, nounSelectionId } from '../data/nouns/nounClasses.js'

const allNounIds = nounClasses.flatMap(({ nouns }) => nouns.map(({ id }) => id))

// One noun class: tick the whole type, or single words of it.
function NounClassCard({ nounClass, chosen, onToggle }) {
  const chosenCount = nounClass.nouns.filter(({ id }) => chosen.has(id)).length
  const isWhole = chosenCount === nounClass.nouns.length

  return (
    <article className={`noun-class-card ${chosenCount ? 'has-choice' : ''}`}>
      <div className="noun-class-top">
        <h3>
          <label className="noun-class-toggle">
            <input
              type="checkbox"
              checked={isWhole}
              ref={(input) => { if (input) input.indeterminate = chosenCount > 0 && !isWhole }}
              onChange={() => onToggle(nounClass.nouns.map(({ id }) => id), !isWhole)}
            />
            <span className="noun-class-name" lang="sa">{nounClass.label}</span>
            <span className="noun-class-iast" lang="sa-Latn">{nounClass.transliteration}</span>
          </label>
        </h3>
        {chosenCount > 0 && <span className="noun-class-count">{chosenCount} of {nounClass.nouns.length}</span>}
      </div>
      <fieldset className="noun-choices">
        <legend className="visually-hidden">Words of this type</legend>
        {nounClass.nouns.map((noun) => (
          <label key={noun.id} className="noun-choice">
            <input type="checkbox" checked={chosen.has(noun.id)} onChange={() => onToggle([noun.id], !chosen.has(noun.id))} />
            <span className="noun-choice-stem" lang="sa">{noun.stem}</span>
            <span className="noun-choice-meaning">{noun.meaning}</span>
          </label>
        ))}
      </fieldset>
    </article>
  )
}

// Choosing which noun declensions to practise: any mix of types and single words. `activeSession`
// is the noun session in progress, if any; its choices are ticked to begin with. Whether to include
// सम्बोधनम् starts out as in the latest noun session.
export default function NounFormsPage({ activeSession, records, currentId, onNavigate, onStart, onContinue }) {
  const [chosen, setChosen] = useState(() => new Set(getNounSession(activeSession?.id)?.nouns.map(({ id }) => id)))
  const [length, setLength] = useState(activeSession?.length ?? DEFAULT_LENGTH)
  const [hasSambodhana, setHasSambodhana] = useState(() => {
    const latestId = activeSession?.id ?? records.find(({ page }) => page === 'noun-practice')?.sessionId
    return getNounSession(latestId)?.hasSambodhana ?? true
  })
  const selectionId = nounSelectionId(chosen, hasSambodhana)
  const session = getNounSession(selectionId)
  const isInProgress = selectionId !== null && selectionId === activeSession?.id && length === activeSession?.length

  function toggle(nounIds, isChosen) {
    setChosen((current) => {
      const next = new Set(current)
      nounIds.forEach((id) => (isChosen ? next.add(id) : next.delete(id)))
      return next
    })
  }

  return (
    <main className="page-main section-wrap">
      <div className="breadcrumb">
        <button onClick={() => onNavigate('home')}>Home</button><span>/</span>
        <button onClick={() => onNavigate('topics')}>Practice</button><span>/</span>
        <span>Noun forms</span>
      </div>
      <div className="page-intro">
        <div className="eyebrow"><span className="eyebrow-line" /> <span lang="sa">शब्दरूपाणि</span> · NOUN DECLENSIONS</div>
        <h1>Which nouns<br /><em>would you like to practise?</em></h1>
        <p>Tick any mix of types and words, then check your session and start.</p>
      </div>
      <div className="noun-picker">
        <div className="noun-picker-list">
          {nounGenders.map((gender) => {
            const classes = nounClasses.filter((nounClass) => nounClass.gender === gender.key)
            const upcoming = classes.filter(({ available }) => !available)
            return (
              <section className="noun-gender" key={gender.key} aria-labelledby={`gender-${gender.key}`}>
                <h2 id={`gender-${gender.key}`}><span lang="sa">{gender.label}</span> <span>{gender.english}</span></h2>
                {classes.filter(({ available }) => available).map((nounClass) => (
                  <NounClassCard key={nounClass.id} nounClass={nounClass} chosen={chosen} onToggle={toggle} />
                ))}
                {upcoming.length > 0 && (
                  <div className="lakara-upcoming">
                    <span className="lakara-upcoming-label">Coming later</span>
                    <ul>
                      {upcoming.map((nounClass) => <li key={nounClass.id}><span lang="sa">{nounClass.short} ({nounClass.model})</span></li>)}
                    </ul>
                  </div>
                )}
              </section>
            )
          })}
          {/* On narrow screens the session details come after the list, so this bar stays in view. */}
          {session && (
            <a className="study-plan-jump" href="#study-plan" onClick={(event) => { event.preventDefault(); document.getElementById('study-plan').scrollIntoView({ behavior: 'smooth' }) }}>
              <span>{session.nouns.length} {session.nouns.length === 1 ? 'word' : 'words'} chosen</span>
              <span>Your session <span aria-hidden="true">↓</span></span>
            </a>
          )}
        </div>
        <div className="noun-picker-side">
          <StudyPlan
            session={session}
            length={length}
            onLengthChange={setLength}
            hasSambodhana={hasSambodhana}
            onSambodhanaChange={setHasSambodhana}
            isInProgress={isInProgress}
            onStart={() => onStart('noun-practice', selectionId, length)}
            onContinue={onContinue}
            onSelectAll={() => setChosen(new Set(allNounIds))}
            onClear={() => setChosen(new Set())}
          />
          <RecentSessions page="noun-practice" records={records} currentId={currentId} onNavigate={onNavigate} onStart={onStart} onContinue={onContinue} />
        </div>
      </div>
      <div className="selection-note">
        <span className="note-check">i</span>
        <span>New to the cases? <button className="inline-link" onClick={() => onNavigate('notes', { lessonId: 'eight-cases' })}>Read the notes first</button>.</span>
      </div>
    </main>
  )
}
