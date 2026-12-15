// Units 4 and 5: 10 + 4 questions per format exam. Lewis/VSEPR and nomenclature reuse the Chapter 4 engines; every energy answer
// is computed with the class rules (q = mcΔT, q_water = −q_metal, each curve step rounded to a whole joule).
import { num, short } from './build.js'
import { covF2N, covN2F, f2n, molMulti, n2f } from './chapters/ch4-kit.js'
import { MOLS } from './chapters/ch4-shared.js'
import { WATER, calorimetry, minus, specificHeat, waterPath, whole } from '../energy.js'
import { fixed } from '../sci.js'
import { roundSF } from './formatMath.js'

const common = (m, o) => ({ source: m.source, ...o })
const tidy = x => String(Number(x.toPrecision(6)))
const t = x => minus(String(x))

// ---------- Lewis structure, shape, angle and polarity (2 per exam) ----------
// Two species per exam, patterned on Review #15 (H₂O, CO₃²⁻, ClO₃⁻, CO₂): one neutral molecule or ion with lone pairs, one without.
export const LEWIS_KEYS = ['H2O', 'CO3', 'NH3', 'ClO3', 'CO2', 'NO3', 'CBr4', 'PO4', 'SO2', 'NH4']
const lewis = (v, id, m) => {
  const key = LEWIS_KEYS[v]
  return molMulti(id, key, m.topic, m.source, {
    prompt: `Draw the Lewis structure for ${MOLS[key].label} on scratch paper. Then give its total valence electrons, molecular shape, bond angle and polarity.`,
    which: ['ve', 'shape', 'angle', 'polar'],
    hint: 'Count valence electrons (adjust for the charge), build the skeleton, then use the electron domains on the central atom to pick the shape.',
  })
}

// ---------- Nomenclature (4 per exam in each direction: covalent, Type I, Type II, Type III) ----------
// Covalent rows are [first element, its subscript, second element, its subscript]; ionic rows are [cation, Roman-numeral charge (Type II), anion].
export const NAMING = {
  n2f: [
    [['C', 1, 'S', 2], ['N', 2, 'O', 4], ['I', 1, 'F', 5], ['P', 1, 'Cl', 3], ['P', 4, 'O', 10]],
    [['Al', 0, 'O'], ['Mg', 0, 'N'], ['Na', 0, 'S'], ['Zn', 0, 'Cl'], ['Li', 0, 'P']],
    [['Fe', 2, 'Cl'], ['Pb', 2, 'Cl'], ['Pb', 4, 'O'], ['Sn', 4, 'Cl'], ['Cr', 3, 'O']],
    [['Ca', 0, 'NO3'], ['NH4', 0, 'SO4'], ['Cu', 2, 'OH'], ['Na', 0, 'CO3'], ['Fe', 3, 'PO4']],
  ],
  f2n: [
    [['Si', 1, 'O', 2], ['N', 2, 'O', 3], ['P', 1, 'Cl', 5], ['C', 1, 'Cl', 4], ['S', 2, 'Cl', 2]],
    [['K', 0, 'O'], ['Ca', 0, 'F'], ['Ag', 0, 'S'], ['Al', 0, 'Br'], ['Ba', 0, 'Cl']],
    [['Cu', 2, 'O'], ['Fe', 3, 'Br'], ['Pb', 2, 'S'], ['Sn', 4, 'O'], ['Mn', 4, 'O']],
    [['Mg', 0, 'OH'], ['K', 0, 'PO4'], ['Al', 0, 'SO4'], ['Ca', 0, 'CO3'], ['Fe', 2, 'NO3']],
  ],
}
const naming = dir => (v, id, m) => {
  const slot = v % 4, exam = Math.floor(v / 4), spec = NAMING[dir][slot][exam]
  const o = common(m, { topic: m.topic })
  if (slot === 0) return (dir === 'n2f' ? covN2F : covF2N)(id, spec, o)
  const [cat, z, an] = spec
  return (dir === 'n2f' ? n2f : f2n)(id, m.topic, cat, z, an, common(m, {}))
}

