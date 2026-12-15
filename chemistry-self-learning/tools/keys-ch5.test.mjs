// Proves the Chapter 5 answer keys: the teacher's printed Unit 5 key, an independent BigInt re-derivation of every
// heating/cooling-curve total, a plug-back check of every calorimetry answer, and q = mcΔT checks of every specific-heat answer.
import test from 'node:test'
import assert from 'node:assert/strict'
import ch5 from '../src/review/chapters/ch5.js'
import { SPECS } from '../src/review/chapters/ch5-items.js'
import { canonicalInput, grade } from '../src/review/check.js'
import { waterPath } from '../src/energy.js'
import { validateChapter } from './validate-chapter.mjs'

const items = ch5.items
const byId = id => { const it = items.find(x => x.id === id); assert.ok(it, `missing item ${id}`); return it }
const leadingNumber = s => Number(String(s).replace(/[−–]/g, '-').match(/^-?[\d,]*\.?\d+/)[0].replace(/,/g, ''))
const sigRound = (x, sf) => Number(Number(x).toPrecision(sf))

// ---------- independent exact decimal arithmetic (BigInt), written without src/energy.js ----------
const dec = x => {
  const str = String(x).trim().replace('−', '-')
  const neg = str.startsWith('-')
  const [i, d = ''] = str.replace('-', '').replace(/\.$/, '').split('.')
  return { n: BigInt((neg ? '-' : '') + i + d), s: d.length }
}
const mul = (a, b) => ({ n: a.n * b.n, s: a.s + b.s })
const sub = (a, b) => { const s = Math.max(a.s, b.s); return { n: a.n * 10n ** BigInt(s - a.s) - b.n * 10n ** BigInt(s - b.s), s } }
const same = (a, b) => sub(a, b).n === 0n
const lessThan = (a, b) => sub(a, b).n < 0n
// round half away from zero to a whole number
const wholeJoules = a => {
  const d = 10n ** BigInt(a.s), neg = a.n < 0n, abs = neg ? -a.n : a.n
  let q = abs / d
  if ((abs % d) * 2n >= d) q += 1n
  return Number(neg ? -q : q)
}
const C_ICE = dec('2.08'), C_WATER = dec('4.184'), C_STEAM = dec('2.04'), FUS = dec('334'), VAP = dec('2260')
const PHASE = { solid: 0, liquid: 1, gas: 2 }

function independentCurve(spec) {
  const m = dec(spec.mt), Ti = dec(spec.Ti), Tf = dec(spec.Tf)
  const guess = T => (lessThan(T, dec('0')) ? 0 : lessThan(dec('100'), T) ? 2 : 1)
  const start = spec.path.from ? PHASE[spec.path.from] : guess(Ti)
  const end = spec.path.to ? PHASE[spec.path.to] : guess(Tf)
  const c = [C_ICE, C_WATER, C_STEAM]
  const out = []
  const slope = (phase, a, b) => { if (!same(a, b)) out.push(wholeJoules(mul(mul(m, c[phase]), sub(b, a)))) }
  const flat = (dH, sign) => out.push(wholeJoules(mul(m, { n: dH.n * BigInt(sign), s: dH.s })))
  const heating = end > start || (end === start && lessThan(Ti, Tf))
  let phase = start, cur = Ti
  if (heating) {
    while (phase < end) {
      const edge = dec(phase === 0 ? '0' : '100')
      slope(phase, cur, edge)
      flat(phase === 0 ? FUS : VAP, 1)
      phase += 1; cur = edge
    }
  } else {
    while (phase > end) {
      const edge = dec(phase === 2 ? '100' : '0')
      slope(phase, cur, edge)
      flat(phase === 2 ? VAP : FUS, -1)
      phase -= 1; cur = edge
    }
  }
  slope(phase, cur, Tf)
  return { steps: out, total: out.reduce((a, b) => a + b, 0) }
}

test('the chapter satisfies the validator contract', () => {
  assert.deepEqual(validateChapter(ch5, { words: 4000, examples: 10, drill: 34, A: 10, B: 10, cards: 25 }), [])
})

