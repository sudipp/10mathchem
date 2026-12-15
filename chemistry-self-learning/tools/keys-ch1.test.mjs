// Independent answer-key proof for Chapter 1. The chapter generator uses floating-point helpers from src/measure.js;
// this file re-derives every numeric answer with EXACT rational arithmetic (BigInt fractions) from expressions typed
// directly from the problem statements, and checks the displayed significant figures with its own counting rules.
// Class facts (prefix powers, equalities, constants, periodic-table boxes, polyatomic ions) are typed here from the
// teacher's sheets and compared with the notes tables.
import test from 'node:test'
import assert from 'node:assert/strict'
import ch from '../src/review/chapters/ch1.js'
import { grade } from '../src/review/check.js'

// ---------------- exact rational arithmetic ----------------
const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a }
class Q {
  constructor(n, d = 1n) { if (d < 0n) { n = -n; d = -d } const g = gcd(n, d) || 1n; this.n = n / g; this.d = d / g }
  add(o) { return new Q(this.n * o.d + o.n * this.d, this.d * o.d) }
  sub(o) { return new Q(this.n * o.d - o.n * this.d, this.d * o.d) }
  mul(o) { return new Q(this.n * o.n, this.d * o.d) }
  div(o) { return new Q(this.n * o.d, this.d * o.n) }
  neg() { return new Q(-this.n, this.d) }
  eq(o) { return this.n === o.n && this.d === o.d }
  cmp(o) { const x = this.n * o.d - o.n * this.d; return x < 0n ? -1 : x > 0n ? 1 : 0 }
  num() { return Number(this.n) / Number(this.d) }
}
const p10 = k => (k >= 0 ? new Q(10n ** BigInt(k)) : new Q(1n, 10n ** BigInt(-k)))
function dec(s) {
  const m = /^([+-]?)(\d*)\.?(\d*)(?:e([+-]?\d+))?$/i.exec(s.trim())
  assert.ok(m, `bad number ${s}`)
  const exp = (m[4] ? Number(m[4]) : 0) - m[3].length
  const n = BigInt((m[2] + m[3]) || '0') * (m[1] === '-' ? -1n : 1n)
  return exp >= 0 ? new Q(n * 10n ** BigInt(exp)) : new Q(n, 10n ** BigInt(-exp))
}
function evalExpr(src) {
  const toks = src.match(/\d*\.?\d+(?:e[+-]?\d+)?|\d+\.|[()+\-*/]/gi)
  let i = 0
  const peek = () => toks[i], next = () => toks[i++]
  const primary = () => { const t = next(); if (t === '(') { const v = expr(); next(); return v } return t === '-' ? primary().neg() : dec(t) }
  const term = () => { let v = primary(); while (peek() === '*' || peek() === '/') v = next() === '*' ? v.mul(primary()) : v.div(primary()); return v }
  const expr = () => { let v = term(); while (peek() === '+' || peek() === '-') v = next() === '+' ? v.add(term()) : v.sub(term()); return v }
  const out = expr()
  assert.equal(i, toks.length, `unparsed tokens in ${src}`)
  return out
}
// Round half away from zero to `sf` significant figures, exactly.
function roundSf(q, sf) {
  const neg = q.n < 0n
  const a = neg ? q.neg() : q
  let e = Math.floor(Math.log10(a.num()))
  while (a.cmp(p10(e)) < 0) e--
  while (a.cmp(p10(e + 1)) >= 0) e++
  const scaled = a.div(p10(e - sf + 1))
  let r = (scaled.n * 2n + scaled.d) / (2n * scaled.d)
  if (r >= 10n ** BigInt(sf)) { r /= 10n; e++ }
  const value = new Q(r * (neg ? -1n : 1n)).mul(p10(e - sf + 1))
  return { value, digits: r.toString(), exp: e }
}

// ---------------- reading a displayed answer ----------------
const SUPS = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+' }
const unsup = s => [...s].map(c => SUPS[c] ?? c).join('')
function sigFigs(mant) {
  const digits = mant.replace(/[-.]/g, '')
  const first = digits.search(/[1-9]/)
  if (first < 0) return 0
  let d = digits.slice(first)
  if (!mant.includes('.')) d = d.replace(/0+$/, '')
  return d.length
}
const ANSWER = /^(−?[\d,]*\.?\d*)(?: × 10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+))?(?: (.+))?$/
function parseAnswer(text) {
  const m = ANSWER.exec(text)
  assert.ok(m, `cannot parse answer "${text}"`)
  const mant = m[1].replace(/,/g, '').replace('−', '-')
  const exp = m[2] ? Number(unsup(m[2])) : 0
  return { mant, exp, unit: m[3] ?? '', value: dec(`${mant}e${exp}`) }
}
// The shown number must equal the exact value rounded half-up to sf figures AND must itself have exactly sf sig figs.
function checkDisplay(text, expr, sf, unit, label) {
  const exact = evalExpr(expr)
  const shown = parseAnswer(text)
  assert.equal(shown.unit, unit, `${label}: unit of "${text}"`)
  if (sf === 0) {
    assert.ok(shown.value.eq(exact), `${label}: ${text} should be exactly ${expr}`)
    return exact
  }
  const want = roundSf(exact, sf)
  assert.ok(shown.value.eq(want.value), `${label}: "${text}" should be ${expr} = ${exact.num()} rounded to ${sf} sig figs (${want.digits} × 10^${want.exp - sf + 1})`)
  assert.equal(sigFigs(shown.mant), sf, `${label}: "${text}" must display exactly ${sf} significant figures`)
  return exact
}
const byId = Object.fromEntries(ch.items.map(it => [it.id, it]))
const item = id => { assert.ok(byId[id], `missing item ${id}`); return byId[id] }

