// Feedback for the current question. The container always renders at a fixed height so the
// layout does not shift as the status changes.
export default function AnswerFeedback({ id, status, isPartial = false, correctAnswer, correctTransliteration, submittedAnswer, alternativeAnswers = [], inputHint = 'gachChati' }) {
  return (
    <div id={id} className={`answer-feedback is-${status} ${status === 'revealed' && alternativeAnswers.length ? 'has-alternative' : ''}`} role="status" aria-live="polite">
      {status === 'answering' && (
        <p className="feedback-hint">Type in ITRANS (e.g. <code>{inputHint}</code>) or Devanagari, or tap the letters.</p>
      )}

      {status === 'incorrect' && (
        <p className="feedback-line">
          <span className="feedback-icon" aria-hidden="true">✕</span>
          <span><strong>Not quite.</strong> Try again for a partial, or show the answer.</span>
        </p>
      )}

      {status === 'correct' && (
        <p className="feedback-line">
          <span className="feedback-icon" aria-hidden="true">✓</span>
          <span><strong>{isPartial ? 'You worked it out!' : 'Correct!'}</strong> <span className="feedback-form" lang="sa">{correctAnswer}</span>{isPartial && ' (partial)'}</span>
        </p>
      )}

      {status === 'revealed' && (
        <dl className="feedback-comparison">
          <div className="comparison-row comparison-correct">
            <dt>Correct answer</dt>
            <dd>
              <span className="feedback-form" lang="sa">{correctAnswer}</span>
              <span className="feedback-transliteration">{correctTransliteration}</span>
            </dd>
          </div>
          {alternativeAnswers.length > 0 && (
            <div className="comparison-row comparison-alternative">
              <dt>Also correct</dt>
              <dd><span className="feedback-form" lang="sa">{alternativeAnswers.join(', ')}</span></dd>
            </div>
          )}
          <div className="comparison-row comparison-submitted">
            <dt>Your answer</dt>
            <dd>
              {submittedAnswer
                ? <span className="feedback-form submitted-form" lang="sa" title={submittedAnswer}>{submittedAnswer}</span>
                : <span className="feedback-empty">No answer submitted</span>}
            </dd>
          </div>
        </dl>
      )}
    </div>
  )
}
