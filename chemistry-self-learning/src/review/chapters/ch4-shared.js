// Chapter 4 shared tables and generators (data only; no UI, no dependency on the site's ionic.js engine).
// tools/keys-ch4.test.mjs re-derives every answer with src/ionic.js and src/nomenclature.js, so these
// generators are checked against the independent site engines.
import { subs, sup } from '../../sci.js'

export const f = subs                                        // 'Ca3N2' → 'Ca₃N₂'
export const chg = n => sup(`${n < 0 ? '-' : '+'}${Math.abs(n)}`) // class style, sign first: ⁺² ⁻¹
export const ionS = (formula, z) => `${f(formula)}${chg(z)}`
export const brk = (formula, z) => `[${f(formula)}]${chg(z)}`
export const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a }
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

// ---------------------------------------------------------------- the 26 class polyatomic ions
export const POLY = [
  { f: 'NH4', z: 1, name: 'ammonium', hook: 'The ONLY positive polyatomic ion. It acts like a metal cation and is written first.' },
  { f: 'C2H3O2', z: -1, name: 'acetate', alt: ['CH3COO'], hook: 'Vinegar. Also written CH₃COO⁻¹; in the class formula the C₂H₃ comes first.' },
  { f: 'ClO', z: -1, name: 'hypochlorite', hook: 'hypo- = under: the FEWEST oxygens (1) in the chlorine family.' },
  { f: 'HCO3', z: -1, name: 'hydrogen carbonate', alt: ['bicarbonate'], hook: 'Carbonate + one H⁺: the charge shrinks from −2 to −1.' },
  { f: 'IO3', z: -1, name: 'iodate', hook: 'Same pattern as chlorate and bromate: halogen + 3 O = -ate.' },
  { f: 'BrO3', z: -1, name: 'bromate', hook: 'Halogen + 3 O = -ate (like chlorate, iodate).' },
  { f: 'NO3', z: -1, name: 'nitrate', hook: 'Nick the Camel ate a Clam for Supper in Phoenix: Nitrate NO₃⁻¹.' },
  { f: 'ClO3', z: -1, name: 'chlorate', hook: 'the -ate member (3 O) of the chlorine family; one more O than chlorite.' },
  { f: 'NO2', z: -1, name: 'nitrite', hook: '-ite = one FEWER oxygen than the -ate (nitrate NO₃).' },
  { f: 'ClO2', z: -1, name: 'chlorite', hook: '-ite = one fewer O than chlorate (ClO₃).' },
  { f: 'MnO4', z: -1, name: 'permanganate', hook: 'Purple. The only −1 ion with a transition metal (Mn) in it: MnO₄.' },
  { f: 'CN', z: -1, name: 'cyanide', hook: 'Ends in -ide but is POLYATOMIC (C and N together). Do not split it.' },
  { f: 'ClO4', z: -1, name: 'perchlorate', hook: 'per- = the MOST oxygen (4) in the chlorine family.' },
  { f: 'CHO2', z: -1, name: 'formate', alt: ['HCOO'], hook: 'Formic acid (ant sting). One carbon, so one fewer C than acetate.' },
  { f: 'SCN', z: -1, name: 'thiocyanate', hook: 'Cyanate with S in place of O (thio- = sulfur). Written SCN.' },
  { f: 'OH', z: -1, name: 'hydroxide', hook: 'Ends in -ide but is POLYATOMIC. Metal + OH = a base.' },
  { f: 'CO3', z: -2, name: 'carbonate', hook: 'Nick the Camel…: Carbonate CO₃⁻² (the Camel).' },
  { f: 'O2', z: -2, name: 'peroxide', hook: 'Two O bonded together with −2 total. NOT oxide (O⁻²): Na₂O₂ does not reduce to NaO.' },
  { f: 'CrO4', z: -2, name: 'chromate', hook: 'Yellow chromate CrO₄⁻²; dichromate is two Cr and seven O.' },
  { f: 'SO4', z: -2, name: 'sulfate', hook: 'Nick the Camel ate a Clam for Supper: Sulfate SO₄⁻² (4 O).' },
  { f: 'Cr2O7', z: -2, name: 'dichromate', hook: 'di- = two Cr, 7 O. Orange.' },
  { f: 'SO3', z: -2, name: 'sulfite', hook: '-ite = one fewer O than sulfate (SO₄).' },
  { f: 'C2O4', z: -2, name: 'oxalate', hook: 'Two carbons, four oxygens. Never reduce it to CO₂.' },
  { f: 'AsO4', z: -3, name: 'arsenate', hook: 'Same pattern as phosphate (As is under P): AsO₄⁻³.' },
  { f: 'PO3', z: -3, name: 'phosphite', hook: '-ite = one fewer O than phosphate (PO₄).' },
  { f: 'PO4', z: -3, name: 'phosphate', hook: '…in Phoenix: Phosphate PO₄⁻³ (4 O, charge −3), the last word of the Nick the Camel sentence.' },
]
export const polyBy = formula => POLY.find(p => p.f === formula)
const polyByName = name => POLY.find(p => p.name === name)

