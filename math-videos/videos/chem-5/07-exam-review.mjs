// Chapter 5 exam review video: eight pause-and-try questions modeled on the Unit 5 Exam Review
// (vocabulary, the heating curve, specific heat, heating curve math, calorimetry). Answers come from the site's engine.
import { calorimetry, specificHeat, waterPath } from '../../../chemistry-self-learning/src/energy.js'

const tea = specificHeat({ m: 200, c: 4.184, Ti: 24, Tf: 99 }, 'q').value // 62,760 J → 63,000 J
const cu = specificHeat({ q: 450, m: 55, c: 0.385, Ti: 15 }, 'Tf') // 36 °C
const r11 = waterPath(35.0, -25, 83) // 25,665 J
const r20 = calorimetry({ mw: 140.0, Tw: 16.0, Tf: 17.6, cm: 0.460, Tm: 100.0 }, 'mm') // 24.7 g
const r19 = calorimetry({ mw: 150.0, Tw: 25.0, Tf: 28.0, mm: 73.5, Tm: 99.0 }, 'cm') // 0.361
if (Math.round(tea) !== 62760 || Math.round(cu.value) !== 36 || r11.total !== 25665 || r20.value.toFixed(1) !== '24.7' || r19.value.toFixed(3) !== '0.361') throw new Error('exam review answers changed')
const n = x => String(Number(x.toFixed(4)))
const q = (num, ch, say, text, hint, countdown = 8) => ({ ch, say: `Question ${num}. ${say}`, countdown, view: { kind: 'try', label: `Question <em>${num}.</em>`, text, hint } })

