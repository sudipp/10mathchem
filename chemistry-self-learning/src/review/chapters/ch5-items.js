// Chapter 5 practice bank: Unit 5 Exam Review (Q1-21), Specific Heat WS, Calorimetry WS, Heating Cooling Curve WS,
// the worked examples from the notes, the 14 vocabulary terms, and two cumulative-exam pools (A and B).
// Every numeric answer is computed here with the engines in src/energy.js; none is typed by hand.
import { inExam, mc, multi, num, txt } from '../build.js'
import { WATER, calorimetry, minus, show, specificHeat, waterPath, whole } from '../../energy.js'

export const TOPICS = {
  vocab: 'Vocabulary & concepts',
  endo: 'Endothermic/exothermic',
  sh: 'Specific heat q=mcΔT',
  heat: 'Heating curves',
  cool: 'Cooling curves',
  cal: 'Calorimetry',
  pick: 'Choosing the equation, units & rounding',
}
const { vocab: V, endo: EN, sh: SH, heat: HC, cool: CC, cal: CA, pick: PK } = TOPICS
const CU = 'J/g·°C'

// Problem specs recorded as the items are built, so tools/keys-ch5.test.mjs can re-derive every answer independently.
export const SPECS = { sh: [], cal: [], curve: [] }

// ---------- multiple choice: the correct answer is slotted into a rotating position ----------
const POS = [2, 0, 3, 1, 1, 3, 0, 2]
let turn = 0
const Q = (id, topic, prompt, right, wrong, why, o = {}) => {
  const at = POS[turn++ % POS.length]
  const choices = wrong.slice()
  choices.splice(at, 0, right)
  return mc(id, topic, prompt, choices, at, why, o)
}

// ---------- number formatting ----------
const raw = x => minus(String(Number(Number(x).toFixed(4))))
const raw2 = x => minus(Number(Number(x).toFixed(2)).toLocaleString('en-US'))
const places = s => (String(s).split('.')[1] ?? '').length
// A temperature difference shown with the decimal places of the printed temperatures (3.0, not 3).
const dTshow = (x, ...printed) => minus(x.toFixed(Math.max(...printed.map(places))))
const neg = s => (String(s).startsWith('-') || String(s).startsWith('−') ? `(${minus(s)})` : minus(s))
const nums = o => Object.fromEntries(Object.entries(o).map(([a, b]) => [a, Number(b)]))
// Answer text with the class sig-fig rule; a trailing-zero integer also gets scientific notation so the sig figs are clear.
const answerText = (x, sf, unit) => {
  const plain = show(x, sf)
  const ambiguous = /0$/.test(plain) && !plain.includes('.') && Math.abs(x) >= 1000
  return `${plain} ${unit}${ambiguous ? ` (${show(x, sf, true)} ${unit})` : ''}`
}

// ---------- specific heat: q = mcΔT with one unknown ----------
const UNIT = { q: 'J', m: 'g', c: CU, dT: '°C', Tf: '°C' }
const FORM = { q: 'q = mcΔT', c: 'c = q / (mΔT)', m: 'm = q / (cΔT)', dT: 'ΔT = q / (mc)', Tf: 'ΔT = q / (mc), then Tfinal = Tinitial + ΔT' }
export function sh(id, source, prompt, given, find, sf, o = {}) {
  const { topic = SH, sciAnswer, why, hint, pre, signFree } = o
  const k = nums(given)
  const r = specificHeat(k, find)
  const g = Object.fromEntries(Object.entries(given).map(([a, b]) => [a, minus(b)]))
  const dT = given.Ti != null && given.Tf != null && find !== 'Tf' ? dTshow(r.dT, given.Ti, given.Tf) : raw(r.dT)
  const dTtext = given.dT != null ? `${g.dT} °C`
    : given.Ti != null && given.Tf != null ? `Tfinal − Tinitial = ${g.Tf} − ${neg(given.Ti)} = ${dT} °C`
      : '?'
  const known = [`q = ${given.q != null ? `${g.q} J` : '?'}`, `m = ${given.m != null ? `${g.m} g` : '?'}`, `c = ${given.c != null ? `${g.c} ${CU}` : '?'}`, `ΔT = ${dTtext}`].join('   ')
  const body = {
    q: `q = mcΔT = (${g.m})(${g.c})(${dT}) = ${raw(r.value)} J`,
    c: `c = q / (mΔT) = ${g.q} / [(${g.m})(${dT})] = ${raw(r.value)} ${CU}`,
    m: `m = q / (cΔT) = ${g.q} / [(${g.c})(${dT})] = ${raw(r.value)} g`,
    dT: `ΔT = q / (mc) = ${g.q} / [(${g.m})(${g.c})] = ${raw(r.value)} °C`,
    Tf: `ΔT = q / (mc) = ${g.q} / [(${g.m})(${g.c})] = ${raw(r.dT)} °C, so Tfinal = Tinitial + ΔT = ${g.Ti} + (${raw(r.dT)}) = ${raw(r.value)} °C`,
  }[find]
  const answer = sciAnswer ? `${show(r.value, sf)} ${UNIT[find]} (${show(r.value, sf, true)} ${UNIT[find]})` : answerText(r.value, sf, UNIT[find])
  const steps = [...(pre ? [pre] : []), known, `Equation: ${FORM[find]}`, body, `Round to ${sf} significant figures (fewest in the givens): ${answer}`]
  if (find === 'q') steps.push(r.value < 0 ? 'q is negative: heat was released (exothermic).' : 'q is positive: heat was absorbed (endothermic).')
  if (find === 'dT' && r.value < 0) steps.push('ΔT is negative: the sample cooled (heat was released).')
  SPECS.sh.push({ id, given, find, sf, value: r.value })
  return num(id, topic, prompt, r.value, answer, { sf, rel: 0.005, steps, source, ...(signFree && { signFree: true }), ...(why && { why }), ...(hint && { hint }) })
}

// ---------- calorimetry: qwater = −qmetal ----------
const CAL_UNIT = { cm: CU, mm: 'g', mw: 'g', Tf: '°C' }
export function cal(id, source, prompt, g, find, sf, o = {}) {
  const { topic = CA, why, hint } = o
  const k = nums(g)
  const v = calorimetry(k, find).value
  const cw = WATER.liquid
  const mw = find === 'mw' ? v : k.mw, mm = find === 'mm' ? v : k.mm, cm = find === 'cm' ? v : k.cm, Tf = find === 'Tf' ? v : k.Tf
  const dTw = Tf - k.Tw, dTm = Tf - k.Tm
  const qw = mw * cw * dTw, qm = mm * cm * dTm
  const S = { mw: find === 'mw' ? '?' : g.mw, mm: find === 'mm' ? '?' : g.mm, cm: find === 'cm' ? '?' : g.cm }
  const dTwS = find === 'Tf' ? raw(dTw) : dTshow(dTw, g.Tf, g.Tw), dTmS = find === 'Tf' ? raw(dTm) : dTshow(dTm, g.Tf, g.Tm)
  const dTwText = find === 'Tf' ? `Tf − ${g.Tw}` : `${g.Tf} − ${g.Tw} = ${dTwS} °C`
  const dTmText = find === 'Tf' ? `Tf − ${neg(g.Tm)}` : `${g.Tf} − ${neg(g.Tm)} = ${dTmS} °C (negative: the metal cools)`
  const lines = [
    `Water (absorbs heat): m = ${S.mw} g, c = 4.184 ${CU}, ΔT = ${dTwText}`,
    `Metal (releases heat): m = ${S.mm} g, c = ${S.cm} ${CU}, ΔT = ${dTmText}`,
    `qwater = −qmetal, with q = mcΔT on each side and each object's OWN starting temperature`,
  ]
  if (find === 'Tf') {
    const a = mw * cw, b = mm * cm
    lines.push(
      `(${S.mw})(4.184)(Tf − ${g.Tw}) = −(${S.mm})(${S.cm})(Tf − ${neg(g.Tm)})`,
      `${raw(a)} Tf − ${raw(a * k.Tw)} = −${raw(b)} Tf + ${raw(b * k.Tm)}`,
      `${raw(a)} Tf + ${raw(b)} Tf = ${raw(a * k.Tw)} + ${raw(b * k.Tm)}  →  ${raw(a + b)} Tf = ${raw(a * k.Tw + b * k.Tm)}`,
      `Tf = ${raw(a * k.Tw + b * k.Tm)} / ${raw(a + b)} = ${raw(v)} °C`,
    )
  } else if (find === 'cm') {
    lines.push(`Left: (${g.mw})(4.184)(${dTwS}) = ${raw(qw)} J.  Right: −(${g.mm})(c)(${dTmS}) = ${raw(-mm * dTm)}·c`, `c = ${raw(qw)} / ${raw(-mm * dTm)} = ${raw(v)} ${CU}`)
  } else if (find === 'mm') {
    lines.push(`Left: (${g.mw})(4.184)(${dTwS}) = ${raw(qw)} J.  Right: −(m)(${g.cm})(${dTmS}) = ${raw(-cm * dTm)}·m`, `m = ${raw(qw)} / ${raw(-cm * dTm)} = ${raw(v)} g`)
  } else {
    lines.push(`Right: −(${g.mm})(${g.cm})(${dTmS}) = ${raw(-qm)} J.  Left: (m)(4.184)(${dTwS}) = ${raw(cw * dTw)}·m`, `m = ${raw(-qm)} / ${raw(cw * dTw)} = ${raw(v)} g`)
  }
  const answer = answerText(v, sf, CAL_UNIT[find])
  lines.push(`Round to ${sf} significant figures: ${answer}`,
    `Check: qwater = +${raw2(qw)} J and qmetal = −${raw2(Math.abs(qm))} J cancel${find === 'Tf' ? `, and Tf = ${raw(v)} °C lies between ${g.Tw} °C and ${g.Tm} °C` : ''}.`)
  SPECS.cal.push({ id, given: g, find, sf, value: v })
  return num(id, topic, prompt, v, answer, { sf, rel: 0.005, steps: lines, source, ...(why && { why }), ...(hint && { hint }) })
}