// ---------------------------------------------------------------- ions used in binary ionic compounds
// Type I: one possible charge. [name, charge, why]
export const T1 = {
  Li: ['lithium', 1, 'group 1A'], Na: ['sodium', 1, 'group 1A'], K: ['potassium', 1, 'group 1A'], Rb: ['rubidium', 1, 'group 1A'], Cs: ['cesium', 1, 'group 1A'],
  Be: ['beryllium', 2, 'group 2A'], Mg: ['magnesium', 2, 'group 2A'], Ca: ['calcium', 2, 'group 2A'], Sr: ['strontium', 2, 'group 2A'], Ba: ['barium', 2, 'group 2A'],
  Al: ['aluminum', 3, 'group 3A'],
  Zn: ['zinc', 2, 'a Type I exception: always +2'], Cd: ['cadmium', 2, 'a Type I exception: always +2'], Ag: ['silver', 1, 'a Type I exception: always +1'],
}
// Type II: more than one possible charge, so the name needs a Roman numeral.
export const T2 = { Cu: 'copper', Fe: 'iron', Pb: 'lead', Sn: 'tin', Mn: 'manganese', Cr: 'chromium', Au: 'gold', Pt: 'platinum', Ni: 'nickel', Co: 'cobalt', Hg: 'mercury' }
export const OLD = { 'Fe+2': 'ferrous', 'Fe+3': 'ferric', 'Cu+1': 'cuprous', 'Cu+2': 'cupric', 'Sn+2': 'stannous', 'Sn+4': 'stannic' }
export const AN = {
  N: ['nitride', -3, 'nitrogen', 'group 5A'], P: ['phosphide', -3, 'phosphorus', 'group 5A'],
  O: ['oxide', -2, 'oxygen', 'group 6A'], S: ['sulfide', -2, 'sulfur', 'group 6A'],
  F: ['fluoride', -1, 'fluorine', 'group 7A'], Cl: ['chloride', -1, 'chlorine', 'group 7A'], Br: ['bromide', -1, 'bromine', 'group 7A'], I: ['iodide', -1, 'iodine', 'group 7A'],
}

// Build one ionic compound. cat: element symbol or 'NH4'. z: the cation charge (only needed for Type II). an: monatomic symbol or a polyatomic formula.
export function ionic(cat, z, an) {
  let c
  if (cat === 'NH4') c = { sym: 'NH4', z: 1, name: 'ammonium', poly: true, type: 3, why: 'the polyatomic ammonium ion (the only positive one)' }
  else if (T1[cat]) c = { sym: cat, z: T1[cat][1], name: T1[cat][0], poly: false, type: 1, why: T1[cat][2] }
  else if (T2[cat]) c = { sym: cat, z, name: `${T2[cat]}(${ROMAN[z]})`, poly: false, type: 2, why: `a Type II metal: the Roman numeral ${ROMAN[z]} is its charge, +${z}` }
  else throw new Error(`unknown cation ${cat}`)
  let a
  if (AN[an]) a = { sym: an, z: AN[an][1], name: AN[an][0], poly: false, why: `${AN[an][2]} is in ${AN[an][3]}` }
  else if (polyBy(an)) a = { sym: an, z: polyBy(an).z, name: polyBy(an).name, poly: true, why: 'a polyatomic ion that keeps its own name' }
  else throw new Error(`unknown anion ${an}`)
  const g = gcd(Math.abs(a.z), c.z)
  const nC = Math.abs(a.z) / g, nA = c.z / g
  const part = (x, n) => (n === 1 ? x.sym : x.poly ? `(${x.sym})${n}` : `${x.sym}${n}`)
  return { c, a, nC, nA, g, cancels: c.z === Math.abs(a.z), formula: part(c, nC) + part(a, nA), name: `${c.name} ${a.name}` }
}
export const stock = (cat, z) => `${T2[cat]}(${ROMAN[z]})`

// Steps for a "name → formula" question.
export function n2fSteps(k) {
  const { c, a } = k
  const out = [`Cation: **${c.name}** → ${ionS(c.sym, c.z)} (${c.why}). Anion: **${a.name}** → ${ionS(a.sym, a.z)} (${a.why}).`]
  if (k.cancels) out.push(`The charges +${c.z} and −${-a.z} already cancel, so just write the symbols: **${f(k.formula)}**.`)
  else {
    const raw = `${f(c.poly && Math.abs(a.z) > 1 ? `(${c.sym})` : c.sym)}${Math.abs(a.z) > 1 ? f(String(Math.abs(a.z))) : ''}${f(a.poly && c.z > 1 ? `(${a.sym})` : a.sym)}${c.z > 1 ? f(String(c.z)) : ''}`
    out.push(`Criss-cross (each charge number becomes the OTHER ion's subscript): ${raw}.`)
    if (k.g > 1) out.push(`Reduce: both subscripts divide by ${k.g} → **${f(k.formula)}**.`)
    else out.push(`Nothing to reduce${a.poly && k.nA > 1 || c.poly && k.nC > 1 ? '; parentheses go around the polyatomic ion because more than one is needed' : ''} → **${f(k.formula)}**.`)
  }
  out.push(`Check: ${k.nC} × (+${c.z}) + ${k.nA} × (−${-a.z}) = ${k.nC * c.z + k.nA * a.z} ✓`)
  return out
}

