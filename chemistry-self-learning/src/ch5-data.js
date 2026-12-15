// Chapter 5 data: animation steps and the worksheet items (Specific Heat WS, Heating Curve WS, Calorimetry WS,
// Unit 5 Exam Review, and the worked examples from the class notes). Answers come from ./energy.js.
import { calorimetry, minus, show, specificHeat, waterPath, whole } from './energy.js'
import { closeTo, parseNumber, roundSig } from './sci.js'

const raw = x => minus(String(Number(Number(x).toFixed(4))))
const C_UNIT = 'J/g·°C'

// ---------- Animation steps ----------
export const ENERGY_STEPS = [
  { kind: 'convert', text: 'Energy changes form but is never created or destroyed. Burning octane turns chemical energy into motion and heat.' },
  { kind: 'endo', text: 'Endothermic: heat ENTERS the system from the surroundings. q is positive and potential energy goes up.' },
  { kind: 'exo', text: 'Exothermic: heat EXITS the system into the surroundings. q is negative and potential energy goes down.' },
  { kind: 'temp', text: 'Temperature measures the kinetic energy of the particles: hotter particles move faster.' },
  { kind: 'flow', text: 'Heat is thermal energy on the move. It always flows from the warmer object to the cooler one.' },
  { kind: 'equal', text: 'The flow stops when both reach the same temperature: thermal equilibrium.' },
]

export const SPECIFIC_STEPS = [
  { kind: 'gram', text: 'Specific heat: the energy needed to raise 1 gram of a substance by 1 °C. For liquid water it is 4.184 J.' },
  { kind: 'compare', text: '50 g of aluminum (c = 0.903) and 50 g of copper (c = 0.385) get the same heat. Copper warms faster; aluminum takes longer to reach 100 °C.' },
  { kind: 'board', text: 'q = mcΔT. Heat depends on the mass, the specific heat, and the change in temperature.', vals: {} },
  { kind: 'board', text: 'Example: 25.6 g of water from 20.0 °C to 50.0 °C. ΔT = T_final − T_initial = 50.0 − 20.0 = 30.0 °C.', vals: { q: '?', m: '25.6 g', c: '4.184', dT: '30.0 °C' } },
  { kind: 'board', text: 'q = (25.6)(4.184)(30.0) = 3213.3 → 3210 J. Positive q: the water absorbed heat (endothermic).', vals: { q: '3210 J', m: '25.6 g', c: '4.184', dT: '30.0 °C' }, done: true },
  { kind: 'board', text: 'Cooling 15.0 g of water from 55.0 °C to 23.0 °C: ΔT = −32.0 °C, so q = −2010 J. Negative q: heat released (exothermic).', vals: { q: '−2010 J', m: '15.0 g', c: '4.184', dT: '−32.0 °C' }, done: true, cool: true },
]

export const SOLVE_STEPS = [
  { cover: null, text: 'Cover the unknown in the triangle. Side by side means multiply; top over bottom means divide.' },
  { cover: 'c', text: 'Find c: c = q / (mΔT). 725 J, 152 g, 32.0 → 45.0 °C: c = 725 / (152 × 13.0) = 0.367 J/g·°C.', lines: ['c = q / (mΔT)', '= 725 / (152)(13.0)', '= 0.367 J/g·°C'] },
  { cover: 'm', text: 'Find m: m = q / (cΔT). 2215 J warms water from 34.1 to 90.6 °C: m = 2215 / (4.184 × 56.5) = 9.37 g.', lines: ['m = q / (cΔT)', '= 2215 / (4.184)(56.5)', '= 9.37 g'] },
  { cover: 'dT', text: 'Find ΔT: ΔT = q / (mc). 535 J into 97.7 g of metal (c = 0.451): ΔT = 535 / (97.7 × 0.451) = 12.1 °C.', lines: ['ΔT = q / (mc)', '= 535 / (97.7)(0.451)', '= 12.1 °C'] },
  { cover: 'dT', text: 'Then add ΔT to the starting temperature: T_final = 15.0 + 12.1 = 27.1 °C.', lines: ['T_f = T_i + ΔT', '= 15.0 + 12.1', '= 27.1 °C'] },
  { cover: null, text: 'Check the sign: heat released (q < 0) means ΔT is negative, so the object cooled down.', lines: ['q < 0 → ΔT < 0', 'the object cooled', 'exothermic'] },
]

