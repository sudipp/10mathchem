// Assembles the five format exams (sets C to G, 40 questions each = 200). Every exam walks FORMAT_PLAN in the teacher's order and
// asks the same number of questions per topic; exam k takes the next block of fresh variants from each topic builder.
import { FORMAT_PLAN, FORMAT_SECTIONS, FORMAT_SETS, PLAN_TOTAL } from './formatKit.js'
import { UNIT1 } from './formatBank1.js'
import { UNIT23 } from './formatBank2.js'
import { UNIT45 } from './formatBank3.js'

const BUILDERS = { ...UNIT1, ...UNIT23, ...UNIT45 }
const CHAPTER_OF = Object.fromEntries(FORMAT_SECTIONS.map(([key, , , chapter]) => [key, chapter]))

function build(set, k) {
  const items = []
  for (const [plan, unit, count, topic, source] of FORMAT_PLAN) {
    for (let s = 0; s < count; s++) {
      const id = `f${set}-${String(items.length + 1).padStart(2, '0')}`
      items.push({ ...BUILDERS[plan](k * count + s, id, { topic, source }), set, plan, section: unit, chapter: CHAPTER_OF[unit] })
    }
  }
  if (items.length !== PLAN_TOTAL) throw new Error(`format exam ${set} has ${items.length} questions, expected ${PLAN_TOTAL}`)
  return items
}

export const FORMAT_EXAMS = Object.fromEntries(FORMAT_SETS.map((set, k) => [set, build(set, k)]))
