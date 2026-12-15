// Aggregates the five chapter files into the structures the guide uses.
import ch1 from './chapters/ch1.js'
import ch2 from './chapters/ch2.js'
import ch3 from './chapters/ch3.js'
import ch4 from './chapters/ch4.js'
import ch5 from './chapters/ch5.js'
import { FORMAT_EXAMS } from './formatSets.js'
import { FORMAT_SETS, isFormat } from './formatKit.js'

export const CHAPTERS = [ch1, ch2, ch3, ch4, ch5]
export const chapterOf = n => CHAPTERS.find(c => c.n === n)
export const stageOf = n => `c${n}`

// The guide holds far more questions than anyone can do in one evening, so each chapter has a CORE set (a few
// questions per topic, spread across that topic's problem types) that defines mastery. The rest are extra reps.
export const CORE_PER_TOPIC = 4
// Questions per chapter on each practice exam (60 total). The other pool questions become bonus reps.
export const EXAM_SIZE = { 1: 5, 2: 13, 3: 13, 4: 17, 5: 12 }

// k items spread evenly through a list (keeps the variety of problem types instead of taking the first k).
const spread = (list, k) => list.length <= k ? list : Array.from({ length: k }, (_, i) => list[Math.floor((i + 0.5) * list.length / k)])

function pickCore(ch) {
  const ids = new Set()
  for (const topic of ch.topics) for (const item of spread(ch.items.filter(i => i.set === 'drill' && i.topic === topic), CORE_PER_TOPIC)) ids.add(item.id)
  return ids
}

// Round-robin across topics so a 60-question exam still touches every topic in the chapter.
function pickExam(ch, set) {
  const lists = ch.topics.map(t => spread(ch.items.filter(i => i.set === set && i.topic === t), EXAM_SIZE[ch.n])).filter(l => l.length)
  const ids = new Set()
  for (let round = 0; ids.size < EXAM_SIZE[ch.n] && lists.some(l => l[round]); round++) {
    for (const l of lists) if (l[round] && ids.size < EXAM_SIZE[ch.n]) ids.add(l[round].id)
  }
  return ids
}

export const ITEMS = CHAPTERS.flatMap(ch => {
  const core = pickCore(ch), examA = pickExam(ch, 'A'), examB = pickExam(ch, 'B')
  return ch.items.map(item => ({
    ...item, chapter: ch.n,
    core: core.has(item.id),
    exam: item.set === 'A' ? examA.has(item.id) : item.set === 'B' ? examB.has(item.id) : false,
  }))
})
export const ITEM_BY_ID = Object.fromEntries([...ITEMS, ...FORMAT_SETS.flatMap(set => FORMAT_EXAMS[set])].map(item => [item.id, item]))
export const DRILL = ITEMS.filter(item => item.set === 'drill')
export const CORE = ITEMS.filter(item => item.core)
export const itemsOf = (n, set = 'drill') => ITEMS.filter(item => item.chapter === n && item.set === set)
export const coreOf = n => ITEMS.filter(item => item.chapter === n && item.core)
// Everything that is not core and not on a practice exam: extra repetitions for topics that need them.
export const moreOf = n => ITEMS.filter(item => item.chapter === n && !item.core && !item.exam)
// A and B are 60-question chapter exams. C to G are the five format exams: each copies the teacher's final (40 questions, the same
// number per topic, five points each). They are kept out of ITEMS so they never mix into chapter practice.
export const EXAMS = { A: ITEMS.filter(item => item.exam && item.set === 'A'), B: ITEMS.filter(item => item.exam && item.set === 'B'), ...FORMAT_EXAMS }
// About a minute per question (a minute and a half for the format exams), rounded up to the next 5 minutes.
export const examMinutes = set => Math.ceil(EXAMS[set].length * (isFormat(set) ? 1.5 : 1.1) / 5) * 5

export const CARDS = CHAPTERS.flatMap(ch => ch.cards.map((card, i) => ({ id: `c${ch.n}-card-${i}`, chapter: ch.n, q: card.q, a: card.a })))
export const CARD_IDS = new Set(CARDS.map(card => card.id))

export const CHECKLIST_IDS = new Set(CHAPTERS.flatMap(ch => ch.checklist.map((_, i) => `c${ch.n}-ck-${i}`)))

export const STAGES = ['start', 'sheet', 'visual', ...CHAPTERS.map(ch => stageOf(ch.n)), 'cards', 'examA', 'examB', ...FORMAT_SETS.map(set => `exam${set}`), 'progress']

export const SEARCH = CHAPTERS.flatMap(ch => ch.sections.map(s => ({
  n: ch.n, id: s.id, title: s.title, level: s.level, chapterTitle: ch.title,
  text: `${s.title} ${JSON.stringify(s.body)}`.toLowerCase(),
})))
