// Units 2 and 3: 8 + 5 questions per format exam. Answers come from the project's engines (atomic.js, electrons.js) or from
// the class constants (c = 3.00 × 10⁸ m/s, h = 6.63 × 10⁻³⁴ J·s from the reference sheet).
import { multi, num, txt } from './build.js'
import { atomRow, averageMass, decay, elementOf, nuclide } from '../atomic.js'
import { BY_Z } from '../elements.js'
import { compare, configOf, configText, ionSize, shorthand } from '../electrons.js'
import { fixed, sci, sup } from '../sci.js'
import { nuclideSymbol, roundSF, sfCount } from './formatMath.js'

const common = (m, o) => ({ source: m.source, ...o })
const cap = s => s[0].toUpperCase() + s.slice(1)
const tidy = x => String(Number(x.toPrecision(10)))
const signed = q => (q > 0 ? `+${q}` : `−${Math.abs(q)}`)
const article = word => (/^([aeiou]|x-|fm\b)/i.test(word) ? 'an' : 'a')

// ---------- Atomic structure chart ----------
export const ATOMIC = [
  { kind: 'name', sym: 'S', A: 34, charge: -2 },
  { kind: 'nums', A: 56, p: 26, e: 23 },
  { kind: 'name', sym: 'K', A: 40, charge: 1 },
  { kind: 'nums', A: 15, p: 7, e: 10 },
  { kind: 'name', sym: 'Cu', A: 65, charge: 2 },
]
const exact = (label, value, show) => ({ label, type: 'num', value, exact: true, show: show ?? (value < 0 ? `−${-value}` : undefined) })
const atomic = (v, id, m) => {
  const row = ATOMIC[v]
  const r = row.kind === 'name' ? atomRow({ sym: row.sym, A: row.A, charge: row.charge }) : atomRow({ A: row.A, p: row.p, e: row.e })
  const steps = ['Atomic number = number of protons.', 'Mass number = protons + neutrons, so neutrons = mass number − atomic number.', 'Electrons = protons − charge (a negative ion has extra electrons).',
    `${cap(r.name)}-${r.A}: atomic # ${r.Z}, mass # ${r.A}, protons ${r.protons}, neutrons ${r.A} − ${r.Z} = ${r.neutrons}, electrons ${r.Z} − (${r.charge}) = ${r.electrons}.`]
  if (row.kind === 'name') {
    const prompt = `Complete the atomic structure chart for ${r.name}-${r.A}${r.charge ? ` with a charge of ${signed(r.charge)}` : ''}: atomic number, mass number, protons, neutrons and electrons.`
    return multi(id, m.topic, prompt, [exact('Atomic number', r.Z), exact('Mass number', r.A), exact('Protons', r.protons), exact('Neutrons', r.neutrons), exact('Electrons', r.electrons)], common(m, { steps }))
  }
  const prompt = `A particle has a mass number of ${r.A}, ${r.protons} protons and ${r.electrons} electrons. Complete the chart: symbol, atomic number, neutrons and charge (type it with its sign, such as +3 or −2).`
  return multi(id, m.topic, prompt, [{ label: 'Symbol', type: 'txt', mode: 'name', accepts: [r.sym, r.name], show: r.sym }, exact('Atomic number', r.Z), exact('Neutrons', r.neutrons), exact('Charge', r.charge, signed(r.charge))], common(m, { steps }))
}

