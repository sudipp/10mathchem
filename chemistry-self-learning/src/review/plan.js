// Reading modes and honest time estimates, computed from the real content (never hard-coded).
import { CARDS, CHAPTERS, CORE, coreOf, examMinutes } from './content.js'

const WPM = 200 // prose
const TABLE_WPM = 400 // tables are scanned and recalled, not read line by line
const EXAMPLE_MIN = 1.2 // try it, reveal, compare
const CORE_MIN = 1.2 // minutes per core practice question including reading the worked solution when you miss
const CARD_MIN = 0.25
const VISUAL_MIN = 8 // one picture board per chapter: about 4–7 cards at ~1.5 minutes each

export const MODES = [
  ['key', 'Key points', 'rules, tables, steps, memory hooks and exam traps'],
  ['study', 'Full study', 'adds explanations and every worked example'],
  ['full', 'Everything', 'also the extra sections and beyond-class notes'],
]
const KEY_TYPES = new Set(['rule', 'trap', 'tip', 'steps', 'table', 'figure'])

const words = v => JSON.stringify(v).replace(/[^\p{L}\p{N}.⁰-⁹₀-₉-]+/gu, ' ').trim().split(/\s+/).filter(Boolean).length

// Sections (with the blocks to show) for a reading mode. Sections that would be empty are dropped.
export function visibleSections(ch, mode) {
  return ch.sections
    .filter(s => mode === 'full' || s.level <= 2)
    .map(section => ({ section, blocks: mode === 'key' ? section.body.filter(b => KEY_TYPES.has(b.type)) : section.body }))
    .filter(x => x.blocks.length)
}

const blockMinutes = (b, mode) => b.type === 'table' ? words(b) / TABLE_WPM
  : b.type === 'example' ? EXAMPLE_MIN
    : b.type === 'figure' ? 0.5
      : b.type === 'beyond' ? (mode === 'full' ? words(b) / WPM : 0)
        : words(b) / WPM

export const readMinutes = (ch, mode) => Math.round(visibleSections(ch, mode).reduce((s, x) => s + x.blocks.reduce((t, b) => t + blockMinutes(b, mode), 0), 0))

const round5 = m => Math.round(m / 5) * 5

export function estimates() {
  const rows = CHAPTERS.map(ch => ({
    n: ch.n, visual: VISUAL_MIN, key: readMinutes(ch, 'key'), study: readMinutes(ch, 'study'), full: readMinutes(ch, 'full'),
    core: coreOf(ch.n).length, coreMin: Math.round(coreOf(ch.n).length * CORE_MIN),
  }))
  const sum = k => rows.reduce((s, r) => s + r[k], 0)
  const cards = Math.round(CARDS.length * CARD_MIN)
  const exam = examMinutes('A')
  const visual = CHAPTERS.length * VISUAL_MIN
  const totals = { key: sum('key'), study: sum('study'), full: sum('full'), core: CORE.length, coreMin: sum('coreMin'), cards, exam, visual }
  // Routes. "Fix" time covers re-reading what you missed and redoing it. Sprint starts with the pictures, skims about
  // half of the Key points (only the topics the pictures and core questions show you need), and drops Chapter 1 practice
  // and most cards because Chapter 1 skills reappear inside Chapters 2, 3 and 5 problems.
  const coreMinLater = rows.filter(r => r.n > 1).reduce((s, r) => s + r.coreMin, 0)
  const ch4Cards = CARDS.filter(c => c.chapter === 4).length
  const routes = [
    { name: 'Sprint', fit: 'the realistic plan if the final is tomorrow', minutes: round5(visual + totals.key * 0.5 + coreMinLater * 0.6 + ch4Cards * CARD_MIN + exam + 15),
      steps: ['Visual summary: all five chapters.', 'Core practice for Chapters 2–5. Read Key points only for topics you miss.', 'Chapter 4 memory cards (polyatomic ions, prefixes).', 'Practice Exam A, then fix every miss.'] },
    { name: 'Full evening', fit: 'if you can study into the night', minutes: round5(visual + totals.key + totals.coreMin + cards * 0.5 + exam + 30),
      steps: ['Visual summary, then Key points for all five chapters.', 'All core practice to 90% or better.', 'Half the memory cards, plus every card you miss.', 'Practice Exam A, fix misses with the topic buttons.'] },
    { name: 'Mastery', fit: 'a two-day plan, not tonight', minutes: round5(visual + totals.study + totals.coreMin * 1.4 + cards + exam * 2 + 75),
      steps: ['Visual summary, then Full study for every chapter.', 'Core plus More reps on every weak topic.', 'Memory cards twice.', 'Both practice exams, fixing every miss between them.'] },
  ]
  return { rows, totals, routes }
}

export const hours = minutes => `${Math.round(minutes / 30) / 2} h`
