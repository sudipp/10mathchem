// Chapter 5 · Lesson 5 video. Heating curve calculations with the class values (ice 2.08, water 4.184, steam 2.04,
// ΔH_fus 334, ΔH_vap 2260), the notes' example (25.0 g ice, −25.0 → 95.0 °C) and notes Ex 1 as the "your turn".
import { waterPath } from '../../../chemistry-self-learning/src/energy.js'

const ex = waterPath(25.0, -25, 95)
const turn = waterPath(12.5, -10, 0)
const cool = waterPath(10.0, 50, -23)
if (ex.total !== 19587 || turn.total !== 4435 || cool.total !== -5910) throw new Error('curve examples changed')
const [q1, q2, q3] = ex.steps.map(s => s.rounded)
const fmt = n => n.toLocaleString('en-US').replace('-', '−')

export default {
  id: '05-curve-calculations',
  tag: 'CHAPTER 5 · LESSON 5 · HEATING CURVE CALCULATIONS',
  chapters: ['Which equation', 'Example', 'Add them up', 'Cooling', 'Exam tip', 'Your turn', 'Recap'],
  scenes: [
    {
      ch: 0, say: 'How much energy does it take to turn ice into hot water? Split the trip into the parts of the heating curve, find q for each part, and add them up.',
      view: { kind: 'title', kicker: 'CHAPTER 5 · LESSON 5', title: 'Heating curve', em: 'calculations', sub: 'Ice to steam in 5 easy steps' },
    },
    {
      ch: 0, say: '[[1]]On the sloped parts, use q equals m c delta T, with the right specific heat: two point oh eight for ice, four point one eight four for water, two point oh four for steam. [[2]]On the flat parts, use q equals m delta H: three hundred thirty-four for melting, two thousand two hundred sixty for boiling.',
      view: { kind: 'curve', title: 'Which equation?', hl: [[1, 1], [3, 1], [5, 1]], side: [
        { text: '1, 3, 5: $q = mc\\Delta T$', at: 1, strong: true }, { text: 'c: ice 2.08 · water 4.184 · steam 2.04', at: 1 },
        { text: '2: $q = m\\Delta H_{\\text{fus}}$, 334 J/g', at: 2 }, { text: '4: $q = m\\Delta H_{\\text{vap}}$, 2260 J/g', at: 2 },
      ] },
    },
    {
      ch: 1, say: 'From your notes: twenty-five point oh grams of ice at negative twenty-five degrees becomes water at ninety-five degrees. [[1]]Step one: warm the ice to zero. q equals twenty-five, times two point oh eight, times twenty-five: thirteen hundred joules. [[2]]Step two: melt it. Twenty-five times three thirty-four: eight thousand three hundred fifty joules. [[3]]Step three: warm the water from zero to ninety-five: nine thousand nine hundred thirty-seven joules. It never reaches one hundred, so there is no boiling step.',
      view: { kind: 'curve', title: '25.0 g of ice: −25.0 → 95.0 °C', hl: [[1, 1], [2, 2], [3, 3]], dots: [{ x: 140 + 160 * 0.95, T: 95, at: 3 }], side: [
        { text: `$q_1 = (25.0)(2.08)(25.0)$ = ${fmt(q1)} J`, at: 1 }, { text: `$q_2 = (25.0)(334)$ = ${fmt(q2)} J`, at: 2 }, { text: `$q_3 = (25.0)(4.184)(95.0)$ = ${fmt(q3)} J`, at: 3 },
      ] },
    },
    {
      ch: 2, say: '[[1]]Now add the steps: thirteen hundred, plus eight thousand three hundred fifty, plus nine thousand nine hundred thirty-seven. [[2]]Nineteen thousand five hundred eighty-seven joules. Your notes say: no sig figs here. Round each step to the nearest whole number, then add.',
      view: { kind: 'lines', lines: [
        { tex: `q_{\\text{total}} = q_1 + q_2 + q_3 = ${q1} + ${q2} + ${q3}`, at: 1 },
        { tex: `= ${fmt(ex.total).replace(',', '{,}')}\\ \\text{J}`, at: 2, glow: true, big: true },
      ] },
    },
    {
      ch: 3, say: 'Cooling works the same way, but every step is negative. Your worksheet: cool ten point oh grams of water from fifty to negative twenty-three. [[1]]Cool the water to zero: negative two thousand ninety-two joules. [[2]]Freeze it, using negative three thirty-four: negative three thousand three hundred forty. [[3]]Cool the ice to negative twenty-three: negative four seventy-eight. [[4]]Total: negative five thousand nine hundred ten joules released.',
      view: { kind: 'lines', lines: [
        { tex: `q_1 = (10.0)(4.184)(0 - 50) = ${cool.steps[0].rounded}\\ \\text{J}`, at: 1 },
        { tex: `q_2 = (10.0)(-334) = ${cool.steps[1].rounded}\\ \\text{J}`, at: 2 },
        { tex: `q_3 = (10.0)(2.08)(-23 - 0) = ${cool.steps[2].rounded}\\ \\text{J}`, at: 3 },
        { tex: `q_{\\text{total}} = ${fmt(cool.total).replace('−', '-').replace(',', '{,}')}\\ \\text{J}`, at: 4, glow: true },
      ] },
    },
    {
      ch: 4, say: 'Exam tip: [[1]]sketch the curve and mark where you start and stop, so you only include the steps you pass through. [[2]]Use the specific heat for the phase you are in. [[3]]And when cooling, every delta T and every delta H is negative.',
      view: { kind: 'cards', title: 'Exam tip', cards: [
        { head: 'Sketch it', text: 'mark start and stop; count the steps', at: 1 },
        { head: 'Right c', text: 'ice 2.08 · water 4.184 · steam 2.04', at: 2 },
        { head: 'Cooling', text: 'every q is negative', at: 3, dark: true },
      ] },
    },
    {
      ch: 5, say: 'Your turn! How much energy is needed to melt twelve point five grams of ice at negative ten degrees to water at zero degrees?',
      countdown: 10,
      view: { kind: 'try', text: '12.5 g of ice at −10.0 °C → water at 0.0 °C. Total energy?', hint: ['2 steps', 'warm, then melt'] },
    },
    {
      ch: 5, say: '[[1]]Two steps. Warm the ice: twelve point five times two point oh eight times ten is two hundred sixty joules. [[2]]Melt it: twelve point five times three thirty-four is four thousand one hundred seventy-five. [[3]]Total: four thousand four hundred thirty-five joules.',
      view: { kind: 'lines', lines: [
        { tex: `q_1 = (12.5)(2.08)(10.0) = ${turn.steps[0].rounded}\\ \\text{J}`, at: 1 },
        { tex: `q_2 = (12.5)(334) = ${turn.steps[1].rounded}\\ \\text{J}`, at: 2 },
        { tex: `q_{\\text{total}} = ${turn.total}\\ \\text{J}`, at: 3, glow: true },
      ] },
    },
    {
      ch: 6, say: 'Recap. [[1]]Sloped parts use q equals m c delta T; flat parts use q equals m delta H. [[2]]Only include the steps you pass through. [[3]]Round each step to a whole number, then add. When cooling, every step is negative.',
      view: { kind: 'recap', items: [
        { text: 'Slopes: q = mcΔT. Flats: q = mΔH.', at: 1 },
        { text: 'Only the steps between start and stop.', at: 2 },
        { text: 'Round each step, then add; cooling is all negative.', at: 3 },
      ] },
    },
  ],
}
