// How long a practice session is: a number of questions, or endless (until the learner ends it).
export const ENDLESS = 'endless'
export const DEFAULT_LENGTH = 10

export const practiceLengths = [
  ...[5, 10, 15, 20, 25, 30].map((count) => ({ value: count, label: `${count} questions` })),
  { value: ENDLESS, label: 'Until I end the session' },
]

// The length written in a URL, a form field or saved data; anything else means the default.
export function parseLength(value) {
  return practiceLengths.find((option) => String(option.value) === String(value))?.value ?? DEFAULT_LENGTH
}

export function describeLength(length) {
  return length === ENDLESS ? 'Until ended' : `${length} questions`
}
