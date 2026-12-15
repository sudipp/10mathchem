// Unit 1 · Measurement: 13 questions per format exam. Every answer is computed from the data with the class rules
// (sig figs, rounding half up, least precise place for + and −).
import { num, txt } from './build.js'
import { PREFIXES, metric } from '../measure.js'
import { fixed, sci, sigParts, sup } from '../sci.js'
import { clean, lastPlace, roundPlace, roundSF, sciAccepts, sfCount, sigAt } from './formatMath.js'

const PLACE = { '-5': 'hundred-thousandths', '-4': 'ten-thousandths', '-3': 'thousandths', '-2': 'hundredths', '-1': 'tenths', 0: 'ones', 1: 'tens', 2: 'hundreds', 3: 'thousands', 4: 'ten-thousands' }
const placeName = p => PLACE[p] ?? `10${sup(p)}s`
const tidy = x => String(Number(x.toPrecision(10)))
const common = (m, o) => ({ source: m.source, ...o })

// ---------- # of sig figs in a number ----------
export const SF_NUMBERS = ['0.0360', '9,200', '4.0050', '710,000', '0.00840', '5,006', '120.0', '0.0003', '33,000.', '0.1040']
function sfSteps(text) {
  const t = clean(text), point = t.includes('.')
  const digits = t.replace('.', ''), tail = digits.slice(digits.search(/[1-9]/))
  const counted = point ? tail : tail.replace(/0+$/, '')
  return [
    point ? 'There is a decimal point, so start at the first nonzero digit and count every digit after it (trailing zeros count).'
      : 'There is no decimal point, so start at the first nonzero digit and stop at the last nonzero digit (trailing zeros do not count).',
    `Leading zeros never count. Counted digits: ${counted.split('').join(' ')} → ${counted.length}.`,
  ]
}
const sfcount = (v, id, m) => {
  const s = SF_NUMBERS[v], n = sfCount(s)
  return num(id, m.topic, `How many significant figures are in ${s}?`, n, `${n} significant figures`, common(m, { exact: true, steps: sfSteps(s), hint: 'Is there a decimal point? Leading zeros never count.' }))
}

// ---------- Round a number to a given number of sig figs ----------
export const ROUNDS = [['0.0073861', 3], ['4,568,200', 2], ['28.4549', 4], ['0.0000926', 2], ['1,350,400', 3]]
const round = (v, id, m) => {
  const [s, sf] = ROUNDS[v], value = roundSF(Number(clean(s)), sf), shown = fixed(value, sf)
  const digits = clean(s).replace('.', '').replace(/^0+/, '')
  const dropped = Number(digits[sf] ?? 0)
  return num(id, m.topic, `Round ${s} to ${sf} significant figures.`, value, shown, common(m, {
    exact: true, hint: 'Look only at the first digit you drop: 5 or more rounds up, 4 or less leaves the last kept digit alone.',
    steps: [`Keep the first ${sf} significant figures: ${digits.slice(0, sf)}…`, `The first digit dropped is ${dropped}, so ${dropped >= 5 ? 'round the last kept digit up' : 'leave the last kept digit alone'}.`, `Put the zeros back so the size is right: ${shown}.`],
  }))
}

