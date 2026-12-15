// Contract checker for a mastery-guide chapter file. Usage: node tools/validate-chapter.mjs 3
// Also imported by tools/mastery.test.mjs so the same rules run in the test suite.
import { canonicalInput, grade } from '../src/review/check.js'

const BLOCKS = new Set(['p', 'list', 'table', 'rule', 'trap', 'tip', 'steps', 'example', 'figure', 'beyond'])
const FIGURES = new Set(['heating-curve', 'cooling-curve', 'em-spectrum', 'filling-order', 'trends', 'penetration'])
const text = b => JSON.stringify(b)
const words = s => s.replace(/[^\p{L}\p{N}.⁰-⁹₀-₉-]+/gu, ' ').trim().split(/\s+/).filter(Boolean).length

export function validateChapter(ch, min = {}) {
  const errors = []
  const err = msg => errors.push(msg)
  const n = ch?.n
  const need = { sections: 9, examples: 8, drill: 24, A: 8, B: 8, cards: 25, words: 3000, ...min }
  if (!Number.isInteger(n)) return ['missing chapter number n']
  const pre = `c${n}-`
  for (const k of ['title', 'tagline']) if (typeof ch[k] !== 'string' || ch[k].length < 5) err(`${k} missing`)
  if (!Array.isArray(ch.teacherFocus) || ch.teacherFocus.length < 4) err('teacherFocus needs ≥ 4 bullets')
  if (!Array.isArray(ch.topics) || ch.topics.length < 5 || new Set(ch.topics).size !== ch.topics.length) err('topics needs ≥ 5 unique names')
  if (!ch.minutes || !(ch.minutes.read > 0) || !(ch.minutes.practice > 0)) err('minutes { read, practice } missing')
  if (!Array.isArray(ch.checklist) || ch.checklist.length < 8) err('checklist needs ≥ 8 "I can…" statements')
  if (!Array.isArray(ch.cards) || ch.cards.length < need.cards) err(`cards needs ≥ ${need.cards}`)
  else ch.cards.forEach((c, i) => { if (!c?.q || !c?.a) err(`card ${i} needs q and a`) })

  // ----- sections -----
  const sections = ch.sections ?? []
  if (sections.length < need.sections) err(`sections: ${sections.length} < ${need.sections}`)
  const sectionIds = new Set()
  let exampleCount = 0
  for (const s of sections) {
    if (!s.id?.startsWith(pre)) err(`section id "${s.id}" must start with ${pre}`)
    if (sectionIds.has(s.id)) err(`duplicate section id ${s.id}`)
    sectionIds.add(s.id)
    if (![1, 2, 3].includes(s.level)) err(`section ${s.id} level must be 1, 2 or 3`)
    if (!s.title || !Array.isArray(s.body) || !s.body.length) err(`section ${s.id} needs title and body`)
    for (const b of s.body ?? []) {
      if (!BLOCKS.has(b.type)) { err(`section ${s.id}: unknown block type ${b.type}`); continue }
      if (b.type === 'example') {
        exampleCount++
        if (!b.q || !Array.isArray(b.steps) || b.steps.length < 2 || !b.answer) err(`section ${s.id}: example needs q, ≥ 2 steps and answer`)
      }
      if (b.type === 'figure' && !FIGURES.has(b.id)) err(`section ${s.id}: unknown figure ${b.id}`)
      if (b.type === 'table' && (!Array.isArray(b.head) || !Array.isArray(b.rows) || b.rows.some(r => r.length !== b.head.length))) err(`section ${s.id}: table rows must match header width`)
      if ((b.type === 'p' || b.type === 'tip') && typeof b.text !== 'string') err(`section ${s.id}: ${b.type} needs text`)
      if (b.type === 'list' && !Array.isArray(b.items)) err(`section ${s.id}: list needs items`)
      if (b.type === 'steps' && !Array.isArray(b.items)) err(`section ${s.id}: steps needs items`)
    }
  }
  if (exampleCount < need.examples) err(`worked examples: ${exampleCount} < ${need.examples}`)
  const totalWords = words(text(sections))
  if (totalWords < need.words) err(`notes are thin: ${totalWords} words < ${need.words}`)
  if (!sections.some(s => s.level === 1)) err('at least one level-1 (must-know) section required')

  // ----- items -----
  const items = ch.items ?? []
  const ids = new Set()
  const count = { drill: 0, A: 0, B: 0 }
  const mcCorrect = []
  for (const it of items) {
    const where = `item ${it.id}`
    if (!it.id?.startsWith(pre)) err(`${where}: id must start with ${pre}`)
    if (ids.has(it.id)) err(`${where}: duplicate id`)
    ids.add(it.id)
    if (!['drill', 'A', 'B'].includes(it.set)) err(`${where}: bad set ${it.set}`)
    else count[it.set]++
    if (!ch.topics?.includes(it.topic)) err(`${where}: topic "${it.topic}" is not in chapter topics`)
    if (typeof it.prompt !== 'string' || it.prompt.length < 8) err(`${where}: prompt too short`)
    if (typeof it.answer !== 'string' || !it.answer) err(`${where}: answer string missing`)
    if (it.type === 'mc') {
      if (!Array.isArray(it.choices) || it.choices.length !== 4 || new Set(it.choices).size !== 4) err(`${where}: needs 4 distinct choices`)
      if (!Number.isInteger(it.correct) || it.correct < 0 || it.correct > 3) err(`${where}: correct index invalid`)
      if (typeof it.why !== 'string' || it.why.length < 25) err(`${where}: why (explanation) must be ≥ 25 chars`)
      mcCorrect.push(it.correct)
    } else if (it.type === 'num') {
      if (!Number.isFinite(it.value)) err(`${where}: value must be a finite number`)
      if (!Array.isArray(it.steps) || it.steps.length < 2) err(`${where}: needs ≥ 2 worked steps`)
    } else if (it.type === 'txt') {
      if (!it.accepts?.length) err(`${where}: accepts required`)
      if (!Array.isArray(it.steps) || it.steps.length < 1) err(`${where}: needs worked steps / explanation`)
    } else if (it.type === 'multi') {
      if (!Array.isArray(it.parts) || it.parts.length < 2) err(`${where}: multi needs ≥ 2 parts`)
      if (!Array.isArray(it.steps) || it.steps.length < 1) err(`${where}: needs worked steps`)
      for (const x of it.parts ?? []) if (!x.label || !['num', 'txt'].includes(x.type)) err(`${where}: bad part ${JSON.stringify(x.label)}`)
    } else err(`${where}: unknown type ${it.type}`)
    try {
      const r = grade(it, canonicalInput(it))
      if (!r.correct) err(`${where}: canonical answer does not grade as correct (${JSON.stringify(canonicalInput(it))})`)
    } catch (e) { err(`${where}: grading threw ${e.message}`) }
  }
  for (const set of ['drill', 'A', 'B']) if (count[set] < need[set]) err(`items in set ${set}: ${count[set]} < ${need[set]}`)
  if (mcCorrect.length >= 8) {
    const tally = [0, 1, 2, 3].map(i => mcCorrect.filter(c => c === i).length)
    if (Math.max(...tally) / mcCorrect.length > 0.5) err(`multiple-choice answers are lopsided ${tally.join('/')}: vary the correct position`)
  }
  return errors
}

// CLI
if (process.argv[1]?.endsWith('validate-chapter.mjs')) {
  const n = Number(process.argv[2])
  const ch = (await import(`../src/review/chapters/ch${n}.js`)).default
  const errors = validateChapter(ch)
  const items = ch.items ?? []
  console.log(`Chapter ${n}: ${ch.sections?.length} sections, ${items.length} items (${items.filter(i => i.set === 'drill').length} drill / ${items.filter(i => i.set === 'A').length} A / ${items.filter(i => i.set === 'B').length} B), ${ch.cards?.length} cards`)
  if (errors.length) { console.log(errors.map(e => ' ✖ ' + e).join('\n')); process.exit(1) }
  console.log('✔ contract satisfied')
}