// ---------- Definitions (1 per exam, two terms) ----------
export const DEFS = {
  thermodynamics: ['Thermodynamics', 'The branch of physical science that deals with heat and other forms of energy.'],
  thermal: ['Thermal energy', 'The total of all the kinetic and potential energy within the particles of a substance.'],
  temperature: ['Temperature', 'A measure of the kinetic energy of the particles within a substance (how fast they move, on average).'],
  heat: ['Heat', 'The flow (transfer) of thermal energy from one object to another, always from the warmer object to the cooler one.'],
  specific: ['Specific heat', 'The amount of energy needed to raise the temperature of ONE gram of a substance by ONE degree Celsius (J/g·°C).'],
  system: ['System', 'The object or process you are studying.'],
  surroundings: ['Surroundings', 'Everything else that can exchange energy with the system.'],
  calorimetry: ['Calorimetry', 'A measurement of the heat transfer (flow of energy) between two objects, using a calorimeter.'],
}
export const DEF_PAIRS = [['specific', 'temperature'], ['thermal', 'heat'], ['system', 'surroundings'], ['thermodynamics', 'calorimetry'], ['temperature', 'heat']]
const defs = (v, id, m) => {
  const pair = DEF_PAIRS[v].map(k => DEFS[k])
  return short(id, m.topic, `Write the definition of each term: (a) ${pair[0][0]}  (b) ${pair[1][0]}.`,
    pair.map(([name, text]) => `${name}: ${text}`).join(' '), pair.map(([name, text]) => `${name}: ${text}`),
    common(m, { hint: 'Use the wording from your notes. Say what it measures or what flows, and give the units where there are any.' }))
}

// ---------- Specific heat (1 per exam) ----------
// q = mcΔT solved for each unknown (Review #19 finds c, #20 finds q for water).
export const SPECIFIC = [
  { find: 'c', known: { q: 1950, m: 50., Ti: 20, Tf: 80 }, sf: 2, unit: 'J/g·°C',
    text: '1,950 joules of heat are absorbed by a 50. g sample of a substance as its temperature rises from 20.°C to 80.°C. What is the specific heat of the substance?' },
  { find: 'q', known: { m: 350, c: WATER.liquid, Ti: 18, Tf: 92 }, sf: 2, unit: 'J',
    text: 'A pot holds 350. g of water at 18°C. How much heat must be added to warm the water to 92°C to make soup? The specific heat of water is 4.184 J/g·°C.' },
  { find: 'Tf', known: { q: 31400, m: 250, c: WATER.liquid, Ti: 20 }, sf: 2, unit: '°C',
    text: 'A 250. g sample of water at 20.°C absorbs 31,400 J of heat. What is the final temperature of the water? The specific heat of water is 4.184 J/g·°C.' },
  { find: 'm', known: { q: 4100, c: 0.385, Ti: 21, Tf: 61 }, sf: 2, unit: 'g',
    text: 'A piece of copper (specific heat 0.385 J/g·°C) absorbs 4,100 J of heat as it warms from 21.°C to 61.°C. What is the mass of the copper?' },
  { find: 'q', known: { m: 75.0, c: 0.449, Ti: 95.0, Tf: 25.0 }, sf: 3, unit: 'J', released: true,
    text: 'A 75.0 g iron pan (specific heat 0.449 J/g·°C) cools from 95.0°C to 25.0°C. How much heat does the pan release?' },
]
const solveFor = { c: 'c = q ÷ (m × ΔT)', q: 'q = m × c × ΔT', Tf: 'ΔT = q ÷ (m × c), then Tf = Ti + ΔT', m: 'm = q ÷ (c × ΔT)' }
const specific = (v, id, m) => {
  const row = SPECIFIC[v], k = specificHeat(row.known, row.find), value = k.value
  const rounded = roundSF(Math.abs(value), row.sf) * Math.sign(value)
  const shown = fixed(Math.abs(rounded), row.sf)
  const dT = k.Ti != null && k.Tf != null && row.find !== 'Tf' ? `ΔT = Tf − Ti = ${t(k.Tf)} − ${t(k.Ti)} = ${t(tidy(k.Tf - k.Ti))} °C.` : null
  const work = {
    c: `c = ${k.q} ÷ (${k.m} × ${k.dT}) = ${tidy(value)} J/g·°C.`,
    q: `q = (${k.m})(${k.c})(${t(tidy(k.dT))}) = ${t(whole(value))} J.`,
    Tf: `ΔT = ${k.q} ÷ (${k.m} × ${k.c}) = ${tidy(k.dT)} °C, so Tf = ${k.Ti} + ${tidy(k.dT)} = ${tidy(value)} °C.`,
    m: `m = ${k.q} ÷ (${k.c} × ${k.dT}) = ${tidy(value)} g.`,
  }[row.find]
  const answer = row.released ? `${shown} J released (q = −${shown} J)` : `${shown} ${row.unit}`
  return num(id, m.topic, row.text, value, answer, common(m, {
    sf: row.sf, signFree: Boolean(row.released),
    hint: 'Write q = mcΔT, list the knowns, and solve for the one unknown. Watch the units: J, g, °C.',
    steps: ['Use q = mcΔT.', `Solve for the unknown: ${solveFor[row.find]}.`, ...(dT ? [dT] : []), work, `Round to ${row.sf} significant figures: ${answer}.`],
  }))
}

