import { numberKeys, numbers, personKeys, persons } from '../../data/grammar.js'
import { toItransPreview } from '../../utils/answerChecker.js'
import { formBreakdown, lakaras } from '../../utils/formBreakdown.js'
import ItransText from './ItransText.jsx'

const englishPerson = { prathama: '3rd person', madhyama: '2nd person', uttama: '1st person' }
const pronounHints = { prathama: 'सः · तौ · ते', madhyama: 'त्वम् · युवाम् · यूयम्', uttama: 'अहम् · आवाम् · वयम्' }
const englishNumber = { singular: 'singular', dual: 'dual', plural: 'plural' }

// The nine forms of one verb in one tense, laid out by पुरुष (rows) and वचन (columns). Each cell
// shows the form, its ITRANS spelling, and how it is built (stem + ending).
export default function ConjugationTable({ verb, lakara = 'lat' }) {
  // Forms such as कथयिष्यन्ति need smaller type for three columns to fit on a phone.
  const hasLongForms = Object.values(verb.forms).flat().some((form) => toItransPreview(form).length > 13)
  return (
    <div className="notes-table-scroll">
      <table className={`notes-table conjugation-table ${hasLongForms ? 'has-long-forms' : ''}`}>
        <caption className="visually-hidden">{lakaras[lakara].label} forms of {verb.dhatu} ({verb.meaning})</caption>
        <thead>
          <tr>
            <th scope="col"><span className="visually-hidden">पुरुषः</span></th>
            {numberKeys.map((number) => (
              <th scope="col" key={number}>
                <span lang="sa">{numbers[number].label}</span>
                <small>{englishNumber[number]}</small>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {personKeys.map((person) => (
            <tr key={person}>
              <th scope="row">
                <span className="person-label-full" lang="sa">{persons[person].label}</span>
                <span className="person-label-short" lang="sa" aria-hidden="true">{persons[person].label.replace('पुरुषः', '')}</span>
                <small>{englishPerson[person]}</small>
                <small className="row-pronouns" lang="sa">{pronounHints[person]}</small>
              </th>
              {verb.forms[person].map((form, index) => {
                const breakdown = formBreakdown(verb, person, index, lakara)
                const alternative = verb.alternativeForms?.[person][index]
                return (
                  <td key={form}>
                    <span className="conjugation-form" lang="sa">{form}</span>
                    <span className="conjugation-itrans"><ItransText text={toItransPreview(form)} /></span>
                    {alternative && <span className="conjugation-alternative">or <span lang="sa">{alternative}</span></span>}
                    {breakdown && (
                      <span className="conjugation-breakdown" lang="sa">
                        {breakdown.base} + <span className="notes-ending">{breakdown.ending}</span>
                        {breakdown.note && <span className="conjugation-note" lang="en">{breakdown.note}</span>}
                      </span>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
