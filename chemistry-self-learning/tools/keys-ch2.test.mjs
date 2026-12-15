// Independent proof of the Chapter 2 answer keys. Every expected value below is re-derived by a DIFFERENT route from the one used
// to build the items (repeated halving / natural logs, hc/λ vs hν, an offset-style weighted mean, hand-typed element symbols and
// hand-typed nuclear rules). Run: node --test tools/keys-ch2.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import ch from '../src/review/chapters/ch2.js'
import { canonicalInput, grade, numberOk } from '../src/review/check.js'
import { parseNumber } from '../src/sci.js'
import { validateChapter } from './validate-chapter.mjs'

const items = ch.items
const byId = Object.fromEntries(items.map(i => [i.id, i]))
const get = id => { assert.ok(byId[id], `missing item ${id}`); return byId[id] }
const part = (it, re) => { const p = it.parts.find(x => re.test(x.label)); assert.ok(p, `${it.id}: no part matching ${re}`); return p }
const close = (a, b, rel = 1e-9) => Math.abs(a - b) <= rel * Math.max(Math.abs(a), Math.abs(b), 1e-300)
// Round to `sf` significant figures, half up on the decimal value (class convention: 126.85 → 126.9, not the float's 126.8).
function roundSf(x, sf) {
  if (x === 0) return 0
  const unit = 10 ** (Math.floor(Math.log10(Math.abs(x))) - sf + 1)
  const scaled = Number((x / unit).toPrecision(12))
  return Number((Math.round(scaled) * unit).toPrecision(12))
}

// Element symbols by atomic number (typed by hand, Z = index + 1).
const SYMBOLS = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr'.split(' ')
const Zof = sym => SYMBOLS.indexOf(sym) + 1
const symOf = Z => SYMBOLS[Z - 1]

test('element table spot checks', () => {
  assert.equal(Zof('Fe'), 26); assert.equal(Zof('Pb'), 82); assert.equal(Zof('U'), 92); assert.equal(Zof('Ag'), 47)
  assert.equal(Zof('Th'), 90); assert.equal(Zof('Ra'), 88); assert.equal(Zof('Po'), 84); assert.equal(Zof('Lr'), 103)
})

test('chapter satisfies the contract with the brief’s higher minimums', () => {
  const errs = validateChapter(ch, { words: 4000, examples: 10, drill: 34, A: 10, B: 10, cards: 25, sections: 9 })
  assert.deepEqual(errs, [])
  assert.ok(ch.checklist.length >= 8 && ch.teacherFocus.length >= 4 && ch.topics.length >= 5)
  for (const s of ['drill', 'A', 'B']) assert.ok(items.filter(i => i.set === s).length >= (s === 'drill' ? 34 : 10))
})

test('every canonical answer is accepted and a corrupted numeric answer is rejected', () => {
  for (const it of items) {
    assert.ok(grade(it, canonicalInput(it)).correct, it.id)
    if (it.type === 'num') {
      assert.ok(!grade(it, String(it.value * 1.1)).correct, `${it.id}: +10% should be wrong`)
      assert.ok(!grade(it, String(it.value * 0.9)).correct, `${it.id}: -10% should be wrong`)
    }
    if (it.type === 'mc') assert.ok(!grade(it, (it.correct + 1) % 4).correct)
  }
})

test('A and B pools are separate from the drill and from each other (no repeated prompts or ids)', () => {
  const prompts = items.map(i => i.prompt)
  assert.equal(new Set(prompts).size, prompts.length)
  assert.equal(new Set(items.map(i => i.id)).size, items.length)
  const mcs = items.filter(i => i.type === 'mc')
  const tally = [0, 1, 2, 3].map(k => mcs.filter(i => i.correct === k).length)
  assert.ok(Math.max(...tally) / mcs.length <= 0.3, `mc positions lopsided ${tally}`)
  for (const m of mcs) assert.ok(m.why.length >= 25 && m.choices[m.correct] === m.answer)
})

