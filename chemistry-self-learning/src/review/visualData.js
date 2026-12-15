// Data behind the visual summaries. Kept separate from the drawing code so tests can check every fact
// (prefix powers, VSEPR chart, nuclear examples, naming examples, the teacher's heating-curve answer) against the engines.
import { BY_Z, ELEMENT_LIST } from '../elements.js'
import { configOf, orbitals, position } from '../electrons.js'
import { calorimetry, waterPath } from '../energy.js'
import { temperature } from '../measure.js'

// ---------- Chapter 1 ----------
export const STAIRS = [
  ['mega', 'M', 6], ['kilo', 'k', 3], ['base unit', '', 0], ['deci', 'd', -1], ['centi', 'c', -2],
  ['milli', 'm', -3], ['micro', 'µ', -6], ['nano', 'n', -9], ['pico', 'p', -12],
]

const f = (c) => Math.round(temperature(c, 'C', 'F').result)
export const TEMPS = [
  { label: 'Water boils', c: 100, f: f(100), k: 100 + 273 },
  { label: 'Water freezes', c: 0, f: f(0), k: 273 },
  { label: 'Absolute zero', c: -273, f: f(-273), k: 0 },
]

// Digits that count (true) and digits that do not (false), one flag per digit (the decimal point is not a digit).
export const SIGFIGS = [
  { text: '0.00450', flags: [0, 0, 0, 1, 1, 1].map(Boolean), count: 3, why: 'leading zeros never count' },
  { text: '1005', flags: [1, 1, 1, 1].map(Boolean), count: 4, why: 'zeros between digits count' },
  { text: '250.', flags: [1, 1, 1].map(Boolean), count: 3, why: 'trailing zeros count with a decimal point' },
  { text: '250', flags: [1, 1, 0].map(Boolean), count: 2, why: 'no decimal point: the trailing zero does not count' },
  { text: '2.50', flags: [1, 1, 1].map(Boolean), count: 3, why: 'a trailing zero after the decimal counts' },
]

// ---------- Chapter 2 ----------
export const SCIENTISTS = [
  { who: 'Democritus', when: '~400 BC', gist: '“Atomos”: matter is tiny uncuttable particles' },
  { who: 'Alchemists', when: '~300 BC–1600s', gist: 'Never made gold, but invented lab tools' },
  { who: 'Dalton', when: '1803', gist: 'Atoms are solid spheres', model: 'solid sphere' },
  { who: 'Becquerel', when: '1896', gist: 'Discovered radioactivity' },
  { who: 'Thomson', when: '1897', gist: 'Found the electron (cathode ray tube)', model: 'plum pudding' },
  { who: 'Rutherford', when: '1911', gist: 'Gold foil: tiny dense positive nucleus', model: 'nuclear atom' },
  { who: 'Bohr', when: '1913', gist: 'Electrons in fixed energy levels', model: 'planetary levels' },
  { who: 'Schrödinger', when: '1926', gist: 'Orbitals: the electron cloud', model: 'electron cloud' },
  { who: 'Chadwick', when: '1932', gist: 'Discovered the neutron' },
]

export const NUCLEAR = [
  { name: 'Alpha', sym: '⁴₂He', charge: '+2', a: 'A − 4', z: 'Z − 2', stop: 'paper or skin', parent: ['U', 238], mode: 'alpha decay', eq: '²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He', daughter: ['Th', 234] },
  { name: 'Beta', sym: '⁰₋₁e', charge: '−1', a: 'A same', z: 'Z + 1', stop: 'aluminum foil', parent: ['U', 239], mode: 'beta decay', eq: '²³⁹₉₂U → ²³⁹₉₃Np + ⁰₋₁e', daughter: ['Np', 239] },
  { name: 'Positron', sym: '⁰₊₁e', charge: '+1', a: 'A same', z: 'Z − 1', stop: 'thin metal', parent: ['Ac', 227], mode: 'positron decay', eq: '²²⁷₈₉Ac → ²²⁷₈₈Ra + ⁰₊₁e', daughter: ['Ra', 227] },
  { name: 'Gamma', sym: '⁰₀γ', charge: '0', a: 'A same', z: 'Z same', stop: 'thick lead or concrete', eq: 'pure energy, no new element' },
]

export const HALF_LIFE = [0, 1, 2, 3, 4].map(n => ({ n, pct: 100 / 2 ** n, grams: 80 / 2 ** n }))

// ---------- Chapter 3 ----------
const KIND_SETS = {
  alkali: [3, 11, 19, 37, 55, 87], alkaline: [4, 12, 20, 38, 56, 88], halogen: [9, 17, 35, 53, 85, 117], noble: [2, 10, 18, 36, 54, 86, 118],
  metalloid: [5, 14, 32, 33, 51, 52], nonmetal: [1, 6, 7, 8, 15, 16, 34], metal: [13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116],
}
export const KINDS = [
  ['alkali', 'Alkali metals'], ['alkaline', 'Alkaline earth metals'], ['transition', 'Transition metals'], ['inner', 'Inner transition (f-block)'],
  ['metal', 'Other metals'], ['metalloid', 'Metalloids'], ['nonmetal', 'Nonmetals'], ['halogen', 'Halogens'], ['noble', 'Noble gases'],
]
export function tableKind(z) {
  for (const [kind, set] of Object.entries(KIND_SETS)) if (set.includes(z)) return kind
  return (z >= 57 && z <= 70) || (z >= 89 && z <= 102) ? 'inner' : 'transition'
}
function tableCell(z) {
  if (z >= 57 && z <= 70) return { row: 9, col: 3 + (z - 57) }
  if (z >= 89 && z <= 102) return { row: 10, col: 3 + (z - 89) }
  const p = position(z)
  return { row: p.period, col: p.group }
}
export const TABLE = ELEMENT_LIST.map(({ z, symbol, name }) => ({ z, symbol, name, kind: tableKind(z), ...tableCell(z) }))