// Steps for a "formula → name" question.
export function f2nSteps(k) {
  const { c, a } = k
  const out = []
  const kind = c.type === 1 ? `${c.name} is ${c.why}, so it is a Type I metal with only one charge: no Roman numeral.`
    : c.type === 2 ? `${T2[c.sym]} is a Type II metal (more than one possible charge), so the name needs a Roman numeral.`
      : 'NH₄ is the ammonium ion (a polyatomic cation, charge +1): no Roman numeral.'
  out.push(`Classify: ${kind}${a.poly ? ` The anion ${f(a.sym)} is a polyatomic ion, so this is Type III.` : ''}`)
  if (c.type === 2) {
    out.push(`Find the cation charge from the anion: ${k.nA} × (−${-a.z}) = −${-k.nA * a.z}, so ${k.nC} ${f(c.sym)} must total +${-k.nA * a.z}, which makes each one +${c.z} → **${ROMAN[c.z]}**.`)
  } else out.push(`Charges: ${k.nC} × (+${c.z}) + ${k.nA} × (−${-a.z}) = 0 ✓ (just a check; no numeral needed).`)
  out.push(a.poly ? `The polyatomic ion keeps its own name: **${a.name}** (no -ide).` : `Nonmetal: change the ending to -ide → **${a.name}**.`)
  out.push(`Put it together: **${k.name}**.`)
  return out
}

// ---------------------------------------------------------------- covalent (molecular) naming
export const PRE = ['', 'mono', 'di', 'tri', 'tetra', 'penta', 'hexa', 'hepta', 'octa', 'nona', 'deca']
export const ELEM = {
  H: ['hydrogen', 'hydr'], B: ['boron', 'bor'], C: ['carbon', 'carb'], N: ['nitrogen', 'nitr'], O: ['oxygen', 'ox'], F: ['fluorine', 'fluor'],
  Si: ['silicon', 'silic'], P: ['phosphorus', 'phosph'], S: ['sulfur', 'sulf'], Cl: ['chlorine', 'chlor'], Se: ['selenium', 'selen'], As: ['arsenic', 'arsen'],
  Br: ['bromine', 'brom'], I: ['iodine', 'iod'], Te: ['tellurium', 'tellur'], Xe: ['xenon', 'xen'],
}
const VOWEL_FULL = { monoxide: 'monooxide', tetroxide: 'tetraoxide', pentoxide: 'pentaoxide', hexoxide: 'hexaoxide', heptoxide: 'heptaoxide', octoxide: 'octaoxide', nonoxide: 'nonaoxide', decoxide: 'decaoxide' }
// Every spelling a student might reasonably write for an ionic or molecular name.
export function spellings(name) {
  const set = new Set([name])
  for (const [short, full] of Object.entries(VOWEL_FULL)) if (name.includes(short)) set.add(name.replace(short, full))
  for (const s of [...set]) {
    if (s.includes('sulf')) set.add(s.replace(/sulf/g, 'sulph'))
    if (s.includes('phosphorus')) set.add(s.replace(/phosphorus/g, 'phosphorous'))
    if (s.includes('aluminum')) set.add(s.replace('aluminum', 'aluminium'))
    if (s.includes('cesium')) set.add(s.replace('cesium', 'caesium'))
  }
  return [...set]
}

// n1/n2 are the subscripts as written in the formula. Returns the formula, the name and worked steps.
export function covalent(a, n1, b, n2) {
  const formula = `${a}${n1 > 1 ? n1 : ''}${b}${n2 > 1 ? n2 : ''}`
  const first = `${n1 > 1 ? PRE[n1] : ''}${ELEM[a][0]}`
  const p2 = PRE[n2], root = ELEM[b][1]
  const dropped = root.startsWith('o') && /[ao]$/.test(p2) ? p2.slice(0, -1) : p2
  const name = `${first} ${dropped}${root}ide`
  const steps = [
    `Two nonmetals (${ELEM[a][0]} and ${ELEM[b][0]}), so this is a covalent compound: use PREFIXES, no Roman numerals, no charges.`,
    `First element: subscript ${n1} → ${n1 > 1 ? `**${PRE[n1]}**` : 'no prefix (never mono- on the first element)'}: **${first}**.`,
    `Second element: root of ${ELEM[b][0]} + -ide = ${root}ide; subscript ${n2} → **${p2}**${dropped !== p2 ? ` (drop the last letter of the prefix before "oxide": ${p2}+oxide → ${dropped}oxide)` : ''}.`,
    `Put it together: **${name}**.`,
  ]
  return { formula, name, accepts: spellings(name), steps, a, b, n1, n2 }
}
// Steps for name → formula, built from the same spec.
export function covalentToFormulaSteps(k) {
  return [
    `Prefixes turn into subscripts: ${k.n1 > 1 ? `${PRE[k.n1]} = ${k.n1}` : 'no prefix on the first element = 1'} ${ELEM[k.a][0]}; ${PRE[k.n2]} = ${k.n2} ${ELEM[k.b][0]}.`,
    `Write the symbols in the order named, each with its subscript (a 1 is not written): ${f(k.a)}${k.n1 > 1 ? f(String(k.n1)) : ''}${f(k.b)}${k.n2 > 1 ? f(String(k.n2)) : ''}.`,
    `Do NOT reduce: the prefixes tell you the exact atoms in one molecule. Answer: **${f(k.formula)}**.`,
  ]
}

