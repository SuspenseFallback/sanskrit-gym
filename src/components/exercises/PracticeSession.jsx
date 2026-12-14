import { useEffect, useRef, useState } from 'react'
import { matchAnswer, toDevanagariPreview, toItransPreview } from '../../utils/answerChecker.js'
import { acceptedAnswers } from '../../utils/questionGenerator.js'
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

function SessionSummary({ label, picker, score, total, onRestart, onNavigate }) {
  return (
    <main className="page-main exercise-page section-wrap">
      <ExerciseBreadcrumb label={label} picker={picker} onNavigate={onNavigate} />
      <section className="exercise-panel score-panel" aria-live="polite">
        <div className="exercise-empty-icon" aria-hidden="true">✓</div>
        <div className="eyebrow"><span className="eyebrow-line" /> <span lang="sa">{label}</span> · SESSION COMPLETE</div>
        <h1 className="score-title">Well practised.</h1>
        <p className="score-result">You answered <strong>{score} out of {total}</strong> correctly.</p>
        <p>Every practice session is a step forward.</p>
        <button className="button-primary" onClick={onRestart}>Practise again <span aria-hidden="true">↗</span></button>
        <button className="back-link" onClick={() => onNavigate(picker.page)}>← {picker.chooseAnother}</button>
      </section>
    </main>
  )
}

// Prevents the second click of a double-click on "Check answer" from also activating the
// "Next question" button that replaces it in the same position.
const NEXT_BUTTON_DELAY_MS = 350

function hasFinePointer() {
  return window.matchMedia?.('(pointer: fine)').matches ?? true
}

// One practice session, for any kind of form: asking, checking, revealing, scoring and moving on.
// What is being practised comes from the props (see VerbPractice and NounPractice):
//   createQuestions    returns the questions; each has `answer`, and may have
//                      `alternativeAnswers` and a `note` shown once the question is finished
//   label, eyebrow, title   name the session; `picker` is the page for choosing another one
//   describe, renderChip, renderPrompt, inputHint, notesLink   present one question;
//                      renderPrompt also receives the answer field, to place within the prompt
export default function PracticeSession({
  createQuestions, label, eyebrow, title, picker, describe, renderChip, renderPrompt, inputHint, notesLink, onNavigate,
}) {
  const [questions, setQuestions] = useState(createQuestions)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  // 'answering' | 'incorrect' | 'correct' | 'revealed'
  const [status, setStatus] = useState('answering')
  const [lastWrongAnswer, setLastWrongAnswer] = useState('')
  const [wrongAttempts, setWrongAttempts] = useState(0)
  // The accepted form the learner typed (one of two, for roots with an optional variant).
  const [matchedForm, setMatchedForm] = useState('')
  // One entry per finished question: 'correct' or 'revealed'. The score is derived from it.
  const [results, setResults] = useState([])
  const inputRef = useRef(null)
  const nextButtonRef = useRef(null)
  const nextEnabledAtRef = useRef(0)

  const question = questions[questionIndex]
  const isComplete = questionIndex >= questions.length
  const isInputLocked = status === 'correct' || status === 'revealed'
  const score = results.filter((result) => result === 'correct').length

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
    return <SessionSummary label={label} picker={picker} score={score} total={questions.length} onRestart={restartSession} onNavigate={onNavigate} />
  }

  const trimmedAnswer = answer.trim()
  const isUnchangedWrongAnswer = status === 'incorrect' && trimmedAnswer === lastWrongAnswer
  const canSubmit = !isInputLocked && trimmedAnswer !== '' && !isUnchangedWrongAnswer
  const displayedAnswer = status === 'revealed' ? question.answer : answer
  const answerPreview = status === 'revealed' ? '' : toDevanagariPreview(answer)
  const isLastQuestion = questionIndex + 1 === questions.length

  function restartSession() {
    setQuestions(createQuestions())
    setQuestionIndex(0)
    setMatchedForm('')
    setAnswer('')
    setStatus('answering')
    setLastWrongAnswer('')
    setWrongAttempts(0)
    setResults([])
  }

  function finishQuestion(nextStatus) {
    nextEnabledAtRef.current = performance.now() + NEXT_BUTTON_DELAY_MS
    setStatus(nextStatus)
    setResults((currentResults) => [...currentResults, nextStatus])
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
  }

  function revealAnswer() {
    if (isInputLocked) return
    finishQuestion('revealed')
  }

  function goToNextQuestion() {
    if (!isInputLocked || performance.now() < nextEnabledAtRef.current) return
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
        <span className="coming-pill"><span className="tag-dot" /> Question {questionIndex + 1} of {questions.length}</span>
      </div>
      <section className="exercise-panel practice-panel" aria-labelledby="exercise-prompt">
        <div className="exercise-panel-top">
          {renderChip(question)}
          <span className="score-badge" aria-live="polite">
            <span className="score-badge-icon" aria-hidden="true">✓</span>
            <strong>{score}</strong><span className="score-badge-total">/ {questions.length}</span>
            <span className="score-badge-label">correct</span>
          </span>
        </div>
        <div className="session-progress" role="progressbar" aria-label="Session progress" aria-valuemin={1} aria-valuemax={questions.length} aria-valuenow={questionIndex + 1}>
          {questions.map((_, index) => {
            const result = results[index]
            const stateClass = result === 'correct' ? 'is-right' : result === 'revealed' ? 'is-wrong' : index === questionIndex ? 'current' : ''
            const label = result === 'correct' ? 'correct' : result === 'revealed' ? 'answer shown' : index === questionIndex ? 'current' : 'not answered yet'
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
