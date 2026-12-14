import { useState } from 'react'
import { numbers, numberKeys } from '../data/grammar.js'
import { cases } from '../data/nouns/declensions.js'
import { getNounSession, nounClasses, nounGenders, nounSessionId } from '../data/nouns/nounClasses.js'

// The sample question on a card: तृतीया, द्विवचनम्.
const exampleCase = cases.find(({ key }) => key === 'tritiya')
const exampleNumber = 'dual'

// One noun class: choose a word (or all of them), then begin.
function NounClassCard({ nounClass, activeSession, onStart }) {
  const active = getNounSession(activeSession)
  const [nounId, setNounId] = useState(active?.nounClass.id === nounClass.id ? active.noun?.id ?? null : nounClass.nouns[0].id)
  const sessionId = nounSessionId(nounClass.id, nounId)
  const inProgress = activeSession === sessionId
  const exampleNoun = nounClass.nouns.find(({ id }) => id === nounId) ?? nounClass.nouns[0]
  const choices = [...nounClass.nouns, { id: null, stem: 'सर्वे', meaning: 'all words, mixed' }]

  return (
    <article className="topic-card noun-class-card">
      <span className="topic-topline">
        <span className="topic-number">MODEL NOUN <span lang="sa">{nounClass.model}</span></span>
        {inProgress && <span className="topic-status">In progress</span>}
      </span>
      <h3 className="topic-sanskrit" lang="sa">{nounClass.label}</h3>
      <span className="topic-title">{nounClass.english}</span>
      <span className="topic-description">{nounClass.description}</span>
      <fieldset className="noun-choices">
        <legend>Choose a word</legend>
        {choices.map((noun) => (
          <label key={noun.id ?? 'all'} className="noun-choice">
            <input type="radio" name={`noun-${nounClass.id}`} checked={nounId === noun.id} onChange={() => setNounId(noun.id)} />
            <span className="noun-choice-stem" lang="sa">{noun.stem}</span>
            <span className="noun-choice-meaning">{noun.meaning}</span>
          </label>
        ))}
      </fieldset>
      <span className="lakara-example">
        <span lang="sa">{exampleNoun.stem} · {exampleCase.label} · {numbers[exampleNumber].label} → <strong>{exampleNoun.forms[exampleCase.key][numberKeys.indexOf(exampleNumber)]}</strong></span>
      </span>
      <button type="button" className="button-primary noun-start" onClick={() => onStart(sessionId)}>
        {inProgress ? 'Continue session' : 'Start practice'} <span aria-hidden="true">→</span>
      </button>
    </article>
  )
}

// Choosing which noun declension to practise, by gender and then by stem ending.
export default function NounFormsPage({ activeSession, onNavigate }) {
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
        <p>Each session has ten questions covering all eight cases and all three numbers.</p>
      </div>
      {nounGenders.map((gender) => {
        const classes = nounClasses.filter((nounClass) => nounClass.gender === gender.key)
        const upcoming = classes.filter(({ available }) => !available)
        return (
          <section className="noun-gender" key={gender.key} aria-labelledby={`gender-${gender.key}`}>
            <h2 id={`gender-${gender.key}`}><span lang="sa">{gender.label}</span> {gender.english}</h2>
            {classes.filter(({ available }) => available).map((nounClass) => (
              <NounClassCard key={nounClass.id} nounClass={nounClass} activeSession={activeSession} onStart={(sessionId) => onNavigate('noun-practice', { nounSession: sessionId })} />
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
      <div className="selection-note">
        <span className="note-check">i</span>
        <span>New to the cases? <button className="inline-link" onClick={() => onNavigate('notes', { lessonId: 'eight-cases' })}>Read the notes first</button>.</span>
      </div>
    </main>
  )
}
