import PracticeRecord from '../components/exercises/PracticeRecord.jsx'

// Past practice sessions on this device, most recent first.
export default function RecentPage({ records, currentId, onNavigate, onStart, onContinue }) {
  return (
    <main className="page-main section-wrap recent-page">
      <div className="breadcrumb">
        <button onClick={() => onNavigate('home')}>Home</button><span>/</span>
        <button onClick={() => onNavigate('topics')}>Practice</button><span>/</span>
        <span>Recent practices</span>
      </div>
      <header className="recent-header">
        <h1>Recent practices</h1>
        <p>Saved in this browser only. Clearing your browser data removes them.</p>
      </header>
      {records.length ? (
        <ul className="recent-list">
          {records.map((record) => <PracticeRecord key={record.id} record={record} isCurrent={record.id === currentId} onStart={onStart} onContinue={onContinue} />)}
        </ul>
      ) : (
        <div className="recent-empty">
          <p>No sessions yet. They appear here once you have answered a question.</p>
          <button type="button" className="button-primary" onClick={() => onNavigate('topics')}>Start practising <span aria-hidden="true">→</span></button>
        </div>
      )}
    </main>
  )
}
