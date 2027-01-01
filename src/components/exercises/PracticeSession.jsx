import { useEffect, useRef, useState } from 'react'
import { ENDLESS } from '../../data/practiceLengths.js'
import { matchAnswer, toDevanagariPreview, toItransPreview } from '../../utils/answerChecker.js'
import { acceptedAnswers } from '../../utils/questionGenerator.js'
import { countResults, resultOf, resultTypes, summarizeResults } from '../../utils/results.js'
import ResultCounts from '../common/ResultCounts.jsx'
import RichText from '../notes/RichText.jsx'
import AnswerFeedback from './AnswerFeedback.jsx'
import SanskritKeyboard from './SanskritKeyboard.jsx'

function ExerciseBreadcrumb({ label, picker, onNavigate }) {
  return (
    <div className="breadcrumb">
      <button onClick={() => onNavigate('home')}>Home</button><span>/</span>
      <button onClick={() => onNavigate('topics')}>Practice</button><span>/</span>
      <button onClick={() => onNavigate(picker.page)}>{picker.title}</button><span>/</span>
      <span lang="sa">{label}</span>
    </div>
  )
}

function SessionSummary({ label, picker, counts, total, onRestart, onNavigate }) {
  return (
    <main className="page-main exercise-page section-wrap">
      <ExerciseBreadcrumb label={label} picker={picker} onNavigate={onNavigate} />
      <section className="exercise-panel score-panel" aria-live="polite">
        <div className="exercise-empty-icon" aria-hidden="true">✓</div>
        <div className="eyebrow"><span className="eyebrow-line" /> <span lang="sa">{label}</span> · SESSION COMPLETE</div>
        <h1 className="score-title">Well practised.</h1>
        <p className="score-result">You answered <strong>{counts.correct} out of {total}</strong> correctly on the first try.</p>
        <ResultCounts counts={counts} hasDescriptions />
        <p>Every practice session is a step forward.</p>
        <button className="button-primary" onClick={onRestart}>Practise again <span aria-hidden="true">↗</span></button>
        <button className="back-link" onClick={() => onNavigate(picker.page)}>← {picker.chooseAnother}</button>
        <button className="back-link score-recent" onClick={() => onNavigate('recent')}>Recent practices →</button>
      </section>
    </main>
  )
}

// Prevents the second click of a double-click on "Check answer" from also activating the
// "Next question" button that replaces it in the same position.
const NEXT_BUTTON_DELAY_MS = 350

// An endless session draws its questions in batches, and shows its progress ten at a time.
const BATCH_SIZE = 10

function hasFinePointer() {
  return window.matchMedia?.('(pointer: fine)').matches ?? true
}

