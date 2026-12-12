import { useCallback, useState } from 'react'

// Remembers which Notes lessons have been opened, so the sidebar can tick them off.
// Deliberately simple: a list of lesson ids in localStorage, nothing more.
const STORAGE_KEY = 'sanskritgym:notes:visited'

function readVisited() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]')
    return new Set(Array.isArray(stored) ? stored.filter((id) => typeof id === 'string') : [])
  } catch {
    return new Set()
  }
}

export default function useVisitedLessons() {
  const [visited, setVisited] = useState(readVisited)

  const markVisited = useCallback((lessonId) => {
    setVisited((current) => {
      if (current.has(lessonId)) return current
      const next = new Set(current).add(lessonId)
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]))
      } catch {
        // Storage may be unavailable (private mode); the ticks then last for this visit only.
      }
      return next
    })
  }, [])

  return [visited, markVisited]
}
