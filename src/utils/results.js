// How a question went. Each question of a session ends up in exactly one of these.
export const resultTypes = [
  { key: 'correct', label: 'Correct', icon: '✓', description: 'right on the first try' },
  { key: 'partial', label: 'Partial', icon: '~', description: 'wrong at first, then right' },
  { key: 'wrong', label: 'Wrong', icon: '✕', description: 'not solved, or answer shown' },
]

export function resultOf({ isSolved, hadWrongAttempt }) {
  if (!isSolved) return 'wrong'
  return hadWrongAttempt ? 'partial' : 'correct'
}

// How many questions of each kind: { correct, partial, wrong }.
export function countResults(results) {
  return Object.fromEntries(resultTypes.map(({ key }) => [key, results.filter(({ result }) => result === key).length]))
}

// What is saved about a session's results: the three counts, and the questions worth reviewing.
export function summarizeResults(results) {
  return { ...countResults(results), review: results.filter(({ result }) => result !== 'correct') }
}
