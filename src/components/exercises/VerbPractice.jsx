import { useEffect, useRef, useState } from 'react'
import { getLakara, getPracticeSession, mixedPractice } from '../../data/verbs/lakaras.js'
import { matchAnswer, toDevanagariPreview, toItransPreview } from '../../utils/answerChecker.js'
import { acceptedAnswers, createSessionQuestions } from '../../utils/questionGenerator.js'
import AnswerFeedback from './AnswerFeedback.jsx'
import SanskritKeyboard from './SanskritKeyboard.jsx'

function ExerciseBreadcrumb({ session, onNavigate }) {
  return (
    <div className="breadcrumb">
      <button onClick={() => onNavigate('home')}>Home</button><span>/</span>
      <button onClick={() => onNavigate('topics')}>Practice</button><span>/</span>
      <button onClick={() => onNavigate('verbs')}>Verb forms</button><span>/</span>
      <span lang="sa">{session.label}</span>
    </div>
  )
}

function SessionSummary({ session, score, total, onRestart, onNavigate }) {
  return (
    <main className="page-main exercise-page section-wrap">
      <ExerciseBreadcrumb session={session} onNavigate={onNavigate} />
      <section className="exercise-panel score-panel" aria-live="polite">
        <div className="exercise-empty-icon" aria-hidden="true">✓</div>
        <div className="eyebrow"><span className="eyebrow-line" /> <span lang="sa">{session.label}</span> · SESSION COMPLETE</div>
        <h1 className="score-title">Well practised.</h1>
        <p className="score-result">You answered <strong>{score} out of {total}</strong> correctly.</p>
        <p>Every practice session is a step forward.</p>
        <button className="button-primary" onClick={onRestart}>Practise again <span aria-hidden="true">↗</span></button>
        <button className="back-link" onClick={() => onNavigate('verbs')}>← Choose another tense</button>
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

// A ten-question session for one लकार, or for all of them mixed (see src/data/verbs/lakaras.js).
export default function VerbPractice({ lakaraId = 'lat', onNavigate }) {
  const session = getPracticeSession(lakaraId)
  const isMixed = lakaraId === mixedPractice.id
  const [questions, setQuestions] = useState(() => createSessionQuestions(lakaraId))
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
    return <SessionSummary session={session} score={score} total={questions.length} onRestart={restartSession} onNavigate={onNavigate} />
  }

  // In a mixed session the tense changes from question to question.
  const lakara = getLakara(question.lakaraId)
  const trimmedAnswer = answer.trim()
  const isUnchangedWrongAnswer = status === 'incorrect' && trimmedAnswer === lastWrongAnswer
  const canSubmit = !isInputLocked && trimmedAnswer !== '' && !isUnchangedWrongAnswer
  const displayedAnswer = status === 'revealed' ? question.answer : answer
  const answerPreview = status === 'revealed' ? '' : toDevanagariPreview(answer)
  const rootTransliteration = toItransPreview(question.dhatu)
  const isLastQuestion = questionIndex + 1 === questions.length

  function restartSession() {
    setQuestions(createSessionQuestions(lakaraId))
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

  return (
    <main className="page-main exercise-page section-wrap">
      <ExerciseBreadcrumb session={session} onNavigate={onNavigate} />
      <div className="exercise-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> <span lang="sa">{session.label} · {session.pada}</span></div>
          <h1>{session.english}.</h1>
          <p>Complete the {isMixed && `${lakara.english.toLowerCase()} `}form of <span lang="sa">{question.dhatu}</span>.</p>
        </div>
        <span className="coming-pill"><span className="tag-dot" /> Question {questionIndex + 1} of {questions.length}</span>
      </div>
      <section className="exercise-panel practice-panel" aria-labelledby="exercise-prompt">
        <div className="exercise-panel-top">
          {isMixed
            ? <span className="tense-chip is-mixed">{session.tag}</span>
            : <span className="tense-chip"><span lang="sa">{lakara.short}</span> {lakara.tag}</span>}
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
              <div id="exercise-prompt" className="question-subject-line" lang="sa">
                <span>{question.subject}</span>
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
              </div>
              <div className="question-dhatu" lang="sa">
                <span>({question.dhatu})</span>
                <span className="dhatu-transliteration" lang="en">{rootTransliteration}</span>
                {/* The same subject and root have a different answer in each tense, so a mixed
                    question names its tense right beside the root. */}
                {isMixed && <span className="tense-chip question-tense" lang="en"><span lang="sa">{lakara.short}</span> {lakara.tag}</span>}
              </div>
              <div className="question-meaning" lang="en">{question.meaning}</div>
              {/* For noun subjects the person and number would give the answer away: recognising
                  that the subject is (say) dual is the point of the question. The empty line keeps
                  the layout from shifting between pronoun and noun questions. */}
              {question.subjectType === 'noun'
                ? <div className="question-grammar" aria-hidden="true">&nbsp;</div>
                : <div className="question-grammar" lang="sa">{question.person}<span>·</span>{question.number}</div>}
            </div>
            <div className="answer-preview" aria-label="Devanagari answer preview" lang="sa">
              {answerPreview || <span className="answer-preview-placeholder" lang="en">{status === 'revealed' ? '' : 'Your answer in Devanagari'}</span>}
            </div>
            <AnswerFeedback
              id="answer-feedback"
              status={status}
              correctAnswer={status === 'correct' && matchedForm ? matchedForm : question.answer}
              correctTransliteration={toItransPreview(question.answer)}
              alternativeAnswers={question.alternativeAnswers}
              inputHint={lakara.inputHint}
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
        <button className="back-link" onClick={() => onNavigate('verbs')}>← Change tense</button>
        <button className="back-link" onClick={() => onNavigate('notes', { lessonId: lakara.notesLessonId, verbId: question.verbId })}>
          Notes: <span lang="sa">{question.dhatu}</span> in <span lang="sa">{lakara.short}</span> →
        </button>
      </div>
    </main>
  )
}