// ---------- Calculate using the rules of sig figs ----------
export const SF_CALCS = [
  ['0.0840', '÷', '0.21'], ['125.4', '+', '3.77'], ['6.20', '×', '0.043'], ['82.17', '−', '9.3'], ['1,450', '×', '0.026'],
  ['480', '+', '2,300'], ['3,400', '÷', '0.0250'], ['0.730', '−', '0.0482'], ['2.46', '÷', '0.0130'], ['1,200', '+', '75.4'],
]
export function sfCalc([a, op, b]) {
  const x = Number(clean(a)), y = Number(clean(b))
  if (op === '×' || op === '÷') {
    const raw = op === '×' ? x * y : x / y, sf = Math.min(sfCount(a), sfCount(b)), value = roundSF(raw, sf)
    return { raw, sf, value, answer: fixed(value, sf), steps: [
      `Multiplying or dividing → the answer has as many sig figs as the number with the fewest. ${a} has ${sfCount(a)}, ${b} has ${sfCount(b)}, so use ${sf}.`,
      `Calculator: ${tidy(raw)} → rounded to ${sf} sig figs = ${fixed(value, sf)}.`] }
  }
  const raw = op === '+' ? x + y : x - y, place = Math.max(lastPlace(a), lastPlace(b))
  const sf = sigAt(roundPlace(raw, place), place), value = roundSF(roundPlace(raw, place), sf)
  return { raw, place, sf, value, answer: fixed(value, sf), steps: [
    `Adding or subtracting → round to the LEAST precise place. ${a} is precise to the ${placeName(lastPlace(a))} place and ${b} to the ${placeName(lastPlace(b))} place, so round to the ${placeName(place)}.`,
    `Calculator: ${tidy(raw)} → rounded to the ${placeName(place)} = ${fixed(value, sf)}.`] }
}
const sfcalc = (v, id, m) => {
  const row = SF_CALCS[v], r = sfCalc(row), [a, op, b] = row
  const expr = op === '×' || op === '÷' ? `(${a}) ${op} (${b})` : `${a} ${op} ${b}`
  return num(id, m.topic, `Solve, using the rules of significant figures: ${expr}`, r.value, r.answer, common(m, { exact: true, steps: r.steps, hint: op === '×' || op === '÷' ? 'Count sig figs.' : 'Look at decimal places (or the last place that is not a placeholder zero).' }))
}

// ---------- Convert a number into or out of scientific notation ----------
export const SCI_CONV = [
  { dir: 'into', s: '36,200' }, { dir: 'out', mant: '4.05', exp: -3 }, { dir: 'into', s: '0.00000718' }, { dir: 'out', mant: '6.1', exp: 5 }, { dir: 'into', s: '0.0000300' },
]
const sciconv = (v, id, m) => {
  const row = SCI_CONV[v]
  if (row.dir === 'into') {
    const x = Number(clean(row.s)), sf = sfCount(row.s), { mant, exp } = sigParts(x, sf)
    return txt(id, m.topic, `Write ${row.s} in scientific notation.`, sciAccepts(mant, exp), common(m, {
      mode: 'formula', answer: `${mant} × 10${sup(exp)}`, hint: 'One nonzero digit in front of the decimal point; keep every significant digit.',
      steps: [`Move the decimal point until one nonzero digit is in front of it: ${mant}.`, `You moved it ${Math.abs(exp)} places ${exp > 0 ? 'left, so the exponent is positive' : 'right, so the exponent is negative'}.`, `${mant} × 10${sup(exp)} (type 3.62 x 10^4 or 3.62e4).`],
    }))
  }
  const value = Number(`${row.mant}e${row.exp}`), sf = sfCount(row.mant)
  return num(id, m.topic, `Write ${row.mant} × 10${sup(row.exp)} in standard (ordinary) form.`, value, fixed(value, sf), common(m, {
    exact: true, hint: 'A negative exponent makes a small number; a positive exponent makes a big one.',
    steps: [`The exponent is ${row.exp}, so move the decimal point ${Math.abs(row.exp)} places ${row.exp > 0 ? 'right' : 'left'}.`, `Fill the empty places with zeros: ${fixed(value, sf)}.`],
  }))
}

