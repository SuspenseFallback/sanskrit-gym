import { getLakara, getPracticeSession, mixedPractice } from '../../data/verbs/lakaras.js'
import { toItransPreview } from '../../utils/answerChecker.js'
import { createSessionQuestions } from '../../utils/questionGenerator.js'
import PracticeSession from './PracticeSession.jsx'

const picker = { page: 'verbs', title: 'Verb forms', change: 'Change tense', chooseAnother: 'Choose another tense' }

function TenseChip({ lakara, className = '' }) {
  return <span className={`tense-chip ${className}`} lang="en"><span lang="sa">{lakara.short}</span> {lakara.tag}</span>
}

function VerbPrompt({ question, isMixed, input }) {
  return (
    <>
      <div id="exercise-prompt" className="question-subject-line" lang="sa">
        <span>{question.subject}</span>
        {input}
      </div>
      <div className="question-dhatu" lang="sa">
        <span>({question.dhatu})</span>
        <span className="dhatu-transliteration" lang="en">{toItransPreview(question.dhatu)}</span>
        {/* The same subject and root have a different answer in each tense, so a mixed
            question names its tense right beside the root. */}
        {isMixed && <TenseChip lakara={getLakara(question.lakaraId)} className="question-tense" />}
      </div>
      <div className="question-meaning" lang="en">{question.meaning}</div>
      {/* For noun subjects the person and number would give the answer away: recognising
          that the subject is (say) dual is the point of the question. The empty line keeps
          the layout from shifting between pronoun and noun questions. */}
      {question.subjectType === 'noun'
        ? <div className="question-grammar" aria-hidden="true">&nbsp;</div>
        : <div className="question-grammar" lang="sa">{question.person}<span>·</span>{question.number}</div>}
    </>
  )
}

// A session for one लकार, or for all of them mixed (see src/data/verbs/lakaras.js).
// In a mixed session the tense changes from question to question.
export default function VerbPractice({ lakaraId, ...sessionProps }) {
  const session = getPracticeSession(lakaraId)
  const isMixed = lakaraId === mixedPractice.id

  return (
    <PracticeSession
      createQuestions={(count, asked) => createSessionQuestions(lakaraId, count, Math.random, asked)}
      label={session.label}
      eyebrow={`${session.label} · ${session.pada}`}
      title={session.english}
      picker={picker}
      describe={(question) => <>Complete the {isMixed && `${getLakara(question.lakaraId).english.toLowerCase()} `}form of <span lang="sa">{question.dhatu}</span>.</>}
      renderChip={(question) => (isMixed
        ? <span className="tense-chip is-mixed">{session.tag}</span>
        : <TenseChip lakara={getLakara(question.lakaraId)} />)}
      renderPrompt={(question, input) => <VerbPrompt question={question} isMixed={isMixed} input={input} />}
      inputHint={(question) => getLakara(question.lakaraId).inputHint}
      notesLink={(question) => {
        const lakara = getLakara(question.lakaraId)
        return {
          target: { lessonId: lakara.notesLessonId, verbId: question.verbId },
          label: <><span lang="sa">{question.dhatu}</span> in <span lang="sa">{lakara.short}</span></>,
        }
      }}
      {...sessionProps}
    />
  )
}