// ---------- Average atomic mass ----------
export const AVG = [
  { sym: 'Ga', iso: [[60.11, 69], [39.89, 71]] }, { sym: 'Cl', iso: [[75.77, 35], [24.23, 37]] }, { sym: 'Ag', iso: [[51.84, 107], [48.16, 109]] },
  { sym: 'Li', iso: [[7.59, 6], [92.41, 7]] }, { sym: 'Br', iso: [[50.69, 79], [49.31, 81]] },
]
const avgmass = (v, id, m) => {
  const { sym, iso } = AVG[v], name = elementOf(sym).name, r = averageMass(iso), value = roundSF(r.total, 4)
  const [[p1, a1], [p2, a2]] = iso
  return num(id, m.topic, `Calculate the average atomic mass of ${name} if ${p1}% of the atoms are ${name}-${a1} and ${p2}% are ${name}-${a2}.`, value, `${fixed(value, 4)} amu`, common(m, {
    sf: 4, rel: 0.0003, hint: 'Change each percent to a decimal first, multiply by the mass, then add.',
    steps: [`Percent → decimal: ${p1}% = ${p1 / 100}, ${p2}% = ${p2 / 100}.`, `(${p1 / 100})(${a1}) + (${p2 / 100})(${a2}) = ${tidy(r.parts[0].contribution)} + ${tidy(r.parts[1].contribution)} = ${tidy(r.total)}.`, `The answer must sit between ${a1} and ${a2}, closest to the more abundant isotope: ${fixed(value, 4)} amu.`],
  }))
}

// ---------- Nuclear equations (decay and capture) ----------
export const NUCLEAR = [
  { parent: ['Rn', 222], mode: 'alpha decay', ask: 'product' },
  { parent: ['Be', 7], mode: 'beta capture', ask: 'product' },
  { parent: ['Th', 234], mode: 'beta decay', ask: 'product' },
  { parent: ['Ca', 40], mode: 'beta capture', ask: 'parent' },
  { parent: ['C', 11], mode: 'positron decay', ask: 'product' },
  { parent: ['Pb', 206], mode: 'alpha capture', ask: 'product' },
  { parent: ['Po', 210], mode: 'alpha decay', ask: 'particle' },
  { parent: ['O', 15], mode: 'positron capture', ask: 'product' },
  { parent: ['C', 14], mode: 'beta decay', ask: 'particle' },
  { parent: ['Cs', 137], mode: 'beta capture', ask: 'product' },
]
const PARTICLE_NAMES = {
  alpha: ['alpha', 'alpha particle', 'α', 'He-4', 'helium-4', 'helium nucleus'],
  beta: ['beta', 'beta particle', 'β', 'electron'],
  positron: ['positron', 'β+', 'beta plus', 'positive electron'],
}
const symbolOf = x => (x.kind ? nuclideSymbol(x.A, x.Z, x.sym, x.kind === 'positron') : nuclideSymbol(x.A, x.Z, x.sym))
export function nuclearEquation(row) {
  const parent = nuclide(...row.parent), d = decay(parent, row.mode)
  const unknown = row.ask === 'parent' ? d.left[0] : row.ask === 'particle' ? d.right[0] : d.product
  const show = side => side.map(x => (x === unknown ? '?' : symbolOf(x))).join(' + ')
  return { d, unknown, text: `${show(d.left)} → ${show(d.right)}` }
}
const nuclear = (v, id, m) => {
  const row = NUCLEAR[v], { d, unknown, text } = nuclearEquation(row)
  const isParticle = row.ask === 'particle'
  const parts = [exact('Mass number (top)', unknown.A), exact(isParticle ? 'Charge (bottom number)' : 'Atomic number (bottom)', unknown.Z)]
  parts.push(isParticle
    ? { label: 'Name of the particle', type: 'txt', mode: 'name', accepts: PARTICLE_NAMES[unknown.kind], show: unknown.name }
    : { label: 'Symbol of the element', type: 'txt', mode: 'name', accepts: [unknown.sym, unknown.name], show: unknown.sym })
  const full = `${d.left.map(symbolOf).join(' + ')} → ${d.right.map(symbolOf).join(' + ')}`
  return multi(id, m.topic, `Complete the nuclear equation: ${text}   (${isParticle ? 'give the mass number, charge and name of the missing particle' : 'give the missing nuclide as mass number, atomic number and symbol'})`, parts, common(m, {
    hint: d.capture ? 'Capture: the particle is absorbed, so it is on the left. Balance the tops and the bottoms.' : 'Decay: the particle is given off, so it is on the right. Balance the tops and the bottoms.',
    steps: [`Tops (mass numbers) must add up to the same total on both sides; so must the bottoms (atomic numbers).`, `Missing piece: mass number ${unknown.A}, bottom number ${unknown.Z} → ${isParticle ? unknown.name : `${unknown.name} (${unknown.sym})`}.`, `Complete equation: ${full}.`],
  }))
}

