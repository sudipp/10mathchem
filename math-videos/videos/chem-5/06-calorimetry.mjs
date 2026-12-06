// Chapter 5 · Lesson 6 video. Calorimetry from the class notes: q_water = −q_metal, the lead example (find T_f),
// the metal example (find c), and Calorimetry WS #3 as the "your turn".
import { calorimetry } from '../../../chemistry-self-learning/src/energy.js'

const lead = calorimetry({ mw: 125, Tw: 23, mm: 75, cm: 0.130, Tm: 435 }, 'Tf')
const metal = calorimetry({ mw: 145, Tw: 25.0, Tf: 28.0, mm: 68, Tm: 125.0 }, 'cm')
const ws3 = calorimetry({ mw: 20.0, Tw: 10.0, Tf: 15.0, mm: 5.00, Tm: 100.0 }, 'cm')
if (Math.round(lead.value) !== 31 || metal.value.toFixed(2) !== '0.28' || ws3.value.toFixed(3) !== '0.984') throw new Error('calorimetry examples changed')
const n = x => String(Number(x.toFixed(4)))

export default {
  id: '06-calorimetry',
  tag: 'CHAPTER 5 · LESSON 6 · CALORIMETRY',
  chapters: ['The idea', 'The equation', 'Find T final', 'Find c', 'Exam tip', 'Your turn', 'Recap'],
  scenes: [
    {
      ch: 0, say: 'Drop a hot piece of metal into cool water. The metal cools, the water warms, and the heat that leaves one goes into the other. That is calorimetry.',
      view: { kind: 'title', kicker: 'CHAPTER 5 · LESSON 6', title: 'Calorimetry:', em: 'heat lost = heat gained', sub: 'q water = −q metal' },
    },
    {
      ch: 0, say: '[[1]]A calorimeter measures heat transfer. In class we use a coffee cup calorimeter. [[2]]Heat flows from the hot metal into the cooler water, [[3]]until both reach the same final temperature. We assume no heat escapes the cup.',
      view: { kind: 'chain', title: 'Coffee-cup calorimeter', items: [{ text: 'Hot metal goes into cool water', at: 1 }, { text: 'Heat flows metal → water', at: 2 }, { text: 'Same final temperature, $T_f$', at: 3 }] },
    },
    {
      ch: 1, say: '[[1]]So the heat the water gains equals the heat the metal loses: q water equals negative q metal. [[2]]The minus sign is there because the metal’s q is negative and the water’s is positive. [[3]]Then write m c delta T for each side, with delta T equal to final minus initial for each object.',
      view: { kind: 'lines', lines: [
        { tex: 'q_{\\text{water}} = -\\,q_{\\text{metal}}', at: 1, box: true, big: true },
        { text: 'metal loses heat (−) · water gains it (+)', at: 2 },
        { tex: 'm_w c_w (T_f - T_w) = -\\left[m_m c_m (T_f - T_m)\\right]', at: 3, glow: true },
      ] },
    },
    {
      ch: 2, say: 'From your notes: seventy-five grams of lead at four hundred thirty-five degrees goes into one hundred twenty-five grams of water at twenty-three degrees. [[1]]Plug in both sides. [[2]]Multiply out: five twenty-three T f minus twelve thousand twenty-nine equals negative nine point seven five T f plus four thousand two hundred forty-one. [[3]]Collect the T f terms: five thirty-two point seven five T f equals sixteen thousand two hundred seventy. [[4]]T f is thirty point five, which rounds to thirty-one degrees.',
      view: { kind: 'lines', lines: [
        { tex: '(125)(4.184)(T_f - 23) = -\\left[(75)(0.130)(T_f - 435)\\right]', at: 1 },
        { tex: `${n(lead.a)}\\,T_f - ${n(lead.lhsConst)} = -${n(lead.b)}\\,T_f + ${n(lead.rhsConst)}`, at: 2 },
        { tex: `${n(lead.a + lead.b)}\\,T_f = ${n(lead.lhsConst + lead.rhsConst)}`, at: 3 },
        { tex: `T_f = ${lead.value.toFixed(2)} \\approx 31\\ {}^{\\circ}\\text{C}`, at: 4, glow: true },
      ] },
    },
    {
      ch: 3, say: 'Next example: sixty-eight grams of metal at one twenty-five goes into one hundred forty-five grams of water at twenty-five, and the water ends at twenty-eight degrees. What is the metal’s specific heat? [[1]]Plug in, with c as the unknown. [[2]]The water side is one thousand eight hundred twenty joules; the metal side is negative six thousand five hundred ninety-six c. [[3]]c equals point two eight joules per gram degree Celsius.',
      view: { kind: 'lines', lines: [
        { tex: '(145)(4.184)(28.0 - 25.0) = -\\left[(68)(c)(28.0 - 125.0)\\right]', at: 1 },
        { tex: `${n(metal.qWater)} = -\\left[${n(metal.metalPart)}\\,c\\right] = ${n(-metal.metalPart)}\\,c`, at: 2 },
        { tex: `c = ${metal.value.toFixed(4)} \\approx 0.28\\ \\text{J/g}\\cdot{}^{\\circ}\\text{C}`, at: 3, glow: true },
      ] },
    },
    {
      ch: 4, say: 'Exam tip: [[1]]the final temperature is the same for both objects. [[2]]Each delta T is final minus that object’s own starting temperature, so the metal’s delta T is negative. [[3]]Keep the brackets around the metal side so the minus sign applies to all of it.',
      view: { kind: 'cards', title: 'Exam tip', cards: [
        { head: 'One final temp', text: 'shared by metal and water', at: 1 },
        { head: 'Own ΔT', text: 'metal: $T_f - T_{\\text{metal}}$ is negative', at: 2 },
        { head: 'Brackets', text: '−[ m c ΔT ] for the metal', at: 3, dark: true },
      ] },
    },
    {
      ch: 5, say: 'Your turn! A five point oh oh gram piece of metal at one hundred degrees goes into twenty point oh grams of water at ten point oh degrees. The water rises to fifteen point oh. Find the specific heat of the metal.',
      countdown: 12,
      view: { kind: 'try', text: '5.00 g metal at 100.0 °C → 20.0 g water at 10.0 °C. Water ends at 15.0 °C. c of the metal?', hint: ['q_water = −q_metal', 'T_f = 15.0 for both'] },
    },
    {
      ch: 5, say: '[[1]]Water side: twenty times four point one eight four times five: four hundred eighteen point four. [[2]]Metal side: five times c times negative eighty-five: negative four twenty-five c. [[3]]c equals four eighteen point four over four twenty-five: point nine eight four.',
      view: { kind: 'lines', lines: [
        { tex: '(20.0)(4.184)(15.0 - 10.0) = -\\left[(5.00)(c)(15.0 - 100.0)\\right]', at: 1 },
        { tex: `${n(ws3.qWater)} = ${n(-ws3.metalPart)}\\,c`, at: 2 },
        { tex: `c = ${ws3.value.toFixed(3)}\\ \\text{J/g}\\cdot{}^{\\circ}\\text{C}`, at: 3, glow: true },
      ] },
    },
    {
      ch: 6, say: 'Recap. [[1]]In a calorimeter, heat lost by the hot object equals heat gained by the cold one. [[2]]Write q water equals negative q metal, with m c delta T on each side. [[3]]Both end at the same final temperature. Solve for whatever is missing.',
      view: { kind: 'recap', items: [
        { text: 'Heat lost = heat gained (no heat escapes).', at: 1 },
        { text: '$q_{\\text{water}} = -q_{\\text{metal}}$, mcΔT on each side.', at: 2 },
        { text: 'One shared $T_f$; solve for c, m or $T_f$.', at: 3 },
      ] },
    },
  ],
}