// Calorimetry items that ask for two quantities (qwater first, then the unknown).
function calMulti(id, source, prompt, g, find, sf, o = {}) {
  const single = cal(id, source, prompt, g, find, sf, o)
  const k = nums(g)
  const qw = k.mw * WATER.liquid * (k.Tf - k.Tw)
  const parts = [
    { label: 'qwater (J)', type: 'num', value: qw, sf, rel: 0.005, show: answerText(qw, sf, 'J') },
    { label: `${{ cm: 'c of the metal', mm: 'mass of the metal' }[find]} (${CAL_UNIT[find]})`, type: 'num', value: single.value, sf, rel: 0.005, show: single.answer },
  ]
  return multi(id, o.topic ?? CA, prompt, parts, { steps: single.steps, source, ...(o.why && { why: o.why }), ...(o.hint && { hint: o.hint }) })
}

// ---------- heating and cooling curves: round EACH step to a whole joule, then add ----------
// Half-way cases round away from zero (the usual classroom rule); Math.round alone would round −2.5 up to −2.
const rw = x => { const r = Math.round(Math.abs(Number(x.toFixed(6)))); return (x < 0 ? -r : r) || 0 }
const SUBN = '₁₂₃₄₅'
const ROLE = {
  warm: { solid: 'warm ice', liquid: 'warm water', gas: 'warm steam' },
  cool: { solid: 'cool ice', liquid: 'cool water', gas: 'cool steam' },
  melt: 'melt', boil: 'boil', condense: 'condense', freeze: 'freeze',
}
export function curve(id, mt, Ti, Tf, path = {}) {
  const m = Number(mt)
  const r = waterPath(m, Number(Ti), Number(Tf), path)
  const steps = r.steps.map(s => ({ ...s, r: rw(s.q), role: s.dH === undefined ? ROLE[s.kind][s.phase] : ROLE[s.kind] }))
  const total = steps.reduce((a, s) => a + s.r, 0)
  const last = steps.length - 1
  const lines = [`Steps needed (${steps.length}): ${steps.map(s => s.role).join(' → ')}.${path.remark ? ` ${path.remark}` : ''}`]
  steps.forEach((s, i) => {
    const sub = SUBN[i]
    if (s.dH === undefined) {
      const from = i === 0 ? minus(Ti) : String(s.from), to = i === last ? minus(Tf) : String(s.to)
      const exact = Number.isInteger(Number(s.q.toFixed(6))) ? '' : `${raw2(s.q)} → `
      lines.push(`q${sub} = mcΔT = (${mt})(${s.c})(${to} − ${neg(from)}) = ${exact}${whole(s.r)} J`)
    } else {
      const exact = Number.isInteger(Number(s.q.toFixed(6))) ? '' : `${raw2(s.q)} → `
      lines.push(`q${sub} = mΔH${s.kind === 'melt' || s.kind === 'freeze' ? 'fus' : 'vap'} = (${mt})(${s.dH < 0 ? '−' : ''}${Math.abs(s.dH)}) = ${exact}${whole(s.r)} J`)
    }
  })
  lines.push(steps.length === 1
    ? `qtotal = q₁ = ${whole(total)} J`
    : `qtotal = ${steps.map(s => (s.r < 0 ? `(${whole(s.r)})` : whole(s.r))).join(' + ')} = ${whole(total)} J   (each step rounded to a whole number BEFORE adding)`)
  SPECS.curve.push({ id, mt, Ti, Tf, path: { from: path.from, to: path.to }, total, steps: steps.map(s => s.r) })
  return { steps, total, lines }
}
function curveMulti(id, source, prompt, mt, Ti, Tf, o = {}) {
  const { topic = HC, path, why, hint, remark } = o
  const c = curve(id, mt, Ti, Tf, { ...path, remark })
  const parts = [
    ...c.steps.map((s, i) => ({ label: `q${SUBN[i]} ${s.role} (J)`, type: 'num', value: s.r, exact: true, show: `${whole(s.r)} J` })),
    { label: 'qtotal (J)', type: 'num', value: c.total, exact: true, show: `${whole(c.total)} J` },
  ]
  return multi(id, topic, prompt, parts, { steps: c.lines, source, ...(why && { why }), ...(hint && { hint }) })
}
function curveTotal(id, source, prompt, mt, Ti, Tf, o = {}) {
  const { topic = HC, path, why, hint, remark } = o
  const c = curve(id, mt, Ti, Tf, { ...path, remark })
  // ±3 J forgives a student who rounds only the final sum; a wrong constant or a missing step is still rejected.
  return num(id, topic, prompt, c.total, `${whole(c.total)} J`, { rel: Math.min(0.002, 3 / Math.abs(c.total)), steps: c.lines, source, ...(why && { why }), ...(hint && { hint }) })
}
const ICE_AT_ZERO = { from: 'solid', to: 'liquid' }

