// Chapter 1 practice bank: drill + two cumulative-exam pools (A and B). Every numeric answer is computed here
// from the same helpers the notes use; tools/keys-ch1.test.mjs re-derives each one independently.
import { mc, num, txt, multi, inExam } from '../build.js'
import { convert, metricConvert, tempConvert, fit, trim } from './ch1-notes.js'
import { sci, fixed } from '../../sci.js'

export const T = {
  pre: 'Metric prefixes',
  fl: 'Factor-label',
  av: 'Area & volume',
  temp: 'Temperature',
  ec: 'Energy, pressure & constants',
  sf: 'Sig figs & notation',
  ad: 'Accuracy & density',
  pt: 'Periodic table & charges',
  ref: 'Reference sheets & table',
}
const SHEET = 'Class reference sheet'

// ---------- constructors ----------
// Multiple choice with the right answer slotted into a rotating position so the key is never lopsided.
const POSITIONS = [2, 0, 3, 1, 1, 3, 0, 2]
let slot = 0
const mcq = (id, topic, prompt, right, wrong, why, o = {}) => {
  const pos = POSITIONS[slot++ % POSITIONS.length]
  const choices = [...wrong]
  choices.splice(pos, 0, right)
  return mc(id, topic, prompt, choices, pos, why, o)
}
// Factor-label numeric item built from a chain of [top, topUnit, bottom, bottomUnit] factors.
const cv = (id, topic, prompt, vs, v, unit, factors, sf, o = {}) => {
  const { source, hint, lead, ...opt } = o
  const r = convert(vs, v, unit, factors, sf, opt)
  return num(id, topic, prompt, r.value, r.answer, { sf, steps: lead ? [lead, ...r.lines] : r.lines, source: source ?? SHEET, ...(hint && { hint }) })
}
const mt = (id, prompt, vs, v, from, to, base, sf, o = {}) => {
  const r = metricConvert(vs, v, from, to, base, sf)
  return num(id, T.pre, prompt, r.value, r.answer, { sf, steps: r.lines, source: SHEET, ...o })
}
const tp = (id, prompt, vs, v, from, to, sf, o = {}) => {
  const r = tempConvert(vs, v, from, to, sf)
  return num(id, T.temp, prompt, r.value, r.answer, { sf, steps: r.lines, source: SHEET, ...o })
}
// Numeric item with hand-written work lines (the value itself is still computed by the caller).
const calc = (id, topic, prompt, value, sf, unit, steps, o = {}) => {
  const { sciForm, plainForm, ...rest } = o
  const text = sciForm ? sci(value, sf) : plainForm ? fixed(value, sf) : fit(value, sf)
  return num(id, topic, prompt, value, `${text}${unit ? ` ${unit}` : ''}`, { sf, steps, ...rest })
}