// ---------------------------------------------------------------- acids
const ACID_STEM = { nitrate: 'nitric', nitrite: 'nitrous', sulfate: 'sulfuric', sulfite: 'sulfurous', phosphate: 'phosphoric', phosphite: 'phosphorous', chlorate: 'chloric', chlorite: 'chlorous', perchlorate: 'perchloric', hypochlorite: 'hypochlorous', carbonate: 'carbonic', acetate: 'acetic', formate: 'formic', chromate: 'chromic', dichromate: 'dichromic', oxalate: 'oxalic', permanganate: 'permanganic', bromate: 'bromic', iodate: 'iodic', arsenate: 'arsenic', thiocyanate: 'thiocyanic' }
const BINARY = { F: 'fluor', Cl: 'chlor', Br: 'brom', I: 'iod', S: 'sulfur', CN: 'cyan' }
export const BINARY_ACIDS = [['HF', 'F', 1], ['HCl', 'Cl', 1], ['HBr', 'Br', 1], ['HI', 'I', 1], ['H2S', 'S', 2], ['HCN', 'CN', 1]]
export const TERNARY_ACIDS = Object.keys(ACID_STEM)

// Returns { formula, name, steps } for the acid made from a binary anion key or a polyatomic ion name.
export function acid(key) {
  const poly = polyByName(key)
  if (poly) {
    const n = -poly.z
    const formula = `H${n > 1 ? n : ''}${poly.f}`
    const stem = ACID_STEM[key]
    const rule = key.endsWith('ate') ? ['-ate', '-ic'] : ['-ite', '-ous']
    return {
      formula, name: `${stem} acid`,
      steps: [
        `H plus a polyatomic ion (${f(poly.f)}${chg(poly.z)} = ${key}) → a TERNARY acid: do NOT use hydro-.`,
        `Change the ending: ${rule[0]} → ${rule[1]}, so ${key} → **${stem}**. Add the word "acid": **${stem} acid**.`,
        `Formula check: ${n} H⁺¹ balance${n === 1 ? 's' : ''} the −${n} charge → ${f(formula)}.`,
      ],
    }
  }
  const [formula, , n] = BINARY_ACIDS.find(x => x[1] === key)
  const stem = BINARY[key]
  const el = key === 'CN' ? 'cyanide' : AN[key][0]
  return {
    formula, name: `hydro${stem}ic acid`,
    steps: [
      `H plus ONE nonmetal (${el}) → a BINARY acid: hydro- + root + -ic + acid.`,
      `hydro + ${stem} + ic → **hydro${stem}ic acid**.`,
      `Formula check: ${n} H⁺¹ balance${n === 1 ? 's' : ''} the −${n} charge → ${f(formula)}.`,
    ],
  }
}
export const acidSpellings = name => spellings(name).map(s => s.replace(/\s+/g, ' '))

// ---------------------------------------------------------------- alkanes
export const ALKANE = ['', 'meth', 'eth', 'prop', 'but', 'pent', 'hex', 'hept', 'oct', 'non', 'dec']
export const alkane = n => ({ formula: `C${n > 1 ? n : ''}H${2 * n + 2}`, name: `${ALKANE[n]}ane`, n })

// ---------------------------------------------------------------- Lewis structures (class method)
export const VE = { H: 1, B: 3, C: 4, N: 5, O: 6, F: 7, Si: 4, P: 5, S: 6, Cl: 7, Se: 6, Br: 7, I: 7, As: 5 }
const HALOGEN = ['F', 'Cl', 'Br', 'I']
const canDouble = s => s !== 'H' && !HALOGEN.includes(s)
export const VSEPR = [
  { bp: 1, lp: 0, shape: 'linear', angle: '180°' },
  { bp: 2, lp: 0, shape: 'linear', angle: '180°' },
  { bp: 3, lp: 0, shape: 'trigonal planar', angle: '120°' },
  { bp: 2, lp: 1, shape: 'bent', angle: '<120°' },
  { bp: 4, lp: 0, shape: 'tetrahedral', angle: '109.5°' },
  { bp: 3, lp: 1, shape: 'trigonal pyramidal', angle: '107°' },
  { bp: 2, lp: 2, shape: 'bent', angle: '104.5°' },
]
export const chartRow = (bp, lp) => VSEPR.find(r => r.bp === bp && r.lp === lp)
const BOND = { 1: '–', 2: '=', 3: '≡' }
const choose = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r) }