// ---------- (a) the teacher's printed answer key, Unit 5 Exam Review ----------
test('reproduces the Unit 5 review key for Q11-Q13 (heating and cooling curves)', () => {
  const key = { 'c5-rev-11': [1820, 11690, 12155, 25665], 'c5-rev-12': [2542, 31396, 39330, 212440, 1918, 287626], 'c5-rev-13': [-6067, -19372, -3860, -29299] }
  for (const [id, want] of Object.entries(key)) {
    const it = byId(id)
    assert.equal(it.type, 'multi')
    assert.deepEqual(it.parts.map(x => x.value), want, id)
    assert.ok(it.parts.every(x => x.exact && Number.isInteger(x.value)))
    // a student who types the teacher's numbers (with commas and a real minus sign) is marked right
    const typed = want.map((v, i) => (i === want.length - 1 ? v.toLocaleString('en-US') : String(v)).replace('-', '−'))
    assert.equal(grade(it, typed).correct, true, `${id} typed key`)
    // …and a student who forgets the last step is marked wrong
    assert.equal(grade(it, [...typed.slice(0, -2), '0', typed.at(-1)]).correct, false)
  }
})

test('reproduces the Unit 5 review key for Q14-Q21 (specific heat and calorimetry)', () => {
  const key = { 'c5-rev-14': [0.42, 2], 'c5-rev-15': [63000, 2], 'c5-rev-16': [280, 2], 'c5-rev-17': [36, 2], 'c5-rev-18': [-14, 2], 'c5-rev-19': [0.361, 3], 'c5-rev-20': [24.7, 3], 'c5-rev-21': [0.984, 3] }
  for (const [id, [want, sf]] of Object.entries(key)) {
    const it = byId(id)
    assert.equal(it.type, 'num')
    assert.equal(sigRound(it.value, sf), want, `${id} rounds to the key`)
    assert.equal(leadingNumber(it.answer), want, `${id} displayed answer`)
    assert.equal(grade(it, String(want)).correct, true, `${id} accepts the key`)
    assert.equal(grade(it, String(want * 1.2)).correct, false, `${id} rejects a wrong answer`)
  }
  assert.equal(grade(byId('c5-rev-15'), '62,760').correct, true)
})

test('the curve rounding rule is "round each step, then add" (Q12: 287,626, not 287,625)', () => {
  const p = waterPath(94, -13, 110)
  assert.equal(Math.round(p.exact), 287625)
  assert.equal(byId('c5-rev-12').parts.at(-1).value, 287626)
})

// ---------- (b) every curve total re-derived with independent BigInt arithmetic ----------
test('every heating/cooling curve step and total matches an independent hand-coded derivation', () => {
  assert.ok(SPECS.curve.length >= 30, `only ${SPECS.curve.length} curve problems recorded`)
  for (const spec of SPECS.curve) {
    const ind = independentCurve(spec)
    assert.deepEqual(spec.steps, ind.steps, `${spec.id} steps`)
    assert.equal(spec.total, ind.total, `${spec.id} total`)
    const it = items.find(x => x.id === spec.id)
    if (!it) continue
    if (it.type === 'multi') assert.deepEqual(it.parts.map(x => x.value), [...ind.steps, ind.total], `${spec.id} multi parts`)
    else assert.equal(it.value, ind.total, `${spec.id} num value`)
  }
})

test('curve answers have the right signs: heating positive, cooling negative', () => {
  for (const spec of SPECS.curve) {
    const heating = spec.steps.every(s => s > 0), cooling = spec.steps.every(s => s < 0)
    assert.ok(heating || cooling, `${spec.id} mixes signs`)
  }
  assert.ok(byId('c5-rev-13').parts.every(x => x.value < 0))
  assert.ok(byId('c5-hc-07').parts.every(x => x.value > 0))
})