// ---------------- numeric items: id, exact expression, sig figs, unit [, alternate route] ----------------
const NUM = [
  ['c1-d03', '2.5*1000', 2, 'm'],
  ['c1-d04', '425/1000', 3, 'g'],
  ['c1-d05', '3.2*1000', 2, 'mL'],
  ['c1-d06', '6.0/1000000', 2, 'g'],
  ['c1-d07', '434/1000000000', 3, 'm'],
  ['c1-d08', '0.75*1000', 2, 'kg'],
  ['c1-d09', '8.20e4/1000', 3, 'nm'],
  ['c1-d12', '2.00*3.78', 3, 'L', '2.00*4/1.0567'],
  ['c1-d13', '6.20*1.609', 3, 'km'],
  ['c1-d14', '12.0/36*0.9144', 3, 'm'],
  ['c1-d15', '150*10/22', 3, 'kg', '150*454/1000'],
  ['c1-d17', '3.50*1.0567', 3, 'qt'],
  ['c1-d18', '2270/454', 3, 'lb'],
  ['c1-d19', '5.00/3*0.9144*100', 3, 'cm'],
  ['c1-d20', '16.0/32/1.0567*1000', 3, 'mL', '16.0/128*3.78*1000'],
  ['c1-d23', '2.40*3.78*1000/60', 3, 'mL/s'],
  ['c1-d24', '85*1000/3600', 2, 'm/s'],
  ['c1-d25', '1.50*760', 3, 'torr'],
  ['c1-d26', '645/760', 3, 'atm'],
  ['c1-d27', '2.00*14.7', 3, 'psi'],
  ['c1-d28', '98.0/101.325*760', 3, 'torr'],
  ['c1-d29', '85.0*4.184', 3, 'J'],
  ['c1-d30', '2.50*1000/4.184', 3, 'cal'],
  ['c1-d35', '3.75*100*100', 3, 'cm²'],
  ['c1-d36', '725/1000', 3, 'L'],
  ['c1-d37', '2.5*100*100*100/1000', 2, 'L'],
  ['c1-d39', '4.00*2.54*2.54', 3, 'cm²'],
  ['c1-d40', '0.789/1000/(0.01*0.01*0.01)', 3, 'kg/m³'],
  ['c1-d41', '(72.0-32)*5/9', 3, '°C'],
  ['c1-d42', '25+273', 3, 'K'],
  ['c1-d43', '77-273', 3, '°C'],
  ['c1-d44', '37.0*9/5+32', 3, '°F'],
  ['c1-d45', '(320-273)*9/5+32', 3, '°F'],
  ['c1-d46', '63.2-18.5', 3, 'K'],
  ['c1-d53', '2.35*4.1', 2, ''],
  ['c1-d54', '5.82+0.0036+12.1', 3, 'g'],
  ['c1-d55', '100.0/12.5', 3, 'm/s'],
  ['c1-d58', '0.00000063', 2, ''],
  ['c1-d59', '3.00e8/5.20e-7', 3, 'Hz'],
  ['c1-d60', '6.63e-34*2.0e15', 2, 'J'],
  ['c1-d62', '3.5e-4', 2, ''],
  ['c1-d65', '38.50/14.2', 3, 'g/mL'],
  ['c1-d66', '1.25*1000', 3, 'g'],
  ['c1-d67', '50.0/0.789', 3, 'mL'],
  ['c1-a02', '5.60e-7*1000000000', 3, 'nm'],
  ['c1-a03', '0.0365*1000000', 3, 'mg'],
  ['c1-a04', '72.0/3.6', 3, 'm/s'],
  ['c1-a05', '3.25*3*12*2.54', 3, 'cm', '3.25*36*2.54'],
  ['c1-a06', '4.20/3.78', 3, 'gal'],
  ['c1-a07', '750/(100*100*100)', 2, 'm³'],
  ['c1-a08', '36.0*2.54*2.54', 3, 'cm²'],
  ['c1-a09', '(212-32)*5/9+273', 3, 'K'],
  ['c1-a10', '-10.0*9/5+32', 3, '°F'],
  ['c1-a16', '53.9/(2.00*2.00*2.00)', 3, 'g/cm³'],
  ['c1-a17', '2.50*1.609*1000', 3, 'm'],
  ['c1-b02', '0.0478*1000000', 3, 'µg'],
  ['c1-b03', '6.5e3*0.001*0.001', 2, 'km'],
  ['c1-b04', '2.35e-8*1000000000', 3, 'nm'],
  ['c1-b05', '15.0*0.3048', 3, 'm'],
  ['c1-b06', '5.00*2.2', 3, 'lb', '5.00*1000/454'],
  ['c1-b07', '3.50*24*60', 3, 'min'],
  ['c1-b08', '365*86400', 3, 's'],
  ['c1-b09', '2.00*1000/1000000', 3, 'm³'],
  ['c1-b10', '-18+273', 3, 'K'],
  ['c1-b11', '(104-32)*5/9', 3, '°C'],
  ['c1-b12', '0.250*101.325', 3, 'kPa'],
  ['c1-b13', '1.20e3/4.184', 3, 'cal'],
  ['c1-b19', '2.00*454*1000', 3, 'mg'],
]

