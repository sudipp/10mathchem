import test from 'node:test'
import assert from 'node:assert/strict'
import { FORMAT_PLAN, FORMAT_SECTIONS, FORMAT_SETS, PLAN_TOTAL, POINTS_EACH, formatTitle } from '../src/review/formatKit.js'
import { FORMAT_EXAMS } from '../src/review/formatSets.js'
import { EXAMS, ITEMS, ITEM_BY_ID, STAGES, examMinutes } from '../src/review/content.js'
import { canonicalInput, grade } from '../src/review/check.js'
import { examStats, initial, retakeExam, sanitize, selfGrade, submitExam } from '../src/review/progress.js'
import { position } from '../src/electrons.js'
import { BY_SYMBOL } from '../src/elements.js'
import { nameFormula } from '../src/nomenclature.js'
import { MOLS } from '../src/review/chapters/ch4-shared.js'
import { DENSITY, METRICS, PERCENT, ROUNDS, SCI_CALCS, SCI_CONV, SF_CALCS, SF_NUMBERS, UNITS } from '../src/review/formatBank1.js'
import { ATOMIC, AVG, HALF, LIGHT, LONGHAND_Z, NUCLEAR, SHORTHAND_Z, TABLE_FACTS, nuclearEquation } from '../src/review/formatBank2.js'
import { CALORI, CURVES, DEF_PAIRS, DEFS, LEWIS_KEYS, NAMING, SPECIFIC } from '../src/review/formatBank3.js'

// The teacher's blueprint ("Honors Chemistry 1st Semester Final - Questions & Quantities"): [unit, topic key, questions per exam], in exam order.
const BLUEPRINT = [
  ['u1', 'sfcount', 2], ['u1', 'round', 1], ['u1', 'sfcalc', 2], ['u1', 'sciconv', 1], ['u1', 'scicalc', 2], ['u1', 'metric', 1], ['u1', 'unit', 1], ['u1', 'density', 2], ['u1', 'percent', 1],
  ['u2', 'atomic', 1], ['u2', 'avgmass', 1], ['u2', 'nuclear', 2], ['u2', 'halflife', 2], ['u2', 'light', 2],
  ['u3', 'table', 1], ['u3', 'trends', 2], ['u3', 'longhand', 1], ['u3', 'shorthand', 1],
  ['u4', 'lewis', 2], ['u4', 'n2f', 4], ['u4', 'f2n', 4],
  ['u5', 'defs', 1], ['u5', 'specific', 1], ['u5', 'calorimetry', 1], ['u5', 'curve', 1],
]
const ALL = FORMAT_SETS.flatMap(set => FORMAT_EXAMS[set])
// Every exam takes the next block of variants, so the n-th item of a topic across C to G is variant n.
const flat = plan => ALL.filter(i => i.plan === plan)
const close = (a, b, rel = 1e-9) => Math.abs(a - b) <= rel * Math.max(Math.abs(b), 1e-300)
const sf = (x, n) => Number(x.toPrecision(n))
const plain = s => Number(s.replace(/,/g, ''))
const sigCount = s => {
  const digits = s.replace(/[.,]/g, '')
  const tail = digits.slice(digits.search(/[1-9]/))
  return s.includes('.') ? tail.length : tail.replace(/0+$/, '').length
}
// Exponent of the last written digit: 0.0840 → −4, 2,300 → 2, 125.4 → −1.
const lastPlace = s => s.includes('.') ? -s.split('.')[1].length : s.replace(/,/g, '').match(/0*$/)[0].length
const roundAt = (x, p) => Number((Math.round(x / 10 ** p) * 10 ** p).toPrecision(12))