// ======================================================================================================
// DRILL 1: Unit 5 Exam Review (teacher's printed answer key is reproduced exactly)
// ======================================================================================================
const REVIEW = 'Unit 5 Exam Review'
const SEG = 'On the heating curve of water (temperature vs. energy absorbed) the five numbered segments are: 1 = the first rising segment, 2 = the first flat segment, 3 = the second rising segment, 4 = the second flat segment, 5 = the last rising segment. '
const reviewCurve = [
  Q('c5-rev-01', HC, `${SEG}What physical state is represented at number 1?`, 'Solid (ice)', ['Liquid (water)', 'Gas (steam)', 'A solid–liquid mixture'],
    'Segment 1 is the first rising part, below 0 °C: the ice is just warming up, so it is still a solid.', { source: `${REVIEW} Q1` }),
  Q('c5-rev-02', HC, `${SEG}What physical state is represented at number 3?`, 'Liquid (water)', ['Solid (ice)', 'Gas (steam)', 'A liquid–gas mixture'],
    'Segment 3 is the second rising part, between 0 °C and 100 °C: all of the sample is liquid water warming up.', { source: `${REVIEW} Q2` }),
  Q('c5-rev-03', HC, `${SEG}What physical state is represented at number 5?`, 'Gas (steam)', ['Liquid (water)', 'Solid (ice)', 'A liquid–gas mixture'],
    'Segment 5 is the last rising part, above 100 °C: all of the sample has boiled and the steam is warming up.', { source: `${REVIEW} Q3` }),
  Q('c5-rev-04', HC, `${SEG}What phase change (melting or boiling) is represented by number 2?`, 'Melting (solid → liquid)', ['Boiling (liquid → gas)', 'Freezing (liquid → solid)', 'Condensing (gas → liquid)'],
    'The first flat segment, at 0 °C, is melting: solid becomes liquid while the temperature stays constant.', { source: `${REVIEW} Q4` }),
  Q('c5-rev-05', HC, `${SEG}What phase change (melting or boiling) is represented by number 4?`, 'Boiling (liquid → gas)', ['Melting (solid → liquid)', 'Condensing (gas → liquid)', 'Freezing (liquid → solid)'],
    'The second flat segment, at 100 °C, is boiling: liquid becomes gas while the temperature stays constant.', { source: `${REVIEW} Q5` }),
  Q('c5-rev-06', HC, `${SEG}What equation would you use at numbers 1, 3, and 5?`, 'q = mcΔT', ['q = mΔHfus', 'q = mΔHvap', 'q = mΔT'],
    'Numbers 1, 3 and 5 are the sloped segments where the temperature changes, so use q = mcΔT with the specific heat of that phase.', { source: `${REVIEW} Q6` }),
  Q('c5-rev-07', HC, `${SEG}What equation would you use at number 2?`, 'q = mΔHfus', ['q = mcΔT', 'q = mΔHvap', 'q = mcΔHfus'],
    'Number 2 is melting at constant temperature, so there is no ΔT. Melting uses the heat of fusion: q = mΔHfus.', { source: `${REVIEW} Q7` }),
  Q('c5-rev-08', HC, `${SEG}What equation would you use at number 4?`, 'q = mΔHvap', ['q = mcΔT', 'q = mΔHfus', 'q = mcΔHvap'],
    'Number 4 is boiling at constant temperature. Boiling uses the heat of vaporization: q = mΔHvap.', { source: `${REVIEW} Q8` }),
  Q('c5-rev-09', HC, `${SEG}What numbers on the heating curve represent where kinetic energy is increasing?`, '1, 3, and 5', ['2 and 4', '1, 2, 3, 4, and 5', '1 and 5 only'],
    'Kinetic energy rises when temperature rises: the sloped segments 1, 3 and 5. On the flat segments the temperature (KE) is constant.', { source: `${REVIEW} Q9` }),
  Q('c5-rev-10', HC, `${SEG}What numbers on the heating curve represent where potential energy is increasing?`, '2 and 4', ['1, 3, and 5', '1, 2, 3, 4, and 5', '3 only'],
    'Potential energy rises during the phase changes (flat segments 2 and 4): the energy goes into rearranging the particles, not into speeding them up.', { source: `${REVIEW} Q10` }),
  curveMulti('c5-rev-11', `${REVIEW} Q11`, 'How much heat is required to change a 35.0 gram sample of H₂O at −25.0 °C to 83.0 °C? (Round each step to the nearest whole number: NO sig figs.)', '35.0', '-25.0', '83.0',
    { remark: 'The final temperature is 83.0 °C, below 100 °C, so there is no boiling step.', hint: 'Ice warms to 0 °C, melts, then the liquid warms from 0 °C to 83.0 °C. Three steps.' }),
  curveMulti('c5-rev-12', `${REVIEW} Q12`, 'How much heat is required to change a 94.0 gram sample of H₂O at −13.0 °C to 110.0 °C? (Round each step to the nearest whole number: NO sig figs.)', '94.0', '-13.0', '110.0',
    { remark: 'The path crosses both phase changes, so all five steps are needed.', hint: 'Ice → 0 °C, melt, water → 100 °C, boil, steam → 110.0 °C. All five steps.' }),
  curveMulti('c5-rev-13', `${REVIEW} Q13`, 'How much heat is released from 58.0 grams of H₂O as it cools from 25.0 °C to −32.0 °C? (Round each step to the nearest whole number: NO sig figs. Give each q with its sign.)', '58.0', '25.0', '-32.0',
    { topic: CC, remark: 'Cooling: water cools to 0 °C, freezes, then the ice cools. Every q is negative (heat released).', hint: 'Cooling uses ΔHfus = −334 J/g and a negative ΔT on each sloped step.' }),
]

const reviewSH = [
  sh('c5-rev-14', `${REVIEW} Q14`, 'What is the specific heat of a substance that absorbs 2500 joules of heat when a sample of 100. g of the substance increases in temperature from 10.°C to 70.°C? (Round to the smallest number of sig figs in the givens.)',
    { q: '2500', m: '100.', Ti: '10.', Tf: '70.' }, 'c', 2),
  sh('c5-rev-15', `${REVIEW} Q15`, 'If 200. grams of water is to be heated from 24.°C to 99.°C to make a cup of tea, how much heat must be added? The specific heat of water is 4.184 J/g∙°C. (Round to the smallest number of sig figs in the givens.)',
    { m: '200.', c: '4.184', Ti: '24.', Tf: '99.' }, 'q', 2),
  sh('c5-rev-16', `${REVIEW} Q16`, 'How many grams of silver would require 1200 joules of heat to raise its temperature from 34.°C to 67.°C? (The review sheet says "the specific heat of water is 0.129 J/g∙°C", but 0.129 is the value the key uses for the METAL; use c = 0.129.)',
    { q: '1200', c: '0.129', Ti: '34.', Tf: '67.' }, 'm', 2,
    { why: 'The printed prompt says "water" but the key (280 g) uses 0.129 J/g·°C as the metal\'s specific heat. The class table lists silver at 0.235 J/g·°C, which would give a different answer; on the exam use the value the problem prints.' }),
  sh('c5-rev-17', `${REVIEW} Q17`, 'A 55 g block of copper has an original temperature of 15.°C. What will be the final temperature of this metal if 450 J of heat energy is added? The specific heat of copper is 0.385 J/g∙°C.',
    { q: '450', m: '55', c: '0.385', Ti: '15.' }, 'Tf', 2, { hint: 'Find ΔT first, then ADD it to the starting temperature.' }),
  sh('c5-rev-18', `${REVIEW} Q18`, 'What is the change in temperature of 75 grams of aluminum if it releases 980 Joules of heat? The specific heat of aluminum is 0.903 J/g°C.',
    { q: '-980', m: '75', c: '0.903' }, 'dT', 2, { hint: 'Released heat is NEGATIVE, so q = −980 J.' }),
]

const reviewCal = [
  cal('c5-rev-19', `${REVIEW} Q19`, '73.5 g of metal is heated in boiling water to a temperature of 99.0°C. The metal is then placed in a calorimeter containing 150.0 g of water at a temperature of 25.0°C. The temperature of the water in the calorimeter increased to a final temperature of 28.0°C. What is the specific heat of the metal?',
    { mw: '150.0', Tw: '25.0', Tf: '28.0', mm: '73.5', Tm: '99.0' }, 'cm', 3),
  cal('c5-rev-20', `${REVIEW} Q20`, 'A piece of metal with a specific heat capacity of 0.460 J/g°C at a temperature of 100.0°C is dropped into an insulated container of water. The mass of water is 140.0 g and its temperature before adding the metal is 16.0°C. The final temperature of the water is 17.6°C. What is the mass of the metal?',
    { mw: '140.0', Tw: '16.0', Tf: '17.6', cm: '0.460', Tm: '100.0' }, 'mm', 3),
  cal('c5-rev-21', `${REVIEW} Q21`, 'A 5.00 g piece of metal is heated to 100.0°C, then placed in a beaker containing 20.0 g of water at 10.0°C. The temperature of the water rises to 15.0°C. Calculate the specific heat of the metal.',
    { mw: '20.0', Tw: '10.0', Tf: '15.0', mm: '5.00', Tm: '100.0' }, 'cm', 3),
]

// ======================================================================================================
// DRILL 2: Specific Heat WS (10)
// ======================================================================================================
const WS_SH = 'Specific Heat WS'
const shWorksheet = [
  sh('c5-sh-01', `${WS_SH} #1`, 'Ethanol which has a specific heat of 2.44 (J/g·°C). The temperature of 34.4 g of ethanol increases from 25.0°C to 78.8°C. How much heat was absorbed?',
    { m: '34.4', c: '2.44', Ti: '25.0', Tf: '78.8' }, 'q', 3),
  sh('c5-sh-02', `${WS_SH} #2`, '3.0 grams of Aluminum was heated from 20.0°C to 66.2°C while absorbing 1728 J of heat. What is the specific heat of Aluminum?',
    { q: '1728', m: '3.0', Ti: '20.0', Tf: '66.2' }, 'c', 2,
    { why: 'The mass 3.0 g has only 2 sig figs, so the answer has 2. The value is far from real aluminum (0.903 J/g·°C): the worksheet numbers are made up, so just follow the math.' }),
  sh('c5-sh-03', `${WS_SH} #3`, '5.0 grams of an unknown metal was heated from 25.1°C to 99.8°C and absorbed 241 J of heat. What is the specific heat of the unknown metal?',
    { q: '241', m: '5.0', Ti: '25.1', Tf: '99.8' }, 'c', 2),
  sh('c5-sh-04', `${WS_SH} #4`, 'A beaker of water with a mass of 475 g and a specific heat of 4.184 J/g·°C is placed in the sun and has a change in temperature of 21.3°C. Calculate the total amount of heat a beaker of water would absorb sitting in the sun.',
    { m: '475', c: '4.184', dT: '21.3' }, 'q', 3),
  sh('c5-sh-05', `${WS_SH} #5`, 'How much heat is lost when 411 grams of an unknown metal with a specific heat of 0.2311 J/g·°C cools from 95.8°C to 21.1°C.',
    { m: '411', c: '0.2311', Ti: '95.8', Tf: '21.1' }, 'q', 3,
    { sciAnswer: true, signFree: true, why: 'The metal cools, so ΔT and q are negative (q = −7.10 × 10³ J); "heat lost" asks for the amount, 7.10 × 10³ J. Either sign is accepted here, but always say which you mean. Scientific notation shows all 3 sig figs.' }),
  sh('c5-sh-06', `${WS_SH} #6`, 'How many grams of water would require 2215 Joules of heat to raise its temperature from 34.1°C to 90.6°C? The specific heat of water is 4.184 J/g∙°C.',
    { q: '2215', c: '4.184', Ti: '34.1', Tf: '90.6' }, 'm', 3),
  sh('c5-sh-07', `${WS_SH} #7`, 'A total of 54.0 Joules of heat are absorbed as 58.3 g of lead is heated from 12.0°C to 42.0°C. What is the specific heat of lead?',
    { q: '54.0', m: '58.3', Ti: '12.0', Tf: '42.0' }, 'c', 3,
    { why: 'ΔT is 30.0 °C (not joules). Leading zeros are not significant, so 0.0309 has 3 sig figs.' }),
  sh('c5-sh-08', `${WS_SH} #8`, 'A 97.7 g block of metal has an original temperature of 15.0°C and a specific heat of 0.451 J/g∙°C. What will be the final temperature of this metal if 535 Joules of heat energy are added?',
    { q: '535', m: '97.7', c: '0.451', Ti: '15.0' }, 'Tf', 3, { hint: 'ΔT = q/(mc) first, then Tfinal = Tinitial + ΔT.' }),
  sh('c5-sh-09', `${WS_SH} #9`, 'The specific heat of wood is 2.03 J/g∙°C. How much heat is needed to convert 555 g of wood at −15.0°C to 10.0°C?',
    { m: '555', c: '2.03', Ti: '-15.0', Tf: '10.0' }, 'q', 3, { hint: 'ΔT = 10.0 − (−15.0) = 25.0 °C. Watch the double negative.' }),
  sh('c5-sh-10', `${WS_SH} #10`, 'A 28.3 g coin absorbs 658 J of heat while it increases in temperature from 25.3 to 96.7°C. What is the specific heat of the metal in the coin?',
    { q: '658', m: '28.3', Ti: '25.3', Tf: '96.7' }, 'c', 3),
]

