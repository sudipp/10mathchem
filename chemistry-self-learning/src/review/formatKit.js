// The five format exams (sets C to G). Each one copies the teacher's final: 40 questions, 5 points each (200 points), with the
// same number of questions per topic as "Honors Chemistry 1st Semester Final - Questions & Quantities", and each question
// follows the pattern of the matching problem in "Honors Chemistry - 1st Semester Final Review". Five exams of 40 = 200 questions.

export const FORMAT_SETS = ['C', 'D', 'E', 'F', 'G']
export const isFormat = set => FORMAT_SETS.includes(set)
export const formatNumber = set => FORMAT_SETS.indexOf(set) + 1
export const formatTitle = set => `Format exam ${formatNumber(set)}`
export const POINTS_EACH = 5

// [key, heading, questions, chapter]: the five units of the review, in the order of the exam.
export const FORMAT_SECTIONS = [
  ['u1', 'Unit 1 · Measurement', 13, 1],
  ['u2', 'Unit 2 · Atomic structure, light & nuclear chemistry', 8, 2],
  ['u3', 'Unit 3 · Periodic table & electron configuration', 5, 3],
  ['u4', 'Unit 4 · Lewis structures, VSEPR & nomenclature', 10, 4],
  ['u5', 'Unit 5 · Energy', 4, 5],
]

// [key, unit, questions per exam, topic as the teacher wrote it, review problem number(s)]: the order of the real exam.
export const FORMAT_PLAN = [
  ['sfcount', 'u1', 2, '# of sig figs in a number', 'Review #1'],
  ['round', 'u1', 1, 'Round a # into a given number of sig figs', 'Review #4'],
  ['sfcalc', 'u1', 2, 'Calculate using the rules of sig figs (+, −, ×, ÷)', 'Review #5'],
  ['sciconv', 'u1', 1, 'Convert a # into or out of scientific notation', 'Review #2'],
  ['scicalc', 'u1', 2, 'Calculate #’s in scientific notation (+, −, ×, ÷)', 'Review #5 pattern'],
  ['metric', 'u1', 1, 'Metric conversion', 'Conversions sheet'],
  ['unit', 'u1', 1, 'Unit conversion', 'Conversions sheet'],
  ['density', 'u1', 2, 'Density', 'Review #3'],
  ['percent', 'u1', 1, 'Percent error', 'Review #6'],
  ['atomic', 'u2', 1, 'Atomic structure (chart)', 'Review Unit 2 #1'],
  ['avgmass', 'u2', 1, 'Average atomic mass', 'Review Unit 2 #2'],
  ['nuclear', 'u2', 2, 'Nuclear equations (decay, capture)', 'Review Unit 2 #3'],
  ['halflife', 'u2', 2, 'Half-life calculations', 'Review Unit 2 #4'],
  ['light', 'u2', 2, 'Wavelength / frequency calculations', 'Review Unit 2 #5–7'],
  ['table', 'u3', 1, 'Periodic table (groups, etc.)', 'Review Unit 3 #8'],
  ['trends', 'u3', 2, 'Periodic trends', 'Review Unit 3 #9–12'],
  ['longhand', 'u3', 1, 'Electron configuration (longhand)', 'Review Unit 3 #13'],
  ['shorthand', 'u3', 1, 'Electron configuration (shorthand)', 'Review Unit 3 #14'],
  ['lewis', 'u4', 2, 'Lewis structure / VSEPR', 'Review Unit 4 #15'],
  ['n2f', 'u4', 4, 'Nomenclature (name → formula): covalent, Type I, II, III', 'Review Unit 4 #17'],
  ['f2n', 'u4', 4, 'Nomenclature (formula → name): covalent, Type I, II, III', 'Review Unit 4 #16'],
  ['defs', 'u5', 1, 'Definitions (specific heat, temperature)', 'Review Unit 5 #18'],
  ['specific', 'u5', 1, 'Specific heat calculations', 'Review Unit 5 #19–20'],
  ['calorimetry', 'u5', 1, 'Calorimetry calculations', 'Review Unit 5 #21–22'],
  ['curve', 'u5', 1, 'Heating / cooling curve', 'Review Unit 5 #23–24'],
]

export const PLAN_TOTAL = FORMAT_PLAN.reduce((s, row) => s + row[2], 0) // 40