test('every format exam has the blueprint’s 40 questions, 13 / 8 / 5 / 10 / 4 by unit, in the same order and 5 points each: 200 questions in all', () => {
  assert.deepEqual(FORMAT_SETS, ['C', 'D', 'E', 'F', 'G'])
  assert.equal(PLAN_TOTAL, 40)
  assert.equal(POINTS_EACH, 5)
  assert.deepEqual(FORMAT_SECTIONS.map(s => s[2]), [13, 8, 5, 10, 4])
  assert.deepEqual(FORMAT_PLAN.map(([key, unit, n]) => [unit, key, n]), BLUEPRINT, 'the plan is the teacher’s topic list')
  const sections = Object.fromEntries(FORMAT_SECTIONS.map(([key, , , chapter]) => [key, chapter]))
  for (const set of FORMAT_SETS) {
    const items = FORMAT_EXAMS[set]
    assert.equal(items.length, 40, set)
    assert.deepEqual(items.map(i => i.plan), BLUEPRINT.flatMap(([, key, n]) => Array(n).fill(key)), `${set} follows the topic quantities`)
    assert.deepEqual(['u1', 'u2', 'u3', 'u4', 'u5'].map(u => items.filter(i => i.section === u).length), [13, 8, 5, 10, 4], set)
    assert.ok(items.every(i => i.chapter === sections[i.section] && i.set === set), `${set} chapter and set tags`)
    assert.ok(items.every(i => i.topic && i.source && i.id.startsWith(`f${set}-`)), `${set} topic and source`)
    assert.deepEqual(items.map(i => i.topic), FORMAT_PLAN.flatMap(row => Array(row[2]).fill(row[3])), `${set} topic labels`)
  }
  assert.equal(ALL.length, 200)
})

test('the 200 questions are all different from each other and from the chapter bank, and the exams are wired into the guide', () => {
  assert.equal(new Set(ALL.map(i => i.id)).size, 200)
  assert.equal(new Set(ALL.map(i => i.prompt)).size, 200, 'no prompt repeats across the five exams')
  const chapterPrompts = new Set(ITEMS.map(i => i.prompt))
  assert.deepEqual(ALL.filter(i => chapterPrompts.has(i.prompt)).map(i => i.id), [], 'no copy of a chapter question')
  for (const set of FORMAT_SETS) {
    assert.ok(FORMAT_EXAMS[set].every(i => ITEM_BY_ID[i.id] === i), set)
    assert.equal(EXAMS[set], FORMAT_EXAMS[set])
    assert.ok(STAGES.includes(`exam${set}`))
    assert.equal(examMinutes(set), 60)
    assert.equal(formatTitle(set), `Format exam ${FORMAT_SETS.indexOf(set) + 1}`)
  }
  assert.deepEqual(Object.keys(initial().exams), ['A', 'B', ...FORMAT_SETS])
  assert.ok(ITEMS.every(i => !FORMAT_SETS.includes(i.set)), 'format questions stay out of chapter practice')
})

test('every question is solvable with its model answer, has worked steps, and the written ones carry a model answer and key points', () => {
  for (const i of ALL) {
    if (i.type === 'short') {
      assert.ok(i.model.length > 100 && i.points.length === 2, i.id)
      assert.equal(grade(i, i.model).pending, true)
      continue
    }
    assert.equal(grade(i, canonicalInput(i)).correct, true, `${i.id}: ${i.prompt}`)
    assert.ok(i.steps?.length >= 2, `${i.id} steps`)
    assert.equal(grade(i, '').correct, false, `${i.id} blank is wrong`)
  }
})