// ---------- Half-life ----------
export const HALF = [
  { text: 'Iodine-131 has a half-life of 8.0 days. If you start with 240. grams, how much would remain after 32 days?', find: 'mf', mi: 240, t12: 8, time: 32, sf: 2, unit: 'g' },
  { text: 'A 160. gram sample of an isotope with a half-life of 12 days decays to 5.00 grams. How long did that take?', find: 'time', mi: 160, mf: 5, t12: 12, sf: 2, unit: 'days' },
  { text: 'A 100.0 gram sample of a radioactive isotope decays to 12.5 grams in 27 days. What is its half-life?', find: 't12', mi: 100, mf: 12.5, time: 27, sf: 2, unit: 'days' },
  { text: 'After 20. minutes, 3.50 grams of a radioactive sample remain. Its half-life is 5.0 minutes. What mass was present at the start?', find: 'mi', mf: 3.5, t12: 5, time: 20, sf: 2, unit: 'g' },
  { text: 'Radon-222 has a half-life of 3.8 days. How much of a 72.0 gram sample remains after 11.4 days?', find: 'mf', mi: 72, t12: 3.8, time: 11.4, sf: 2, unit: 'g' },
  { text: 'Technetium-99m has a half-life of 6.0 hours. A hospital starts with 80.0 mg. How many mg remain after 1.0 day?', find: 'mf', mi: 80, t12: 6, time: 24, sf: 2, unit: 'mg', note: '1.0 day = 24 hours.' },
  { text: 'How long will it take 50.0 grams of an isotope with a half-life of 4.0 hours to decay to 12.5 grams?', find: 'time', mi: 50, mf: 12.5, t12: 4, sf: 2, unit: 'hours' },
  { text: 'A 48.0 mg sample of an isotope decays to 3.00 mg in 2.0 hours. What is the half-life?', find: 't12', mi: 48, mf: 3, time: 2, sf: 2, unit: 'hours' },
  { text: 'After 18 days, 4.0 grams of a radioactive sample remain. Its half-life is 6.0 days. How much was there at the start?', find: 'mi', mf: 4, t12: 6, time: 18, sf: 2, unit: 'g' },
  { text: 'Fluorine-18 has a half-life of 110 minutes. If you start with 40.0 grams, how much remains after 5.5 hours?', find: 'mf', mi: 40, t12: 110, time: 330, sf: 2, unit: 'g', note: '5.5 hours = 330 minutes.' },
]
export function halfLifeValue(row) {
  const L = Math.log10(0.5)
  const N = row.find === 'mf' || row.find === 'mi' ? row.time / row.t12 : Math.log10(row.mf / row.mi) / L
  const value = { mf: () => row.mi * 0.5 ** N, mi: () => row.mf / 0.5 ** N, time: () => N * row.t12, t12: () => row.time / N }[row.find]()
  return { N, value }
}
const halflife = (v, id, m) => {
  const row = HALF[v], { N, value: raw } = halfLifeValue(row), value = roundSF(raw, row.sf)
  const nText = Number.isInteger(Number(N.toFixed(6))) ? String(Math.round(N)) : tidy(N)
  const steps = [...(row.note ? [row.note] : []),
    row.find === 'mf' ? `N = time ÷ t½ = ${row.time} ÷ ${row.t12} = ${nText} half-lives. Mf = Mi(½)ᴺ = ${row.mi}(½)^${nText} = ${tidy(raw)}.`
      : row.find === 'mi' ? `N = time ÷ t½ = ${row.time} ÷ ${row.t12} = ${nText}. Mi = Mf ÷ (½)ᴺ = ${row.mf} ÷ (½)^${nText} = ${tidy(raw)}.`
        : `Mf = Mi(½)ᴺ → (½)ᴺ = ${row.mf} ÷ ${row.mi} = ${tidy(row.mf / row.mi)}, so N = ${nText} half-lives (each halving: ${row.mi} → ${row.mi / 2} → …).`,
    row.find === 'time' ? `time = N × t½ = ${nText} × ${row.t12} = ${tidy(raw)} ${row.unit}.` : row.find === 't12' ? `t½ = time ÷ N = ${row.time} ÷ ${nText} = ${tidy(raw)} ${row.unit}.` : `Round to ${row.sf} sig figs: ${fixed(value, row.sf)} ${row.unit}.`]
  return num(id, m.topic, row.text, value, `${fixed(value, row.sf)} ${row.unit}`, common(m, { sf: row.sf, rel: 0.005, steps, hint: 'Mf = Mi(½)ᴺ, with N = time ÷ half-life (same time units).' }))
}

