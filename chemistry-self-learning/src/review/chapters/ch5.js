// Chapter 5: Energy — specific heat, heating/cooling curves and calorimetry (Unit 5 exam review, Hoyer 2026-27).
import { cards, checklist, sections, teacherFocus } from './ch5-notes.js'
import { items, TOPICS } from './ch5-items.js'

export default {
  n: 5,
  title: 'Energy: Specific Heat, Heating/Cooling Curves & Calorimetry',
  tagline: 'Pick the equation from what is happening: temperature change (mcΔT), phase change (mΔH), or two objects trading heat (qwater = −qmetal).',
  teacherFocus,
  topics: Object.values(TOPICS),
  minutes: { read: 55, practice: 70 },
  sections,
  checklist,
  cards,
  items,
}