test('Unit 1: significant figures, rounding, scientific notation and calculations match an independent implementation', () => {
  flat('sfcount').forEach((i, v) => assert.equal(i.value, sigCount(SF_NUMBERS[v]), i.prompt))
  assert.deepEqual(SF_NUMBERS.map(sigCount), [3, 2, 5, 2, 3, 4, 4, 1, 5, 4])
  flat('round').forEach((i, v) => { const [s, n] = ROUNDS[v]; assert.equal(i.value, sf(plain(s), n), i.prompt); assert.ok(i.prompt.includes(s)) })
  flat('sfcalc').forEach((i, v) => {
    const [a, op, b] = SF_CALCS[v], x = plain(a), y = plain(b)
    const expected = op === '×' || op === '÷' ? sf(op === '×' ? x * y : x / y, Math.min(sigCount(a), sigCount(b)))
      : roundAt(op === '+' ? x + y : x - y, Math.max(lastPlace(a), lastPlace(b)))
    assert.ok(close(i.value, expected), `${i.prompt}: ${i.value} vs ${expected}`)
  })
  flat('sciconv').forEach((i, v) => {
    const row = SCI_CONV[v]
    if (row.dir === 'into') {
      const [mant, exp] = plain(row.s).toExponential(sigCount(row.s) - 1).split('e')
      assert.equal(grade(i, `${mant}e${Number(exp)}`).correct, true, row.s)
      assert.equal(grade(i, `${mant} x 10^${Number(exp)}`).correct, true, row.s)
      assert.equal(grade(i, `${mant}e${Number(exp) + 1}`).correct, false, 'wrong exponent')
      if (mant.length > 1) assert.equal(grade(i, `${mant.replace(/.$/, '')}e${Number(exp)}`).correct, false, 'dropping a significant digit is wrong')
    } else {
      const expected = Number(`${row.mant}e${row.exp}`)
      assert.ok(close(i.value, expected), row.mant)
      assert.equal(grade(i, String(expected)).correct, true)
      assert.equal(grade(i, String(expected * 10)).correct, false, 'off by a power of ten')
    }
  })
  flat('scicalc').forEach((i, v) => {
    const [[ca, ea], op, [cb, eb]] = SCI_CALCS[v], x = Number(`${ca}e${ea}`), y = Number(`${cb}e${eb}`)
    const expected = op === '×' || op === '÷' ? sf(op === '×' ? x * y : x / y, Math.min(sigCount(ca), sigCount(cb)))
      : roundAt(op === '+' ? x + y : x - y, Math.max(ea + lastPlace(ca), eb + lastPlace(cb)))
    assert.ok(close(i.value, expected, 1e-9), `${i.prompt}: ${i.value} vs ${expected}`)
  })
})

test('Unit 1: metric and unit conversions, density and percent error are right when recomputed by hand', () => {
  const power = { milli: -3, kilo: 3, centi: -2, nano: -9, micro: -6, 'base unit': 0 }
  flat('metric').forEach((i, v) => {
    const [s, from, to] = METRICS[v]
    assert.ok(close(i.value, sf(Number(s) * 10 ** (power[from] - power[to]), sigCount(s)), 1e-9), i.prompt)
  })
  const unitRaw = [65 * 1.609 * 1000 / 3600, 2.5 * 454, 3.0 * 3.78 * 1000, 5.00 * 0.9144, 14.0 / 16 * 454]
  assert.deepEqual(UNITS.map(u => u.to), ['m/s', 'g', 'mL', 'm', 'g'])
  flat('unit').forEach((i, v) => assert.ok(close(i.value, sf(unitRaw[v], sigCount(UNITS[v].s)), 1e-9), i.prompt))
  const densityRaw = [11.3 * 24.6, 42.7 / (68.3 - 50.0), 75.3 / (2.0 * 4.5 * 3.1), 85.0 / 13.6, 10.5 * 38.5, 28.9 / (47.8 - 35.0), 156 / (5.2 * 3.0 * 4.4), 45.0 / 0.789, 8.96 * 3.25, 193 / (2.0 * 1.5 * 3.3)]
  const densitySf = [3, 3, 2, 3, 3, 3, 2, 3, 3, 2]
  assert.equal(DENSITY.length, 10)
  flat('density').forEach((i, v) => assert.ok(close(i.value, sf(densityRaw[v], densitySf[v]), 1e-9), `${i.prompt}: ${i.value}`))
  const kinds = flat('density').map((_, v) => DENSITY[v].kind)
  assert.deepEqual(FORMAT_SETS.map((_, k) => kinds.slice(2 * k, 2 * k + 2)), [['mass', 'displace'], ['block', 'volume'], ['mass', 'displace'], ['block', 'volume'], ['mass', 'block']], 'each exam mixes density problem types')
  const errRaw = PERCENT.map(({ measured, accepted }) => Math.abs(measured - accepted) / accepted * 100), errSf = [2, 2, 3, 2, 2]
  flat('percent').forEach((i, v) => assert.ok(close(i.value, sf(errRaw[v], errSf[v]), 1e-9), `${i.prompt}: ${i.value}`))
  assert.deepEqual(flat('percent').map(i => i.value), [1.4, 14, 15.6, 3.4, 4.7])
})