// Heating curve segments 1-5 (ice warms, melts, water warms, boils, steam warms).
export const SEGMENTS = [
  { n: 1, phase: 'solid', flat: false, name: 'Solid (ice) warms', energy: 'KE ↑', eq: 'q = mc_sΔT', c: 'c = 2.08 J/g·°C' },
  { n: 2, phase: 'melt', flat: true, name: 'Melting at 0 °C', energy: 'PE ↑', eq: 'q = mΔH_fus', c: 'ΔH_fus = 334 J/g' },
  { n: 3, phase: 'liquid', flat: false, name: 'Liquid water warms', energy: 'KE ↑', eq: 'q = mc_lΔT', c: 'c = 4.184 J/g·°C' },
  { n: 4, phase: 'boil', flat: true, name: 'Boiling at 100 °C', energy: 'PE ↑', eq: 'q = mΔH_vap', c: 'ΔH_vap = 2260 J/g' },
  { n: 5, phase: 'gas', flat: false, name: 'Steam warms', energy: 'KE ↑', eq: 'q = mc_gΔT', c: 'c = 2.04 J/g·°C' },
]
export const CURVE_STEPS = [
  { hi: 1, text: '1. The ice (solid) warms up to 0 °C. Temperature rises, so kinetic energy (KE) increases.' },
  { hi: 2, text: '2. At 0 °C the ice melts. The temperature stays flat: the energy rearranges the molecules, so potential energy (PE) increases.' },
  { hi: 3, text: '3. The liquid water warms from 0 °C to 100 °C. KE increases.' },
  { hi: 4, text: '4. At 100 °C the water boils. Flat again: PE increases. This flat part is the longest because ΔH_vap is so large.' },
  { hi: 5, text: '5. After all the water has boiled, the steam (gas) warms above 100 °C. KE increases.' },
  { hi: null, cooling: true, text: 'A cooling curve runs the other way: steam cools, condenses at 100 °C, water cools, freezes at 0 °C, ice cools. Energy is released.' },
  { hi: 'flat', text: 'Sloped parts: temperature changes (KE). Flat parts: phase changes at constant temperature (PE).' },
]
const EX = waterPath(25.0, -25, 95, { mText: '25.0' })
export const CURVE_MATH_STEPS = [
  { hi: 'all', labels: true, text: 'Sloped parts use q = mcΔT (with c for ice, water or steam). Flat parts use q = mΔH.' },
  { hi: 1, upTo: 1, text: `25.0 g of ice from −25.0 °C to 95.0 °C. q₁: warm the ice to 0 °C. ${EX.steps[0].work}` },
  { hi: 2, upTo: 2, text: `q₂: melt the ice at 0 °C. ${EX.steps[1].work}` },
  { hi: 3, upTo: 3, text: `q₃: warm the water from 0 °C to 95.0 °C. It never reaches 100 °C, so there is no boiling step. ${EX.steps[2].work}` },
  { hi: [1, 2, 3], upTo: 3, text: `q_total = q₁ + q₂ + q₃ = ${EX.steps.map(s => whole(s.rounded)).join(' + ')} = ${whole(EX.total)} J` },
  { hi: null, cooling: true, text: 'Cooling? Every step is negative: use ΔH_fus = −334 J/g and ΔH_vap = −2260 J/g, and ΔT is negative.' },
]
export const CURVE_EXAMPLE = EX

export const CAL_STEPS = [
  { kind: 'setup', text: '75 g of lead (c = 0.130 J/g·°C) at 435 °C goes into 125 g of water at 23 °C.' },
  { kind: 'flow', text: 'Heat flows from the hot lead into the cooler water. The calorimeter keeps the heat inside.' },
  { kind: 'equal', text: 'They end at the same final temperature, T_f. The heat the water gains equals the heat the lead loses.' },
  { kind: 'math', text: 'q_water = −q_lead: (125)(4.184)(T_f − 23) = −[(75)(0.130)(T_f − 435)]', lines: ['q_water = −q_lead', '(125)(4.184)(T_f − 23) = −[(75)(0.130)(T_f − 435)]', '523 T_f − 12029 = −9.75 T_f + 4241.25'] },
  { kind: 'math', text: 'Collect the T_f terms: 532.75 T_f = 16270.25, so T_f = 30.5 → 31 °C.', lines: ['532.75 T_f = 16270.25', 'T_f = 30.54', 'T_f = 31 °C'], done: true },
  { kind: 'math', text: 'Find c instead: 68 g of metal at 125.0 °C in 145 g of water at 25.0 °C, final 28.0 °C. c = 0.28 J/g·°C.', lines: ['(145)(4.184)(28.0 − 25.0) = −[(68)(c)(28.0 − 125.0)]', '1820.04 = 6596 c', 'c = 0.28 J/g·°C'], done: true },
]

