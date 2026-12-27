import './App.css'
import { useEffect, useState } from 'react'
import useRoute from './hooks/useRoute.js'
import VerbPractice from './components/exercises/VerbPractice.jsx'
import NounPractice from './components/exercises/NounPractice.jsx'
import NotesPage from './pages/NotesPage.jsx'
import NounFormsPage from './pages/NounFormsPage.jsx'
import RecentPage from './pages/RecentPage.jsx'
import VerbFormsPage from './pages/VerbFormsPage.jsx'
import useRecentPractices from './hooks/useRecentPractices.js'
import { DEFAULT_LENGTH } from './data/practiceLengths.js'
import { getNounSession, nounSessionTitle } from './data/nouns/nounClasses.js'
import { getPracticeSession } from './data/verbs/lakaras.js'
import SanskritGloss from './components/common/SanskritGloss.jsx'

const topics = [
  {
    id: 'verbs',
    number: '01',
    kind: 'CONJUGATION',
    title: 'Verb forms',
    sanskrit: 'धातुरूपाणि',
    description: 'Practise the present (लट्), past (लङ्) and future (लृट्) tenses across person and number, one at a time or mixed.',
    action: 'Choose a tense',
    available: true,
  },
  {
    id: 'nouns',
    number: '02',
    kind: 'DECLENSION',
    title: 'Noun forms',
    sanskrit: 'शब्दरूपाणि',
    description: 'Practise the endings of nouns in all three genders, across eight cases (विभक्तयः) and three numbers. Combine any types you like.',
    action: 'Choose nouns',
    available: true,
  },
]

function Brand({ onNavigate }) {
  return (
    <button className="brand" type="button" onClick={() => onNavigate('home')} aria-label="SanskritGym home">
      <span className="brand-mark" aria-hidden="true">सं</span>
      <span>Sanskrit<span className="brand-light">Gym</span></span>
    </button>
  )
}

function Header({ page, onNavigate }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand onNavigate={onNavigate} />
        <nav className="main-nav" aria-label="Main navigation">
          <button className={page === 'home' ? 'nav-link nav-home active' : 'nav-link nav-home'} onClick={() => onNavigate('home')}>Home</button>
          <button className={['topics', 'verbs', 'practice', 'nouns', 'noun-practice'].includes(page) ? 'nav-link active' : 'nav-link'} onClick={() => onNavigate('topics')}>Practice</button>
          <button className={page === 'recent' ? 'nav-link nav-recent active' : 'nav-link nav-recent'} onClick={() => onNavigate('recent')}>Recent</button>
          <button className={page === 'notes' ? 'nav-link active' : 'nav-link'} onClick={() => onNavigate('notes')}>Notes</button>
          <a className="nav-link nav-muted" href="/#how-it-works" onClick={(event) => { event.preventDefault(); onNavigate('home', { hash: 'how-it-works' }) }}>How it works</a>
        </nav>
        <button className="header-cta" onClick={() => onNavigate('topics')}>Practise free <span aria-hidden="true">→</span></button>
      </div>
    </header>
  )
}

function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <Brand onNavigate={onNavigate} />
      <span>Free to use. Small steps, stronger Sanskrit.</span>
      <span className="footer-script" lang="sa">अभ्यासेन सिद्धिः</span>
    </footer>
  )
}

// An available topic is one large button; a topic that is not ready yet is plain, static text.
function TopicCard({ topic, onSelect }) {
  const content = (
    <>
      <span className="topic-topline"><span className="topic-number">TOPIC {topic.number} · {topic.kind}</span></span>
      <span className="topic-sanskrit" lang="sa">{topic.sanskrit}</span>
      <span className="topic-title">{topic.title}</span>
      <span className="topic-description">{topic.description}</span>
      <span className="topic-bottom">
        {topic.available
          ? <span className="card-cta">{topic.action} <span aria-hidden="true">→</span></span>
          : <span className="topic-tag"><span className="tag-dot" />Coming soon</span>}
      </span>
    </>
  )
  if (!topic.available) return <article className="topic-card topic-unavailable">{content}</article>
  return <button type="button" className="topic-card topic-available" onClick={() => onSelect(topic.id)}>{content}</button>
}

function TopicGrid({ onSelect }) {
  return <div className="topic-grid">{topics.map((topic) => <TopicCard key={topic.id} topic={topic} onSelect={onSelect} />)}</div>
}