// ======================================================================================================
// DRILL 3: Calorimetry WS (6)
// ======================================================================================================
const WS_CAL = 'Calorimetry WS'
const calWorksheet = [
  cal('c5-cal-01', `${WS_CAL} #1`, '73.5 g of aluminum is heated in boiling water to a temperature of 98.7°C. The aluminum is then placed in a calorimeter containing 1500.0 g of water at a temperature of 25.40°C. The temperature of the water in the calorimeter increases to a final temperature of 28.20°C. What is the specific heat of the aluminum? (Compute it exactly as printed.)',
    { mw: '1500.0', Tw: '25.40', Tf: '28.20', mm: '73.5', Tm: '98.7' }, 'cm', 3,
    { why: 'As printed (1500.0 g of water) the math gives about 3.39 J/g·°C, far from real aluminum (0.903). The Unit 5 version of this problem uses 150.0 g of water, which looks like the intended number (that version gives about 0.339 J/g·°C). Always solve the problem exactly as it is printed.' }),
  calMulti('c5-cal-02', `${WS_CAL} #2 (same numbers as Unit 5 Q20)`, 'A piece of metal with a specific heat capacity of 0.460 J/g°C at a temperature of 100.0°C is dropped into an insulated container of water. The mass of water is 140.0 g and its temperature before adding the metal is 16.0°C. The final temperature of the water is 17.6°C. First find the heat the water absorbs, then find the mass of the metal.',
    { mw: '140.0', Tw: '16.0', Tf: '17.6', cm: '0.460', Tm: '100.0' }, 'mm', 3),
  calMulti('c5-cal-03', `${WS_CAL} #3 (same numbers as Unit 5 Q21)`, 'A 5.00 g piece of metal is heated to 100.0°C, then placed in a beaker containing 20.0 g of water at 10.0°C. The temperature of the water rises to 15.0°C. First find the heat the water absorbs, then calculate the specific heat of the metal.',
    { mw: '20.0', Tw: '10.0', Tf: '15.0', mm: '5.00', Tm: '100.0' }, 'cm', 3),
  cal('c5-cal-04', `${WS_CAL} #4`, 'A sample of cobalt (specific heat of Co = 0.418 J/g˚C) at 200.0˚C is dropped into a calorimeter containing 50.0 grams of water at 21.1˚C. The final temperature of the water/cobalt mixture was 67.1˚C. What was the mass of the sample of cobalt?',
    { mw: '50.0', Tw: '21.1', Tf: '67.1', cm: '0.418', Tm: '200.0' }, 'mm', 3,
    { why: 'The worksheet prints the specific heat as "0..418"; it means 0.418 J/g·°C.' }),
  cal('c5-cal-05', `${WS_CAL} #5`, 'Hot lead with a mass of 200.0 g (specific heat of Pb = 0.129 J/g˚C) at 176.4˚C was dropped into a calorimeter containing an unknown mass of water. The temperature of the water increased from 21.7˚C to 56.4˚C. What mass of water is in the calorimeter?',
    { Tw: '21.7', Tf: '56.4', mm: '200.0', cm: '0.129', Tm: '176.4' }, 'mw', 3),
  cal('c5-cal-06', `${WS_CAL} #6`, 'A 10.8 g sample of graphite (specific heat 0.709 J/g˚C) at 55˚C is dropped into a calorimeter containing 27 grams of water at 24˚C. What is the final temperature of the graphite/water mixture?',
    { mw: '27', Tw: '24', mm: '10.8', cm: '0.709', Tm: '55' }, 'Tf', 2, { hint: 'Expand both sides, collect the Tf terms on one side, then divide.' }),
]

// ======================================================================================================
// DRILL 4: Heating Cooling Curve WS (#5-7) and worked examples from the class notes
// ======================================================================================================
const WS_HC = 'Heating Cooling Curve WS'
const curveWorksheet = [
  curveMulti('c5-hc-05', `${WS_HC} #5`, 'Calculate the energy required to heat 30.0 g of H₂O from 42°C to 125°C. (3 steps, all positive. Round each step to a whole number.)', '30.0', '42', '125',
    { remark: 'Start as liquid, so there is no ice or melting step.' }),
  curveMulti('c5-hc-06', `${WS_HC} #6`, 'Calculate the energy released when cooling 10.0 g of H₂O from 50°C to −23°C. (3 steps, all negative. Round each step to a whole number.)', '10.0', '50', '-23',
    { topic: CC }),
  curveMulti('c5-hc-07', `${WS_HC} #7`, 'How much energy is used to heat 250 g of ice from −15°C to steam at 105°C? (5 steps, all positive. Round each step to a whole number.)', '250', '-15', '105'),
]

const NOTES_SH = 'Notes: Specific Heat'
const NOTES_HC = 'Notes: Heating & Cooling Curves'
const NOTES_CAL = 'Notes: Calorimetry'
const noteExamples = [
  sh('c5-ex-01', `${NOTES_SH} (example)`, 'How much heat is needed to raise the temperature of 25.6 grams of water from 20.0°C to 50.0°C? (C of H₂O = 4.184 J/g°C)',
    { m: '25.6', c: '4.184', Ti: '20.0', Tf: '50.0' }, 'q', 3),
  sh('c5-ex-02', `${NOTES_SH} (example)`, 'Calculate the specific heat of a 152 gram unknown substance that absorbs 725 Joules of heat. The temperature changes from 32.0°C to 45.0°C.',
    { q: '725', m: '152', Ti: '32.0', Tf: '45.0' }, 'c', 3),
  sh('c5-ex-03', `${NOTES_SH} (example)`, 'How many Joules of heat are released when 15.0 grams of water are cooled from 55.0°C to 23.0°C? (C of H₂O = 4.184 J/g°C) Give q with its sign.',
    { m: '15.0', c: '4.184', Ti: '55.0', Tf: '23.0' }, 'q', 3, { why: 'q is negative because the water releases heat; "released" in the question asks for the amount, 2010 J, but the signed q is −2010 J.' }),
  sh('c5-ex-04', `${NOTES_CAL} (review example)`, 'How much heat is needed to raise the temperature of 50.0 grams of iron from 30.0°C to 80.0°C? (C of iron = 0.45 J/g°C)',
    { m: '50.0', c: '0.45', Ti: '30.0', Tf: '80.0' }, 'q', 2, { why: 'The specific heat 0.45 has only 2 sig figs, so the answer is rounded to 2: 1100 J.' }),
  curveMulti('c5-ex-05', `${NOTES_HC} (example)`, 'How much energy is required to melt 12.5 grams of ice at −10.0°C to water at 0.0°C?', '12.5', '-10.0', '0.0',
    { path: ICE_AT_ZERO, remark: 'The final state is liquid water at 0 °C: warm the ice, then melt it. No water-warming step.' }),
  curveMulti('c5-ex-06', `${NOTES_HC} (example)`, 'How much energy is required to melt 25.0 grams of ice at −25.0°C to water at 95.0°C?', '25.0', '-25.0', '95.0',
    { remark: '95.0 °C is below the boiling point, so there is no boiling step.' }),
  cal('c5-ex-07', `${NOTES_CAL} (example)`, '75 grams of lead (clead = 0.130 J/g°C) at 435°C is placed in 125 grams of water (cwater = 4.184 J/g°C) at 23°C. What is the final temperature of the mixture?',
    { mw: '125', Tw: '23', mm: '75', cm: '0.130', Tm: '435' }, 'Tf', 2),
  cal('c5-ex-08', `${NOTES_CAL} (example)`, '68 g of a metal is heated to a temperature of 125.0°C and placed in 145 g of water at a temperature of 25.0°C. The final temperature of the water in the calorimeter increased to 28.0°C. What is the specific heat of the metal?',
    { mw: '145', Tw: '25.0', Tf: '28.0', mm: '68', Tm: '125.0' }, 'cm', 2),
]

