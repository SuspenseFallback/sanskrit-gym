import { useLayoutEffect, useRef, useState } from 'react'
import { toItransPreview } from '../../utils/answerChecker.js'
import { verbsForLakara } from '../../utils/formBreakdown.js'
import ConjugationTable from './ConjugationTable.jsx'

const patternLabels = {
  'root-a': { label: 'Root + अ', tone: 'regular' },
  'root-ya': { label: 'Root + य', tone: 'regular' },
  'root-aya': { label: 'Root + अय', tone: 'regular' },
  'special-stem': { label: 'Special stem', tone: 'special' },
  'root-na': { label: 'Root + ना', tone: 'special' },
  irregular: { label: 'Irregular', tone: 'irregular' },
}

// In the future tense what matters is whether the root takes the connecting इ.
const itLabels = {
  set: { label: 'With इ', tone: 'regular' },
  anit: { label: 'No इ', tone: 'special' },
  optional: { label: 'इ optional', tone: 'special' },
}

// How each tense groups its verbs: by the connecting इ in the future, by stem type otherwise.
function groupOf(verb, lakara) {
  return lakara === 'lrt' ? verb.it : verb.pattern
}

function groupLabels(lakara) {
  return lakara === 'lrt' ? itLabels : patternLabels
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

function VerbCard({ verb, lakara }) {
  const stem = stemFor(verb, lakara)
  const badge = groupLabels(lakara)[groupOf(verb, lakara)]
  return (
    <article className="verb-card" aria-label={`${verb.dhatu}, ${verb.meaning}`}>
      <header className="verb-card-header">
        <span className="verb-summary-root" lang="sa">{verb.dhatu}</span>
        <span className="verb-summary-meta">
          <span className="verb-summary-meaning">{verb.meaning}</span>
          <span className="verb-summary-itrans">{toItransPreview(verb.dhatu)}{stem && <> → <span lang="sa">{stem}</span></>}</span>
        </span>
        {badge && <Badge {...badge} />}
      </header>
      <p className="verb-details-intro">
        <span lang="sa">{verb.gana}</span> root.{' '}
        {stem && <>{stemLabel(lakara)} <strong lang="sa">{stem}</strong>. </>}
        {verb.stemNote}
      </p>
      <ConjugationTable verb={verb} lakara={lakara} />
    </article>
  )
}

// The conjugation tables of one tense: filter by verb group, pick a verb, see its table.
// `focusVerbId` selects and scrolls to one verb (used when arriving from a practice question).
export default function VerbTables({ lakara = 'lat', focusVerbId }) {
  const verbs = verbsForLakara(lakara)
  const [group, setGroup] = useState('all')
  const [selectedId, setSelectedId] = useState(() => (verbs.some(({ id }) => id === focusVerbId) ? focusVerbId : verbs[0].id))
  const [showAll, setShowAll] = useState(false)
  const panelRef = useRef(null)

  const labels = groupLabels(lakara)
  const groups = Object.keys(labels)
    .map((id) => ({ id, label: labels[id].label, count: verbs.filter((verb) => groupOf(verb, lakara) === id).length }))
    .filter(({ count }) => count > 0)
  const visibleVerbs = group === 'all' ? verbs : verbs.filter((verb) => groupOf(verb, lakara) === group)
  const selectedIndex = visibleVerbs.findIndex(({ id }) => id === selectedId)
  const previous = visibleVerbs[selectedIndex - 1]
  const next = visibleVerbs[selectedIndex + 1]

  // Jump straight to the requested verb before the page is painted (no smooth scroll, so the
  // target cannot move while an animated scroll is still running).
  useLayoutEffect(() => {
    if (focusVerbId) panelRef.current?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }, [focusVerbId, lakara])

  function chooseGroup(id) {
    setGroup(id)
    const inGroup = id === 'all' ? verbs : verbs.filter((verb) => groupOf(verb, lakara) === id)
    if (!inGroup.some((verb) => verb.id === selectedId)) setSelectedId(inGroup[0].id)
  }

  function chooseVerb(id) {
    setSelectedId(id)
    setShowAll(false)
    // On a phone the table can sit below the fold, so bring it into view.
    requestAnimationFrame(() => {
      const panel = panelRef.current
      if (panel && panel.getBoundingClientRect().top > window.innerHeight * 0.6) panel.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <div className="verb-tables">
      <div className="verb-filter" role="group" aria-label="Filter verbs by group">
        {[{ id: 'all', label: 'All verbs', count: verbs.length }, ...groups].map(({ id, label, count }) => (
          <button type="button" key={id} className="verb-filter-button" aria-pressed={group === id} onClick={() => chooseGroup(id)}>
            {label} <span className="verb-filter-count">{count}</span>
          </button>
        ))}
      </div>
      <div className="verb-jump-grid" role="group" aria-label="Choose a verb">
        {visibleVerbs.map((verb) => (
          <button type="button" key={verb.id} className="verb-chip" aria-pressed={!showAll && verb.id === selectedId} onClick={() => chooseVerb(verb.id)}>
            <span lang="sa">{verb.dhatu}</span>
            <small>{verb.meaning.replace(/^to /u, '')}</small>
          </button>
        ))}
      </div>

      <div className="verb-panel" ref={panelRef}>
        {(showAll ? visibleVerbs : [visibleVerbs[selectedIndex]]).map((verb) => <VerbCard key={verb.id} verb={verb} lakara={lakara} />)}
      </div>
      <div className="verb-panel-nav">
        {!showAll && (
          <>
            <button type="button" className="verb-step" disabled={!previous} aria-label={previous ? `Previous verb: ${previous.dhatu}` : 'No previous verb'} onClick={() => setSelectedId(previous.id)}>← <span lang="sa">{previous?.dhatu}</span></button>
            <button type="button" className="verb-step" disabled={!next} aria-label={next ? `Next verb: ${next.dhatu}` : 'No next verb'} onClick={() => setSelectedId(next.id)}><span lang="sa">{next?.dhatu}</span> →</button>
          </>
        )}
        {visibleVerbs.length > 1 && (
          <button type="button" className="text-link verb-show-all" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Show one verb at a time' : `Show all ${visibleVerbs.length} tables`}
          </button>
        )}
      </div>
    </div>
  )
}