// ---------- Calculate with numbers in scientific notation ----------
export const SCI_CALCS = [
  [['3.2', 4], '×', ['2.5', -2]], [['4.5', 3], '+', ['3.2', 2]], [['9.6', -3], '÷', ['2.4', -6]], [['7.85', 5], '−', ['2.1', 4]], [['1.5', -3], '×', ['6.0', 8]],
  [['2.30', -4], '+', ['4.1', -5]], [['8.4', 7], '÷', ['3.0', -2]], [['5.6', -2], '−', ['3.4', -3]], [['4.2', -6], '×', ['5.5', 3]], [['6.02', 23], '+', ['3.1', 22]],
]
export function sciCalc([[ca, ea], op, [cb, eb]]) {
  const x = Number(`${ca}e${ea}`), y = Number(`${cb}e${eb}`)
  let raw, sf
  if (op === '×' || op === '÷') {
    raw = op === '×' ? x * y : x / y
    sf = Math.min(sfCount(ca), sfCount(cb))
    return { raw, sf, value: roundSF(raw, sf), steps: [
      `${op === '×' ? 'Multiply the coefficients and ADD the exponents' : 'Divide the coefficients and SUBTRACT the exponents'}: (${ca} ${op} ${cb}) × 10^(${ea} ${op === '×' ? '+' : '−'} ${eb}).`,
      `Sig figs: ${ca} has ${sfCount(ca)}, ${cb} has ${sfCount(cb)} → ${sf}. Renormalize so the coefficient is between 1 and 10.`] }
  }
  raw = op === '+' ? x + y : x - y
  const place = Math.max(ea + lastPlace(ca), eb + lastPlace(cb))
  sf = sigAt(roundPlace(raw, place), place)
  return { raw, sf, place, value: roundSF(roundPlace(raw, place), sf), steps: [
    `${op === '+' ? 'Add' : 'Subtract'}: first rewrite both numbers with the SAME power of ten, then ${op === '+' ? 'add' : 'subtract'} the coefficients and keep the power.`,
    `The answer can only be as precise as the less precise number: round to the 10${sup(place)} place (${sf} sig figs).`] }
}
const scicalc = (v, id, m) => {
  const row = SCI_CALCS[v], r = sciCalc(row)
  const term = ([c, e]) => `(${c} × 10${sup(e)})`
  const prompt = `Solve, and give the answer with the correct number of significant figures: ${term(row[0])} ${row[1]} ${term(row[2])}`
  return num(id, m.topic, prompt, r.value, sci(r.value, r.sf), common(m, { exact: true, steps: r.steps, hint: 'Type it as 4.8e3 or 4.8 x 10^3.' }))
}

// ---------- Metric conversion ----------
export const METRICS = [['4.5', 'milli', 'kilo', 'g'], ['0.0735', 'kilo', 'centi', 'm'], ['825', 'nano', 'base unit', 'm'], ['2.60', 'base unit', 'milli', 'L'], ['15.0', 'centi', 'micro', 'm']]
const WORD = { g: 'gram', m: 'meter', L: 'liter' }
const symOf = name => PREFIXES.find(p => p.name === name).sym
const unitWord = (prefix, base) => `${prefix === 'base unit' ? '' : prefix}${WORD[base]}s`
export const showValue = (x, sf) => (Math.abs(x) >= 1000 || Math.abs(x) < 0.01) ? sci(x, sf) : fixed(x, sf)
const metricItem = (v, id, m) => {
  const [s, from, to, base] = METRICS[v], r = metric(Number(s), symOf(from), symOf(to), base), sf = sfCount(s), value = roundSF(r.result, sf)
  return num(id, m.topic, `Convert ${s} ${unitWord(from, base)} to ${unitWord(to, base)}.`, value, `${showValue(value, sf)} ${symOf(to)}${base}`, common(m, {
    sf, rel: 0.005, hint: 'Use the prefix ladder: subtract the powers of ten (start − goal).',
    steps: [`Equality: ${r.factor}.`, `Start power − goal power = ${PREFIXES.find(p => p.name === from).power} − (${PREFIXES.find(p => p.name === to).power}) = ${r.shift}, so the decimal moves ${r.places} places ${r.direction}.`, `${s} ${symOf(from)}${base} = ${showValue(value, sf)} ${symOf(to)}${base}.`],
  }))
}

