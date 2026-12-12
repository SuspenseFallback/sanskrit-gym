import { numberKeys, numbers, personKeys, persons } from '../../data/grammar.js'
import { nounSubjects } from '../../data/nouns/subjects.js'
import { lakaras } from '../../utils/formBreakdown.js'
import { resolveExample, verbFormFor } from '../../utils/notesExamples.js'
import DeclensionTables from './DeclensionTables.jsx'
import RichText from './RichText.jsx'
import { ExampleList } from './SanskritExample.jsx'
import VerbTables from './VerbTables.jsx'

const englishPersons = { prathama: 'third person', madhyama: 'second person', uttama: 'first person' }
const englishNumbers = { singular: 'singular', dual: 'dual', plural: 'plural' }

function Callout({ block }) {
  const tone = block.tone ?? 'info'
  return (
    <aside className={`notes-callout is-${tone}`}>
      {(block.title || tone === 'advanced') && (
        <p className="notes-callout-title">
          {tone === 'advanced' && <span className="advanced-tag">Advanced</span>}
          <RichText text={block.title} />
        </p>
      )}
      {block.text && <p><RichText text={block.text} /></p>}
      {block.items && <ul className="notes-bullets">{block.items.map((item) => <li key={item}><RichText text={item} /></li>)}</ul>}
      {block.examples && <ExampleList examples={block.examples} label={block.title} />}
    </aside>
  )
}