// ======================================================================================================
// DRILL 5: vocabulary (every term on the Unit 5 review), class wording
// ======================================================================================================
const VOCAB_SRC = 'Unit 5 Exam Review: vocabulary'
const vocab = [
  txt('c5-voc-01', V, 'Name the term: "the branch of physical science that deals with heat and other forms of energy."', ['thermodynamics'], { answer: 'Thermodynamics', source: VOCAB_SRC,
    steps: ['Thermodynamics: the branch of physical science that deals with heat and other forms of energy.'] }),
  Q('c5-voc-02', V, 'Which statement is the class definition of THERMAL ENERGY?', 'The total of all the kinetic and potential energy within the particles of a substance',
    ['A measure of the kinetic energy of the particles within a substance', 'The flow of thermal energy from one object to another', 'The energy required to raise 1 g of a substance by 1 °C'],
    'Thermal energy counts BOTH the kinetic and the potential energy of all the particles. The other choices are temperature, heat and specific heat.', { source: VOCAB_SRC }),
  txt('c5-voc-03', V, 'Name the term: "a measure of the kinetic energy of the particles within a substance."', ['temperature'], { answer: 'Temperature', source: VOCAB_SRC,
    steps: ['Temperature: a measure of the kinetic energy of the particles within a substance. It is measured with a thermometer in °F, °C or K.'] }),
  Q('c5-voc-04', V, 'Which statement is the class definition of HEAT?', 'The flow (transfer) of thermal energy from one object to another, always from warmer to cooler',
    ['The total of all the kinetic and potential energy within a substance', 'A measure of the kinetic energy of the particles', 'The energy stored in the chemical bonds of a system'],
    'Heat is energy in motion: it flows from the warmer object to the cooler one, measured in joules or calories. It is not the same as temperature or thermal energy.', { source: VOCAB_SRC }),
  txt('c5-voc-05', V, 'Name the term: "the energy required to raise the temperature of one gram of a substance by one °C" (units J/g·°C).', ['specific heat', 'specific heat capacity'], { answer: 'Specific heat', source: VOCAB_SRC,
    steps: ['Specific heat: the amount of energy required to raise the temperature of one gram of a substance by one degree Celsius. Units: J/g·°C.'] }),
  Q('c5-voc-06', V, 'Hot metal is dropped into water in a coffee-cup calorimeter. If the metal is the SYSTEM, what are the SURROUNDINGS?', 'The water (and anything else that exchanges energy with the metal)',
    ['The metal itself', 'The thermometer reading', 'The heat that flows between them'],
    'The system is the object you are studying (the metal). The surroundings are everything else that exchanges energy with it, here the water in the calorimeter.', { source: VOCAB_SRC }),
  txt('c5-voc-07', V, 'Name the term: "a measurement of the heat transfer (flow of energy) between two objects, made with a calorimeter."', ['calorimetry'], { answer: 'Calorimetry', source: VOCAB_SRC,
    steps: ['Calorimetry: a measurement of heat transfer (flow of energy) between two objects. In high school we use a coffee-cup calorimeter.'] }),
  Q('c5-voc-08', V, 'A HEATING CURVE is a graph of…', 'temperature vs. the energy absorbed',
    ['temperature vs. the energy released', 'specific heat vs. temperature', 'mass vs. the energy absorbed'],
    'Heating curve: temperature plotted against the amount of energy ABSORBED. A cooling curve plots temperature against energy RELEASED.', { source: VOCAB_SRC }),
  txt('c5-voc-09', V, 'Name the term: "a graph showing the temperature of a substance plotted against the amount of energy that was released."', ['cooling curve'], { answer: 'Cooling curve', source: VOCAB_SRC,
    steps: ['Cooling curve: temperature of a substance plotted against the amount of energy released.'] }),
  Q('c5-voc-10', V, 'Which statement defines the HEAT OF FUSION (ΔHfus)?', 'The amount of heat needed to melt or freeze a substance',
    ['The amount of heat needed to boil or condense a substance', 'The heat needed to raise 1 g of a substance by 1 °C', 'The heat that flows from a warm object to a cool one'],
    'Fusion = melting/freezing (334 J/g for water). Vaporization = boiling/condensing (2260 J/g). Do not swap them.', { source: VOCAB_SRC }),
  txt('c5-voc-11', V, 'Name the term (the name or the symbol ΔHvap is fine): "the amount of heat needed to boil or condense a substance."', ['heat of vaporization', 'ΔHvap', 'enthalpy of vaporization', 'heat of vaporisation'], { answer: 'Heat of vaporization (ΔHvap)', source: VOCAB_SRC,
    steps: ['Heat of vaporization (ΔHvap): the amount of heat needed to boil or condense a substance; 2260 J/g for water (+ when boiling, − when condensing).'] }),
  Q('c5-voc-12', EN, 'Which statement defines ENDOTHERMIC?', 'Energy/heat ENTERS the system, q is positive, and chemical potential energy increases',
    ['Energy/heat EXITS the system, q is negative, and potential energy decreases', 'Energy/heat ENTERS the system, q is negative, and potential energy decreases', 'Energy/heat EXITS the system, q is positive, and kinetic energy increases'],
    'Endothermic = energy ENters (think "in"). q is positive and potential energy goes up. Melting and boiling are endothermic.', { source: VOCAB_SRC }),
  txt('c5-voc-13', EN, 'Name the term: "a change in which energy/heat EXITS the chemical system, q is negative, and potential energy decreases."', ['exothermic'], { answer: 'Exothermic', source: VOCAB_SRC,
    steps: ['Exothermic: energy/heat EXITS the system (q is negative) and chemical potential energy decreases. Freezing and condensing are exothermic.'] }),
  Q('c5-voc-14', V, 'What is the LAW OF CONSERVATION OF ENERGY?', 'During physical and chemical processes energy may change form, but it is never created or destroyed',
    ['Energy is created whenever a reaction releases heat', 'Energy is destroyed whenever heat flows from warm to cool', 'The total temperature of the system never changes'],
    'Energy only changes form (chemical → kinetic + heat, electrical → light + heat). If the system gains energy, the surroundings lose the same amount.', { source: VOCAB_SRC }),
  Q('c5-voc-15', V, 'What is ABSOLUTE ZERO?', '0 K, the temperature at which particles stop moving',
    ['0 °C, the temperature at which water freezes', '0 °F, the coldest temperature in a freezer', '−100 °C, the temperature at which gases liquefy'],
    'Absolute zero is 0 K. Particle motion (kinetic energy) stops there, so nothing can be colder.', { source: VOCAB_SRC }),
]

