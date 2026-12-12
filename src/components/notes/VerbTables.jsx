import { useLayoutEffect, useState } from 'react'
import { toItransPreview } from '../../utils/answerChecker.js'
import { verbsForLakara } from '../../utils/formBreakdown.js'
import ConjugationTable from './ConjugationTable.jsx'

const patternLabels = {
  'root-a': { label: 'Root + अ', tone: 'regular' },
  'root-ya': { label: 'Root + य', tone: 'regular' },
  'root-aya': { label: 'Root + अय', tone: 'regular' },
  'special-stem': { label: 'Special stem', tone: 'special' },
  irregular: { label: 'Irregular', tone: 'irregular' },
}

// In the future tense what matters is whether the root takes the connecting इ.
const itLabels = {
  set: { label: 'With इ', tone: 'regular' },
  anit: { label: 'No इ', tone: 'special' },
  optional: { label: 'इ optional', tone: 'special' },
}

// Roots added for practice beyond the core lesson list.
const practiceOnlyRoots = new Set(['पत्'])

function verbAnchor(lakara, verbId) {
  return lakara === 'lat' ? `verb-${verbId}` : `${lakara}-verb-${verbId}`
}

function Badge({ label, tone }) {
  return <span className={`pattern-badge is-${tone}`}>{label}</span>
}

function stemFor(verb, lakara) {
  if (lakara === 'lan') return verb.augmentedStem
  if (lakara === 'lrt') return verb.futureStem
  return verb.stem
}

function stemLabel(lakara) {
  if (lakara === 'lan') return 'Past stem'
  if (lakara === 'lrt') return 'Future stem'
  return 'Present stem'
}

// Expandable conjugation tables for every verb in one tense, with a quick-jump grid.
// `focusVerbId` opens and scrolls to one verb (used when arriving from a practice question).
export default function VerbTables({ lakara = 'lat', focusVerbId }) {
  const verbs = verbsForLakara(lakara)
  const [openVerbs, setOpenVerbs] = useState(() => new Set(focusVerbId ? [focusVerbId] : []))
  const allOpen = openVerbs.size === verbs.length

  // Jump straight to the requested verb before the page is painted (no smooth scroll, so the
  // target cannot move while an animated scroll is still running).
  useLayoutEffect(() => {
    if (!focusVerbId) return
    document.getElementById(verbAnchor(lakara, focusVerbId))?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }, [focusVerbId, lakara])

  function setVerbOpen(verbId, isOpen) {
    setOpenVerbs((current) => {
      if (current.has(verbId) === isOpen) return current
      const next = new Set(current)
      if (isOpen) next.add(verbId)
      else next.delete(verbId)
      return next
    })
  }

  function jumpToVerb(event, verbId) {
    event.preventDefault()
    setVerbOpen(verbId, true)
    requestAnimationFrame(() => {
      const element = document.getElementById(verbAnchor(lakara, verbId))
      element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      element?.querySelector('summary')?.focus({ preventScroll: true })
    })
  }

  return (
    <div className="verb-tables">
      <div className="verb-jump-header">
        <p className="notes-small-label">Jump to a verb</p>
        <button type="button" className="text-link" onClick={() => setOpenVerbs(allOpen ? new Set() : new Set(verbs.map(({ id }) => id)))}>
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      <nav className="verb-jump-grid" aria-label="Verb tables">
        {verbs.map((verb) => (
          <a key={verb.id} href={`#${verbAnchor(lakara, verb.id)}`} className="verb-chip" onClick={(event) => jumpToVerb(event, verb.id)}>
            <span lang="sa">{verb.dhatu}</span>
            <small>{verb.meaning.replace(/^to /u, '')}</small>
          </a>
        ))}
      </nav>

      <div className="verb-accordion">
        {verbs.map((verb) => {
          const stem = stemFor(verb, lakara)
          const badge = lakara === 'lrt' ? itLabels[verb.it] : patternLabels[verb.pattern]
          return (
            <details
              key={verb.id}
              id={verbAnchor(lakara, verb.id)}
              className="verb-details"
              open={openVerbs.has(verb.id)}
              onToggle={(event) => setVerbOpen(verb.id, event.currentTarget.open)}
            >
              <summary>
                <span className="verb-summary-root" lang="sa">{verb.dhatu}</span>
                <span className="verb-summary-meta">
                  <span className="verb-summary-meaning">{verb.meaning}</span>
                  <span className="verb-summary-itrans">{toItransPreview(verb.dhatu)}{stem && <> → <span lang="sa">{stem}</span></>}</span>
                </span>
                <span className="verb-summary-side">
                  {practiceOnlyRoots.has(verb.dhatu) && <span className="pattern-badge is-extra">Practice extra</span>}
                  {badge && <Badge {...badge} />}
                  <span className="verb-summary-preview" lang="sa">{verb.forms.prathama[0]}</span>
                </span>
              </summary>
              <div className="verb-details-body">
                <p className="verb-details-intro">
                  <span lang="sa">{verb.gana}</span> root.{' '}
                  {stem && <>{stemLabel(lakara)} <strong lang="sa">{stem}</strong>. </>}
                  {verb.stemNote}
                </p>
                <ConjugationTable verb={verb} lakara={lakara} />
              </div>
            </details>
          )
        })}
      </div>
    </div>
  )
}