// ---------------- atomic structure ----------------
const STRUCT = {
  'c2-d-st-1': { Z: 12, A: 26, q: 0, sym: 'Mg' },
  'c2-d-st-2': { Z: 19, A: 40, q: 0, sym: 'K' },
  'c2-d-st-3': { Z: 16, A: 33, q: 0, sym: 'S' },
  'c2-d-st-4': { Z: 1, A: 3, q: 0, sym: 'H' },
  'c2-d-st-5': { Z: 47, A: 109, q: 1, sym: 'Ag' },
  'c2-d-st-6': { Z: 15, A: 32, q: -3, sym: 'P' },
  'c2-a-st1': { Z: 20, A: 40, q: 2, sym: 'Ca' },
  'c2-a-st2': { Z: 15, A: 31, q: 0, sym: 'P' },
  'c2-a-st3': { Z: 7, A: 15, q: -3, sym: 'N' },
  'c2-b-st1': { Z: 13, A: 27, q: 3, sym: 'Al' },
  'c2-b-st2': { Z: 35, A: 81, q: -1, sym: 'Br' },
  'c2-b-st3': { Z: 20, A: 40, q: 0, sym: 'Ca' },
}
test('atomic structure rows: p = Z, n = A − Z, e = p − charge, element named by Z', () => {
  for (const [id, x] of Object.entries(STRUCT)) {
    const it = get(id)
    assert.equal(symOf(x.Z), x.sym, `${id}: typed symbol vs Z`)
    const want = { Z: x.Z, A: x.A, p: x.Z, n: x.A - x.Z, e: x.Z - x.q }
    const labels = { Z: /^Atomic #/, A: /^Mass #/, p: /protons/, e: /electrons/, n: /neutrons/ }
    for (const [k, re] of Object.entries(labels)) {
      const p = it.parts.find(y => re.test(y.label))
      if (p) assert.equal(p.value, want[k], `${id} ${k}`)
    }
    const s = it.parts.find(y => /^Symbol/.test(y.label))
    if (s) assert.ok(s.accepts.some(a => a.startsWith(x.sym)) && s.accepts.every(a => a.startsWith(x.sym)), `${id} symbol accepts`)
    if (x.q && s) assert.ok(s.accepts.some(a => a.includes(Math.abs(x.q) === 1 ? (x.q > 0 ? '+' : '-') : `${Math.abs(x.q)}${x.q > 0 ? '+' : '-'}`)), `${id} charge notation`)
  }
  // the review's blanks: both ion rows must ask for / contain the right ion
  assert.equal(part(get('c2-d-st-5'), /neutrons/).value, 109 - 47)
  assert.equal(part(get('c2-d-st-6'), /electrons/).value, 18)
  assert.equal(get('c2-d-st-u238').value, 146)
  assert.equal(get('c2-d-st-al3').value, 10)
})

// ---------------- average atomic mass ----------------
const AVG = {
  'c2-d-av-iodine': [[80.0, 127], [17.5, 126], [2.5, 128]],
  'c2-d-av-zinc': [[71.5, 65], [20.4, 66], [8.1, 67]],
  'c2-a-av1': [[75.8, 35], [24.2, 37]],
  'c2-a-av2': [[90.48, 20], [0.27, 21], [9.25, 22]],
  'c2-b-av1': [[60.1, 69], [39.9, 71]],
  'c2-b-av2': [[78.99, 24], [10.00, 25], [11.01, 26]],
}
test('average atomic mass: offset-style weighted mean agrees, and sits near the most abundant isotope', () => {
  for (const [id, iso] of Object.entries(AVG)) {
    const it = get(id)
    const total = iso.reduce((s, [pct]) => s + pct, 0)
    assert.ok(Math.abs(total - 100) < 0.011, `${id}: percents sum to ${total}`)
    const m0 = Math.min(...iso.map(([, m]) => m))
    const avg = m0 + iso.reduce((s, [pct, m]) => s + (pct / total) * (m - m0), 0)
    assert.ok(close(it.value, avg, 1e-9), `${id}: ${it.value} vs ${avg}`)
    assert.equal(roundSf(parseNumber(it.answer), it.sf), roundSf(avg, it.sf), `${id} answer string`)
    const top = iso.reduce((a, b) => (b[0] > a[0] ? b : a))
    const nearest = iso.reduce((a, b) => (Math.abs(b[1] - avg) < Math.abs(a[1] - avg) ? b : a))
    assert.equal(nearest[1], top[1], `${id}: average should be nearest the most abundant isotope`)
  }
  assert.ok(close(get('c2-b-av3').value, 80, 1e-9))
})

const BEANS = { black: [95, 311.0], brown: [131, 252.8], white: [72, 97.6] }
test('Beanium: per-bean mass, % of beans and the average (weighted route = total mass ÷ total beans)', () => {
  const total = Object.values(BEANS).reduce((s, [n]) => s + n, 0)
  const mass = Object.values(BEANS).reduce((s, [, g]) => s + g, 0)
  assert.equal(total, 298)
  const direct = mass / total
  const weighted = Object.values(BEANS).reduce((s, [n, g]) => s + (n / total) * (g / n), 0)
  assert.ok(close(direct, weighted, 1e-12))
  const avgItem = get('c2-d-av-bean-avg')
  assert.ok(close(avgItem.value, direct, 1e-12))
  assert.equal(parseNumber(avgItem.answer), roundSf(direct, 3))
  const table = get('c2-d-av-bean-table')
  for (const [name, [n, g]] of Object.entries(BEANS)) {
    const cap = name[0].toUpperCase() + name.slice(1)
    assert.ok(close(part(table, new RegExp(`${cap}: average mass`)).value, g / n, 1e-12))
    assert.ok(close(part(table, new RegExp(`${cap}: % of beans`)).value, 100 * n / total, 1e-12))
  }
  // the two lab-style variations
  const jb = get('c2-a-av3')
  assert.ok(close(part(jb, /average atomic mass/i).value, (163.2 + 81.0 + 63.8) / (48 + 30 + 22), 1e-12))
  assert.ok(close(part(jb, /Red: average/).value, 163.2 / 48, 1e-12) && close(part(jb, /Red: %/).value, 48, 1e-12))
  const pb = get('c2-b-av4')
  assert.ok(close(part(pb, /average atomic mass/i).value, (96.0 + 168.0 + 40.0) / (24 + 56 + 20), 1e-12))
  assert.ok(close(part(pb, /Large/).value, 96 / 24, 1e-12) && close(part(pb, /Medium/).value, 56, 1e-12))
})

// ---------------- half-life ----------------
// Independent solver: repeated halving when N is a whole number, natural logs otherwise.
function halving(mi, n) { let m = mi; for (let i = 0; i < n; i++) m /= 2; return m }
function doubling(mf, n) { let m = mf; for (let i = 0; i < n; i++) m *= 2; return m }
function solveHL({ mi, mf, time, t12, N }, find) {
  const n = N ?? (time != null && t12 != null ? time / t12 : undefined)
  if (find === 'mf') return Number.isInteger(n) ? halving(mi, n) : mi * Math.exp(-n * Math.LN2)
  if (find === 'mi') return Number.isInteger(n) ? doubling(mf, n) : mf * Math.exp(n * Math.LN2)
  const nn = Math.log(mi / mf) / Math.LN2
  return find === 'time' ? nn * t12 : time / nn
}
const HL = {
  'c2-d-hl-rev1': [{ mi: 64.7, t12: 5.36, time: 16.1 }, 'mf'],
  'c2-d-hl-rev2': [{ mi: 27.3, t12: 5730, time: 17200 }, 'mf'],
  'c2-d-hl-rev3': [{ mf: 4.83, t12: 14.2, time: 42.5 }, 'mi'],
  'c2-d-hl-rev4': [{ mf: 7.56, N: 4.00 }, 'mi'],
  'c2-d-hl-rev5': [{ mi: 182, mf: 22.6, t12: 30.1 }, 'time'],
  'c2-d-hl-rev6': [{ mi: 12.4, mf: 0.775, t12: 15.0 }, 'time'],
  'c2-d-hl-rev7': [{ mi: 146, mf: 18.2, time: 29.7 }, 't12'],
  'c2-d-hl-rev8': [{ mi: 58.3, mf: 9.72, time: 26.4 }, 't12'],
  'c2-d-hl-ws1': [{ mi: 127.45, mf: 31.86, time: 14.25 }, 't12'],
  'c2-d-hl-ws2': [{ mi: 200.00, t12: 6.50, time: 19.50 }, 'mf'],
  'c2-d-hl-ws3': [{ mi: 96.00, mf: 12.00, time: 18.00 }, 't12'],
  'c2-d-hl-ws4': [{ mi: 144.00, N: 4.75 }, 'mf'],
  'c2-d-hl-ws5': [{ mi: 310.00, mf: 77.50, t12: 2.25 }, 'time'],
  'c2-d-hl-ws6': [{ mi: 100, mf: 15.63, t12: 5730 }, 'time'],
  'c2-d-hl-ws7': [{ mi: 185.00, t12: 5.02, time: 32.08 }, 'mf'],
  'c2-d-hl-ws8': [{ mi: 225.00, mf: 17.58, time: 21.50 }, 't12'],
  'c2-d-hl-ws9': [{ mf: 10.94, t12: 5.13, time: 24.00 }, 'mi'],
  'c2-d-hl-ws10': [{ mi: 500.00, mf: 62.50, t12: 3.25 }, 'time'],
  'c2-d-hl-cls1': [{ mi: 25.0, t12: 5.0, time: 60.0 }, 'mf'],
  'c2-d-hl-cls2': [{ mf: 2.50, t12: 4.5, time: 25 }, 'mi'],
  'c2-d-hl-cls3': [{ mi: 173.0, mf: 11.8, time: 3.78 }, 't12'],
  'c2-a-hl1': [{ mi: 250.0, t12: 3.20, time: 12.8 }, 'mf'],
  'c2-a-hl2': [{ mf: 1.50, t12: 2.50, time: 7.50 }, 'mi'],
  'c2-a-hl3': [{ mi: 90.0, mf: 5.00, t12: 8.02 }, 'time'],
  'c2-a-hl4': [{ mi: 75.0, mf: 12.0, time: 45.0 }, 't12'],
  'c2-b-hl1': [{ mi: 120.0, t12: 138, time: 552 }, 'mf'],
  'c2-b-hl2': [{ mf: 2.50, t12: 4.00, time: 20.0 }, 'mi'],
  'c2-b-hl3': [{ mi: 120.0, mf: 40.0, t12: 14.29 }, 'time'],
  'c2-b-hl4': [{ mi: 48.0, mf: 7.50, time: 9.60 }, 't12'],
}
test('half-life answers match an independent solver and survive a round trip', () => {
  for (const [id, [data, find]] of Object.entries(HL)) {
    const it = get(id)
    const want = solveHL(data, find)
    assert.ok(close(it.value, want, 1e-9), `${id}: item ${it.value} vs independent ${want}`)
    assert.equal(parseNumber(it.answer), roundSf(want, it.sf), `${id}: answer string ${it.answer} at ${it.sf} sf`)
    // forward check: put the answer back into Mf = Mi(1/2)^N
    const full = { ...data, [find]: want }
    const N = full.N ?? full.time / full.t12
    if (full.mi != null && full.mf != null) assert.ok(close(full.mf, full.mi * 2 ** -N, 1e-9), `${id}: round trip`)
    assert.ok(grade(it, String(roundSf(want, it.sf))).correct, `${id}: rounded answer accepted`)
  }
})
test('half-life: integer-N cases come out of pure halving', () => {
  assert.equal(halving(12.4, 4), 0.775)
  assert.equal(12.4 / 0.775, 16)
  assert.equal(halving(500, 3), 62.5)
  assert.equal(halving(310, 2), 77.5)
  assert.equal(halving(96, 3), 12)
  assert.ok(close(127.45 / 31.86, 4, 1e-3))
  assert.equal(doubling(7.56, 4), 120.96)
  assert.equal(halving(250, 4), 15.625)
  // 12.8× decay and the percent problem
  assert.ok(close(225 / 17.58, 12.8, 2e-3))
  assert.ok(Math.abs(Math.log2(100 / 15.63) - 2.6776) < 1e-3)
  assert.ok(Math.abs(Math.log2(173.0 / 11.8) - 3.874) < 1e-3) // teacher's worked example
  assert.equal(roundSf(3.78 / Math.log2(173.0 / 11.8), 3), 0.976)
  // percent remaining table: 100 × 2^-n
  for (const [n, pct] of [[1, 50], [2, 25], [3, 12.5], [4, 6.25], [5, 3.125]]) assert.equal(halving(100, n), pct)
})

// ---------------- light and energy ----------------
const c = 3.00e8
const hRef = 6.63e-34
const hWs = 6.6262e-34
function expectedLight(g, find, h) {
  const lam = g.lamNm != null ? g.lamNm / 1e9 : g.lamM
  if (find === 'E') return g.nu != null ? h * g.nu : (h * c) / lam
  if (find === 'nu') return g.E != null ? g.E / h : c / lam
  return g.nu != null ? c / g.nu : (h * c) / g.E
}
const LIGHT = {
  'c2-d-lt-rev1': [{ nu: 2.0e12 }, 'E'],
  'c2-d-lt-rev2': [{ nu: 4.3e14 }, 'lam'],
  'c2-d-lt-rev3': [{ lamNm: 925 }, 'nu'],
  'c2-d-lt-rev4': [{ lamNm: 795 }, 'E'],
  'c2-d-lt-rev5': [{ E: 3.4e-25 }, 'nu'],
  'c2-d-lt-ws1': [{ lamNm: 630 }, 'E'],
  'c2-d-lt-ws2': [{ lamM: 4.10e-12 }, 'nu'],
  'c2-d-lt-ws3': [{ lamM: 1.00e-10 }, 'nu'],
  'c2-d-lt-ws4': [{ nu: 2.68e6 }, 'E'],
  'c2-d-lt-ws7': [{ nu: 8.0e14 }, 'lam'],
  'c2-d-lt-cls1': [{ lamNm: 434 }, 'nu'],
  'c2-d-lt-cls2': [{ nu: 4.57e14 }, 'E'],
  'c2-d-lt-h656': [{ lamNm: 656 }, 'E'],
  'c2-a-lt1': [{ lamNm: 532 }, 'nu'],
  'c2-a-lt2': [{ nu: 1.2e15 }, 'E'],
  'c2-a-lt3': [{ lamM: 4.50e-7 }, 'E'],
  'c2-b-lt1': [{ lamM: 6.50e-7 }, 'nu'],
  'c2-b-lt2': [{ E: 4.0e-19 }, 'lam'],
  'c2-b-lt3': [{ nu: 9.5e9 }, 'lam'],
  'c2-b-lt4': [{ lamM: 3.50e-7 }, 'E'],
}
test('light problems: hc/λ and hν routes agree, c = λν holds, and the worksheet h (6.6262) is also accepted', () => {
  for (const [id, [g, find]] of Object.entries(LIGHT)) {
    const it = get(id)
    const want = expectedLight(g, find, hRef)
    assert.ok(close(it.value, want, 1e-9), `${id}: ${it.value} vs ${want}`)
    assert.equal(parseNumber(it.answer), roundSf(want, it.sf), `${id}: answer string ${it.answer}`)
    const wsValue = expectedLight(g, find, hWs)
    assert.ok(Math.abs(wsValue - want) / want < 6.5e-4, `${id}: h choice moves the value by < 0.07%`)
    assert.ok(numberOk(it, String(wsValue)), `${id}: worksheet-h answer must be accepted`)
    // second route for energies: hc/λ must equal hν
    if (find === 'E' && g.nu == null) {
      const lam = g.lamNm != null ? g.lamNm / 1e9 : g.lamM
      assert.ok(close(want, hRef * (c / lam), 1e-12))
    }
    if (find === 'nu' || find === 'lam') {
      const nu = find === 'nu' ? want : g.nu
      const lam = find === 'lam' ? want : g.lamNm != null ? g.lamNm / 1e9 : g.lamM
      if (nu && lam) assert.ok(close(nu * lam, c, 1e-9), `${id}: c = λν`)
    }
  }
  // the dangerous case: the 630 nm problem (2 vs 3 sig figs)
  assert.equal(roundSf(hRef * c / 630e-9, 2), 3.2e-19)
  assert.equal(roundSf(hRef * c / 630e-9, 3), 3.16e-19)
  assert.ok(numberOk(get('c2-d-lt-ws1'), '3.16e-19') && numberOk(get('c2-d-lt-ws1'), '3.2e-19'))
  // worksheet vs reference sheet constant agree to 3 sig figs for the class examples
  for (const nu of [4.57e14, 2.68e6, 6.165e14]) assert.equal(roundSf(hRef * nu, 3), roundSf(hWs * nu, 3))
})
test('Wave WS #5 and #6 (two answers each)', () => {
  const w5 = get('c2-d-lt-ws5')
  assert.ok(close(part(w5, /Energy/).value, hRef * 6.165e14) && close(part(w5, /Wavelength/).value, c / 6.165e14))
  assert.equal(roundSf(part(w5, /Energy/).value, 3), 4.09e-19)
  assert.equal(roundSf(part(w5, /Wavelength/).value, 3), 4.87e-7)
  const w6 = get('c2-d-lt-ws6')
  assert.ok(close(part(w6, /Energy/).value, hRef * 1.5e15) && close(part(w6, /Wavelength/).value, c / 1.5e15))
  assert.equal(roundSf(part(w6, /Wavelength/).value, 2), 2.0e-7)
  assert.equal(roundSf(part(w6, /Energy/).value, 2), 9.9e-19)
  // 6.6262 version of the same energies is accepted by the grader
  assert.ok(grade(w5, [String(hWs * 6.165e14), String(c / 6.165e14)]).correct)
})
test('spectrum ranking items accept the right order and reject its reverse', () => {
  const up = 'radio, microwave, infrared, visible, ultraviolet, X-ray, gamma'
  const down = 'gamma, X-ray, ultraviolet, visible, infrared, microwave, radio'
  assert.ok(grade(get('c2-d-wv-ws8'), up).correct && !grade(get('c2-d-wv-ws8'), down).correct)
  assert.ok(grade(get('c2-d-wv-ws9'), down).correct && !grade(get('c2-d-wv-ws9'), up).correct)
  assert.ok(grade(get('c2-d-wv-ws8'), 'Radio, Microwaves, IR, Visible, UV, X-rays, Gamma-rays').correct)
  assert.ok(grade(get('c2-a-wv1'), 'gamma, visible, infrared, radio').correct)
  assert.ok(grade(get('c2-b-wv1'), 'X-ray, visible, infrared, microwave').correct)
  // photon energy order = frequency order = reverse wavelength order
  const freq = [3e8, 3e11, 4.3e14, 6e14, 1e16, 1e18, 1e20]
  assert.deepEqual([...freq].sort((a, b) => a - b), freq)
  assert.ok(freq.map(v => c / v).every((x, i, a) => i === 0 || x < a[i - 1]))
})

// ---------------- nuclear equations ----------------
const RULE = {
  'alpha decay': [-4, -2, 'right'], 'beta decay': [0, 1, 'right'], 'positron decay': [0, -1, 'right'],
  'alpha capture': [4, 2, 'left'], 'beta capture': [0, -1, 'left'], 'positron capture': [0, 1, 'left'],
}
const SIDE = { left: ['left', 'reactants'], right: ['right', 'products'] }
const EQ = {
  'c2-d-eq-rev1': ['U', 235, 'alpha decay'], 'c2-d-eq-rev2': ['Th', 231, 'beta capture'], 'c2-d-eq-rev3': ['Pa', 231, 'alpha decay'],
  'c2-d-eq-rev4': ['Ac', 227, 'positron decay'], 'c2-d-eq-rev5': ['Th', 227, 'alpha capture'], 'c2-d-eq-rev6': ['Ra', 223, 'beta decay'],
  'c2-d-eq-rev7': ['Rn', 219, 'alpha capture'],
  'c2-d-eq-ex1': ['Th', 232, 'alpha decay'], 'c2-d-eq-ex2': ['U', 239, 'beta decay'], 'c2-d-eq-ex3': ['Po', 210, 'beta capture'],
  'c2-d-eq-ws1': ['U', 235, 'alpha decay'], 'c2-d-eq-ws2': ['Th', 231, 'beta decay'], 'c2-d-eq-ws3': ['Pa', 231, 'alpha capture'],
  'c2-d-eq-ws4': ['Ac', 227, 'beta decay'], 'c2-d-eq-ws5': ['Th', 227, 'positron capture'], 'c2-d-eq-ws6': ['Ra', 223, 'alpha capture'],
  'c2-d-eq-ws7': ['Rn', 219, 'positron decay'], 'c2-d-eq-ws8': ['Po', 215, 'beta decay'],
  // the "daughter from above" chain, worked out by hand: Po-215 -β-> At-215 -β-> Rn-215 -(+α)-> Ra-219 -β⁺-> Fr-219
  'c2-d-eq-chain9': ['At', 215, 'beta decay'], 'c2-d-eq-chain10': ['Rn', 215, 'alpha capture'], 'c2-d-eq-chain11': ['Ra', 219, 'positron decay'],
  'c2-a-eq1': ['Ra', 226, 'alpha decay'], 'c2-a-eq2': ['Pb', 210, 'beta decay'], 'c2-a-eq3': ['Na', 22, 'positron decay'], 'c2-a-eq4': ['Be', 7, 'beta capture'],
  'c2-b-eq1': ['Pu', 239, 'alpha decay'], 'c2-b-eq2': ['Tl', 201, 'beta capture'], 'c2-b-eq3': ['F', 18, 'positron decay'], 'c2-b-eq4': ['Pb', 206, 'alpha capture'],
}
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const SUBS = '₀₁₂₃₄₅₆₇₈₉'
const supNum = s => Number([...s].map(ch => SUPS.indexOf(ch)).join(''))
const subNum = s => { const sign = s.startsWith('₋') ? -1 : 1; return sign * Number([...s.replace(/[₊₋]/, '')].map(ch => SUBS.indexOf(ch)).join('')) }
const TERM = /([⁰¹²³⁴⁵⁶⁷⁸⁹]+)([₊₋]?[₀₁₂₃₄₅₆₇₈₉]+)(He|e|γ|[A-Z][a-z]?)/g
function parseSide(text) {
  return text.split(' + ').map(t => {
    const m = [...t.matchAll(TERM)]
    if (t.trim() === '[?]') return { blank: true }
    assert.equal(m.length, 1, `cannot parse term "${t}"`)
    return { A: supNum(m[0][1]), Z: subNum(m[0][2]), sym: m[0][3] }
  })
}
function parseEq(text) {
  const [l, r] = text.split('→').map(x => x.replace(/\(.*\)/, '').replace(/^.*complete the equation\s*/, '').trim())
  return { left: parseSide(l), right: parseSide(r) }
}
const sum = (side, k) => side.reduce((s, x) => s + x[k], 0)
const PARTICLE_SYMS = { He: [4, 2], e: [0, null], γ: [0, 0] }

test('nuclear equation items: derived by hand-typed rules, balanced, and elements named correctly by Z', () => {
  for (const [id, [sym, A, mode]] of Object.entries(EQ)) {
    const it = get(id)
    const [dA, dZ, side] = RULE[mode]
    const Z = Zof(sym)
    assert.ok(Z > 0, `${id}: unknown symbol ${sym}`)
    const prodA = A + dA
    const prodZ = Z + dZ
    const prodSym = symOf(prodZ)
    // multi parts
    assert.equal(part(it, /mass number/).value, prodA, `${id}: product A`)
    assert.equal(part(it, /atomic number/).value, prodZ, `${id}: product Z`)
    assert.ok(part(it, /symbol/).accepts.includes(prodSym), `${id}: product symbol ${prodSym}`)
    assert.ok(SIDE[side].some(w => part(it, /left or right/).accepts.includes(w)), `${id}: side ${side}`)
    // printed equation
    const eq = parseEq(it.answer)
    assert.equal(sum(eq.left, 'A'), sum(eq.right, 'A'), `${id}: tops balance`)
    assert.equal(sum(eq.left, 'Z'), sum(eq.right, 'Z'), `${id}: bottoms balance`)
    const nuclides = [...eq.left, ...eq.right].filter(x => !PARTICLE_SYMS[x.sym])
    for (const x of nuclides) assert.equal(symOf(x.Z), x.sym, `${id}: ${x.sym} has Z=${x.Z}`)
    assert.ok(nuclides.some(x => x.A === prodA && x.Z === prodZ && x.sym === prodSym), `${id}: product on the printed equation`)
    const parts = (side === 'left' ? eq.left : eq.right).filter(x => PARTICLE_SYMS[x.sym])
    assert.equal(parts.length, 1, `${id}: particle on the ${side} side`)
    assert.equal((side === 'left' ? eq.right : eq.left).filter(x => PARTICLE_SYMS[x.sym]).length, 0, `${id}: particle not on the other side`)
    assert.equal(parts[0].A, mode.startsWith('alpha') ? 4 : 0)
    assert.equal(parts[0].Z, mode.startsWith('alpha') ? 2 : mode.startsWith('beta') ? -1 : 1)
  }
})

test('the 7 review equations, spelled out by hand', () => {
  const want = {
    'c2-d-eq-rev1': [231, 90, 'Th'], 'c2-d-eq-rev2': [231, 89, 'Ac'], 'c2-d-eq-rev3': [227, 89, 'Ac'], 'c2-d-eq-rev4': [227, 88, 'Ra'],
    'c2-d-eq-rev5': [231, 92, 'U'], 'c2-d-eq-rev6': [223, 89, 'Ac'], 'c2-d-eq-rev7': [223, 88, 'Ra'],
  }
  for (const [id, [A, Z, sym]] of Object.entries(want)) {
    const it = get(id)
    assert.equal(part(it, /mass number/).value, A); assert.equal(part(it, /atomic number/).value, Z)
    assert.ok(part(it, /symbol/).accepts.includes(sym))
  }
  const answers = [1, 2, 3, 4, 5, 6, 7].map(i => get(`c2-d-eq-rev${i}`).answer)
  assert.ok(answers[1].startsWith('²³¹₉₀Th + ⁰₋₁e →') && answers[4].startsWith('²²⁷₉₀Th + ⁴₂He →') && answers[6].startsWith('²¹⁹₈₆Rn + ⁴₂He →'))
  assert.ok(answers[0].includes('→ ⁴₂He +') && answers[3].includes('→ ⁰₊₁e +') && answers[5].includes('→ ⁰₋₁e +'))
})

test('missing-piece equations (Exercise 21.2a and the extra practice) are balanced and the blank is identified correctly', () => {
  const blanks = items.filter(i => /complete the equation/.test(i.prompt))
  assert.equal(blanks.filter(i => i.id.startsWith('c2-d-eq-21a-')).length, 12)
  for (const it of blanks) {
    const eq = parseEq(it.prompt.replace(/^.*complete the equation\s*/, ''))
    const blankLeft = eq.left.some(x => x.blank)
    const known = (blankLeft ? eq.left : eq.right).filter(x => !x.blank)
    const other = blankLeft ? eq.right : eq.left
    const A = sum(other, 'A') - sum(known, 'A')
    const Z = sum(other, 'Z') - sum(known, 'Z')
    assert.equal(part(it, /mass number/).value, A, `${it.id}: missing A`)
    assert.equal(part(it, /atomic number/).value, Z, `${it.id}: missing Z`)
    const ident = part(it, /Missing species/)
    if (A === 0 && Z === -1) assert.ok(ident.accepts.includes('beta') && ident.accepts.includes('electron'))
    else if (A === 0 && Z === 1) assert.ok(ident.accepts.includes('positron'))
    else if (A === 4 && Z === 2) assert.ok(ident.accepts.includes('alpha'))
    else assert.ok(ident.accepts.includes(symOf(Z)), `${it.id}: ${symOf(Z)}`)
    const full = parseEq(it.answer)
    assert.equal(sum(full.left, 'A'), sum(full.right, 'A'))
    assert.equal(sum(full.left, 'Z'), sum(full.right, 'Z'))
    for (const x of [...full.left, ...full.right].filter(t => !PARTICLE_SYMS[t.sym])) assert.equal(symOf(x.Z), x.sym, `${it.id}: ${x.sym}`)
  }
  // hand answers for each of the 12
  const hand = [[1, 14, 7, 'N'], [2, 0, 1, 'positron'], [3, 234, 90, 'Th'], [4, 0, -1, 'beta'], [5, 4, 2, 'alpha'], [6, 213, 84, 'Po'],
    [7, 140, 57, 'La'], [8, 0, 1, 'positron'], [9, 0, -1, 'beta'], [10, 131, 54, 'Xe'], [11, 0, -1, 'beta'], [12, 11, 7, 'N']]
  for (const [n, A, Z, who] of hand) {
    const it = get(`c2-d-eq-21a-${n}`)
    assert.equal(part(it, /mass number/).value, A); assert.equal(part(it, /atomic number/).value, Z)
    assert.ok(part(it, /Missing species/).accepts.some(a => a.toLowerCase() === who.toLowerCase()), `21a #${n} ${who}`)
  }
  assert.ok(get('c2-d-eq-21a-12').steps.some(s => /C-11 is a positron emitter/.test(s)))
})

test('describe-the-nucleus items (21.2a #13-16)', () => {
  const want = { 13: [-4, -2, -2], 14: [0, 1, -1], 15: [0, -1, 1], 16: [0, -1, 1] }
  for (const [n, [dA, dZ, dN]] of Object.entries(want)) {
    const it = get(`c2-d-eq-desc${n}`)
    assert.equal(part(it, /mass number/).value, dA); assert.equal(part(it, /atomic number/).value, dZ); assert.equal(part(it, /neutrons/).value, dN)
    assert.equal(dN, dA - dZ)
  }
})

test('particle table items match the standard values', () => {
  const T = { gamma: ['00γ', 0, 'lead'], alpha: ['42He', 2, 'paper'], beta: ['0-1e', -1, 'aluminum'], positron: ['0+1e', 1, 'aluminum'] }
  for (const [k, [sym, q, block]] of Object.entries(T)) {
    const it = get(`c2-d-rad-${k}`)
    assert.ok(it.parts[0].accepts.includes(sym)); assert.equal(it.parts[1].value, q); assert.ok(it.parts[2].accepts.includes(block))
  }
  assert.ok(grade(get('c2-d-rad-alpha'), ['He-4', '+2', 'a sheet of paper']).correct)
  assert.ok(grade(get('c2-d-rad-beta'), ['0-1e', '-1', 'aluminum foil']).correct)
  assert.ok(grade(get('c2-d-rad-gamma'), ['00γ', '0', 'thick concrete']).correct)
  assert.ok(!grade(get('c2-d-rad-alpha'), ['He-4', '+2', 'concrete']).correct)
})

// ---------------- the notes agree with the items ----------------
test('notes: the seven review equations printed in the worked examples equal the item answers', () => {
  const sec = ch.sections.find(s => s.id === 'c2-nuclear-eq')
  const ex = sec.body.filter(b => b.type === 'example' && /^Review: /.test(b.q))
  assert.equal(ex.length, 7)
  ex.forEach((e, i) => assert.equal(e.answer.split('  (')[0], get(`c2-d-eq-rev${i + 1}`).answer.split('  (')[0]))
})
test('notes: required coverage of the Unit 2 review (every problem has a drill item with a source)', () => {
  const src = new Set(items.filter(i => i.set === 'drill').map(i => i.source))
  const need = []
  for (let k = 1; k <= 8; k++) need.push(`Unit 2 Exam Review: Half-Life #${k}`)
  for (let k = 1; k <= 5; k++) need.push(`Unit 2 Exam Review: Light & Energy #${k}`)
  for (let k = 1; k <= 7; k++) need.push(`Unit 2 Exam Review: Nuclear equation ${k}`)
  for (let k = 1; k <= 2; k++) need.push(`Unit 2 Exam Review: Average atomic mass #${k}`)
  for (let k = 1; k <= 10; k++) need.push(`Half-Life WS #${k}`)
  for (let k = 1; k <= 11; k++) need.push(`Wave Calculations WS #${k}`)
  need.push('Unit 2 Exam Review: Beanium table', 'Unit 2 Exam Review: Beanium average atomic mass')
  for (const n of ['Gamma', 'Alpha', 'Beta', 'Positron']) need.push(`Unit 2 Exam Review: Nuclear Chemistry particle table (${n})`)
  for (let k = 1; k <= 8; k++) need.push(`Nuclear WS: radioactive decay series #${k}`)
  for (let k = 9; k <= 11; k++) need.push(`Nuclear WS: “daughter from above” #${k}`)
  for (let k = 1; k <= 12; k++) need.push(`Nuclear WS: Exercise 21.2a #${k}`)
  for (let k = 13; k <= 16; k++) need.push(`Nuclear WS: Exercise 21.2a #${k}`)
  for (const name of ['Democritus', 'Alchemy', 'Dalton', 'Becquerel', 'Thomson', 'Rutherford', 'Bohr', 'Schrödinger', 'Chadwick']) need.push(`Unit 2 Exam Review: Atomic Theory (${name})`)
  for (let k = 1; k <= 4; k++) need.push(`Unit 2 Exam Review: Atomic Structure row ${k}`)
  need.push('Unit 2 Exam Review: Atomic Structure row 5 (ion)', 'Unit 2 Exam Review: Atomic Structure row 6 (ion)')
  const missing = need.filter(n => !src.has(n))
  assert.deepEqual(missing, [])
  // Wave WS #1 appears twice on the sheet (the drawing and the 630 nm energy)
  assert.ok(src.has('Wave Calculations WS #1') && [...src].some(s => /#1 \(draw a wave\)/.test(s)))
})
test('notes: sections cover the required topics and use every required block type and both figures', () => {
  const types = new Set(ch.sections.flatMap(s => s.body.map(b => b.type)))
  for (const t of ['p', 'list', 'table', 'rule', 'trap', 'tip', 'steps', 'example', 'figure', 'beyond']) assert.ok(types.has(t), t)
  const figs = ch.sections.flatMap(s => s.body).filter(b => b.type === 'figure').map(b => b.id)
  assert.deepEqual([...figs].sort(), ['em-spectrum', 'penetration'])
  const ids = ch.sections.map(s => s.id)
  for (const want of ['c2-theory', 'c2-particles', 'c2-isotopes', 'c2-avg-mass', 'c2-waves', 'c2-c-equation', 'c2-quantum', 'c2-photon-energy', 'c2-bohr', 'c2-radiation', 'c2-nuclear-eq', 'c2-half-life', 'c2-half-life-log', 'c2-strategy', 'c2-traps']) assert.ok(ids.includes(want), want)
  const scientists = ch.sections.find(s => s.id === 'c2-theory').body.find(b => b.type === 'table')
  assert.deepEqual(scientists.rows.map(r => r[0]), ['Democritus', 'Alchemy', 'Dalton', 'Becquerel', 'Thomson', 'Rutherford', 'Bohr', 'Schrödinger', 'Chadwick'])
})