test('every numeric item is re-derived exactly, shows the right sig figs and grades correctly', () => {
  const covered = new Set(NUM.map(r => r[0]))
  for (const it of ch.items.filter(i => i.type === 'num')) assert.ok(covered.has(it.id), `${it.id} has no independent key`)
  for (const [id, expr, sf, unit, alt] of NUM) {
    const it = item(id)
    assert.equal(it.type, 'num', id)
    const exact = checkDisplay(it.answer, expr, sf, unit, id)
    const v = exact.num()
    assert.ok(Math.abs(it.value - v) <= 1e-9 * Math.abs(v), `${id}: stored value ${it.value} vs exact ${v}`)
    assert.equal(it.sf, sf, `${id}: sf field`)
    if (alt) assert.ok(Math.abs(evalExpr(alt).num() - v) / Math.abs(v) < 0.01, `${id}: the alternate route should land within 1%`)
    const { unit: u } = parseAnswer(it.answer)
    const typed = u ? it.answer.slice(0, -(u.length + 1)) : it.answer
    assert.ok(grade(it, typed).correct, `${id}: the displayed number "${typed}" should grade correct`)
    assert.ok(grade(it, String(v)).correct, `${id}: the exact value should grade correct`)
    assert.equal(grade(it, String(v * 10)).correct, false, `${id}: a number 10× too big must not grade correct`)
    assert.ok(Array.isArray(it.steps) && it.steps.length >= 2, `${id}: steps`)
  }
})

// ---------------- multi-part items ----------------
test('multi-part items: every part is correct and graded', () => {
  // d21: ft per mi, cm per in, result
  let it = item('c1-d21')
  assert.deepEqual(it.parts.map(x => x.value), [5280, 2.54, it.parts[2].value])
  checkDisplay(it.answer.split(' · ')[2], '2.00*5280*12*2.54', 3, 'cm', 'c1-d21')
  assert.ok(Math.abs(it.parts[2].value - evalExpr('2.00*5280*12*2.54').num()) < 1e-6)
  // d22
  it = item('c1-d22')
  assert.deepEqual(it.parts.slice(0, 2).map(x => x.value), [60, 60])
  checkDisplay(it.answer.split(' · ')[2], '2.25*60*60', 3, 's', 'c1-d22')
  assert.ok(Math.abs(it.parts[2].value - 8100) < 1e-9)
  // d52: count sig figs with the independent counter
  it = item('c1-d52')
  const labels = ['1.050', '0.0072', '3000', '3000.', '6.02']
  assert.deepEqual(it.parts.map(x => x.value), labels.map(sigFigs))
  assert.deepEqual(it.parts.map(x => x.label), ['1.050', '0.0072', '3000', '3000.', '6.02 × 10²³'])
  // d70: charge by group rule derived independently (group numbers: Na 1, Ca 2, Al 13, N 15, O 16, Cl 17)
  const charge = g => (g <= 2 ? g : g === 13 ? 3 : g - 18)
  it = item('c1-d70')
  assert.deepEqual(it.parts.map(x => x.value), [1, 2, 13, 15, 16, 17].map(charge))
  // a11: 77 K → °C → °F
  it = item('c1-a11')
  const [cPart, fPart] = it.answer.split(' · ')
  checkDisplay(cPart, '77-273', 3, '°C', 'c1-a11')
  checkDisplay(fPart, '(77-273)*9/5+32', 3, '°F', 'c1-a11')
  assert.equal(it.parts[0].value, -196)
  assert.ok(Math.abs(it.parts[1].value - -320.8) < 1e-9)
  // b17: 650 nm → m → Hz
  it = item('c1-b17')
  const [lam, nu] = it.answer.split(' · ')
  checkDisplay(lam, '650e-9', 3, 'm', 'c1-b17')
  checkDisplay(nu, '3.00e8/650e-9', 3, 'Hz', 'c1-b17')
  for (const m of ['c1-d21', 'c1-d22', 'c1-d52', 'c1-d70', 'c1-a11', 'c1-b17']) {
    const mi = item(m)
    const inputs = mi.parts.map(x => String(x.value))
    assert.ok(grade(mi, inputs).correct, `${m}: canonical parts grade correct`)
    assert.equal(grade(mi, inputs.map(() => '12345')).correct, false)
  }
})

// ---------------- multiple-choice items ----------------
const MC = {
  'c1-d01': 'micro, µ', 'c1-d02': '10⁶ g (1,000,000 g)', 'c1-d10': '4.5 mg', 'c1-d11': 'pg, ng, µg, mg, g, kg',
  'c1-d16': '30.0 cm × (1 in / 2.54 cm)', 'c1-d31': 'Speed of light, c = 3.00 × 10⁸ m/s', 'c1-d32': '8.314 L·kPa/(mol·K)',
  'c1-d33': 'joules (J)', 'c1-d34': '1 atm = 760 torr = 760 mm Hg = 101.325 kPa', 'c1-d38': '10⁶ cm³ (1,000,000)',
  'c1-d47': 'K = °C + 273', 'c1-d48': 'ΔT = 12 K', 'c1-d49': '273 K', 'c1-d50': '−5 K', 'c1-d51': '3', 'c1-d56': '30.5 cm',
  'c1-d57': '4.5 × 10²', 'c1-d61': '6.02 EE 23', 'c1-d63': '2.49', 'c1-d64': 'precise but not accurate',
  'c1-d68': 'A kilometer is bigger than a meter, so the number of meters must be bigger than 5.0', 'c1-d69': 'S²⁻',
  'c1-d71': 'Si', 'c1-d72': 'halogens', 'c1-d75': 'It is in group 1 but is a nonmetal', 'c1-d76': 'Mg²⁺ and Cl⁻', 'c1-d80': 'NH₄⁺',
  'c1-d81': 'The first oz is a mass (weight) ounce and the second is a fluid (volume) ounce', 'c1-d82': '128 oz',
  'c1-a01': '10³ pm (1000 pm)', 'c1-a13': '3.0', 'c1-a14': 'Al³⁺', 'c1-a15': 'E = hν',
  'c1-b01': '10³ µg (1000 µg)', 'c1-b14': '3', 'c1-b15': 'P³⁻',
  'c1-b18': 'A centimeter is smaller than a meter, so the number must be bigger than 8.0',
}

