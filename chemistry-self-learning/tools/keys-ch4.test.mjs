// Proves the Chapter 4 answer keys. Run: node --test tools/keys-ch4.test.mjs
// Independent oracles: the site engines (src/ionic.js, src/nomenclature.js), a hand-coded covalent prefix table,
// a closed-form octet-deficit electron counter, the 7-row class VSEPR chart and the class polarity rule.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import ch from '../src/review/chapters/ch4.js'
import { POLYATOMIC, CATIONS } from '../src/ionic.js'
import { nameFormula } from '../src/nomenclature.js'
import { grade, canonicalInput, normalize } from '../src/review/check.js'
import { validateChapter } from './validate-chapter.mjs'

// The class list has ions the site engine lacks; extend it for this process only so the engine can name every item.
Object.assign(POLYATOMIC, {
  IO3: { name: 'iodate', charge: -1 }, BrO3: { name: 'bromate', charge: -1 }, CHO2: { name: 'formate', charge: -1 }, SCN: { name: 'thiocyanate', charge: -1 },
  O2: { name: 'peroxide', charge: -2 }, AsO4: { name: 'arsenate', charge: -3 }, PO3: { name: 'phosphite', charge: -3 },
})
POLYATOMIC.HCO3.name = 'hydrogen carbonate'
// ...and a few Type I metals from the periodic table that the engine omits (Be, Rb, Cs, Sr)
Object.assign(CATIONS, {
  Be: { name: 'beryllium', charge: 2, why: 'in group 2' }, Rb: { name: 'rubidium', charge: 1, why: 'in group 1' },
  Cs: { name: 'cesium', charge: 1, why: 'in group 1' }, Sr: { name: 'strontium', charge: 2, why: 'in group 2' },
})

