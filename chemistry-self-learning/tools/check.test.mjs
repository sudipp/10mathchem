import test from 'node:test'
import assert from 'node:assert/strict'
import { canonicalInput, grade, isAnswered, normalize } from '../src/review/check.js'
import { mc, multi, num, txt } from '../src/review/build.js'

test('numeric answers accept sig-fig rounding, scientific-notation styles and the opposite-sign option only when asked', () => {
  const item = num('c1-t', 'x', 'Convert 12.0 in to m', 0.3048, '0.305 m', { sf: 3, steps: ['a', 'b'] })
  for (const ok of ['0.305', '0.3048', '3.05e-1', '3.05 x 10^-1', '3.05 × 10⁻¹', '0.305 m', ' 0.305 ']) assert.equal(grade(item, ok).correct, true, ok)
  for (const bad of ['0.31', '0.3', '3.05', '', 'abc', '0.0305']) assert.equal(grade(item, bad).correct, false, bad)
  const heat = num('c5-t', 'x', 'q for cooling', -2010, '−2010 J', { sf: 3, steps: ['a', 'b'] })
  assert.equal(grade(heat, '-2010').correct, true)
  assert.equal(grade(heat, '2010').correct, false)
  assert.equal(grade({ ...heat, signFree: true }, '2010').correct, true)
  const count = num('c2-t', 'x', 'neutrons', 14, '14', { exact: true, steps: ['a', 'b'] })
  assert.equal(grade(count, '14').correct, true)
  assert.equal(grade(count, '14.4').correct, false)
})

test('half a unit in the last significant digit is always accepted for rounded answers', () => {
  const item = num('c5-t', 'x', 'specific heat', 0.4167, '0.42 J/g·°C', { sf: 2, steps: ['a', 'b'] })
  assert.equal(grade(item, '0.42').correct, true)
  assert.equal(grade(item, '0.4167').correct, true)
  assert.equal(grade(item, '0.5').correct, false)
})

test('names ignore case, spaces, hyphens, parentheses and accept (3) for (III); formulas stay case-sensitive', () => {
  const name = txt('c4-t', 'x', 'Name Fe₂O₃', 'iron(III) oxide', { steps: ['x'] })
  for (const ok of ['iron(III) oxide', 'Iron (III) Oxide', 'iron (3) oxide', 'IRON III OXIDE', 'iron(iii)oxide']) assert.equal(grade(name, ok).correct, true, ok)
  for (const bad of ['iron(II) oxide', 'iron oxide', 'iron(III) oxid', '']) assert.equal(grade(name, bad).correct, false, bad)
  const formula = txt('c4-u', 'x', 'Formula', 'Ca(NO3)2', { mode: 'formula', steps: ['x'] })
  assert.equal(grade(formula, 'Ca(NO₃)₂').correct, true)
  assert.equal(grade(formula, ' Ca(NO3)2 ').correct, true)
  for (const bad of ['ca(no3)2', 'CaNO32', 'Ca(NO3)3', 'CA(NO3)2']) assert.equal(grade(formula, bad).correct, false, bad)
  const co = txt('c4-v', 'x', 'carbon monoxide', 'CO', { mode: 'formula', steps: ['x'] })
  assert.equal(grade(co, 'Co').correct, false, 'cobalt is not carbon monoxide')
})

test('electron configurations compare by content: longhand equals shorthand, order-insensitive spelling', () => {
  const item = txt('c3-t', 'x', 'Config of S', '[Ne] 3s² 3p⁴', { mode: 'config', steps: ['x'] })
  for (const ok of ['1s2 2s2 2p6 3s2 3p4', '[Ne] 3s2 3p4', '[Ne]3s²3p⁴', '1s^2 2s^2 2p^6 3s^2 3p^4']) assert.equal(grade(item, ok).correct, true, ok)
  for (const bad of ['[Ne] 3s2 3p5', '[Ar] 3s2 3p4', '1s2 2s2 2p6 3s2 3p3', 'sulfur', '']) assert.equal(grade(item, bad).correct, false, bad)
})

test('rankings must be in the stated order; separators are flexible', () => {
  const item = txt('c3-u', 'x', 'smallest to largest', 'Li, K, Cs', { mode: 'order', steps: ['x'] })
  for (const ok of ['Li, K, Cs', 'li < k < cs', 'Li K Cs', 'Li → K → Cs']) assert.equal(grade(item, ok).correct, true, ok)
  for (const bad of ['Cs, K, Li', 'K, Li, Cs', 'Li, K', '']) assert.equal(grade(item, bad).correct, false, bad)
})

test('multi-part items grade every part and report which parts are right', () => {
  const item = multi('c2-t', 'x', 'Mg-26', [
    { label: 'Protons', type: 'num', value: 12, exact: true }, { label: 'Neutrons', type: 'num', value: 14, exact: true }, { label: 'Symbol', type: 'txt', accepts: 'Mg', mode: 'formula' },
  ], { steps: ['x'] })
  assert.deepEqual(grade(item, ['12', '14', 'Mg']), { correct: true, parts: [true, true, true] })
  assert.deepEqual(grade(item, ['12', '13', 'Mg']), { correct: false, parts: [true, false, true] })
  assert.deepEqual(grade(item, undefined), { correct: false, parts: [false, false, false] })
  assert.equal(isAnswered(item, ['', '', '']), false)
  assert.equal(isAnswered(item, ['', '3', '']), true)
})

test('multiple choice grades by index and the canonical input of every item type grades as correct', () => {
  const q = mc('c1-t', 'x', 'Pick B', ['a', 'b', 'c', 'd'], 1, 'because b is right')
  assert.equal(grade(q, 1).correct, true)
  assert.equal(grade(q, 0).correct, false)
  assert.equal(grade(q, undefined).correct, false)
  assert.equal(isAnswered(q, 0), true)
  assert.equal(isAnswered(q, undefined), false)
  for (const item of [q, num('c1-n', 'x', 'p', 3.5, '3.5', { steps: ['a', 'b'] }), txt('c4-n', 'x', 'p', ['dinitrogen pentoxide', 'dinitrogen pentaoxide'], { steps: ['a'] })]) {
    assert.equal(grade(item, canonicalInput(item)).correct, true, item.id)
  }
  assert.equal(normalize('Fe₂O₃', 'formula'), 'Fe2O3')
})