// ---------- Item helpers ----------
const reveal = (n, prompt, answer, steps = [], note) => ({ num: n, prompt, kind: 'reveal', answer, steps, note })
const choice = (n, prompt, choices, correct, steps, answer, note) => ({ num: n, prompt, kind: 'choice', choices, correct, steps, answer: answer ?? choices[correct], note })
const accepts = (value, sf, signFree) => v => {
  const x = parseNumber(v)
  const ok = y => closeTo(y, value, 0.012) || closeTo(y, roundSig(value, sf), 0.005)
  return ok(x) || (signFree && ok(-x))
}
const UNIT = { q: 'J', m: 'g', c: C_UNIT, dT: '°C', Tf: '°C' }
const FORMULA = { q: 'q = mcΔT', c: 'c = q / (mΔT)', m: 'm = q / (cΔT)', dT: 'ΔT = q / (mc)', Tf: 'ΔT = q / (mc), then T_final = T_initial + ΔT' }

// Specific heat: givens are strings so the steps show them as written ("25.0", not 25).
export function shItem(num, prompt, given, find, sf, extra = {}) {
  const k = Object.fromEntries(Object.entries(given).map(([a, b]) => [a, Number(b)]))
  const r = specificHeat(k, find)
  const g = Object.fromEntries(Object.entries(given).map(([a, b]) => [a, minus(b)]))
  const dT = show(r.dT, 3)
  const dTtext = given.dT != null ? `${g.dT} °C` : given.Ti != null && given.Tf != null ? `${g.Tf} − ${Number(given.Ti) < 0 ? `(${g.Ti})` : g.Ti} = ${dT} °C` : find === 'Tf' ? `T_f − ${g.Ti}` : '?'
  const knowns = [`q = ${g.q != null ? `${g.q} J` : '?'}`, `m = ${g.m != null ? `${g.m} g` : '?'}`, `c = ${g.c != null ? `${g.c} ${C_UNIT}` : '?'}`, `ΔT = ${dTtext}`]
  const sub = {
    q: `q = (${g.m})(${g.c})(${dT}) = ${raw(r.value)} J`,
    c: `c = ${g.q} / [(${g.m})(${dT})] = ${raw(r.value)} ${C_UNIT}`,
    m: `m = ${g.q} / [(${g.c})(${dT})] = ${raw(r.value)} g`,
    dT: `ΔT = ${g.q} / [(${g.m})(${g.c})] = ${raw(r.value)} °C`,
    Tf: `ΔT = ${g.q} / [(${g.m})(${g.c})] = ${raw(r.dT)} °C → T_f = ${g.Ti} + ${raw(r.dT)} = ${raw(r.value)} °C`,
  }[find]
  const answer = extra.answer ?? `${show(r.value, sf)} ${UNIT[find]}`
  const steps = [knowns.join(' · '), `Rearrange: ${FORMULA[find]}`, sub, `Round to ${sf} significant figures: ${answer}`]
  if (find === 'q') steps.push(r.value < 0 ? 'q is negative: heat was released (exothermic).' : 'q is positive: heat was absorbed (endothermic).')
  return { num, prompt, kind: 'number', value: r.value, accept: accepts(r.value, sf, extra.signFree), answer, steps, placeholder: `Your answer in ${UNIT[find]}`, ...extra }
}

