import test from 'node:test'
import assert from 'node:assert/strict'
import { CALORIMETER, CALORIMETER_TF, CRISS, HALF_LIFE, HEAT_EXAMPLE, KINDS, NAMING, NUCLEAR, ORBITAL_EXAMPLES, OXYANIONS, SCIENTISTS, SIGFIGS, STAIRS, TABLE, TEMPS, VSEPR, glyph, tableKind } from '../src/review/visualData.js'
import { THEORY } from '../src/ch2-data.js'
import { decay, nuclide } from '../src/atomic.js'
import { nameFormula } from '../src/nomenclature.js'
import { ionic, POLYATOMIC } from '../src/ionic.js'

// Independent significant-figure counter.
function sigCount(s) {
  const hasPoint = s.includes('.')
  const digits = s.replace('.', '')
  const start = digits.search(/[1-9]/)
  let tail = digits.slice(start)
  if (!hasPoint) tail = tail.replace(/0+$/, '')
  return tail.length
}

test('metric staircase matches the class reference sheet, largest unit first', () => {
  assert.deepEqual(STAIRS.map(s => s[1]), ['M', 'k', '', 'd', 'c', 'm', 'µ', 'n', 'p'])
  assert.deepEqual(STAIRS.map(s => s[2]), [6, 3, 0, -1, -2, -3, -6, -9, -12])
})

test('temperature fixed points follow the class formulas (K = °C + 273)', () => {
  assert.deepEqual(TEMPS.map(t => [t.c, t.f, t.k]), [[100, 212, 373], [0, 32, 273], [-273, -459, 0]])
})

test('every significant-figure example is counted correctly and its highlighted digits match the rules', () => {
  for (const { text, flags, count } of SIGFIGS) {
    assert.equal(count, sigCount(text), text)
    const digitsOnly = text.replace('.', '')
    assert.equal(flags.length, digitsOnly.length, `${text} flag count`)
    assert.equal(flags.filter(Boolean).length, count, `${text} highlighted digits`)
  }
})

test('the scientist timeline has the nine class scientists in date order, matching the site timeline', () => {
  assert.equal(SCIENTISTS.length, 9)
  assert.deepEqual(SCIENTISTS.map(s => s.when), THEORY.map(t => t.when))
  assert.deepEqual(SCIENTISTS.map(s => s.who.replace('Alchemists', 'Alchemy')), THEORY.map(t => t.who))
})

test('nuclear decay examples balance and name the right daughter; A and Z rules match the table', () => {
  for (const n of NUCLEAR.filter(x => x.parent)) {
    const d = decay(nuclide(...n.parent), n.mode)
    assert.equal(d.product.sym, n.daughter[0], n.name)
    assert.equal(d.product.A, n.daughter[1], n.name)
    const parent = nuclide(...n.parent)
    const dZ = d.product.Z - parent.Z, dA = d.product.A - parent.A
    assert.equal(n.z, dZ === 0 ? 'Z same' : `Z ${dZ > 0 ? '+' : '−'} ${Math.abs(dZ)}`)
    assert.equal(n.a, dA === 0 ? 'A same' : `A ${dA > 0 ? '+' : '−'} ${Math.abs(dA)}`)
  }
  assert.deepEqual(NUCLEAR.map(n => n.name), ['Alpha', 'Beta', 'Positron', 'Gamma'])
})

test('half-life bars halve each time: 100%, 50%, 25%, 12.5%, 6.25% (80 g → 5 g)', () => {
  assert.deepEqual(HALF_LIFE.map(h => h.pct), [100, 50, 25, 12.5, 6.25])
  assert.deepEqual(HALF_LIFE.map(h => h.grams), [80, 40, 20, 10, 5])
})

test('the periodic table layout places all 118 elements once, in the class positions, with correct families', () => {
  assert.equal(TABLE.length, 118)
  assert.equal(new Set(TABLE.map(c => `${c.row},${c.col}`)).size, 118, 'no two elements share a cell')
  const at = sym => TABLE.find(c => c.symbol === sym)
  assert.deepEqual([at('H').row, at('H').col, at('He').row, at('He').col], [1, 1, 1, 18])
  assert.deepEqual([at('Lu').row, at('Lu').col, at('Lr').row, at('Lr').col], [6, 3, 7, 3], 'Lu and Lr sit in group 3 like the class table')
  assert.deepEqual([at('La').row, at('La').col, at('Ac').row, at('Ac').col], [9, 3, 10, 3])
  assert.deepEqual([at('Fe').row, at('Fe').col, at('Br').row, at('Br').col], [4, 8, 4, 17])
  const count = kind => TABLE.filter(c => c.kind === kind).length
  assert.deepEqual(KINDS.map(([k]) => count(k)), [6, 6, 40, 28, 12, 6, 7, 6, 7])
  assert.ok(TABLE.filter(c => c.col === 18).every(c => c.kind === 'noble'))
  assert.ok(TABLE.filter(c => c.col === 17 && c.row <= 7).every(c => c.kind === 'halogen'))
  assert.ok(TABLE.filter(c => c.col === 1 && c.symbol !== 'H').every(c => c.kind === 'alkali'))
  assert.ok(TABLE.filter(c => c.col === 2 && c.row <= 7).every(c => c.kind === 'alkaline'))
  assert.equal(tableKind(1), 'nonmetal', 'hydrogen is a nonmetal')
  assert.deepEqual(TABLE.filter(c => c.kind === 'metalloid').map(c => c.symbol), ['B', 'Si', 'Ge', 'As', 'Sb', 'Te'])
})