// m: { center, outs: [symbols], charge }. Follows the class steps exactly (no formal charge).
export function lewis({ center, outs, charge = 0 }) {
  const n = outs.length
  const total = VE[center] + outs.reduce((s, o) => s + VE[o], 0) - charge
  const afterBonds = total - 2 * n
  const outerNeed = outs.reduce((s, o) => s + (o === 'H' ? 0 : 6), 0)
  const left = afterBonds - outerNeed
  if (left < 0 || left % 2) throw new Error(`bad electron count for ${center}${outs.join('')}`)
  const centralE = 2 * n + left
  if (centralE > 8) throw new Error('expanded octet is not part of the class method')
  const target = center === 'B' ? 6 : 8
  const extra = Math.max(0, (target - centralE) / 2)
  const eligible = outs.map((o, i) => (canDouble(o) ? i : -1)).filter(i => i >= 0)
  const orders = outs.map(() => 1)
  let structures = 1
  if (extra) {
    if (!eligible.length) throw new Error('no outside atom can double bond')
    const base = Math.floor(extra / eligible.length), r = extra % eligible.length
    eligible.forEach((i, j) => { orders[i] += base + (j < r ? 1 : 0) })
    if (r) structures = choose(eligible.length, r)
  }
  const outerLP = outs.map((o, i) => (o === 'H' ? 0 : 3 - (orders[i] - 1)))
  const bondPairs = orders.reduce((s, x) => s + x, 0)
  const lpTotal = outerLP.reduce((s, x) => s + x, 0) + left / 2
  if (2 * bondPairs + 2 * lpTotal !== total) throw new Error('electron bookkeeping failed')
  const row = chartRow(n, left / 2)
  if (!row) throw new Error(`no chart row for ${n},${left / 2}`)
  const d = n === 2 ? `${outs[0]}${BOND[orders[0]]}${center}${BOND[orders[1]]}${outs[1]}` : `${center}${outs.map((o, i) => `(${BOND[orders[i]]}${o})`).join('')}`
  return {
    total, n, centralLP: left / 2, extra, orders, outerLP, structures, resonance: structures > 1, shape: row.shape, angle: row.angle,
    bondPairs, lpTotal, polar: new Set(outs).size > 1 || left > 0, diagram: charge ? `[${d}]${chg(charge)}` : d,
  }
}