// ---------- Wavelength / frequency / energy of light ----------
const C = 3.00e8, H = 6.63e-34 // the class reference sheet
export const LIGHT = [
  { find: 'lambda', nu: 5.6e14, given: '5.6 × 10¹⁴ Hz', what: 'green light wave' },
  { find: 'E', lam: '555', what: 'photon of yellow-green light' },
  { find: 'E', nu: 2.45e9, given: '2.45 × 10⁹ Hz', what: 'microwave photon' },
  { find: 'nu', lam: '475', what: 'blue light wave' },
  { find: 'E', lam: '405', what: 'violet light photon' },
  { find: 'lambda', nu: 9.5e7, given: '9.5 × 10⁷ Hz', what: 'FM radio wave' },
  { find: 'E', nu: 7.5e14, given: '7.5 × 10¹⁴ Hz', what: 'ultraviolet photon' },
  { find: 'nu', lam: '0.155', what: 'X-ray' },
  { find: 'lambda', nu: 6.5e14, given: '6.5 × 10¹⁴ Hz', what: 'orange light wave' },
  { find: 'E', lam: '655', what: 'red light photon' },
]
export function lightValue(row) {
  const lambda = row.lam ? Number(row.lam) * 1e-9 : C / row.nu
  const nu = row.nu ?? C / lambda
  const value = { lambda, nu, E: H * nu }[row.find]
  const sf = row.lam ? sfCount(row.lam) : sfCount(row.given.match(/^[\d.]+/)[0])
  return { lambda, nu, value, sf: Math.min(sf, 3) }
}
const light = (v, id, m) => {
  const row = LIGHT[v], r = lightValue(row), value = roundSF(r.value, r.sf)
  const unit = { lambda: 'm', nu: 'Hz', E: 'J' }[row.find]
  const asked = { lambda: 'wavelength', nu: 'frequency', E: 'energy' }[row.find]
  const prompt = row.lam
    ? `What is the ${asked} of ${article(row.what)} ${row.what} whose wavelength is ${row.lam} nm?`
    : `What is the ${asked} of ${article(row.what)} ${row.what} whose frequency is ${row.given}?`
  const steps = []
  if (row.lam) steps.push(`Convert to meters first: ${row.lam} nm × (1 m / 10⁹ nm) = ${sci(Number(row.lam) * 1e-9, sfCount(row.lam))} m.`)
  if (row.find === 'lambda') steps.push(`c = λν, so λ = c ÷ ν = (3.00 × 10⁸ m/s) ÷ (${row.given}) = ${sci(r.value, r.sf)} m.`)
  else if (row.find === 'nu') steps.push(`c = λν, so ν = c ÷ λ = (3.00 × 10⁸ m/s) ÷ (${sci(r.lambda, r.sf)} m) = ${sci(r.value, r.sf)} Hz.`)
  else if (row.lam) steps.push(`E = hc ÷ λ = (6.63 × 10⁻³⁴ J·s)(3.00 × 10⁸ m/s) ÷ (${sci(r.lambda, r.sf)} m) = ${sci(r.value, r.sf)} J.`)
  else steps.push(`E = hν = (6.63 × 10⁻³⁴ J·s)(${row.given}) = ${sci(r.value, r.sf)} J.`)
  steps.push(`Round to ${r.sf} significant figures: ${sci(value, r.sf)} ${unit}.`)
  return num(id, m.topic, prompt, value, `${sci(value, r.sf)} ${unit}`, common(m, { sf: r.sf, rel: 0.006, steps, hint: row.find === 'E' ? 'E = hν, or E = hc/λ if you have the wavelength.' : 'c = λν. Convert nm to m first.' }))
}