// Heating and cooling curve problems: every step rounded to a whole number, then added.
export function curveItem(num, prompt, m, Ti, Tf, extra = {}) {
  const r = waterPath(Number(m), Ti, Tf, { mText: m })
  const term = x => x < 0 ? `(${whole(x)})` : whole(x)
  const steps = [
    `${r.heating ? 'Heating' : 'Cooling'} from ${minus(Ti)} °C to ${minus(Tf)} °C takes ${r.steps.length} steps: ${r.steps.map(s => s.kind).join(' → ')}.`,
    ...r.steps.map((s, i) => `q${'₁₂₃₄₅'[i]}: ${s.label}. ${s.work}`),
    `q_total = ${r.steps.map(s => term(s.rounded)).join(' + ')} = ${whole(r.total)} J`,
  ]
  return { num, prompt, kind: 'number', value: r.total, accept: v => closeTo(parseNumber(v), r.total, 0.005), answer: `${whole(r.total)} J`, steps, path: r, placeholder: 'Total in J, e.g. 4435', ...extra }
}

// Calorimetry: q_water = −q_metal. Givens are strings as written on the worksheet.
export function calItem(num, prompt, g, find, sf, extra = {}) {
  const k = Object.fromEntries(Object.entries(g).map(([a, b]) => [a, Number(b)]))
  const r = calorimetry(k, find)
  const neg = x => Number(x) < 0 ? `(${x})` : x
  const wSide = find === 'mw' ? `(m)(4.184)(${g.Tf} − ${g.Tw})` : `(${g.mw})(4.184)(${find === 'Tf' ? 'T_f' : g.Tf} − ${g.Tw})`
  const mSide = `(${find === 'mm' ? 'm' : g.mm})(${find === 'cm' ? 'c' : g.cm})(${find === 'Tf' ? 'T_f' : g.Tf} − ${neg(g.Tm)})`
  const steps = ['q_water = −q_metal, with q = mcΔT on each side. ΔT = T_final − T_initial for each object.', `${wSide} = −[${mSide}]`]
  if (find === 'cm' || find === 'mm') {
    const u = find === 'cm' ? 'c' : 'm'
    steps.push(`${raw(r.qWater)} = −[${raw(r.metalPart)}(${u})] → ${raw(r.qWater)} = ${raw(-r.metalPart)}(${u})`, `${u} = ${raw(r.qWater)} / ${raw(-r.metalPart)} = ${raw(r.value)}`)
  } else if (find === 'mw') {
    steps.push(`(m)(${raw(r.perGram)}) = −[${raw(r.qMetal)}] → (m)(${raw(r.perGram)}) = ${raw(-r.qMetal)}`, `m = ${raw(-r.qMetal)} / ${raw(r.perGram)} = ${raw(r.value)}`)
  } else {
    steps.push(`${raw(r.a)}(T_f − ${g.Tw}) = −${raw(r.b)}(T_f − ${g.Tm})`, `${raw(r.a)} T_f − ${raw(r.lhsConst)} = −${raw(r.b)} T_f + ${raw(r.rhsConst)}`,
      `${raw(r.a + r.b)} T_f = ${raw(r.lhsConst + r.rhsConst)} → T_f = ${raw(r.value)}`)
  }
  const unit = { cm: C_UNIT, mm: 'g', mw: 'g', Tf: '°C' }[find]
  const answer = `${show(r.value, sf)} ${unit}`
  steps.push(`Round to ${sf} significant figures: ${answer}`)
  return { num, prompt, kind: 'number', value: r.value, accept: accepts(r.value, sf), answer, steps, placeholder: `Your answer in ${unit}`, ...extra }
}