// ======================================================================================================
// DRILL 6: extra concept and skill practice (conservation, signs, curves, calorimetry logic, rounding, units)
// ======================================================================================================
const concept = [
  Q('c5-d-01', V, 'Which statement about heat and temperature is correct?', 'Heat is energy that flows from a warmer object to a cooler one; temperature measures the kinetic energy of the particles',
    ['Heat and temperature are two names for the same quantity', 'Temperature is the total energy of all the particles; heat is the energy of one particle', 'Heat flows from a cooler object to a warmer one until their temperatures are different'],
    'Heat is the transfer of energy; temperature measures particle kinetic energy. Heat flows warmer → cooler until the temperatures are equal.'),
  Q('c5-d-02', EN, 'A system absorbs 640 J of heat from its surroundings. Which statement is correct?', 'The process is endothermic and q = +640 J',
    ['The process is exothermic and q = +640 J', 'The process is endothermic and q = −640 J', 'The process is exothermic and q = −640 J'],
    'Energy ENTERS the system: endothermic, and q is positive from the system\'s point of view.'),
  Q('c5-d-03', EN, 'Ice melts in your hand. Taking the ice as the system, which statement is correct?', 'Heat flows from your hand to the ice; q of the ice is positive (endothermic)',
    ['Cold flows from the ice to your hand; q of the ice is negative', 'Heat flows from the ice to your hand; q of the ice is negative (exothermic)', 'Heat flows from your hand to the ice; q of the ice is negative (exothermic)'],
    'Heat always flows warmer → cooler. Your warm hand loses heat, the ice gains it (q > 0, endothermic). "Cold" does not flow.'),
  Q('c5-d-04', EN, 'Liquid water freezes in an ice tray. For the water, the process is…', 'Exothermic: heat leaves the water, q is negative, potential energy decreases',
    ['Endothermic: heat enters the water, q is positive, potential energy increases', 'Exothermic: heat leaves the water, q is negative, kinetic energy increases', 'Endothermic: heat leaves the water, q is negative, potential energy decreases'],
    'Freezing releases heat (q = mΔHfus with ΔHfus = −334 J/g). The molecules settle into a lower-potential-energy arrangement.'),
  Q('c5-d-05', SH, 'Equal masses of aluminum (c = 0.903 J/g·°C) and copper (c = 0.385 J/g·°C) absorb the same amount of heat. Which statement is correct?', 'The copper warms more because it has the smaller specific heat',
    ['The aluminum warms more because it has the larger specific heat', 'They warm by the same amount because the mass and heat are equal', 'The aluminum warms more because it needs less energy per gram per °C'],
    'ΔT = q/(mc). With q and m equal, the smaller c gives the larger ΔT. Copper heats up faster; aluminum takes longer to reach a given temperature.'),
  Q('c5-d-06', SH, 'What does a specific heat of 4.184 J/g·°C for liquid water tell you?', '4.184 J of energy raises the temperature of 1 g of water by 1 °C',
    ['1 g of water always holds exactly 4.184 J of heat', '4.184 J of energy raises the temperature of 1 g of water by 4.184 °C', 'Water must absorb 4.184 J to melt each gram'],
    'Specific heat is energy per gram per degree: J/g·°C. The 334 J/g value (not 4.184) is the one for melting.'),
  Q('c5-d-07', PK, 'You are asked for the heat needed to melt 50.0 g of ice that is already at 0 °C. Which equation do you use?', 'q = mΔHfus',
    ['q = mcΔT with c = 2.08 J/g·°C', 'q = mΔHvap', 'q = mcΔT with c = 4.184 J/g·°C'],
    'Melting happens at constant temperature, so ΔT = 0 and mcΔT would give 0. A phase change uses q = mΔH; melting uses the heat of fusion.'),
  Q('c5-d-08', HC, 'A student finds the heat to melt ice at 0 °C with q = mcΔT and gets 0 J because ΔT = 0. What is the mistake?', 'Melting happens at constant temperature, so use q = mΔHfus; ΔT = 0 does not mean no heat is absorbed',
    ['The student should have used the specific heat of liquid water', 'The student should have used ΔT = Tinitial − Tfinal', 'Ice does not absorb any heat when it melts'],
    'On a flat segment the energy goes into potential energy, not temperature, so mcΔT is the wrong tool. Use q = mΔHfus (melting) or q = mΔHvap (boiling).'),
  Q('c5-d-09', HC, 'For equal masses heated at a steady rate, why is segment 4 (boiling) much longer than segment 2 (melting)?', `ΔHvap (2260 J/g) is about ${(WATER.vap / WATER.fus).toFixed(1)} times ΔHfus (334 J/g), so boiling absorbs far more energy`,
    ['Steam has a larger specific heat than ice', 'The temperature rises faster during boiling', 'Segment 4 also includes warming the steam'],
    `A plateau's length is proportional to the energy absorbed there. q4 = mΔHvap is ${(WATER.vap / WATER.fus).toFixed(1)} times q2 = mΔHfus for the same mass.`),
  Q('c5-d-10', HC, 'Which SLOPED segment of the water heating curve is the least steep (needs the most energy per gram per °C)?', 'Segment 3: liquid water, c = 4.184 J/g·°C',
    ['Segment 1: ice, c = 2.08 J/g·°C', 'Segment 5: steam, c = 2.04 J/g·°C', 'All three sloped segments are equally steep'],
    'Temperature rise per joule is 1/(mc). Liquid water has the largest c, so it warms the most slowly and its segment is the least steep.'),
  Q('c5-d-11', HC, 'How many separate q calculations are needed to warm liquid water at 20.0 °C to steam at 110.0 °C?', '3 (warm the water to 100 °C, boil, warm the steam)',
    ['5 (all five steps)', '2 (boil, warm the steam)', '4 (melt, warm the water, boil, warm the steam)'],
    'Only the segments you cross count. Starting as liquid skips the ice and melting steps: q3 (water to 100 °C), q4 (boil), q5 (steam to 110 °C).'),
  Q('c5-d-12', HC, 'During the boiling plateau (segment 4) the temperature stays constant. What happens to the energy the water absorbs?', 'It increases potential energy as the molecules move apart; kinetic energy stays the same',
    ['It increases kinetic energy, so the molecules move faster', 'It disappears, because the temperature does not change', 'It is released to the surroundings'],
    'Constant temperature means constant average kinetic energy. The added energy goes into potential energy as the molecules separate to form a gas.'),
  Q('c5-d-13', CC, 'Steam at 100 °C condenses to liquid water at 100 °C. For this step, q is…', 'negative: q = m(−2260 J/g), heat is released',
    ['positive: q = m(+2260 J/g), heat is absorbed', 'negative: q = m(−334 J/g), heat is released', 'zero, because the temperature does not change'],
    'Condensing is the reverse of boiling, so ΔHvap is −2260 J/g. Phase changes at constant temperature still exchange energy.'),
  Q('c5-d-14', CC, 'Starting from steam, in which order does water pass through the segments of a cooling curve?', 'Cool the steam → condense → cool the liquid → freeze → cool the ice',
    ['Cool the steam → freeze → cool the liquid → condense → cool the ice', 'Cool the steam → condense → freeze → cool the liquid → cool the ice', 'Cool the ice → freeze → cool the liquid → condense → cool the steam'],
    'Gas → liquid happens at 100 °C and liquid → solid at 0 °C, in that order as the temperature falls. KE and PE both decrease along the way.'),
  Q('c5-d-15', CA, 'A hot metal is dropped into cool water in an insulated calorimeter. Which statement about the q values is correct?', 'qmetal is negative, qwater is positive, and qwater = −qmetal',
    ['qmetal is positive, qwater is negative, and qwater = −qmetal', 'Both are positive, so qwater = qmetal', 'Both are negative, so qwater = qmetal'],
    'The metal releases heat (negative) and the water absorbs exactly that much (positive). The minus sign makes the two sides equal.'),
  Q('c5-d-16', CA, 'Hot metal at 100.0 °C is dropped into water at 20.0 °C in an insulated calorimeter (no heat lost). Which final temperature is IMPOSSIBLE?', '12.0 °C',
    ['45.0 °C', '28.0 °C', '21.5 °C'],
    'Tfinal must lie between the two starting temperatures (20.0 °C and 100.0 °C). 12.0 °C is below the water\'s start, so it is impossible.'),
  Q('c5-d-17', CA, 'Why does the calorimetry equation have a minus sign: qwater = −qmetal?', 'The metal releases exactly the heat the water absorbs, so the two q values have opposite signs',
    ['The water has a negative mass', 'The final temperature is below zero', 'The specific heat of the metal is negative'],
    'The sign tracks direction: the metal loses heat (q < 0), the water gains it (q > 0), and the amounts are equal when no heat escapes.'),
  Q('c5-d-18', CA, 'Equal masses of hot metal and cool water are mixed and the final temperature is much closer to the water\'s starting temperature. Why?', 'Water has the larger specific heat, so it changes temperature less for the same heat',
    ['Water has the smaller specific heat, so it absorbs heat more easily', 'Heat flowed from the water into the metal', 'The calorimeter lost heat to the room'],
    'Tfinal is a weighted average, weighted by mc. The object with the larger mc (here the water) barely changes temperature.'),
  Q('c5-d-19', PK, 'A heating-curve problem has steps of 1820 J, 11690 J and 12154.52 J. Which total follows the teacher\'s rounding rule?', '25,665 J (round each step to a whole number, then add)',
    ['25,664.52 J (keep the decimals)', '2.6 × 10⁴ J (2 sig figs)', '25,660 J (4 sig figs)'],
    'Curve problems: "round to the nearest whole number, NO sig figs". 1820 + 11,690 + 12,155 = 25,665 J.'),
  Q('c5-d-20', PK, 'A problem heats 200. g of water from 24.°C to 99.°C with c = 4.184 J/g·°C (unrounded q = 62,760 J). Which answer has the right sig figs?', '63,000 J',
    ['62,760 J', '62,800 J', '62,760.0 J'],
    'Specific-heat problems use the fewest sig figs in the givens: 24.°C and 99.°C have 2, so the answer has 2 sig figs: 6.3 × 10⁴ = 63,000 J.'),
  Q('c5-d-21', PK, 'Which set of units makes q = mcΔT come out in joules?', 'm in g, c in J/g·°C, ΔT in °C',
    ['m in kg, c in J/g·°C, ΔT in °C', 'm in g, c in kJ/g·°C, ΔT in °C', 'm in g, c in J/kg·°C, ΔT in °C'],
    'The grams cancel, the °C cancel, and joules are left. Using kg or kJ without converting is off by a factor of 1000.'),
  Q('c5-d-22', PK, 'A problem gives q, m, c and the initial temperature and asks for the FINAL temperature. What are the steps?', 'ΔT = q/(mc), then Tfinal = Tinitial + ΔT',
    ['Tfinal = q/(mc)', 'ΔT = mc/q, then Tfinal = Tinitial − ΔT', 'Tfinal = q × m × c'],
    'q/(mc) gives the CHANGE in temperature. You must add it to the starting temperature to get the final temperature.'),
  Q('c5-d-23', PK, 'A calculation gives q = 25,665 J. In kilojoules this is…', '25.665 kJ',
    ['25,665,000 kJ', '2.5665 kJ', '25.665 J'],
    '1 kJ = 1000 J, so divide the joules by 1000. Teacher answers for Chapter 5 problems are in J unless a problem asks otherwise.'),
  curveTotal('c5-d-24', 'Practice', 'How much heat is needed to melt 10.0 g of ice that is already at 0 °C (to water at 0 °C)?', '10.0', '0', '0',
    { path: ICE_AT_ZERO, why: 'Only the flat melting segment is involved: q = mΔHfus = (10.0)(334) = 3340 J.' }),
  curveTotal('c5-d-25', 'Practice', 'How much heat is needed to boil 15.0 g of water that is already at 100.0 °C into steam at 100.0 °C?', '15.0', '100.0', '100.0',
    { path: { from: 'liquid', to: 'gas' } }),
  curveTotal('c5-d-26', 'Practice', 'How much heat is released when 20.0 g of steam at 100.0 °C condenses to liquid water at 100.0 °C? (Give the sign.)', '20.0', '100.0', '100.0',
    { topic: CC, path: { from: 'gas', to: 'liquid' } }),
  curveTotal('c5-d-27', 'Practice', 'How much heat is needed to warm 40.0 g of ice from −30.0 °C to −5.0 °C? (The ice does not melt.)', '40.0', '-30.0', '-5.0',
    { path: { from: 'solid', to: 'solid' }, why: 'The ice never reaches 0 °C, so there is only one step: q = mcΔT with c of ice = 2.08 J/g·°C.' }),
  curveMulti('c5-d-28', 'Practice', 'How much heat is released when 40.0 g of liquid water at 30.0 °C is cooled and frozen to ice at 0.0 °C? (Round each step; give each q with its sign.)', '40.0', '30.0', '0.0',
    { topic: CC, path: { from: 'liquid', to: 'solid' }, remark: 'The final state is ice at 0 °C: cool the water to 0 °C, then freeze it. There is no ice-cooling step.' }),
]