test('Unit 2: atomic structure, average mass, nuclear equations, half-life and light match hand calculations', () => {
  const atomic = flat('atomic')
  assert.deepEqual(atomic[0].parts.map(p => p.value), [16, 34, 16, 18, 18], 'sulfur-34, 2−')
  assert.deepEqual([atomic[1].parts[0].accepts[0], ...atomic[1].parts.slice(1).map(p => p.value)], ['Fe', 26, 30, 3], 'A = 56, 26 p, 23 e')
  assert.deepEqual(atomic[2].parts.map(p => p.value), [19, 40, 19, 21, 18], 'potassium-40, 1+')
  assert.deepEqual([atomic[3].parts[0].accepts[0], ...atomic[3].parts.slice(1).map(p => p.value)], ['N', 7, 8, -3], 'A = 15, 7 p, 10 e')
  assert.deepEqual(atomic[4].parts.map(p => p.value), [29, 65, 29, 36, 27], 'copper-65, 2+')
  assert.equal(ATOMIC.length, 5)
  flat('avgmass').forEach((i, v) => {
    const [[p1, a1], [p2, a2]] = AVG[v].iso
    assert.equal(p1 + p2, 100)
    assert.ok(close(i.value, sf((p1 * a1 + p2 * a2) / 100, 4), 1e-9), i.prompt)
  })
  flat('nuclear').forEach((i, v) => {
    const { d, unknown } = nuclearEquation(NUCLEAR[v])
    const total = (side, key) => side.reduce((s, x) => s + x[key], 0)
    assert.equal(total(d.left, 'A'), total(d.right, 'A'), `${i.prompt}: mass numbers balance`)
    assert.equal(total(d.left, 'Z'), total(d.right, 'Z'), `${i.prompt}: charges balance`)
    assert.deepEqual(i.parts.slice(0, 2).map(p => p.value), [unknown.A, unknown.Z], i.prompt)
  })
  const halves = (row) => {
    const N = row.find === 'mf' || row.find === 'mi' ? row.time / row.t12 : Math.log2(row.mi / row.mf)
    return { mf: row.mi / 2 ** N, mi: row.mf * 2 ** N, time: N * row.t12, t12: row.time / N }[row.find]
  }
  flat('halflife').forEach((i, v) => assert.ok(close(i.value, sf(halves(HALF[v]), 2), 1e-9), `${i.prompt}: ${i.value}`))
  assert.deepEqual(flat('halflife').map(i => i.value), [15, 60, 9, 56, 9, 5, 8, 0.5, 32, 5])
  const c = 3.00e8, h = 6.63e-34
  flat('light').forEach((i, v) => {
    const row = LIGHT[v], digits = Math.min(3, row.lam ? sigCount(row.lam) : sigCount(row.given.match(/^[\d.]+/)[0]))
    const lam = row.lam ? Number(row.lam) * 1e-9 : c / row.nu, nu = row.nu ?? c / lam
    assert.ok(close(i.value, sf({ lambda: lam, nu, E: h * nu }[row.find], digits), 1e-9), `${i.prompt}: ${i.value}`)
  })
  assert.deepEqual(new Set(LIGHT.map(r => r.find)), new Set(['lambda', 'E', 'nu']), 'all three light relationships appear')
})