// Hand-entered facts for each molecule/ion used in the chapter (verified in tools/keys-ch4.test.mjs by an independent solver).
// ve: total valence e⁻ · bp / lp: bonding pairs and lone pairs on the CENTRAL atom · angle: number, or '<120'
export const MOLS = {
  CF4: { label: 'CF₄', center: 'C', outs: ['F', 'F', 'F', 'F'], ve: 32, bp: 4, lp: 0, shape: 'tetrahedral', angle: 109.5, polar: false, res: false },
  CO2: { label: 'CO₂', center: 'C', outs: ['O', 'O'], ve: 16, bp: 2, lp: 0, shape: 'linear', angle: 180, polar: false, res: false },
  HCN: { label: 'HCN', center: 'C', outs: ['H', 'N'], ve: 10, bp: 2, lp: 0, shape: 'linear', angle: 180, polar: true, res: false },
  NH4: { label: '[NH₄]⁺¹', center: 'N', outs: ['H', 'H', 'H', 'H'], charge: 1, ve: 8, bp: 4, lp: 0, shape: 'tetrahedral', angle: 109.5, polar: false, res: false },
  NO3: { label: '[NO₃]⁻¹', center: 'N', outs: ['O', 'O', 'O'], charge: -1, ve: 24, bp: 3, lp: 0, shape: 'trigonal planar', angle: 120, polar: false, res: true },
  CH4: { label: 'CH₄', center: 'C', outs: ['H', 'H', 'H', 'H'], ve: 8, bp: 4, lp: 0, shape: 'tetrahedral', angle: 109.5, polar: false, res: false },
  NH3: { label: 'NH₃', center: 'N', outs: ['H', 'H', 'H'], ve: 8, bp: 3, lp: 1, shape: 'trigonal pyramidal', angle: 107, polar: true, res: false },
  H2O: { label: 'H₂O', center: 'O', outs: ['H', 'H'], ve: 8, bp: 2, lp: 2, shape: 'bent', angle: 104.5, polar: true, res: false },
  SiF4: { label: 'SiF₄', center: 'Si', outs: ['F', 'F', 'F', 'F'], ve: 32, bp: 4, lp: 0, shape: 'tetrahedral', angle: 109.5, polar: false, res: false },
  NCl3: { label: 'NCl₃', center: 'N', outs: ['Cl', 'Cl', 'Cl'], ve: 26, bp: 3, lp: 1, shape: 'trigonal pyramidal', angle: 107, polar: true, res: false },
  PO4: { label: '[PO₄]⁻³', center: 'P', outs: ['O', 'O', 'O', 'O'], charge: -3, ve: 32, bp: 4, lp: 0, shape: 'tetrahedral', angle: 109.5, polar: false, res: false, noRes: true },
  ClO3: { label: '[ClO₃]⁻¹', center: 'Cl', outs: ['O', 'O', 'O'], charge: -1, ve: 26, bp: 3, lp: 1, shape: 'trigonal pyramidal', angle: 107, polar: true, res: false, noRes: true },
  ClO4: { label: '[ClO₄]⁻¹', center: 'Cl', outs: ['O', 'O', 'O', 'O'], charge: -1, ve: 32, bp: 4, lp: 0, shape: 'tetrahedral', angle: 109.5, polar: false, res: false, noRes: true },
  HSiP: { label: 'HSiP', center: 'Si', outs: ['H', 'P'], ve: 10, bp: 2, lp: 0, shape: 'linear', angle: 180, polar: true, res: false },
  ONF: { label: 'ONF', center: 'N', outs: ['O', 'F'], ve: 18, bp: 2, lp: 1, shape: 'bent', angle: '<120', polar: true, res: false },
  HCO2: { label: '[HCO₂]⁻¹', center: 'C', outs: ['H', 'O', 'O'], charge: -1, ve: 18, bp: 3, lp: 0, shape: 'trigonal planar', angle: 120, polar: true, res: true },
  SeO3: { label: 'SeO₃', center: 'Se', outs: ['O', 'O', 'O'], ve: 24, bp: 3, lp: 0, shape: 'trigonal planar', angle: 120, polar: false, res: true },
  NO2: { label: '[NO₂]⁻¹', center: 'N', outs: ['O', 'O'], charge: -1, ve: 18, bp: 2, lp: 1, shape: 'bent', angle: '<120', polar: true, res: true },
  BF3: { label: 'BF₃', center: 'B', outs: ['F', 'F', 'F'], ve: 24, bp: 3, lp: 0, shape: 'trigonal planar', angle: 120, polar: false, res: false },
  CBr4: { label: 'CBr₄', center: 'C', outs: ['Br', 'Br', 'Br', 'Br'], ve: 32, bp: 4, lp: 0, shape: 'tetrahedral', angle: 109.5, polar: false, res: false },
  SiS3: { label: '[SiS₃]⁻²', center: 'Si', outs: ['S', 'S', 'S'], charge: -2, ve: 24, bp: 3, lp: 0, shape: 'trigonal planar', angle: 120, polar: false, res: true },
  CO3: { label: '[CO₃]⁻²', center: 'C', outs: ['O', 'O', 'O'], charge: -2, ve: 24, bp: 3, lp: 0, shape: 'trigonal planar', angle: 120, polar: false, res: true },
  SO2: { label: 'SO₂', center: 'S', outs: ['O', 'O'], ve: 18, bp: 2, lp: 1, shape: 'bent', angle: '<120', polar: true, res: true },
  // diatomics have no central atom: the class chart row is (1 bonding pair, 0 lone pairs), linear, 180°
  N2: { label: 'N₂', diatomic: ['N', 'N', 3], ve: 10, bp: 1, lp: 0, shape: 'linear', angle: 180, polar: false, res: false },
  CO: { label: 'CO', diatomic: ['C', 'O', 3], ve: 10, bp: 1, lp: 0, shape: 'linear', angle: 180, polar: true, res: false },
  // extra molecules used in the extra practice and the two cumulative pools
  PH3: { label: 'PH₃', center: 'P', outs: ['H', 'H', 'H'], ve: 8, bp: 3, lp: 1, shape: 'trigonal pyramidal', angle: 107, polar: true, res: false },
  H2S: { label: 'H₂S', center: 'S', outs: ['H', 'H'], ve: 8, bp: 2, lp: 2, shape: 'bent', angle: 104.5, polar: true, res: false },
  SO3: { label: 'SO₃', center: 'S', outs: ['O', 'O', 'O'], ve: 24, bp: 3, lp: 0, shape: 'trigonal planar', angle: 120, polar: false, res: true },
  PCl3: { label: 'PCl₃', center: 'P', outs: ['Cl', 'Cl', 'Cl'], ve: 26, bp: 3, lp: 1, shape: 'trigonal pyramidal', angle: 107, polar: true, res: false },
  CH2Cl2: { label: 'CH₂Cl₂', center: 'C', outs: ['H', 'H', 'Cl', 'Cl'], ve: 20, bp: 4, lp: 0, shape: 'tetrahedral', angle: 109.5, polar: true, res: false },
  CHCl3: { label: 'CHCl₃', center: 'C', outs: ['H', 'Cl', 'Cl', 'Cl'], ve: 26, bp: 4, lp: 0, shape: 'tetrahedral', angle: 109.5, polar: true, res: false },
  SiH4: { label: 'SiH₄', center: 'Si', outs: ['H', 'H', 'H', 'H'], ve: 8, bp: 4, lp: 0, shape: 'tetrahedral', angle: 109.5, polar: false, res: false },
  CS2: { label: 'CS₂', center: 'C', outs: ['S', 'S'], ve: 16, bp: 2, lp: 0, shape: 'linear', angle: 180, polar: false, res: false },
  NF3: { label: 'NF₃', center: 'N', outs: ['F', 'F', 'F'], ve: 26, bp: 3, lp: 1, shape: 'trigonal pyramidal', angle: 107, polar: true, res: false },
  ClO2: { label: '[ClO₂]⁻¹', center: 'Cl', outs: ['O', 'O'], charge: -1, ve: 20, bp: 2, lp: 2, shape: 'bent', angle: 104.5, polar: true, res: false },
  SO4: { label: '[SO₄]⁻²', center: 'S', outs: ['O', 'O', 'O', 'O'], charge: -2, ve: 32, bp: 4, lp: 0, shape: 'tetrahedral', angle: 109.5, polar: false, res: false, noRes: true },
  OF2: { label: 'OF₂', center: 'O', outs: ['F', 'F'], ve: 20, bp: 2, lp: 2, shape: 'bent', angle: 104.5, polar: true, res: false },
  BCl3: { label: 'BCl₃', center: 'B', outs: ['Cl', 'Cl', 'Cl'], ve: 24, bp: 3, lp: 0, shape: 'trigonal planar', angle: 120, polar: false, res: false },
  H2CO: { label: 'H₂CO', center: 'C', outs: ['H', 'H', 'O'], ve: 12, bp: 3, lp: 0, shape: 'trigonal planar', angle: 120, polar: true, res: false },
  COCl2: { label: 'COCl₂', center: 'C', outs: ['O', 'Cl', 'Cl'], ve: 24, bp: 3, lp: 0, shape: 'trigonal planar', angle: 120, polar: true, res: false },
  IO3: { label: '[IO₃]⁻¹', center: 'I', outs: ['O', 'O', 'O'], charge: -1, ve: 26, bp: 3, lp: 1, shape: 'trigonal pyramidal', angle: 107, polar: true, res: false, noRes: true },
  SO3_2: { label: '[SO₃]⁻²', center: 'S', outs: ['O', 'O', 'O'], charge: -2, ve: 26, bp: 3, lp: 1, shape: 'trigonal pyramidal', angle: 107, polar: true, res: false, noRes: true },
  CCl4: { label: 'CCl₄', center: 'C', outs: ['Cl', 'Cl', 'Cl', 'Cl'], ve: 32, bp: 4, lp: 0, shape: 'tetrahedral', angle: 109.5, polar: false, res: false },
  CH3Cl: { label: 'CH₃Cl', center: 'C', outs: ['H', 'H', 'H', 'Cl'], ve: 14, bp: 4, lp: 0, shape: 'tetrahedral', angle: 109.5, polar: true, res: false },
  H3O: { label: '[H₃O]⁺¹', center: 'O', outs: ['H', 'H', 'H'], charge: 1, ve: 8, bp: 3, lp: 1, shape: 'trigonal pyramidal', angle: 107, polar: true, res: false },
  HF: { label: 'HF', diatomic: ['H', 'F', 1], ve: 8, bp: 1, lp: 0, shape: 'linear', angle: 180, polar: true, res: false },
  O2: { label: 'O₂', diatomic: ['O', 'O', 2], ve: 12, bp: 1, lp: 0, shape: 'linear', angle: 180, polar: false, res: false },
  Cl2: { label: 'Cl₂', diatomic: ['Cl', 'Cl', 1], ve: 14, bp: 1, lp: 0, shape: 'linear', angle: 180, polar: false, res: false },
}
export const angleText = a => (a === '<120' ? '<120°' : `${a}°`)
export const polarWord = p => (p ? 'polar' : 'nonpolar')

