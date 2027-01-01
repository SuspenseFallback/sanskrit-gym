import { resultTypes } from '../../utils/results.js'

// The number of correct, partial and wrong answers. `isCompact` shows icons without the words.
export default function ResultCounts({ counts, isCompact = false, hasDescriptions = false }) {
  return (
    <ul className={`result-counts ${isCompact ? 'is-compact' : ''} ${hasDescriptions ? 'has-descriptions' : ''}`}>
      {resultTypes.map(({ key, label, icon, description }) => (
        <li key={key} className={`is-${key}`} title={`${label}: ${description}`}>
          <span className="result-icon" aria-hidden="true">{icon}</span>
          <strong>{counts[key]}</strong>
          <span className={isCompact ? 'visually-hidden' : 'result-label'}>{label.toLowerCase()}</span>
          {hasDescriptions && <small>{description}</small>}
        </li>
      ))}
    </ul>
  )
}