// Independent electron-configuration filler (the class exception: d4 → s1 d5, d9 → s1 d10).
const ORDER = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p']
const CAP = { s: 2, p: 6, d: 10, f: 14 }
function fill(Z) {
  const conf = []
  let left = Z
  for (const sub of ORDER) { const n = Math.min(left, CAP[sub[1]]); if (n) conf.push([sub, n]); left -= n; if (!left) break }
  const last = conf.at(-1), prev = conf.at(-2)
  if (last[0].endsWith('d') && (last[1] === 4 || last[1] === 9) && prev[0].endsWith('s') && prev[1] === 2) { prev[1] = 1; last[1]++ }
  return conf
}
const confText = conf => conf.map(([s, k]) => `${s}${k}`).join(' ')
const NOBLE = [[2, 'He'], [10, 'Ne'], [18, 'Ar'], [36, 'Kr'], [54, 'Xe'], [86, 'Rn']]
function shortFill(Z) {
  const [zc, sym] = NOBLE.filter(([n]) => n < Z).at(-1)
  const core = new Set(fill(zc).map(([s]) => s))
  return `[${sym}] ${confText(fill(Z).filter(([s]) => !core.has(s)))}`
}

test('Unit 3: groups, trends and electron configurations match the periodic table and an independent filler', () => {
  for (const [sym, period, group, block] of TABLE_FACTS) assert.deepEqual(position(BY_SYMBOL[sym].z), { period, group, block }, sym)
  const table = flat('table')
  assert.deepEqual(table[1].parts.map(p => p.value), [1, 2, 17, 18, 10], 'group numbers of the families')
  assert.deepEqual(table[2].parts.map(p => p.accepts[0]), ['s', 'p', 'd', 's', 'p'], 'blocks of Na, Cl, Fe, Ca, Ne')
  for (const part of table[3].parts) {
    const [, period, group] = part.label.match(/Period (\d), group (\d+)/)
    assert.deepEqual([position(BY_SYMBOL[part.accepts[1]].z).period, position(BY_SYMBOL[part.accepts[1]].z).group], [Number(period), Number(group)], part.label)
  }
  const wins = [['K', 'Mg'], ['Cl', 'As'], ['Br-', 'Mg'], ['O', 'Li'], ['F', 'Ca'], ['Sn', 'Na'], ['Cl', 'P'], ['S2-', 'Al'], ['Ba', 'Al'], ['Li', 'Se']]
  flat('trends').forEach((i, v) => {
    assert.equal(grade(i, wins[v]).correct, true, `${i.prompt} ${wins[v]}`)
    assert.equal(grade(i, [wins[v][1], wins[v][0]]).correct, false, 'swapped answers are wrong')
  })
  const labels = flat('trends').map(i => i.prompt.includes('particle') ? 'particle' : i.prompt.match(/larger (radius|first ionization energy|electronegativity)/)[1].split(' ')[0])
  assert.deepEqual(FORMAT_SETS.map((_, k) => labels.slice(2 * k, 2 * k + 2)), [['radius', 'first'], ['particle', 'electronegativity'], ['first', 'radius'], ['electronegativity', 'particle'], ['radius', 'first']], 'each exam mixes two trends')
  flat('longhand').forEach((i, v) => {
    assert.equal(grade(i, confText(fill(LONGHAND_Z[v]))).correct, true, i.prompt)
    assert.equal(grade(i, confText(fill(LONGHAND_Z[v])).replace(/\d+$/, k => String(Number(k) + 1))).correct, false, 'wrong last count')
  })
  flat('shorthand').forEach((i, v) => {
    assert.equal(grade(i, shortFill(SHORTHAND_Z[v])).correct, true, `${i.prompt}: ${shortFill(SHORTHAND_Z[v])}`)
    assert.equal(grade(i, confText(fill(SHORTHAND_Z[v]))).correct, true, 'the full configuration is the same atom')
  })
  assert.deepEqual(LONGHAND_Z.map(Z => confText(fill(Z)).split(' ').at(-1)), ['3d5', '3p5', '3d10', '3d10', '4p4'], 'the exceptions Cr and Cu appear')
})