// ---------- DRILL ----------
const mgFromG = 0.0045
const drill = [
  // --- Metric prefixes ---
  mcq('c1-d01', T.pre, 'Which prefix and symbol stand for 10⁻⁶ on your reference sheet?', 'micro, µ',
    ['milli, m', 'nano, n', 'mega, M'],
    'Micro (µ) is 10⁻⁶, a millionth. Milli is 10⁻³ (a thousandth, only three powers), nano is 10⁻⁹, and capital M mega is 10⁶ (a million, the opposite sign). Check the sign AND the size.', { source: SHEET }),
  mcq('c1-d02', T.pre, 'How many grams are in 1 Mg (one megagram)?', '10⁶ g (1,000,000 g)',
    ['10³ g (1000 g)', '10⁻⁶ g (0.000001 g)', '10⁹ g (1,000,000,000 g)'],
    'Mega (M) is 10⁶, so 1 Mg = 10⁶ g. 1000 g is a kilogram (k = 10³). 10⁻⁶ g is a microgram: the sign is wrong. 10⁹ g is a gigagram, which is not on the sheet.', { source: SHEET }),
  mt('c1-d03', 'Convert 2.5 km to meters.', '2.5', 2.5, 'k', '', 'm', 2),
  mt('c1-d04', 'Convert 425 mg to grams.', '425', 425, 'm', '', 'g', 3),
  mt('c1-d05', 'Convert 3.2 L to milliliters.', '3.2', 3.2, '', 'm', 'L', 2),
  mt('c1-d06', 'Convert 6.0 µg to grams. Give the answer in scientific notation.', '6.0', 6.0, 'μ', '', 'g', 2),
  mt('c1-d07', 'A photon has a wavelength of 434 nm. Convert 434 nm to meters.', '434', 434, 'n', '', 'm', 3, { source: 'Waves & Particles notes (434 nm example)' }),
  mt('c1-d08', 'Convert 0.75 Mg to kilograms.', '0.75', 0.75, 'M', 'k', 'g', 2),
  mt('c1-d09', 'Convert 8.20 × 10⁴ pm to nanometers.', '8.20 × 10⁴', 8.20e4, 'p', 'n', 'm', 3),
  mcq('c1-d10', T.pre, `A mass is 0.0045 g. Which value is the SAME mass written in milligrams?`, `${fit(mgFromG * 1e3, 2)} mg`,
    [`${fit(mgFromG / 1e3, 2)} mg`, `${fit(mgFromG * 1e2, 2)} mg`, `${fit(mgFromG * 1e6, 2)} mg`],
    `Milli is 10⁻³, so 1 g = 1000 mg and the number gets 1000 times bigger: 0.0045 × 1000 = ${fit(mgFromG * 1e3, 2)} mg. The 10⁻⁶ answer moved the decimal the wrong way (÷ 1000). The 0.45 answer moved only 2 places (that is centi). The 10³ answer used the micro jump (10⁶).`),
  mcq('c1-d11', T.pre, 'Which list puts the units in order from SMALLEST to LARGEST?', 'pg, ng, µg, mg, g, kg',
    ['kg, g, mg, µg, ng, pg', 'pg, µg, ng, mg, g, kg', 'pg, ng, mg, µg, g, kg'],
    'Smallest to largest follows the exponents from most negative to most positive: pico 10⁻¹², nano 10⁻⁹, micro 10⁻⁶, milli 10⁻³, base 10⁰, kilo 10³. The first wrong list is largest to smallest; the other two swap micro with nano, or milli with micro.', { source: SHEET }),

  // --- Factor-label, single and multi-step ---
  cv('c1-d12', T.fl, 'How many liters are in 2.00 gallons?', '2.00', 2.00, 'gal', [[3.78, 'L', 1, 'gal']], 3),
  cv('c1-d13', T.fl, 'A trail is 6.20 miles long. How many kilometers is that?', '6.20', 6.20, 'mi', [[1.609, 'km', 1, 'mi']], 3),
  cv('c1-d14', T.fl, 'Convert 12.0 inches to meters.', '12.0', 12.0, 'in', [[2.54, 'cm', 1, 'in'], [1, 'm', 100, 'cm']], 3),
  cv('c1-d15', T.fl, 'A student has a mass of 150. pounds. Use 1 kg = 2.2 lb to find the mass in kilograms.', '150.', 150, 'lb', [[1, 'kg', 2.2, 'lb']], 3,
    { hint: 'Put lb on the bottom so it cancels.' }),
  mcq('c1-d16', T.fl, 'You want to convert 30.0 cm to inches. Which set-up is correct?', '30.0 cm × (1 in / 2.54 cm)',
    ['30.0 cm × (2.54 cm / 1 in)', '30.0 cm × (39.37 in / 1 cm)', '30.0 cm × (2.54 in / 1 cm)'],
    'The unit you want to cancel (cm) must be on the BOTTOM of the factor, with inches on top: (1 in / 2.54 cm). The first wrong choice is flipped, so cm does not cancel. The second uses 39.37 in, which is per METER, not per centimeter. The third pairs 2.54 with the wrong units.',
    { source: SHEET }),
  cv('c1-d17', T.fl, 'How many quarts are in 3.50 liters? (1 L = 1.0567 qt)', '3.50', 3.50, 'L', [[1.0567, 'qt', 1, 'L']], 3),
  cv('c1-d18', T.fl, 'A mass is 2270 g. Use 454 g = 1 lb to find the mass in pounds.', '2270', 2270, 'g', [[1, 'lb', 454, 'g']], 3,
    { why: '2270 has 3 significant figures (the trailing zero is only a placeholder)' }),
  cv('c1-d19', T.fl, 'A board is 5.00 ft long. How many centimeters is that? (Use 1 ft = 12 in, which comes from 3 ft = 36 in.)', '5.00', 5.00, 'ft', [[12, 'in', 1, 'ft'], [2.54, 'cm', 1, 'in']], 3),
  cv('c1-d20', T.fl, 'A drink is 16.0 fluid ounces. How many milliliters is that? (Go oz → qt → L → mL.)', '16.0', 16.0, 'oz', [[1, 'qt', 32, 'oz'], [1, 'L', 1.0567, 'qt'], [1000, 'mL', 1, 'L']], 3),
  (() => {
    const r = convert('2.00', 2.00, 'mi', [[5280, 'ft', 1, 'mi'], [12, 'in', 1, 'ft'], [2.54, 'cm', 1, 'in']], 3)
    return multi('c1-d21', T.fl, 'Fill in the three-unit conversion line for 2.00 mi → cm: 2.00 mi × (___ ft / 1 mi) × (12 in / 1 ft) × (___ cm / 1 in) = ___ cm.', [
      { label: 'ft in 1 mi', type: 'num', value: 5280, exact: true },
      { label: 'cm in 1 in', type: 'num', value: 2.54, sf: 3 },
      { label: 'Answer (cm)', type: 'num', value: r.value, sf: 3 },
    ], { answer: `5280 ft · 2.54 cm · ${r.answer}`, steps: r.lines, source: SHEET, hint: 'Each unit on the bottom must cancel the unit on top of the factor before it.' })
  })(),
  (() => {
    const r = convert('2.25', 2.25, 'h', [[60, 'min', 1, 'h'], [60, 's', 1, 'min']], 3)
    return multi('c1-d22', T.fl, 'A movie is 2.25 h long. Fill in the line: 2.25 h × (___ min / 1 h) × (___ s / 1 min) = ___ s.', [
      { label: 'min in 1 h', type: 'num', value: 60, exact: true },
      { label: 's in 1 min', type: 'num', value: 60, exact: true },
      { label: 'Answer (s)', type: 'num', value: r.value, sf: 3 },
    ], { answer: `60 min · 60 s · ${r.answer}`, steps: r.lines, source: SHEET })
  })(),
  cv('c1-d23', T.fl, 'A faucet delivers 2.40 gal/min. Express that rate in mL/s. (1 gal = 3.78 L)', '2.40', 2.40, 'gal/min',
    [[3.78, 'L', 1, 'gal'], [1000, 'mL', 1, 'L'], [1, 'min', 60, 's']], 3, { goal: 'mL/s', cancel: 'gal, L and min' }),
  cv('c1-d24', T.fl, 'A cyclist rides at 85 km/h. What is that in m/s?', '85', 85, 'km/h', [[1000, 'm', 1, 'km'], [1, 'h', 3600, 's']], 2, { goal: 'm/s', cancel: 'km and h' }),

  // --- Energy, pressure and constants ---
  cv('c1-d25', T.ec, 'Convert 1.50 atm to torr.', '1.50', 1.50, 'atm', [[760, 'torr', 1, 'atm']], 3),
  cv('c1-d26', T.ec, 'A pressure reads 645 torr. What is that in atm?', '645', 645, 'torr', [[1, 'atm', 760, 'torr']], 3),
  cv('c1-d27', T.ec, 'Convert 2.00 atm to psi.', '2.00', 2.00, 'atm', [[14.7, 'psi', 1, 'atm']], 3),
  cv('c1-d28', T.ec, 'A gas pressure is 98.0 kPa. Convert it to torr. (Go kPa → atm → torr.)', '98.0', 98.0, 'kPa', [[1, 'atm', 101.325, 'kPa'], [760, 'torr', 1, 'atm']], 3),
  cv('c1-d29', T.ec, 'A food sample releases 85.0 cal of heat. How many joules is that?', '85.0', 85.0, 'cal', [[4.184, 'J', 1, 'cal']], 3),
  cv('c1-d30', T.ec, 'A reaction gives off 2.50 kJ. How many calories is that? (Go kJ → J → cal.)', '2.50', 2.50, 'kJ', [[1000, 'J', 1, 'kJ'], [1, 'cal', 4.184, 'J']], 3),
  mcq('c1-d31', T.ec, 'You must convert a wavelength to a frequency. Which constant from your sheet do you need?', 'Speed of light, c = 3.00 × 10⁸ m/s',
    ['Planck’s constant, h = 6.63 × 10⁻³⁴ J·s', 'Avogadro’s number, 6.02 × 10²³ per mol', 'Ideal gas constant, R = 0.0821 L·atm/(mol·K)'],
    'Wavelength and frequency are linked by c = λν, so you need the speed of light (and the wavelength in meters). Planck’s constant converts frequency to ENERGY, not to wavelength. Avogadro’s number counts particles, and R is for gases.',
    { source: SHEET }),
  mcq('c1-d32', T.ec, 'A gas pressure is given as 101.3 kPa. Which value of R do you use?', '8.314 L·kPa/(mol·K)',
    ['0.0821 L·atm/(mol·K)', '6.63 × 10⁻³⁴ J·s', '3.00 × 10⁸ m/s'],
    'The pressure unit must match the R you pick: kPa goes with 8.314 L·kPa/(mol·K). The 0.0821 value is for atm, h is Planck’s constant (energy of light), and 3.00 × 10⁸ m/s is the speed of light.', { source: SHEET }),
  mcq('c1-d33', T.ec, 'In E = hν, the constant h is 6.63 × 10⁻³⁴ J·s and ν is in Hz (1/s). What unit does E have?', 'joules (J)',
    ['joule-seconds (J·s)', 'joules per second (J/s)', 'meters (m)'],
    'Check the units like a factor-label chain: (J·s) × (1/s). The seconds cancel and joules remain. J·s is the unit of h itself, J/s would be watts, and meters is a length.', { source: SHEET }),
  mcq('c1-d34', T.ec, 'Which statement about 1 atm is correct on the class sheet?', '1 atm = 760 torr = 760 mm Hg = 101.325 kPa',
    ['1 atm = 760 torr = 76 mm Hg = 101.325 kPa', '1 atm = 760 torr = 760 mm Hg = 14.7 kPa', '1 atm = 1000 torr = 1000 mm Hg = 101.325 kPa'],
    'The sheet reads 1 atm = 760 torr = 760 mm Hg = 101.325 kPa = 14.7 psi. The torr and the mm Hg are the same size. 14.7 belongs to psi (not kPa), and 1 atm is 760, not 1000, torr.', { source: SHEET }),
]