export default {
  id: '07-exam-review',
  tag: 'CHAPTER 5 · EXAM REVIEW',
  chapters: ['Start', 'Words', 'Curves', 'Specific heat', 'Curve math', 'Calorimetry', 'Checklist'],
  scenes: [
    {
      ch: 0, say: 'Chapter five exam review. Eight quick questions like the ones on your Unit five review. Pause, answer on paper, then check.',
      view: { kind: 'title', kicker: 'CHAPTER 5 · EXAM REVIEW', title: 'Ready for', em: 'the test?', sub: '8 questions · pause, try, check' },
    },
    q(1, 1, 'Which kind of process has a negative q: endothermic or exothermic? Give one example.', 'Negative q: endothermic or exothermic? Example?', ['heat in or out?']),
    {
      ch: 1, say: '[[1]]Exothermic. Heat leaves the system, so q is negative. [[2]]Freezing water, condensing steam, or burning fuel are all exothermic.',
      view: { kind: 'cards', cards: [{ head: 'Exothermic', text: 'heat EXITS the system · q < 0', at: 1, dark: true }, { head: 'Examples', text: 'freezing · condensing · burning', at: 2 }] },
    },
    q(2, 2, 'On the heating curve, which numbers show kinetic energy increasing?', 'Heating curve: which parts show KE increasing?', ['sloped or flat?']),
    {
      ch: 2, say: '[[1]]One, three and five: the sloped parts, where the temperature rises.',
      view: { kind: 'curve', title: 'KE ↑ on 1, 3 and 5', hl: [[1, 1], [3, 1], [5, 1]], labels: [{ text: 'sloped: temperature rises', x: 430, y: 250, at: 1, color: '#CC5833', size: 22 }] },
    },
    q(3, 2, 'What equation do you use at number four, and what constant does water use there?', 'Part 4 of the heating curve: equation? constant?', ['flat at 100 °C']),
    {
      ch: 2, say: '[[1]]Number four is boiling at one hundred degrees, so q equals m delta H vaporization, [[2]]with two thousand two hundred sixty joules per gram.',
      view: { kind: 'lines', lines: [{ tex: 'q = m\\,\\Delta H_{\\text{vap}}', at: 1, big: true }, { tex: '\\Delta H_{\\text{vap}} = 2260\\ \\text{J/g}', at: 2, glow: true }] },
    },
    q(4, 3, 'How much heat is needed to warm two hundred grams of water from twenty-four to ninety-nine degrees for a cup of tea?', '200. g water, 24. → 99. °C, c = 4.184. q = ?', ['q = mcΔT', '2 sig figs']),
    {
      ch: 3, say: '[[1]]Delta T is seventy-five degrees. [[2]]q equals two hundred times four point one eight four times seventy-five: sixty-two thousand seven hundred sixty joules. [[3]]With two significant figures, sixty-three thousand joules.',
      view: { kind: 'lines', lines: [{ tex: '\\Delta T = 99 - 24 = 75\\ {}^{\\circ}\\text{C}', at: 1 }, { tex: `q = (200.)(4.184)(75) = ${Math.round(tea)}\\ \\text{J}`, at: 2 }, { tex: '\\approx 63{,}000\\ \\text{J}', at: 3, glow: true }] },
    },
    q(5, 3, 'A fifty-five gram block of copper starts at fifteen degrees. Four hundred fifty joules are added. Copper’s specific heat is point three eight five. What is the final temperature?', '55 g Cu, 15. °C, +450 J, c = 0.385. T final?', ['ΔT = q / (mc)', 'then add']),
    {
      ch: 3, say: '[[1]]Delta T equals four fifty over fifty-five times point three eight five: about twenty-one degrees. [[2]]Add it to fifteen: thirty-six degrees.',
      view: { kind: 'lines', lines: [{ tex: `\\Delta T = \\dfrac{450}{(55)(0.385)} = ${cu.dT.toFixed(1)}\\ {}^{\\circ}\\text{C}`, at: 1 }, { tex: `T_f = 15 + ${cu.dT.toFixed(1)} \\approx 36\\ {}^{\\circ}\\text{C}`, at: 2, glow: true }] },
    },
    q(6, 4, 'How much heat changes thirty-five point oh grams of ice at negative twenty-five degrees into water at eighty-three degrees? Round each step to a whole number.', '35.0 g H₂O: −25.0 °C → 83.0 °C. q total?', ['how many steps?', 'ice 2.08 · ΔH_fus 334 · water 4.184'], 12),
    {
      ch: 4, say: 'Three steps. [[1]]Warm the ice: eighteen twenty joules. [[2]]Melt it: eleven thousand six hundred ninety. [[3]]Warm the water to eighty-three: twelve thousand one hundred fifty-five. [[4]]Total: twenty-five thousand six hundred sixty-five joules.',
      view: { kind: 'lines', lines: [
        { tex: `q_1 = (35.0)(2.08)(25.0) = ${r11.steps[0].rounded}`, at: 1 },
        { tex: `q_2 = (35.0)(334) = ${r11.steps[1].rounded}`, at: 2 },
        { tex: `q_3 = (35.0)(4.184)(83.0) = ${r11.steps[2].rounded}`, at: 3 },
        { tex: `q_{\\text{total}} = 25{,}665\\ \\text{J}`, at: 4, glow: true },
      ] },
    },
    q(7, 5, 'A metal with a specific heat of point four six oh at one hundred degrees is dropped into one hundred forty grams of water at sixteen degrees. The water ends at seventeen point six. What is the mass of the metal?', 'c = 0.460, 100.0 °C → 140.0 g water, 16.0 → 17.6 °C. m metal?', ['q_water = −q_metal'], 12),
    {
      ch: 5, say: '[[1]]Set q water equal to negative q metal. [[2]]Nine hundred thirty-seven point two equals thirty-seven point nine m. [[3]]m is twenty-four point seven grams.',
      view: { kind: 'lines', lines: [
        { tex: '(140.0)(4.184)(17.6 - 16.0) = -\\left[(m)(0.460)(17.6 - 100.0)\\right]', at: 1 },
        { tex: `${n(r20.qWater)} = ${n(-r20.metalPart)}\\,m`, at: 2 },
        { tex: `m = ${r20.value.toFixed(1)}\\ \\text{g}`, at: 3, glow: true },
      ] },
    },
    q(8, 5, 'Seventy-three point five grams of metal at ninety-nine degrees goes into one hundred fifty grams of water at twenty-five degrees. The water warms to twenty-eight. What is the specific heat of the metal?', '73.5 g metal, 99.0 °C → 150.0 g water, 25.0 → 28.0 °C. c?', ['q_water = −q_metal'], 12),
    {
      ch: 5, say: '[[1]]Plug in both sides. [[2]]The water gains about eighteen hundred eighty-three joules, and the metal side is five thousand two hundred eighteen c. [[3]]c is point three six one joules per gram degree Celsius.',
      view: { kind: 'lines', lines: [
        { tex: '(150.0)(4.184)(28.0 - 25.0) = -\\left[(73.5)(c)(28.0 - 99.0)\\right]', at: 1 },
        { tex: `${n(r19.qWater)} = ${n(-r19.metalPart)}\\,c`, at: 2 },
        { tex: `c = ${r19.value.toFixed(3)}\\ \\text{J/g}\\cdot{}^{\\circ}\\text{C}`, at: 3, glow: true },
      ] },
    },
    {
      ch: 6, say: 'Before the test, make sure you can: [[1]]define the vocabulary words, like endothermic and heat of fusion; [[2]]read a heating curve, slopes for kinetic energy, flats for potential energy; [[3]]use q equals m c delta T for any unknown; [[4]]add up heating curve steps; [[5]]and solve calorimetry with q water equals negative q metal. Now try the worksheet help on the site!',
      view: { kind: 'recap', items: [
        { text: 'Vocabulary: heat, temperature, endo/exo, heats of fusion and vaporization.', at: 1 },
        { text: 'Heating curve: slopes KE, flats PE.', at: 2 },
        { text: 'q = mcΔT for q, c, m or T final.', at: 3 },
        { text: 'Curve math: add the steps (whole numbers).', at: 4 },
        { text: 'Calorimetry: $q_{\\text{water}} = -q_{\\text{metal}}$.', at: 5 },
      ] },
    },
  ],
}