// ---------- Specific Heat WS ----------
export const SPECIFIC_ITEMS = [
  shItem(1, 'Ethanol has a specific heat of 2.44 J/g·°C. The temperature of 34.4 g of ethanol increases from 25.0 °C to 78.8 °C. How much heat was absorbed?', { m: '34.4', c: '2.44', Ti: '25.0', Tf: '78.8' }, 'q', 3),
  shItem(2, '3.0 grams of aluminum was heated from 20.0 °C to 66.2 °C while absorbing 1728 J of heat. What is the specific heat of aluminum?', { q: '1728', m: '3.0', Ti: '20.0', Tf: '66.2' }, 'c', 2,
    { note: '3.0 g has 2 significant figures, so the answer is 12 J/g·°C. Real aluminum is 0.903 J/g·°C (your notes’ table), so the numbers in this problem are made up; just follow the math.' }),
  shItem(3, '5.0 grams of an unknown metal was heated from 25.1 °C to 99.8 °C and absorbed 241 J of heat. What is the specific heat of the unknown metal?', { q: '241', m: '5.0', Ti: '25.1', Tf: '99.8' }, 'c', 2),
  shItem(4, 'A beaker of water with a mass of 475 g and a specific heat of 4.184 J/g·°C is placed in the sun and has a change in temperature of 21.3 °C. Calculate the heat the water absorbs.', { m: '475', c: '4.184', dT: '21.3' }, 'q', 3),
  shItem(5, 'How much heat is lost when 411 grams of an unknown metal with a specific heat of 0.2311 J/g·°C cools from 95.8 °C to 21.1 °C?', { m: '411', c: '0.2311', Ti: '95.8', Tf: '21.1' }, 'q', 3,
    { answer: '−7100 J (−7.10 × 10³ J)', signFree: true, note: 'The metal cools, so ΔT and q are negative: −7100 J means 7100 J of heat was lost. Writing −7.10 × 10³ J shows all 3 significant figures.' }),
  shItem(6, 'How many grams of water would require 2215 J of heat to raise its temperature from 34.1 °C to 90.6 °C? The specific heat of water is 4.184 J/g·°C.', { q: '2215', c: '4.184', Ti: '34.1', Tf: '90.6' }, 'm', 3),
  shItem(7, 'A total of 54.0 J of heat are absorbed as 58.3 g of lead is heated from 12.0 °C to 42.0 °C. What is the specific heat of lead?', { q: '54.0', m: '58.3', Ti: '12.0', Tf: '42.0' }, 'c', 3,
    { note: 'Your answer key writes ΔT = 30.0 J; the unit should be °C. The answer, 0.0309 J/g·°C, is right.' }),
  shItem(8, 'A 97.7 g block of metal starts at 15.0 °C and has a specific heat of 0.451 J/g·°C. What will be its final temperature if 535 J of heat are added?', { q: '535', m: '97.7', c: '0.451', Ti: '15.0' }, 'Tf', 3),
  shItem(9, 'The specific heat of wood is 2.03 J/g·°C. How much heat is needed to warm 555 g of wood from −15.0 °C to 10.0 °C?', { m: '555', c: '2.03', Ti: '-15.0', Tf: '10.0' }, 'q', 3),
  shItem(10, 'A 28.3 g coin absorbs 658 J of heat while its temperature rises from 25.3 °C to 96.7 °C. What is the specific heat of the metal in the coin?', { q: '658', m: '28.3', Ti: '25.3', Tf: '96.7' }, 'c', 3),
]
export const SPECIFIC_NOTES = [
  shItem('Ex 1', 'How much heat is needed to raise the temperature of 25.6 g of water from 20.0 °C to 50.0 °C? (c of H₂O = 4.184 J/g·°C)', { m: '25.6', c: '4.184', Ti: '20.0', Tf: '50.0' }, 'q', 3),
  shItem('Ex 2', 'Calculate the specific heat of a 152 g unknown substance that absorbs 725 J of heat. The temperature changes from 32.0 °C to 45.0 °C.', { q: '725', m: '152', Ti: '32.0', Tf: '45.0' }, 'c', 3),
  shItem('Ex 3', 'How many joules of heat are released when 15.0 g of water is cooled from 55.0 °C to 23.0 °C? (c of H₂O = 4.184 J/g·°C)', { m: '15.0', c: '4.184', Ti: '55.0', Tf: '23.0' }, 'q', 3, { signFree: true }),
  shItem('Ex 4', 'How much heat is needed to raise the temperature of 50.0 g of iron from 30.0 °C to 80.0 °C? (c of iron = 0.45 J/g·°C)', { m: '50.0', c: '0.45', Ti: '30.0', Tf: '80.0' }, 'q', 2,
    { note: 'From the calorimetry notes. 0.45 has 2 significant figures, so 1125 J rounds to 1100 J (1.1 × 10³ J).' }),
]