export const ORBITAL_EXAMPLES = [8, 17].map(Z => ({ Z, symbol: BY_Z(Z).symbol, rows: orbitals(configOf(Z)) }))

// ---------- Chapter 4 ----------
// Class VSEPR chart: [bonding pairs, lone pairs, shape, angle, example]
export const VSEPR = [
  [2, 0, 'Linear', '180°', 'CO₂'], [3, 0, 'Trigonal planar', '120°', 'BF₃'], [2, 1, 'Bent', '<120°', 'SO₂'],
  [4, 0, 'Tetrahedral', '109.5°', 'CH₄'], [3, 1, 'Trigonal pyramidal', '107°', 'NH₃'], [2, 2, 'Bent', '104.5°', 'H₂O'],
]
const DIRECTIONS = { 2: [180, 0], 3: [90, 210, 330], 4: [90, 270, 210, 330] }
// Where the pairs point around the central atom. Lone pairs take the first directions (as in the class drawings).
export function glyph(bonding, lone) {
  const dirs = DIRECTIONS[bonding + lone]
  return { lone: dirs.slice(0, lone), atoms: dirs.slice(lone).map(deg => ({ deg, wedge: bonding + lone === 4 && deg === 270 })) }
}

export const NAMING = [
  { tone: 'one', see: 'Metal in 1A, 2A, 3A, or Ag, Zn, Cd + nonmetal', type: 'Type I', how: 'metal name + nonmetal root + -ide', formula: 'NaCl', name: 'sodium chloride' },
  { tone: 'two', see: 'Any other metal (Fe, Cu, Pb, Sn, Cr, Mn…) + nonmetal', type: 'Type II', how: 'metal(Roman numeral = charge) + root + -ide', formula: 'FeCl3', name: 'iron(III) chloride' },
  { tone: 'three', see: 'Metal (or NH₄⁺) + polyatomic ion', type: 'Type III', how: 'metal + polyatomic name, parentheses only for 2 or more', formula: 'Ca(NO3)2', name: 'calcium nitrate' },
  { tone: 'cov', see: 'Two nonmetals', type: 'Covalent', how: 'prefixes (no mono- on the first element) + root + -ide', formula: 'N2O5', name: 'dinitrogen pentoxide' },
  { tone: 'acid', see: 'H first: H + nonmetal or polyatomic ion', type: 'Acid', how: 'hydro-…-ic (binary); -ate → -ic, -ite → -ous', formula: 'H2SO4', name: 'sulfuric acid' },
  { tone: 'base', see: 'Metal + OH', type: 'Base', how: 'metal + hydroxide', formula: 'NaOH', name: 'sodium hydroxide' },
  { tone: 'dia', see: 'H₂ N₂ O₂ F₂ Cl₂ Br₂ I₂ (the “Lucky 7”)', type: 'Diatomic', how: 'the element’s name', formula: 'O2', name: 'oxygen' },
  { tone: 'alk', see: 'CₙH₂ₙ₊₂', type: 'Alkane', how: 'meth, eth, prop, but, pent, hex, hept, oct, non, dec + -ane', formula: 'CH4', name: 'methane' },
]

// formula, name, charge, oxygens
export const OXYANIONS = [
  { family: 'Chlorine', ions: [['ClO', 'hypochlorite', -1, 1], ['ClO2', 'chlorite', -1, 2], ['ClO3', 'chlorate', -1, 3], ['ClO4', 'perchlorate', -1, 4]] },
  { family: 'Nitrogen', ions: [['NO2', 'nitrite', -1, 2], ['NO3', 'nitrate', -1, 3]] },
  { family: 'Sulfur', ions: [['SO3', 'sulfite', -2, 3], ['SO4', 'sulfate', -2, 4]] },
  { family: 'Phosphorus', ions: [['PO3', 'phosphite', -3, 3], ['PO4', 'phosphate', -3, 4]] },
]
export const CRISS = { cation: ['Al', 3], anion: ['O', 2], formula: 'Al2O3' }

// ---------- Chapter 5 ----------
export const HEAT_EXAMPLE = waterPath(35.0, -25.0, 83.0, { mText: '35.0' })

// Hot lead dropped into cool water: the heat the metal loses is the heat the water gains.
export const CALORIMETER = { mw: 50.0, Tw: 20.0, mm: 250.0, cm: 0.128, Tm: 100.0 }
export const CALORIMETER_TF = calorimetry(CALORIMETER, 'Tf').value
