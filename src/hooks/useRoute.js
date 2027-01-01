import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { getNounSession } from '../data/nouns/nounClasses.js'
import { DEFAULT_LENGTH, parseLength } from '../data/practiceLengths.js'
import { getPracticeSession } from '../data/verbs/lakaras.js'

// Minimal History API routing: each page has a real URL, so the browser's back/forward buttons,
// reloads and shared links work. No router dependency is needed for a handful of pages.
const paths = {
  home: '/',
  topics: '/practice',
  verbs: '/practice/verb-forms',
  nouns: '/practice/noun-forms',
  recent: '/practice/recent',
  notes: '/notes',
}

const pageByPath = Object.fromEntries(Object.entries(paths).map(([page, path]) => [path, page]))

function normalisePath(pathname) {
  return pathname.length > 1 ? pathname.replace(/\/+$/u, '') : pathname
}

// The present-tense lesson holds the verb tables that practice links to.
const VERB_TABLES_LESSON = 'lat-lakara'
const LESSON_PATH = /^\/notes\/([a-z0-9-]+)$/u
// A practice session for one लकार (/practice/verb-forms/lrt) or all of them (/practice/verb-forms/mixed)
const PRACTICE_PATH = /^\/practice\/verb-forms\/([a-z]+)$/u
// Declension practice: every noun of a class (/practice/noun-forms/a-masculine), one (…/a-masculine/rama),
// or a mix of them joined by + (…/a-masculine/rama+ii-feminine). A session of any kind may add its
// length: ?questions=20 or ?questions=endless.
const NOUN_PRACTICE_PATH = /^\/practice\/noun-forms\/([a-z-]+(?:\/[a-z-]+)?(?:\+[a-z-]+(?:\/[a-z-]+)?)*)$/u

export function routeFromLocation(location) {
  const path = normalisePath(location.pathname)
  const hash = location.hash.slice(1) || null
  const lessonMatch = path.match(LESSON_PATH)
  const practiceMatch = path.match(PRACTICE_PATH)
  const lakara = practiceMatch && getPracticeSession(practiceMatch[1]) ? practiceMatch[1] : null
  const nounMatch = path.replace(/%2B/giu, '+').match(NOUN_PRACTICE_PATH)
  const nounSession = nounMatch ? getNounSession(nounMatch[1])?.id ?? null : null
  // A tense or noun without practice data yet falls back to its picker.
  const page = lessonMatch ? 'notes'
    : practiceMatch ? (lakara ? 'practice' : 'verbs')
      : nounMatch ? (nounSession ? 'noun-practice' : 'nouns')
        : pageByPath[path] ?? null
  const query = new URLSearchParams(location.search)
  const verbId = page === 'notes' ? query.get('verb') || null : null
  const length = lakara || nounSession ? parseLength(query.get('questions')) : null
  // Older links (/notes?verb=gam) open the verb tables in the present-tense lesson.
  const lessonId = lessonMatch?.[1] ?? (verbId ? VERB_TABLES_LESSON : null)
  return { page: page ?? 'home', lessonId, verbId, lakara, nounSession, length, hash, known: page !== null && (!practiceMatch || Boolean(lakara)) && (!nounMatch || Boolean(nounSession)) }
}

export function urlForRoute(page, { lessonId = null, verbId = null, lakara = null, nounSession = null, length = null, hash = null } = {}) {
  const lesson = page === 'notes' && (lessonId ?? (verbId ? VERB_TABLES_LESSON : null))
  const practice = page === 'practice' && getPracticeSession(lakara) ? `${paths.verbs}/${lakara}`
    : page === 'noun-practice' && getNounSession(nounSession) ? `${paths.nouns}/${nounSession}` : null
  const path = lesson ? `${paths.notes}/${lesson}` : practice ?? paths[page] ?? '/'
  const query = page === 'notes' && verbId ? `?verb=${encodeURIComponent(verbId)}`
    : practice && length && parseLength(length) !== DEFAULT_LENGTH ? `?questions=${parseLength(length)}` : ''
  return `${path}${query}${hash ? `#${hash}` : ''}`
}

// Runs in a layout effect, after the new page is in the DOM but before it is painted, so the
// reader never sees the old scroll position applied to the new page.
function scrollForRoute(route, savedScrollY) {
  if (typeof savedScrollY === 'number') {
    window.scrollTo({ top: savedScrollY, behavior: 'instant' })
    return
  }
  // A notes link to a specific verb scrolls to that verb itself (see VerbTables).
  if (route.page === 'notes' && route.verbId) return
  const target = route.hash ? document.getElementById(route.hash) : null
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  else window.scrollTo({ top: 0, behavior: 'instant' })
}

export default function useRoute() {
  const [route, setRoute] = useState(() => routeFromLocation(window.location))
  const pendingScroll = useRef(null)
  const currentRoute = useRef(route)

  // Unknown paths fall back to the home page (or, for an unknown tense or noun, its picker) with a clean URL.
  useEffect(() => {
    if (!route.known) window.history.replaceState(null, '', urlForRoute(route.page))
    // Restore scroll positions ourselves: the page content changes after popstate, so the
    // browser's own restoration would run against the wrong page.
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  }, [route.known, route.page])

  useEffect(() => {
    function handlePopState(event) {
      const nextRoute = routeFromLocation(window.location)
      const previous = currentRoute.current
      const samePage = previous.page === nextRoute.page && previous.lessonId === nextRoute.lessonId && previous.verbId === nextRoute.verbId && previous.lakara === nextRoute.lakara && previous.nounSession === nextRoute.nounSession && previous.length === nextRoute.length
      // Moving between in-page anchors (e.g. the notes contents list) is left to the browser.
      pendingScroll.current = samePage && typeof event.state?.scrollY !== 'number'
        ? null
        : { route: nextRoute, scrollY: event.state?.scrollY }
      currentRoute.current = nextRoute
      setRoute(nextRoute)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  // Scroll once the new page has rendered.
  useLayoutEffect(() => {
    if (!pendingScroll.current) return
    const { route: scrolledRoute, scrollY } = pendingScroll.current
    pendingScroll.current = null
    scrollForRoute(scrolledRoute, scrollY)
  }, [route])

  const navigate = useCallback((page, options = {}) => {
    const lessonId = page === 'notes' ? options.lessonId ?? (options.verbId ? VERB_TABLES_LESSON : null) : null
    const lakara = page === 'practice' && getPracticeSession(options.lakara) ? options.lakara : null
    const nounSession = page === 'noun-practice' ? getNounSession(options.nounSession)?.id ?? null : null
    const length = lakara || nounSession ? parseLength(options.length) : null
    const nextPage = page === 'practice' && !lakara ? 'verbs' : page === 'noun-practice' && !nounSession ? 'nouns' : page
    const nextRoute = { page: nextPage, lessonId, verbId: options.verbId ?? null, lakara, nounSession, length, hash: options.hash ?? null, known: true }
    const url = urlForRoute(nextRoute.page, options)
    // Remember where the reader was, so Back returns to the same spot.
    window.history.replaceState({ ...window.history.state, scrollY: window.scrollY }, '')
    if (url !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.pushState({ scrollY: 0 }, '', url)
    }
    pendingScroll.current = { route: nextRoute }
    currentRoute.current = nextRoute
    setRoute(nextRoute)
  }, [])

  return [route, navigate]
}