function Table({ block }) {
  return (
    <div className="notes-table-scroll">
      <table className={`notes-table ${block.className ?? ''}`}>
        {block.caption && <caption><RichText text={block.caption} /></caption>}
        <thead>
          <tr>{block.head.map((cell, index) => <th scope="col" key={index}><RichText text={cell} /></th>)}</tr>
        </thead>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (cellIndex === 0 && block.rowHeaders !== false
                ? <th scope="row" key={cellIndex}><RichText text={cell} /></th>
                : <td key={cellIndex}><RichText text={cell} /></td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Flow({ block }) {
  return (
    <div className="notes-flow" aria-label={block.label ?? 'How the form is built'}>
      {block.steps.map((step, index) => (
        <div className="notes-flow-step" key={step.label}>
          {index > 0 && <span className="notes-flow-arrow" aria-hidden="true">→</span>}
          <div className={index === block.steps.length - 1 ? 'is-result' : ''}>
            <span className="notes-flow-label">{step.label}</span>
            <span lang="sa"><RichText text={step.text} /></span>
          </div>
        </div>
      ))}
    </div>
  )
}

// The nine endings of a tense, each with the matching form of a sample verb.
function EndingsTable({ block }) {
  const { lakara = 'lat', sample = 'पठ्' } = block
  const { endings, label } = lakaras[lakara]
  return (
    <div className="notes-table-scroll">
      <table className="notes-table endings-table">
        <caption>The nine <span lang="sa">{label}</span> endings, shown on <span lang="sa">{sample}</span></caption>
        <thead>
          <tr>
            <th scope="col"><span className="visually-hidden">पुरुषः</span></th>
            {numberKeys.map((number) => <th scope="col" key={number}><span lang="sa">{numbers[number].label}</span><small>{englishNumbers[number]}</small></th>)}
          </tr>
        </thead>
        <tbody>
          {personKeys.map((person) => (
            <tr key={person}>
              <th scope="row"><span lang="sa">{persons[person].label}</span><small>{englishPersons[person]}</small></th>
              {endings[person].map((ending, index) => (
                <td key={ending}>
                  <span className="notes-ending notes-ending-large" lang="sa">-{ending}</span>
                  <span className="endings-example" lang="sa">{verbFormFor(sample, person, numberKeys[index], lakara)}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function PatternLegend() {
  return (
    <ul className="pattern-legend">
      <li><span className="pattern-badge is-regular">Root + अ</span> <span>The stem is the root plus अ: <span lang="sa">पठ् → पठ, लिख् → लिख, खाद् → खाद</span>.</span></li>
      <li><span className="pattern-badge is-regular">Root + य</span> <span><span lang="sa">दिवादि</span> roots add य: <span lang="sa">नृत् → नृत्य</span>.</span></li>
      <li><span className="pattern-badge is-regular">Root + अय</span> <span><span lang="sa">चुरादि</span> roots add अय: <span lang="sa">कथ् → कथय</span>.</span></li>
      <li><span className="pattern-badge is-special">Special stem</span> <span>The root is replaced by a different stem: <span lang="sa">गम् → गच्छ, दृश् → पश्य, स्था → तिष्ठ, पा → पिब, इष् → इच्छ</span>. The endings are still the regular ones.</span></li>
      <li><span className="pattern-badge is-special">Root + ना</span> <span><span lang="sa">क्र्यादि</span> roots add ना, which becomes नी or न् before some endings: <span lang="sa">क्री → क्रीणाति, क्रीणीतः, क्रीणन्ति</span>. This is not an अ-stem.</span></li>
      <li><span className="pattern-badge is-irregular">Irregular</span> <span><span lang="sa">कृ</span> is not an अ-stem either, and its stem changes unpredictably. Its forms must be learnt individually.</span></li>
    </ul>
  )
}

// Nominative forms of every noun used in practice, grouped by gender (from the subject data).
function NominativeTable() {
  const genders = ['पुंलिङ्गम्', 'स्त्रीलिङ्गम्', 'नपुंसकलिङ्गम्']
  return genders.map((gender) => (
    <div className="notes-table-scroll" key={gender}>
      <table className="notes-table nominative-table">
        <caption><span lang="sa">{gender}</span></caption>
        <thead>
          <tr><th scope="col">Meaning</th>{numberKeys.map((number) => <th scope="col" key={number}><span lang="sa">{numbers[number].label}</span></th>)}</tr>
        </thead>
        <tbody>
          {nounSubjects.filter((noun) => noun.gender === gender).map((noun) => (
            <tr key={noun.stem}>
              <th scope="row">{noun.meaning}</th>
              {numberKeys.map((number) => <td key={number}><span className="table-example" lang="sa">{noun.forms[number] ?? '—'}</span></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ))
}

function WorkedExamples({ items }) {
  return (
    <div className="worked-examples">
      {items.map((item) => {
        const resolved = item.sa ? resolveExample(item) : resolveExample(item)
        const prompt = item.prompt ?? `${item.subject} ______ (${item.dhatu})`
        return (
          <article className="worked-example" key={prompt}>
            <p className="worked-example-prompt" lang="sa"><RichText text={prompt} /></p>
            {item.lakara && item.lakara !== 'lat' && <p className="worked-example-tense"><span lang="sa">{lakaras[item.lakara].label}</span> · {lakaras[item.lakara].english.toLowerCase()}</p>}
            <ol className="worked-example-steps">
              {item.steps.map((step) => <li key={step}><RichText text={step} /></li>)}
            </ol>
            <p className="worked-example-answer">
              <span className="worked-example-check" aria-hidden="true">✓</span>
              <span lang="sa" data-gloss-sentence><RichText text={resolved.markup} /></span>
              <span className="worked-example-english">{item.english}</span>
            </p>
          </article>
        )
      })}
    </div>
  )
}

function Mistakes({ groups }) {
  return (
    <div className="mistake-grid">
      {groups.map((group) => (
        <article className="mistake-card" key={group.title}>
          <h4><RichText text={group.title} /></h4>
          {group.explanation && <p><RichText text={group.explanation} /></p>}
          <ul className="mistake-list">
            {group.examples.map((example) => {
              const wrong = example.wrongSa ?? `${example.subject}${example.middle ? ` ${example.middle}` : ''} ${example.wrong}`
              const right = example.rightSa ?? resolveExample(example).markup.replace(/।$/u, '')
              return (
                <li key={wrong}>
                  <span className="mistake-wrong"><span className="mistake-icon" aria-hidden="true">✕</span><span className="visually-hidden">Wrong: </span><s lang="sa">{wrong}</s></span>
                  <span className="mistake-right"><span className="mistake-icon" aria-hidden="true">✓</span><span className="visually-hidden">Right: </span><span lang="sa" data-gloss-sentence><RichText text={right} /></span></span>
                  <span className="mistake-english">{example.english}</span>
                </li>
              )
            })}
          </ul>
        </article>
      ))}
    </div>
  )
}

export default function LessonBlocks({ blocks, focusVerbId }) {
  return blocks.map((block, index) => {
    const key = `${block.type}-${index}`
    switch (block.type) {
      case 'text': return <p key={key}><RichText text={block.text} /></p>
      case 'heading': return <h3 key={key}><RichText text={block.text} /></h3>
      case 'list': {
        const List = block.ordered ? 'ol' : 'ul'
        return <List key={key} className={block.ordered ? 'notes-ordered' : 'notes-bullets'}>{block.items.map((item) => <li key={item}><RichText text={item} /></li>)}</List>
      }
      case 'callout': return <Callout key={key} block={block} />
      case 'examples': return <ExampleList key={key} examples={block.items} label={block.label ?? 'Examples'} />
      case 'table': return <Table key={key} block={block} />
      case 'flow': return <Flow key={key} block={block} />
      case 'endings': return <EndingsTable key={key} block={block} />
      case 'patternLegend': return <PatternLegend key={key} />
      // Each tense lesson has one set of verb tables; a practice link opens its verb there.
      case 'verbTables': return <VerbTables key={key} lakara={block.lakara} focusVerbId={focusVerbId} />
      case 'declensions': return <DeclensionTables key={key} ids={block.ids} onlyCases={block.onlyCases} collapsed={block.collapsed} />
      case 'nominativeTable': return <NominativeTable key={key} />
      case 'worked': return <WorkedExamples key={key} items={block.items} />
      case 'mistakes': return <Mistakes key={key} groups={block.groups} />
      default: return null
    }
  })
}