function HomePage({ onNavigate }) {
  return (
    <>
      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> Free Sanskrit grammar practice</div>
            <h1>Make Sanskrit<br /><em>second nature.</em></h1>
            <p className="hero-description">Build your grammar, one thoughtful exercise at a time. Clear practice, helpful feedback, and room to grow.</p>
            <div className="hero-actions">
              <button className="button-primary" onClick={() => onNavigate('topics')}>Start practising <span aria-hidden="true">→</span></button>
              <a className="text-link" href="#how-it-works">See how it works <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-note"><span className="note-check">✓</span> Free to use · No account or sign-up</div>
          </div>
          <div className="hero-art" aria-label="Sanskrit grammar practice preview">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-sun" />
            <div className="art-card art-card-back"><span className="mini-label">TODAY’S FOCUS</span><span className="mini-sanskrit" lang="sa">लट् लकारः</span><span className="mini-rule" /></div>
            <div className="art-card art-card-main"><div className="practice-label"><span className="practice-dot" /> PRACTICE PREVIEW</div><div className="preview-line" lang="sa">रामः <span>______</span></div><div className="preview-hint">complete the verb form</div><div className="preview-input">Type your answer <span>↵</span></div><div className="preview-progress"><span /></div><div className="preview-footer"><span>QUESTION 01</span><span>••••○○</span></div></div>
            <div className="art-stamp"><span>अ</span><small>BEGIN<br />ANYWHERE</small></div>
            <span className="decor-star star-one">✳</span><span className="decor-star star-two">✦</span>
          </div>
        </section>
        <section className="topic-preview section-wrap" id="how-it-works">
          <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> YOUR LEARNING PATH</div><h2>Start with the building blocks.</h2></div><button className="text-link topic-browse" onClick={() => onNavigate('topics')}>Browse all topics <span aria-hidden="true">→</span></button></div>
          <TopicGrid onSelect={onNavigate} />
        </section>
        <section className="how-section section-wrap">
          <div className="eyebrow"><span className="eyebrow-line" /> A SIMPLE RHYTHM</div>
          <div className="how-steps"><div><span>01</span><h3>Choose a focus</h3><p>Pick a grammar topic and a practice set that fits your level.</p></div><div><span>02</span><h3>Take your time</h3><p>Work through clear prompts, one question at a time.</p></div><div><span>03</span><h3>Build a habit</h3><p>Return for a little practice and watch your confidence grow.</p></div></div>
        </section>
        <section className="free-section section-wrap" aria-labelledby="free-heading">
          <div className="free-intro">
            <div className="eyebrow"><span className="eyebrow-line" /> FREE FOR EVERYONE</div>
            <h2 id="free-heading">Everything here is free to use.</h2>
          </div>
          <ul className="free-points">
            <li><span className="note-check" aria-hidden="true">✓</span><div><h3>No paywall</h3><p>Every exercise and every lesson in the notes is open to all.</p></div></li>
            <li><span className="note-check" aria-hidden="true">✓</span><div><h3>No account needed</h3><p>There is nothing to sign up for. Open a lesson or start practising straight away.</p></div></li>
            <li><span className="note-check" aria-hidden="true">✓</span><div><h3>Nothing to install</h3><p>It runs in your browser, on a computer or a phone.</p></div></li>
          </ul>
          <button className="button-primary" onClick={() => onNavigate('topics')}>Start practising <span aria-hidden="true">→</span></button>
        </section>
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  )
}

function ExerciseSelectionPage({ onNavigate }) {
  return (
    <>
      <main className="page-main section-wrap">
        <div className="breadcrumb"><button onClick={() => onNavigate('home')}>Home</button><span>/</span><span>Practice</span></div>
        <div className="page-intro"><div className="eyebrow"><span className="eyebrow-line" /> YOUR LEARNING PATH</div><h1>What would you<br /><em>like to practise?</em></h1><p>Choose a grammar topic to find your next small step.</p></div>
        <TopicGrid onSelect={onNavigate} />
        <div className="selection-note"><span className="note-check">↺</span><span>Practised before? See your <button className="inline-link" onClick={() => onNavigate('recent')}>recent practices</button>.</span></div>
        <div className="selection-note"><span className="note-check">i</span><span>New to these topics? Read the notes on <button className="inline-link" onClick={() => onNavigate('notes', { lessonId: 'verbs-introduction' })}>verbs</button> or <button className="inline-link" onClick={() => onNavigate('notes', { lessonId: 'nouns-introduction' })}>nouns</button> first.</span></div>
        <div className="selection-note"><span className="note-check">i</span><span>More topics will find their place here as SanskritGym grows.</span></div>
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  )
}