// Worked steps (class method) for one molecule.
export function lewisSteps(key) {
  const m = MOLS[key]
  if (m.diatomic) return diatomicSteps(key)
  const L = lewis(m)
  const z = m.charge ?? 0
  const sym = [m.center, ...m.outs]
  const counts = {}
  for (const s of sym) counts[s] = (counts[s] ?? 0) + 1
  const sumTxt = Object.entries(counts).map(([s, n]) => `${n > 1 ? `${n} × ` : ''}${s} ${VE[s]}`).join(' + ')
  const steps = [`Total valence electrons: ${sumTxt}${z ? ` = ${L.total + z}, ${z < 0 ? `+ ${-z} for the ${-z}− charge` : `− ${z} for the ${z}+ charge`} = **${L.total}**` : ` = **${L.total}**`}.`]
  const n = m.outs.length
  steps.push(`Arrange: ${m.center} in the center with ${n} outside atom${n > 1 ? 's' : ''}; ${n} single bond${n > 1 ? 's' : ''} use ${2 * n} e⁻, leaving ${L.total - 2 * n}.`)
  const outerNeed = m.outs.reduce((s, o) => s + (o === 'H' ? 0 : 6), 0)
  steps.push(outerNeed
    ? `Fill the outside atoms first (6 more e⁻ each${m.outs.includes('H') ? '; H already has its duet' : ''}): uses ${outerNeed}, leaving ${L.total - 2 * n - outerNeed}.`
    : `Outside atoms are all H: each already has its duet, so nothing is added to them. ${L.total - 2 * n} e⁻ left.`)
  steps.push(L.centralLP ? `Put the leftover ${2 * L.centralLP} e⁻ on the central atom: **${plural(L.centralLP, 'lone pair')}** on ${m.center}.` : `Nothing is left for ${m.center}: it has no lone pairs.`)
  if (L.extra) {
    steps.push(`${m.center} has only ${8 - 2 * L.extra} electrons around it (needs 8). ${L.extra === 1 ? 'Turn 1 lone pair from an outside atom into a second bond (a double bond).' : `Turn ${L.extra} lone pairs from the outside atoms into extra bonds (${m.outs.filter(o => o !== 'H' && !['F', 'Cl', 'Br', 'I'].includes(o)).length === 1 ? 'a triple bond' : 'double bonds'}).`}`)
  } else if (m.center === 'B') steps.push('Boron stops at 6 electrons: it is the standard exception, so no double bond is made.')
  else steps.push(`${m.center} already has an octet as written, so no double bonds are needed.`)
  steps.push(`Finished structure${L.resonance ? ' (one of the resonance forms)' : ''}: ${L.diagram}. Check: ${plural(L.bondPairs, 'bonding pair')} × 2 + ${plural(L.lpTotal, 'lone pair')} × 2 = ${L.total} e⁻ ✓`)
  steps.push(`Tally on the central atom (a double or triple bond counts as ONE): **${m.bp} bonding pair${m.bp > 1 ? 's' : ''}, ${m.lp} lone pair${m.lp === 1 ? '' : 's'}** → chart: **${m.shape}, ${angleText(m.angle)}**.`)
  steps.push(m.polar
    ? `Polarity: ${new Set(m.outs).size > 1 ? 'the outside atoms are DIFFERENT' : `there ${m.lp === 1 ? 'is a lone pair' : 'are lone pairs'} on ${m.center}`} → **polar**.`
    : `Polarity: all outside atoms are the same and ${m.center} has no lone pairs → **nonpolar**.`)
  steps.push(m.noRes ? 'Resonance: the all-single-bond structure already satisfies the octet rule, so the class method draws no double bonds. (Not asked on the class sheets.)'
    : m.res ? `Resonance: **yes**; the double bond can be placed on ${L.structures === 2 ? 'either of the 2' : `any of the ${L.structures}`} equivalent outside atoms, so draw ${L.structures === 2 ? 'both' : `all ${L.structures}`} forms with ↔ between them.`
      : 'Resonance: **no**; there is only one way to draw it.')
  return steps
}