const drill = [...reviewCurve, ...reviewSH, ...reviewCal, ...shWorksheet, ...calWorksheet, ...curveWorksheet, ...noteExamples, ...vocab, ...concept]

// ======================================================================================================
// CUMULATIVE EXAM POOL A (different questions from the drill and from pool B)
// ======================================================================================================
const setA = inExam('A',
  Q('c5-a-01', V, 'Which statement correctly separates temperature from thermal energy?', 'Temperature measures the kinetic energy of the particles; thermal energy is the total of ALL their kinetic and potential energy',
    ['Temperature is the total of all kinetic and potential energy; thermal energy measures particle kinetic energy', 'Temperature and thermal energy both measure only potential energy', 'Temperature measures the flow of energy; thermal energy measures particle speed'],
    'Temperature ↔ kinetic energy of the particles. Thermal energy ↔ total kinetic + potential energy. Heat is the flow of thermal energy.'),
  Q('c5-a-02', EN, 'Water vapor condenses on a cold glass. Taking the water vapor as the system, which statement is correct?', 'Exothermic: q is negative and potential energy decreases',
    ['Endothermic: q is positive and potential energy increases', 'Exothermic: q is positive and potential energy decreases', 'Endothermic: q is negative and kinetic energy decreases'],
    'Condensing releases heat (ΔHvap is negative for this direction), so the process is exothermic. The glass (surroundings) warms slightly.'),
  curveMulti('c5-a-03', 'Cumulative pool A', 'How much energy is needed to change 40.0 g of ice at −18.0 °C into liquid water at 0.0 °C? (Round each step to a whole number.)', '40.0', '-18.0', '0.0',
    { path: ICE_AT_ZERO, remark: 'Final state: liquid water at 0 °C, so warm the ice and melt it. Do not add a water-warming step.' }),
  curveTotal('c5-a-04', 'Cumulative pool A', 'How much heat is required to change 20.0 g of ice at −15.0 °C into steam at 120.0 °C? (Round each step to a whole number; give the total.)', '20.0', '-15.0', '120.0',
    { hint: 'All five steps: warm ice, melt, warm water, boil, warm steam.' }),
  curveMulti('c5-a-05', 'Cumulative pool A', 'How much heat is released when 30.0 g of steam at 130.0 °C cools to liquid water at 60.0 °C? (Round each step to a whole number; give each q with its sign.)', '30.0', '130.0', '60.0',
    { topic: CC, remark: 'Steam cools to 100 °C, condenses, then the liquid cools to 60.0 °C. The water never reaches 0 °C, so there is no freezing.' }),
  sh('c5-a-06', 'Cumulative pool A', 'How much heat is absorbed by an 85.0 g block of copper (c = 0.385 J/g·°C) as it warms from 22.0 °C to 78.0 °C?',
    { m: '85.0', c: '0.385', Ti: '22.0', Tf: '78.0' }, 'q', 3),
  sh('c5-a-07', 'Cumulative pool A', 'A 63.4 g sample of an unknown metal absorbs 1280 J as it warms from 18.5 °C to 47.2 °C. What is its specific heat?',
    { q: '1280', m: '63.4', Ti: '18.5', Tf: '47.2' }, 'c', 3),
  sh('c5-a-08', 'Cumulative pool A', 'How many grams of ethanol (c = 2.42 J/g·°C) must absorb 3350 J to warm from 20.0 °C to 65.0 °C?',
    { q: '3350', c: '2.42', Ti: '20.0', Tf: '65.0' }, 'm', 3),
  sh('c5-a-09', 'Cumulative pool A', 'A 120. g sample of liquid water at 60.0 °C releases 5.25 kJ of heat. What is its final temperature? (c = 4.184 J/g·°C)',
    { q: '-5250', m: '120.', c: '4.184', Ti: '60.0' }, 'Tf', 3, { pre: '5.25 kJ = 5250 J. The water RELEASES heat, so q = −5250 J (negative).', hint: 'Convert kJ to J first, and make q negative.' }),
  cal('c5-a-10', 'Cumulative pool A', '50.0 g of aluminum (c = 0.903 J/g·°C) at 95.0 °C is dropped into 200.0 g of water at 20.0 °C in an insulated calorimeter. What is the final temperature?',
    { mw: '200.0', Tw: '20.0', mm: '50.0', cm: '0.903', Tm: '95.0' }, 'Tf', 3),
  cal('c5-a-11', 'Cumulative pool A', '45.0 g of a metal is heated to 100.0 °C and dropped into 120.0 g of water at 22.0 °C. The water warms to a final temperature of 25.0 °C. What is the specific heat of the metal?',
    { mw: '120.0', Tw: '22.0', Tf: '25.0', mm: '45.0', Tm: '100.0' }, 'cm', 3),
  Q('c5-a-12', CA, 'A hot metal (initial temperature Tm) is dropped into cool water (initial temperature Tw) and they reach Tf. Which setup is correct?', '(mw)(cw)(Tf − Tw) = −(mm)(cm)(Tf − Tm)',
    ['(mw)(cw)(Tf − Tw) = (mm)(cm)(Tf − Tm)', '(mw)(cw)(Tw − Tf) = −(mm)(cm)(Tf − Tm)', '(mw)(cw)(Tf − Tm) = −(mm)(cm)(Tf − Tw)'],
    'Each object uses ΔT = Tf − its OWN initial temperature, and qwater = −qmetal. Mixing up the starting temperatures is a common error.'),
  Q('c5-a-13', HC, 'During segment 2 of the heating curve of water (the first flat segment), which statement is true?', 'Solid and liquid are both present, the temperature is constant, and potential energy increases',
    ['Only liquid is present and kinetic energy increases', 'Only solid is present and the temperature is rising', 'The sample is boiling and potential energy increases'],
    'Segment 2 is melting at 0 °C: a mixture of ice and water, constant temperature (constant KE), with the energy raising PE.'),
  Q('c5-a-14', PK, 'Which choice correctly matches each problem type with its rounding rule?', 'Heating/cooling curve: nearest whole joule for each step; specific heat and calorimetry: fewest sig figs in the givens',
    ['Heating/cooling curve: fewest sig figs; specific heat and calorimetry: nearest whole number', 'Both types: nearest whole number', 'Both types: fewest sig figs in the givens'],
    'Teacher: curves say "NO sig figs, round each step to a whole number"; specific heat and calorimetry say "round to the smallest number of sig figs in the given".'),
  txt('c5-a-15', V, 'Name the term (the name or the symbol ΔHfus is fine): "the amount of heat needed to melt or freeze a substance."', ['heat of fusion', 'ΔHfus', 'enthalpy of fusion'], { answer: 'Heat of fusion (ΔHfus)', source: 'Unit 5 Exam Review: vocabulary',
    steps: ['Heat of fusion (ΔHfus): the amount of heat needed to melt or freeze a substance; 334 J/g for water (+ melting, − freezing).'] }),
  sh('c5-a-16', 'Cumulative pool A', 'A 2.50 kg sample of liquid water is warmed from 20.0 °C to 30.0 °C. How much heat does it absorb? (c = 4.184 J/g·°C)',
    { m: '2500', c: '4.184', Ti: '20.0', Tf: '30.0' }, 'q', 3, { topic: PK, pre: '2.50 kg = 2500 g. The specific heat is per GRAM, so convert the mass first.', hint: 'Convert kg to g before using q = mcΔT.' }),
)

