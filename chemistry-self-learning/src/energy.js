// Chapter 5: energy. Specific heat (q = mcΔT), heating and cooling curves of water, and calorimetry
// (q_water = −q_metal), using the values from the class notes.
import { fixed, sci } from './sci.js'

// Water values from the Heating & Cooling Curves notes (J/g·°C and J/g).
export const WATER = { solid: 2.08, liquid: 4.184, gas: 2.04, fus: 334, vap: 2260 }

// The specific heat table from the Specific Heat notes (J/g·°C).
export const SPECIFIC_HEATS = [
  ['Aluminum', 0.903], ['Carbon (diamond)', 0.508], ['Carbon (graphite)', 0.708], ['Copper', 0.385], ['Gold', 0.128],
  ['Iron', 0.449], ['Lead', 0.128], ['Silver', 0.235], ['Ethanol', 2.42], ['Water (liquid)', 4.184], ['Water (solid)', 2.03], ['Water (gas)', 2.02],
]

export const minus = s => String(s).replace(/^-/, '−')
// A value with `sf` significant figures, in plain or scientific notation, with a real minus sign.
export const show = (x, sf, useSci = false) => minus(useSci ? sci(x, sf) : fixed(x, sf))
export const whole = x => { const r = Math.round(x); return minus((Object.is(r, -0) ? 0 : r).toLocaleString('en-US')) }
const n = x => minus(String(x))

// q = mcΔT solved for one unknown. Known values: q, m, c and either dT or both Ti and Tf.
export function specificHeat(known, find) {
  const k = { ...known }
  if (k.dT == null && k.Ti != null && k.Tf != null) k.dT = k.Tf - k.Ti
  const value = {
    q: () => k.m * k.c * k.dT,
    m: () => k.q / (k.c * k.dT),
    c: () => k.q / (k.m * k.dT),
    dT: () => k.q / (k.m * k.c),
    Tf: () => k.q / (k.m * k.c) + k.Ti,
  }[find]()
  return { ...k, value, dT: find === 'Tf' ? value - k.Ti : find === 'dT' ? value : k.dT }
}

// ---------- Heating and cooling curves of water ----------
// Phase at a temperature: below 0 °C ice, above 100 °C steam, otherwise liquid water (so "water at 0 °C" is liquid).
export const phaseAt = T => T < 0 ? 'solid' : T > 100 ? 'gas' : 'liquid'
const ORDER = ['solid', 'liquid', 'gas']
const PHASE_NAME = { solid: 'ice', liquid: 'water', gas: 'steam' }

// Every step of warming or cooling m grams of water from Ti to Tf, with each q rounded to a whole number
// (the class rule for curve problems: "no sig figs, round every answer to the nearest whole number").
export function waterPath(m, Ti, Tf, { from = phaseAt(Ti), to = phaseAt(Tf), mText = String(m) } = {}) {
  const heating = ORDER.indexOf(to) > ORDER.indexOf(from) || (to === from && Tf > Ti)
  const steps = []
  let p = from, T = Ti
  const sensible = (a, b) => {
    if (a === b) return
    const c = WATER[p], q = m * c * (b - a)
    steps.push({ kind: heating ? 'warm' : 'cool', phase: p, from: a, to: b, c, q, rounded: Math.round(q), eq: 'q = mcΔT',
      label: `${heating ? 'Heat' : 'Cool'} the ${PHASE_NAME[p]} from ${n(a)} °C to ${n(b)} °C`,
      work: `q = mcΔT = (${mText})(${c})(${n(b)} − ${a < 0 ? `(${n(a)})` : a}) = ${whole(q)} J` })
  }
  while (p !== to) {
    const edge = heating ? (p === 'solid' ? 0 : 100) : (p === 'gas' ? 100 : 0)
    sensible(T, edge)
    const melt = (heating && p === 'solid') || (!heating && p === 'liquid' && edge === 0)
    const dH = melt ? WATER.fus : WATER.vap, sign = heating ? 1 : -1, q = sign * m * dH
    const kind = heating ? (p === 'solid' ? 'melt' : 'boil') : (p === 'gas' ? 'condense' : 'freeze')
    steps.push({ kind, phase: p, from: edge, to: edge, dH: sign * dH, q, rounded: Math.round(q), eq: melt ? 'q = mΔH_fus' : 'q = mΔH_vap',
      label: `${{ melt: 'Melt the ice', boil: 'Boil the water', condense: 'Condense the steam', freeze: 'Freeze the water' }[kind]} at ${edge} °C`,
      work: `q = mΔH_${melt ? 'fus' : 'vap'} = (${mText})(${sign > 0 ? '' : '−'}${dH}) = ${whole(q)} J` })
    p = ORDER[ORDER.indexOf(p) + (heating ? 1 : -1)]
    T = edge
  }
  sensible(T, Tf)
  const total = steps.reduce((s, x) => s + x.rounded, 0)
  return { m, Ti, Tf, heating, steps, total, exact: steps.reduce((s, x) => s + x.q, 0) }
}

// ---------- Calorimetry ----------
// q_water = −q_metal: m_w·c_w·(Tf − Tw) = −m_m·c_m·(Tf − Tm). Solve for one of c_m, m_m, m_w or Tf.
export function calorimetry(k, find) {
  const cw = k.cw ?? WATER.liquid
  if (find === 'Tf') {
    const a = k.mw * cw, b = k.mm * k.cm
    const value = (a * k.Tw + b * k.Tm) / (a + b)
    return { value, a, b, lhsConst: a * k.Tw, rhsConst: b * k.Tm }
  }
  const qWater = k.mw != null ? k.mw * cw * (k.Tf - k.Tw) : null
  const metalPart = (k.mm ?? 1) * (k.cm ?? 1) * (k.Tf - k.Tm) // the metal side with the unknown left out
  if (find === 'cm' || find === 'mm') return { value: -qWater / metalPart, qWater, metalPart }
  if (find === 'mw') {
    const qMetal = k.mm * k.cm * (k.Tf - k.Tm), perGram = cw * (k.Tf - k.Tw)
    return { value: -qMetal / perGram, qMetal, perGram }
  }
  throw new Error(`calorimetry: cannot solve for ${find}`)
}
