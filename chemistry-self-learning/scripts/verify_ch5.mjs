// Checks every Chapter 5 worksheet answer the site shows against the class answer keys
// (Specific Heat WS, Heating Curve WS and Calorimetry WS keys, the worked notes, and the Unit 5 Exam Review).
// Run: node scripts/verify_ch5.mjs
import * as C5 from '../src/ch5-data.js'
import { SPECIFIC_HEATS, WATER, waterPath } from '../src/energy.js'

let pass = 0, fail = 0
const check = (label, ok, detail = '') => { if (ok) pass++; else { fail++; console.log(`FAIL ${label} ${detail}`) } }
const eq = (label, got, want) => check(label, got === want, `got ${JSON.stringify(got)} want ${JSON.stringify(want)}`)

// Each key: [answer the site shows, a value a student might type from the key]
function keyed(name, items, key) {
  eq(`${name} count`, items.length, key.length)
  items.forEach((x, i) => {
    const [answer, typed] = key[i]
    eq(`${name} ${x.num}`, x.answer, answer)
    check(`${name} ${x.num} accepts ${typed}`, x.accept(String(typed)))
    check(`${name} ${x.num} rejects ×10`, !x.accept(String(Number(String(typed).replace(/,/g, '')) * 10)))
  })
}

keyed('specific heat WS', C5.SPECIFIC_ITEMS, [['4520 J', 4520], ['12 J/g·°C', 12], ['0.65 J/g·°C', 0.65], ['42,300 J', 42300], ['−7100 J (−7.10 × 10³ J)', -7100], ['9.37 g', 9.37], ['0.0309 J/g·°C', 0.0309], ['27.1 °C', 27.1], ['28,200 J', 28200], ['0.326 J/g·°C', 0.326]])
check('specific heat WS 5 accepts the size of the loss', C5.SPECIFIC_ITEMS[4].accept('7100'))
check('specific heat WS 5 accepts scientific notation', C5.SPECIFIC_ITEMS[4].accept('-7.10 x 10^3'))
check('specific heat WS 2 accepts unrounded 12.5', C5.SPECIFIC_ITEMS[1].accept('12.5'))
check('specific heat WS 1 rejects a positive answer for #5', !C5.SPECIFIC_ITEMS[0].accept('-4520'))
keyed('specific heat notes', C5.SPECIFIC_NOTES, [['3210 J', 3210], ['0.367 J/g·°C', 0.367], ['−2010 J', -2010], ['1100 J', 1100]])

// Heating Curve WS key (photo of the answer sheet): each step, then the total.
const curveKey = [[7280, 67800, 1530], [-2092, -3340, -478], [7800, 83500, 104600, 565000, 2550]]
C5.CURVE_ITEMS.forEach((x, i) => {
  eq(`curve WS ${x.num} steps`, x.path.steps.map(s => s.rounded).join(' '), curveKey[i].join(' '))
  check(`curve WS ${x.num} total`, x.value === curveKey[i].reduce((a, b) => a + b, 0))
})
keyed('curve WS', C5.CURVE_ITEMS, [['76,610 J', 76610], ['−5,910 J', -5910], ['763,450 J', 763450]])
keyed('curve notes', C5.CURVE_NOTES, [['4,435 J', 4435], ['19,587 J', 19587]])
const conceptKey = ['q = mcΔT', '2.08 J/g·°C', '4.184 J/g·°C', '2.04 J/g·°C', 'q = mΔH_fus', 'Melting', '0 °C', '334 J/g', 'q = mΔH_vap', 'Boiling', '100 °C', '2260 J/g']
C5.CURVE_CONCEPT.forEach((x, i) => eq(`curve WS concept ${x.num}`, x.choices[x.correct], conceptKey[i]))

keyed('calorimetry WS', C5.CAL_ITEMS, [['3.39 J/g·°C', 3.39], ['24.7 g', 24.7], ['0.984 J/g·°C', 0.984], ['173 g', 173], ['21.3 g', 21.3], ['26 °C', 26]])
// Intermediate numbers in the handwritten key.
const calWork = ['17572.8', '5181.75', '937.216', '37.904', '418.4', '425', '9623.2', '55.5522', '145.1848', '3096', '112.968', '7.6572', '2711.232', '421.146', '120.6252', '3132.378']
const calText = C5.CAL_ITEMS.flatMap(x => x.steps).join(' ')
calWork.forEach(w => check(`calorimetry key shows ${w}`, calText.includes(w)))
keyed('calorimetry notes', C5.CAL_NOTES, [['31 °C', 31], ['0.28 J/g·°C', 0.28]])
check('calorimetry notes lead: 532.75 T_f = 16270.25', C5.CAL_NOTES[0].steps.join(' ').includes('532.75 T_f = 16270.25'))
check('calorimetry notes metal: 1820.04 = 6596(c)', C5.CAL_NOTES[1].steps.join(' ').includes('1820.04 = 6596(c)'))

// Unit 5 Exam Review (answers in red on the review sheet).
const reviewStates = ['Solid', 'Liquid', 'Gas', 'Melting (solid → liquid)', 'Boiling (liquid → gas)', 'q = mcΔT', 'q = mΔH_fus', 'q = mΔH_vap', '1, 3 and 5', '2 and 4']
C5.REVIEW_CURVE.forEach((x, i) => eq(`review ${x.num}`, x.choices[x.correct], reviewStates[i]))
const reviewCurve = [[1820, 11690, 12155], [2542, 31396, 39330, 212440, 1918], [-6067, -19372, -3860]]
C5.REVIEW_CURVE_CALC.forEach((x, i) => eq(`review ${x.num} steps`, x.path.steps.map(s => s.rounded).join(' '), reviewCurve[i].join(' ')))
keyed('review curve', C5.REVIEW_CURVE_CALC, [['25,665 J', 25665], ['287,626 J', 287626], ['−29,299 J', -29299]])
keyed('review specific heat', C5.REVIEW_SPECIFIC, [['0.42 J/g·°C', 0.42], ['63,000 J', 63000], ['280 g', 280], ['36 °C', 36], ['−14 °C', -14]])
keyed('review calorimetry', C5.REVIEW_CAL, [['0.361 J/g·°C', 0.361], ['24.7 g', 24.7], ['0.984 J/g·°C', 0.984]])
eq('review vocabulary terms', C5.VOCAB.length, 14)

// Constants and the curve engine.
eq('water constants', JSON.stringify(WATER), JSON.stringify({ solid: 2.08, liquid: 4.184, gas: 2.04, fus: 334, vap: 2260 }))
eq('specific heat table rows', SPECIFIC_HEATS.length, 12)
eq('ice to water at 0 °C includes melting', waterPath(10, -5, 0).steps.map(s => s.kind).join(' '), 'warm melt')
eq('steam to ice takes five steps', waterPath(10, 110, -10).steps.map(s => s.kind).join(' '), 'cool condense cool freeze cool')
eq('warming water only', waterPath(10, 20, 80).steps.map(s => s.kind).join(' '), 'warm')
check('cooling steps are all negative', waterPath(10, 110, -10).steps.every(s => s.q < 0))
eq('curve example in the lesson', C5.CURVE_EXAMPLE.total, 19587)

console.log(`${pass} checks passed, ${fail} failed`)
process.exit(fail ? 1 : 0)