// ---------- Heating Curve WS ----------
const EQS = ['q = mcΔT', 'q = mΔH_fus', 'q = mΔH_vap']
export const CURVE_CONCEPT = [
  choice('1', 'What equation is used at A, C and E (the sloped parts)?', EQS, 0, ['The temperature changes on the sloped parts.', 'A change in temperature means q = mcΔT.']),
  choice('2A', 'Assuming the substance is water, what specific heat is used at A (warming ice)?', ['2.08 J/g·°C', '4.184 J/g·°C', '2.04 J/g·°C'], 0, ['A is the solid: c of ice = 2.08 J/g·°C.']),
  choice('2C', 'What specific heat is used at C (warming liquid water)?', ['2.08 J/g·°C', '4.184 J/g·°C', '2.04 J/g·°C'], 1, ['C is the liquid: c of water = 4.184 J/g·°C.']),
  choice('2E', 'What specific heat is used at E (warming steam)?', ['2.08 J/g·°C', '4.184 J/g·°C', '2.04 J/g·°C'], 2, ['E is the gas: c of steam = 2.04 J/g·°C.']),
  choice('3a', 'What equation is used at B?', EQS, 1, ['B is the first flat part: solid → liquid.', 'Melting uses the heat of fusion: q = mΔH_fus.']),
  choice('3b', 'What phase change happens at B?', ['Melting', 'Boiling', 'Freezing'], 0, ['Heating, and the first flat part: solid to liquid.']),
  choice('3c', 'For water, what temperature corresponds to B?', ['0 °C', '100 °C', '−25 °C'], 0, ['Ice melts at 0 °C.']),
  choice('3d', 'What constant for water is used at B?', ['334 J/g', '2260 J/g', '4.184 J/g·°C'], 0, ['ΔH_fus of water = 334 J/g.']),
  choice('4a', 'What equation is used at D?', EQS, 2, ['D is the second flat part: liquid → gas.', 'Boiling uses the heat of vaporization: q = mΔH_vap.']),
  choice('4b', 'What phase change happens at D?', ['Melting', 'Boiling', 'Condensing'], 1, ['Heating, and the second flat part: liquid to gas.']),
  choice('4c', 'For water, what temperature corresponds to D?', ['0 °C', '100 °C', '110 °C'], 1, ['Water boils at 100 °C.']),
  choice('4d', 'What constant is used at D?', ['334 J/g', '2260 J/g', '2.04 J/g·°C'], 1, ['ΔH_vap of water = 2260 J/g.']),
]
export const CURVE_ITEMS = [
  curveItem(5, 'Calculate the energy required to heat 30.0 g of H₂O from 42 °C to 125 °C. (Hint: 3 steps, all positive)', '30.0', 42, 125),
  curveItem(6, 'Calculate the energy released when cooling 10.0 g of H₂O from 50 °C to −23 °C. (Hint: 3 steps, all negative)', '10.0', 50, -23),
  curveItem(7, 'How much energy is used to heat 250 g of ice from −15 °C to steam at 105 °C? (Hint: 5 steps, all positive)', '250', -15, 105),
]
export const CURVE_NOTES = [
  curveItem('Ex 1', 'How much energy is required to melt 12.5 g of ice at −10.0 °C to water at 0.0 °C?', '12.5', -10, 0),
  curveItem('Ex 2', 'How much energy is required to melt 25.0 g of ice at −25.0 °C to water at 95.0 °C?', '25.0', -25, 95),
]

