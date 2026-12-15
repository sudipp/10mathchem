import { FORMAT_SETS, formatTitle } from './formatKit.js'

export const pct = x => `${Math.round(x * 100)}%`

export const PRINT_OPTIONS = [
  ['onepage', '1-page cheat sheet (Letter)'],
  ['sheet', 'Full cheat sheet (reference)'],
  ['visual', 'Visual summary, all chapters'],
  ['key', 'Key points, all chapters'],
  ['core', 'Core practice + answer key'],
  ['examA', 'Practice exam A + answer key'],
  ['examB', 'Practice exam B + answer key'],
  ...FORMAT_SETS.map(set => [`exam${set}`, `${formatTitle(set)} + answer key`]),
]
export const clock = s => {
  const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60)
  return `${h}:${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

// Small seeded shuffle so a shuffled deck is stable between renders.
export function shuffled(list, seed) {
  if (!seed) return list
  let s = seed >>> 0
  const rand = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1));[out[i], out[j]] = [out[j], out[i]] }
  return out
}
