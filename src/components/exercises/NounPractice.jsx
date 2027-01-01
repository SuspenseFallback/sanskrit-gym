import { getNounSession, nounClassOf, nounSessionLabel, nounSessionTitle } from '../../data/nouns/nounClasses.js'
import { createNounQuestions } from '../../utils/nounQuestionGenerator.js'
import PracticeSession from './PracticeSession.jsx'

const picker = { page: 'nouns', title: 'Noun forms', change: 'Change nouns', chooseAnother: 'Choose other nouns' }

// The word, case and number are all the information the answer depends on, so all three are
// always shown, each under its own label.
function NounPrompt({ question, input }) {
  return (
    <>
      <dl id="exercise-prompt" className="noun-prompt">
        <div>
          <dt lang="sa">शब्दः</dt>
          <dd><span className="noun-prompt-value" lang="sa">{question.stem}</span><small>{question.meaning}</small></dd>
        </div>
        <div>
          <dt lang="sa">विभक्तिः</dt>
          <dd><span className="noun-prompt-value" lang="sa">{question.caseLabel}</span>{question.caseOrdinal && <small className="noun-prompt-ordinal">{question.caseOrdinal} case</small>}<small>{question.caseEnglish}</small></dd>
        </div>
        <div>
          <dt lang="sa">वचनम्</dt>
          <dd><span className="noun-prompt-value" lang="sa">{question.number}</span><small>{question.numberKey}</small></dd>
        </div>
      </dl>
      <div className="noun-answer">{input}</div>
    </>
  )
}

// A declension session for any mix of nouns (see src/data/nouns/nounClasses.js). When several
// classes are combined, the chip, typing hint and notes link follow the class of each question.
export default function NounPractice({ sessionId, ...sessionProps }) {
  const session = getNounSession(sessionId)
  const label = nounSessionLabel(session)
  const classOf = (question) => nounClassOf(question.nounId)

  return (
    <PracticeSession
      createQuestions={(count, asked) => createNounQuestions(sessionId, count, Math.random, asked)}
      label={label}
      eyebrow={`शब्दरूपाणि · ${label}`}
      title={nounSessionTitle(session)}
      picker={picker}
      describe={(question) => <>Give the form of <span lang="sa">{question.stem}</span> in this case and number.</>}
      renderChip={(question) => <span className="tense-chip"><span lang="sa">{classOf(question).short}</span> {classOf(question).genderEnglish.toUpperCase()}</span>}
      renderPrompt={(question, input) => <NounPrompt question={question} input={input} />}
      inputHint={(question) => classOf(question).inputHint}
      notesLink={(question) => ({ target: classOf(question).notes, label: <span lang="sa">{classOf(question).label}</span> })}
      {...sessionProps}
    />
  )
}