function diatomicSteps(key) {
  const m = MOLS[key]
  const [a, b, order] = m.diatomic
  const same = a === b
  const word = { 1: 'single', 2: 'double', 3: 'triple' }[order]
  return [
    `Total valence electrons: ${a} ${VE[a]} + ${b} ${VE[b]} = **${m.ve}**.`,
    `Two atoms share electrons until BOTH have an octet (H would stop at a duet): that takes a **${word} bond** (${order} shared pairs), with ${(m.ve - 2 * order) / 2} lone pairs spread over the two atoms.`,
    `Finished structure: ${a}${BOND[order]}${b}. Check: ${plural(order, 'bonding pair')} × 2 + ${plural((m.ve - 2 * order) / 2, 'lone pair')} × 2 = ${m.ve} e⁻ ✓`,
    `A diatomic has no central atom, so the class chart row is **1 bonding pair (the ${word} bond counts as one), 0 lone pairs → linear, 180°**.`,
    same ? `Both atoms are the same element, so nothing makes one end different: **nonpolar**.` : `The two atoms are DIFFERENT, so the molecule is **polar**.`,
    'Resonance: **no**; there is only one way to draw it.',
  ]
}

// A worked-example block for one molecule (used in the notes).
export const molExample = (key, q) => {
  const m = MOLS[key]
  const steps = lewisSteps(key)
  const answer = `${m.label}: ${m.ve} valence e⁻ · ${m.bp} bonding pair${m.bp > 1 ? 's' : ''}, ${m.lp} lone pair${m.lp === 1 ? '' : 's'} · ${m.shape}, ${angleText(m.angle)} · ${polarWord(m.polar)}${m.noRes ? '' : m.res ? ' · resonance: yes' : ' · resonance: no'}`
  return { type: 'example', q: q ?? `Draw the Lewis structure of ${m.label}, then give its shape, angle and polarity.`, steps, answer }
}
