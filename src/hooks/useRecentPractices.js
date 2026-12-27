import { useCallback, useState } from 'react'
import { parseRecords, STORAGE_KEY, upsertRecord } from '../utils/practiceRecords.js'

function loadRecords() {
  try {
    return parseRecords(window.localStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

// The learner's recent practice sessions, kept in this browser only.
export default function useRecentPractices() {
  const [records, setRecords] = useState(() => loadRecords() ?? [])

  const saveRecord = useCallback((record) => {
    const now = Date.now()
    setRecords((current) => {
      // Start from what is stored, so sessions saved by another tab are kept.
      const next = upsertRecord(loadRecords() ?? current, record, now)
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Storage may be unavailable (private mode); the list then lasts for this visit only.
        return upsertRecord(current, record, now)
      }
      return next
    })
  }, [])

  return [records, saveRecord]
}