const NONMETAL = new Set(['H', 'B', 'C', 'N', 'O', 'F', 'Si', 'P', 'S', 'Cl', 'Se', 'As', 'Br', 'I', 'Te'])
const kindOf = (formula, name) => {
  const elements = formula.match(/[A-Z][a-z]?/g)
  if (elements.length >= 3) return 'III'
  if (elements.every(e => NONMETAL.has(e))) return 'covalent'
  return /\([IVX]+\)/.test(name) ? 'II' : 'I'
}

test('Unit 4: every exam has two Lewis/VSEPR molecules and covalent, Type I, II and III compounds in both directions (no acids)', () => {
  const VE = { H: 1, C: 4, N: 5, O: 6, Cl: 7, Br: 7, P: 5, S: 6 }
  const make = { H2O: [{ H: 2, O: 1 }, 0], CO3: [{ C: 1, O: 3 }, -2], NH3: [{ N: 1, H: 3 }, 0], ClO3: [{ Cl: 1, O: 3 }, -1], CO2: [{ C: 1, O: 2 }, 0], NO3: [{ N: 1, O: 3 }, -1], CBr4: [{ C: 1, Br: 4 }, 0], PO4: [{ P: 1, O: 4 }, -3], SO2: [{ S: 1, O: 2 }, 0], NH4: [{ N: 1, H: 4 }, 1] }
  const shapes = { H2O: ['bent', 104.5, 'polar'], CO3: ['trigonal planar', 120, 'nonpolar'], NH3: ['trigonal pyramidal', 107, 'polar'], ClO3: ['trigonal pyramidal', 107, 'polar'], CO2: ['linear', 180, 'nonpolar'],
    NO3: ['trigonal planar', 120, 'nonpolar'], CBr4: ['tetrahedral', 109.5, 'nonpolar'], PO4: ['tetrahedral', 109.5, 'nonpolar'], SO2: ['bent', '<120', 'polar'], NH4: ['tetrahedral', 109.5, 'nonpolar'] }
  flat('lewis').forEach((i, v) => {
    const key = LEWIS_KEYS[v], [atoms, charge] = make[key]
    const ve = Object.entries(atoms).reduce((s, [el, n]) => s + VE[el] * n, 0) - charge
    assert.equal(i.mol, key)
    assert.deepEqual([MOLS[key].ve, MOLS[key].shape, MOLS[key].angle, MOLS[key].polar ? 'polar' : 'nonpolar'], [ve, ...shapes[key]], key)
    assert.equal(i.parts[0].value, ve)
    const angle = shapes[key][1] === '<120' ? '<120' : String(shapes[key][1])
    assert.equal(grade(i, [String(ve), shapes[key][0], angle, shapes[key][2]]).correct, true, key)
    assert.equal(grade(i, [String(ve), shapes[key][0], angle, shapes[key][2] === 'polar' ? 'nonpolar' : 'polar']).correct, false, 'wrong polarity')
  })
  assert.deepEqual(FORMAT_EXAMS.C.filter(i => i.plan === 'lewis').map(i => i.mol), ['H2O', 'CO3'], 'exam 1 asks the review sheet’s H₂O and [CO₃]²⁻')
  const seen = new Set()
  for (const dir of ['n2f', 'f2n']) {
    assert.equal(NAMING[dir].length, 4)
    for (const set of FORMAT_SETS) {
      const items = FORMAT_EXAMS[set].filter(i => i.plan === dir)
      assert.deepEqual(items.map(i => kindOf(...i.pair)), ['covalent', 'I', 'II', 'III'], `${set} ${dir}`)
      for (const i of items) {
        const [formula, name] = i.pair, r = nameFormula(formula)
        assert.equal(r.ok, true, formula)
        assert.equal(r.name, name, `${formula}: the engine and the answer agree`)
        assert.ok(!/acid/.test(r.kind), `${formula} is not an acid`)
        assert.ok(!seen.has(formula), `${formula} appears twice`)
        seen.add(formula)
        const wrong = dir === 'n2f' ? formula.toLowerCase() : 'sodium chloride'
        assert.equal(grade(i, dir === 'n2f' ? formula : name).correct, true, i.prompt)
        assert.equal(grade(i, wrong).correct, false, `${i.prompt} (wrong answer)`)
      }
    }
  }
  assert.equal(seen.size, 40, 'forty different compounds across the five exams')
})

