import test from 'node:test'
import assert from 'node:assert/strict'
import { validateChapter } from './validate-chapter.mjs'
import { CARDS, CHAPTERS, CHECKLIST_IDS, CORE, CORE_PER_TOPIC, DRILL, EXAMS, EXAM_SIZE, ITEMS, ITEM_BY_ID, SEARCH, STAGES, coreOf, examMinutes, itemsOf, moreOf } from '../src/review/content.js'
import { canonicalInput } from '../src/review/check.js'
import { FORMAT_SETS } from '../src/review/formatKit.js'
import { MASTERY, TARGET, bandFor, chapterStats, examStats, initial, missedItems, overall, retakeExam, sanitize, submitExam, toggleWatch, topicStats, watchSeconds, weakSpots } from '../src/review/progress.js'
import { estimates, readMinutes, visibleSections } from '../src/review/plan.js'

test('all five chapters exist in order and satisfy the content contract', () => {
  assert.deepEqual(CHAPTERS.map(c => c.n), [1, 2, 3, 4, 5])
  for (const ch of CHAPTERS) assert.deepEqual(validateChapter(ch), [], `chapter ${ch.n}`)
})

test('item ids are globally unique and question text is never duplicated', () => {
  assert.equal(new Set(ITEMS.map(i => i.id)).size, ITEMS.length)
  assert.equal(Object.keys(ITEM_BY_ID).length, ITEMS.length + FORMAT_SETS.length * 40, 'lookup also holds the 200 format-exam questions')
  assert.ok(DRILL.length >= 500, `only ${DRILL.length} practice questions`)
  assert.ok(CARDS.length >= 300)
  assert.equal(new Set(ITEMS.map(i => i.prompt + JSON.stringify(i.choices ?? i.accepts ?? i.parts?.map(p => p.label)))).size, ITEMS.length, 'duplicate question text')
})

test('core practice is a small, varied slice of each chapter: every topic is covered and no topic is over-sampled', () => {
  assert.ok(CORE.length >= 100 && CORE.length <= 260, `core size ${CORE.length}`)
  for (const ch of CHAPTERS) {
    for (const topic of ch.topics) {
      const inTopic = coreOf(ch.n).filter(i => i.topic === topic)
      assert.ok(inTopic.length >= 1 && inTopic.length <= CORE_PER_TOPIC, `chapter ${ch.n} "${topic}" has ${inTopic.length} core items`)
    }
    assert.ok(coreOf(ch.n).every(i => i.set === 'drill'), 'core comes from the practice set only')
    const types = new Set(coreOf(ch.n).map(i => i.type))
    assert.ok(types.size >= 2, `chapter ${ch.n} core should mix question types`)
  }
  const ids = new Set(CORE.map(i => i.id))
  for (const ch of CHAPTERS) for (const i of moreOf(ch.n)) assert.ok(!ids.has(i.id))
})

test('each practice exam is a realistic 60 questions covering every chapter and every topic, with no overlap between exams or with core', () => {
  for (const set of ['A', 'B']) {
    assert.equal(EXAMS[set].length, 60)
    for (const ch of CHAPTERS) {
      const own = EXAMS[set].filter(i => i.chapter === ch.n)
      assert.equal(own.length, EXAM_SIZE[ch.n], `exam ${set} chapter ${ch.n}`)
      assert.ok(new Set(own.map(i => i.topic)).size >= Math.min(ch.topics.length, own.length) * 0.5, `exam ${set} chapter ${ch.n} topic spread`)
    }
    assert.ok(examMinutes(set) >= 55 && examMinutes(set) <= 90)
  }
  const a = new Set(EXAMS.A.map(i => i.id))
  assert.ok(EXAMS.B.every(i => !a.has(i.id)))
  assert.ok(EXAMS.A.concat(EXAMS.B).every(i => !i.core))
  const bonus = ITEMS.filter(i => (i.set === 'A' || i.set === 'B') && !i.exam)
  assert.ok(bonus.every(i => moreOf(i.chapter).includes(i)), 'leftover exam-pool questions become extra reps')
  assert.equal(itemsOf(1, 'drill').length + itemsOf(1, 'A').length + itemsOf(1, 'B').length, CHAPTERS[0].items.length)
})

test('stages and search index cover every chapter and section', () => {
  assert.deepEqual(STAGES.slice(0, 3), ['start', 'sheet', 'visual'])
  for (const ch of CHAPTERS) assert.ok(STAGES.includes(`c${ch.n}`))
  assert.equal(SEARCH.length, CHAPTERS.reduce((n, c) => n + c.sections.length, 0))
  assert.ok(SEARCH.some(s => s.text.includes('half-life')))
})

test('reading modes: key points keeps only reference-style blocks, study hides extras, everything shows all; times are ordered and honest', () => {
  const keyTypes = new Set(['rule', 'trap', 'tip', 'steps', 'table', 'figure'])
  for (const ch of CHAPTERS) {
    const key = visibleSections(ch, 'key'), study = visibleSections(ch, 'study'), full = visibleSections(ch, 'full')
    assert.ok(key.length >= 3, `chapter ${ch.n} key points`)
    assert.ok(key.every(x => x.blocks.length && x.blocks.every(b => keyTypes.has(b.type))))
    assert.ok(study.every(x => x.section.level <= 2))
    assert.equal(full.length, ch.sections.length)
    assert.ok(readMinutes(ch, 'key') < readMinutes(ch, 'study') && readMinutes(ch, 'study') <= readMinutes(ch, 'full'))
  }
  const est = estimates()
  assert.ok(est.totals.key >= 60 && est.totals.key <= 240, `key ${est.totals.key}`)
  assert.ok(est.totals.study > est.totals.key * 2)
  assert.equal(est.rows.length, 5)
  const [sprint, standard, mastery] = est.routes.map(r => r.minutes)
  assert.ok(sprint < standard && standard < mastery, `${sprint} < ${standard} < ${mastery}`)
  assert.ok(sprint >= 180 && sprint <= 480, `sprint ${sprint}`)
})

