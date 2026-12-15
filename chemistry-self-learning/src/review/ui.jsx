import { pct } from './format.js'

export function Meter({ value, label }) {
  return <progress className="cr-meter" max={1} value={Math.min(1, Math.max(0, value))} aria-label={`${label}: ${pct(value)}`} />
}