test('Unit 5: definitions, specific heat, calorimetry and heating/cooling curves are right when recomputed by hand', () => {
  const defs = flat('defs')
  assert.deepEqual(DEF_PAIRS.map(pair => pair.map(k => DEFS[k][0])), defs.map(i => [...i.prompt.matchAll(/\((a|b)\) ([A-Za-z ]+?)(?:\s{2}|\.)/g)].map(m => m[2])))
  const terms = new Set(DEF_PAIRS.flat())
  assert.deepEqual([...terms].sort(), ['calorimetry', 'heat', 'specific', 'surroundings', 'system', 'temperature', 'thermal', 'thermodynamics'], 'all eight terms of Review #18 appear')
  assert.ok(DEF_PAIRS[0].includes('specific') && DEF_PAIRS[0].includes('temperature'), 'the first exam asks specific heat and temperature like the blueprint')
  assert.match(DEFS.specific[1], /ONE gram .* ONE degree Celsius/)
  assert.match(DEFS.heat[1], /warmer .* cooler/)
  const specific = [1950 / (50 * (80 - 20)), 350 * 4.184 * (92 - 18), 20 + 31400 / (250 * 4.184), 4100 / (0.385 * (61 - 21)), 75.0 * 0.449 * (25.0 - 95.0)]
  assert.equal(SPECIFIC.length, 5)
  flat('specific').forEach((i, v) => assert.ok(close(i.value, specific[v], 1e-9), `${i.prompt}: ${i.value}`))
  assert.equal(grade(flat('specific')[0], '0.65').correct, true)
  assert.equal(grade(flat('specific')[0], '65').correct, false, 'forgetting to divide by mass and ΔT')
  assert.equal(grade(flat('specific')[1], '1.1e5').correct, true)
  assert.equal(grade(flat('specific')[4], '2360').correct, true, 'released heat may be written without the sign')
  assert.equal(grade(flat('specific')[4], '-2360').correct, true)
  const water = 4.184
  const calori = CALORI.map(r => { const qw = r.mw * water * (r.Tf - r.Tw); return r.find === 'cm' ? -qw / (r.mm * (r.Tf - r.Tm)) : -qw / (r.cm * (r.Tf - r.Tm)) })
  flat('calorimetry').forEach((i, v) => assert.ok(close(i.value, calori[v], 1e-9), `${i.prompt}: ${i.value}`))
  assert.deepEqual(calori.map(x => sf(x, 2)), [0.47, 110, 0.5, 36, 0.48])
  const cs = { ice: 2.08, water: 4.184, steam: 2.04 }
  const trip = (m, Ti, Tf) => {
    const lo = Math.min(Ti, Tf), hi = Math.max(Ti, Tf)
    const part = (a, b, c) => { const d = Math.min(hi, b) - Math.max(lo, a); return d > 0 ? Math.round(m * c * d) : 0 }
    const total = part(-Infinity, 0, cs.ice) + part(0, 100, cs.water) + part(100, Infinity, cs.steam) + (lo < 0 && hi > 0 ? Math.round(m * 334) : 0) + (lo < 100 && hi > 100 ? Math.round(m * 2260) : 0)
    return Tf > Ti ? total : -total
  }
  flat('curve').forEach((i, v) => {
    const { m, Ti, Tf } = CURVES[v], expected = trip(m, Ti, Tf)
    assert.equal(i.value, expected, i.prompt)
    assert.equal(grade(i, String(Math.abs(expected))).correct, true)
    assert.equal(grade(i, String(Math.abs(expected) + 3)).correct, true, 'a joule or two of rounding is fine')
    assert.equal(grade(i, String(Math.round(Math.abs(expected) / 2))).correct, false)
  })
  assert.deepEqual(flat('curve').map(i => i.value), [26847, -163345, 88105, -41036, 47149])
  assert.deepEqual(CURVES.map(r => r.Tf > r.Ti), [true, false, true, false, true], 'heating and cooling alternate like Review #23 and #24')
})