// ---------- Periodic table (groups, etc.) ----------
const fam = (label, ...accepts) => ({ label, type: 'txt', mode: 'name', accepts, show: accepts[0] })
export const TABLE = [
  { prompt: 'Label the following groups on the periodic table. Name the family found in each group.', parts: [
    fam('Group 1 (not hydrogen)', 'alkali metals', 'alkali metal', 'alkali'), fam('Group 2', 'alkaline earth metals', 'alkaline earth metal', 'alkaline earth', 'alkaline earths'),
    fam('Groups 3–12', 'transition metals', 'transition metal', 'transition elements', 'transition'), fam('Group 17', 'halogens', 'halogen'), fam('Group 18', 'noble gases', 'noble gas', 'inert gases')] },
  { prompt: 'Give the group number (1–18) of each family of elements.', parts: [
    exact('Alkali metals', 1), exact('Alkaline earth metals', 2), exact('Halogens', 17), exact('Noble gases', 18), exact('How many columns do the transition metals fill?', 10)] },
  { prompt: 'Which block of the periodic table (s, p, d or f) is each element in?', parts: [
    ['Sodium (Na)', 'Na', 's'], ['Chlorine (Cl)', 'Cl', 'p'], ['Iron (Fe)', 'Fe', 'd'], ['Calcium (Ca)', 'Ca', 's'], ['Neon (Ne)', 'Ne', 'p']].map(([label, , block]) => ({ label, type: 'txt', mode: 'name', accepts: [block, `${block} block`, `${block}-block`], show: block })) },
  { prompt: 'Identify the element found at each position on the periodic table (name or symbol).', parts: [
    ['Period 3, group 17', 'chlorine', 'Cl'], ['Period 4, group 1', 'potassium', 'K'], ['Period 2, group 14', 'carbon', 'C'], ['Period 5, group 18', 'xenon', 'Xe'], ['Period 4, group 12', 'zinc', 'Zn']].map(([label, name, sym]) => ({ label, type: 'txt', mode: 'name', accepts: [name, sym], show: name })) },
  { prompt: 'Classify each element as a metal, a nonmetal or a metalloid.', parts: [
    ['Silicon (Si)', 'metalloid'], ['Magnesium (Mg)', 'metal'], ['Bromine (Br)', 'nonmetal'], ['Germanium (Ge)', 'metalloid'], ['Copper (Cu)', 'metal']].map(([label, kind]) => ({ label, type: 'txt', mode: 'name', accepts: kind === 'metalloid' ? ['metalloid', 'semimetal'] : [kind], show: kind })) },
]
export const TABLE_FACTS = [ // checked against the position engine in the tests: [symbol, period, group, block]
  ['Na', 3, 1, 's'], ['Cl', 3, 17, 'p'], ['Fe', 4, 8, 'd'], ['Ca', 4, 2, 's'], ['Ne', 2, 18, 'p'], ['K', 4, 1, 's'], ['C', 2, 14, 'p'], ['Xe', 5, 18, 'p'], ['Zn', 4, 12, 'd'],
]
const table = (v, id, m) => multi(id, m.topic, TABLE[v].prompt, TABLE[v].parts, common(m, {
  steps: ['Periods are rows (across); groups are columns (down). Group 1 (without H) = alkali metals, 2 = alkaline earth metals, 3–12 = transition metals, 17 = halogens, 18 = noble gases.', 'Metals sit left of the stair-step line, nonmetals to the right, and the metalloids (B, Si, Ge, As, Sb, Te) along it. s block = groups 1–2, d block = groups 3–12, p block = groups 13–18.'],
}))