// ---------- (c) calorimetry: plug every answer back in ----------
test('every calorimetry answer satisfies q_water + q_metal = 0 and the rounded answer is correct to the sig figs', () => {
  assert.ok(SPECS.cal.length >= 16)
  for (const spec of SPECS.cal) {
    const g = Object.fromEntries(Object.entries(spec.given).map(([k, v]) => [k, Number(v)]))
    const v = spec.value, cw = 4.184
    const mw = spec.find === 'mw' ? v : g.mw, mm = spec.find === 'mm' ? v : g.mm, cm = spec.find === 'cm' ? v : g.cm, Tf = spec.find === 'Tf' ? v : g.Tf
    const qw = mw * cw * (Tf - g.Tw), qm = mm * cm * (Tf - g.Tm)
    assert.ok(Math.abs(qw + qm) <= 1e-9 * Math.max(Math.abs(qw), 1), `${spec.id}: qw ${qw} + qm ${qm}`)
    assert.ok(qw > 0 && qm < 0, `${spec.id}: water must absorb and metal must release`)
    assert.ok(Tf > g.Tw && Tf < g.Tm, `${spec.id}: Tf ${Tf} outside the starting temperatures`)
    // closed-form cross-check written independently of src/energy.js
    const expect = { Tf: (g.mw * cw * g.Tw + g.mm * g.cm * g.Tm) / (g.mw * cw + g.mm * g.cm), cm: (g.mw * cw * (g.Tf - g.Tw)) / (g.mm * (g.Tm - g.Tf)), mm: (g.mw * cw * (g.Tf - g.Tw)) / (g.cm * (g.Tm - g.Tf)), mw: (g.mm * g.cm * (g.Tm - g.Tf)) / (cw * (g.Tf - g.Tw)) }[spec.find]
    assert.ok(Math.abs(expect - v) <= 1e-9 * Math.abs(v), `${spec.id}: closed form ${expect} vs ${v}`)
    const it = items.find(x => x.id === spec.id)
    if (it) {
      const shown = it.type === 'multi' ? it.parts.at(-1).show : it.answer
      assert.equal(leadingNumber(shown), sigRound(v, spec.sf), `${spec.id} displayed answer`)
      // the rounded textbook answer still balances the heat to within the rounding of the last digit
      const r = sigRound(v, spec.sf)
      const mw2 = spec.find === 'mw' ? r : g.mw, mm2 = spec.find === 'mm' ? r : g.mm, cm2 = spec.find === 'cm' ? r : g.cm, Tf2 = spec.find === 'Tf' ? r : g.Tf
      const imbalance = Math.abs(mw2 * cw * (Tf2 - g.Tw) + mm2 * cm2 * (Tf2 - g.Tm)) / Math.abs(mw2 * cw * (Tf2 - g.Tw))
      assert.ok(imbalance < 0.06, `${spec.id}: rounded answer imbalance ${imbalance}`)
    }
  }
})

test('the Unit 5 and worksheet calorimetry facts that look odd are as documented', () => {
  const ws1 = SPECS.cal.find(s => s.id === 'c5-cal-01')
  assert.equal(sigRound(ws1.value, 3), 3.39)
  // with the 150.0 g that the Unit 5 version seems to intend, the same problem gives 0.339
  const k = { mw: 150.0, Tw: 25.40, Tf: 28.20, mm: 73.5, Tm: 98.7 }
  assert.equal(sigRound((k.mw * 4.184 * (k.Tf - k.Tw)) / (k.mm * (k.Tm - k.Tf)), 3), 0.339)
  // review Q20/Q21 are the same problems as Calorimetry WS #2/#3
  assert.equal(SPECS.cal.find(s => s.id === 'c5-cal-02').value, SPECS.cal.find(s => s.id === 'c5-rev-20').value)
  assert.equal(SPECS.cal.find(s => s.id === 'c5-cal-03').value, SPECS.cal.find(s => s.id === 'c5-rev-21').value)
})

// ---------- (d) specific heat: recompute q = mcΔT ----------
test('every specific-heat answer reproduces q = mcΔT and is rounded to the stated sig figs', () => {
  assert.ok(SPECS.sh.length >= 25)
  for (const spec of SPECS.sh) {
    const g = Object.fromEntries(Object.entries(spec.given).map(([k, v]) => [k, Number(v)]))
    const v = spec.value
    const dT = spec.find === 'dT' ? v : spec.find === 'Tf' ? v - g.Ti : g.dT ?? g.Tf - g.Ti
    const full = { q: g.q, m: g.m, c: g.c, ...(spec.find === 'q' ? { q: v } : spec.find === 'm' ? { m: v } : spec.find === 'c' ? { c: v } : {}) }
    assert.ok(Math.abs(full.q - full.m * full.c * dT) <= 1e-9 * Math.max(1, Math.abs(full.q)), `${spec.id}: q ≠ mcΔT`)
    if (spec.find === 'Tf') assert.ok(Math.abs((g.Ti + dT) - v) < 1e-9)
    const it = items.find(x => x.id === spec.id)
    if (it) assert.equal(leadingNumber(it.answer), sigRound(v, spec.sf), `${spec.id} displayed answer`)
  }
  const sign = id => SPECS.sh.find(s => s.id === id).value
  assert.ok(sign('c5-sh-05') < 0 && sign('c5-rev-18') < 0 && sign('c5-sh-01') > 0)
  // heat RELEASED by the water lowers its temperature below the 60.0 °C start
  assert.ok(sign('c5-a-09') < 60 && sign('c5-a-09') > 49 && sign('c5-sh-08') > 15)
})

