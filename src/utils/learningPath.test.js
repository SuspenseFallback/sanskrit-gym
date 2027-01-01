import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../data/notes/curriculum.js'
import { pathSize, pathSteps, pathStepsById, pathStrands, stepsAfter, stepStatus } from '../data/notes/learningPath.js'

test('every lesson is on the learning path exactly once', () => {
  assert.deepEqual(pathSteps.map(({ id }) => id).sort(), lessons.map(({ id }) => id).sort())
})

test('there is one place to start, and every lesson comes below the ones it builds on', () => {
  assert.deepEqual(pathSteps.filter(({ after }) => !after.length).map(({ id }) => id), ['verbs-introduction'])
  for (const step of pathSteps) {
    for (const parentId of step.after) {
      assert.ok(pathStepsById.has(parentId), `${step.id} follows unknown ${parentId}`)
      assert.ok(pathStepsById.get(parentId).row < step.row, `${step.id} is not below ${parentId}`)
    }
  }
})

test('nothing overlaps in the drawing, and no line passes behind an unrelated lesson', () => {
  const boxes = [...pathSteps, ...pathStrands.filter(({ label }) => label).map(({ id, label }) => ({ id: `label ${id}`, ...label }))]
  const overlaps = (a, column, row) => a.row === row && Math.abs(a.column - column) < 1
  for (const box of boxes) {
    assert.ok(box.column >= 0 && box.column <= pathSize.columns - 1, box.id)
    assert.deepEqual(boxes.filter((other) => other !== box && overlaps(other, box.column, box.row)), [], box.id)
  }
  for (const step of pathSteps) {
    for (const parent of step.after.map((id) => pathStepsById.get(id))) {
      for (let row = parent.row + 1; row < step.row; row += 1) {
        assert.deepEqual(boxes.filter((box) => overlaps(box, parent.column, row)), [], `${parent.id} to ${step.id}`)
      }
    }
  }
})

test('reading a lesson opens the ones that follow it', () => {
  const statusOf = (id, read) => stepStatus(pathStepsById.get(id), new Set(read))
  assert.equal(statusOf('verbs-introduction', []), 'ready')
  assert.equal(statusOf('number', []), 'later')
  assert.equal(statusOf('number', ['verbs-introduction']), 'ready')
  assert.equal(statusOf('number', ['number']), 'read')
  // Two parents: both are needed.
  assert.equal(statusOf('conjugation-guide', ['lan-lakara']), 'later')
  assert.equal(statusOf('conjugation-guide', ['lan-lakara', 'lrt-lakara']), 'ready')
  assert.deepEqual(stepsAfter('lat-lakara').map(({ id }) => id), ['lan-lakara', 'lrt-lakara'])
})

test('lessons are numbered in path order; each comes after the ones it builds on', () => {
  assert.deepEqual(lessons.map(({ id }) => id), pathSteps.map(({ id }) => id))
  const numberOf = new Map(lessons.map(({ id, number }) => [id, number]))
  for (const step of pathSteps) {
    for (const parentId of step.after) assert.ok(numberOf.get(parentId) < numberOf.get(step.id), `${step.id} is numbered before ${parentId}`)
  }
})