const pageTitles = {
  home: 'SanskritGym — Make Sanskrit second nature',
  topics: 'Practice — SanskritGym',
  verbs: 'Verb forms — SanskritGym',
  nouns: 'Noun forms — SanskritGym',
  recent: 'Recent practices — SanskritGym',
}

// The practice session a route shows, if any: { page, id, length }.
function sessionOfRoute({ page, lakara, nounSession, length }) {
  if (page === 'practice') return { page, id: lakara, length }
  if (page === 'noun-practice') return { page, id: nounSession, length }
  return null
}

function sessionTitle({ page, id }) {
  return page === 'practice' ? getPracticeSession(id).english : nounSessionTitle(getNounSession(id))
}

const isSameSession = (a, b) => a.page === b?.page && a.id === b.id && a.length === b.length

// Tells the sessions of this visit apart from those of earlier ones in the saved records.
const visitId = Date.now().toString(36)
const recordId = (session) => `${visitId}-${session.run}`

function App() {
  const [route, navigate] = useRoute()
  const { page, lessonId, verbId: notesFocusVerbId } = route
  const routeSession = sessionOfRoute(route)
  // Once started, the practice session stays mounted (just hidden) so learners can check the
  // notes mid-session, or go Back, and return to the same question. Choosing something
  // else, or starting again, begins a new session: `run` counts them.
  const [session, setSession] = useState(routeSession && { ...routeSession, run: 1 })
  if (routeSession && !isSameSession(routeSession, session)) setSession({ ...routeSession, run: (session?.run ?? 0) + 1 })
  const [records, saveRecord] = useRecentPractices()
  const isFinished = Boolean(session) && records.some(({ id, finished }) => id === recordId(session) && finished)
  const activeSession = isFinished ? null : session
  const sessionName = routeSession ? sessionTitle(routeSession) : null

  useEffect(() => {
    // The Notes section titles each lesson itself.
    if (sessionName) document.title = `${sessionName} practice — SanskritGym`
    else if (page !== 'notes') document.title = pageTitles[page] ?? pageTitles.home
  }, [page, sessionName])

  function openSession({ page: sessionPage, id, length }) {
    navigate(sessionPage, { [sessionPage === 'practice' ? 'lakara' : 'nounSession']: id, length })
  }

  // Always a new session, even with the same settings as the last one.
  function startSession(sessionPage, id, length = DEFAULT_LENGTH) {
    const next = { page: sessionPage, id, length }
    setSession({ ...next, run: (session?.run ?? 0) + 1 })
    openSession(next)
  }

  const sessionProps = session && {
    length: session.length,
    onNavigate: navigate,
    onRestart: () => startSession(session.page, session.id, session.length),
    onProgress: (progress) => saveRecord({ id: recordId(session), page: session.page, sessionId: session.id, length: session.length, ...progress }),
  }
  const recordProps = { records, currentId: session ? recordId(session) : null }
  const pickerProps = { onNavigate: navigate, onStart: startSession, onContinue: () => openSession(session) }

  return (
    <div className="app-shell">
      <Header page={page} onNavigate={navigate} />
      {page === 'home' && <HomePage onNavigate={navigate} />}
      {page === 'topics' && <ExerciseSelectionPage onNavigate={navigate} />}
      {page === 'verbs' && <><VerbFormsPage activeSession={activeSession?.page === 'practice' ? activeSession : null} {...recordProps} {...pickerProps} /><Footer onNavigate={navigate} /></>}
      {page === 'nouns' && <><NounFormsPage activeSession={activeSession?.page === 'noun-practice' ? activeSession : null} {...recordProps} {...pickerProps} /><Footer onNavigate={navigate} /></>}
      {page === 'recent' && <><RecentPage {...recordProps} {...pickerProps} /><Footer onNavigate={navigate} /></>}
      {page === 'notes' && <><NotesPage lessonId={lessonId} focusVerbId={notesFocusVerbId} session={activeSession} {...pickerProps} /><Footer onNavigate={navigate} /></>}
      {session && (
        <div hidden={!routeSession}>
          {session.page === 'practice'
            ? <VerbPractice key={session.run} lakaraId={session.id} {...sessionProps} />
            : <NounPractice key={session.run} sessionId={session.id} {...sessionProps} />}
        </div>
      )}
      {routeSession && <Footer onNavigate={navigate} />}
      <SanskritGloss />
    </div>
  )
}

export default App