test('multiple-choice keys match hand-typed answers; the numeric ones are re-derived', () => {
  const mcs = ch.items.filter(i => i.type === 'mc')
  assert.equal(mcs.length, Object.keys(MC).length, 'every mc item needs a key')
  for (const it of mcs) {
    assert.equal(it.choices[it.correct], MC[it.id], `${it.id}: wrong key`)
    assert.equal(new Set(it.choices).size, 4, `${it.id}: distinct choices`)
    assert.equal(it.answer, it.choices[it.correct])
    assert.ok(it.why.length > 80, `${it.id}: the explanation should cover the wrong picks too`)
  }
  const right = id => item(id).choices[item(id).correct]
  const wrong = id => item(id).choices.filter((_, i) => i !== item(id).correct)
  // 0.0045 g → mg, and the three distractors are the three classic slips (÷1000, ×100, ×10⁶)
  checkDisplay(right('c1-d10'), '0.0045*1000', 2, 'mg', 'c1-d10')
  const slips = ['0.0045/1000', '0.0045*100', '0.0045*1000000'].map(e => roundSf(evalExpr(e), 2).value)
  const shown = wrong('c1-d10').map(w => parseAnswer(w).value)
  for (const s of slips) assert.ok(shown.some(v => v.eq(s)), 'distractor for a classic slip is missing')
  // sig-fig counting and rounding items
  assert.equal(sigFigs('0.00450'), 3); assert.equal(right('c1-d51'), '3')
  assert.equal(sigFigs('100.'), 3); assert.equal(right('c1-b14'), '3')
  checkDisplay(right('c1-d56'), '12.0*2.54', 3, 'cm', 'c1-d56')
  checkDisplay(right('c1-a13'), '6.022*0.50', 2, '', 'c1-a13')
  checkDisplay(right('c1-d63'), '2.4949', 3, '', 'c1-d63')
  checkDisplay(right('c1-d57'), '450', 2, '', 'c1-d57')
  // powers of ten and equalities
  assert.ok(evalExpr('100*100*100').eq(dec('1e6')) && right('c1-d38').includes('1,000,000'))
  assert.ok(evalExpr('1e-9/1e-12').eq(dec('1000')) && right('c1-a01').includes('1000'))
  assert.ok(evalExpr('1e-3/1e-6').eq(dec('1000')) && right('c1-b01').includes('1000'))
  assert.ok(evalExpr('1e6').eq(dec('1000000')) && right('c1-d02').includes('1,000,000'))
  assert.equal(`${evalExpr('4*32').num()} oz`, right('c1-d82'))
  assert.equal(`ΔT = ${evalExpr('12').num()} K`, right('c1-d48'))
  assert.equal(`${evalExpr('0+273').num()} K`, right('c1-d49'))
  // ordering item: exponents must increase left to right
  const POWER = { pg: -12, ng: -9, µg: -6, mg: -3, g: 0, kg: 3 }
  const order = right('c1-d11').split(', ').map(u => POWER[u])
  assert.deepEqual(order, [...order].sort((a, b) => a - b))
  assert.ok(Object.keys(POWER).length === order.length)
  // position of the right answer is spread over all four slots
  const tally = [0, 1, 2, 3].map(i => mcs.filter(m => m.correct === i).length)
  assert.ok(Math.max(...tally) / mcs.length <= 0.4, `lopsided key ${tally}`)
  assert.ok(Math.min(...tally) >= 5)
})

