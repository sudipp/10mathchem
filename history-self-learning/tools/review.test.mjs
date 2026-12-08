import test from 'node:test'
import assert from 'node:assert/strict'
import { ANCHORS, CHAPTERS, CONNECTIONS, FINAL_QUESTIONS, FINAL_SHORT, FOUNDATIONS, PLAN, TEACHER_DRILLS, TEACHER_THEMES } from '../src/review/content.js'

test('covers every assigned chapter in order with contiguous PDF references and a 120-minute route', () => {
  assert.deepEqual(CHAPTERS.map(c => c.n), Array.from({ length: 16 }, (_, i) => i + 10))
  assert.equal(PLAN.foundations + CHAPTERS.length * PLAN.chapter + PLAN.connections + PLAN.exam, 120)
  assert.equal(CHAPTERS[0].pages[0], 1)
  assert.equal(CHAPTERS.at(-1).pages[1], 565)
  CHAPTERS.forEach((c, i) => {
    if (i) assert.equal(c.pages[0], CHAPTERS[i - 1].pages[1] + 1)
    assert.ok(c.story.length >= 3, `Chapter ${c.n} needs a connected story`)
    assert.ok(c.essentials.length >= 5 && c.terms.length >= 4, `Chapter ${c.n} needs evidence and beginner definitions`)
    assert.ok(c.chain.length >= 4 && c.trap && c.memory)
    assert.ok((c.story.join(' ').match(/\*\*/g) ?? []).length >= 6, `Chapter ${c.n} needs highlighted evidence`)
    assert.equal((c.story.join(' ').match(/\*\*/g) ?? []).length % 2, 0)
    assert.equal(c.short.points.length, 3)
  })
})

test('every chapter has a checkpoint and a different final question with valid options and explanations', () => {
  assert.deepEqual(FINAL_QUESTIONS.map(q => q.n), CHAPTERS.map(c => c.n))
  const all = [...CHAPTERS.map(c => c.question), ...FINAL_QUESTIONS]
  assert.equal(new Set(all.map(q => q.q)).size, 32)
  all.forEach(q => {
    assert.equal(q.options.length, 4)
    assert.equal(new Set(q.options).size, 4)
    assert.ok(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length)
    assert.ok(q.why.length > 50)
  })
  assert.equal(FINAL_SHORT.length, 2)
})

test('teacher alignment covers five themes, explanatory drills, and historical reasoning instead of dates alone', () => {
  assert.equal(FOUNDATIONS.length, 5)
  assert.equal(TEACHER_THEMES.length, 5)
  assert.equal(new Set(TEACHER_THEMES.map(t => t.id)).size, 5)
  for (const n of CHAPTERS.map(c => c.n)) assert.ok(TEACHER_THEMES.some(t => t.chapters.includes(n)))
  assert.equal(TEACHER_DRILLS.length, 5)
  TEACHER_DRILLS.forEach(q => assert.ok(q.model.length > 100 && q.points.length === 3))
  assert.ok(FINAL_QUESTIONS.filter(q => q.stimulus).length >= 6)
  assert.ok(CONNECTIONS.length >= 5 && ANCHORS.length > 20)
})

test('core reading leaves time for practice at a beginner review pace', () => {
  const words = text => text.trim().split(/\s+/).length
  for (const ch of CHAPTERS) {
    const text = [...ch.story, ...ch.essentials.flat(), ...ch.chain, ch.bridge, ch.trap, ch.memory].join(' ')
    assert.ok(words(text) <= 650, `Chapter ${ch.n} core has ${words(text)} words; the six-minute target needs tighter prose`)
  }
})