// ---------- Unit conversion (factor-label with the class equalities) ----------
export const UNITS = [
  { s: '65', from: 'mi/h', to: 'm/s', factors: [[1.609, 'km', 1, 'mi'], [1000, 'm', 1, 'km'], [1, 'h', 3600, 's']] },
  { s: '2.5', from: 'lb', to: 'g', factors: [[454, 'g', 1, 'lb']] },
  { s: '3.0', from: 'gal', to: 'mL', factors: [[3.78, 'L', 1, 'gal'], [1000, 'mL', 1, 'L']] },
  { s: '5.00', from: 'yd', to: 'm', factors: [[0.9144, 'm', 1, 'yd']] },
  { s: '14.0', from: 'oz (mass)', to: 'g', factors: [[1, 'lb', 16, 'oz'], [454, 'g', 1, 'lb']] },
]
const unitItem = (v, id, m) => {
  const u = UNITS[v], sf = sfCount(u.s)
  const raw = u.factors.reduce((acc, [tv, , bv]) => acc * tv / bv, Number(u.s)), value = roundSF(raw, sf)
  const line = u.factors.map(([tv, tu, bv, bu]) => `(${tv} ${tu} / ${bv} ${bu})`).join(' × ')
  return num(id, m.topic, `Convert ${u.s} ${u.from} to ${u.to}. Use the equalities on your conversions sheet.`, value, `${showValue(value, sf)} ${u.to}`, common(m, {
    sf, rel: 0.005, hint: 'Put the unit you want to get rid of on the bottom of each fraction so it cancels.',
    steps: [`${u.s} ${u.from} × ${line}`, `Cancel every unit except ${u.to}. Calculator: ${tidy(raw)}.`, `Round to ${sf} sig figs: ${showValue(value, sf)} ${u.to}.`],
  }))
}

// ---------- Density (the three review patterns, plus volume from mass) ----------
export const DENSITY = [
  { kind: 'mass', name: 'Lead', d: '11.3', V: '24.6' },
  { kind: 'displace', m: '42.7', V1: '50.0', V2: '68.3' },
  { kind: 'block', name: 'aluminum', m: '75.3', dims: ['2.0', '4.5', '3.1'] },
  { kind: 'volume', name: 'Mercury', d: '13.6', m: '85.0' },
  { kind: 'mass', name: 'Silver', d: '10.5', V: '38.5' },
  { kind: 'displace', m: '28.9', V1: '35.0', V2: '47.8' },
  { kind: 'block', name: 'marble', m: '156', dims: ['5.2', '3.0', '4.4'] },
  { kind: 'volume', name: 'Ethanol', d: '0.789', m: '45.0' },
  { kind: 'mass', name: 'Copper', d: '8.96', V: '3.25' },
  { kind: 'block', name: 'gold', m: '193', dims: ['2.0', '1.5', '3.3'] },
]
export function densityOf(row) {
  const n = s => Number(clean(s))
  if (row.kind === 'mass') {
    const sf = Math.min(sfCount(row.d), sfCount(row.V)), raw = n(row.d) * n(row.V)
    return { raw, sf, unit: 'g', prompt: `${row.name} has a density of ${row.d} g/cm³. Find the mass of a ${row.V} cm³ sample.`, steps: ['D = m / V, so m = D × V.', `m = (${row.d} g/cm³)(${row.V} cm³) = ${tidy(raw)} g.`, `Fewest sig figs = ${sf}.`] }
  }
  if (row.kind === 'volume') {
    const sf = Math.min(sfCount(row.d), sfCount(row.m)), raw = n(row.m) / n(row.d)
    return { raw, sf, unit: 'mL', prompt: `${row.name} has a density of ${row.d} g/mL. What volume does ${row.m} g of it occupy?`, steps: ['D = m / V, so V = m / D.', `V = (${row.m} g) / (${row.d} g/mL) = ${tidy(raw)} mL.`, `Fewest sig figs = ${sf}.`] }
  }
  if (row.kind === 'block') {
    const vol = row.dims.map(n).reduce((a, b) => a * b, 1), sf = Math.min(sfCount(row.m), ...row.dims.map(sfCount)), raw = n(row.m) / vol
    return { raw, sf, unit: 'g/cm³', prompt: `A ${row.m} gram block of ${row.name} measures ${row.dims[0]} cm × ${row.dims[1]} cm × ${row.dims[2]} cm. What is the density of the block?`,
      steps: [`Volume = length × width × height = ${row.dims.join(' × ')} = ${tidy(vol)} cm³.`, `D = m / V = (${row.m} g) / (${tidy(vol)} cm³) = ${tidy(raw)} g/cm³.`, `Fewest sig figs = ${sf}.`] }
  }
  const diff = n(row.V2) - n(row.V1), place = Math.max(lastPlace(row.V1), lastPlace(row.V2)), sfDiff = sigAt(diff, place)
  const sf = Math.min(sfCount(row.m), sfDiff), raw = n(row.m) / diff
  return { raw, sf, unit: 'g/mL', prompt: `A ${row.m} gram object is placed in ${row.V1} mL of water. The water level then rises to ${row.V2} mL. What is the density of the object?`,
    steps: [`Volume of the object = ${row.V2} − ${row.V1} = ${tidy(diff)} mL (${sfDiff} sig figs).`, `D = m / V = (${row.m} g) / (${tidy(diff)} mL) = ${tidy(raw)} g/mL.`, `Fewest sig figs = ${sf}.`] }
}
const density = (v, id, m) => {
  const r = densityOf(DENSITY[v]), value = roundSF(r.raw, r.sf)
  return num(id, m.topic, r.prompt, value, `${fixed(value, r.sf)} ${r.unit}`, common(m, { sf: r.sf, rel: 0.005, steps: r.steps, hint: 'D = m / V.' }))
}

