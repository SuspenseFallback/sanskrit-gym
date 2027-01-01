import { useState } from 'react'
import RichText from './RichText.jsx'

// One multiple-choice question. A wrong option is ruled out and the learner can try again;
// the right one ends the question and shows why.
function CheckQuestion({ question, number }) {
  const [wrongOptions, setWrongOptions] = useState([])
  const [isSolved, setIsSolved] = useState(false)
  const promptId = `quick-check-${number}`

  function choose(option) {
    if (isSolved || wrongOptions.includes(option)) return
    if (option === question.answer) setIsSolved(true)
    else setWrongOptions([...wrongOptions, option])
  }

  return (
    <li className="check-question" role="group" aria-labelledby={promptId}>
      <p className="check-prompt" id={promptId}><RichText text={question.prompt} /></p>
      <div className="check-options">
        {question.options.map((option) => {
          const isWrong = wrongOptions.includes(option)
          const isRight = isSolved && option === question.answer
          return (
            <button
              type="button"
              key={option}
              className={`check-option ${isRight ? 'is-right' : ''} ${isWrong ? 'is-wrong' : ''}`}
              aria-disabled={isSolved || isWrong}
              onClick={() => choose(option)}
            >
              {(isRight || isWrong) && <span aria-hidden="true">{isRight ? '✓' : '✕'}</span>}
              <span><RichText text={option} /></span>
              {(isRight || isWrong) && <span className="visually-hidden">{isRight ? '(correct)' : '(not correct)'}</span>}
            </button>
          )
        })}
      </div>
      <p className={`check-feedback ${isSolved ? 'is-right' : ''}`} role="status">
        {isSolved && <><strong>Correct.</strong> <RichText text={question.why} /></>}
        {!isSolved && wrongOptions.length > 0 && 'Not quite. Try another answer.'}
      </p>
    </li>
  )
}

export default function QuickCheck({ questions }) {
  return (
    <section className="quick-check" id="section-quick-check" aria-labelledby="quick-check-title">
      <h2 id="quick-check-title">Quick check</h2>
      <ol>
        {questions.map((question, index) => <CheckQuestion key={question.prompt} question={question} number={index + 1} />)}
      </ol>
    </section>
  )
}