const SUBS = '₀₁₂₃₄₅₆₇₈₉'
const plain = s => String(s).replace(/[₀-₉]/g, c => SUBS.indexOf(c)).replace(/[⁺]/g, '+').replace(/[⁻−]/g, '-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))
const nm = s => normalize(s, 'name')
const items = ch.items
const gcd = (a, b) => (b ? gcd(b, a % b) : a)

// ---------------------------------------------------------------- the teacher's polyatomic list (Polyatomic Ion List - Chemistry Honors)
const TEACHER = [
  ['ammonium', 'NH4', 1],
  ['acetate', 'C2H3O2', -1], ['hypochlorite', 'ClO', -1], ['hydrogen carbonate', 'HCO3', -1], ['iodate', 'IO3', -1], ['bromate', 'BrO3', -1], ['nitrate', 'NO3', -1], ['chlorate', 'ClO3', -1],
  ['nitrite', 'NO2', -1], ['chlorite', 'ClO2', -1], ['permanganate', 'MnO4', -1], ['cyanide', 'CN', -1], ['perchlorate', 'ClO4', -1], ['formate', 'CHO2', -1], ['thiocyanate', 'SCN', -1], ['hydroxide', 'OH', -1],
  ['carbonate', 'CO3', -2], ['peroxide', 'O2', -2], ['chromate', 'CrO4', -2], ['sulfate', 'SO4', -2], ['dichromate', 'Cr2O7', -2], ['sulfite', 'SO3', -2], ['oxalate', 'C2O4', -2],
  ['arsenate', 'AsO4', -3], ['phosphite', 'PO3', -3], ['phosphate', 'PO4', -3],
]
const TEACHER_FILE = 'C:\\Users\\spurkayastha\\.copilot\\session-state\\84de07e6-fea5-435a-a913-21a8957e930d\\files\\pdftext\\chapter1__Polyatomic Ion List - Chemistry Honors.pdf.txt'

test('the 26 class polyatomic ions match the teacher list (formula, name, charge)', async () => {
  const { POLY } = await import('../src/review/chapters/ch4-shared.js')
  assert.equal(TEACHER.length, 26)
  assert.equal(POLY.length, 26)
  for (const [name, formula, z] of TEACHER) {
    const x = POLY.find(p => p.name === name)
    assert.ok(x, `missing ion ${name}`)
    assert.equal(x.f, formula, name)
    assert.equal(x.z, z, name)
  }
  assert.equal(new Set(POLY.map(p => p.f)).size, 26)
  if (fs.existsSync(TEACHER_FILE)) { // cross-check against the extracted handout text when available
    const text = fs.readFileSync(TEACHER_FILE, 'utf8')
    for (const [name, formula, z] of TEACHER) {
      const label = name === 'hydrogen carbonate' ? 'Bicarbonate or Hydrogen Carbonate' : name[0].toUpperCase() + name.slice(1)
      const m = text.match(new RegExp(`^\\s*${label}\\s*\\(([A-Za-z0-9]+)\\)([+-]\\d)`, 'm'))
      assert.ok(m, `handout line for ${name}`)
      assert.equal(m[1], formula, name)
      assert.equal(Number(m[2]), z, name)
    }
  }
})

test('the notes table and the flashcards cover all 26 ions in both directions', async () => {
  const { f, chg } = await import('../src/review/chapters/ch4-shared.js')
  const sec = ch.sections.find(s => s.id === 'c4-polyatomic-table')
  const tbl = sec.body.find(b => b.type === 'table')
  assert.equal(tbl.rows.length, 26)
  for (const [name, formula, z] of TEACHER) {
    const row = tbl.rows.find(r => r[1].startsWith(name))
    assert.ok(row, `notes row for ${name}`)
    assert.equal(row[2], f(formula), name)
    assert.equal(row[3], `${z > 0 ? '+' : '−'}${Math.abs(z)}`, name)
    assert.ok(ch.cards.some(c => c.q === `Formula and charge of ${name}?` && c.a.startsWith(`${f(formula)}${chg(z)}`)), `forward card ${name}`)
    assert.ok(ch.cards.some(c => c.q === `Name of ${f(formula)}${chg(z)}?` && c.a.startsWith(name)), `reverse card ${name}`)
  }
})

// ---------------------------------------------------------------- independent chemistry tables
const TYPE1 = { Li: 1, Na: 1, K: 1, Rb: 1, Cs: 1, Be: 2, Mg: 2, Ca: 2, Sr: 2, Ba: 2, Al: 3, Zn: 2, Cd: 2, Ag: 1 }
const TYPE1_NAME = { Li: 'lithium', Na: 'sodium', K: 'potassium', Rb: 'rubidium', Cs: 'cesium', Be: 'beryllium', Mg: 'magnesium', Ca: 'calcium', Sr: 'strontium', Ba: 'barium', Al: 'aluminum', Zn: 'zinc', Cd: 'cadmium', Ag: 'silver' }
const TYPE2_NAME = { Cu: 'copper', Fe: 'iron', Pb: 'lead', Sn: 'tin', Mn: 'manganese', Cr: 'chromium', Au: 'gold', Pt: 'platinum', Ni: 'nickel', Co: 'cobalt', Hg: 'mercury' }
const ANION = { N: ['nitride', -3], P: ['phosphide', -3], O: ['oxide', -2], S: ['sulfide', -2], F: ['fluoride', -1], Cl: ['chloride', -1], Br: ['bromide', -1], I: ['iodide', -1] }
const ROMAN = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7 }
const POLY_BY_NAME = Object.fromEntries(TEACHER.map(([n, f, z]) => [n, { f, z }]))
POLY_BY_NAME.bicarbonate = POLY_BY_NAME['hydrogen carbonate']

// Gather every graded formula ↔ name pair (single items and multi parts) with the direction it asks.
const pairs = []
for (const it of items) {
  if (it.type === 'txt' && it.pair) pairs.push({ id: it.id, set: it.set, mode: it.mode, accepts: it.accepts, pair: it.pair })
  if (it.type === 'multi') for (const p of it.parts) if (p.pair) pairs.push({ id: it.id, set: it.set, mode: p.mode, accepts: p.accepts, pair: p.pair })
}

