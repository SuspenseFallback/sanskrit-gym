import { numberKeys, numbers } from '../../data/grammar.js'
import { cases, nounDeclensions, pronounDeclensions } from '../../data/nouns/declensions.js'
import { toItransPreview } from '../../utils/answerChecker.js'
import ItransText from './ItransText.jsx'
import RichText from './RichText.jsx'

const allDeclensions = new Map([...nounDeclensions, ...pronounDeclensions].map((entry) => [entry.id, entry]))
const englishNumber = { singular: 'singular', dual: 'dual', plural: 'plural' }
// One colour per gender, used consistently across the notes.
const genderClass = { 'पुंलिङ्गम्': 'gender-m', 'स्त्रीलिङ्गम्': 'gender-f', 'नपुंसकलिङ्गम्': 'gender-n' }

function DeclensionTable({ entry, onlyCases }) {
  const rows = cases.filter(({ key }) => entry.forms[key] && (!onlyCases || onlyCases.includes(key)))
  return (
    <div className="notes-table-scroll">
      <table className="notes-table declension-table">
        <caption className="visually-hidden">Declension of {entry.stem} ({entry.meaning})</caption>
        <thead>
          <tr>
            <th scope="col">विभक्तिः</th>
            {numberKeys.map((number) => (
              <th scope="col" key={number}><span lang="sa">{numbers[number].label}</span><small>{englishNumber[number]}</small></th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((caseInfo) => (
            <tr key={caseInfo.key}>
              <th scope="row"><span lang="sa">{caseInfo.label}</span><small>{caseInfo.english}</small></th>
              {entry.forms[caseInfo.key].map((form, index) => (
                <td key={`${caseInfo.key}-${index}`}>
                  <span className="declension-form" lang="sa">{caseInfo.key === 'sambodhana' ? `हे ${form}` : form}</span>
                  <span className="conjugation-itrans"><ItransText text={toItransPreview(form)} /></span>
                  {entry.alternativeForms?.[caseInfo.key]?.[index] && (
                    <span className="conjugation-alternative">or <span lang="sa">{entry.alternativeForms[caseInfo.key][index]}</span></span>
                  )}
                  {entry.shortForms?.[caseInfo.key] && (
                    <span className="declension-short">short: <span lang="sa">{entry.shortForms[caseInfo.key][index]}</span></span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// One expandable declension table per word. The first is open unless `collapsed` is set.
export default function DeclensionTables({ ids, onlyCases, collapsed = false }) {
  return (
    <div className="verb-accordion declension-accordion">
      {ids.map((id, index) => {
        const entry = allDeclensions.get(id)
        if (!entry) return null
        return (
          <details key={id} className="verb-details" open={!collapsed && index === 0}>
            <summary>
              <span className="verb-summary-root" lang="sa">{entry.stem}</span>
              <span className="verb-summary-meta">
                <span className="verb-summary-meaning">{entry.meaning}</span>
                <span className="verb-summary-itrans"><span lang="sa">{entry.type ?? entry.gender}</span></span>
              </span>
              <span className="verb-summary-side">
                <span className={`pattern-badge ${genderClass[entry.gender] ?? 'gender-any'}`}><RichText text={entry.gender} /></span>
              </span>
            </summary>
            <div className="verb-details-body">
              {entry.note && <p className="verb-details-intro"><RichText text={entry.note} /></p>}
              <DeclensionTable entry={entry} onlyCases={onlyCases} />
            </div>
          </details>
        )
      })}
    </div>
  )
}