test('orbital-diagram examples follow Hund and Pauli', () => {
  const [O, Cl] = ORBITAL_EXAMPLES
  assert.deepEqual(O.rows.map(r => [r.sub, r.boxes.join('|')]), [['1s', '↑↓'], ['2s', '↑↓'], ['2p', '↑↓|↑|↑']])
  assert.deepEqual(Cl.rows.map(r => r.sub), ['1s', '2s', '2p', '3s', '3p'])
  assert.equal(Cl.rows.flatMap(r => r.boxes).join('').replaceAll('↑', 'x').replaceAll('↓', 'x').length, 17)
  assert.equal(Cl.rows.find(r => r.sub === '3p').boxes.join('|'), '↑↓|↑↓|↑')
})

test('VSEPR glyphs reproduce the class chart and place every pair around the central atom', () => {
  const chart = [[2, 0, 'linear', '180°'], [3, 0, 'trigonal planar', '120°'], [2, 1, 'bent', '<120°'], [4, 0, 'tetrahedral', '109.5°'], [3, 1, 'trigonal pyramidal', '107°'], [2, 2, 'bent', '104.5°']]
  assert.deepEqual(VSEPR.map(([b, l, name, angle]) => [b, l, name.toLowerCase(), angle]), chart)
  for (const [b, l] of VSEPR) {
    const g = glyph(b, l)
    assert.equal(g.atoms.length, b)
    assert.equal(g.lone.length, l)
    assert.equal(new Set([...g.lone, ...g.atoms.map(a => a.deg)]).size, b + l, 'no two pairs point the same way')
  }
  assert.equal(glyph(4, 0).atoms.filter(a => a.wedge).length, 1)
  assert.equal(glyph(2, 0).atoms.some(a => a.wedge), false)
})

test('every naming example is named exactly as shown by the class flowchart engine', () => {
  for (const n of NAMING) assert.equal(nameFormula(n.formula).name, n.name, n.formula)
  assert.equal(NAMING.length, 8)
})

test('the oxyanion ladders have the right charges and oxygen counts, and -ate always has one more O than -ite', () => {
  for (const { ions } of OXYANIONS) for (const [formula, name, charge, oxygens] of ions) {
    assert.equal(Number(/O(\d*)/.exec(formula)[1] || 1), oxygens, formula)
    if (POLYATOMIC[formula]) { assert.equal(POLYATOMIC[formula].charge, charge, formula); assert.equal(POLYATOMIC[formula].name, name, formula) }
  }
  const find = name => OXYANIONS.flatMap(f => f.ions).find(i => i[1] === name)
  for (const [ate, ite] of [['chlorate', 'chlorite'], ['nitrate', 'nitrite'], ['sulfate', 'sulfite'], ['phosphate', 'phosphite']]) {
    assert.equal(find(ate)[3], find(ite)[3] + 1, ate)
    assert.equal(find(ate)[2], find(ite)[2], `${ate} and ${ite} have the same charge`)
  }
  assert.equal(find('perchlorate')[3], find('chlorate')[3] + 1)
  assert.equal(find('hypochlorite')[3], find('chlorite')[3] - 1)
})

test('criss-cross example and the teacher’s heating-curve answer (Unit 5 review Q11) are right', () => {
  assert.equal(ionic(CRISS.cation[0], CRISS.anion[0]).formula, CRISS.formula)
  assert.equal(CRISS.cation[1] * 2 + -CRISS.anion[1] * 3, 0, 'Al2O3: 2(+3) + 3(−2) = 0')
  assert.deepEqual(HEAT_EXAMPLE.steps.map(s => s.rounded), [1820, 11690, 12155])
  assert.equal(HEAT_EXAMPLE.total, 25665)
})

test('calorimeter picture: heat gained by the water equals heat lost by the lead at the final temperature', () => {
  const { mw, Tw, mm, cm, Tm } = CALORIMETER
  const qWater = mw * 4.184 * (CALORIMETER_TF - Tw), qMetal = mm * cm * (CALORIMETER_TF - Tm)
  assert.ok(Math.abs(qWater + qMetal) < 1e-9)
  assert.ok(CALORIMETER_TF > Tw && CALORIMETER_TF < Tm)
  assert.equal(CALORIMETER_TF.toFixed(1), '30.6')
})
