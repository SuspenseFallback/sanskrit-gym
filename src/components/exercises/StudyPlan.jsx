import LengthSelect from '../common/LengthSelect.jsx'
import { ENDLESS } from '../../data/practiceLengths.js'
import { numberKeys, numbers } from '../../data/grammar.js'
import { cases } from '../../data/nouns/declensions.js'

const exampleCase = cases.find(({ key }) => key === 'tritiya')
const exampleNumber = 'dual'

// How the chosen length relates to the chosen forms, where that is worth knowing.
function lengthNote(length, formCount, caseCount, classCount) {
  const sharing = classCount > 1 ? ' They are shared evenly between the types.' : ''
  if (length === ENDLESS) return `Questions keep coming until you end the session. No form repeats until all ${formCount} have come up.${sharing}`
  if (length < caseCount) return `${length} questions cover ${length} of the ${caseCount} cases, chosen at random.${sharing}`
  if (length > formCount) return `There are only ${formCount} forms, so ${length - formCount === 1 ? 'one' : 'some'} will come up twice.${sharing}`
  return `The questions cover all ${caseCount} cases and all three numbers.${sharing}`
}

// What the chosen noun session will cover, its length, and the button that starts it.
export default function StudyPlan({ session, length, onLengthChange, hasSambodhana, onSambodhanaChange, isInProgress, onStart, onContinue, onSelectAll, onClear }) {
  const formCount = session ? session.nouns.length * session.cases.length * numberKeys.length : 0
  const example = session?.nouns[0]

  return (
    <section id="study-plan" className="study-plan" aria-labelledby="study-plan-title">
      <h2 id="study-plan-title">Your session</h2>
      <div className="study-plan-tools">
        <button type="button" className="inline-link" onClick={onSelectAll}>Select all</button>
        <button type="button" className="inline-link" onClick={onClear} disabled={!session}>Clear</button>
      </div>
      {session ? (
        <>
          <ul className="study-plan-types">
            {session.selections.map(({ nounClass, nouns }) => (
              <li key={nounClass.id}>
                <span className="study-plan-type" lang="sa">{nounClass.label}</span>
                <span className="study-plan-words">
                  <span lang="sa">{nouns.map(({ stem }) => stem).join(', ')}</span>
                  {nouns.length === nounClass.nouns.length && nouns.length > 1 && ' (all)'}
                </span>
              </li>
            ))}
          </ul>
          <dl className="study-plan-facts">
            <div><dt>Words</dt><dd>{session.nouns.length}</dd></div>
            <div><dt>Cases</dt><dd>{session.cases.length}, <span lang="sa">{session.cases[0].label}</span> to <span lang="sa">{session.cases.at(-1).label}</span></dd></div>
            <div><dt>Numbers</dt><dd lang="sa">{numberKeys.map((key) => numbers[key].label).join(', ')}</dd></div>
            <div><dt>Forms</dt><dd>{formCount}</dd></div>
            <div><dt>Example</dt><dd lang="sa">{example.stem} · {exampleCase.label} · {numbers[exampleNumber].label} → <strong>{example.forms[exampleCase.key][numberKeys.indexOf(exampleNumber)]}</strong></dd></div>
          </dl>
        </>
      ) : (
        <p className="study-plan-empty">Nothing chosen yet. Tick a type, or single words, to see what you will be studying.</p>
      )}
      <label className="study-plan-option">
        <input type="checkbox" checked={!hasSambodhana} onChange={(event) => onSambodhanaChange(!event.target.checked)} />
        <span>Remove <span lang="sa">सम्बोधनम्</span> (vocative)</span>
      </label>
      <LengthSelect value={length} onChange={onLengthChange} />
      {session && <p className="study-plan-note">{lengthNote(length, formCount, session.cases.length, session.selections.length)}</p>}
      {isInProgress ? (
        <>
          <button type="button" className="button-primary study-plan-start" onClick={onContinue}>Continue session <span aria-hidden="true">→</span></button>
          <button type="button" className="back-link study-plan-restart" onClick={onStart}>Start a new one instead</button>
        </>
      ) : (
        <button type="button" className="button-primary study-plan-start" onClick={onStart} disabled={!session}>Start practice <span aria-hidden="true">→</span></button>
      )}
    </section>
  )
}
