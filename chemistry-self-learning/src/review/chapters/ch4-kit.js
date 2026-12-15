// Chapter 4 item kit: small builders so every formula, name, count and explanation comes from one spec.
import { mc, num, txt, multi } from '../build.js'
import { f, chg, POLY, ionic, n2fSteps, f2nSteps, covalent, covalentToFormulaSteps, spellings, acid, acidSpellings, alkane, MOLS, lewisSteps, angleText } from './ch4-shared.js'

export const TOPIC = {
  val: 'Valence & Lewis dots', lew: 'Lewis structures', res: 'Resonance', vs: 'VSEPR shapes', pol: 'Polarity', ic: 'Ionic vs covalent',
  poly: 'Polyatomic ions', t1: 'Type I ionic', t2: 'Type II ionic', t3: 'Type III polyatomic', cov: 'Covalent naming', acid: 'Acids bases & special cases', strat: 'Naming strategy',
}

// Multiple choice with the right answer inserted at position `pos` (0-3) among three wrong choices.
export const mcq = (id, topic, prompt, right, wrongs, pos, why, o) => {
  const choices = [...wrongs]
  choices.splice(pos, 0, right)
  return mc(id, topic, prompt, choices, pos, why, o)
}

// ---------- ionic formulas and names
export const n2f = (id, topic, cat, z, an, o = {}) => {
  const k = ionic(cat, z, an)
  const { prompt, ...rest } = o
  return txt(id, topic, prompt ?? `Write the formula for ${k.name}.`, [k.formula], { mode: 'formula', answer: f(k.formula), steps: n2fSteps(k), pair: [k.formula, k.name], ...rest })
}
export const f2n = (id, topic, cat, z, an, o = {}) => {
  const k = ionic(cat, z, an)
  const { prompt, ...rest } = o
  return txt(id, topic, prompt ?? `Name this compound: ${f(k.formula)}`, spellings(k.name), { mode: 'name', answer: k.name, steps: f2nSteps(k), pair: [k.formula, k.name], ...rest })
}
// parts for multi items
export const n2fPart = (label, cat, z, an) => { const k = ionic(cat, z, an); return { label, type: 'txt', mode: 'formula', accepts: [k.formula], pair: [k.formula, k.name], show: f(k.formula) } }
export const f2nPart = (label, cat, z, an) => { const k = ionic(cat, z, an); return { label, type: 'txt', mode: 'name', accepts: spellings(k.name), pair: [k.formula, k.name], show: k.name } }
const showOf = x => x.show ?? (x.type === 'num' ? String(x.value) : [].concat(x.accepts)[0])
export const answerOf = parts => parts.map(x => `${x.label}: ${showOf(x)}`).join(' · ')

// ---------- covalent
const opts = s => (typeof s[s.length - 1] === 'object' ? s[s.length - 1] : {})
const core = s => s.slice(0, 4)
export const covName = s => { const k = covalent(...core(s)); return { ...k, accepts: [...k.accepts, ...(opts(s).alt ?? [])], note: opts(s).note, given: opts(s).given } }
export const covF2NPart = (label, s) => { const k = covName(s); return { label, type: 'txt', mode: 'name', accepts: k.accepts, pair: [k.formula, k.name], show: k.name } }
export const covN2FPart = (label, s) => { const k = covName(s); return { label, type: 'txt', mode: 'formula', accepts: [k.formula], pair: [k.formula, k.name], show: f(k.formula) } }
export const covF2N = (id, s, o = {}) => {
  const k = covName(s)
  return txt(id, 'Covalent naming', `Name this covalent compound: ${f(k.formula)}`, k.accepts, { mode: 'name', answer: k.name, steps: k.steps, pair: [k.formula, k.name], ...o })
}
export const covN2F = (id, s, o = {}) => {
  const k = covName(s)
  return txt(id, 'Covalent naming', `Write the formula for ${k.given ?? k.name}.`, [k.formula], { mode: 'formula', answer: f(k.formula), steps: covalentToFormulaSteps(k), pair: [k.formula, k.name], ...o })
}
export const covNotes = s => covName(s).note ?? ''

// ---------- acids / alkanes
export const acidF2N = (id, key, o = {}) => {
  const a = acid(key)
  return txt(id, 'Acids bases & special cases', `Name this acid: ${f(a.formula)}`, acidSpellings(a.name), { mode: 'name', answer: a.name, steps: a.steps, pair: [a.formula, a.name], ...o })
}
export const acidN2F = (id, key, o = {}) => {
  const a = acid(key)
  return txt(id, 'Acids bases & special cases', `Write the formula for ${a.name}.`, [a.formula], { mode: 'formula', answer: f(a.formula), steps: a.steps, pair: [a.formula, a.name], ...o })
}
export const alkaneF2N = (id, n, o = {}) => {
  const a = alkane(n)
  return txt(id, 'Acids bases & special cases', `Name this hydrocarbon: ${f(a.formula)}`, [a.name], {
    mode: 'name', answer: a.name,
    steps: [`Only C and H, and H = 2 × ${n} + 2 = ${2 * n + 2}: an alkane (single bonds).`, `${n} carbon${n > 1 ? 's' : ''} → **${a.name.replace('ane', '')}-** (meth, eth, prop, but, pent, hex, hept, oct, non, dec) + -ane = **${a.name}**.`],
    pair: [a.formula, a.name], ...o,
  })
}
export const alkaneN2F = (id, n, o = {}) => {
  const a = alkane(n)
  return txt(id, 'Acids bases & special cases', `Write the formula for ${a.name}.`, [a.formula], {
    mode: 'formula', answer: f(a.formula),
    steps: [`${a.name.replace('ane', '')}- means ${n} carbon${n > 1 ? 's' : ''}; the ending -ane means an alkane (single bonds).`, `Alkane formula CₙH₂ₙ₊₂: C${n > 1 ? n : ''} and H = 2 × ${n} + 2 = ${2 * n + 2} → **${f(a.formula)}**.`],
    pair: [a.formula, a.name], ...o,
  })
}