// ---------- Calorimetry (1 per exam) ----------
// Heat lost by the metal equals heat gained by the water (Review #21 finds the metal's specific heat, #22 finds its mass).
export const CALORI = [
  { find: 'cm', mm: 62.4, Tm: 98, mw: 125.0, Tw: 22, Tf: 26 },
  { find: 'mm', cm: 0.385, Tm: 100, mw: 200.0, Tw: 20, Tf: 24 },
  { find: 'cm', mm: 45.0, Tm: 99, mw: 100.0, Tw: 21, Tf: 25 },
  { find: 'mm', cm: 0.903, Tm: 100, mw: 150.0, Tw: 19, Tf: 23 },
  { find: 'cm', mm: 88.2, Tm: 97, mw: 175.0, Tw: 24, Tf: 28 },
]
const calori = (v, id, m) => {
  const row = CALORI[v], r = calorimetry(row, row.find), value = r.value, sf = 2
  const rounded = roundSF(value, sf), shown = fixed(rounded, sf)
  const unit = row.find === 'cm' ? 'J/g·°C' : 'g'
  const dTw = row.Tf - row.Tw, dTm = row.Tf - row.Tm
  const prompt = row.find === 'cm'
    ? `${row.mm} g of a metal is heated in hot water to ${row.Tm} °C. The metal is then placed in a calorimeter containing ${row.mw} g of water at ${row.Tw} °C. The temperature of the water in the calorimeter rises to a final temperature of ${row.Tf} °C. What is the specific heat of the metal?`
    : `A piece of metal with a specific heat capacity of ${row.cm} J/g·°C at a temperature of ${row.Tm} °C is dropped into an insulated container of water. The mass of water is ${row.mw} g and its temperature before adding the metal is ${row.Tw} °C. The final temperature of the water is ${row.Tf} °C. What is the mass of the metal?`
  const unknown = row.find === 'cm' ? `c = q ÷ (m × ΔT) = ${whole(-r.qWater)} ÷ [(${row.mm})(${t(dTm)})]` : `m = q ÷ (c × ΔT) = ${whole(-r.qWater)} ÷ [(${row.cm})(${t(dTm)})]`
  return num(id, m.topic, prompt, value, `${shown} ${unit}`, common(m, {
    sf, hint: 'Heat lost by the metal = heat gained by the water, so q_metal = −q_water. Find q for the water first.',
    steps: [
      'The insulated container means no heat escapes: q_water = −q_metal.',
      `Water: q = mcΔT = (${row.mw})(${WATER.liquid})(${row.Tf} − ${row.Tw}) = (${row.mw})(${WATER.liquid})(${dTw}) = ${whole(r.qWater)} J.`,
      `The metal lost that much: q_metal = ${whole(-r.qWater)} J, and ΔT for the metal = ${row.Tf} − ${row.Tm} = ${t(dTm)} °C.`,
      `${unknown} = ${tidy(value)} ${unit}.`,
      `Round to ${sf} significant figures: ${shown} ${unit}.`,
    ],
  }))
}

// ---------- Heating / cooling curve of water (1 per exam) ----------
// Pattern of Review #23 (warm ice to hot water) and #24 (cool water to ice). Each step is rounded to a whole joule before adding.
export const CURVES = [
  { m: 42, Ti: -18, Tf: 64 }, { m: 64, Ti: 112, Tf: 36 }, { m: 28, Ti: -40, Tf: 125 }, { m: 75, Ti: 41, Tf: -20 }, { m: 20, Ti: 85, Tf: 117 },
]
const curve = (v, id, m) => {
  const row = CURVES[v], path = waterPath(row.m, row.Ti, row.Tf)
  const prompt = path.heating
    ? `How much heat is required to change a ${row.m} gram sample of H₂O at ${t(row.Ti)}°C to ${t(row.Tf)}°C?`
    : `How much heat is released from ${row.m} grams of H₂O as it cools from ${t(row.Ti)}°C to ${t(row.Tf)}°C?`
  const parts = path.steps.map(s => whole(s.rounded)).join(' + ')
  const total = `${whole(Math.abs(path.total))} J`
  return num(id, m.topic, prompt, path.total, path.heating ? total : `${total} released (q = ${t(whole(path.total))} J)`, common(m, {
    rel: 0.001, signFree: true,
    hint: 'Sketch the curve. Slanted segments use q = mcΔT with that phase’s specific heat; flat segments use ΔH (334 J/g to melt or freeze, 2260 J/g to boil or condense).',
    steps: [
      `The water crosses ${path.steps.length} segments. Use ice 2.08, water 4.184, steam 2.04 J/g·°C, ΔHfus 334 J/g, ΔHvap 2260 J/g.`,
      ...path.steps.map(s => `${s.label}: ${s.work}`),
      `Round each step to a whole number, then add: ${parts} = ${t(whole(path.total))} J.`,
      path.heating ? `Energy is absorbed, so q is positive: ${total}.` : `Energy is released, so q is negative: ${t(whole(path.total))} J (${total} released).`,
    ],
  }))
}

export const UNIT45 = { lewis, n2f: naming('n2f'), f2n: naming('f2n'), defs, specific, calorimetry: calori, curve }
