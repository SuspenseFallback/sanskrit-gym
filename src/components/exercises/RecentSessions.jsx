import PracticeRecord from './PracticeRecord.jsx'

const SHOWN = 3

// The latest sessions of one kind ('practice' for verbs, 'noun-practice'), for the page where the
// next one is started. Shows nothing until there is one.
export default function RecentSessions({ page, records, currentId, onNavigate, onStart, onContinue }) {
  const recent = records.filter((record) => record.page === page).slice(0, SHOWN)
  if (!recent.length) return null

  return (
    <section className="recent-sessions" aria-labelledby="recent-sessions-title">
      <div className="recent-sessions-top">
        <h2 id="recent-sessions-title">Recent sessions</h2>
        <button type="button" className="inline-link" onClick={() => onNavigate('recent')}>See all</button>
      </div>
      <ul className="recent-list">
        {recent.map((record) => (
          <PracticeRecord key={record.id} record={record} isCurrent={record.id === currentId} onStart={onStart} onContinue={onContinue} headingLevel="h3" />
        ))}
      </ul>
    </section>
  )
}
