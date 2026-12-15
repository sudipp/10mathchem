import { grade } from './check.js'
import { CARD_IDS, CHAPTERS, CHECKLIST_IDS, CORE, EXAMS, ITEM_BY_ID, STAGES, coreOf, moreOf } from './content.js'
import { FORMAT_SECTIONS, FORMAT_SETS, POINTS_EACH, isFormat } from './formatKit.js'

export const KEY = 'chemistry-mastery-guide-v1'
export const MASTERY = 0.9 // a chapter counts as mastered at 90% on its core practice
export const TARGET = 0.95 // the goal on the cumulative practice exams
export const WEAK = 0.8 // topics below this accuracy are flagged
const MODES = ['key', 'study', 'full']

export const initial = () => ({
  stage: 'start', done: [], flags: [], answers: {}, results: {}, cards: {}, checklist: {}, notes: {},
  exams: Object.fromEntries(['A', 'B', ...FORMAT_SETS].map(set => [set, false])), mode: 'key', elapsed: 0, startedAt: null,
})

const record = v => v !== null && typeof v === 'object' && !Array.isArray(v)
const validInput = (item, v) => item.type === 'mc' ? Number.isInteger(v) && v >= 0 && v < item.choices.length
  : item.type === 'multi' ? Array.isArray(v) && v.every(s => typeof s === 'string') && v.length <= item.parts.length
    : typeof v === 'string'

// Turns whatever was in storage into valid progress. Unknown or changed content is dropped instead of rejecting
// the whole save, so a student never loses everything because the guide was edited.
export function sanitize(raw) {
  if (!record(raw)) return null
  const out = initial()
  if (STAGES.includes(raw.stage)) out.stage = raw.stage
  if (Array.isArray(raw.done)) out.done = [...new Set(raw.done.filter(s => STAGES.includes(s)))]
  if (Array.isArray(raw.flags)) out.flags = [...new Set(raw.flags.filter(n => CHAPTERS.some(c => c.n === n)))]
  if (record(raw.answers)) for (const [id, v] of Object.entries(raw.answers)) { const item = ITEM_BY_ID[id]; if (item && validInput(item, v)) out.answers[id] = v }
  if (record(raw.results)) for (const [id, v] of Object.entries(raw.results)) if (ITEM_BY_ID[id] && typeof v === 'boolean') out.results[id] = v
  if (record(raw.cards)) for (const [id, v] of Object.entries(raw.cards)) if (CARD_IDS.has(id) && (v === 'got' || v === 'again')) out.cards[id] = v
  if (record(raw.checklist)) for (const [id, v] of Object.entries(raw.checklist)) if (CHECKLIST_IDS.has(id) && v === true) out.checklist[id] = true
  if (record(raw.notes)) for (const c of CHAPTERS) if (typeof raw.notes[c.n] === 'string') out.notes[c.n] = raw.notes[c.n].slice(0, 5000)
  if (record(raw.exams)) for (const set of Object.keys(out.exams)) out.exams[set] = raw.exams[set] === true
  // The format exams were rebuilt: a saved "submitted" flag only makes sense while some of this exam's questions still have saved work.
  for (const set of FORMAT_SETS) {
    if (out.exams[set] && !EXAMS[set].some(item => out.answers[item.id] !== undefined || out.results[item.id] !== undefined)) out.exams[set] = false
  }
  if (MODES.includes(raw.mode)) out.mode = raw.mode
  if (Number.isFinite(raw.elapsed) && raw.elapsed >= 0) out.elapsed = raw.elapsed
  if (Number.isFinite(raw.startedAt) && raw.startedAt > 0) out.startedAt = raw.startedAt
  return out
}

// ----- study stopwatch (counts up; never limits you) -----
export const watchSeconds = (p, now) => Math.floor(p.elapsed + (p.startedAt === null ? 0 : Math.max(0, now - p.startedAt) / 1000))
export const toggleWatch = (p, now) => p.startedAt === null
  ? { ...p, startedAt: now }
  : { ...p, elapsed: watchSeconds(p, now), startedAt: null }

// ----- statistics -----
// Mastery is measured on the CORE questions. "More reps" questions count toward topic accuracy only.
export function chapterStats(p, n) {
  const items = coreOf(n)
  const answered = items.filter(i => p.results[i.id] !== undefined).length
  const correct = items.filter(i => p.results[i.id] === true).length
  return { total: items.length, answered, correct, pct: items.length ? correct / items.length : 0, accuracy: answered ? correct / answered : 0 }
}