// ---------- Calorimetry WS ----------
export const CAL_ITEMS = [
  calItem(1, '73.5 g of aluminum is heated in boiling water to 98.7 °C. It is then placed in a calorimeter containing 1500.0 g of water at 25.40 °C. The water warms to 28.20 °C. What is the specific heat of the aluminum?', { mw: '1500.0', Tw: '25.40', Tf: '28.20', mm: '73.5', Tm: '98.7' }, 'cm', 3,
    { note: 'Real aluminum is 0.903 J/g·°C. The Unit 5 review has the same problem with 150.0 g of water, which gives a realistic 0.361; with 1500.0 g the math gives 3.39.' }),
  calItem(2, 'A piece of metal (c = 0.460 J/g·°C) at 100.0 °C is dropped into 140.0 g of water at 16.0 °C. The final temperature of the water is 17.6 °C. What is the mass of the metal?', { mw: '140.0', Tw: '16.0', Tf: '17.6', cm: '0.460', Tm: '100.0' }, 'mm', 3),
  calItem(3, 'A 5.00 g piece of metal is heated to 100.0 °C, then placed in a beaker containing 20.0 g of water at 10.0 °C. The water rises to 15.0 °C. Calculate the specific heat of the metal.', { mw: '20.0', Tw: '10.0', Tf: '15.0', mm: '5.00', Tm: '100.0' }, 'cm', 3),
  calItem(4, 'A sample of cobalt (c = 0.418 J/g·°C) at 200.0 °C is dropped into 50.0 g of water at 21.1 °C. The final temperature is 67.1 °C. What was the mass of the cobalt?', { mw: '50.0', Tw: '21.1', Tf: '67.1', cm: '0.418', Tm: '200.0' }, 'mm', 3,
    { note: 'The worksheet prints the specific heat as “0..418”; it means 0.418 J/g·°C.' }),
  calItem(5, '200.0 g of hot lead (c = 0.129 J/g·°C) at 176.4 °C is dropped into a calorimeter of water. The water warms from 21.7 °C to 56.4 °C. What mass of water is in the calorimeter?', { Tw: '21.7', Tf: '56.4', mm: '200.0', cm: '0.129', Tm: '176.4' }, 'mw', 3),
  calItem(6, 'A 10.8 g sample of graphite (c = 0.709 J/g·°C) at 55 °C is dropped into a calorimeter containing 27 g of water at 24 °C. What is the final temperature of the mixture?', { mw: '27', Tw: '24', mm: '10.8', cm: '0.709', Tm: '55' }, 'Tf', 2),
]
export const CAL_NOTES = [
  calItem('Ex 1', '75 g of lead (c = 0.130 J/g·°C) at 435 °C is placed in 125 g of water at 23 °C. What is the final temperature of the mixture?', { mw: '125', Tw: '23', mm: '75', cm: '0.130', Tm: '435' }, 'Tf', 2),
  calItem('Ex 2', '68 g of a metal is heated to 125.0 °C and placed in 145 g of water at 25.0 °C. The water warms to 28.0 °C. What is the specific heat of the metal?', { mw: '145', Tw: '25.0', Tf: '28.0', mm: '68', Tm: '125.0' }, 'cm', 2),
]

// ---------- Unit 5 Exam Review ----------
export const VOCAB = [
  ['Thermodynamics', 'The branch of physical science that deals with heat and other forms of energy.'],
  ['Thermal energy', 'The total of all the kinetic and potential energy of the particles in a substance.'],
  ['Temperature', 'A measure of the kinetic energy of the particles in a substance.'],
  ['Heat', 'The flow (transfer) of thermal energy from a warmer object to a cooler one. Measured in joules or calories.'],
  ['Specific heat', 'The energy needed to raise the temperature of 1 gram of a substance by 1 °C (J/g·°C).'],
  ['System', 'The part you are studying, such as the metal or the reaction.'],
  ['Surroundings', 'Everything else that exchanges heat with the system, such as the water in a calorimeter.'],
  ['Calorimetry', 'Measuring the heat transferred between objects, using a calorimeter (a coffee-cup calorimeter in class).'],
  ['Heating curve', 'A graph of temperature against energy absorbed.'],
  ['Cooling curve', 'A graph of temperature against energy released.'],
  ['Heat of fusion (ΔH_fus)', 'The heat needed to melt or freeze a substance: 334 J/g for water.'],
  ['Heat of vaporization (ΔH_vap)', 'The heat needed to boil or condense a substance: 2260 J/g for water.'],
  ['Endothermic', 'Heat enters the system (q is positive); potential energy goes up.'],
  ['Exothermic', 'Heat leaves the system (q is negative); potential energy goes down.'],
]
export const VOCAB_ITEMS = VOCAB.map(([term, def], i) => reveal(i + 1, `Define: ${term}`, def))