// ---------- polyatomic ions
export const ionAccepts = (fm, z) => {
  const n = Math.abs(z), s = z < 0 ? '-' : '+'
  const tails = n === 1 ? [`${s}1`, s, `1${s}`] : [`${s}${n}`, `${n}${s}`]
  return [fm, `(${fm})`, `[${fm}]`].flatMap(h => tails.map(t => h + t))
}
const polyOf = name => POLY.find(x => x.name === name)
export const ionN2FPart = name => { const x = polyOf(name); return { label: `${name}${x.alt ? ` / ${x.alt.join(' / ')}` : ''}`, type: 'txt', mode: 'formula', accepts: ionAccepts(x.f, x.z), show: `${f(x.f)}${chg(x.z)}`, ion: [x.f, x.z, x.name] } }
export const ionF2NPart = name => { const x = polyOf(name); return { label: `${f(x.f)}${chg(x.z)}`, type: 'txt', mode: 'name', accepts: [x.name, ...(x.alt ?? []).filter(a => /^[a-z]/.test(a))], show: x.name, ion: [x.f, x.z, x.name] } }
export const ionSteps = names => names.map(n => { const x = polyOf(n); return `${x.name} = ${f(x.f)}${chg(x.z)}. ${x.hook}` })

// ---------- Lewis / VSEPR molecules
const shapeAccepts = s => ({ 'trigonal pyramidal': ['trigonal pyramidal', 'trigonal pyramid'], bent: ['bent', 'angular'], 'trigonal planar': ['trigonal planar'], tetrahedral: ['tetrahedral'], linear: ['linear'] }[s])
export const shapePart = (label, shape) => ({ label, type: 'txt', mode: 'name', accepts: shapeAccepts(shape), show: shape })
export const anglePart = (label, a) => (a === '<120'
  ? { label, type: 'txt', mode: 'name', accepts: ['<120°', '<120', 'less than 120°', 'less than 120', 'under 120'], show: '<120°' }
  : { label, type: 'num', value: a, rel: 0.006, show: `${a}°` })
export const polarPart = (label, polar) => ({ label, type: 'txt', mode: 'name', accepts: [polar ? 'polar' : 'nonpolar'], show: polar ? 'polar' : 'nonpolar' })
export const yesNoPart = (label, yes) => ({ label, type: 'txt', mode: 'name', accepts: [yes ? 'yes' : 'no'], show: yes ? 'yes' : 'no' })
export const countPart = (label, value) => ({ label, type: 'num', value, exact: true })

const ALL = ['ve', 'bp', 'lp', 'shape', 'angle', 'polar', 'res']
export const molParts = (key, which = ALL) => {
  const m = MOLS[key]
  const dia = !!m.diatomic
  const build = {
    ve: () => countPart('Total valence electrons', m.ve),
    bp: () => countPart(dia ? 'Bonding pairs (a multiple bond counts as one)' : 'Bonding pairs on the central atom', m.bp),
    lp: () => countPart(dia ? 'Lone pairs (class chart row for a diatomic)' : 'Lone pairs on the central atom', m.lp),
    shape: () => shapePart('Shape', m.shape),
    angle: () => anglePart('Bond angle', m.angle),
    polar: () => polarPart('Polar or nonpolar?', m.polar),
    res: () => yesNoPart('Resonance? (yes/no)', m.res),
  }
  return which.filter(k => k !== 'res' || !m.noRes).map(k => build[k]())
}
export const molMulti = (id, key, topic, source, o = {}) => {
  const m = MOLS[key]
  const { prompt, which, ...rest } = o
  const parts = molParts(key, which)
  return multi(id, topic, prompt ?? `${m.label}: complete the worksheet row (class method).`, parts, {
    steps: lewisSteps(key), source, answer: answerOf(parts).replace(/Total valence electrons/, 'Valence e⁻'), mol: key, ...rest,
  })
}
export const veNum = (id, key, topic, source, o = {}) => {
  const m = MOLS[key]
  const { prompt, ...rest } = o
  return num(id, topic, prompt ?? `How many TOTAL valence electrons are in ${m.label}?`, m.ve, `${m.ve} valence electrons`, { exact: true, steps: lewisSteps(key).slice(0, 2), source, mol: key, ...rest })
}
export { angleText }