const drill2 = [
  // --- Area and volume ---
  cv('c1-d35', T.av, 'Convert 3.75 m² to cm².', '3.75', 3.75, 'm²', [[1e4, 'cm²', 1, 'm²']], 3,
    { lead: 'Area needs the length factor squared: 1 m = 100 cm, so (100 cm / 1 m)² = (10⁴ cm² / 1 m²).' }),
  cv('c1-d36', T.av, 'A sample has a volume of 725 cm³. How many liters is that? (1 mL = 1 cm³)', '725', 725, 'cm³', [[1, 'mL', 1, 'cm³'], [1, 'L', 1000, 'mL']], 3),
  cv('c1-d37', T.av, 'A tank holds 2.5 m³ of water. How many liters is that?', '2.5', 2.5, 'm³', [[1e6, 'cm³', 1, 'm³'], [1, 'mL', 1, 'cm³'], [1, 'L', 1000, 'mL']], 2,
    { lead: 'Volume needs the length factor cubed: (100 cm / 1 m)³ = (10⁶ cm³ / 1 m³). Then cm³ → mL → L.' }),
  mcq('c1-d38', T.av, 'One meter is 100 cm. How many cubic centimeters are in 1 cubic meter?', '10⁶ cm³ (1,000,000)',
    ['10² cm³ (100)', '10⁴ cm³ (10,000)', '10³ cm³ (1,000)'],
    'For a volume you cube the whole factor: (100 cm)³ = 100³ cm³ = 10⁶ cm³. 100 forgot to square/cube at all, 10,000 only squared it (that is the area factor m² → cm²), and 1,000 is the number of cm³ in a LITER.', { source: SHEET }),
  cv('c1-d39', T.av, 'A square tile has an area of 4.00 in². What is its area in cm²?', '4.00', 4.00, 'in²', [[+(2.54 ** 2).toFixed(4), 'cm²', 1, 'in²']], 3,
    { lead: 'Square the whole inch factor: (2.54 cm / 1 in)² = (6.4516 cm² / 1 in²).' }),
  cv('c1-d40', T.av, 'Ethanol has a density of 0.789 g/mL. Express it in kg/m³. (1 mL = 1 cm³, and 1 m³ = 10⁶ cm³.)', '0.789', 0.789, 'g/mL',
    [[1, 'kg', 1000, 'g'], [1e6, 'mL', 1, 'm³']], 3, { goal: 'kg/m³', cancel: 'g and mL', lead: 'Two conversions: grams → kilograms (top) and mL → m³ (bottom). The mL is on the bottom of the given, so the mL factor puts mL on top.' }),

  // --- Temperature ---
  tp('c1-d41', 'Convert 72.0 °F to °C.', '72.0', 72.0, 'F', 'C', 3),
  tp('c1-d42', 'Convert 25 °C to kelvin.', '25', 25, 'C', 'K', 3),
  tp('c1-d43', 'Liquid nitrogen boils at 77 K. Convert 77 K to °C.', '77', 77, 'K', 'C', 3),
  tp('c1-d44', 'Convert 37.0 °C to °F.', '37.0', 37.0, 'C', 'F', 3),
  tp('c1-d45', 'Convert 320. K to °F. (Go through Celsius.)', '320.', 320, 'K', 'F', 3),
  calc('c1-d46', T.temp, 'Water warms from 18.5 °C to 63.2 °C. What is ΔT in kelvin?', 63.2 - 18.5, 3, 'K', [
    'ΔT = T(final) − T(initial) = 63.2 − 18.5 = 44.7 °C.',
    'A change of 1 °C equals a change of 1 K, so ΔT in kelvin is the same number: 44.7 K. Do NOT add 273 to a change.',
  ], { source: 'Specific Heat WS (ΔT)' }),
  mcq('c1-d47', T.temp, 'Which formula does your class sheet give for converting Celsius to kelvin?', 'K = °C + 273',
    ['K = °C − 273', 'K = °C + 273.15', 'K = (°C × 9/5) + 32'],
    'The class sheet says K = °C + 273 (so 25 °C = 298 K). Subtracting is the formula for kelvin → Celsius. 273.15 is the more precise value, but the class sheet uses 273, so use 273. (°C × 9/5) + 32 is the Celsius → Fahrenheit formula.', { source: SHEET }),
  mcq('c1-d48', T.temp, 'A solution warms by 12 °C. What is the temperature CHANGE in kelvin?', 'ΔT = 12 K',
    ['ΔT = 285 K', 'ΔT = −261 K', 'ΔT = 21.6 K'],
    'A change of 1 °C is exactly a change of 1 K, so a 12 °C rise is a 12 K rise. 285 K adds 273 to a change (you only add 273 to an actual temperature). −261 K subtracts 273 for no reason. 21.6 applies the 9/5 factor, which gives the change in °F, not K.'),
  mcq('c1-d49', T.temp, 'Which is the correct way to write the freezing point of water on the Kelvin scale?', '273 K',
    ['273 °K', '−273 K', '373 K'],
    'Water freezes at 0 °C = 273 K (0 + 273). Kelvin is written WITHOUT a degree sign, so 273 °K is wrong. −273 is absolute zero in °C, and 373 K is the boiling point.', { source: SHEET }),
  mcq('c1-d50', T.temp, 'Which of these temperatures is IMPOSSIBLE?', '−5 K',
    ['−5 °C', '−5 °F', '5 K'],
    'Kelvin starts at absolute zero (0 K), so no temperature can be below 0 K: −5 K is impossible. −5 °C and −5 °F are ordinary cold winter temperatures, and 5 K is very cold but above absolute zero.'),

  // --- Significant figures and scientific notation ---
  mcq('c1-d51', T.sf, 'How many significant figures are in 0.00450?', '3',
    ['6', '2', '5'],
    'Leading zeros never count, but the 4, the 5 and the trailing 0 after the decimal point do: 3 significant figures. 6 counts every digit. 2 forgets the trailing zero. 5 drops only the zero before the decimal point.'),
  multi('c1-d52', T.sf, 'State the number of significant figures in each: 1.050 · 0.0072 · 3000 · 3000. · 6.02 × 10²³', [
    { label: '1.050', type: 'num', value: 4, exact: true },
    { label: '0.0072', type: 'num', value: 2, exact: true },
    { label: '3000', type: 'num', value: 1, exact: true },
    { label: '3000.', type: 'num', value: 4, exact: true },
    { label: '6.02 × 10²³', type: 'num', value: 3, exact: true },
  ], { steps: [
    '1.050: the captive 0 and the trailing 0 (after a decimal point) count: 4.',
    '0.0072: leading zeros never count: 2.',
    '3000 (no decimal point): trailing zeros do not count: 1. 3000. (decimal point shown): all four count: 4.',
    '6.02 × 10²³: every digit of the coefficient counts, the power of ten does not: 3.',
  ], source: 'Sig-fig rules' }),
  calc('c1-d53', T.sf, 'Multiply with the correct number of significant figures: 2.35 × 4.1', 2.35 * 4.1, 2, '', [
    '2.35 has 3 significant figures and 4.1 has 2, so the answer gets 2.',
    'Calculator: 2.35 × 4.1 = 9.635.',
    'Round to 2 sig figs: the first dropped digit is 3, so leave it: 9.6.',
  ]),
  calc('c1-d54', T.sf, 'Add with the correct number of decimal places (grams): 5.82 + 0.0036 + 12.1', 5.82 + 0.0036 + 12.1, 3, 'g', [
    'Adding: the answer takes the fewest decimal places. 5.82 has 2, 0.0036 has 4, and 12.1 has 1, so the answer gets 1 decimal place.',
    'Calculator: 5.82 + 0.0036 + 12.1 = 17.9236.',
    'Round to 1 decimal place: 17.9|236. The first dropped digit is 2, so leave the 9 alone: 17.9 g.',
  ]),
  calc('c1-d55', T.sf, 'A runner covers 100.0 m in 12.5 s. What is the speed in m/s? Keep the right number of significant figures.', 100.0 / 12.5, 3, 'm/s', [
    '100.0 has 4 significant figures and 12.5 has 3. Dividing: the fewest is 3.',
    'Calculator: 100.0 ÷ 12.5 = 8 (the calculator drops the zeros).',
    'Write 3 significant figures: 8.00 m/s. The trailing zeros are significant here, so you must put them back.',
  ]),
  mcq('c1-d56', T.sf, 'A length is 12.0 in. What is it in centimeters, with the correct significant figures? (1 in = 2.54 cm)', '30.5 cm',
    ['30.48 cm', '30 cm', '30.4 cm'],
    '12.0 × 2.54 = 30.48. The sheet’s 2.54 is exact (a definition), so 12.0 decides: 3 significant figures → 30.5 (30.48 rounds UP because the dropped digit is 8). 30.48 keeps too many digits, 30 keeps too few, and 30.4 truncates instead of rounding.', { source: SHEET }),
  mcq('c1-d57', T.sf, 'Which choice writes 450 (2 significant figures) in proper scientific notation?', '4.5 × 10²',
    ['0.45 × 10³', '45 × 10¹', '450 × 10⁰'],
    'Proper form needs a coefficient from 1 up to (but not including) 10: 4.5 × 10². The other three equal 450 but their coefficients (0.45, 45, 450) are not between 1 and 10.'),
  calc('c1-d58', T.sf, 'Write 0.00000063 in scientific notation (2 significant figures).', 6.3e-7, 2, '', [
    'Move the decimal point to just after the first non-zero digit: 0.00000063 → 6.3 (7 places to the right).',
    'Moving RIGHT for a number smaller than 1 gives a NEGATIVE exponent: 10⁻⁷.',
  ], { sciForm: true }),
  calc('c1-d59', T.sf, 'Divide: (3.00 × 10⁸) ÷ (5.20 × 10⁻⁷). This is a frequency in Hz when the numbers are c and a wavelength in meters.', 3.00e8 / 5.20e-7, 3, 'Hz', [
    'Divide the coefficients: 3.00 ÷ 5.20 = 0.5769.',
    'Subtract the exponents: 8 − (−7) = 15, so 0.5769 × 10¹⁵.',
    'Renormalize to 5.769 × 10¹⁴ and round to 3 sig figs.',
  ], { sciForm: true, source: 'Waves & Particles notes (c = λν)' }),
  calc('c1-d60', T.sf, 'Multiply: (6.63 × 10⁻³⁴ J·s) × (2.0 × 10¹⁵ 1/s)', 6.63e-34 * 2.0e15, 2, 'J', [
    'Multiply the coefficients: 6.63 × 2.0 = 13.26.',
    'Add the exponents: −34 + 15 = −19, so 13.26 × 10⁻¹⁹ J.',
    'Renormalize: 1.326 × 10⁻¹⁸ J. The factor 2.0 has 2 sig figs, so round to 1.3 × 10⁻¹⁸ J.',
  ], { sciForm: true, source: 'Waves & Particles notes (E = hν)' }),
  mcq('c1-d61', T.sf, 'On a calculator with an EE key, how do you enter 6.02 × 10²³?', '6.02 EE 23',
    ['6.02 × 10 EE 23', '6.02 EE (−) 23', '6.02 × 23'],
    'The EE key already means “× 10 to the power”, so type 6.02 EE 23. Typing × 10 first multiplies by an extra 10 (6.02 × 10 × 10²³ = 6.02 × 10²⁴). (−) would make the exponent negative, and 6.02 × 23 is not scientific notation at all.'),
  calc('c1-d62', T.sf, 'Write 3.5 × 10⁻⁴ in standard form.', 3.5e-4, 2, '', [
    'The exponent is −4, so move the decimal point 4 places to the LEFT.',
    '3.5 → 0.00035 (two sig figs: 3 and 5).',
  ], { plainForm: true }),
  mcq('c1-d63', T.sf, 'Round 2.4949 to 3 significant figures.', '2.49',
    ['2.50', '2.5', '2.495'],
    'Look only at the first digit you drop. For 3 sig figs the kept digits are 2.49 and the first dropped digit is 4, so the answer stays 2.49. 2.50 comes from rounding twice (2.4949 → 2.495 → 2.50), which is a mistake. 2.5 is only 2 sig figs, and 2.495 is 4.'),

  // --- Accuracy, precision, density ---
  mcq('c1-d64', T.ad, 'A student weighs a 10.00 g standard three times and gets 10.52 g, 10.51 g and 10.53 g. The results are…', 'precise but not accurate',
    ['accurate but not precise', 'both accurate and precise', 'neither accurate nor precise'],
    'The three readings are very close to each other (precise) but all about 0.5 g away from the true 10.00 g (not accurate). That pattern points to a consistent error such as an unzeroed balance. Accurate means close to the true value.'),
  calc('c1-d65', T.ad, 'A metal sample has a mass of 38.50 g and a volume of 14.2 mL. What is its density in g/mL?', 38.50 / 14.2, 3, 'g/mL', [
    'Density = mass ÷ volume = 38.50 g ÷ 14.2 mL.',
    '38.50 has 4 significant figures and 14.2 has 3. For dividing, use the fewest: 3.',
    '38.50 ÷ 14.2 = 2.7113… → 2.71 g/mL.',
  ]),
  cv('c1-d66', T.ad, 'What is the mass in grams of 1.25 L of water? (Water: 1 g/mL.)', '1.25', 1.25, 'L', [[1000, 'mL', 1, 'L'], [1, 'g', 1, 'mL']], 3,
    { source: 'Class reference sheet (density of water)' }),
  cv('c1-d67', T.ad, 'Ethanol has a density of 0.789 g/mL. What volume in mL has a mass of 50.0 g?', '50.0', 50.0, 'g', [[1, 'mL', 0.789, 'g']], 3,
    { why: 'Both 50.0 and 0.789 have 3 significant figures', hint: 'Use the density as a factor with g on the bottom.' }),
  mcq('c1-d68', T.ad, 'A student reports that 5.0 km is 0.0050 m. What is the best quick check that shows the answer is wrong?', 'A kilometer is bigger than a meter, so the number of meters must be bigger than 5.0',
    ['The answer should have been written with 3 significant figures instead of 2', 'Kilo means 10⁻³, so moving the decimal 3 places left is correct', 'The unit should have been centimeters, so the number should be 500'],
    'Magnitude check: a bigger unit (km) gives a smaller number, so switching to the smaller unit (m) must give a BIGGER number: 5.0 km = 5.0 × 10³ m. Kilo is 10³, not 10⁻³, and the sig-fig count is not the problem.'),

  // --- Periodic table and charges ---
  mcq('c1-d69', T.pt, 'Sulfur is in group 16. What charge does a sulfur ion usually have?', 'S²⁻',
    ['S²⁺', 'S⁶⁻', 'S⁻'],
    'Group 16 nonmetals gain 2 electrons to fill their outer level, so the ion is S²⁻ (sulfide). A positive charge belongs to metals, 6− would be a gain of six electrons, and 1− is the halogen (group 17) charge.', { source: 'Class periodic table with charges' }),
  multi('c1-d70', T.pt, 'Give the usual ion charge (as a signed number, for example −1 or +2) for each element: Na · Ca · Al · N · O · Cl', [
    { label: 'Na', type: 'num', value: 1, exact: true, show: '+1' },
    { label: 'Ca', type: 'num', value: 2, exact: true, show: '+2' },
    { label: 'Al', type: 'num', value: 3, exact: true, show: '+3' },
    { label: 'N', type: 'num', value: -3, exact: true, show: '−3' },
    { label: 'O', type: 'num', value: -2, exact: true, show: '−2' },
    { label: 'Cl', type: 'num', value: -1, exact: true, show: '−1' },
  ], { steps: [
    'Metals lose electrons: Na (group 1) → +1, Ca (group 2) → +2, Al (group 13) → +3.',
    'Nonmetals gain electrons: N (group 15) → −3, O (group 16) → −2, Cl (group 17) → −1.',
  ], source: 'Class periodic table with charges' }),
  mcq('c1-d71', T.pt, 'Which of these elements is a metalloid?', 'Si',
    ['Al', 'Cl', 'Na'],
    'Silicon sits on the stair-step line between metals and nonmetals, so it is a metalloid. Aluminum touches the line but is a metal. Chlorine is a nonmetal (right of the line) and sodium is a metal (left).', { source: 'Class periodic table' }),
  mcq('c1-d72', T.pt, 'The elements in group 17 (F, Cl, Br, I) are called the…', 'halogens',
    ['alkali metals', 'noble gases', 'alkaline earth metals'],
    'Group 17 is the halogens. Group 1 is the alkali metals, group 2 the alkaline earth metals, and group 18 the noble gases.', { source: 'Class periodic table' }),
  txt('c1-d73', T.pt, 'Which element has atomic number 11? (Give the name.)', ['sodium', 'Na'],
    { steps: ['Atomic number = number of protons. Find 11 on the class table: Na, sodium, atomic mass 22.99.'], source: 'Class periodic table' }),
  txt('c1-d74', T.pt, 'Which element is in period 3, group 17? (Give the name or symbol.)', ['chlorine', 'Cl'],
    { steps: ['Period 3 is the third row; group 17 is the halogen column.', 'Where they cross: Cl, chlorine, atomic number 17, atomic mass 35.45.'], source: 'Class periodic table' }),
  mcq('c1-d75', T.pt, 'Which statement about hydrogen is true?', 'It is in group 1 but is a nonmetal',
    ['It is an alkali metal because it is in group 1', 'It is a metalloid on the stair-step line', 'It is a halogen'],
    'Hydrogen sits at the top of group 1, but it is a nonmetal (a gas), not an alkali metal. It is not on the stair-step and not a halogen. Do not decide metal or nonmetal by the column alone.', { source: 'Class periodic table' }),
  mcq('c1-d76', T.pt, 'Mg is in group 2 and Cl is in group 17. What are the usual ions?', 'Mg²⁺ and Cl⁻',
    ['Mg²⁻ and Cl⁺', 'Mg⁺ and Cl²⁻', 'Mg²⁺ and Cl⁷⁺'],
    'The metal Mg loses 2 electrons (Mg²⁺); the nonmetal Cl gains 1 (Cl⁻). Metals form positive ions and nonmetals negative ions, and the size of the charge comes from the group: 2 for group 2, −1 for group 17. Cl⁷⁺ is wrong: halogens do not lose electrons to form ions.', { source: 'Class periodic table with charges' }),

  // --- Reference sheets and polyatomic ions ---
  txt('c1-d77', T.ref, 'Name the polyatomic ion SO₃²⁻.', ['sulfite'],
    { steps: ['SO₄²⁻ is sulfate (the -ate ion). The -ite ion has one fewer oxygen and the same charge: SO₃²⁻ is sulfite.'], source: 'Polyatomic Ion List' }),
  txt('c1-d78', T.ref, 'Name the polyatomic ion ClO₄⁻.', ['perchlorate'],
    { steps: ['ClO₃⁻ is chlorate. “Per-” adds one oxygen: ClO₄⁻ is perchlorate. (Chlorite is ClO₂⁻ and hypochlorite is ClO⁻.)'], source: 'Polyatomic Ion List' }),
  txt('c1-d79', T.ref, 'Write the formula of the phosphate ion with its charge (type the charge after the formula, for example SO4 2-).', ['PO₄³⁻', 'PO4-3', 'PO4^3-', 'PO4^-3'], { mode: 'formula',
    steps: ['Phosphate is the -ate ion of phosphorus: PO₄ with a 3− charge, written PO₄³⁻ (your sheet prints it as (PO4)-3).'], source: 'Polyatomic Ion List', answer: 'PO₄³⁻' }),
  mcq('c1-d80', T.ref, 'Which is the formula of the ammonium ion?', 'NH₄⁺',
    ['NH₃', 'NH₄⁻', 'NO₃⁻'],
    'Ammonium is NH₄⁺, the only positive polyatomic ion on the list. NH₃ is ammonia, a neutral molecule. NH₄⁻ has the wrong sign, and NO₃⁻ is nitrate.', { source: 'Polyatomic Ion List' }),
  mcq('c1-d81', T.ref, 'The sheet says 16 oz = 1 lb, and also 1 qt = 32 oz. Which statement is correct?', 'The first oz is a mass (weight) ounce and the second is a fluid (volume) ounce',
    ['Both are the same ounce, so 16 oz of water has a mass of 1 lb', 'Both are volume (fluid) ounces, because ounces measure volume', 'Both are mass ounces, because the sheet lists them in one table'],
    'Pounds measure mass, so the ounce in 16 oz = 1 lb is a mass ounce. Quarts measure volume, so the ounce in 1 qt = 32 oz is a fluid ounce. They are different units; never convert between them.', { source: SHEET }),
  mcq('c1-d82', T.ref, 'How many ounces (fluid) are in 1 gallon according to the class sheet?', '128 oz',
    ['64 oz', '32 oz', '16 oz'],
    'The sheet says 1 gal = 4 qt = 128 oz (4 × 32 = 128). 64 oz is half a gallon, 32 oz is one quart, and 16 oz is one pint.', { source: SHEET }),
]

