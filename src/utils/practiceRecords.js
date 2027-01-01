import { getNounSession, nounSessionLabel, nounSessionTitle } from '../data/nouns/nounClasses.js'
import { parseLength } from '../data/practiceLengths.js'
import { getPracticeSession } from '../data/verbs/lakaras.js'
import { findNounQuestion } from './nounQuestionGenerator.js'
import { findVerbQuestion } from './questionGenerator.js'

// Recent practices. Each record is one session:
//   { id, page, sessionId, length, startedAt, updatedAt, finished, correct, partial, wrong, review }
// `page` and `sessionId` say what was practised, as in the URL. `correct`, `partial` and `wrong`
// count the answered questions (see results.js). `review` lists the partial and wrong ones, as
// { questionId, result, typed }: the forms themselves are looked up again in the grammar data, so a
// saved record can never show an outdated answer.
export const STORAGE_KEY = 'sanskritgym:practices'
export const MAX_RECORDS = 50

const isCount = (value) => Number.isInteger(value) && value >= 0

function isRecord(record) {
  return Boolean(record) && typeof record === 'object'
    && typeof record.id === 'string' && typeof record.sessionId === 'string'
    && ['practice', 'noun-practice'].includes(record.page)
    && Number.isFinite(record.startedAt) && Number.isFinite(record.updatedAt)
    && [record.correct, record.partial, record.wrong].every(isCount) && Array.isArray(record.review)
}

// Records from before there were three categories had { answered, score, missed }. They did not say
// which correct answers took more than one try, so those stay correct.
function upgradeRecord(record) {
  if (!record || !isCount(record.score) || !isCount(record.answered) || !Array.isArray(record.missed)) return record
  const { answered, score, missed, ...rest } = record
  return { ...rest, correct: score, partial: 0, wrong: Math.max(0, answered - score), review: missed.map((entry) => ({ ...entry, result: 'wrong' })) }
}

// Reads saved text, leaving out anything that is not a valid record.
export function parseRecords(text) {
  try {
    const stored = JSON.parse(text ?? '[]')
    return Array.isArray(stored) ? stored.map(upgradeRecord).filter(isRecord) : []
  } catch {
    return []
  }
}

// Adds a session, or updates it if it is already there; the most recently started comes first.
export function upsertRecord(records, record, now) {
  const existing = records.find(({ id }) => id === record.id)
  const updated = { ...record, startedAt: existing?.startedAt ?? now, updatedAt: now }
  return [updated, ...records.filter(({ id }) => id !== record.id)]
    .sort((a, b) => b.startedAt - a.startedAt)
    .slice(0, MAX_RECORDS)
}

// What a record practised, or null if that is no longer available in the app.
export function describeRecord({ page, sessionId, length }) {
  const session = page === 'practice' ? getPracticeSession(sessionId) : getNounSession(sessionId)
  if (!session) return null
  return {
    kind: page === 'practice' ? 'Verb forms' : 'Noun forms',
    title: page === 'practice' ? session.english : nounSessionTitle(session),
    details: page === 'practice' ? [session.label] : session.selections.map((selection) => nounSessionLabel({ selections: [selection] })),
    // Shown after the details, where part of the usual paradigm was left out.
    leftOut: page === 'noun-practice' && !session.hasSambodhana ? 'सम्बोधनम्' : null,
    length: parseLength(length),
  }
}

// The partial and wrong questions of a record, with their answers from the grammar data.
export function reviewQuestions({ page, review }) {
  const find = page === 'practice' ? findVerbQuestion : findNounQuestion
  return review.flatMap((entry) => {
    const question = typeof entry?.questionId === 'string' ? find(entry.questionId) : null
    return question ? [{ question, result: entry.result === 'partial' ? 'partial' : 'wrong', typed: typeof entry.typed === 'string' ? entry.typed : '' }] : []
  })
}