// ---------------- class data typed from the teacher's sheets ----------------
const SHEET_ELEMENTS = [
  [11, 'Na', 'Sodium', '22.99'], [12, 'Mg', 'Magnesium', '24.30'], [13, 'Al', 'Aluminum', '26.98'], [14, 'Si', 'Silicon', '28.09'],
  [16, 'S', 'Sulfur', '32.07'], [17, 'Cl', 'Chlorine', '35.45'], [18, 'Ar', 'Argon', '39.95'], [19, 'K', 'Potassium', '39.10'],
  [26, 'Fe', 'Iron', '55.84'], [35, 'Br', 'Bromine', '79.90'], [50, 'Sn', 'Tin', '118.71'],
]
const PERIOD_END = [2, 10, 18, 36, 54, 86, 118]
const periodOf = z => PERIOD_END.findIndex(e => z <= e) + 1
const groupOf = z => { const pd = periodOf(z); const k = z - ((PERIOD_END[pd - 2] ?? 0) + 1) + 1; return pd <= 3 && k > 2 ? k + 10 : k }
const POLY = [
  ['Ammonium', 'NH4', 1],
  ['Acetate', 'C2H3O2', -1], ['Hypochlorite', 'ClO', -1], ['Bicarbonate', 'HCO3', -1], ['Iodate', 'IO3', -1], ['Bromate', 'BrO3', -1],
  ['Nitrate', 'NO3', -1], ['Chlorate', 'ClO3', -1], ['Nitrite', 'NO2', -1], ['Chlorite', 'ClO2', -1], ['Permanganate', 'MnO4', -1],
  ['Cyanide', 'CN', -1], ['Perchlorate', 'ClO4', -1], ['Formate', 'CHO2', -1], ['Thiocyanate', 'SCN', -1], ['Hydroxide', 'OH', -1],
  ['Carbonate', 'CO3', -2], ['Peroxide', 'O2', -2], ['Chromate', 'CrO4', -2], ['Sulfate', 'SO4', -2], ['Dichromate', 'Cr2O7', -2],
  ['Sulfite', 'SO3', -2], ['Oxalate', 'C2O4', -2],
  ['Arsenate', 'AsO4', -3], ['Phosphite', 'PO3', -3], ['Phosphate', 'PO4', -3],
]
const PREFIXES = [['mega', 'M', 6], ['kilo', 'k', 3], ['deci', 'd', -1], ['centi', 'c', -2], ['milli', 'm', -3], ['micro', 'µ', -6], ['nano', 'n', -9], ['pico', 'p', -12]]
const SHEET_EQUALITIES = [
  '16 oz = 1 lb', '1 kg = 2.2 lb', '454 g = 1 lb', '1 ton = 2000 lb',
  '1 L = 1.0567 qt', '1 mL = 1 cm3', '1 gal = 3.78 L', '1 gal = 4 qt = 128 oz', '1 qt = 2 pt = 32 oz', '1 pt = 2 cups = 16 oz',
  '1 in = 2.54 cm', '1 mi = 5280 ft = 1.609 km', '1 yd = 3 ft = 36 in = 0.9144 m', '1 m = 39.37 in = 3.281 ft = 1.094 yd', '1 km = 1094 yd = 0.6215 mi',
  '1 yr = 365 d = 12 mo = 52 wk', '1 d = 24 h', '1 h = 60 min', '1 min = 60 s',
  '1 atm = 760 torr = 760 mm Hg = 101.325 kPa = 14.7 psi', '1 cal = 4.184 J',
]
const SUBS = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' }
const ascii = s => [...s].map(c => SUBS[c] ?? SUPS[c] ?? c).join('').replace(/−/g, '-')
const tableBlock = (sectionId, captionStart) => {
  const s = ch.sections.find(x => x.id === sectionId)
  assert.ok(s, `section ${sectionId}`)
  const t = s.body.find(b => b.type === 'table' && b.caption.startsWith(captionStart))
  assert.ok(t, `table "${captionStart}" in ${sectionId}`)
  return t
}

test('txt items agree with the typed class data', () => {
  const nameFor = (f, z) => POLY.find(([, base, c]) => base === f && c === z)[0].toLowerCase()
  const txts = ch.items.filter(i => i.type === 'txt')
  const KEY = {
    'c1-d73': SHEET_ELEMENTS.find(e => e[0] === 11)[2].toLowerCase(),
    'c1-d74': SHEET_ELEMENTS.find(e => periodOf(e[0]) === 3 && groupOf(e[0]) === 17)[2].toLowerCase(),
    'c1-d77': nameFor('SO3', -2), 'c1-d78': nameFor('ClO4', -1), 'c1-a12': nameFor('MnO4', -1), 'c1-b16': nameFor('NO2', -1),
    'c1-d79': 'PO4 3-',
  }
  assert.equal(txts.length, Object.keys(KEY).length)
  for (const it of txts) {
    assert.ok(grade(it, KEY[it.id]).correct, `${it.id}: "${KEY[it.id]}" must grade correct`)
    assert.equal(grade(it, 'nonsense').correct, false)
    assert.ok(it.steps.length >= 1)
  }
  assert.equal(nameFor('PO4', -3), 'phosphate')
  assert.ok(grade(item('c1-d79'), 'PO₄³⁻').correct && !grade(item('c1-d79'), 'PO3 3-').correct)
  assert.ok(grade(item('c1-d74'), 'Cl').correct)
  assert.ok(grade(item('c1-d73'), 'Sodium').correct)
})