const DRILL = [...drill, ...drill2]

// ---------- EXAM POOL A ----------
const cube = 53.9 / 2.00 ** 3
const nitrogen = tempConvert('77', 77, 'K', 'F', 3)
const A = inExam('A',
  mcq('c1-a01', T.pre, 'How many picometers are in 1 nanometer?', '10³ pm (1000 pm)',
    ['10⁻³ pm (0.001 pm)', '10⁶ pm (1,000,000 pm)', '10⁹ pm (1,000,000,000 pm)'],
    'Nano is 10⁻⁹ and pico is 10⁻¹², so the exponents differ by 3 and 1 nm = 10³ pm. The nanometer is the BIGGER unit, so it holds many picometers (1000), not a fraction (0.001). 10⁶ and 10⁹ come from miscounting the places.', { source: SHEET }),
  mt('c1-a02', 'A wavelength is 5.60 × 10⁻⁷ m. Convert it to nanometers.', '5.60 × 10⁻⁷', 5.60e-7, '', 'n', 'm', 3),
  mt('c1-a03', 'A mass is 0.0365 kg. Convert it to milligrams.', '0.0365', 0.0365, 'k', 'm', 'g', 3),
  cv('c1-a04', T.fl, 'A car travels at 72.0 km/h. What is its speed in m/s?', '72.0', 72.0, 'km/h', [[1000, 'm', 1, 'km'], [1, 'h', 3600, 's']], 3, { goal: 'm/s', cancel: 'km and h' }),
  cv('c1-a05', T.fl, 'A fabric is 3.25 yards long. How many centimeters is that? (1 yd = 0.9144 m)', '3.25', 3.25, 'yd', [[0.9144, 'm', 1, 'yd'], [100, 'cm', 1, 'm']], 3),
  cv('c1-a06', T.fl, 'A tank holds 4.20 L. How many gallons is that? (1 gal = 3.78 L)', '4.20', 4.20, 'L', [[1, 'gal', 3.78, 'L']], 3),
  cv('c1-a07', T.av, 'A sample has a volume of 7.5 × 10² cm³. Convert it to cubic meters.', '7.5 × 10²', 750, 'cm³', [[1, 'm³', 1e6, 'cm³']], 2,
    { lead: 'Cube the length factor: (1 m / 100 cm)³ = (1 m³ / 10⁶ cm³).' }),
  cv('c1-a08', T.av, 'A poster has an area of 36.0 in². What is the area in cm²?', '36.0', 36.0, 'in²', [[+(2.54 ** 2).toFixed(4), 'cm²', 1, 'in²']], 3,
    { lead: 'Square the whole factor: (2.54 cm / 1 in)² = (6.4516 cm² / 1 in²).' }),
  tp('c1-a09', 'Water boils at 212 °F. Convert 212 °F to kelvin. (Go °F → °C → K.)', '212', 212, 'F', 'K', 3),
  tp('c1-a10', 'Convert −10.0 °C to °F.', '−10.0', -10.0, 'C', 'F', 3),
  multi('c1-a11', T.temp, 'Liquid nitrogen boils at 77 K. Give that temperature in °C and in °F.', [
    { label: '°C', type: 'num', value: 77 - 273, sf: 3, show: '−196' },
    { label: '°F', type: 'num', value: (77 - 273) * 9 / 5 + 32, sf: 3, show: '−321' },
  ], { answer: `−196 °C · ${nitrogen.answer}`, steps: nitrogen.lines, source: SHEET }),
  txt('c1-a12', T.ref, 'Name the polyatomic ion MnO₄⁻.', ['permanganate'],
    { steps: ['Mn with four oxygens and a 1− charge is permanganate (the -ate ending, like sulfate or nitrate). Your sheet prints it as (MnO4)-1.'], source: 'Polyatomic Ion List' }),
  mcq('c1-a13', T.sf, 'The calculator shows 6.022 × 0.50 = 3.011. What should you report?', '3.0',
    ['3.011', '3', '3.01'],
    '0.50 has 2 significant figures and 6.022 has 4, so the product has 2: 3.0 (keep the zero; it is significant). 3.011 copies the calculator, 3 has only 1 significant figure, and 3.01 has 3.'),
  mcq('c1-a14', T.pt, 'Aluminum is in group 13. Which ion does it usually form?', 'Al³⁺',
    ['Al³⁻', 'Al²⁺', 'Al⁺'],
    'Aluminum is a metal in group 13, so it loses 3 electrons to form Al³⁺. A negative sign is for nonmetals. Al²⁺ would be a group 2 charge and Al⁺ a group 1 charge.', { source: 'Class periodic table with charges' }),
  mcq('c1-a15', T.ec, 'Which equation uses Planck’s constant, h = 6.63 × 10⁻³⁴ J·s?', 'E = hν',
    ['c = λν', 'q = m·c·ΔT', 'PV = nRT'],
    'E = hν gives the energy of one photon from its frequency, using h. c = λν uses the speed of light, q = m·c·ΔT uses specific heat (a different “c”), and PV = nRT uses the gas constant R.', { source: SHEET }),
  calc('c1-a16', T.ad, 'A metal cube has an edge of 2.00 cm and a mass of 53.9 g. What is its density in g/cm³?', cube, 3, 'g/cm³', [
    `Volume of a cube = edge³ = (2.00 cm)³ = ${trim(2.00 ** 3)} cm³ (cube the number AND the unit).`,
    `Density = mass ÷ volume = 53.9 g ÷ ${trim(2.00 ** 3)} cm³ = ${trim(cube)} g/cm³.`,
    'Both measurements have 3 significant figures, so round to 3: the first dropped digit is 7, so the 3 rounds up to 4.',
  ], { source: SHEET }),
  cv('c1-a17', T.fl, 'A trail is 2.50 miles long. How many meters is that? (Go mi → km → m.)', '2.50', 2.50, 'mi', [[1.609, 'km', 1, 'mi'], [1000, 'm', 1, 'km']], 3),
)