export const REVIEW_CURVE = [
  choice(1, 'What physical state is represented at number 1?', ['Solid', 'Liquid', 'Gas'], 0, ['1 is the first sloped part, below 0 °C: ice.']),
  choice(2, 'What physical state is represented at number 3?', ['Solid', 'Liquid', 'Gas'], 1, ['3 is the sloped part between 0 °C and 100 °C: liquid water.']),
  choice(3, 'What physical state is represented at number 5?', ['Solid', 'Liquid', 'Gas'], 2, ['5 is the last sloped part, above 100 °C: steam.']),
  choice(4, 'What phase change is represented by number 2?', ['Melting (solid → liquid)', 'Boiling (liquid → gas)'], 0, ['2 is the flat part at 0 °C.']),
  choice(5, 'What phase change is represented by number 4?', ['Melting (solid → liquid)', 'Boiling (liquid → gas)'], 1, ['4 is the flat part at 100 °C.']),
  choice(6, 'What equation would you use at numbers 1, 3 and 5?', EQS, 0, ['Sloped parts: the temperature changes.']),
  choice(7, 'What equation would you use at number 2?', EQS, 1, ['Melting: heat of fusion.']),
  choice(8, 'What equation would you use at number 4?', EQS, 2, ['Boiling: heat of vaporization.']),
  choice(9, 'Which numbers represent where kinetic energy is increasing?', ['1, 3 and 5', '2 and 4', 'All five'], 0, ['KE rises when the temperature rises: the sloped parts.']),
  choice(10, 'Which numbers represent where potential energy is increasing?', ['1, 3 and 5', '2 and 4', 'All five'], 1, ['PE rises during phase changes: the flat parts, where temperature stays constant.']),
]
export const REVIEW_CURVE_CALC = [
  curveItem(11, 'How much heat is required to change a 35.0 g sample of H₂O at −25.0 °C to 83.0 °C?', '35.0', -25, 83),
  curveItem(12, 'How much heat is required to change a 94.0 g sample of H₂O at −13.0 °C to 110.0 °C?', '94.0', -13, 110),
  curveItem(13, 'How much heat is released from 58.0 g of H₂O as it cools from 25.0 °C to −32.0 °C?', '58.0', 25, -32),
]
export const REVIEW_SPECIFIC = [
  shItem(14, 'What is the specific heat of a substance that absorbs 2500 J of heat when 100. g of it warms from 10. °C to 70. °C?', { q: '2500', m: '100.', Ti: '10.', Tf: '70.' }, 'c', 2),
  shItem(15, 'If 200. g of water is heated from 24. °C to 99. °C to make a cup of tea, how much heat must be added? (c of water = 4.184 J/g·°C)', { m: '200.', c: '4.184', Ti: '24.', Tf: '99.' }, 'q', 2),
  shItem(16, 'How many grams of silver would require 1200 J of heat to raise its temperature from 34. °C to 67. °C? (Use c = 0.129 J/g·°C)', { q: '1200', c: '0.129', Ti: '34.', Tf: '67.' }, 'm', 2,
    { note: 'The review sheet says “the specific heat of water is 0.129”; it means the metal. The key uses 0.129 and gets 280 g. (Your notes’ table lists silver as 0.235 J/g·°C, which would give 150 g.)' }),
  shItem(17, 'A 55 g block of copper starts at 15. °C. What will be its final temperature if 450 J of heat is added? (c of copper = 0.385 J/g·°C)', { q: '450', m: '55', c: '0.385', Ti: '15.' }, 'Tf', 2),
  shItem(18, 'What is the change in temperature of 75 g of aluminum if it releases 980 J of heat? (c of aluminum = 0.903 J/g·°C)', { q: '-980', m: '75', c: '0.903' }, 'dT', 2,
    { note: 'Released heat is negative (q = −980 J), so ΔT is negative: the aluminum cools by 14 °C.' }),
]
export const REVIEW_CAL = [
  calItem(19, '73.5 g of metal is heated in boiling water to 99.0 °C, then placed in a calorimeter containing 150.0 g of water at 25.0 °C. The water warms to 28.0 °C. What is the specific heat of the metal?', { mw: '150.0', Tw: '25.0', Tf: '28.0', mm: '73.5', Tm: '99.0' }, 'cm', 3),
  calItem(20, 'A piece of metal (c = 0.460 J/g·°C) at 100.0 °C is dropped into 140.0 g of water at 16.0 °C. The water ends at 17.6 °C. What is the mass of the metal?', { mw: '140.0', Tw: '16.0', Tf: '17.6', cm: '0.460', Tm: '100.0' }, 'mm', 3),
  calItem(21, 'A 5.00 g piece of metal is heated to 100.0 °C, then placed in 20.0 g of water at 10.0 °C. The water rises to 15.0 °C. Calculate the specific heat of the metal.', { mw: '20.0', Tw: '10.0', Tf: '15.0', mm: '5.00', Tm: '100.0' }, 'cm', 3),
]