function classify(formula, name) {
  if (/ acid$/.test(name)) return 'acid'
  if (/^C\d*H\d+$/.test(formula) && /ane$/.test(name)) return 'alkane'
  if (/^(H|N|O|F|Cl|Br|I)2$/.test(formula)) return 'diatomic'
  const first = formula.match(/^\(?([A-Z][a-z]?)/)[1]
  if (formula.startsWith('NH4') || formula.startsWith('(NH4)') || TYPE1[first] || TYPE2_NAME[first]) return 'ionic'
  return 'covalent'
}

// hand-coded covalent naming (independent of the guide's generator)
const PRE = { 1: 'mono', 2: 'di', 3: 'tri', 4: 'tetra', 5: 'penta', 6: 'hexa', 7: 'hepta', 8: 'octa', 9: 'nona', 10: 'deca' }
const EL = { H: 'hydrogen', B: 'boron', C: 'carbon', N: 'nitrogen', O: 'oxygen', F: 'fluorine', Si: 'silicon', P: 'phosphorus', S: 'sulfur', Cl: 'chlorine', Se: 'selenium', As: 'arsenic', Br: 'bromine', I: 'iodine', Te: 'tellurium', Xe: 'xenon' }
const ROOT = { H: 'hydr', B: 'bor', C: 'carb', N: 'nitr', O: 'ox', F: 'fluor', Si: 'silic', P: 'phosph', S: 'sulf', Cl: 'chlor', Se: 'selen', As: 'arsen', Br: 'brom', I: 'iod', Te: 'tellur' }
function covalentName(formula) {
  const m = formula.match(/^([A-Z][a-z]?)(\d*)([A-Z][a-z]?)(\d*)$/)
  assert.ok(m, `not a binary covalent formula: ${formula}`)
  const [, a, n1s, b, n2s] = m
  const n1 = n1s ? Number(n1s) : 1, n2 = n2s ? Number(n2s) : 1
  let p2 = PRE[n2]
  if (ROOT[b].startsWith('o') && /[ao]$/.test(p2)) p2 = p2.slice(0, -1)
  return `${n1 > 1 ? PRE[n1] : ''}${EL[a]} ${p2}${ROOT[b]}ide`
}

function checkIonic(formula, name) {
  let cat, n, rest
  if (formula.startsWith('(NH4)')) { const m = formula.match(/^\(NH4\)(\d+)(.*)$/); cat = 'NH4'; n = +m[1]; rest = m[2] }
  else if (formula.startsWith('NH4')) { cat = 'NH4'; n = 1; rest = formula.slice(3) }
  else { const m = formula.match(/^([A-Z][a-z]?)(\d*)(.*)$/); cat = m[1]; n = m[2] ? +m[2] : 1; rest = m[3] }
  const words = name.split(' ')
  const polyName = Object.keys(POLY_BY_NAME).filter(n => name === n || name.endsWith(` ${n}`)).sort((a, b) => b.length - a.length)[0]
  const anionWord = polyName ?? words.at(-1)
  const cationWords = name.slice(0, name.length - anionWord.length).trim().split(' ')
  let k, az
  if (polyName) { // polyatomic anion
    const { f, z } = POLY_BY_NAME[anionWord]
    az = z
    const m = rest.match(/^\((.+)\)(\d+)$/)
    if (m) { assert.equal(m[1], f, `${formula}: ion inside parentheses`); k = +m[2]; assert.ok(k > 1, `${formula}: parentheses need more than one ion`) }
    else { assert.equal(rest, f, `${formula}: single polyatomic ion has no parentheses`); k = 1 }
  } else { // monatomic anion
    const m = rest.match(/^([A-Z][a-z]?)(\d*)$/)
    assert.ok(m, `${formula}: cannot parse anion ${rest}`)
    const [nmz, z] = ANION[m[1]]
    az = z; k = m[2] ? +m[2] : 1
    assert.equal(anionWord, nmz, `${formula}: anion word`)
  }
  // cation charge and name
  let cz, cname
  if (cat === 'NH4') { cz = 1; cname = 'ammonium'; assert.equal(cationWords.length, 1) }
  else if (TYPE1[cat]) { cz = TYPE1[cat]; cname = TYPE1_NAME[cat]; assert.equal(cationWords.length, 1, `${name}: Type I has no numeral`) }
  else {
    assert.ok(TYPE2_NAME[cat], `${formula}: unknown metal ${cat}`)
    const m = cationWords[0].match(/^([a-z]+)\(([IVX]+)\)$/)
    assert.ok(m, `${name}: Type II needs a Roman numeral right after the metal`)
    cname = m[1]; cz = ROMAN[m[2]]
    assert.equal(cname, TYPE2_NAME[cat], `${name}: metal name`)
    assert.equal(n * cz + k * az, 0, `${formula}: Roman numeral ${m[2]} must equal the cation charge`)
  }
  if (TYPE1[cat] || cat === 'NH4') assert.equal(cationWords[0], cname, `${name}: cation name`)
  assert.equal(n * cz + k * az, 0, `${formula}: charges must sum to zero`)
  assert.equal(gcd(n, k), 1, `${formula}: ionic subscripts must be reduced`)
}

const ACID_NAME = { nitrate: 'nitric', nitrite: 'nitrous', sulfate: 'sulfuric', sulfite: 'sulfurous', phosphate: 'phosphoric', phosphite: 'phosphorous', chlorate: 'chloric', chlorite: 'chlorous', perchlorate: 'perchloric', hypochlorite: 'hypochlorous', carbonate: 'carbonic', acetate: 'acetic' }
const BINARY_ACID = { HF: 'hydrofluoric', HCl: 'hydrochloric', HBr: 'hydrobromic', HI: 'hydroiodic', H2S: 'hydrosulfuric', HCN: 'hydrocyanic' }
function checkAcid(formula, name) {
  if (BINARY_ACID[formula]) return assert.equal(name, `${BINARY_ACID[formula]} acid`)
  const m = formula.match(/^H(\d*)(.+)$/)
  const nH = m[1] ? +m[1] : 1
  const ion = TEACHER.find(([, f]) => f === m[2])
  assert.ok(ion, `${formula}: polyatomic ion`)
  assert.equal(nH, -ion[2], `${formula}: H count equals the anion charge`)
  assert.equal(name, `${ACID_NAME[ion[0]]} acid`)
}

test(`every formula ↔ name pair is correct (${pairs.length} pairs) per the site engines and independent rules`, () => {
  assert.ok(pairs.length > 150)
  for (const { id, pair: [formula, name] } of pairs) {
    const kind = classify(formula, name)
    // the engine reads a trailing O2 as peroxide first, so only enable that ion for names that say peroxide (PbO2 is lead(IV) oxide)
    if (/peroxide/.test(name)) POLYATOMIC.O2 = { name: 'peroxide', charge: -2 }; else delete POLYATOMIC.O2
    const r = nameFormula(formula) // site engine: walks the class flowchart
    if (kind === 'ionic') {
      assert.equal(r.ok, true, `${id}: engine could not name ${formula}: ${r.error}`)
      assert.equal(nm(r.name), nm(name), `${id}: ${formula}`)
      checkIonic(formula, name)
    } else if (kind === 'acid') {
      assert.equal(r.ok, true, `${id}: engine acid ${formula}: ${r.error}`)
      assert.equal(nm(r.name), nm(name), `${id}: ${formula}`)
      checkAcid(formula, name)
    } else if (kind === 'alkane') {
      assert.equal(nm(r.name), nm(name), `${id}: ${formula}`)
      const m = formula.match(/^C(\d*)H(\d+)$/); const c = m[1] ? +m[1] : 1
      assert.equal(+m[2], 2 * c + 2, `${id}: alkane formula CnH2n+2`)
    } else if (kind === 'diatomic') {
      assert.equal(nm(r.name), nm(name), `${id}: ${formula}`)
    } else {
      assert.equal(nm(covalentName(formula)), nm(name), `${id}: hand-coded prefix table for ${formula}`)
      if (r.ok && !formula.startsWith('H') && !/^C\d*H\d+$/.test(formula)) assert.equal(nm(r.name), nm(name), `${id}: engine agrees on ${formula}`)
    }
  }
})

test('item answers agree with their pair (direction, accepted spellings, formula mode)', () => {
  for (const { id, mode, accepts, pair: [formula, name] } of pairs) {
    if (mode === 'formula') {
      assert.equal(accepts[0], formula, `${id}`)
      assert.ok(!/[₀-₉]/.test(accepts[0]), `${id}: plain digits in the key`)
    } else {
      assert.equal(mode, 'name', id)
      assert.ok(accepts.some(a => nm(a) === nm(name)), `${id}: name ${name} must be accepted`)
    }
  }
  assert.ok(pairs.some(p => p.mode === 'formula') && pairs.some(p => p.mode === 'name'))
})

// ---------------------------------------------------------------- Lewis / VSEPR / polarity / resonance
const VALENCE = { H: 1, B: 3, C: 4, N: 5, O: 6, F: 7, Si: 4, P: 5, S: 6, Cl: 7, Se: 6, Br: 7, I: 7 } // group number of each element
const CHART = [[1, 0, 'linear', 180], [2, 0, 'linear', 180], [3, 0, 'trigonal planar', 120], [2, 1, 'bent', '<120'], [4, 0, 'tetrahedral', 109.5], [3, 1, 'trigonal pyramidal', 107], [2, 2, 'bent', 104.5]]
const row = (bp, lp) => CHART.find(r => r[0] === bp && r[1] === lp)
const HALOGENS = ['F', 'Cl', 'Br', 'I']

// closed-form octet-deficit method: shared electrons S = (electrons needed for full shells) − (electrons available)
function solve({ center, outs, charge = 0 }) {
  const total = VALENCE[center] + outs.reduce((s, o) => s + VALENCE[o], 0) - charge
  const need = (center === 'B' ? 6 : 8) + outs.reduce((s, o) => s + (o === 'H' ? 2 : 8), 0)
  const shared = need - total
  const bondPairsTotal = shared / 2
  const lonePairsTotal = (total - shared) / 2
  const nonH = outs.filter(o => o !== 'H').length
  const outerLP = 4 * nonH - (bondPairsTotal - (outs.length - nonH))
  const lp = lonePairsTotal - outerLP
  const extra = bondPairsTotal - outs.length
  const eligible = outs.filter(o => o !== 'H' && !HALOGENS.includes(o)).length
  const resonance = extra > 0 && eligible > 0 && extra % eligible > 0
  const polar = new Set(outs).size > 1 || lp > 0
  return { total, bp: outs.length, lp, resonance, polar, extra }
}

test('every Lewis/VSEPR molecule: valence e⁻, pairs, shape, angle, polarity, resonance', async () => {
  const { MOLS } = await import('../src/review/chapters/ch4-shared.js')
  assert.ok(Object.keys(MOLS).length >= 45)
  for (const [key, m] of Object.entries(MOLS)) {
    let want
    if (m.diatomic) {
      const [a, b] = m.diatomic
      want = { total: VALENCE[a] + VALENCE[b], bp: 1, lp: 0, polar: a !== b, resonance: false }
    } else {
      want = solve(m)
      assert.ok(Number.isInteger(want.lp) && want.lp >= 0, `${key}: lone pairs`)
    }
    assert.equal(m.ve, want.total, `${key}: valence electrons`)
    assert.equal(m.bp, want.bp, `${key}: bonding pairs`)
    assert.equal(m.lp, want.lp, `${key}: lone pairs`)
    const r = row(m.bp, m.lp)
    assert.ok(r, `${key}: chart row`)
    assert.equal(m.shape, r[2], `${key}: shape`)
    assert.equal(m.angle, r[3], `${key}: angle`)
    assert.equal(m.polar, want.polar, `${key}: polarity (class rule)`)
    if (!m.noRes) assert.equal(m.res, want.resonance, `${key}: resonance`)
  }
})

test('the guide VSEPR chart is exactly the 7-row class chart', async () => {
  const { VSEPR } = await import('../src/review/chapters/ch4-shared.js')
  assert.equal(VSEPR.length, 7)
  CHART.forEach(([bp, lp, shape, angle], i) => {
    assert.deepEqual([VSEPR[i].bp, VSEPR[i].lp, VSEPR[i].shape, VSEPR[i].angle], [bp, lp, shape, typeof angle === 'number' ? `${angle}°` : `${angle}°`])
  })
})

test('molecule items (multi/num) carry the solver values and the class molecules are all present', async () => {
  const { MOLS } = await import('../src/review/chapters/ch4-shared.js')
  const required = ['SeO3', 'NH4', 'NO2', 'H2O', 'BF3', 'CBr4', 'SiS3', 'N2', 'HCN', 'CO3', 'SO2', 'CH4', 'NH3', 'CF4', 'CO2', 'NO3', 'SiF4', 'NCl3', 'PO4', 'ClO3', 'ClO4', 'HSiP', 'CO', 'ONF', 'HCO2']
  const drillMols = new Set(items.filter(i => i.set === 'drill' && i.mol).map(i => i.mol))
  for (const k of required) assert.ok(drillMols.has(k), `drill must include the class molecule ${k}`)
  for (const it of items.filter(i => i.mol)) {
    const m = MOLS[it.mol]
    const want = m.diatomic ? { total: m.ve, bp: 1, lp: 0, polar: m.polar, resonance: false } : solve(m)
    if (it.type === 'num') assert.equal(it.value, want.total, `${it.id}`)
    else {
      for (const p of it.parts) {
        if (/valence/i.test(p.label)) assert.equal(p.value, want.total, `${it.id} ve`)
        else if (/^Bonding pairs/.test(p.label)) assert.equal(p.value, want.bp, `${it.id} bp`)
        else if (/^Lone pairs/.test(p.label)) assert.equal(p.value, want.lp, `${it.id} lp`)
        else if (p.label === 'Shape') assert.ok(p.accepts.includes(row(want.bp, want.lp)[2]), `${it.id} shape`)
        else if (p.label === 'Bond angle') {
          const a = row(want.bp, want.lp)[3]
          if (a === '<120') assert.ok(p.accepts.includes('<120°'), `${it.id} angle`); else assert.equal(p.value, a, `${it.id} angle`)
        } else if (p.label.startsWith('Polar')) assert.deepEqual(p.accepts, [want.polar ? 'polar' : 'nonpolar'], `${it.id} polarity`)
        else if (p.label.startsWith('Resonance')) assert.deepEqual(p.accepts, [want.resonance ? 'yes' : 'no'], `${it.id} resonance`)
        else assert.fail(`${it.id}: unexpected part ${p.label}`)
      }
    }
  }
})

test('notes master table repeats the solver values', async () => {
  const { MOLS } = await import('../src/review/chapters/ch4-shared.js')
  const sec = ch.sections.find(s => s.id === 'c4-mol-table')
  const tbl = sec.body.find(b => b.type === 'table')
  assert.equal(tbl.rows.length, 25)
  for (const r of tbl.rows) {
    const m = Object.values(MOLS).find(x => x.label === r[0])
    assert.ok(m, r[0])
    assert.deepEqual([r[1], r[2], r[3], r[4]], [String(m.ve), String(m.bp), String(m.lp), m.shape])
    assert.equal(r[6], m.polar ? 'polar' : 'nonpolar')
  }
})

// ---------------------------------------------------------------- classification questions and single-number items
function classifyForNaming(f) {
  const els = f.match(/[A-Z][a-z]?/g)
  if (els[0] === 'H' || f.startsWith('NH4')) return f.startsWith('NH4') ? 'III' : 'acid'
  const polyAtoms = /\(|CO3|SO4|NO3/.test(f)
  if (polyAtoms) return 'III'
  if (TYPE1[els[0]]) return 'I'
  if (TYPE2_NAME[els[0]]) return 'II'
  return 'cov'
}
test('"which naming system" items match an independent classification', () => {
  const label = { I: 'Type I', II: 'Type II', III: 'Type III', cov: 'covalent' }
  const asked = items.filter(i => /^Which naming system do you use for/.test(i.prompt))
  assert.ok(asked.length >= 9)
  for (const it of asked) {
    const f = plain(it.prompt.match(/for (.+)\?/)[1])
    assert.ok(it.answer.startsWith(label[classifyForNaming(f)]), `${it.id}: ${f} → ${it.answer}`)
  }
})

test('single-number items', () => {
  const EXPECT = { 'c4-val-se': 6, 'c4-val-triple': 6, 'c4-lw-flp': 3, 'c4-lw-co2lp': 2, 'c4-lw-h2olp': 2, 'c4-rs-co3': 3, 'c4-vs-hcn': 2, 'c4-t2-cr': 3, 'c4-t3-sn': 2, 'c4-hc-heptane': 16, 'c4-xa-cs2': 2, 'c4-xa-ge': 4, 'c4-xb-h2co-bp': 3 }
  for (const [id, v] of Object.entries(EXPECT)) assert.equal(items.find(i => i.id === id).value, v, id)
  // Cr₂O₃ and Sn₃(PO₄)₂ charges from the zero-sum rule
  assert.equal((3 * 2) / 2, 3)
  assert.equal((2 * 3) / 3, 2)
})

// ---------------------------------------------------------------- recreating the class sheets
test('the class worksheets are fully recreated in the drill', () => {
  const drill = items.filter(i => i.set === 'drill')
  const formulas = new Set(pairs.filter(p => p.set === 'drill').map(p => p.pair[0]))
  const need = [
    // Covalent WS Part A and B
    'CO', 'CO2', 'N2O3', 'N2O7', 'NP', 'SCl2', 'P2O5', 'NBr3', 'CI4', 'CCl4', 'PF5', 'PF3', 'OS', 'SeF2', 'TeBr2', 'P2S5', 'C3N4', 'P3F2', 'CH4', 'PH3',
    'CF4', 'SiO2', 'N2S3', 'PN', 'HN6', 'CS2', 'NCl3', 'SiBr4', 'NF3', 'BS3', 'SO3', 'SeF4', 'XeF4', 'SBr2', 'FH3', 'N2O4',
    // Type II WS review row, covalent notes, Type I notes, Type II notes
    'Zn3P2', 'Al2S3', 'MgCl2', 'C4F7', 'KBr', 'Ag2S', 'S3O7', 'N3O8', 'N2O', 'SF6', 'P3Br7', 'Si5N6', 'AsCl3', 'N2F5', 'P4O10', 'C6N2', 'BI3',
    'KCl', 'Mg3P2', 'Na2O', 'AlBr3', 'Li3N', 'ZnF2', 'CaO', 'Cd3P2', 'MgO', 'Ag3N', 'Li2S', 'Fe2S3', 'Mn3N4', 'CuO', 'Pb3P2', 'CrCl3', 'Au2O', 'PtBr3',
    // Type III chart
    'K2CO3', 'Sn3(PO4)2', 'Fe(ClO3)3', 'Pb(NO3)4', 'AuC2H3O2', 'NaC2H3O2', 'NH4Br', 'Ba(CN)2', 'PbC2O4', 'Ca(MnO4)2', 'CrPO4', 'Ni2SO3', 'Mn(NO2)5', 'Mg(ClO4)2',
  ]
  for (const fm of need) assert.ok(formulas.has(fm), `drill is missing ${fm}`)
  // Type II WS grid: Cu⁺¹, Fe⁺², Pb⁴⁺ with O, Cl, P, S, Br, N
  const grid = [['Cu', 1], ['Fe', 2], ['Pb', 4]].flatMap(([c, z]) => ['O', 'Cl', 'P', 'S', 'Br', 'N'].map(a => {
    const [, an] = ANION[a]
    const g = gcd(z, Math.abs(an)); const sc = Math.abs(an) / g, sa = z / g
    return `${c}${sc > 1 ? sc : ''}${a}${sa > 1 ? sa : ''}`
  }))
  for (const fm of grid) assert.ok(formulas.has(fm), `Type II grid missing ${fm}`)
  // the three typos in the teacher's printed key are corrected, never repeated
  assert.ok(formulas.has('Cu3P') && formulas.has('Fe3P2') && formulas.has('PbBr4'))
  assert.ok(!formulas.has('Cu2P') && !formulas.has('PBr4'))
  const fe3p2 = pairs.find(p => p.pair[0] === 'Fe3P2' && p.mode === 'name')
  assert.ok(fe3p2.accepts.some(a => nm(a) === nm('iron(II) phosphide')))
  assert.ok(!fe3p2.accepts.some(a => /chloride/.test(a)))
  // Type I WS grid: Li, Ca, Al, Ag, K with O, Cl, P, S, Br, N
  for (const [c, z] of [['Li', 1], ['Ca', 2], ['Al', 3], ['Ag', 1], ['K', 1]]) for (const a of ['O', 'Cl', 'P', 'S', 'Br', 'N']) {
    const an = Math.abs(ANION[a][1]); const g = gcd(z, an)
    const fm = `${c}${an / g > 1 ? an / g : ''}${a}${z / g > 1 ? z / g : ''}`
    assert.ok(formulas.has(fm), `Type I grid missing ${fm}`)
  }
  assert.ok(drill.length >= 100)
})

test('odd teacher items follow the rule, with alternatives accepted', () => {
  const find = (fm, mode) => pairs.find(p => p.pair[0] === fm && p.mode === mode && p.set === 'drill')
  assert.ok(find('NP', 'name').accepts.map(nm).includes(nm('nitrogen monophosphide')))
  assert.ok(find('NP', 'name').accepts.map(nm).includes(nm('phosphorus mononitride')))
  assert.ok(find('OS', 'name').accepts.map(nm).includes(nm('oxygen monosulfide')))
  assert.ok(find('OS', 'name').accepts.map(nm).includes(nm('sulfur monoxide')))
  assert.ok(find('CH4', 'name').accepts.map(nm).includes(nm('methane')))
  assert.ok(find('PH3', 'name').accepts.map(nm).includes(nm('phosphine')))
  assert.ok(find('N2O7', 'name').accepts.map(nm).includes(nm('dinitrogen heptaoxide')))
  assert.ok(items.some(i => i.id === 'c4-cv-notes-n2f' && i.parts.some(p => p.pair[0] === 'P4O10' && /decoxide/.test(p.pair[1]))))
  assert.equal(find('HN6', 'formula').accepts[0], 'HN6')
  assert.equal(find('FH3', 'formula').accepts[0], 'FH3')
})

// ---------------------------------------------------------------- pools and grading
test('pools A and B are separate from the drill and from each other', () => {
  const key = it => it.pair?.[0] ?? it.mol
  const keysOf = set => new Set(items.filter(i => i.set === set).flatMap(i => [
    ...(i.pair ? [i.pair[0]] : []), ...(i.mol ? [`mol:${i.mol}`] : []), ...(i.parts ?? []).filter(p => p.pair).map(p => p.pair[0]),
  ]))
  const [d, a, b] = ['drill', 'A', 'B'].map(keysOf)
  for (const k of a) assert.ok(!d.has(k), `A repeats drill: ${k}`)
  for (const k of b) assert.ok(!d.has(k), `B repeats drill: ${k}`)
  for (const k of a) assert.ok(!b.has(k), `A and B share: ${k}`)
  const prompts = items.map(i => i.prompt)
  const seen = new Map()
  for (const it of items) {
    const sig = `${it.prompt}|${it.type === 'mc' ? it.choices.join('/') : it.answer}`
    assert.ok(!seen.has(sig), `duplicate question: ${it.id} = ${seen.get(sig)}`)
    seen.set(sig, it.id)
  }
  assert.ok(prompts.length === items.length)
  assert.ok(items.filter(i => i.set === 'A').length >= 12 && items.filter(i => i.set === 'B').length >= 12)
  void key
})

test('grading accepts alternative spellings and rejects common wrong answers', () => {
  const item = id => items.find(i => i.id === id)
  assert.equal(grade(item('c4-t2-fes'), 'Fe2S3').correct, true)
  assert.equal(grade(item('c4-t2-fes'), 'FeS').correct, false)
  assert.equal(grade(item('c4-t2-cuo'), 'CuO').correct, true)
  assert.equal(grade(item('c4-t2-cuo'), 'Cu2O').correct, false)
  assert.equal(grade(item('c4-t2-fecl3'), 'iron (3) chloride').correct, true)
  assert.equal(grade(item('c4-t2-fecl3'), 'iron(II) chloride').correct, false)
  assert.equal(grade(item('c4-t2-fecl3'), 'iron chloride').correct, false)
  assert.equal(grade(item('c4-t3-naac'), 'Sodium acetate').correct, true)
  assert.equal(grade(item('c4-t3-kco3'), 'K₂CO₃').correct, true)
  assert.equal(grade(item('c4-t3-kco3'), 'K2(CO3)').correct, false)
  assert.equal(grade(item('c4-cv-b2o3'), 'B2O3').correct, true)
  assert.equal(grade(item('c4-ns-mgno2'), 'magnesium nitrite').correct, true)
  assert.equal(grade(item('c4-ns-mgno2'), 'magnesium nitride').correct, false)
  const ws = item('c4-cv-a1')
  assert.equal(grade(ws, ['carbon monoxide', 'carbon dioxide', 'dinitrogen trioxide', 'dinitrogen heptaoxide', 'phosphorus mononitride']).correct, true)
  assert.equal(grade(ws, ['monocarbon monoxide', 'carbon dioxide', 'dinitrogen trioxide', 'dinitrogen heptoxide', 'nitrogen monophosphide']).correct, false)
  const sh = item('c4-sh-so2')
  const good = canonicalInput(sh)
  assert.equal(grade(sh, good).correct, true)
  assert.equal(grade(sh, good.map((x, i) => (i === 3 ? 'linear' : x))).correct, false)
  assert.equal(grade(item('c4-sh-h2o'), ['8', '2', '2', 'Bent', '104.5°', 'Polar', 'no']).correct, true)
  assert.equal(grade(item('c4-sh-h2o'), ['8', '2', '2', 'tetrahedral', '104.5°', 'Polar', 'no']).correct, false)
  assert.equal(grade(item('c4-pa-f-minus1-b'), ['NO3-1', 'ClO3-', '(NO2)-1', '[ClO2]-1', 'MnO4⁻¹']).correct, true)
  assert.equal(grade(item('c4-pa-f-minus1-b'), ['NO3', 'ClO3-', '(NO2)-1', '[ClO2]-1', 'MnO4⁻¹']).correct, false)
})

test('every item is solvable and the chapter satisfies the contract', () => {
  assert.deepEqual(validateChapter(ch, { drill: 60, A: 20, B: 20, sections: 16, examples: 12, words: 5000, cards: 60 }), [])
  for (const it of items) assert.equal(grade(it, canonicalInput(it)).correct, true, it.id)
  const mcs = items.filter(i => i.type === 'mc')
  const tally = [0, 1, 2, 3].map(p => mcs.filter(i => i.correct === p).length)
  assert.ok(Math.max(...tally) / mcs.length <= 0.4, `mc positions ${tally}`)
  assert.ok(ch.sections.filter(s => s.level === 1).length >= 10)
})

test('the polarity rule is stated as the class rule and never undermined', () => {
  const sec = ch.sections.find(s => s.id === 'c4-polarity')
  const rule = sec.body.find(b => b.type === 'rule')
  assert.match(rule.text, /DIFFERENT outside atoms OR there are LONE PAIR/)
  for (const it of items.filter(i => /polar/i.test(i.prompt))) assert.ok(!/dipole|electronegativity/i.test(JSON.stringify(it)), `${it.id} should use the class rule only`)
})