test('saved progress is sanitized: valid work is kept, unknown or corrupt entries are dropped, non-objects are rejected', () => {
  const sample = DRILL.find(i => i.type === 'mc'), numeric = DRILL.find(i => i.type === 'num')
  const kept = sanitize({
    stage: 'c3', done: ['c1', 'nope'], flags: [2, 9], answers: { [sample.id]: 1, [numeric.id]: '3.5', ghost: 'x', [DRILL.find(i => i.type === 'mc' && i.id !== sample.id).id]: 99 },
    results: { [sample.id]: true, ghost: true, [numeric.id]: 'yes' }, cards: { [CARDS[0].id]: 'got', [CARDS[1].id]: 'maybe', x: 'got' },
    checklist: { [[...CHECKLIST_IDS][0]]: true, other: true }, notes: { 1: 'hello', 2: 5 }, exams: { A: true }, mode: 'study', elapsed: 61, startedAt: 5,
  })
  assert.equal(kept.stage, 'c3')
  assert.deepEqual(kept.done, ['c1'])
  assert.deepEqual(kept.flags, [2])
  assert.deepEqual(Object.keys(kept.answers).sort(), [numeric.id, sample.id].sort())
  assert.deepEqual(kept.results, { [sample.id]: true })
  assert.deepEqual(kept.cards, { [CARDS[0].id]: 'got' })
  assert.deepEqual(Object.keys(kept.checklist), [[...CHECKLIST_IDS][0]])
  assert.deepEqual(kept.notes, { 1: 'hello' })
  assert.deepEqual(kept.exams, { A: true, B: false, C: false, D: false, E: false, F: false, G: false })
  assert.equal(kept.mode, 'study')
  assert.equal(kept.elapsed, 61)
  for (const bad of [null, 5, 'x', [], undefined]) assert.equal(sanitize(bad), null)
  assert.deepEqual(sanitize({ stage: 'zzz', elapsed: -3, mode: 'huge' }), initial())
  assert.equal(initial().mode, 'key', 'new students start in Key points mode')
})

test('the study stopwatch counts up, pauses, resumes and never goes negative', () => {
  const p0 = initial()
  const run = toggleWatch(p0, 1000)
  assert.equal(watchSeconds(run, 1000), 0)
  assert.equal(watchSeconds(run, 66000), 65)
  const paused = toggleWatch(run, 66000)
  assert.equal(paused.startedAt, null)
  assert.equal(watchSeconds(paused, 999999), 65)
  assert.equal(watchSeconds(toggleWatch(paused, 100000), 160000), 125)
  assert.equal(watchSeconds({ ...p0, startedAt: 5000 }, 1000), 0)
})

test('mastery is measured on core questions; extra reps only affect topic accuracy', () => {
  let p = initial()
  assert.deepEqual(overall(p), { total: CORE.length, answered: 0, correct: 0, pct: 0 })
  const core1 = coreOf(1)
  p = { ...p, results: Object.fromEntries(core1.map((i, k) => [i.id, k % 4 !== 0])) }
  const s = chapterStats(p, 1)
  assert.equal(s.total, core1.length)
  assert.equal(s.correct, core1.filter((_, k) => k % 4 !== 0).length)
  assert.equal(missedItems(p, 1).length, core1.filter((_, k) => k % 4 === 0).length)
  const extra = moreOf(1)[0]
  const before = chapterStats(p, 1).correct
  p = { ...p, results: { ...p.results, [extra.id]: true } }
  assert.equal(chapterStats(p, 1).correct, before, 'an extra rep does not change core mastery')
  const topic = topicStats(p, 1).find(t => t.topic === extra.topic)
  assert.ok(topic.answered >= 1 && topic.accuracy !== null)
  assert.ok(weakSpots(p).some(w => w.chapter === 2 && w.kind === 'untouched'))
  assert.ok(MASTERY < TARGET)
})

test('submitting an exam grades every question (blank = wrong), retaking clears it, bands match the 95% goal', () => {
  const p = initial()
  const blank = submitExam(p, 'A')
  assert.equal(examStats(blank, 'A').correct, 0)
  assert.equal(examStats(blank, 'A').submitted, true)
  assert.equal(examStats(blank, 'B').submitted, false)
  const answers = Object.fromEntries(EXAMS.A.map(i => [i.id, canonicalInput(i)]))
  const perfect = submitExam({ ...p, answers }, 'A')
  const st = examStats(perfect, 'A')
  assert.equal(st.correct, EXAMS.A.length)
  assert.equal(st.pct, 1)
  assert.deepEqual(st.missed, [])
  assert.ok(st.groups.every(c => c.correct === c.total && c.total > 0))
  const one = EXAMS.A[0]
  const near = submitExam({ ...p, answers: { ...answers, [one.id]: one.type === 'mc' ? (one.correct + 1) % 4 : 'zzz' } }, 'A')
  assert.deepEqual(examStats(near, 'A').missed.map(i => i.id), [one.id])
  const again = retakeExam(perfect, 'A')
  assert.equal(examStats(again, 'A').submitted, false)
  assert.equal(Object.keys(again.answers).length, 0)
  assert.equal(bandFor(0.95).tone, 'great')
  assert.equal(bandFor(0.94).tone, 'good')
  assert.equal(bandFor(0.85).tone, 'ok')
  assert.equal(bandFor(0.4).tone, 'low')
  const allRight = { ...p, results: Object.fromEntries(CORE.map(i => [i.id, true])) }
  assert.equal(overall(allRight).pct, 1)
})