// ======================================================================================================
// CUMULATIVE EXAM POOL B
// ======================================================================================================
const setB = inExam('B',
  Q('c5-b-01', V, 'Which statement correctly defines SPECIFIC HEAT?', 'The energy needed to raise the temperature of ONE gram of a substance by ONE °C',
    ['The energy needed to raise the temperature of a whole object by one °C', 'The total kinetic and potential energy of a substance', 'The heat needed to melt one gram of a substance'],
    'Specific heat is per gram per °C (J/g·°C). Melting one gram uses the heat of fusion, a different quantity.'),
  Q('c5-b-02', EN, 'A system has q = −450 J. Which statement is correct?', 'The system releases 450 J to its surroundings; the process is exothermic',
    ['The system absorbs 450 J from its surroundings; the process is endothermic', 'The system releases 450 J, so the process is endothermic', 'The surroundings release 450 J to the system, so the process is exothermic'],
    'A negative q means energy EXITS the system: exothermic. The surroundings gain the 450 J.'),
  curveMulti('c5-b-03', 'Cumulative pool B', 'How much heat is needed to change 18.0 g of ice at −30.0 °C into liquid water at 40.0 °C? (Round each step to a whole number.)', '18.0', '-30.0', '40.0',
    { remark: '40.0 °C is below the boiling point, so there is no boiling step.' }),
  curveTotal('c5-b-04', 'Cumulative pool B', 'How much heat is needed to change 60.0 g of liquid water at 15.0 °C into steam at 105.0 °C? (Round each step to a whole number; give the total.)', '60.0', '15.0', '105.0',
    { remark: 'Start as liquid: warm the water to 100 °C, boil it, warm the steam to 105.0 °C.' }),
  curveTotal('c5-b-05', 'Cumulative pool B', 'How much heat is released when 25.0 g of liquid water at 80.0 °C cools and freezes to ice at −10.0 °C? (Round each step to a whole number; give the total with its sign.)', '25.0', '80.0', '-10.0',
    { topic: CC }),
  curveTotal('c5-b-06', 'Cumulative pool B', 'How much heat is released when 75.0 g of liquid water at 0 °C freezes into ice at 0 °C? (Give the sign.)', '75.0', '0', '0',
    { topic: CC, path: { from: 'liquid', to: 'solid' }, why: 'Only the flat freezing segment is involved: q = mΔHfus = (75.0)(−334) = −25,050 J.' }),
  sh('c5-b-07', 'Cumulative pool B', 'How much heat is needed to warm a 250. g iron skillet (c = 0.449 J/g·°C) from 25.0 °C to 65.0 °C?',
    { m: '250.', c: '0.449', Ti: '25.0', Tf: '65.0' }, 'q', 3),
  sh('c5-b-08', 'Cumulative pool B', 'A 35.0 g piece of silver (c = 0.235 J/g·°C) absorbs 410. J of heat. What is its change in temperature?',
    { q: '410.', m: '35.0', c: '0.235' }, 'dT', 3),
  sh('c5-b-09', 'Cumulative pool B', 'A 58.2 g sample of an unknown metal releases 1650 J of heat as it cools from 85.0 °C to 31.4 °C. What is its specific heat?',
    { q: '-1650', m: '58.2', Ti: '85.0', Tf: '31.4' }, 'c', 3, { hint: 'Heat is RELEASED, so q = −1650 J; ΔT is negative too, so c comes out positive.' }),
  cal('c5-b-10', 'Cumulative pool B', 'A piece of copper (c = 0.385 J/g·°C) at 98.0 °C is dropped into 100.0 g of water at 20.0 °C. The final temperature is 23.5 °C. What is the mass of the copper?',
    { mw: '100.0', Tw: '20.0', Tf: '23.5', cm: '0.385', Tm: '98.0' }, 'mm', 3),
  cal('c5-b-11', 'Cumulative pool B', '25.0 g of iron (c = 0.449 J/g·°C) at 150.0 °C is dropped into 80.0 g of water at 18.0 °C in an insulated calorimeter. What is the final temperature?',
    { mw: '80.0', Tw: '18.0', mm: '25.0', cm: '0.449', Tm: '150.0' }, 'Tf', 3),
  cal('c5-b-12', 'Cumulative pool B', '150.0 g of aluminum (c = 0.903 J/g·°C) at 90.0 °C is dropped into an unknown mass of water at 20.0 °C. The final temperature is 30.0 °C. What mass of water is in the calorimeter?',
    { Tw: '20.0', Tf: '30.0', mm: '150.0', cm: '0.903', Tm: '90.0' }, 'mw', 3),
  Q('c5-b-13', CA, 'A 25 g piece of metal and 100 g of water reach thermal equilibrium in an insulated calorimeter. Which statement is correct?', 'qwater = −qmetal, but the two objects generally have different temperature changes (ΔT)',
    ['Both objects must have the same ΔT', 'Both objects must have the same specific heat', 'qwater = qmetal, so both q values are positive'],
    'The shared quantity is the FINAL temperature, not ΔT. Each ΔT is measured from that object\'s own starting temperature, and the heats are equal and opposite.'),
  Q('c5-b-14', CC, 'Steam cools from 120.0 °C to 100.0 °C (no condensation yet). For this step…', 'q is negative, found with q = mcΔT using c of steam = 2.04 J/g·°C',
    ['q is negative, found with q = mcΔT using c of liquid water = 4.184 J/g·°C', 'q is positive, found with q = mcΔT using c of steam = 2.04 J/g·°C', 'q is negative, found with q = mΔHvap using −2260 J/g'],
    'The temperature changes, so use mcΔT with the specific heat of the phase present (steam). The steam loses energy, so q is negative; condensing has not started.'),
  Q('c5-b-15', HC, 'A 50 g and a 100 g sample of water are heated from ice to steam at the same steady rate. How do their heating curves compare?', 'Both have plateaus at 0 °C and 100 °C, but the 100 g sample takes twice as long on every segment',
    ['The 100 g sample melts and boils at higher temperatures', 'The two curves are identical', 'The 50 g sample has the longer plateaus'],
    'Phase-change temperatures do not depend on mass, but every q (mcΔT or mΔH) is proportional to mass, so each segment is twice as long for double the mass.'),
  txt('c5-b-16', V, 'Name the term: "the total of all the kinetic and potential energy within the particles of a substance."', ['thermal energy'], { answer: 'Thermal energy', source: 'Unit 5 Exam Review: vocabulary',
    steps: ['Thermal energy: the total of all the kinetic and potential energy within the particles of a substance. (Temperature is only a measure of the kinetic part.)'] }),
  sh('c5-b-17', 'Cumulative pool B', 'A 125 g sample of liquid water absorbs 8.50 kJ of heat. What is its temperature change? (c = 4.184 J/g·°C)',
    { q: '8500', m: '125', c: '4.184' }, 'dT', 3, { topic: PK, pre: '8.50 kJ = 8500 J. Convert the energy to joules because c is in J/g·°C.', hint: 'Convert kJ to J first.' }),
)

export const items = [...drill, ...setA, ...setB]