// ---------- Periodic trends (circle the larger one) ----------
export const TRENDS_DATA = [
  { trend: 'radius', pairs: [['K', 'Na'], ['S', 'Mg']] }, { trend: 'ionization', pairs: [['Na', 'Cl'], ['Ba', 'As']] },
  { trend: 'particle', pairs: [['Br', -1], ['Mg', 2]] }, { trend: 'electronegativity', pairs: [['O', 'S'], ['Li', 'Cs']] },
  { trend: 'ionization', pairs: [['F', 'Cl'], ['K', 'Ca']] }, { trend: 'radius', pairs: [['Sn', 'Se'], ['P', 'Na']] },
  { trend: 'electronegativity', pairs: [['Cl', 'I'], ['Na', 'P']] }, { trend: 'particle', pairs: [['S', -2], ['Al', 3]] },
  { trend: 'radius', pairs: [['Ba', 'Be'], ['Cl', 'Al']] }, { trend: 'ionization', pairs: [['Rb', 'Li'], ['Se', 'Sn']] },
]
const SUBTXT = { '-1': '⁻', '-2': '²⁻', '-3': '³⁻', 1: '⁺', 2: '²⁺', 3: '³⁺' }
const ionForms = (sym, q) => (q < 0 ? [`${sym}${sup(`${Math.abs(q) > 1 ? Math.abs(q) : ''}-`)}`, `${sym}${q}`, `${sym}${Math.abs(q) > 1 ? Math.abs(q) : ''}-`, `${sym}^${q}`] : [sym])
export function trendAnswer(item) {
  return item.pairs.map(([a, b]) => item.trend === 'particle'
    ? { label: `${a} or ${a}${SUBTXT[b]}`, ...ionSize(a, b), accepts: ionForms(a, b), mode: 'formula' }
    : { label: `${a} or ${b}`, ...compare(a, b, item.trend), accepts: [compare(a, b, item.trend).answer, elementOf(compare(a, b, item.trend).answer).name], mode: 'name' })
}
const TREND_WORDS = { radius: 'atom with the larger radius', ionization: 'atom with the larger first ionization energy', electronegativity: 'atom with the larger electronegativity', particle: 'particle with the larger radius' }
const trends = (v, id, m) => {
  const item = TRENDS_DATA[v], answers = trendAnswer(item)
  return multi(id, m.topic, `Circle the ${TREND_WORDS[item.trend]}. Type the one you choose for each pair (${answers.map(a => a.label).join('; ')}).`, answers.map((a, i) => ({ label: `${'ab'[i]}. ${a.label}`, type: 'txt', mode: a.mode, accepts: a.accepts, show: a.answer })), common(m, {
    hint: 'Radius grows down and to the LEFT; ionization energy and electronegativity grow up and to the RIGHT. Compare the period first.',
    steps: answers.map((a, i) => `${'ab'[i]}. ${a.answer}: ${a.why}`),
  }))
}

// ---------- Electron configurations ----------
export const LONGHAND_Z = [24, 17, 30, 29, 34]
export const SHORTHAND_Z = [51, 42, 32, 53, 47]
const longhand = (v, id, m) => {
  const Z = LONGHAND_Z[v], e = BY_Z(Z), text = configText(configOf(Z))
  return txt(id, m.topic, `Give the longhand electron configuration for ${e.name} (${e.symbol}), which has ${Z} electrons.`, [text], common(m, {
    mode: 'config', answer: text, hint: 'Fill the sublevels in energy order. The superscripts must add up to the number of electrons.',
    steps: ['Fill in order: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p…', text, `Check: the superscripts add up to ${Z}.`],
  }))
}
const shorthandItem = (v, id, m) => {
  const Z = SHORTHAND_Z[v], e = BY_Z(Z), text = shorthand(Z).text
  return txt(id, m.topic, `Give the shorthand (noble-gas) electron configuration for ${e.name} (${e.symbol}), which has ${Z} electrons.`, [text], common(m, {
    mode: 'config', answer: text, hint: 'Go up one period and all the way right for the noble gas, bracket it, then write what is left.',
    steps: ['Find the noble gas at the end of the PREVIOUS period and put it in brackets.', `Write everything left after it, including full d and f sublevels: ${text}`],
  }))
}

export const UNIT23 = { atomic, avgmass, nuclear, halflife, light, table, trends, longhand, shorthand: shorthandItem }
