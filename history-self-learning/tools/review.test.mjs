import test from 'node:test'
import assert from 'node:assert/strict'
import { ANCHORS, CHAPTERS, CONNECTIONS, FINAL_QUESTIONS, FINAL_SHORT, FOUNDATIONS, PLAN, TEACHER_DRILLS, TEACHER_THEMES } from '../src/review/content.js'
import { LIKELY_GROUPS, LIKELY_SHORT } from '../src/review/likelyBank.js'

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

test('the high-yield bank has well-formed questions in seven groups that cover every chapter without repeating earlier questions', () => {
  const bank = LIKELY_GROUPS.flatMap(g => g.questions)
  assert.equal(LIKELY_GROUPS.length, 7)
  assert.equal(new Set(LIKELY_GROUPS.map(g => g.id)).size, 7)
  assert.ok(bank.length >= 40, `bank has ${bank.length} questions`)
  LIKELY_GROUPS.forEach(g => assert.ok(g.questions.length >= 5 && g.title && g.note, `${g.id} needs at least five questions and a note`))
  const earlier = [...CHAPTERS.map(c => c.question.q), ...FINAL_QUESTIONS.map(q => q.q)]
  assert.equal(new Set([...earlier, ...bank.map(q => q.q)]).size, earlier.length + bank.length, 'every question is unique')
  bank.forEach(q => {
    assert.equal(q.options.length, 4, q.q)
    assert.equal(new Set(q.options).size, 4, q.q)
    assert.ok(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < 4, q.q)
    assert.ok(q.why.length > 50, `${q.q} needs an explanation`)
    assert.ok(q.ch.length >= 1 && q.ch.every(n => Number.isInteger(n) && n >= 10 && n <= 25), `${q.q} needs valid chapters`)
  })
  assert.deepEqual([...new Set(bank.flatMap(q => q.ch))].sort((a, b) => a - b), CHAPTERS.map(c => c.n), 'every chapter appears')
  assert.ok(bank.filter(q => q.stimulus).length >= 5)
})

test('the correct answer in the bank is not systematically the longest option', () => {
  const bank = LIKELY_GROUPS.flatMap(g => g.questions)
  const longest = bank.filter(q => q.options[q.correct].length === Math.max(...q.options.map(o => o.length))).length
  assert.ok(longest / bank.length <= 0.55, `${longest} of ${bank.length} correct answers are the longest option, so length gives the answer away`)
})

test('the bank adds short answers and an essay planner with self-check points', () => {
  assert.ok(LIKELY_SHORT.length >= 6)
  assert.ok(LIKELY_SHORT.some(item => item.theme.startsWith('Essay planner')))
  assert.equal(new Set([...LIKELY_SHORT.map(i => i.q), ...FINAL_SHORT.map(i => i.q), ...CHAPTERS.map(c => c.short.q)]).size, LIKELY_SHORT.length + FINAL_SHORT.length + CHAPTERS.length)
  LIKELY_SHORT.forEach(item => assert.ok(item.model.length > 100 && item.points.length === 3, item.q))
})

test('core reading leaves time for practice at a beginner review pace', () => {
  const words = text => text.trim().split(/\s+/).length
  for (const ch of CHAPTERS) {
    const text = [...ch.story, ...ch.essentials.flat(), ...ch.chain, ch.bridge, ch.trap, ch.memory].join(' ')
    assert.ok(words(text) <= 650, `Chapter ${ch.n} core has ${words(text)} words; the six-minute target needs tighter prose`)
  }
})
