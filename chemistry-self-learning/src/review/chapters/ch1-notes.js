// Chapter 1 notes: Measurement & reference sheets. Plain data built with ../build.js.
// Worked examples are generated from the same helpers the practice items use, so the numbers cannot drift.
import { p, list, table, rule, trap, tip, steps, example, beyond, section } from '../build.js'
import { PREFIXES, chain, metric, temperature } from '../../measure.js'
import { fixed, sci, sigParts, sup } from '../../sci.js'

// ---------- shared helpers (also used by ch1-items.js) ----------
const minus = s => String(s).replace(/^-/, '−')
// A number as it would be printed in a factor: 10⁹ for big powers of ten, plain digits otherwise.
export const n = x => (x >= 1e15 || (x > 0 && x < 1e-3) ? trim(x) : x >= 1e4 && Number.isInteger(Math.log10(x)) ? `10${sup(Math.log10(x))}` : String(x))
const one = (u, x) => (x === 1 ? { days: 'day', molecules: 'molecule' }[u] ?? u : u)
export const fac = ([tv, tu, bv, bu]) => `(${n(tv)} ${one(tu, tv)} / ${n(bv)} ${one(bu, bv)})`
const joinAnd = a => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`)
// An intermediate (unrounded) value for the work lines.
export function trim(x) {
  const ax = Math.abs(x)
  if (ax !== 0 && (ax < 1e-3 || ax >= 1e15)) {
    const [m, e] = x.toExponential(8).split('e')
    return minus(`${m.replace(/\.?0+$/, '')} × 10${sup(Number(e))}`)
  }
  const v = +x.toPrecision(10)
  return minus(Math.abs(v) >= 1e4 ? v.toLocaleString('en-US', { maximumFractionDigits: 8 }) : String(v))
}
// Final answer text with `sf` significant figures: plain decimal when that is unambiguous, otherwise scientific notation.
export function fit(x, sf) {
  const { exp } = sigParts(x, sf)
  return minus(exp >= sf || exp < -3 ? sci(x, sf) : fixed(x, sf))
}
export const unitOf = (sym, base) => `${sym}${base}`.replace('μ', 'µ')

// Factor-label conversion: returns the value, the formatted answer and the worked lines.
// vs = the given number exactly as written (keeps trailing zeros), factors = [[top, topUnit, bottom, bottomUnit], ...]
export function convert(vs, v, unit, factors, sf, o = {}) {
  const c = chain(v, unit, factors)
  const goal = o.goal ?? c.unit
  const answerNum = o.exact ? trim(c.result) : o.sci ? minus(sci(c.result, sf)) : fit(c.result, sf)
  const answer = `${answerNum} ${goal}`
  const eqs = factors.map(([tv, tu, bv, bu]) => `${n(bv)} ${one(bu, bv)} = ${n(tv)} ${one(tu, tv)}`).join(' · ')
  const cancelList = [...new Set(factors.map(f => f[3]))]
  const cancels = o.cancel ?? joinAnd(cancelList)
  const verb = o.cancel || cancelList.length > 1 ? 'cancel' : 'cancels'
  const arithmetic = [vs, ...factors.flatMap(([tv, , bv]) => [tv !== 1 && `× ${n(tv)}`, bv !== 1 && `÷ ${n(bv)}`])].filter(Boolean).join(' ')
  const lines = [
    `Given ${vs} ${unit}; the goal is ${goal}. Equalities used: ${eqs}.`,
    `Set up so each unwanted unit sits on the bottom: ${vs} ${unit}${factors.map(f => ` × ${fac(f)}`).join('')}.`,
    `${cancels} ${verb}, leaving ${goal}.`,
    `Multiply and divide: ${arithmetic} = ${trim(c.result)} ${goal}.`,
    o.exact ? `Counted or defined numbers are exact, so nothing limits the answer: ${answer}.`
      : `Round only now. ${o.why ?? `${vs} has ${sf} significant figures and the conversion factors are treated as exact`}, so keep ${sf}: ${answer}.`,
  ]
  return { value: c.result, answer, lines, answerNum }
}

// Metric prefix ↔ prefix conversion by subtracting exponents. `from`/`to` use measure.js symbols ('μ' for micro, '' for base).
export function metricConvert(vs, v, from, to, base, sf) {
  const m = metric(v, from, to, base)
  const f = PREFIXES.find(x => x.sym === from), t = PREFIXES.find(x => x.sym === to)
  const big = f.power > t.power ? f : t, small = f.power > t.power ? t : f
  const places = Math.abs(m.shift)
  const answer = `${fit(m.result, sf)} ${unitOf(to, base)}`
  const lines = [
    `Powers of ten: ${f.name} = 10${sup(f.power)} and ${t.name} = 10${sup(t.power)}, so shift = (${minus(f.power)}) − (${minus(t.power)}) = ${m.shift > 0 ? '+' : ''}${minus(m.shift)}.`,
    `Equality with the 1 on the bigger unit: 1 ${unitOf(big.sym, base)} = ${n(10 ** places)} ${unitOf(small.sym, base)}.`,
    `${m.shift > 0 ? `${unitOf(to, base)} is the smaller unit, so the number gets bigger: decimal ${places} place${places > 1 ? 's' : ''} to the right (× ${n(10 ** places)})`
      : `${unitOf(to, base)} is the bigger unit, so the number gets smaller: decimal ${places} place${places > 1 ? 's' : ''} to the left (÷ ${n(10 ** places)})`}.`,
    `Prefix equalities are exact, so the answer keeps the ${sf} significant figures of ${vs}: ${vs} ${unitOf(from, base)} = ${answer}.`,
  ]
  return { value: m.result, answer, lines, shift: m.shift, from: f, to: t }
}

// Temperature conversion with the class formulas (K = °C + 273). Returns value, answer and worked lines.
export function tempConvert(vs, v, from, to, sf) {
  const t = temperature(v, from, to)
  const lbl = u => (u === 'K' ? 'K' : `°${u}`)
  const answer = `${fit(t.result, sf)} ${lbl(to)}`
  const lines = []
  if (from === 'F') lines.push(`°C = (°F − 32) × 5/9 = (${vs} − 32) × 5/9 = ${trim(v - 32)} × 5/9 = ${trim(t.celsius)} °C.`)
  if (from === 'K') lines.push(`°C = K − 273 = ${vs} − 273 = ${trim(t.celsius)} °C.`)
  if (from === 'C') lines.push(`Start in Celsius: ${vs} °C.`)
  const cs = from === 'C' ? vs : trim(t.celsius)
  if (to === 'K') lines.push(`K = °C + 273 = ${cs} + 273 = ${trim(t.result)} K (no degree sign on kelvin).`)
  if (to === 'F') lines.push(`°F = (°C × 9/5) + 32 = (${cs} × 9/5) + 32 = ${trim(t.celsius * 9 / 5)} + 32 = ${trim(t.result)} °F.`)
  lines.push(`Round to ${sf} significant figures: ${answer}.`)
  return { value: t.result, answer, lines, celsius: t.celsius }
}

// Example block built from a factor-label chain.
const ex = (q, vs, v, unit, factors, sf, o) => { const r = convert(vs, v, unit, factors, sf, o); return example(q, r.lines, r.answer) }
const exMetric = (q, vs, v, from, to, base, sf) => { const r = metricConvert(vs, v, from, to, base, sf); return example(q, r.lines, r.answer) }
const exTemp = (q, vs, v, from, to, sf) => { const r = tempConvert(vs, v, from, to, sf); return example(q, r.lines, r.answer) }

// ---------- 1. Prefix ladder ----------
const PREFIX_ROWS = [
  ['mega', 'M', '10⁶', '1,000,000', '1 Mg = 1,000,000 g = 10⁶ g'],
  ['kilo', 'k', '10³', '1,000', '1 kg = 1000 g = 10³ g'],
  ['base unit (L, m, g or s)', '—', '10⁰', '1', '1 g = 1 g'],
  ['deci', 'd', '10⁻¹', '0.1', '10 dg = 1 g, so 1 g = 10¹ dg'],
  ['centi', 'c', '10⁻²', '0.01', '100 cg = 1 g, so 1 g = 10² cg'],
  ['milli', 'm', '10⁻³', '0.001', '1000 mg = 1 g, so 1 g = 10³ mg'],
  ['micro', 'µ', '10⁻⁶', '0.000001', '1,000,000 µg = 1 g, so 1 g = 10⁶ µg'],
  ['nano', 'n', '10⁻⁹', '0.000000001', '1,000,000,000 ng = 1 g, so 1 g = 10⁹ ng'],
  ['pico', 'p', '10⁻¹²', '0.000000000001', '10¹² pg = 1 g'],
]

const s1 = section('c1-prefixes', 'The metric prefix ladder', 1, [
  p('Every metric unit is a **base unit** (gram g, liter L, meter m, second s) with an optional **prefix** stuck on the front. A prefix is just a nickname for a **power of ten**: “kilo” means 10³ = 1000, so one kilogram is 1000 grams. Because every step is a power of ten, converting inside the metric system never needs awkward numbers, only a moved decimal point. This is the first table on your teacher’s “Chemistry Conversions and Constants” sheet, and the same powers of ten return in Chapter 2 (wavelengths in nanometers) and Chapter 5 (kilojoules).'),
  table('Metric prefixes (class sheet)', ['Prefix', 'Symbol', 'Power of 10', 'Decimal form', 'Examples from the sheet'], PREFIX_ROWS,
    'Positive power: the prefixed unit is BIGGER than the base unit. Negative power: it is SMALLER.'),
  rule('Read a prefix as “how many base units are in ONE of me”', '1 kilo-unit = 10³ base units. 1 milli-unit = 10⁻³ base units (a thousandth of one). A positive exponent means the prefixed unit is bigger than the base unit; a negative exponent means it is smaller. The decimal column and the exponent column say the same thing: 10⁻³ = 0.001.'),
  p('**Look for the pattern.** From mega down to pico the exponents go 6, 3, 0, −3, −6, −9, −12. Almost every step is a jump of **1000** (three powers of ten). The only “odd” prefixes are **deci** (10⁻¹) and **centi** (10⁻²), which squeeze in between the base unit and milli. If you remember that M, k, base, m, µ, n, p are spaced by 3, you only have to remember deci = 1 and centi = 2.'),
  list([
    'M → k → base → m → µ → n → p: each neighbor is 10³ = 1000 apart (M to k is 3, k to base is 3, base to m is 3, m to µ is 3, µ to n is 3, n to p is 3).',
    'deci d = 10⁻¹ (tenths) and centi c = 10⁻² (hundredths) are the “in-between” prefixes. Think “cent” = 100 cents in a dollar.',
    'Capital and lowercase letters mean different things: **M** = mega (10⁶) but **m** = milli (10⁻³). 1 Mg and 1 mg differ by a factor of 10⁹.',
    'The symbol for micro is the Greek letter µ (mu). It looks like a small “u”: µg is “microgram”.',
  ]),
  tip('Mnemonic for the order big → small: “**M**ighty **K**ings **B**ring **D**elicious **C**hocolate **M**ilk, **M**y **N**ew **P**izza” = Mega, Kilo, Base, Deci, Centi, Milli, Micro, Nano, Pico. Say it once, then write the exponents under each word: 6, 3, 0, −1, −2, −3, −6, −9, −12.'),
  example('Write the two equalities that link micrograms and grams. Put the 1 on the bigger unit, and say which unit is bigger.', [
    'Micro is 10⁻⁶, so one microgram is a millionth of a gram: a gram is the bigger unit.',
    'Put the 1 on the bigger unit: 1 g = 10⁶ µg. The sheet writes it both ways: 1 g = 10⁶ µg and 1,000,000 µg = 1 g.',
    'Turn it into the two fractions used for conversions: (10⁶ µg / 1 g) or (1 g / 10⁶ µg). Both equal 1.',
  ], '1 g = 10⁶ µg = 1,000,000 µg; the gram is bigger.'),
  example('Which is the larger length, 1 nm or 1 pm, and how many of the smaller one fit in the larger one?', [
    'Nano is 10⁻⁹ and pico is 10⁻¹². The less negative exponent (−9) is the bigger unit, so 1 nm is bigger.',
    'The exponents differ by (−9) − (−12) = 3, so 1 nm = 10³ pm.',
  ], '1 nm is bigger: 1 nm = 10³ pm = 1000 pm.'),
  trap([
    'Mixing up m and M: 1 Mg is a million grams, 1 mg is a thousandth of a gram. Capital M is mega.',
    'Mixing up milli and micro: milli (10⁻³) is 1000 times bigger than micro (10⁻⁶). The three jumps of 10³ are milli → micro → nano.',
    'Writing the 1 on the smaller unit: “1 mg = 1000 g” is backwards. A milligram is tiny, so 1 g = 1000 mg. The bigger unit gets the 1.',
    'Reading deci and centi as 10 and 100. Their powers are 10⁻¹ and 10⁻² (a tenth and a hundredth); the whole-number equalities 10 dg = 1 g and 100 cg = 1 g are the same fact turned around.',
  ]),
  beyond('Prefixes that are not on your sheet', 'Real science uses more prefixes: giga (G, 10⁹), tera (T, 10¹²), hecto (h, 10²), deka (da, 10¹) and femto (f, 10⁻¹⁵). You will meet gigahertz (GHz) and megahertz (MHz) as frequencies in Chapter 2. They work exactly the same way: 1 GHz = 10⁹ Hz. If a problem uses a prefix that is not on your sheet, it will normally give you the power of ten.'),
])

// ---------- 2. Moving the decimal ----------
const LADDER_ROWS = [
  ['k', '', 'm'], ['', 'm', 'g'], ['m', '', 'g'], ['μ', '', 'g'], ['n', '', 'm'],
  ['M', 'k', 'g'], ['μ', 'n', 'g'], ['c', 'm', 'm'], ['p', 'n', 'm'], ['k', 'm', 'm'],
].map(([from, to, base]) => {
  const m = metric(1, from, to, base)
  const f = PREFIXES.find(x => x.sym === from), t = PREFIXES.find(x => x.sym === to)
  const places = Math.abs(m.shift)
  return [`${unitOf(from, base)} → ${unitOf(to, base)}`, `10${sup(f.power)} → 10${sup(t.power)}`, `${m.shift > 0 ? '+' : '−'}${places}`,
    `${places} place${places > 1 ? 's' : ''} ${m.shift > 0 ? 'right' : 'left'}`, m.shift > 0 ? 'bigger' : 'smaller']
})

const s2 = section('c1-decimal', 'Moving the decimal: which way and how far', 1, [
  p('Converting between two metric units is the easiest conversion in chemistry because it is only a **decimal move**. Two questions decide everything: **which way** does the decimal go, and **how far** does it move? The answer to “how far” comes from subtracting exponents; the answer to “which way” comes from one sentence you should be able to say in your sleep.'),
  rule('Smaller unit → bigger number', 'If you switch to a SMALLER unit you need MORE of them, so the number gets BIGGER (decimal moves right). If you switch to a BIGGER unit you need FEWER of them, so the number gets SMALLER (decimal moves left). Walking 2 km is the same trip as walking 2000 m: the unit got 1000 times smaller, so the number got 1000 times bigger. The measurement itself did not change, only how it is written.'),
  steps('The ladder method (works for any two prefixes, even when you skip the base unit)', [
    'Write the power of ten for the unit you START with and the unit you WANT. The base unit is 10⁰.',
    'Subtract: shift = (start power) − (goal power). The size of the shift is how many places to move; the sign tells you the direction.',
    'Positive shift: the goal unit is smaller, the number gets bigger, so the decimal moves RIGHT (multiply by 10 to that power). Negative shift: the decimal moves LEFT (divide).',
    'Sanity-check with “smaller unit → bigger number”. If your answer went the wrong way, flip it.',
    'Keep the same number of significant figures you started with. Prefix equalities are exact, so they never limit the answer.',
    'Write the unit, and use scientific notation if the answer is tiny or huge, or if zeros would make the sig figs unclear.',
  ]),
  table('Direction cheat table (computed from the ladder)', ['Convert', 'Powers of ten', 'Shift', 'Decimal moves', 'Number gets'], LADDER_ROWS,
    'Shift = start power − goal power. Notice µ → n and m → µ are both +3: going to a smaller prefix always makes the number bigger.'),
  exMetric('Convert 2.5 km to meters.', '2.5', 2.5, 'k', '', 'm', 2),
  exMetric('Convert 434 nm to meters (this is a visible-light wavelength you will use in Chapter 2).', '434', 434, 'n', '', 'm', 3),
  exMetric('Convert 6.0 µg to ng. (Go straight from micro to nano — you do not have to stop at grams.)', '6.0', 6.0, 'μ', 'n', 'g', 2),
  exMetric('Convert 0.75 Mg to kg.', '0.75', 0.75, 'M', 'k', 'g', 2),
  p('**Why the answer to 6.0 µg → ng is written in scientific notation.** The value is 6000 ng, but “6000” has only one significant figure by the counting rules (trailing zeros with no decimal point do not count). Writing 6.0 × 10³ ng shows that both digits are real. You will see the same issue in the significant-figure and scientific-notation sections below.'),
  trap([
    'Going the wrong way: turning 425 mg into 425,000 g. Grams are bigger than milligrams, so the number must shrink: 0.425 g.',
    'Counting places by eye. µ is 6 places from the base unit (not 3), n is 9 and p is 12. Subtract exponents instead of counting digits.',
    'Counting zeros in tiny numbers: 4.34 × 10⁻⁷ m is 0.000000434 m (six zeros after the decimal point, then 434). Keep scientific notation unless you are asked for standard form.',
    'Losing a meaningful zero: 425 mg is 0.425 g, and 450. mg is 0.450 g (the trailing zero stays, because the decimal point made it significant).',
    'Forgetting that deci and centi are only 1 and 2 places: 1 g = 10 dg = 100 cg, not 1000.',
  ]),
  beyond('Why metric conversions are “free” of sig-fig loss', 'The prefixes are defined, not measured: kilo is exactly 1000 by definition, nano is exactly 10⁻⁹ by definition. A defined value has unlimited precision, so it can never be the “weakest link” in a calculation. Only the measured number (2.5 km, 434 nm) controls how many significant figures the answer has.'),
])

// ---------- 3. Factor-label and the class equalities ----------
const EQUALITY_ROWS = [
  ['Mass', '16 oz = 1 lb', 'ounces (mass) ↔ pounds'],
  ['Mass', '1 kg = 2.2 lb', 'kilograms ↔ pounds'],
  ['Mass', '454 g = 1 lb', 'grams ↔ pounds'],
  ['Mass', '1 ton = 2000 lb', 'tons ↔ pounds'],
  ['Volume', '1 L = 1.0567 qt', 'liters ↔ quarts'],
  ['Volume', '1 mL = 1 cm³', 'milliliters ↔ cubic centimeters (same size)'],
  ['Volume', '1 gal = 3.78 L', 'gallons ↔ liters'],
  ['Volume', '1 gal = 4 qt = 128 oz', 'gallons ↔ quarts ↔ fluid ounces'],
  ['Volume', '1 qt = 2 pt = 32 oz', 'quarts ↔ pints ↔ fluid ounces'],
  ['Volume', '1 pt = 2 cups = 16 oz', 'pints ↔ cups ↔ fluid ounces'],
  ['Length', '1 in = 2.54 cm', 'inches ↔ centimeters'],
  ['Length', '1 mi = 5280 ft = 1.609 km', 'miles ↔ feet ↔ kilometers'],
  ['Length', '1 yd = 3 ft = 36 in = 0.9144 m', 'yards ↔ feet ↔ inches ↔ meters'],
  ['Length', '1 m = 39.37 in = 3.281 ft = 1.094 yd', 'meters ↔ inches ↔ feet ↔ yards'],
  ['Length', '1 km = 1094 yd = 0.6215 mi', 'kilometers ↔ yards ↔ miles'],
  ['Time', '1 yr = 365 d = 12 mo = 52 wk', 'years ↔ days ↔ months ↔ weeks'],
  ['Time', '1 d = 24 h', 'days ↔ hours'],
  ['Time', '1 h = 60 min', 'hours ↔ minutes'],
  ['Time', '1 min = 60 s', 'minutes ↔ seconds'],
  ['Pressure', '1 atm = 760 torr = 760 mm Hg = 101.325 kPa = 14.7 psi', 'atmospheres ↔ torr ↔ mm Hg ↔ kilopascals ↔ psi'],
  ['Energy', '1 cal = 4.184 J', 'calories ↔ joules'],
  ['Density', 'Water: 1 g/mL = 1 g/cm³', 'grams of water ↔ milliliters (or cm³) of water'],
]

const s3 = section('c1-factor-label', 'Factor-label (dimensional analysis) and the class equalities', 1, [
  p('A **conversion factor** is a fraction built from an equality. Because the top and bottom describe the **same amount** in different units, the fraction equals 1, and multiplying by 1 changes how an amount is written without changing the amount. Chemists call this **factor-label** or **dimensional analysis**: you treat units like algebra symbols that can cancel, and the units tell you whether you set the problem up correctly. It is the single most useful skill in this chapter, and it is how almost every later calculation (wavelength, moles, heat) is cleaned up.'),
  rule('Every equality gives two factors', '1 in = 2.54 cm can be written (2.54 cm / 1 in) or (1 in / 2.54 cm). Both equal 1. Choose the version with the unit you want to get RID OF on the bottom (so it cancels) and the unit you WANT on top.'),
  steps('Factor-label method', [
    'Write the given quantity with its unit, and write the unit you are being asked for (the goal).',
    'Find an equality on your sheet that connects the two units. If there is no direct one, plan a chain through a “bridge” unit.',
    'Write the factor so the unit you want to cancel is on the BOTTOM and the unit you want is on the TOP.',
    'Cross out the cancelled units and check that only the goal unit remains.',
    'Multiply everything on top, divide by everything on the bottom, and round once, at the end, using the sig-fig rules.',
  ]),
  table('Class equalities (every equality on your Conversions and Constants sheet)', ['Quantity', 'Equality on the sheet', 'It connects'], EQUALITY_ROWS,
    'A multi-way equality such as 1 yd = 3 ft = 36 in = 0.9144 m holds several two-way equalities at once: 1 yd = 3 ft, 1 yd = 36 in, 1 yd = 0.9144 m, and 3 ft = 36 in.'),
  p('**Equalities hiding inside the sheet.** You are allowed to combine the printed equalities. From 3 ft = 36 in you get **1 ft = 12 in**. From 1 gal = 4 qt and 1 qt = 2 pt you get 1 gal = 8 pt. From 1 pt = 2 cups = 16 oz you get 1 cup = 8 oz. From the prefix table you get 1 kg = 1000 g and 1 L = 1000 mL. These derived equalities are exact in the same way the printed ones are.'),
  ex('A student buys 2.00 gal of water. How many liters is that?', '2.00', 2.00, 'gal', [[3.78, 'L', 1, 'gal']], 3),
  ex('A ribbon is 30.0 cm long. How many inches is that? (Notice the factor is flipped compared with inches → cm.)', '30.0', 30.0, 'cm', [[1, 'in', 2.54, 'cm']], 3),
  ex('A 6.20 mile run is how many kilometers?', '6.20', 6.20, 'mi', [[1.609, 'km', 1, 'mi']], 3),
  ex('A sports bottle holds 750. mL. How many quarts is that? (There is no mL ↔ qt equality, so go mL → L → qt.)', '750.', 750, 'mL', [[1, 'L', 1000, 'mL'], [1.0567, 'qt', 1, 'L']], 3),
  p('**Which orientation?** Do not guess; look at the unit that is already in your answer so far. If you currently have “cm” and want to get rid of it, “cm” must be on the bottom of the next fraction. The correct factor is whichever one makes a unit cancel diagonally. If nothing cancels, flip the fraction.'),
  trap([
    'Flipping the factor: 30.0 cm × (2.54 cm / 1 in) = 76.2 cm²/in, which is not inches. The “cm” did not cancel. Flip it.',
    'Leaving units off. A bare number cannot cancel. Write every unit in every step, in every factor.',
    'Two different “ounces”: on your sheet 16 oz = 1 lb is a MASS ounce, but 1 qt = 32 oz and 1 gal = 128 oz are VOLUME (fluid) ounces. They are different units; never convert between them.',
    'Using the wrong member of a multi-way equality: 1 mi = 5280 ft = 1.609 km. If you need miles → kilometers use 1.609 km, not 5280.',
    'Treating a sheet equality like a measurement and rounding the answer to 2 sig figs because “2.2” has two digits. In class work the equalities are exact; the measured number sets the sig figs (see the sig-fig section).',
    'Cancelling numbers instead of units. Only identical units cancel; the numbers always get multiplied or divided.',
  ]),
  beyond('Where do the odd-looking sheet values come from?', 'Some equalities are exact definitions: 1 in = 2.54 cm exactly, 1 yd = 0.9144 m exactly, and 1 cal = 4.184 J exactly. Others are rounded measurements: 1 kg = 2.2 lb is really 2.2046 lb and 1 gal = 3.78 L is really 3.785 L. Your sheet’s values are the ones to use on class problems. That is also why two correct-looking routes can differ slightly in the last digit (for example 454 g = 1 lb versus 1 kg = 2.2 lb).'),
])

// ---------- 4. Multi-step chains and rate units ----------
const CHAIN_ROWS = [
  ['days → seconds', 'd → h → min → s', '24 h/d · 60 min/h · 60 s/min'],
  ['years → seconds', 'yr → d → h → min → s', '365 d/yr · 24 h/d · 60 min/h · 60 s/min'],
  ['inches → meters', 'in → cm → m', '2.54 cm/in · 1 m/100 cm'],
  ['feet → centimeters', 'ft → in → cm', '12 in/ft (from 3 ft = 36 in) · 2.54 cm/in'],
  ['miles → meters', 'mi → km → m', '1.609 km/mi · 1000 m/km'],
  ['gallons → liters', 'direct', '3.78 L/gal (the long way, 4 qt/gal then 1 L/1.0567 qt, gives about 3.785 L)'],
  ['gallons → milliliters', 'gal → L → mL', '3.78 L/gal · 1000 mL/L'],
  ['liters → fluid ounces', 'L → qt → oz', '1.0567 qt/L · 32 oz/qt'],
  ['pounds → kilograms', 'direct, or lb → g → kg', '1 kg/2.2 lb, or 454 g/lb · 1 kg/1000 g'],
  ['atm → torr, kPa or psi', 'direct', '760 torr/atm · 101.325 kPa/atm · 14.7 psi/atm'],
  ['torr → kPa', 'torr → atm → kPa', '1 atm/760 torr · 101.325 kPa/atm'],
]

const lbA = convert('150.', 150, 'lb', [[1, 'kg', 2.2, 'lb']], 3)
const lbB = convert('150.', 150, 'lb', [[454, 'g', 1, 'lb'], [1, 'kg', 1000, 'g']], 3)
const atmT = convert('3.00', 3.00, 'atm', [[760, 'torr', 1, 'atm']], 3)
const atmK = convert('3.00', 3.00, 'atm', [[101.325, 'kPa', 1, 'atm']], 3)
const atmP = convert('3.00', 3.00, 'atm', [[14.7, 'psi', 1, 'atm']], 3)

const s4 = section('c1-chains', 'Multi-step chains and rate (derived) units', 1, [
  p('Often your sheet has no single equality for the conversion you need. Then you **chain** factors, going from the start unit to the goal unit through one or more “bridge” units, the way you go from one city to another through connecting roads. Each hop uses one equality, and each hop cancels one unit. A chain is not harder than a single factor; it is just several of the same step written on one line.'),
  steps('Chain recipe', [
    'Write the start and the goal on one line. Draw the road map: list the units you must pass through (for example d → h → min → s).',
    'Check every hop against an equality on your sheet (or one derived from it, like 1 ft = 12 in).',
    'Write each factor with the unit you are cancelling on the bottom and the next unit on the top.',
    'Cross out the paired units diagonally. Only the goal unit should remain.',
    'Multiply and divide everything in one pass on the calculator. Do not round between steps.',
    'Round once at the end to the sig figs of the measured number.',
  ]),
  table('Common routes (all from the class sheet)', ['Conversion', 'Route', 'Factors'], CHAIN_ROWS,
    'When there is a direct equality, use it: fewer factors means fewer places to slip.'),
  ex('How many seconds are in 2.50 days?', '2.50', 2.50, 'days', [[24, 'h', 1, 'days'], [60, 'min', 1, 'h'], [60, 's', 1, 'min']], 3),
  ex('Convert 12.0 in to meters.', '12.0', 12.0, 'in', [[2.54, 'cm', 1, 'in'], [1, 'm', 100, 'cm']], 3),
  example('A person has a mass of 150. lb. What is the mass in kilograms? (Do it two ways: with 1 kg = 2.2 lb, and with 454 g = 1 lb.)', [
    `Route 1, direct: 150. lb × (1 kg / 2.2 lb) = ${trim(lbA.value)} kg → ${lbA.answer}.`,
    `Route 2, through grams: 150. lb × (454 g / 1 lb) × (1 kg / 1000 g) = ${trim(lbB.value)} kg → ${lbB.answer}.`,
    'The two answers differ in the last digit because 2.2 and 454 are both rounded values. Both are correct; pick one route and show it.',
  ], `${lbA.answer} (route 1) or ${lbB.answer} (route 2)`),
  example('Convert 3.00 atm into torr, kPa and psi using the pressure equality.', [
    'Sheet: 1 atm = 760 torr = 760 mm Hg = 101.325 kPa = 14.7 psi. Every unit is connected to the atm, so one factor each.',
    `torr: 3.00 atm × (760 torr / 1 atm) = ${trim(atmT.value)} torr → ${atmT.answer}.`,
    `kPa: 3.00 atm × (101.325 kPa / 1 atm) = ${trim(atmK.value)} kPa → ${atmK.answer}.`,
    `psi: 3.00 atm × (14.7 psi / 1 atm) = ${trim(atmP.value)} psi → ${atmP.answer}.`,
  ], `${atmT.answer} = ${atmK.answer} = ${atmP.answer}`),
  ex('A barometer reads 735 torr. What is the pressure in kPa? (There is no torr ↔ kPa equality; go through atm.)', '735', 735, 'torr', [[1, 'atm', 760, 'torr'], [101.325, 'kPa', 1, 'atm']], 3),
  p('**Rates (derived units) have two units, so convert both.** “Miles per hour” is mi/h: a distance on top and a time on the bottom. To change mi/h into m/s you convert the distance (mi → km → m) **and** the time (h → s). To cancel the “h” in the denominator of the given, the next factor needs “h” on the **top**: (1 h / 3600 s). The same idea applies to g/mL, J/g·°C and L/min.'),
  ex('A car travels at 55 mi/h. How fast is that in m/s?', '55', 55, 'mi/h', [[1.609, 'km', 1, 'mi'], [1000, 'm', 1, 'km'], [1, 'h', 3600, 's']], 2, { goal: 'm/s', cancel: 'mi, km and h' }),
  ex('The speed of light is 3.00 × 10⁸ m/s. Express it in km/h.', '3.00 × 10⁸', 3.00e8, 'm/s', [[1, 'km', 1000, 'm'], [3600, 's', 1, 'h']], 3, { goal: 'km/h', cancel: 'm and s' }),
  trap([
    'Rounding in the middle of a chain. Writing 24.6 for 24.58 and then continuing pushes errors into the last digit. Keep the calculator’s digits until the end.',
    'Converting only half of a rate (mi/h → m/h is only half the job; you still have to turn hours into seconds).',
    'Putting “h” on the wrong side. To turn “per hour” into “per second” use (1 h / 3600 s). Using (3600 s / 1 h) leaves mixed units and the numbers are off by a factor of 3600².',
    'Skipping a hop: days → seconds needs three factors (24, 60, 60), not two.',
    'Mixing two routes in one problem (2.2 for one step, 454 for another). Pick one route and use it all the way.',
    'Using a long chain when a direct equality exists (for example gal → qt → L when 1 gal = 3.78 L is printed). Each extra factor is one more chance for a slip.',
  ]),
  tip('Draw the road map before you write any numbers. Write the units only: gal → L → mL. If you cannot name an equality for each arrow, you are missing a bridge. Once the units cancel on paper, the numbers almost always fall into place.'),
  beyond('Why units are worth the trouble', 'In 1999 NASA’s Mars Climate Orbiter was lost because one team’s software reported thruster impulse in pound-force seconds while the navigation team assumed newton-seconds. Nobody carried the units through the calculation. Tracking units is not busywork; it is how scientists catch mistakes that the numbers alone cannot show.'),
])

// ---------- 5. Area and volume ----------
const len = (lenFrom, lenTo, factor, shown) => [`1 ${lenFrom} = ${shown ?? factor} ${lenTo}`, `1 ${lenFrom}² = ${n(factor ** 2)} ${lenTo}²`, `1 ${lenFrom}³ = ${n(factor ** 3)} ${lenTo}³`]
const AREA_ROWS = [
  len('m', 'cm', 100),
  len('cm', 'mm', 10),
  len('km', 'm', 1000),
  [`1 in = 2.54 cm`, `1 in² = ${+(2.54 ** 2).toFixed(4)} cm²`, `1 in³ = ${+(2.54 ** 3).toFixed(3)} cm³`],
  len('ft', 'in', 12),
]
const sqA = 2.50 * 100 ** 2
const cubeM = convert('1.00', 1.00, 'm³', [[1e6, 'cm³', 1, 'm³'], [1, 'mL', 1, 'cm³'], [1, 'L', 1000, 'mL']], 3)
const inch3 = convert('1.00', 1.00, 'in³', [[+(2.54 ** 3).toFixed(6), 'cm³', 1, 'in³']], 3)
const dens = convert('1.00', 1.00, 'g/cm³', [[1, 'kg', 1000, 'g'], [1e6, 'cm³', 1, 'm³']], 3, { goal: 'kg/m³', cancel: 'g and cm³' })

const s5 = section('c1-area-volume', 'Area and volume conversions: square or cube the whole factor', 2, [
  p('A length factor such as 1 m = 100 cm works for **lengths**. For **areas** and **volumes** the factor must be **squared** or **cubed**, and that includes the number *and* the unit. A square that is 1 m on each side is 100 cm on each side, so its area is 100 cm × 100 cm = **10,000 cm²**, not 100 cm². A cube 1 m on a side holds 100 × 100 × 100 = **1,000,000 cm³**.'),
  rule('Square or cube the entire factor', '(100 cm / 1 m)² = 10,000 cm² / 1 m² = 10⁴ cm² / 1 m²  and  (100 cm / 1 m)³ = 10⁶ cm³ / 1 m³. The exponent applies to the number AND to the unit. Forgetting to square or cube the number is the usual slip.'),
  table('Length → area → volume', ['Length equality', 'Area equality', 'Volume equality'], AREA_ROWS,
    'The 1 ft = 12 in row is derived from your sheet’s 3 ft = 36 in.'),
  list([
    '**1 mL = 1 cm³** (on your sheet). They are exactly the same volume; “cc” in medicine means cm³.',
    '**1 L = 1000 mL = 1000 cm³.** A liter is a cube 10 cm on each side: 10 × 10 × 10 = 1000 cm³.',
    '**1 m³ = 10⁶ cm³ = 10⁶ mL = 1000 L.** Go m³ → cm³ with the cubed factor, then cm³ → mL → L.',
    'Squares and cubes of the non-metric factors work the same way: 1 in = 2.54 cm gives 1 in² = 6.4516 cm² and 1 in³ = 16.387 cm³.',
  ]),
  steps('Area and volume conversions', [
    'Write the length equality (for example 1 m = 100 cm).',
    'Raise the whole fraction to the power 2 (area) or 3 (volume), number and unit together.',
    'Put the unit you want to cancel on the bottom, exactly as in a normal conversion.',
    'Use 1 mL = 1 cm³ to jump between “liter-type” units and “cube-type” units.',
    'Check the direction: a smaller unit makes the number bigger, so m² → cm² must give a larger number.',
  ]),
  example('Convert 2.50 m² to cm².', [
    'Length equality: 1 m = 100 cm. Area needs the factor squared: (100 cm / 1 m)² = (10⁴ cm² / 1 m²).',
    `2.50 m² × (10⁴ cm² / 1 m²): m² cancels, leaving cm². 2.50 × 10⁴ = ${trim(sqA)} cm².`,
    'Direction check: cm² is a much smaller unit than m², so the number must be much bigger. It is.',
    'Round: 2.50 has 3 significant figures, so write 2.50 × 10⁴ cm² (25,000 would hide the sig figs).',
  ], '2.50 × 10⁴ cm²'),
  ex('A sample has a volume of 355 cm³. How many liters is that?', '355', 355, 'cm³', [[1, 'mL', 1, 'cm³'], [1, 'L', 1000, 'mL']], 3),
  example('Convert 1.00 m³ to liters.', [
    'Cube the length factor: (100 cm / 1 m)³ = (10⁶ cm³ / 1 m³). Then use 1 cm³ = 1 mL and 1000 mL = 1 L.',
    `1.00 m³ × (10⁶ cm³ / 1 m³) × (1 mL / 1 cm³) × (1 L / 1000 mL): m³, cm³ and mL cancel, leaving L.`,
    `Multiply and divide: 1.00 × 10⁶ ÷ 1000 = ${trim(cubeM.value)} L.`,
    `Round to 3 significant figures: ${cubeM.answer}.`,
  ], cubeM.answer),
  example('Convert 1.00 in³ to cm³.', [
    'Cube the inch factor: (2.54 cm / 1 in)³ = 2.54³ cm³ / 1 in³ = 16.387064 cm³ / 1 in³.',
    `1.00 in³ × (16.387064 cm³ / 1 in³) = ${trim(inch3.value)} cm³.`,
    `Round to 3 significant figures: ${inch3.answer}.`,
  ], inch3.answer),
  example('The density of water is 1.00 g/cm³. Express it in kg/m³.', [
    'Two conversions at once: grams → kilograms (top) and cm³ → m³ (bottom).',
    '1.00 g/cm³ × (1 kg / 1000 g) × (10⁶ cm³ / 1 m³). The cm³ is on the bottom of the given, so cm³ goes on the TOP of the next factor.',
    `1.00 × 10⁶ ÷ 1000 = ${trim(dens.value)} kg/m³.`,
    `Round to 3 significant figures: ${dens.answer}.`,
  ], dens.answer),
  trap([
    'Forgetting to square or cube the number. 2.50 m² is 2.50 × 10⁴ cm², not 2.50 × 10² cm².',
    'Squaring the number but forgetting the unit (or the other way around). (100 cm)² is 100² cm², which is 10,000 cm².',
    '“cm” and “cm³” do not cancel against each other. 1 mL = 1 cm³ is a volume equality; 1 cm is a length.',
    '1 L = 1000 cm³, not 100 cm³ or 10 cm³. If you get the wrong power, picture the 10 cm cube.',
    'Using the area factor for a volume (10⁴ for cm³). Cube it: 10⁶ for m³ → cm³.',
  ]),
  tip('Picture 1 m² as a floor tiled with 100 rows of 100 little 1 cm² tiles: that is 100 × 100 = 10,000 tiles. Picture 1 m³ as 100 layers of those floors and you have 1,000,000 little cubes.'),
  beyond('The liter is a cube', 'The liter is defined as the volume of a cube 1 decimeter on each side: 1 L = 1 dm³. Since 1 dm = 10 cm, 1 dm³ = 10 × 10 × 10 cm³ = 1000 cm³. That is why 1 L = 1000 mL = 1000 cm³ and why a cubic meter holds exactly 1000 liters.'),
])

// ---------- 6. Temperature ----------
const FIXED_POINTS = [
  ['Absolute zero', -273],
  ['Water freezes', 0],
  ['Room temperature (about)', 25],
  ['Human body (about)', 37],
  ['Water boils', 100],
].map(([name, c]) => {
  const f = temperature(c, 'C', 'F').result
  return [name, `${minus(c)} °C`, `${minus(Math.abs(f - Math.round(f)) < 0.05 ? Math.round(f) : +f.toFixed(1))} °F`, `${c + 273} K`]
})

const dtC = +(78.8 - 25.0).toFixed(1)

const s6 = section('c1-temperature', 'Temperature: °C, °F and K', 1, [
  p('**Temperature** measures how fast the particles in a substance are moving on average (it is a measure of their kinetic energy). Three scales are in use. **Celsius** puts water’s freezing point at 0 °C and its boiling point at 100 °C. **Fahrenheit** puts them at 32 °F and 212 °F. **Kelvin** starts at **absolute zero**, the lowest possible temperature, so a kelvin temperature can never be negative. A kelvin is the same size as a Celsius degree, only the zero point moved.'),
  table('The fixed points to remember', ['Reference point', 'Celsius', 'Fahrenheit', 'Kelvin'], FIXED_POINTS,
    'With the class rule K = °C + 273. Absolute zero is −273 °C, which the °F formula turns into −459.4 °F.'),
  rule('The three class formulas', '°C = (°F − 32) × 5/9  ·  °F = (°C × 9/5) + 32  ·  K = °C + 273 (so °C = K − 273). Kelvin is written without a degree sign: 298 K, never 298 °K. The class value is 273 (not 273.15), and 273 has no decimal places, so a Celsius → kelvin answer is rounded to the ones place.'),
  steps('Convert through Celsius (the hub)', [
    'Fahrenheit and Kelvin are not connected directly on your sheet. Always pass through Celsius: °F → °C → K, or K → °C → °F.',
    'Fahrenheit → Celsius: subtract 32 first (inside parentheses), then multiply by 5/9.',
    'Celsius → Fahrenheit: multiply by 9/5 first, then add 32.',
    'Celsius ↔ Kelvin: add 273 to go to kelvin, subtract 273 to come back.',
    'Sanity check with the anchor points in the table: if the answer is far from the nearby fixed point, something flipped.',
  ]),
  p('**A temperature change is different from a temperature.** A change of 1 °C is exactly a change of 1 K, so **ΔT = T(final) − T(initial) is the same number in °C and K.** Never add 273 to a change. (A change of 1 °C is a change of 1.8 °F, which is why Fahrenheit changes are bigger numbers.) In Chapter 5 you will use ΔT in q = m·c·ΔT, with c in J/g·°C, so ΔT is in °C. In gas problems you will need the actual temperature in kelvin.'),
  example('Body temperature is 98.6 °F. Convert it to °C and then to kelvin.', [
    '°C = (°F − 32) × 5/9 = (98.6 − 32) × 5/9 = 66.6 × 5/9 = 37.0 °C. (Subtract first, inside the parentheses. 98.6 − 32 = 66.6 has one decimal place, so keep three sig figs: 37.0.)',
    'Now to kelvin: K = °C + 273 = 37.0 + 273 = 310 K. The sheet’s 273 has no decimal places, so round to the ones place and write 310. K (the decimal point shows that the zero is significant).',
  ], '37.0 °C = 310. K'),
  example('At what temperature do the Celsius and Fahrenheit numbers match?', [
    'Let the temperature be x on both scales. °C = (°F − 32) × 5/9 becomes x = (x − 32) × 5/9.',
    'Multiply by 9: 9x = 5(x − 32) = 5x − 160. Then 4x = −160.',
    'x = −40. Check: (−40 − 32) × 5/9 = −72 × 5/9 = −40. ✔',
  ], '−40 °C = −40 °F'),
  exTemp('A heated water bath reads 350. K. Convert it to °F (go through °C).', '350.', 350, 'K', 'F', 3),
  exTemp('Convert 20.0 °C to °F.', '20.0', 20.0, 'C', 'F', 3),
  example('A sample of ethanol warms from 25.0 °C to 78.8 °C (Specific Heat WS, #1). What is ΔT in °C and in K?', [
    `ΔT = T(final) − T(initial) = 78.8 − 25.0 = ${dtC} °C.`,
    'In kelvin: 78.8 + 273 = 351.8 K and 25.0 + 273 = 298.0 K, so ΔT = 351.8 − 298.0 = 53.8 K.',
    'The two numbers are identical, so you can skip the conversion for any temperature CHANGE.',
  ], `ΔT = ${dtC} °C = ${dtC} K`),
  trap([
    'Using 273.15 instead of 273. The class sheet says K = °C + 273; use the sheet’s value so your answer matches the key.',
    'Writing a degree sign on kelvin (298 °K). Kelvin is just K.',
    'Swapping 9/5 and 5/9. Sanity check: above −40 the Fahrenheit number is larger than the Celsius number, so °C → °F should make a bigger number.',
    'Forgetting the parentheses in °C = (°F − 32) × 5/9. Computing 98.6 − 32 × 5/9 gives 80.8, which is wrong.',
    'Adding 273 to a temperature change. A 20 °C rise is a 20 K rise, not 293 K.',
    'Getting a negative kelvin temperature. If it happens you subtracted when you should have added.',
    'Converting °F to K in one step. Go °F → °C → K.',
  ]),
  tip('Memorize the three anchor rows: 0 °C = 32 °F = 273 K; 100 °C = 212 °F = 373 K; 25 °C = 77 °F = 298 K. Body temperature is 37 °C = 98.6 °F = 310 K. If your conversion lands far from the nearest anchor, check your work.'),
  beyond('Why kelvin, and why 273.15?', 'Absolute zero is exactly 0 K = −273.15 °C; your class sheet rounds this to 273. Your Chapter 5 notes describe absolute zero as the temperature where particles stop moving. More precisely, particles reach the lowest possible energy (quantum mechanics keeps a tiny leftover motion), and no real object can be cooled all the way to 0 K. Kelvin temperatures are used in gas problems because gas volume and pressure are proportional to the temperature measured from true zero, not from the freezing point of water.'),
])

// ---------- 7. Energy, pressure and the constants block ----------
const CONSTANT_ROWS = [
  ['Speed of light, c', '3.00 × 10⁸ m/s', 'how fast all light (electromagnetic radiation) travels', 'Chapter 2: c = λν (wavelength ↔ frequency) and E = hc/λ'],
  ['Planck’s constant, h', '6.63 × 10⁻³⁴ J·s', 'links the energy of one photon to its frequency', 'Chapter 2: E = hν and E = hc/λ (answer in joules)'],
  ['Avogadro’s number', '6.02 × 10²³ molecules/mol', 'the number of particles in one mole', 'Mole conversions: moles ↔ particles (atoms, molecules, formula units)'],
  ['Ideal gas constant, R', '0.0821 L·atm/(mol·K) or 8.314 L·kPa/(mol·K)', 'links pressure, volume, moles and temperature of a gas (PV = nRT)', 'Gas problems: choose the R whose pressure unit matches your pressure; temperature must be in K'],
  ['Calorie ↔ joule', '1 cal = 4.184 J', 'two units of energy', 'Chapter 5: heat q = m·c·ΔT; c of water = 4.184 J/g·°C'],
  ['Density of water', '1 g/mL = 1 g/cm³', 'mass of water in each unit of volume', 'Swap grams and milliliters of water: 1 mL of water has a mass of 1 g'],
]

const wave = 434e-9
const freq = 3.00e8 / wave
const energy = 6.63e-34 * freq

const s7 = section('c1-energy-constants', 'Energy, pressure and the constants block', 1, [
  p('The bottom half of your Conversions and Constants sheet holds three kinds of information. **Equalities** for temperature, energy and pressure (the first two behave exactly like the length and volume equalities above). The **density of water**. And the **constants** you will use in later chapters. You do not have to derive any of them; you have to **recognize which one a problem is asking for** and use it with the right units.'),
  table('Constants and key equalities (class sheet)', ['Constant or equality', 'Class value', 'What it means', 'Where you use it'], CONSTANT_ROWS,
    'Avogadro’s number and R are on the sheet for later units; for now know what they are and which units they carry.'),
  rule('Energy and pressure equalities', '**1 cal = 4.184 J** (calories ↔ joules; 1 kJ = 1000 J from the prefix table).  **1 atm = 760 torr = 760 mm Hg = 101.325 kPa = 14.7 psi.** The torr and the mm Hg are the same size, so 1 torr = 1 mm Hg. Treat each as an ordinary factor-label equality: put the unit you want to cancel on the bottom.'),
  ex('A snack releases 250. cal when burned. How many joules is that?', '250.', 250, 'cal', [[4.184, 'J', 1, 'cal']], 3),
  ex('A reaction releases 5.20 kJ. How many calories is that? (Go kJ → J → cal.)', '5.20', 5.20, 'kJ', [[1000, 'J', 1, 'kJ'], [1, 'cal', 4.184, 'J']], 3),
  ex('How many molecules are in 2.00 mol of a substance?', '2.00', 2.00, 'mol', [[6.02e23, 'molecules', 1, 'mol']], 3),
  example('Chapter 2 preview (this is class work): find the frequency and photon energy of light with a wavelength of 434 nm.', [
    'The units of c are m/s, so the wavelength must be in meters first: 434 nm × (1 m / 10⁹ nm) = 4.34 × 10⁻⁷ m.',
    `Frequency from c = λν: ν = c / λ = (3.00 × 10⁸ m/s) ÷ (4.34 × 10⁻⁷ m) = ${sci(freq, 6)} 1/s = ${fit(freq, 3)} Hz.`,
    `Energy from E = hν: (6.63 × 10⁻³⁴ J·s)(${sci(freq, 6)} 1/s) = ${sci(energy, 6)} J. The seconds cancel, so the unit is joules.`,
    `Round to 3 significant figures: ν = ${fit(freq, 3)} Hz and E = ${fit(energy, 3)} J.`,
  ], `ν = ${fit(freq, 3)} Hz; E = ${fit(energy, 3)} J`),
  steps('Which constant? Decide by the units', [
    'Wavelength, frequency, speed of light in a problem → c (meters per second), so convert nm to m first.',
    'Energy of one photon in joules → h (joule-seconds) with frequency in Hz (1/s), or hc/λ with λ in m.',
    'Heat in joules from a temperature change → q = m·c·ΔT, with ΔT in °C (same size as K). If the answer must be calories, use 1 cal = 4.184 J.',
    'Gas pressure in atm → use R = 0.0821. Pressure in kPa → use R = 8.314. If the pressure is in torr or mm Hg, convert it to atm or kPa first, and convert Celsius to kelvin.',
    'Counting atoms, molecules or formula units → Avogadro’s number, 6.02 × 10²³ per mole.',
  ]),
  trap([
    'Skipping the nm → m step before using c = 3.00 × 10⁸ m/s. If the wavelength is still in nm, the frequency is off by 10⁹.',
    'Two values for h: the sheet gives 6.63 × 10⁻³⁴ J·s, while some class worksheets print 6.6262 × 10⁻³⁴. They agree to 3 significant figures in most problems; use the value printed on the sheet you are working from.',
    'Using R = 0.0821 with a pressure in kPa (or 8.314 with atm). The pressure unit has to match the R you pick.',
    'Calories vs joules: a heat answer in J divided by 4.184 is calories, not the other way around. Check direction: a joule is smaller than a calorie, so the same energy is a BIGGER number in joules.',
    'Mixing up torr and mm Hg. They are the same size; they are not different by a factor.',
    'Writing the calculator display “6.91E14” as the answer. Write 6.91 × 10¹⁴ Hz with the unit.',
  ]),
  tip('Check the units of E = hν like a factor-label chain: J·s × (1/s) → the seconds cancel and you are left with J. If the units do not come out to joules, a constant or a conversion is wrong.'),
  beyond('Food Calories and the two R values', 'The “Calorie” (capital C) on a food label is a kilocalorie: 1 Cal = 1000 cal = 4184 J. Your sheet’s lowercase calorie is the small one. The two R values are the same physical constant in different pressure units: since 1 atm = 101.325 kPa, 0.0821 × 101.325 ≈ 8.32, which matches 8.314 within the rounding of 0.0821.'),
])

// ---------- 8. Significant figures ----------
const ROUNDING_ROWS = [
  [8.3149, 3, 'The first dropped digit is 4, so the last kept digit stays.'],
  [25.46, 3, 'The first dropped digit is 6, so round the 4 up to 5.'],
  [0.004651, 2, 'Leading zeros do not count. The first dropped digit is 5, so round up.'],
  [3.995, 3, 'The dropped 5 rounds up and carries: 3.995 becomes 4.00. Keep the zeros; they are significant.'],
  [1234.5, 2, 'Rounded to 2 digits it is 1200; write it as 1.2 × 10³ so the sig figs are clear.'],
  [0.9996, 3, 'The round-up carries to 1.00. Keep all 3 sig figs.'],
].map(([x, sf, why]) => [String(x), `${sf} sig figs`, fit(x, sf), why])

const mult = 4.56 * 1.4
const addSum = 12.11 + 18.0 + 1.013
const mixed = (12.11 + 0.0345) * 2.0
const densEx = 15.20 / 3.5

const s8 = section('c1-sigfigs', 'Significant figures: counting, rounding and calculator pitfalls', 1, [
  p('A **measurement** has digits you are sure of plus one last digit that you estimate. Those digits are the **significant figures**. A balance that reads 12.50 g tells you the mass to the nearest 0.01 g; writing 12.5 g would claim less certainty and 12.5000 g would claim more. In a calculation the answer can never be more certain than the least certain measurement that went into it, and the significant-figure rules are how we keep that honest.'),
  list([
    '**Non-zero digits always count.** 482 has 3 sig figs.',
    '**Captive (sandwiched) zeros count.** 3005 has 4; 1.007 has 4.',
    '**Leading zeros never count.** They only locate the decimal point: 0.0062 has 2.',
    '**Trailing zeros count only if the number has a decimal point.** 2.50 has 3 and 250. has 3, but 250 has 2 and 1500 has 2.',
    '**In scientific notation every digit of the coefficient counts**, and the power of ten never counts: 1.50 × 10³ has 3, and so does 6.02 × 10²³.',
    '**Exact numbers have unlimited sig figs.** Counted objects (12 eggs) and definitions (100 cm = 1 m, 60 s = 1 min, 1 in = 2.54 cm) never limit the answer. In class work the equalities on your sheet are used this way too.',
  ], true),
  table('Counting practice', ['Number', 'Sig figs', 'Why'], [
    ['482', '3', 'all non-zero digits count'],
    ['0.0062', '2', 'leading zeros never count'],
    ['3005', '4', 'captive zeros count'],
    ['1.007', '4', 'captive zeros count'],
    ['2.50', '3', 'the trailing zero is after a decimal point'],
    ['250.', '3', 'the decimal point makes the trailing zero count'],
    ['250', '2', 'the trailing zero is only a placeholder (no decimal point)'],
    ['0.0300', '3', 'leading zeros do not count; the two zeros after the 3 do'],
    ['1500', '2', 'trailing zeros with no decimal point do not count'],
    ['1500.', '4', 'the decimal point makes the trailing zeros count'],
    ['100.0', '4', 'the captive zero and the trailing zero both count'],
    ['0.070', '2', 'leading zeros do not count; the 7 and the trailing 0 do'],
    ['1.50 × 10³', '3', 'every digit in the coefficient counts'],
    ['6.02 × 10²³', '3', 'the power of ten never counts'],
  ], 'Exact numbers (12 eggs, 100 cm = 1 m) have unlimited sig figs and are not in this table because they never limit an answer.'),
  tip('The Atlantic–Pacific rule. If the decimal point is **P**resent, start counting at the **P**acific (left) side at the first non-zero digit and count every digit after it. If the decimal point is **A**bsent, start at the **A**tlantic (right) side at the first non-zero digit and count every digit to the left of it.'),
  rule('Calculation rules', '**Multiply or divide:** the answer has as many SIGNIFICANT FIGURES as the measurement with the fewest. **Add or subtract:** the answer has as many DECIMAL PLACES as the measurement with the fewest decimal places. **Round only at the very end;** carry extra digits in between.'),
  rule('Rounding rule', 'Look at the FIRST digit you are dropping. If it is 5 or more, round the last kept digit up. If it is 4 or less, leave it alone. Look at that one digit only: 2.449 rounded to 2 sig figs is 2.4 (the dropped digit is 4), not 2.5.'),
  table('Rounding practice', ['Number', 'Round to', 'Result', 'Reason'], ROUNDING_ROWS),
  example('How many significant figures are in (a) 0.00450, (b) 4500., (c) 4.500 × 10³, (d) 4500, (e) 0.0450 × 10²?', [
    '(a) 0.00450: leading zeros do not count. The digits 4, 5, 0 count (the trailing 0 is after a decimal point): 3 sig figs.',
    '(b) 4500.: the decimal point at the end makes both trailing zeros count: 4 sig figs.',
    '(c) 4.500 × 10³: every digit of the coefficient counts: 4 sig figs.',
    '(d) 4500: no decimal point, so the two trailing zeros are placeholders: 2 sig figs.',
    '(e) 0.0450 × 10²: the coefficient 0.0450 has 3 sig figs (leading zeros out, trailing 0 after the decimal point in). The power of ten never counts.',
  ], '(a) 3 · (b) 4 · (c) 4 · (d) 2 · (e) 3'),
  example('Multiplication: 4.56 × 1.4 = ?', [
    '4.56 has 3 sig figs and 1.4 has 2. Multiplying: the fewest is 2.',
    `Calculator: 4.56 × 1.4 = ${trim(mult)}.`,
    `Round to 2 sig figs: the first dropped digit is 8, so round up.`,
  ], fit(mult, 2)),
  example('Addition: 12.11 + 18.0 + 1.013 = ?', [
    '12.11 has 2 decimal places, 18.0 has 1, 1.013 has 3. For adding, the fewest decimal places wins: 1.',
    `Calculator: 12.11 + 18.0 + 1.013 = ${trim(addSum)}.`,
    'Round to 1 decimal place: the first dropped digit is 2, so leave it.',
  ], fit(addSum, 3)),
  example('Mixed operations: (12.11 + 0.0345) × 2.0 = ?', [
    'Add first. 12.11 has 2 decimal places (the fewest), so the sum is good to 2 decimal places: 12.1445 → 12.14. But do not round yet; keep 12.1445 for the next step.',
    `Multiply: 12.1445 × 2.0 = ${trim(mixed)}. The measurement with the fewest sig figs is 2.0 (2 sig figs).`,
    `Round once, at the end, to 2 sig figs.`,
  ], fit(mixed, 2)),
  example('Density: a sample has a mass of 15.20 g and a volume of 3.5 mL. What is the density?', [
    '15.20 has 4 sig figs; 3.5 has 2. Dividing: the fewest is 2.',
    `15.20 g ÷ 3.5 mL = ${trim(densEx)} g/mL.`,
    'Round to 2 sig figs: the first dropped digit is 4, so leave it.',
  ], `${fit(densEx, 2)} g/mL`),
  ex('Equalities do not limit the answer. A length is 12.0 in. What is that in centimeters?', '12.0', 12.0, 'in', [[2.54, 'cm', 1, 'in']], 3),
  p('**Calculator pitfalls.** The calculator does not know about sig figs. It shows 15.0 × 1.00 as “15” (the right answer is 15.0, with 3 sig figs) and 2.5 ÷ 0.50 as “5” (the right answer has 2 sig figs: 5.0). It also dumps 8 or 10 digits. Your job is to **add back the zeros you need** and **cut the extra digits** at the end. If rounding would hide significant zeros (for example 2.5 × 10³ instead of 2,500 when you mean 2 sig figs), write the answer in scientific notation.'),
  p('**Read the directions, because the rounding rule can change.** Most class work says to round to the number of sig figs in the given data. Your Unit 5 review, for example, says “round your answer to the smallest number of sig figs in the given” for the specific-heat and calorimetry problems, but for the heating-curve problems it says “round your answers to the nearest whole number … NO sig figs”. Always read the instruction line before you round.'),
  trap([
    'Counting trailing zeros with no decimal point: 4500 has 2 sig figs, not 4. To show 4, write 4500. or 4.500 × 10³.',
    'Counting leading zeros: 0.0045 has 2 sig figs, not 5.',
    'Using the wrong rule. Multiplying or dividing → count SIG FIGS. Adding or subtracting → count DECIMAL PLACES. Ask which one you are doing before you round.',
    'Rounding in the middle. Round at the end only; early rounding can change the last digit.',
    'Letting a sheet equality limit the answer. 1 kg = 2.2 lb “has” 2 sig figs and 1 gal = 3.78 L “has” 3, but the sheet equalities are used as exact: 150. lb × (1 kg / 2.2 lb) keeps 3 sig figs (68.2 kg) because the measured 150. decides.',
    'Reporting every calculator digit (7.5600000) or dropping a needed zero (7.5 for 7.50).',
    'Rounding twice: 2.449 → 2.45 → 2.5. Look at the original dropped digit only: 2.449 → 2.4.',
    'Forgetting that a count (3 beakers) and a definition (60 s = 1 min) are exact and have unlimited sig figs.',
  ]),
  beyond('Why two different rules?', 'Sig figs are a quick stand-in for uncertainty. When you add or subtract, what matters is the **position** of the uncertain digit (the decimal place); when you multiply or divide, what matters is the **relative size** of the uncertainty (about how many digits you trust). That is why the rules differ. Real laboratories skip the shortcut and report a value with a ± uncertainty.'),
])

// ---------- 9. Scientific notation ----------
const SCI_ROWS = [[93000000, 2], [0.000000434, 3], [300000000, 3], [0.0045, 2], [602000, 3], [0.0000725, 3]].map(([x, sf]) => {
  const { exp } = sigParts(x, sf)
  return [x.toLocaleString('en-US', { maximumFractionDigits: 12 }), String(sf), sci(x, sf).replace('-', '−'), `${Math.abs(exp)} place${Math.abs(exp) > 1 ? 's' : ''} ${exp > 0 ? 'left' : 'right'}`]
})
const quo = 3.00e8 / 4.34e-7
const prod = 6.63e-34 * 4.57e14

const s9 = section('c1-sci-notation', 'Scientific notation and your calculator', 1, [
  p('**Scientific notation** writes a number as a coefficient times a power of ten: **a × 10ⁿ**, where the coefficient is at least 1 but less than 10 (**1 ≤ a < 10**) and n is a whole number. Chemistry needs it because the numbers are extreme: Avogadro’s number is 6.02 × 10²³, Planck’s constant is 6.63 × 10⁻³⁴, and a wavelength of visible light is about 4.34 × 10⁻⁷ m. Scientific notation is also the cleanest way to show how many sig figs a number has: every digit in the coefficient counts, and the 10ⁿ never does.'),
  steps('Standard form → scientific notation', [
    'Move the decimal point until exactly one non-zero digit is to its left. That gives the coefficient.',
    'Count how many places you moved. That is the size of the exponent.',
    'If you moved the decimal LEFT (the original number was 10 or bigger), the exponent is POSITIVE. If you moved it RIGHT (the original number was below 1), the exponent is NEGATIVE.',
    'Keep every significant digit in the coefficient (and drop zeros that were only placeholders).',
  ]),
  steps('Scientific notation → standard form', [
    'Look at the exponent. Positive: move the decimal point to the RIGHT that many places (the number gets big).',
    'Negative: move the decimal point to the LEFT that many places (the number gets small, with zeros filling in).',
    'Fill the empty places with zeros.',
  ]),
  table('Conversion practice', ['Standard form', 'Sig figs', 'Scientific notation', 'Decimal moved'], SCI_ROWS,
    'Big numbers (10 or more) have positive exponents; numbers between 0 and 1 have negative exponents.'),
  table('Fixing numbers that are not in proper form', ['Written as', 'Proper form', 'What happened'], [
    ['45 × 10³', '4.5 × 10⁴', 'the coefficient was too big: decimal 1 place left, exponent +1'],
    ['0.25 × 10⁻⁴', '2.5 × 10⁻⁵', 'the coefficient was too small: decimal 1 place right, exponent −1'],
    ['560 × 10⁻⁹ m', '5.6 × 10⁻⁷ m', 'decimal 2 places left, so the exponent −9 becomes −7'],
    ['30.3 × 10⁻²⁰ J', '3.03 × 10⁻¹⁹ J', 'typical result after multiplying coefficients: renormalize it'],
  ]),
  rule('Arithmetic with powers of ten', '**Multiply:** multiply the coefficients and ADD the exponents. **Divide:** divide the coefficients and SUBTRACT the exponents. **Add or subtract:** first rewrite both numbers with the SAME power of ten, then add the coefficients and keep the power. After any operation, renormalize so that 1 ≤ a < 10, then round to the right sig figs.'),
  example('Divide: (3.00 × 10⁸) ÷ (4.34 × 10⁻⁷) = ?', [
    'Divide the coefficients: 3.00 ÷ 4.34 = 0.6912.',
    'Subtract the exponents: 8 − (−7) = 15. So the result is 0.6912 × 10¹⁵.',
    `Renormalize: 0.6912 × 10¹⁵ = 6.912 × 10¹⁴ (decimal one place right, exponent one smaller). Calculator: ${sci(quo, 6)}.`,
    'Both numbers have 3 sig figs, so round to 3.',
  ], `${sci(quo, 3)}`),
  example('Multiply: (6.63 × 10⁻³⁴ J·s)(4.57 × 10¹⁴ 1/s) = ? (This is E = hν for a red photon, from your class notes.)', [
    'Multiply the coefficients: 6.63 × 4.57 = 30.2991.',
    'Add the exponents: −34 + 14 = −20. So the result is 30.2991 × 10⁻²⁰ J.',
    `Renormalize: 30.2991 × 10⁻²⁰ = 3.02991 × 10⁻¹⁹ J. Calculator: ${sci(prod, 6)}.`,
    'Both factors have 3 sig figs, so round to 3.',
  ], `${sci(prod, 3).replace('-', '−')} J`),
  example('Add: (3.2 × 10⁴) + (4.8 × 10³) = ?', [
    'Rewrite with the same power: 4.8 × 10³ = 0.48 × 10⁴.',
    'Add the coefficients: 3.2 + 0.48 = 3.68, so the sum is 3.68 × 10⁴.',
    'For addition the decimal places decide: 3.2 has 1 decimal place (the fewest), so round to 3.7.',
  ], '3.7 × 10⁴'),
  example('Write 0.0000725 and 93,000,000 in scientific notation.', [
    '0.0000725: move the decimal 5 places RIGHT to get 7.25, so the exponent is −5: 7.25 × 10⁻⁵ (3 sig figs: 7, 2, 5).',
    '93,000,000: move the decimal 7 places LEFT to get 9.3, so the exponent is +7: 9.3 × 10⁷ (2 sig figs; the zeros are placeholders).',
  ], '7.25 × 10⁻⁵ and 9.3 × 10⁷'),
  example('Write 4.5 × 10⁻³ and 8.2 × 10⁵ in standard form.', [
    '4.5 × 10⁻³: the exponent is −3, so move the decimal 3 places LEFT: 0.0045.',
    '8.2 × 10⁵: the exponent is +5, so move the decimal 5 places RIGHT: 820,000.',
  ], '0.0045 and 820,000'),
  steps('Entering scientific notation on a calculator', [
    'Find the key labeled EE, EXP or ×10ˣ. It means “times ten to the power”. On many TI calculators it is 2nd followed by the comma key, and it appears on the screen as a small E.',
    'Type 6.02 × 10²³ as 6.02 EE 23. Do NOT press × 10 first: 6.02 × 10 EE 23 means 6.02 × 10 × 10²³ = 6.02 × 10²⁴, which is ten times too big.',
    'Negative exponents use the negative-sign key, not subtraction: 4.34 EE (−) 7.',
    'To divide by a number in scientific notation, put it in parentheses or press = after the numerator. The calculator does a ÷ b × c as (a ÷ b) × c, not a ÷ (b × c).',
    'The display will show something like 6.91E14. In your answer write 6.91 × 10¹⁴, with the unit.',
    'Check the exponent: visible-light wavelengths are around 10⁻⁷ m, frequencies around 10¹⁴ Hz and photon energies around 10⁻¹⁹ J. If yours is not close, you divided the wrong way or skipped nm → m.',
  ]),
  trap([
    'A coefficient outside 1 to 10: 45 × 10³ is not scientific notation. After multiplying you often get something like 30.3 × 10⁻²⁰, which must be renormalized to 3.03 × 10⁻¹⁹.',
    'Getting the sign of the exponent backwards. Big numbers (10 or more) have positive exponents; numbers below 1 have negative exponents.',
    'Subtracting exponents when you should add (multiplication) or adding when you should subtract (division). 10⁸ ÷ 10⁻⁷ = 10¹⁵, not 10¹.',
    'Adding exponents when you add numbers: 10⁴ + 10⁴ is 2 × 10⁴, not 10⁸.',
    'Pressing × 10 and EE together (see the calculator steps).',
    'Losing or inventing sig figs: 300 is 3 × 10² (1 sig fig); if you mean 3 sig figs write 3.00 × 10².',
    'Typing 10²³ as “10 × 23” or “10^2 3”. Use the EE key, or 10 ^ 23 with the exponent key.',
  ]),
  tip('Left is larger, right is smaller. Moving the decimal LEFT means the number was big, so the exponent is positive. Moving it RIGHT means the number was tiny, so the exponent is negative. Say it once while you convert: “big number, positive power”.'),
  beyond('Orders of magnitude in chemistry', 'An atom is roughly 10⁻¹⁰ m across (0.1 nm). A bacterium is about 10⁻⁶ m, a hair about 10⁻⁴ m, and the Earth’s radius about 10⁷ m. A mole of anything is 6.02 × 10²³ items. Computers and spreadsheets write these as “6.02E23”, where the E means “times ten to the”. Knowing rough sizes lets you check whether an answer is believable before you worry about the digits.'),
])

// ---------- 10. Accuracy, precision, density and sanity checks ----------
const pctErr = Math.abs(2.71 - 2.70) / 2.70 * 100

const s10 = section('c1-accuracy', 'Accuracy, precision, density and sanity checks', 3, [
  p('**Accuracy** is how close a measurement is to the true (accepted) value. **Precision** is how close repeated measurements are to **each other**. A measurement set can be one, both or neither. Sig figs are related to precision: a balance that reads 12.50 g is more precise than one that reads 12.5 g. But a very precise instrument can still be inaccurate if it is not calibrated.'),
  table('Four possible outcomes (true mass = 25.00 g)', ['Three trials', 'Accurate?', 'Precise?', 'Why'], [
    ['25.02 g, 24.98 g, 25.01 g', 'yes', 'yes', 'close to 25.00 and close to each other'],
    ['26.51 g, 26.49 g, 26.52 g', 'no', 'yes', 'tightly grouped but too high: a consistent (systematic) error such as a balance that is not zeroed'],
    ['24.1 g, 26.0 g, 25.3 g', 'on average', 'no', 'scattered values; the average (25.1 g) happens to be near the truth'],
    ['22.0 g, 27.9 g, 23.5 g', 'no', 'no', 'scattered and not centered on the true value'],
  ]),
  rule('Density', 'Density = mass ÷ volume, in g/mL or g/cm³ (the same unit, because 1 mL = 1 cm³). The class value for water is **1 g/mL = 1 g/cm³**. Treat a density as a conversion factor between mass and volume of ONE substance: mass = density × volume, and volume = mass ÷ density.'),
  ex('Ethanol has a density of 0.789 g/mL. What is the mass of 60.0 mL of ethanol?', '60.0', 60.0, 'mL', [[0.789, 'g', 1, 'mL']], 3, { why: 'Both 60.0 and 0.789 have 3 significant figures' }),
  ex('What is the mass in kilograms of 1.50 L of water? (Use 1 mL of water = 1 g.)', '1.50', 1.50, 'L', [[1000, 'mL', 1, 'L'], [1, 'g', 1, 'mL'], [1, 'kg', 1000, 'g']], 3),
  steps('The four-question sanity check (use it on every answer)', [
    'Units: did every unit cancel so that only the goal unit is left?',
    'Magnitude: is the number the right size for the unit? A smaller unit gives a bigger number. Compare with an anchor from the list below.',
    'Sig figs: does the answer have the sig figs of the weakest measured number?',
    'Label: did you write the unit (and the sign, if the answer can be negative)?',
  ]),
  list([
    'Everyday anchors: 1 in ≈ 2.5 cm; 1 m ≈ 3.3 ft; 1 mi ≈ 1.6 km; 1 kg ≈ 2.2 lb; 1 L is a little more than 1 qt; 1 gal ≈ 3.8 L.',
    'A paper clip is about 1 g; a U.S. nickel is 5 g; a liter of water has a mass of 1 kg; a teaspoon is about 5 mL.',
    'Body temperature is 37 °C; room temperature is about 25 °C; water boils at 100 °C.',
    'A human hair is about 70 µm thick; visible light has a wavelength of 400–700 nm.',
  ]),
  trap([
    'Treating precise as the same as correct. Five identical wrong readings are precise but not accurate.',
    'Using 1 g/mL for liquids other than water. Ethanol, oil and mercury have their own densities, which a problem will give you.',
    'Mixing density units. 1 g/cm³ is 1000 kg/m³; the number in kg/m³ is 1000 times bigger.',
    'Reporting a density with more digits than the measurements allow. Divide, then round to the fewest sig figs.',
    'Skipping the magnitude check. A person with a height of 1.7 × 10³ m is a signal that a unit conversion went wrong.',
  ]),
  beyond('Percent error', `Percent error compares a measured value to the accepted one: |measured − accepted| ÷ accepted × 100%. It is not on your class sheet, but it is the usual way to judge accuracy. For example a measured density of 2.71 g/mL against an accepted 2.70 g/mL gives |2.71 − 2.70| ÷ 2.70 × 100% = ${fit(pctErr, 2)}%.`),
])

// ---------- 11. The class periodic table ----------
const TABLE_ROWS = [
  ['Na', 'Sodium', '11', '22.99', '3', '1', 'metal (alkali metal)'],
  ['Mg', 'Magnesium', '12', '24.30', '3', '2', 'metal (alkaline earth)'],
  ['Al', 'Aluminum', '13', '26.98', '3', '13', 'metal'],
  ['Si', 'Silicon', '14', '28.09', '3', '14', 'metalloid'],
  ['Cl', 'Chlorine', '17', '35.45', '3', '17', 'nonmetal (halogen)'],
  ['Ar', 'Argon', '18', '39.95', '3', '18', 'nonmetal (noble gas)'],
  ['K', 'Potassium', '19', '39.10', '4', '1', 'metal (alkali metal)'],
  ['Fe', 'Iron', '26', '55.84', '4', '8', 'metal (transition metal)'],
  ['Br', 'Bromine', '35', '79.90', '4', '17', 'nonmetal (halogen)'],
  ['Sn', 'Tin', '50', '118.71', '5', '14', 'metal'],
]

const s11 = section('c1-table', 'Reading the class periodic table', 1, [
  p('Your class periodic table is a reference sheet in its own right. Every box prints **four facts**: the **atomic number** (the number of protons; it identifies the element), the **symbol**, the **name** and the **atomic mass** (the average mass in amu, which is not a whole number because most elements are a mixture of isotopes; Chapter 2 shows how it is averaged). The table is arranged by increasing atomic number, and its shape explains an enormous amount of chemistry, including the ion charges you will use to write formulas in Chapter 4.'),
  table('Reading the boxes (values printed on the class table)', ['Symbol', 'Name', 'Atomic number', 'Atomic mass', 'Period', 'Group', 'Type'], TABLE_ROWS,
    'Atomic mass is usually printed to two decimal places on the class table, so keep that precision when you use it.'),
  p('**Periods and groups.** **Periods** are the seven horizontal **rows**, numbered 1–7 from the top. The period number is the number of the outermost energy level that the atoms use (Chapter 3). **Groups** are the 18 vertical **columns**, numbered 1–18 from left to right. Elements in the same group behave alike because they have the same number of outer (valence) electrons. For the main groups 13–18 many books use the older labels 3A–8A: just subtract 10 (group 13 = 3A, group 16 = 6A, group 18 = 8A). Your sheet prints those headers awkwardly as “13/3B” and so on; ignore the letters and use the 1–18 number.'),
  table('Families you should be able to label', ['Family', 'Where it is', 'Examples', 'Typical ion'], [
    ['Alkali metals', 'group 1 (not hydrogen)', 'Li, Na, K, Rb, Cs, Fr', '+1'],
    ['Alkaline earth metals', 'group 2', 'Be, Mg, Ca, Sr, Ba, Ra', '+2'],
    ['Transition metals', 'groups 3–12 (the middle block)', 'Fe, Cu, Zn, Ag, Au', 'varies (Chapter 4)'],
    ['Halogens', 'group 17', 'F, Cl, Br, I, At', '−1'],
    ['Noble gases', 'group 18', 'He, Ne, Ar, Kr, Xe, Rn', '0 (no ion)'],
    ['Lanthanides and actinides', 'the two rows printed below the main table', 'La–Yb and Ac–No on the class sheet', 'varies'],
  ]),
  p('**Metals, nonmetals and metalloids.** A bold “stair-step” line starts at boron and zig-zags down and to the right toward astatine. **Metals** are to the **left** of the line, **nonmetals** are to the **right**, and **metalloids** sit **along** the line (typically B, Si, Ge, As, Sb and Te). Metals are shiny, conduct heat and electricity, bend without breaking, and tend to **lose** electrons. Nonmetals are dull and brittle when solid, poor conductors, and tend to **gain** or share electrons. Metalloids are in between; silicon is the famous semiconductor. Two classic exceptions to “look where the element sits”: **hydrogen** is at the top left but is a **nonmetal**, and **aluminum** touches the staircase but is a **metal**.'),
  table('Ion charges by group (the bridge to Chapters 3 and 4)', ['Group', 'Usual charge', 'What the atom does', 'Examples'], [
    ['1', '+1', 'loses 1 electron', 'Li⁺, Na⁺, K⁺'],
    ['2', '+2', 'loses 2 electrons', 'Mg²⁺, Ca²⁺, Ba²⁺'],
    ['13', '+3', 'loses 3 electrons', 'Al³⁺'],
    ['14', 'none in class', 'shares electrons (covalent bonds) instead of forming simple ions', 'C and Si share electrons'],
    ['15', '−3', 'gains 3 electrons', 'N³⁻, P³⁻'],
    ['16', '−2', 'gains 2 electrons', 'O²⁻, S²⁻'],
    ['17', '−1', 'gains 1 electron', 'F⁻, Cl⁻, Br⁻, I⁻'],
    ['18', '0', 'already has a full outer level; no ion', 'He, Ne, Ar'],
  ], 'Transition metals are not predicted by group. Ag⁺, Zn²⁺ and Cd²⁺ always have the same charge; most others (Fe, Cu, Pb, Sn …) have more than one charge, and Chapter 4 names those with a Roman numeral.'),
  rule('A quick way to get the charge', 'Group 1 → +1 and group 2 → +2: the charge equals the group number. Group 13 → group number − 10 = +3. Groups 15, 16, 17 → group number − 18 = −3, −2, −1. Metals form positive ions (cations); nonmetals form negative ions (anions, named with “-ide”: oxide, chloride, nitride). If your printed charge chart shows a number above group 14, use it only as bookkeeping; carbon and silicon normally share electrons.'),
  example('Using the class table, describe sulfur: atomic number, period, group, type and the usual ion.', [
    'Find S: atomic number 16, atomic mass 32.07, third row (period 3), column 16 (group 16).',
    'S is to the right of the stair-step line, so it is a nonmetal.',
    'Group 16 → gains 2 electrons → charge −2. The ion is S²⁻, named sulfide.',
  ], 'Z = 16, period 3, group 16, nonmetal, S²⁻ (sulfide)'),
  example('Predict the usual ion for Mg, N, Br and Ne.', [
    'Mg is in group 2 → loses 2 electrons → Mg²⁺.',
    'N is in group 15 → gains 3 electrons → N³⁻ (nitride).',
    'Br is in group 17 (a halogen) → gains 1 electron → Br⁻ (bromide).',
    'Ne is in group 18 (noble gas) → full outer level → no ion (charge 0).',
  ], 'Mg²⁺, N³⁻, Br⁻, and Ne has no ion'),
  example('Classify Na, Si, Cl and Ca as metal, nonmetal or metalloid and give the family of each.', [
    'Na: group 1, left of the stair-step → metal, alkali metal.',
    'Si: on the stair-step, group 14 → metalloid.',
    'Cl: group 17, right of the stair-step → nonmetal, halogen.',
    'Ca: group 2, left of the stair-step → metal, alkaline earth metal.',
  ], 'Na metal (alkali) · Si metalloid · Cl nonmetal (halogen) · Ca metal (alkaline earth)'),
  trap([
    'Mixing up groups and periods: periods are rows (across), groups are columns (down). “Group 17, period 3” is chlorine.',
    'Mixing up atomic number, atomic mass and mass number. Atomic number = protons (whole number, the element’s identity). Atomic mass = the weighted average mass in amu (a decimal; it is on the table). Mass number = protons + neutrons in ONE isotope (whole number; Chapter 2).',
    'Writing an ion without its charge. Cl is the atom; Cl⁻ is the chloride ion. The charge is part of the ion’s symbol.',
    'Giving transition metals a charge from the group number. They do not follow the rule; use the Roman numeral or the Type I exceptions (Ag⁺, Zn²⁺, Cd²⁺).',
    'Calling hydrogen a metal, or aluminum a nonmetal.',
    'Forgetting that metals form POSITIVE ions and nonmetals form NEGATIVE ions. If you can say “metals lose, nonmetals gain”, the sign follows.',
  ]),
  tip('To find any element fast, use the atomic number to place it: count across each period (2, 8, 8, 18, 18, 32, 32 elements per row). Anchors: He is 2, Ne is 10, Ar is 18, Kr is 36, Xe is 54, Rn is 86. Each noble gas ends a period.'),
  beyond('Quirks on the class sheet (and why ion charges follow the groups)', 'The class sheet places lutetium (71) and lawrencium (103) in group 3 under yttrium, and prints the lanthanide and actinide rows underneath. It labels groups 13–18 as “13/3B” and so on. It spells two names oddly (the correct spellings are hafnium and tantalum), and the box for gadolinium shows 200.59, which is the mass of mercury (gadolinium’s real atomic mass is 157.25). Trust the periodic trend if one box looks wrong. The ion charges follow the groups because atoms are most stable with a full outer energy level: Na⁺ has the same 10 electrons as neon, and Cl⁻ has the same 18 electrons as argon. Chapter 3 explains why.'),
])

// ---------- 12. Polyatomic ion list ----------
const POLY_ROWS = [
  ['+1', 'Ammonium', 'NH₄⁺'],
  ['−1', 'Acetate', 'C₂H₃O₂⁻ (or CH₃COO⁻)'],
  ['−1', 'Hypochlorite', 'ClO⁻'],
  ['−1', 'Bicarbonate (hydrogen carbonate)', 'HCO₃⁻'],
  ['−1', 'Iodate', 'IO₃⁻'],
  ['−1', 'Bromate', 'BrO₃⁻'],
  ['−1', 'Nitrate', 'NO₃⁻'],
  ['−1', 'Chlorate', 'ClO₃⁻'],
  ['−1', 'Nitrite', 'NO₂⁻'],
  ['−1', 'Chlorite', 'ClO₂⁻'],
  ['−1', 'Permanganate', 'MnO₄⁻'],
  ['−1', 'Cyanide', 'CN⁻'],
  ['−1', 'Perchlorate', 'ClO₄⁻'],
  ['−1', 'Formate', 'CHO₂⁻'],
  ['−1', 'Thiocyanate', 'SCN⁻'],
  ['−1', 'Hydroxide', 'OH⁻'],
  ['−2', 'Carbonate', 'CO₃²⁻'],
  ['−2', 'Peroxide', 'O₂²⁻'],
  ['−2', 'Chromate', 'CrO₄²⁻'],
  ['−2', 'Sulfate', 'SO₄²⁻'],
  ['−2', 'Dichromate', 'Cr₂O₇²⁻'],
  ['−2', 'Sulfite', 'SO₃²⁻'],
  ['−2', 'Oxalate', 'C₂O₄²⁻'],
  ['−3', 'Arsenate', 'AsO₄³⁻'],
  ['−3', 'Phosphite', 'PO₃³⁻'],
  ['−3', 'Phosphate', 'PO₄³⁻'],
]

const s12 = section('c1-polyatomic', 'The polyatomic ion list (your third reference sheet)', 2, [
  p('The third reference sheet your teacher gave for this chapter is the **Polyatomic Ion List**. A polyatomic ion is a group of atoms that stays together and carries one overall charge, for example the nitrate ion NO₃⁻. You will use the list heavily in Chapter 4 (naming and writing ionic formulas), but it is a reference sheet, so you should be able to read it and recognize patterns now. Your sheet writes the charge after the formula as “(NH4)+1”, “(SO4)-2”; this guide writes the same thing as NH₄⁺ and SO₄²⁻.'),
  table('Polyatomic ions (class sheet)', ['Charge', 'Name', 'Formula'], POLY_ROWS,
    'Ammonium is the only positive ion on the list. The charge belongs to the whole group of atoms.'),
  list([
    '**-ate and -ite:** an -ite ion has ONE FEWER oxygen than the -ate ion and the SAME charge: nitrate NO₃⁻ → nitrite NO₂⁻; sulfate SO₄²⁻ → sulfite SO₃²⁻; phosphate PO₄³⁻ → phosphite PO₃³⁻; chlorate ClO₃⁻ → chlorite ClO₂⁻.',
    '**The chlorine family:** perchlorate ClO₄⁻ (one more O than chlorate), chlorate ClO₃⁻, chlorite ClO₂⁻, hypochlorite ClO⁻ (one fewer O than chlorite). Bromate BrO₃⁻ and iodate IO₃⁻ follow the chlorate pattern.',
    '**“Bi-” means hydrogen:** bicarbonate = hydrogen carbonate HCO₃⁻. Adding H⁺ to carbonate CO₃²⁻ makes the charge −1.',
    '**Parentheses:** when a formula needs more than one of a polyatomic ion, put the ion in parentheses: Ca(NO₃)₂, Mg(OH)₂. Chapter 4 explains why.',
  ]),
  tip('Memory aid for the five most common -ate ions: “**N**ick the **C**amel **a**te a **C**lam for **S**upper in **P**hoenix” = **N**itrate NO₃⁻, **C**arbonate CO₃²⁻, **C**hlorate ClO₃⁻, **S**ulfate SO₄²⁻, **P**hosphate PO₄³⁻. Then drop one O for the -ite version.'),
  example('Starting from chlorate, ClO₃⁻, write the formulas of chlorite, perchlorate and hypochlorite.', [
    'Chlorate is ClO₃⁻ (3 oxygens).',
    'Chlorite has one fewer O than chlorate: ClO₂⁻.',
    'Perchlorate has one MORE O than chlorate: ClO₄⁻.',
    'Hypochlorite has one fewer O than chlorite: ClO⁻. All four have charge −1.',
  ], 'chlorite ClO₂⁻ · perchlorate ClO₄⁻ · hypochlorite ClO⁻'),
  example('Name SO₃²⁻ and PO₃³⁻.', [
    'SO₃²⁻ has one fewer O than sulfate (SO₄²⁻), so it is sulfite.',
    'PO₃³⁻ has one fewer O than phosphate (PO₄³⁻), so it is phosphite.',
  ], 'sulfite and phosphite'),
  trap([
    'Peroxide O₂²⁻ versus oxide O²⁻: peroxide is a two-oxygen ion with a −2 charge; oxide is a single O atom with a −2 charge.',
    'Ammonium NH₄⁺ versus ammonia NH₃. Ammonia is a neutral molecule; ammonium is the +1 ion.',
    'Chromate CrO₄²⁻ versus dichromate Cr₂O₇²⁻: dichromate has two chromium atoms and seven oxygens. Both are −2.',
    'Changing a subscript changes the ion. NO₃⁻ is nitrate and NO₂⁻ is nitrite. Never “fix” an ion by changing its subscripts.',
    'Forgetting the whole ion carries the charge. In SO₄²⁻ the −2 belongs to the entire SO₄ group, not to the oxygen.',
  ]),
])

// ---------- 13. Reference-sheet strategy ----------
const runner = convert('6.0', 6.0, 'm/s', [[1, 'km', 1000, 'm'], [0.6215, 'mi', 1, 'km'], [3600, 's', 1, 'h']], 2, { goal: 'mi/h', cancel: 'm, km and s' })

const s13 = section('c1-strategy', 'Reference-sheet strategy and the self-check routine', 2, [
  p('Having the sheet in front of you is only useful if you grab the **right equality quickly**. Most mistakes in this chapter are not hard arithmetic. They are the wrong equality, the wrong orientation, a skipped unit, or a missed rounding instruction. This section is the checklist to run on every problem.'),
  table('Which sheet entry for which question?', ['If the problem has…', 'Grab this', 'Watch for'], [
    ['km, g, mg, nm, µL … (two metric units)', 'prefix table: subtract the exponents', 'direction (smaller unit → bigger number); nm → m is 10⁻⁹'],
    ['in, cm, ft, yd, m', '1 in = 2.54 cm; 1 yd = 3 ft = 36 in = 0.9144 m; 1 m = 39.37 in', '1 ft = 12 in is derived from 3 ft = 36 in'],
    ['mi, km, ft', '1 mi = 5280 ft = 1.609 km; 1 km = 0.6215 mi', 'pick the member of the equality that matches your units'],
    ['lb, kg, g, ton, oz (mass)', '454 g = 1 lb; 1 kg = 2.2 lb; 16 oz = 1 lb; 1 ton = 2000 lb', 'mass ounces are not fluid ounces'],
    ['gal, qt, pt, cups, L, mL, fluid oz', '1 gal = 3.78 L; 1 L = 1.0567 qt; 1 gal = 4 qt = 128 oz; 1 qt = 2 pt = 32 oz; 1 pt = 2 cups = 16 oz', 'use the direct equality when one exists'],
    ['cm², m², cm³, m³', 'the length equality, squared or cubed; 1 mL = 1 cm³', 'square or cube the number AND the unit'],
    ['s, min, h, d, yr', '1 min = 60 s; 1 h = 60 min; 1 d = 24 h; 1 yr = 365 d', 'every hop needs its own factor'],
    ['atm, torr, mm Hg, kPa, psi', '1 atm = 760 torr = 760 mm Hg = 101.325 kPa = 14.7 psi', 'everything connects through the atm'],
    ['cal, J, kJ', '1 cal = 4.184 J; 1 kJ = 1000 J', 'a joule is the smaller unit'],
    ['°F, °C, K', 'the three temperature formulas (not factors)', 'K = °C + 273; no 273 for a change ΔT'],
    ['wavelength, frequency, photon energy', 'c = 3.00 × 10⁸ m/s; h = 6.63 × 10⁻³⁴ J·s', 'convert nm to m first'],
    ['grams or milliliters of water', '1 g/mL = 1 g/cm³', 'only for water'],
    ['atoms, molecules, formula units, moles', '6.02 × 10²³ per mol', 'scientific notation'],
    ['gas pressure, volume, moles, temperature', 'R = 0.0821 (atm) or 8.314 (kPa)', 'match R to the pressure unit; use kelvin'],
    ['ion charge, formulas, names', 'the periodic table charges by group and the polyatomic ion list', 'transition metals vary'],
  ]),
  steps('The self-check routine: U · M · S · L', [
    '**U**nits: draw the cancel marks. Does exactly the goal unit remain?',
    '**M**agnitude: is the number the right size? A smaller unit means a bigger number. Compare with an anchor (1 in ≈ 2.5 cm, 1 kg ≈ 2.2 lb, body temperature 37 °C).',
    '**S**ig figs: count the sig figs of the measured numbers, ignore exact ones, and round once at the end. Read the instruction line for a different rule.',
    '**L**abel: write the unit, the sign if needed, and use scientific notation when zeros would hide the sig figs.',
  ]),
  example('A runner’s speed is 6.0 m/s. What is that in miles per hour? Run the U · M · S · L check on the answer.', [
    'Plan: m/s → mi/h. Convert the distance, m → km → mi, and the time, s → h. The sheet has 1 km = 0.6215 mi and 1 h = 60 min = 3600 s.',
    '6.0 m/s × (1 km / 1000 m) × (0.6215 mi / 1 km) × (3600 s / 1 h): m, km and s cancel and mi/h is left. ✔ (U)',
    `6.0 × 0.6215 × 3600 ÷ 1000 = ${trim(runner.value)} mi/h.`,
    'Magnitude: 1 m/s is about 2.2 mi/h, so 6 m/s should be about 13. ✔ (M)',
    `Sig figs: 6.0 has 2, so round to 2: ${runner.answer}. ✔ (S, L)`,
  ], runner.answer),
  ex('A 2.00 L bottle of water holds how many fluid ounces? (Use L → qt → oz.)', '2.00', 2.00, 'L', [[1.0567, 'qt', 1, 'L'], [32, 'oz', 1, 'qt']], 3),
  list([
    'If you freeze, write the **given** with its unit and the **goal** with its unit. The units alone often show the route.',
    'Copy each equality from the sheet exactly as printed (1.0567, not 1.067) and check both numbers against their units.',
    'Do a quick estimate with round numbers before you use the calculator, so a typo shows up immediately.',
    'Write conversions on one line so you can see every unit cancel; do not do conversions in your head.',
    'Do all unit conversions first, then use the formula (for example convert nm to m, then use c = λν).',
  ]),
  trap([
    'Answering in the wrong unit. Read the last line of the question: “in kilometers”, “in kelvin”, “in joules”.',
    'Ignoring the rounding instruction (“nearest whole number”, “3 sig figs”, “scientific notation”).',
    'Copying an equality wrong from the sheet, or using the wrong member of a multi-way equality.',
    'Treating the temperature formulas like conversion factors. They contain a “− 32”, “+ 32” or “+ 273” that a multiplying factor cannot have.',
    'Doing the arithmetic in your head and skipping the units. Units are the error detector.',
    'Giving a bare number. Without a unit, the answer is incomplete.',
  ]),
  beyond('Why scientists build conversions this way', 'Factor-label is more than a school trick: it is called dimensional analysis, and engineers and scientific software use it to check formulas. If the units of the answer are not the units you expected, the formula or a conversion is wrong, no matter how plausible the number looks. The habits you build on these problems (write every unit, cancel on paper, check the size of the answer) carry straight into the gas, heat and mole calculations of later chapters.'),
])

export const sections = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13]
export default sections