// ---------- Percent error ----------
export const PERCENT = [
  { what: 'the boiling point of water', measured: '98.6', accepted: '100.0', unit: '°C' },
  { what: 'the volume of a pipet', measured: '21.6', accepted: '25.0', unit: 'mL' },
  { what: 'the density of ethanol', measured: '0.912', accepted: '0.789', unit: 'g/mL' },
  { what: 'the density of zinc', measured: '6.90', accepted: '7.14', unit: 'g/cm³' },
  { what: 'the density of water', measured: '0.953', accepted: '1.000', unit: 'g/mL' },
]
export function percentError({ measured, accepted }) {
  const diff = Math.abs(Number(measured) - Number(accepted)), place = Math.max(lastPlace(measured), lastPlace(accepted))
  const sf = Math.min(sigAt(diff, place), sfCount(accepted)), raw = diff / Number(accepted) * 100
  return { diff, sf, raw, value: roundSF(raw, sf) }
}
const percent = (v, id, m) => {
  const row = PERCENT[v], r = percentError(row)
  return num(id, m.topic, `In a lab, a student measured ${row.what} to be ${row.measured} ${row.unit}. Calculate the percent error if the accepted value is ${row.accepted} ${row.unit}.`, r.value, `${fixed(r.value, r.sf)}%`, common(m, {
    sf: r.sf, rel: 0.005, hint: 'Percent error = |measured − accepted| ÷ accepted × 100.',
    steps: [`|${row.measured} − ${row.accepted}| = ${tidy(r.diff)}.`, `${tidy(r.diff)} ÷ ${row.accepted} × 100 = ${tidy(r.raw)}%.`, `Round to ${r.sf} sig figs: ${fixed(r.value, r.sf)}%.`],
  }))
}

export const UNIT1 = { sfcount, round, sfcalc, sciconv, scicalc, metric: metricItem, unit: unitItem, density, percent }
