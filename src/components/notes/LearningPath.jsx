import { lessonsById } from '../../data/notes/curriculum.js'
import { pathSize, pathSteps, pathStepsById, pathStrands, stepStatus } from '../../data/notes/learningPath.js'

const statusLabels = { read: '✓ Read', ready: 'Ready', later: '' }

// Grid lines are half a column apart, so a step can sit between two columns.
const placeOf = ({ column, row }) => ({ '--column': column * 2 + 1, '--row': row })

// The part of a row's height taken up by a card; the lines are drawn in the gap below it.
// Must match the card height and row height in App.css.
const CARD_SHARE = 0.76

function PathLines({ readLessons }) {
  return (
    <svg className="path-lines" viewBox={`0 0 ${pathSize.columns} ${pathSize.rows}`} preserveAspectRatio="none" aria-hidden="true">
      {pathSteps.flatMap((step) => step.after.map((parentId) => {
        const parent = pathStepsById.get(parentId)
        const fromX = parent.column + 0.5
        const toX = step.column + 0.5
        const toY = step.row - 1
        // Straight down the parent's column, then a curve in the gap just above the child.
        const bendY = toY - (1 - CARD_SHARE)
        const middleY = (bendY + toY) / 2
        return (
          <path
            key={`${parentId}-${step.id}`}
            className={readLessons.has(parentId) ? 'is-open' : ''}
            d={`M${fromX} ${parent.row - 1 + CARD_SHARE / 2}V${bendY}C${fromX} ${middleY} ${toX} ${middleY} ${toX} ${toY}`}
          />
        )
      }))}
    </svg>
  )
}

function PathStep({ step, readLessons, isNext, onOpenLesson }) {
  const lesson = lessonsById.get(step.id)
  const status = stepStatus(step, readLessons)
  return (
    <li className={`path-step ${step.indent ? 'is-branch' : ''}`} style={{ ...placeOf(step), '--indent': step.indent ?? 0 }}>
      <a
        href={`/notes/${lesson.id}`}
        className={`path-card is-${status} ${isNext ? 'is-next' : ''}`}
        onClick={(event) => { event.preventDefault(); onOpenLesson(lesson.id) }}
      >
        <span className="path-card-sanskrit" lang="sa">{lesson.sanskrit}</span>
        <span className="path-card-title"><span className="path-card-number">{lesson.number}<span className="path-card-dot">.</span></span> {lesson.title}</span>
        {status !== 'later' && <span className="path-card-status">{isNext ? (readLessons.size ? 'Next' : 'Start here') : statusLabels[status]}</span>}
        {/* The lines show this on wide screens. */}
        {step.after.length > 0 && <span className="path-card-after">After {step.after.map((id) => lessonsById.get(id).title).join(' and ')}</span>}
      </a>
    </li>
  )
}

// Every lesson as a tree: what to read first, and which lessons each one leads to.
export default function LearningPath({ readLessons, nextId, onOpenLesson }) {
  return (
    <div className="learning-path" style={{ '--rows': pathSize.rows }}>
      <PathLines readLessons={readLessons} />
      {pathStrands.map((strand) => (
        <section className="path-strand" key={strand.id} aria-labelledby={`strand-${strand.id}`}>
          <h2 id={`strand-${strand.id}`} className={strand.label ? 'path-strand-title' : 'path-strand-title is-unplaced'} style={strand.label && placeOf(strand.label)}>
            {strand.title} {strand.sanskrit && <span lang="sa">{strand.sanskrit}</span>}
          </h2>
          <ol>
            {strand.steps.map((step) => (
              <PathStep key={step.id} step={step} readLessons={readLessons} isNext={step.id === nextId} onOpenLesson={onOpenLesson} />
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}
