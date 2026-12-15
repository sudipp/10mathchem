// Answer checking for practice items. Pure functions: easy to test.
import { parseNumber } from '../sci.js'
import { parseConfig, sameConfig } from '../electrons.js'

const SUBS = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' }
const SUPS = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '-' }
const ROMAN = { 1: 'i', 2: 'ii', 3: 'iii', 4: 'iv', 5: 'v', 6: 'vi', 7: 'vii' }
const plain = s => String(s ?? '').replace(/[₀-₉]/g, c => SUBS[c]).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, c => SUPS[c]).replace(/[−–—]/g, '-')

export function normalize(input, mode = 'name') {
  const s = plain(input).trim()
  if (mode === 'formula') return s.replace(/\s+/g, '')
  if (mode === 'order') return s.toLowerCase().split(/[\s,;<>→]+/).filter(Boolean).join(',')
  // name: Roman numerals may be typed as (3); spacing, hyphens, commas and parentheses are ignored.
  return s.toLowerCase().replace(/\((\d)\)/g, (_, d) => `(${ROMAN[d] ?? d})`).replace(/[\s\-(),.']/g, '')
}

// Tolerance for numeric answers: the larger of a relative band and half of the last significant digit.
export function numberOk(spec, input) {
  const x = parseNumber(input)
  if (!Number.isFinite(x)) return false
  const v = spec.value
  if (spec.exact) return x === v || Boolean(spec.signFree && x === -v)
  const half = spec.sf && v !== 0 ? 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(v))) - spec.sf + 1) : 0
  const close = y => Math.abs(y - v) <= Math.max((spec.rel ?? 0.01) * Math.abs(v), half) + 1e-300
  return close(x) || Boolean(spec.signFree && close(-x))
}

export function textOk(spec, input) {
  const mode = spec.mode ?? 'name'
  if (mode === 'config') {
    const want = parseConfig([].concat(spec.accepts)[0])
    return sameConfig(parseConfig(input), want)
  }
  const got = normalize(input, mode)
  return got !== '' && [].concat(spec.accepts).some(a => normalize(a, mode) === got)
}

const part = (spec, input) => spec.type === 'num' ? numberOk(spec, input) : textOk(spec, input)

// input: multiple choice → option index; num/txt → string; multi → array of strings (one per part)
export function grade(item, input) {
  if (item.type === 'mc') return { correct: input === item.correct }
  if (item.type === 'num') return { correct: numberOk(item, input) }
  if (item.type === 'txt') return { correct: textOk(item, input) }
  // Written answers cannot be graded by a program: the student compares with the model answer and marks themselves.
  if (item.type === 'short') return { correct: false, pending: true }
  const parts = item.parts.map((spec, i) => part(spec, (input ?? [])[i] ?? ''))
  return { correct: parts.every(Boolean), parts }
}

// The answer a student would type for the canonical solution (used by tests to prove every item is solvable).
export function canonicalInput(item) {
  if (item.type === 'mc') return item.correct
  if (item.type === 'num') return String(item.value)
  if (item.type === 'short') return item.model
  if (item.type === 'txt') return [].concat(item.accepts)[0]
  return item.parts.map(x => x.type === 'num' ? String(x.value) : [].concat(x.accepts)[0])
}

export const isAnswered = (item, input) => {
  if (item.type === 'mc') return Number.isInteger(input)
  if (item.type === 'multi') return Array.isArray(input) && input.some(s => String(s ?? '').trim() !== '')
  return String(input ?? '').trim() !== ''
}
