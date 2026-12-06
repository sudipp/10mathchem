// Chapter 5 · Lesson 2 video. Based on the Specific Heat notes: the definition, the 50 g Al vs Cu question,
// q = mcΔT, and the notes' worked examples (25.6 g water warmed; 15.0 g water cooled).
import { specificHeat } from '../../../chemistry-self-learning/src/energy.js'

const warm = specificHeat({ m: 25.6, c: 4.184, Ti: 20.0, Tf: 50.0 }, 'q').value // 3213.3 J
const cool = specificHeat({ m: 15.0, c: 4.184, Ti: 55.0, Tf: 23.0 }, 'q').value // −2008.3 J
const iron = specificHeat({ m: 50.0, c: 0.45, Ti: 30.0, Tf: 80.0 }, 'q').value // 1125 J
if (Math.round(warm) !== 3213 || Math.round(cool) !== -2008 || iron !== 1125) throw new Error('specific heat examples changed')

export default {
  id: '02-specific-heat',
  tag: 'CHAPTER 5 · LESSON 2 · SPECIFIC HEAT',
  chapters: ['Specific heat', 'q = mcΔT', 'Warming', 'Cooling', 'Exam tip', 'Your turn', 'Recap'],
  scenes: [
    {
      ch: 0, say: 'Why does a metal spoon get hot so fast, while the water in the pot takes forever? The answer is specific heat.',
      view: { kind: 'title', kicker: 'CHAPTER 5 · LESSON 2', title: 'Specific heat and', em: 'q = mcΔT', sub: 'How much heat moved?' },
    },
    {
      ch: 0, say: '[[1]]Specific heat is the energy needed to raise the temperature of one gram of a substance by one degree Celsius. [[2]]Its unit is joules per gram degree Celsius. [[3]]For liquid water it is four point one eight four, which is very high.',
      view: { kind: 'lines', lines: [{ text: 'energy to raise 1 g by 1 °C', at: 1, big: true }, { tex: 'c\\ \\text{in}\\ \\text{J/g}\\cdot{}^{\\circ}\\text{C}', at: 2 }, { tex: 'c_{\\text{water}} = 4.184\\ \\text{J/g}\\cdot{}^{\\circ}\\text{C}', at: 3, glow: true }] },
    },
    {
      ch: 0, say: 'Your notes ask: fifty grams of aluminum and fifty grams of copper. Which takes longer to heat to one hundred degrees? [[1]]Aluminum’s specific heat is point nine oh three; [[2]]copper’s is point three eight five. [[3]]A bigger specific heat means more energy per degree, so the aluminum takes longer.',
      view: { kind: 'table', title: '50 g Al vs 50 g Cu', rows: [
        { left: 'Aluminum', right: 'c = 0.903 J/g·°C', at: 1 },
        { left: 'Copper', right: 'c = 0.385 J/g·°C', at: 2 },
        { left: 'Slower', right: 'aluminum: bigger c, more energy per degree', at: 3 },
      ] },
    },
    {
      ch: 1, say: 'The heat that moves depends on three things. [[1]]q equals m c delta T. [[2]]q is heat in joules, m is mass in grams, c is the specific heat, [[3]]and delta T is the change in temperature: always final minus initial.',
      view: { kind: 'lines', lines: [
        { tex: 'q = m\\,c\\,\\Delta T', at: 1, box: true, big: true },
        { text: 'q heat (J) · m mass (g) · c specific heat (J/g·°C)', at: 2 },
        { tex: '\\Delta T = T_{\\text{final}} - T_{\\text{initial}}', at: 3, glow: true },
      ] },
    },
    {
      ch: 2, say: 'Example from your notes: how much heat raises twenty-five point six grams of water from twenty point oh to fifty point oh degrees? [[1]]Delta T is fifty minus twenty: thirty point oh degrees. [[2]]q equals twenty-five point six, times four point one eight four, times thirty point oh. [[3]]That is three thousand two hundred ten joules. Positive: the water absorbed heat, so it is endothermic.',
      view: { kind: 'lines', lines: [
        { tex: '\\Delta T = 50.0 - 20.0 = 30.0\\ {}^{\\circ}\\text{C}', at: 1 },
        { tex: 'q = (25.6)(4.184)(30.0)', at: 2 },
        { tex: `= ${warm.toFixed(1)}\\ \\text{J} \\approx 3210\\ \\text{J}\\ (+,\\ \\text{endothermic})`, at: 3, glow: true },
      ] },
    },
    {
      ch: 3, say: 'Now cool fifteen point oh grams of water from fifty-five point oh down to twenty-three point oh. [[1]]Delta T is twenty-three minus fifty-five: negative thirty-two point oh. [[2]]q equals fifteen point oh, times four point one eight four, times negative thirty-two point oh. [[3]]Negative two thousand ten joules. Negative q means heat was released: exothermic.',
      view: { kind: 'lines', lines: [
        { tex: '\\Delta T = 23.0 - 55.0 = -32.0\\ {}^{\\circ}\\text{C}', at: 1 },
        { tex: 'q = (15.0)(4.184)(-32.0)', at: 2 },
        { tex: `= ${cool.toFixed(1)}\\ \\text{J} \\approx -2010\\ \\text{J}\\ (-,\\ \\text{exothermic})`, at: 3, glow: true },
      ] },
    },
    {
      ch: 4, say: 'Exam tip: [[1]]write q, m, c and delta T first, with a question mark on the unknown, just like the blanks on your worksheet. [[2]]Delta T is always final minus initial, so cooling gives a negative q. [[3]]And round to the smallest number of significant figures in the problem.',
      view: { kind: 'cards', title: 'Exam tip', cards: [
        { head: 'List the four', text: 'q = ? · m = · c = · ΔT =', at: 1 },
        { head: 'Final − initial', text: 'cooling → ΔT and q negative', at: 2 },
        { head: 'Sig figs', text: 'fewest in the givens', at: 3, dark: true },
      ] },
    },
    {
      ch: 5, say: 'Your turn! How much heat raises fifty point oh grams of iron from thirty point oh to eighty point oh degrees? Iron’s specific heat is point four five.',
      countdown: 10,
      view: { kind: 'try', tex: 'm = 50.0\\ \\text{g},\\ c = 0.45,\\ 30.0 \\rightarrow 80.0\\ {}^{\\circ}\\text{C},\\ q = ?', hint: ['ΔT = final − initial', 'q = mcΔT'] },
    },
    {
      ch: 5, say: '[[1]]Delta T is fifty point oh degrees. [[2]]q equals fifty point oh times point four five times fifty point oh, which is eleven twenty-five. [[3]]Point four five has two significant figures, so the answer is eleven hundred joules, absorbed.',
      view: { kind: 'lines', lines: [{ tex: '\\Delta T = 80.0 - 30.0 = 50.0\\ {}^{\\circ}\\text{C}', at: 1 }, { tex: `q = (50.0)(0.45)(50.0) = ${iron}\\ \\text{J}`, at: 2 }, { tex: '\\approx 1100\\ \\text{J}\\ \\ (2\\ \\text{sig figs})', at: 3, glow: true }] },
    },
    {
      ch: 6, say: 'Recap. [[1]]Specific heat is the energy to warm one gram by one degree. Bigger c, slower to heat up. [[2]]q equals m c delta T, with delta T equal to final minus initial. [[3]]Positive q: absorbed, endothermic. Negative q: released, exothermic.',
      view: { kind: 'recap', items: [
        { text: 'c = energy for 1 g, 1 °C. Bigger c → warms slower.', at: 1 },
        { text: 'q = mcΔT, ΔT = final − initial.', at: 2 },
        { text: 'q > 0 absorbed (endo) · q < 0 released (exo).', at: 3 },
      ] },
    },
  ],
}
