// Pure helpers for the format exams: significant figures and rounding by the class rules.
import { sigParts } from '../sci.js'

export const clean = s => String(s).replace(/[,\s]/g, '')

// Significant figures in a number as a student sees it: 0.0360 → 3, 9,200 → 2, 33,000. → 5.
export function sfCount(text) {
  const t = clean(text)
  const digits = t.replace('.', '')
  const start = digits.search(/[1-9]/)
  if (start < 0) return 0
  const tail = digits.slice(start)
  return t.includes('.') ? tail.length : tail.replace(/0+$/, '').length
}

// Power of ten of the last significant digit: 50.75 → −2, 155 → 0, 370 → 1, 1,200 → 2.
export function lastPlace(text) {
  const t = clean(text)
  if (t.includes('.')) return -t.split('.')[1].length
  return t.length - t.replace(/0+$/, '').length
}

// Round to `sf` significant figures, half up (the class rule: 5 or more rounds up).
export const roundSF = (x, sf) => {
  if (x === 0) return 0
  const { mant, exp } = sigParts(x, sf)
  return Number(`${mant}e${exp}`)
}

// Round a positive number to a power of ten (place 2 → hundreds, −1 → tenths), half up.
export function roundPlace(x, place) {
  const scale = 10 ** Math.abs(place)
  const r = Math.round(Number((place >= 0 ? x / scale : x * scale).toPrecision(12)))
  return Number((place >= 0 ? r * scale : r / scale).toPrecision(12))
}

// Significant figures in a number rounded at `place`.
export const sigAt = (x, place) => Math.max(1, Math.floor(Math.log10(Math.abs(x))) - place + 1)

// The ways a student may type a number in scientific notation (the coefficient keeps every significant digit).
export function sciAccepts(mant, exp) {
  const e = String(exp)
  const forms = []
  for (const times of ['x', '×', 'X', '*']) forms.push(`${mant}${times}10^${e}`, `${mant}${times}10^(${e})`, `${mant}${times}10${e}`)
  forms.push(`${mant}e${e}`, `${mant}E${e}`)
  return forms
}

// Subscript / superscript pieces of a nuclear symbol such as ²²²₈₆Rn or ⁰₋₁e.
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }
const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉', '-': '₋', '+': '₊' }
export const supText = n => String(n).split('').map(c => SUP[c] ?? c).join('')
export const subText = n => String(n).split('').map(c => SUB[c] ?? c).join('')
export const nuclideSymbol = (A, Z, sym, plus = false) => `${supText(A)}${subText(plus && Z > 0 ? `+${Z}` : Z)}${sym}`