test('the worksheet answers computed by the engine match hand calculations', () => {
  const v = id => SPECS.sh.find(s => s.id === id).value
  assert.equal(sigRound(v('c5-sh-01'), 3), 4520)
  assert.equal(sigRound(v('c5-sh-02'), 2), 12)
  assert.equal(sigRound(v('c5-sh-03'), 2), 0.65)
  assert.equal(sigRound(v('c5-sh-04'), 3), 42300)
  assert.equal(sigRound(v('c5-sh-05'), 3), -7100)
  assert.equal(sigRound(v('c5-sh-06'), 3), 9.37)
  assert.equal(sigRound(v('c5-sh-07'), 3), 0.0309)
  assert.equal(sigRound(v('c5-sh-08'), 3), 27.1)
  assert.equal(sigRound(v('c5-sh-09'), 3), 28200)
  assert.equal(sigRound(v('c5-sh-10'), 3), 0.326)
  const c = id => SPECS.cal.find(s => s.id === id).value
  assert.equal(sigRound(c('c5-cal-04'), 3), 173)
  assert.equal(sigRound(c('c5-cal-05'), 3), 21.3)
  assert.equal(sigRound(c('c5-cal-06'), 2), 26)
  assert.equal(sigRound(c('c5-ex-07'), 2), 31)
  assert.equal(sigRound(c('c5-ex-08'), 2), 0.28)
})

// ---------- bank quality ----------
test('the bank covers every Unit 5 review item, worksheet, vocabulary term and has two disjoint exam pools', () => {
  const ids = new Set(items.map(i => i.id))
  for (let n = 1; n <= 21; n++) assert.ok(ids.has(`c5-rev-${String(n).padStart(2, '0')}`), `review Q${n}`)
  for (let n = 1; n <= 10; n++) assert.ok(ids.has(`c5-sh-${String(n).padStart(2, '0')}`), `Specific Heat WS #${n}`)
  for (let n = 1; n <= 6; n++) assert.ok(ids.has(`c5-cal-${String(n).padStart(2, '0')}`), `Calorimetry WS #${n}`)
  for (let n = 1; n <= 8; n++) assert.ok(ids.has(`c5-ex-${String(n).padStart(2, '0')}`), `notes example ${n}`)
  const vocab = ['thermodynamics', 'thermal energy', 'temperature', 'heat', 'specific heat', 'system', 'calorimetry', 'heating curve', 'cooling curve', 'heat of fusion', 'heat of vaporization', 'endothermic', 'exothermic']
  const vocabAnswers = items.filter(i => i.id.startsWith('c5-voc-')).map(i => `${i.prompt} ${i.answer}`.toLowerCase()).join(' | ')
  for (const term of vocab) assert.ok(vocabAnswers.includes(term), `vocabulary term ${term}`)
  assert.ok(vocabAnswers.includes('surroundings'))
  const prompts = items.map(i => i.prompt)
  assert.equal(new Set(prompts).size, prompts.length, 'duplicate prompts')
  const setOf = s => items.filter(i => i.set === s)
  assert.ok(setOf('drill').length >= 34 && setOf('A').length >= 10 && setOf('B').length >= 10)
  assert.ok(items.filter(i => i.type !== 'mc').every(i => Array.isArray(i.steps) && i.steps.length >= 1), 'every non-mc item has worked steps')
})

test('multiple choice: four distinct options, a real explanation, and the correct position is varied', () => {
  const mcs = items.filter(i => i.type === 'mc')
  const tally = [0, 1, 2, 3].map(p => mcs.filter(i => i.correct === p).length)
  assert.ok(Math.max(...tally) / mcs.length <= 0.3, `lopsided ${tally}`)
  for (const q of mcs) {
    assert.equal(new Set(q.choices).size, 4, q.id)
    assert.ok(q.why.length >= 25, q.id)
    assert.equal(q.answer, q.choices[q.correct])
  }
})

test('every item grades its own canonical answer as correct and a nonsense answer as wrong', () => {
  for (const it of items) {
    assert.equal(grade(it, canonicalInput(it)).correct, true, it.id)
    if (it.type === 'num') assert.equal(grade(it, String(it.value * 3 + 11)).correct, false, `${it.id} accepts nonsense`)
    if (it.type === 'txt') assert.equal(grade(it, 'zzz').correct, false)
  }
})