// ---------- EXAM POOL B ----------
const lambdaM = 650e-9
const B = inExam('B',
  mcq('c1-b01', T.pre, 'How many micrograms are in 1 milligram?', '10³ µg (1000 µg)',
    ['10⁶ µg (1,000,000 µg)', '10⁻³ µg (0.001 µg)', '10⁹ µg (1,000,000,000 µg)'],
    'Milli is 10⁻³ and micro is 10⁻⁶, so the exponents differ by 3 and 1 mg = 10³ µg. 10⁶ µg is the number in 1 GRAM. 0.001 µg is backwards (the milligram is the bigger unit), and 10⁹ is too many places.', { source: SHEET }),
  mt('c1-b02', 'Convert 0.0478 g to micrograms.', '0.0478', 0.0478, '', 'μ', 'g', 3),
  mt('c1-b03', 'Convert 6.5 × 10³ mm to kilometers.', '6.5 × 10³', 6.5e3, 'm', 'k', 'm', 2),
  mt('c1-b04', 'Convert 2.35 × 10⁻⁸ m to nanometers.', '2.35 × 10⁻⁸', 2.35e-8, '', 'n', 'm', 3),
  cv('c1-b05', T.fl, 'A rope is 15.0 ft long. How many meters is that? (Use 1 yd = 3 ft = 0.9144 m.)', '15.0', 15.0, 'ft', [[1, 'yd', 3, 'ft'], [0.9144, 'm', 1, 'yd']], 3),
  cv('c1-b06', T.fl, 'A bag has a mass of 5.00 kg. What is its mass in pounds? (1 kg = 2.2 lb)', '5.00', 5.00, 'kg', [[2.2, 'lb', 1, 'kg']], 3),
  cv('c1-b07', T.fl, 'How many minutes are in 3.50 days?', '3.50', 3.50, 'days', [[24, 'h', 1, 'days'], [60, 'min', 1, 'h']], 3),
  cv('c1-b08', T.fl, 'How many seconds are in 1.00 year? (1 yr = 365 d)', '1.00', 1.00, 'yr', [[365, 'd', 1, 'yr'], [24, 'h', 1, 'd'], [60, 'min', 1, 'h'], [60, 's', 1, 'min']], 3),
  cv('c1-b09', T.av, 'A flask holds 2.00 L. How many cubic meters is that? (1 mL = 1 cm³ and 1 m³ = 10⁶ cm³.)', '2.00', 2.00, 'L', [[1000, 'mL', 1, 'L'], [1, 'cm³', 1, 'mL'], [1, 'm³', 1e6, 'cm³']], 3),
  tp('c1-b10', 'A freezer is set to −18 °C. What is that temperature in kelvin?', '−18', -18, 'C', 'K', 3),
  tp('c1-b11', 'A fever is 104 °F. Convert 104 °F to °C.', '104', 104, 'F', 'C', 3),
  cv('c1-b12', T.ec, 'A pressure is 0.250 atm. What is that in kPa?', '0.250', 0.250, 'atm', [[101.325, 'kPa', 1, 'atm']], 3),
  cv('c1-b13', T.ec, 'A reaction releases 1.20 × 10³ J. How many calories is that?', '1.20 × 10³', 1.20e3, 'J', [[1, 'cal', 4.184, 'J']], 3),
  mcq('c1-b14', T.sf, 'How many significant figures are in 100. (with the decimal point)?', '3',
    ['1', '2', '4'],
    'The decimal point at the end means the trailing zeros are significant: 1, 0, 0 = 3 significant figures. Without the decimal point (100) only the 1 counts, giving 1. 2 and 4 do not match any counting rule.'),
  mcq('c1-b15', T.pt, 'Phosphorus is in group 15. Which ion does it usually form?', 'P³⁻',
    ['P³⁺', 'P⁵⁻', 'P⁻'],
    'Group 15 nonmetals gain 3 electrons to fill the outer level, so phosphorus forms P³⁻ (phosphide). Nonmetals form negative ions, so P³⁺ is wrong. P⁵⁻ would be a gain of five, and P⁻ is the group 17 pattern.', { source: 'Class periodic table with charges' }),
  txt('c1-b16', T.ref, 'Name the polyatomic ion NO₂⁻.', ['nitrite'],
    { steps: ['NO₃⁻ is nitrate (the -ate ion). One fewer oxygen, same charge: NO₂⁻ is nitrite.'], source: 'Polyatomic Ion List' }),
  multi('c1-b17', T.ec, 'A wavelength is 6.50 × 10² nm. (a) Convert it to meters. (b) Find the frequency in Hz with c = 3.00 × 10⁸ m/s.', [
    { label: 'λ (m)', type: 'num', value: lambdaM, sf: 3, show: sci(lambdaM, 3) },
    { label: 'ν (Hz)', type: 'num', value: 3.00e8 / lambdaM, sf: 3, show: sci(3.00e8 / lambdaM, 3) },
  ], { answer: `${sci(lambdaM, 3)} m · ${sci(3.00e8 / lambdaM, 3)} Hz`, steps: [
    '6.50 × 10² nm × (1 m / 10⁹ nm) = 6.50 × 10⁻⁷ m (nano is 10⁻⁹, so the number gets smaller).',
    `c = λν, so ν = c ÷ λ = (3.00 × 10⁸ m/s) ÷ (6.50 × 10⁻⁷ m) = ${sci(3.00e8 / lambdaM, 6)} 1/s.`,
    `Round to 3 significant figures: ${sci(3.00e8 / lambdaM, 3)} Hz.`,
  ], source: 'Waves & Particles notes (c = λν)' }),
  mcq('c1-b18', T.ad, 'You convert 8.0 m to centimeters and get 0.080 cm. What is the best quick check that tells you this is wrong?', 'A centimeter is smaller than a meter, so the number must be bigger than 8.0',
    ['Centi is 10⁻², so dividing by 100 gives the right number of centimeters', 'The answer should have been written with 3 significant figures instead of 2', 'The answer should have been written in scientific notation to be correct'],
    'Smaller unit → bigger number. A centimeter is a hundredth of a meter, so 8.0 m = 8.0 × 10² cm = 800 cm. Dividing by 100 would be right for cm → m, not m → cm. The sig-fig and notation statements do not address the size of the answer.'),
  cv('c1-b19', T.fl, 'A bag of flour has a mass of 2.00 lb. What is its mass in milligrams? (454 g = 1 lb)', '2.00', 2.00, 'lb', [[454, 'g', 1, 'lb'], [1000, 'mg', 1, 'g']], 3),
)

export const items = [...DRILL, ...A, ...B]
export default items
