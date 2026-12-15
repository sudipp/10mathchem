import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { ONE_PAGE } from '../src/review/onePage.js'
import { PRINT_OPTIONS } from '../src/review/format.js'

const cards = ONE_PAGE.columns.flat()
const items = cards.flatMap(c => c.items)
const text = [...cards.map(c => c.title), ...items].join('\n')

test('the one-page sheet has three columns with a colored card for every chapter', () => {
  assert.equal(ONE_PAGE.columns.length, 3)
  assert.deepEqual(cards.map(c => c.id).sort(), ['c1', 'c2', 'c3', 'c4', 'c5a', 'c5b'])
  for (const c of cards) {
    assert.match(c.color, /^#[0-9a-f]{6}$/i, c.id)
    assert.match(c.tint, /^#[0-9a-f]{6}$/i, c.id)
    assert.ok(c.title.startsWith('Ch ') && c.items.length >= 3, c.id)
  }
  for (const n of [1, 2, 3, 4, 5]) assert.ok(cards.some(c => c.title.startsWith(`Ch ${n} `)), `chapter ${n}`)
})

test('it leaves out what the exam hands out: constants, equalities, specific heats, the VSEPR chart and the polyatomic ion list', () => {
  const forbidden = [
    [/3\.00 ?×|6\.63|6\.02 ?×|8\.314|0\.0821/, 'constants'],
    [/\b2\.54\b|1\.0567|101\.325|760 torr|\b14\.7\b/, 'conversion equalities'],
    [/4\.184|\b2\.08\b|\b2\.04\b|\b334\b|\b2260\b/, 'specific heats and ΔH values'],
    [/trigonal|tetrahedral|pyramidal|104\.5|109\.5|107°|120°|180°/, 'VSEPR chart'],
    [/nitrate|sulfate|phosphate|carbonate|chlorate|acetate|permanganate|hydroxide|dichromate|oxalate|cyanide|ammonium/i, 'polyatomic ion list'],
    [/tetra,|penta,|hepta,|picometer|nanometer|kilogram/i, 'prefix tables'],
  ]
  for (const [pattern, what] of forbidden) assert.doesNotMatch(text, pattern, `${what} should not be repeated`)
})

test('markup markers are balanced and the text is short enough for one Letter page', () => {
  for (const item of items) for (const mark of ['**', '==', '!!']) assert.equal(item.split(mark).length % 2, 1, `${mark} in: ${item.slice(0, 50)}`)
  const chars = items.join('').length
  assert.ok(chars < 10000, `${chars} characters; the page fits about 10,000 at this type size (run tools/cheatsheet_pdf.py to confirm)`)
})

test('the PDF is exactly one Letter page, and the Print menu offers the sheet first', () => {
  const pdf = readFileSync(fileURLToPath(new URL('../public/chemistry-final-cheat-sheet.pdf', import.meta.url))).toString('latin1')
  assert.equal(pdf.match(/\/Type\s*\/Page[^s]/g)?.length, 1)
  assert.match(pdf, /\/MediaBox\s*\[\s*0\s+0\s+612(\.0+)?\s+792(\.0+)?\s*\]/)
  assert.equal(PRINT_OPTIONS[0][0], 'onepage')
})