export function topicStats(p, n) {
  const core = coreOf(n), all = [...core, ...moreOf(n)]
  return CHAPTERS.find(c => c.n === n).topics.map(topic => {
    const attempted = all.filter(i => i.topic === topic && p.results[i.id] !== undefined)
    const correct = attempted.filter(i => p.results[i.id] === true).length
    const coreItems = core.filter(i => i.topic === topic)
    return {
      topic, total: coreItems.length, coreCorrect: coreItems.filter(i => p.results[i.id] === true).length,
      answered: attempted.length, correct, accuracy: attempted.length ? correct / attempted.length : null,
    }
  }).filter(t => t.total > 0)
}

export function overall(p) {
  const answered = CORE.filter(i => p.results[i.id] !== undefined).length
  const correct = CORE.filter(i => p.results[i.id] === true).length
  return { total: CORE.length, answered, correct, pct: CORE.length ? correct / CORE.length : 0 }
}

export function examStats(p, set) {
  const items = EXAMS[set]
  const answered = items.filter(i => p.answers[i.id] !== undefined && p.answers[i.id] !== '').length
  const submitted = p.exams[set]
  const correct = submitted ? items.filter(i => p.results[i.id] === true).length : 0
  // Exams A and B are broken down by chapter; the format exams (C to G) by the five units of the review sheets.
  const format = isFormat(set)
  const byChapter = CHAPTERS.map(c => ({ key: c.n, label: `${c.n}. ${c.title}`, chapter: c.n }))
  const keys = format ? FORMAT_SECTIONS.map(([key, label, , chapter]) => ({ key, label, chapter })) : byChapter
  const tally = (list, own) => list.map(g => {
    const mine = own(g)
    return { ...g, total: mine.length, correct: submitted ? mine.filter(i => p.results[i.id] === true).length : 0 }
  })
  const groups = tally(keys, g => items.filter(i => (format ? i.section : i.chapter) === g.key))
  // Written answers wait for the student to mark themselves.
  const pending = submitted ? items.filter(i => i.type === 'short' && p.results[i.id] === undefined).length : 0
  const missed = submitted ? items.filter(i => p.results[i.id] === false) : []
  const each = format ? POINTS_EACH : 1
  return { total: items.length, answered, submitted, correct, pending, pct: items.length ? correct / items.length : 0, groups, missed, points: correct * each, maxPoints: items.length * each }
}

// Topics where accuracy is below WEAK (after at least one attempt) come first; untouched topics follow.
export function weakSpots(p) {
  const out = []
  for (const c of CHAPTERS) for (const t of topicStats(p, c.n)) {
    if (t.answered > 0 && t.accuracy < WEAK) out.push({ ...t, chapter: c.n, kind: 'weak' })
    else if (t.answered === 0) out.push({ ...t, chapter: c.n, kind: 'untouched' })
  }
  return out.sort((a, b) => (a.kind === b.kind ? (a.accuracy ?? 1) - (b.accuracy ?? 1) : a.kind === 'weak' ? -1 : 1))
}

// Practice questions (core or extra reps) answered wrongly in a chapter.
export const missedItems = (p, n) => [...coreOf(n), ...moreOf(n)].filter(i => p.results[i.id] === false)

// Grade every item of an exam from the saved inputs. Unanswered items count as incorrect. Written (short) answers
// stay undecided until the student compares them with the model answer and marks themselves.
export function submitExam(p, set) {
  const results = { ...p.results }
  for (const item of EXAMS[set]) {
    if (item.type === 'short') delete results[item.id]
    else results[item.id] = grade(item, p.answers[item.id]).correct
  }
  return { ...p, results, exams: { ...p.exams, [set]: true } }
}
export const selfGrade = (p, id, ok) => ({ ...p, results: { ...p.results, [id]: ok } })
export function retakeExam(p, set) {
  const answers = { ...p.answers }, results = { ...p.results }
  for (const item of EXAMS[set]) { delete answers[item.id]; delete results[item.id] }
  return { ...p, answers, results, exams: { ...p.exams, [set]: false } }
}

export function bandFor(pct) {
  if (pct >= TARGET) return { tone: 'great', text: 'Exam-ready. You are at or above the 95% goal. Review the few misses, then rest.' }
  if (pct >= MASTERY) return { tone: 'good', text: 'Strong. Close the last gap: fix every miss below and retry those topics.' }
  if (pct >= 0.8) return { tone: 'ok', text: 'Solid base. Work the weak topics below, then retake this exam.' }
  return { tone: 'low', text: 'Not there yet, and that is useful information. Go to the weakest topics, learn the method, then retake.' }
}
