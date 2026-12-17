import { getNounSession } from '../../data/nouns/nounClasses.js'
import { createNounQuestions } from '../../utils/nounQuestionGenerator.js'
import PracticeSession from './PracticeSession.jsx'

const picker = { page: 'nouns', title: 'Noun forms', change: 'Change noun', chooseAnother: 'Choose another noun' }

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
          <dd><span className="noun-prompt-value" lang="sa">{question.caseLabel}</span><small>{question.caseEnglish}</small></dd>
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

// A ten-question declension session for one noun, or for every noun of its class
// (see src/data/nouns/nounClasses.js).
export default function NounPractice({ sessionId, onNavigate }) {
  const { nounClass, noun } = getNounSession(sessionId)
  const { notes } = nounClass

  return (
    <PracticeSession
      createQuestions={() => createNounQuestions(sessionId)}
      label={noun ? `${nounClass.label} · ${noun.stem}` : nounClass.label}
      eyebrow={`शब्दरूपाणि · ${nounClass.label}`}
      title={nounClass.english}
      picker={picker}
      describe={(question) => <>Give the form of <span lang="sa">{question.stem}</span> in this case and number.</>}
      renderChip={() => <span className="tense-chip"><span lang="sa">{nounClass.short}</span> {nounClass.genderEnglish.toUpperCase()}</span>}
      renderPrompt={(question, input) => <NounPrompt question={question} input={input} />}
      inputHint={() => nounClass.inputHint}
      notesLink={() => ({ target: notes, label: <span lang="sa">{nounClass.label}</span> })}
      onNavigate={onNavigate}
    />
  )
}