test('scoring: a perfect exam is 200 points once the written answer is marked; unanswered questions are misses; the five exams are independent', () => {
  for (const set of FORMAT_SETS) {
    const items = FORMAT_EXAMS[set]
    const answers = Object.fromEntries(items.map(i => [i.id, canonicalInput(i)]))
    let p = submitExam({ ...initial(), answers }, set)
    let st = examStats(p, set)
    assert.equal(st.pending, 1, 'the definitions are self-graded')
    assert.equal(st.correct, 39)
    assert.deepEqual(st.groups.map(g => [g.key, g.chapter, g.total, g.correct]), [['u1', 1, 13, 13], ['u2', 2, 8, 8], ['u3', 3, 5, 5], ['u4', 4, 10, 10], ['u5', 5, 4, 3]])
    assert.deepEqual(st.missed, [], 'a pending answer is not a miss yet')
    assert.equal(st.points, 195)
    assert.equal(st.maxPoints, 200)
    p = selfGrade(p, items.find(i => i.type === 'short').id, true)
    st = examStats(p, set)
    assert.deepEqual([st.pending, st.correct, st.pct, st.points], [0, 40, 1, 200])
    p = selfGrade(p, items.find(i => i.type === 'short').id, false)
    assert.deepEqual(examStats(p, set).missed.map(i => i.plan), ['defs'])
    const again = retakeExam(p, set)
    assert.equal(examStats(again, set).submitted, false)
    assert.equal(Object.keys(again.answers).length, 0)
  }
  const blank = submitExam(initial(), 'E')
  const miss = examStats(blank, 'E')
  assert.deepEqual([miss.correct, miss.points, miss.pending, miss.missed.length], [0, 0, 1, 39])
  assert.ok(miss.missed.every(i => i.chapter >= 1 && i.chapter <= 5 && i.topic), 'each miss names its chapter and topic for re-study')
  const answers = Object.fromEntries(FORMAT_EXAMS.G.map(i => [i.id, canonicalInput(i)]))
  const p = submitExam({ ...initial(), answers }, 'G')
  assert.equal(examStats(p, 'G').submitted, true)
  for (const other of ['C', 'D', 'E', 'F']) assert.deepEqual([examStats(p, other).submitted, examStats(p, other).correct], [false, 0], other)
})

test('saved progress from the older format exams does not leave a submitted, empty exam behind', () => {
  const first = FORMAT_EXAMS.C[0]
  assert.equal(sanitize({ exams: { C: true, D: true, A: true } }).exams.C, false, 'no saved work for the rebuilt exam: start fresh')
  assert.equal(sanitize({ exams: { C: true, D: true, A: true } }).exams.A, true, 'practice exams are untouched')
  assert.deepEqual(sanitize({ answers: { 'fx-old-1': 2 }, exams: { C: true } }).answers, {}, 'answers for questions that no longer exist are dropped')
  assert.equal(sanitize({ answers: { 'fx-old-1': 2 }, exams: { C: true } }).exams.C, false)
  const kept = sanitize({ answers: { [first.id]: '3' }, exams: { C: true } })
  assert.equal(kept.answers[first.id], '3')
  assert.equal(kept.exams.C, true, 'real saved answers keep their submitted exam')
  assert.equal(sanitize({ answers: { [first.id]: 3 } }).answers[first.id], undefined, 'a numeric answer must be text')
})