test('notes tables match the typed teacher constants', () => {
  // prefix ladder
  const pt = tableBlock('c1-prefixes', 'Metric prefixes')
  const row = name => pt.rows.find(r => r[0].startsWith(name))
  for (const [name, sym, pow] of PREFIXES) {
    const r = row(name)
    assert.ok(r, name)
    assert.equal(r[1], sym, `${name} symbol`)
    assert.equal(ascii(r[2]), `10${pow}`.replace('10-', '10-'), `${name} power`)
    assert.ok(dec(r[3].replace(/,/g, '')).eq(p10(pow)), `${name} decimal form ${r[3]}`)
  }
  assert.equal(ascii(row('base unit')[2]), '100')
  assert.equal(pt.rows.length, PREFIXES.length + 1)
  // direction cheat table: shift = start − goal, sign gives the direction
  const BASEPOW = Object.fromEntries(PREFIXES.map(([, s, p]) => [s, p]))
  const prefixPower = unit => (unit.length === 1 ? 0 : BASEPOW[unit[0]])
  for (const [conv, powers, shift, moves, gets] of tableBlock('c1-decimal', 'Direction cheat table').rows) {
    const [a, b] = conv.split(' → ')
    const k = prefixPower(a) - prefixPower(b)
    assert.equal(shift, `${k > 0 ? '+' : '−'}${Math.abs(k)}`, conv)
    assert.equal(moves, `${Math.abs(k)} place${Math.abs(k) > 1 ? 's' : ''} ${k > 0 ? 'right' : 'left'}`, conv)
    assert.equal(gets, k > 0 ? 'bigger' : 'smaller', conv)
    const [pa, pb] = powers.split(' → ').map(x => Number(ascii(x).replace('10', '')))
    assert.deepEqual([pa, pb], [prefixPower(a), prefixPower(b)], conv)
  }
  // every equality on the sheet appears in the equalities table, character for character
  const eq = tableBlock('c1-factor-label', 'Class equalities')
  const shown = eq.rows.map(r => ascii(r[1]))
  for (const e of SHEET_EQUALITIES) assert.ok(shown.some(s => s.includes(e)), `equality missing: ${e}`)
  assert.ok(shown.some(s => s.includes('1 g/mL = 1 g/cm3')))
  // internal consistency of the sheet's multi-way equalities (each pair within 0.5%, defined values exact)
  assert.ok(evalExpr('3*12').eq(dec('36')))
  assert.ok(Math.abs(evalExpr('1000/454').num() - 2.2) / 2.2 < 0.005)
  assert.ok(Math.abs(evalExpr('4/1.0567').num() - 3.78) / 3.78 < 0.005)
  assert.ok(evalExpr('4*32').eq(dec('128')) && evalExpr('2*16').eq(dec('32')))
  assert.ok(Math.abs(evalExpr('101.325/6.89476').num() - 14.7) / 14.7 < 0.001)
  // constants table
  const consts = tableBlock('c1-energy-constants', 'Constants and key equalities').rows.map(r => ascii(r.join(' | ')))
  for (const needle of ['3.00 × 108 m/s', '6.63 × 10-34 J·s', '6.02 × 1023', '0.0821 L·atm/(mol·K)', '8.314 L·kPa/(mol·K)', '1 cal = 4.184 J', '1 g/mL = 1 g/cm3'])
    assert.ok(consts.some(c => c.includes(needle)), `constant missing: ${needle}`)
  // periodic-table boxes
  const boxes = tableBlock('c1-table', 'Reading the boxes').rows
  const TYPE = { Na: 'metal (alkali metal)', Mg: 'metal (alkaline earth)', Al: 'metal', Si: 'metalloid', Cl: 'nonmetal (halogen)', Ar: 'nonmetal (noble gas)', K: 'metal (alkali metal)', Fe: 'metal (transition metal)', Br: 'nonmetal (halogen)', Sn: 'metal' }
  for (const [sym, name, z, mass, per, grp, type] of boxes) {
    const t = SHEET_ELEMENTS.find(e => e[1] === sym)
    assert.ok(t, sym)
    assert.deepEqual([name, z, mass], [t[2], String(t[0]), t[3]], sym)
    assert.equal(per, String(periodOf(t[0])), `${sym} period`)
    assert.equal(grp, String(groupOf(t[0])), `${sym} group`)
    assert.equal(type, TYPE[sym], `${sym} type`)
  }
  // ion charges by group
  const charges = Object.fromEntries(tableBlock('c1-table', 'Ion charges').rows.map(r => [r[0], r[1]]))
  assert.deepEqual(charges, { 1: '+1', 2: '+2', 13: '+3', 14: 'none in class', 15: '−3', 16: '−2', 17: '−1', 18: '0' })
  // polyatomic ions: charge, name and formula
  const poly = tableBlock('c1-polyatomic', 'Polyatomic ions').rows
  assert.equal(poly.length, POLY.length)
  poly.forEach(([c, name, formula], i) => {
    const [tn, tf, tc] = POLY[i]
    assert.ok(name.toLowerCase().startsWith(tn.toLowerCase()), `${name} vs ${tn}`)
    const m = /^(.*?)([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([⁺⁻])$/.exec(formula.split(' (or')[0])
    assert.ok(m, formula)
    assert.equal(ascii(m[1]), tf, `${tn} formula`)
    assert.equal((m[3] === '⁺' ? 1 : -1) * (m[2] ? Number(unsup(m[2])) : 1), tc, `${tn} charge`)
    assert.equal(c.replace('−', '-').replace('+', ''), String(tc), `${tn} charge column`)
  })
  // temperature fixed points: °F and K computed exactly from the class formulas
  for (const [, c, f, k] of tableBlock('c1-temperature', 'The fixed points').rows) {
    const cv = evalExpr(ascii(c).replace(' °C', ''))
    assert.ok(dec(ascii(f).replace(' °F', '')).eq(cv.mul(dec('9')).div(dec('5')).add(dec('32'))), `${c} → ${f}`)
    assert.ok(dec(k.replace(' K', '')).eq(cv.add(dec('273'))), `${c} → ${k}`)
  }
})

test('sig-fig, rounding and scientific-notation tables are right', () => {
  // counting practice: recount every row with the independent counter
  for (const [num, sf] of tableBlock('c1-sigfigs', 'Counting practice').rows) {
    const m = /^([\d.]+)(?: × 10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?$/.exec(num)
    assert.ok(m, num)
    assert.equal(sigFigs(m[1]), Number(sf), `sig figs of ${num}`)
  }
  // rounding practice
  for (const [x, label, result] of tableBlock('c1-sigfigs', 'Rounding practice').rows) {
    const sf = Number(label.split(' ')[0])
    const want = roundSf(dec(x), sf)
    const got = parseAnswer(result)
    assert.ok(got.value.eq(want.value), `${x} to ${sf} sf is ${result}`)
    assert.equal(sigFigs(got.mant), sf, `${result} shows ${sf} sig figs`)
  }
  // standard form ↔ scientific notation
  for (const [std, sf, sciText, moved] of tableBlock('c1-sci-notation', 'Conversion practice').rows) {
    const s = parseAnswer(sciText)
    assert.ok(dec(std.replace(/,/g, '')).eq(s.value), `${std} = ${sciText}`)
    assert.equal(sigFigs(s.mant), Number(sf), `${sciText} sig figs`)
    const k = Math.abs(s.exp)
    assert.equal(moved, `${k} place${k > 1 ? 's' : ''} ${s.exp > 0 ? 'left' : 'right'}`)
    assert.ok(Number(s.mant) >= 1 && Number(s.mant) < 10)
  }
  // fixing improper notation
  for (const [bad, good] of tableBlock('c1-sci-notation', 'Fixing numbers').rows) {
    const val = t => { const m = /^([\d.]+) × 10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/.exec(t); return dec(`${m[1]}e${unsup(m[2])}`) }
    assert.ok(val(bad).eq(val(good)), `${bad} = ${good}`)
    const g = /^([\d.]+)/.exec(good)[1]
    assert.ok(Number(g) >= 1 && Number(g) < 10)
  }
})

// ---------------- worked examples in the notes ----------------
const EXAMPLES = [
  ['Convert 2.5 km to meters.', '2.5*1000', 2, 'm'],
  ['Convert 434 nm to meters', '434/1000000000', 3, 'm'],
  ['Convert 6.0 µg to ng', '6.0*1000', 2, 'ng'],
  ['Convert 0.75 Mg to kg', '0.75*1000', 2, 'kg'],
  ['A student buys 2.00 gal', '2.00*3.78', 3, 'L'],
  ['A ribbon is 30.0 cm long', '30.0/2.54', 3, 'in'],
  ['A 6.20 mile run', '6.20*1.609', 3, 'km'],
  ['A sports bottle holds 750. mL', '750/1000*1.0567', 3, 'qt'],
  ['How many seconds are in 2.50 days?', '2.50*24*60*60', 3, 's'],
  ['Convert 12.0 in to meters.', '12.0*2.54/100', 3, 'm'],
  ['A barometer reads 735 torr', '735/760*101.325', 3, 'kPa'],
  ['A car travels at 55 mi/h', '55*1.609*1000/3600', 2, 'm/s'],
  ['The speed of light is 3.00 × 10⁸ m/s. Express it in km/h.', '3.00e8/1000*3600', 3, 'km/h'],
  ['Convert 2.50 m² to cm².', '2.50*100*100', 3, 'cm²'],
  ['A sample has a volume of 355 cm³', '355/1000', 3, 'L'],
  ['Convert 1.00 m³ to liters.', '1.00*100*100*100/1000', 3, 'L'],
  ['Convert 1.00 in³ to cm³.', '1.00*2.54*2.54*2.54', 3, 'cm³'],
  ['The density of water is 1.00 g/cm³', '1.00/1000/(0.01*0.01*0.01)', 3, 'kg/m³'],
  ['A heated water bath reads 350. K', '(350-273)*9/5+32', 3, '°F'],
  ['Convert 20.0 °C to °F.', '20.0*9/5+32', 3, '°F'],
  ['A snack releases 250. cal', '250*4.184', 3, 'J'],
  ['A reaction releases 5.20 kJ', '5.20*1000/4.184', 3, 'cal'],
  ['How many molecules are in 2.00 mol', '2.00*6.02e23', 3, 'molecules'],
  ['Multiplication: 4.56 × 1.4', '4.56*1.4', 2, ''],
  ['Addition: 12.11 + 18.0 + 1.013', '12.11+18.0+1.013', 3, ''],
  ['Mixed operations: (12.11 + 0.0345) × 2.0', '(12.11+0.0345)*2.0', 2, ''],
  ['Density: a sample has a mass of 15.20 g', '15.20/3.5', 2, 'g/mL'],
  ['Equalities do not limit the answer', '12.0*2.54', 3, 'cm'],
  ['Divide: (3.00 × 10⁸) ÷ (4.34 × 10⁻⁷)', '3.00e8/4.34e-7', 3, ''],
  ['Ethanol has a density of 0.789 g/mL. What is the mass of 60.0 mL', '60.0*0.789', 3, 'g'],
  ['What is the mass in kilograms of 1.50 L of water', '1.50*1000/1000', 3, 'kg'],
  ['A runner’s speed is 6.0 m/s', '6.0*3600/1000*0.6215', 2, 'mi/h'],
  ['A 2.00 L bottle of water', '2.00*1.0567*32', 3, 'oz'],
]

test('worked examples in the notes give the independently derived answers', () => {
  const examples = ch.sections.flatMap(s => s.body.filter(b => b.type === 'example'))
  for (const [q, expr, sf, unit] of EXAMPLES) {
    const ex = examples.filter(e => e.q.startsWith(q))
    assert.equal(ex.length, 1, `example "${q}" should exist exactly once`)
    checkDisplay(ex[0].answer, expr, sf, unit, q)
  }
  const find = q => examples.find(e => e.q.startsWith(q))
  // Multiply: (6.63 × 10⁻³⁴)(4.57 × 10¹⁴) = 3.03 × 10⁻¹⁹ J
  checkDisplay(find('Multiply: (6.63 × 10⁻³⁴ J·s)').answer, '6.63e-34*4.57e14', 3, 'J', 'hν example')
  // Add: (3.2 × 10⁴) + (4.8 × 10³) = 3.7 × 10⁴ (3.68 → 1 decimal place)
  checkDisplay(find('Add: (3.2 × 10⁴)').answer, '3.2e4+4.8e3', 2, '', 'sci add')
  // 150. lb → kg two ways; 3.00 atm three ways; wave example
  const lb = find('A person has a mass of 150. lb').answer
  assert.equal(lb, '68.2 kg (route 1) or 68.1 kg (route 2)')
  checkDisplay('68.2 kg', '150/2.2', 3, 'kg', 'lb route 1'); checkDisplay('68.1 kg', '150*454/1000', 3, 'kg', 'lb route 2')
  const atm = find('Convert 3.00 atm into torr').answer.split(' = ')
  checkDisplay(atm[0], '3.00*760', 3, 'torr', 'atm→torr'); checkDisplay(atm[1], '3.00*101.325', 3, 'kPa', 'atm→kPa'); checkDisplay(atm[2], '3.00*14.7', 3, 'psi', 'atm→psi')
  const wave = find('Chapter 2 preview').answer.split('; ')
  checkDisplay(wave[0].replace('ν = ', ''), '3.00e8/434e-9', 3, 'Hz', 'ν'); checkDisplay(wave[1].replace('E = ', ''), '6.63e-34*3.00e8/434e-9', 3, 'J', 'E')
  // body temperature chain and ΔT
  assert.equal(find('Body temperature is 98.6 °F').answer, '37.0 °C = 310. K')
  assert.ok(evalExpr('(98.6-32)*5/9').eq(dec('37')) && evalExpr('37.0+273').eq(dec('310')))
  assert.equal(find('A sample of ethanol warms').answer, 'ΔT = 53.8 °C = 53.8 K')
  assert.ok(evalExpr('78.8-25.0').eq(dec('53.8')) && evalExpr('(78.8+273)-(25.0+273)').eq(dec('53.8')))
  // the −40 example: solve x = (x − 32) × 5/9 exactly
  assert.ok(evalExpr('(-40-32)*5/9').eq(dec('-40')))
  assert.ok(find('At what temperature do the Celsius').answer.startsWith('−40 °C = −40 °F'))
})

// ---------------- flashcards, checklist and structure ----------------
test('flashcards carry the class facts typed from the teacher sheets', () => {
  const card = qPart => { const c = ch.cards.find(x => x.q.includes(qPart)); assert.ok(c, `card: ${qPart}`); return ascii(c.a) }
  for (const [name, sym, pow] of PREFIXES) {
    const a = card(`${name}: symbol and power`)
    assert.ok(a.startsWith(`${sym}, 10${pow}`), `${name} card: ${a}`)
  }
  assert.ok(card('1 in = ? cm').includes('2.54'))
  assert.ok(card('1 mi = ? ft = ? km').includes('5280') && card('1 mi = ? ft = ? km').includes('1.609'))
  assert.ok(card('1 yd = ?').includes('36 in') && card('1 yd = ?').includes('0.9144'))
  assert.ok(card('1 m = ? in').includes('39.37') && card('1 m = ? in').includes('3.281') && card('1 m = ? in').includes('1.094'))
  assert.ok(card('1 km = ? yd').includes('1094') && card('1 km = ? yd').includes('0.6215'))
  for (const e of SHEET_EQUALITIES.filter(x => !/cm3|1 in = |1 mi =|1 yd =|1 m =|1 km =/.test(x))) {
    const parts = e.split(' = ')
    assert.ok(ch.cards.some(c => ascii(c.a).includes(e) || parts.every(p => ascii(`${c.q} ${c.a}`).includes(p))), `no card carries "${e}"`)
  }
  assert.ok(card('Kelvin from Celsius').includes('K = °C + 273'))
  assert.ok(card('°C from °F').includes('(°F - 32) × 5/9'))
  assert.ok(card('°F from °C').includes('(°C × 9/5) + 32'))
  assert.ok(card('Speed of light').includes('3.00 × 108 m/s') && card('Planck').includes('6.63 × 10-34 J·s') && card('Avogadro').includes('6.02 × 1023'))
  assert.ok(card('Ideal gas constant').includes('0.0821') && card('Ideal gas constant').includes('8.314'))
  assert.ok(card('Usual ion charge by group').includes('+1, +2, +3, -3, -2, -1, 0'))
})

test('structure: counts, unique prompts, class sets are separate pools, validator passes', async () => {
  const { validateChapter } = await import('./validate-chapter.mjs')
  assert.deepEqual(validateChapter(ch), [])
  const count = set => ch.items.filter(i => i.set === set).length
  assert.ok(count('drill') >= 26 && count('A') >= 8 && count('B') >= 8, `${count('drill')}/${count('A')}/${count('B')}`)
  assert.equal(new Set(ch.items.map(i => i.id)).size, ch.items.length)
  assert.equal(new Set(ch.items.map(i => i.prompt)).size, ch.items.length, 'no repeated prompts across drill, A and B')
  const mix = set => new Set(ch.items.filter(i => i.set === set).map(i => i.type))
  for (const set of ['drill', 'A', 'B']) assert.ok(mix(set).has('num') && mix(set).has('mc') && mix(set).has('txt') && mix(set).has('multi'), `${set} should mix item types`)
  // the A and B pools never reuse a drill question's numbers: compare numeric answers across sets
  const nums = set => ch.items.filter(i => i.set === set && i.type === 'num').map(i => i.answer)
  for (const a of nums('A')) assert.ok(!nums('drill').includes(a) && !nums('B').includes(a), `A answer repeats: ${a}`)
  for (const b of nums('B')) assert.ok(!nums('drill').includes(b), `B answer repeats: ${b}`)
  assert.ok(ch.checklist.every(c => c.startsWith('I can')))
  assert.ok(ch.sections.every(s => s.id.startsWith('c1-')))
})
