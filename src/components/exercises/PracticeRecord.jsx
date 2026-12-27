import { describeLength, ENDLESS } from '../../data/practiceLengths.js'
import { getLakara } from '../../data/verbs/lakaras.js'
import ResultCounts from '../common/ResultCounts.jsx'
import { describeRecord, reviewQuestions } from '../../utils/practiceRecords.js'
import { toDevanagariPreview } from '../../utils/answerChecker.js'
import { resultTypes } from '../../utils/results.js'

const formatDate = (time) => new Date(time).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })

function ReviewQuestion({ question, result, typed, isVerb }) {
  const prompt = isVerb
    ? `${question.subject} (${question.dhatu}) · ${getLakara(question.lakaraId).short}`
    : `${question.stem} · ${question.caseLabel} · ${question.number}`
  // The versions with हे are left out: they are the same form.
  const answers = [question.answer, ...question.alternativeAnswers.filter((form) => !form.startsWith('हे '))]
  return (
    <li>
      <span className="missed-prompt" lang="sa">{prompt}</span>
      <span className="missed-answer" lang="sa">{answers.join(' / ')}</span>
      <span className="missed-typed">
        <span className={`result-tag is-${result}`}>{resultTypes.find(({ key }) => key === result).label}</span>
        {typed && <> {result === 'partial' ? 'You first wrote' : 'You wrote'} <span lang="sa">{toDevanagariPreview(typed) || typed}</span></>}
      </span>
    </li>
  )
}

// The questions of a session that were not right first time, folded away until opened.
function ReviewList({ record }) {
  const review = reviewQuestions(record)
  if (!review.length) return <p className="recent-none">Everything right on the first try.</p>
  return (
    <details className="recent-missed">
      <summary>Review {review.length} partial or wrong {review.length === 1 ? 'question' : 'questions'}</summary>
      <ul>{review.map((entry, index) => <ReviewQuestion key={index} {...entry} isVerb={record.page === 'practice'} />)}</ul>
    </details>
  )
}

// One saved session: what it was, its score, the questions to review, and starting it again.
export default function PracticeRecord({ record, isCurrent, onStart, onContinue, headingLevel: Heading = 'h2' }) {
  const description = describeRecord(record)
  if (!description) return null
  const answered = record.correct + record.partial + record.wrong
  const status = record.finished ? null : isCurrent ? 'In progress' : 'Unfinished'

  return (
    <li className="topic-card recent-card">
      <div className="recent-top">
        <span className="topic-number">{description.kind.toUpperCase()}</span>
        {status && <span className="topic-status">{status}</span>}
      </div>
      <div className="recent-main">
        <div>
          <Heading className="recent-title">{description.title}</Heading>
          <p className="recent-details" lang="sa">{description.details.join(' + ')}</p>
          <p className="recent-meta"><time dateTime={new Date(record.startedAt).toISOString()}>{formatDate(record.startedAt)}</time> · {describeLength(description.length)}{description.leftOut && <> · without <span lang="sa">{description.leftOut}</span></>}</p>
        </div>
        <p className="recent-score"><strong>{record.correct}</strong> / {answered}<small>correct{!record.finished && description.length !== ENDLESS && `, ${description.length - answered} left`}</small></p>
      </div>
      <ResultCounts counts={record} />
      <ReviewList record={record} />
      {isCurrent && !record.finished
        ? <button type="button" className="button-primary recent-action" onClick={onContinue}>Continue session <span aria-hidden="true">→</span></button>
        : <button type="button" className="button-secondary recent-action" onClick={() => onStart(record.page, record.sessionId, description.length)}>Practise again</button>}
    </li>
  )
}
