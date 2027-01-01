import { useCallback, useState } from 'react'

// Remembers which Notes lessons the learner has marked as read, so the lesson lists can tick
// them off. Deliberately simple: a list of lesson ids in localStorage, nothing more.
const STORAGE_KEY = 'sanskritgym:notes:read'

function loadRead() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]')
    return new Set(Array.isArray(stored) ? stored.filter((id) => typeof id === 'string') : [])
  } catch {
    return new Set()
  }
}

export default function useReadLessons() {
  const [readLessons, setReadLessons] = useState(loadRead)

  const toggleRead = useCallback((lessonId) => {
    setReadLessons((current) => {
      const next = new Set(current)
      if (!next.delete(lessonId)) next.add(lessonId)
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]))
      } catch {
        // Storage may be unavailable (private mode); the ticks then last for this visit only.
      }
      return next
    })
  }, [])

  return [readLessons, toggleRead]
}