// One practice session, for any kind of form: asking, checking, revealing, scoring and moving on.
// What is being practised comes from the props (see VerbPractice and NounPractice):
//   createQuestions    (count, asked) returns the next questions; each has `answer`, and may have
//                      `alternativeAnswers` and a `note` shown once the question is finished
//   label, eyebrow, title   name the session; `picker` is the page for choosing another one
//   describe, renderChip, renderPrompt, inputHint, notesLink   present one question;
//                      renderPrompt also receives the answer field, to place within the prompt
//   length             the number of questions, or ENDLESS
//   onProgress         called after each question, and after a wrong try, with
//                      { correct, partial, wrong, review, finished } (see utils/results.js)
//   onRestart          starts a new session with the same settings
export default function PracticeSession({
  createQuestions, label, eyebrow, title, picker, describe, renderChip, renderPrompt, inputHint, notesLink, length, onProgress, onRestart, onNavigate,
}) {
  const isEndless = length === ENDLESS
  const [questions, setQuestions] = useState(() => createQuestions(isEndless ? BATCH_SIZE : length, []))
  const [isEnded, setIsEnded] = useState(false)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  // 'answering' | 'incorrect' | 'correct' | 'revealed'
  const [status, setStatus] = useState('answering')
  const [lastWrongAnswer, setLastWrongAnswer] = useState('')
  const [wrongAttempts, setWrongAttempts] = useState(0)
  // The accepted form the learner typed (one of two, for roots with an optional variant).
  const [matchedForm, setMatchedForm] = useState('')
  // One entry per finished question: { questionId, result, typed }, where `result` is one of
  // resultTypes and `typed` is the last wrong answer. The counts are derived from it.
  const [results, setResults] = useState([])
  const inputRef = useRef(null)
  const nextButtonRef = useRef(null)
  const nextEnabledAtRef = useRef(0)

  const question = questions[questionIndex]
  const isComplete = isEnded || questionIndex >= questions.length
  const isInputLocked = status === 'correct' || status === 'revealed'
  const counts = countResults(results)

  // Move focus to the control the learner needs next: the Next button once the question is
  // finished, or the answer field for a new question (only with a mouse, to avoid opening the
  // on-screen keyboard on touch devices).
  useEffect(() => {
    if (isInputLocked) {
      nextButtonRef.current?.focus()
    }
  }, [isInputLocked])

  useEffect(() => {
    if (questionIndex > 0 && hasFinePointer()) inputRef.current?.focus()
  }, [questionIndex])

  if (isComplete) {
    return <SessionSummary label={label} picker={picker} counts={counts} total={results.length} onRestart={onRestart} onNavigate={onNavigate} />
  }

  const trimmedAnswer = answer.trim()
  const isUnchangedWrongAnswer = status === 'incorrect' && trimmedAnswer === lastWrongAnswer
  const canSubmit = !isInputLocked && trimmedAnswer !== '' && !isUnchangedWrongAnswer
  const displayedAnswer = status === 'revealed' ? question.answer : answer
  const answerPreview = status === 'revealed' ? '' : toDevanagariPreview(answer)
  const isLastQuestion = !isEndless && questionIndex + 1 === questions.length
  // The questions shown in the progress bar: all of them, or the current ten of an endless session.
  const firstShown = isEndless ? questionIndex - (questionIndex % BATCH_SIZE) : 0
  const shownQuestions = isEndless ? questions.slice(firstShown, firstShown + BATCH_SIZE) : questions

  function reportProgress(currentResults, finished) {
    onProgress({ ...summarizeResults(currentResults), finished })
  }

  // Until it is solved, a question answered wrongly counts as wrong.
  const withWrongTry = (typed) => [...results, { questionId: question.id, result: 'wrong', typed }]

  function endSession() {
    const finalResults = status === 'incorrect' ? withWrongTry(lastWrongAnswer) : results
    if (!finalResults.length) {
      onNavigate(picker.page)
      return
    }
    setResults(finalResults)
    setIsEnded(true)
    reportProgress(finalResults, true)
  }

  function finishQuestion(nextStatus) {
    nextEnabledAtRef.current = performance.now() + NEXT_BUTTON_DELAY_MS
    setStatus(nextStatus)
    const result = resultOf({ isSolved: nextStatus === 'correct', hadWrongAttempt: wrongAttempts > 0 })
    const nextResults = [...results, { questionId: question.id, result, typed: lastWrongAnswer }]
    setResults(nextResults)
    reportProgress(nextResults, isLastQuestion)
  }

  function submitAnswer(event) {
    event.preventDefault()
    if (!canSubmit) return

    const matched = matchAnswer(answer, acceptedAnswers(question))
    if (matched) {
      setMatchedForm(matched)
      finishQuestion('correct')
      return
    }

    setLastWrongAnswer(trimmedAnswer)
    setWrongAttempts((count) => count + 1)
    setStatus('incorrect')
    reportProgress(withWrongTry(trimmedAnswer), false)
  }

  function revealAnswer() {
    if (isInputLocked) return
    finishQuestion('revealed')
  }

  function goToNextQuestion() {
    if (!isInputLocked || performance.now() < nextEnabledAtRef.current) return
    if (isEndless && questionIndex + 1 === questions.length) setQuestions([...questions, ...createQuestions(BATCH_SIZE, questions)])
    setQuestionIndex((currentIndex) => currentIndex + 1)
    setAnswer('')
    setStatus('answering')
    setLastWrongAnswer('')
    setWrongAttempts(0)
    setMatchedForm('')
  }

  function updateAnswer(value) {
    if (isInputLocked) return
    setAnswer(value)
  }

  const submittedAnswerDisplay = lastWrongAnswer ? (toDevanagariPreview(lastWrongAnswer) || lastWrongAnswer) : ''
  const inputStateClass = {
    // Alternating between two identical animations restarts the flash on every wrong attempt.
    incorrect: isUnchangedWrongAnswer ? `is-wrong flash-${wrongAttempts % 2}` : '',
    correct: 'is-correct',
    revealed: 'is-revealed',
  }[status] ?? ''

  const link = notesLink(question)
  const answerInput = (
    <input
      id="answer-input"
      ref={inputRef}
      className={`inline-answer-input ${inputStateClass}`}
      value={displayedAnswer}
      onChange={(event) => updateAnswer(event.target.value)}
      placeholder="__________"
      autoComplete="off"
      autoCapitalize="off"
      autoCorrect="off"
      spellCheck={false}
      readOnly={isInputLocked}
      aria-invalid={status === 'incorrect' && isUnchangedWrongAnswer}
      aria-label="Your answer in Devanagari or ITRANS"
      aria-describedby="answer-feedback"
    />
  )

  return (
    <main className="page-main exercise-page section-wrap">
      <ExerciseBreadcrumb label={label} picker={picker} onNavigate={onNavigate} />
      <div className="exercise-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> <span lang="sa">{eyebrow}</span></div>
          <h1>{title}.</h1>
          <p>{describe(question)}</p>
        </div>
        <div className="exercise-heading-side">
          <span className="coming-pill"><span className="tag-dot" /> Question {questionIndex + 1}{!isEndless && ` of ${questions.length}`}</span>
          {isEndless && <button type="button" className="button-secondary end-session" onClick={endSession}>End session</button>}
        </div>
      </div>
      <section className="exercise-panel practice-panel" aria-labelledby="exercise-prompt">
        <div className="exercise-panel-top">
          {renderChip(question)}
          <div aria-live="polite"><ResultCounts counts={counts} isCompact /></div>
        </div>
        <div
          className={`session-progress ${shownQuestions.length > 15 ? 'is-long' : ''}`}
          {...(isEndless
            ? { role: 'img', 'aria-label': `${results.length} answered so far` }
            : { role: 'progressbar', 'aria-label': 'Session progress', 'aria-valuemin': 1, 'aria-valuemax': questions.length, 'aria-valuenow': questionIndex + 1 })}
        >
          {shownQuestions.map((_, offset) => {
            const index = firstShown + offset
            const result = results[index]?.result
            const stateClass = result ? `is-${result}` : index === questionIndex ? 'current' : ''
            const label = result ? resultTypes.find(({ key }) => key === result).label.toLowerCase() : index === questionIndex ? 'current' : 'not answered yet'
            return <span key={index} className={stateClass} title={`Question ${index + 1}: ${label}`} />
          })}
        </div>
        <div className="practice-layout">
          <form className="answer-form" onSubmit={submitAnswer} noValidate>
            <div className="question-context">
              {renderPrompt(question, answerInput)}
            </div>
            {isInputLocked && question.note ? (
              <p className="answer-note"><span><RichText text={question.note} /></span></p>
            ) : (
              <div className="answer-preview" aria-label="Devanagari answer preview" lang="sa">
                {answerPreview || <span className="answer-preview-placeholder" lang="en">{status === 'revealed' ? '' : 'Your answer in Devanagari'}</span>}
              </div>
            )}
            <AnswerFeedback
              id="answer-feedback"
              status={status}
              isPartial={wrongAttempts > 0}
              correctAnswer={status === 'correct' && matchedForm ? matchedForm : question.answer}
              correctTransliteration={toItransPreview(question.answer)}
              alternativeAnswers={question.alternativeAnswers}
              inputHint={inputHint(question)}
              submittedAnswer={submittedAnswerDisplay}
            />
            <div className="practice-actions">
              {isInputLocked ? (
                <button key="next" ref={nextButtonRef} className="button-primary action-next" type="button" onClick={goToNextQuestion}>
                  {isLastQuestion ? 'See your score' : 'Next question'} <span aria-hidden="true">→</span>
                </button>
              ) : (
                <>
                  <button key="reveal" className="button-secondary action-reveal" type="button" onClick={revealAnswer}>Show answer</button>
                  <button key="check" className="button-primary action-check" type="submit" disabled={!canSubmit}>Check answer</button>
                </>
              )}
            </div>
          </form>
          <SanskritKeyboard value={answer} onChange={updateAnswer} inputRef={inputRef} disabled={isInputLocked} />
        </div>
      </section>
      <div className="practice-footer-links">
        <button className="back-link" onClick={() => onNavigate(picker.page)}>← {picker.change}</button>
        <button className="back-link" onClick={() => onNavigate('notes', link.target)}>Notes: {link.label} →</button>
      </div>
    </main>
  )
}
