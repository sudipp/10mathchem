// Chapter 5 · Lesson 3 video. Rearranging q = mcΔT, with the Specific Heat notes example (find c) and
// Specific Heat WS #6 (find m), #8 (find the final temperature) and #10 (your turn).
import { specificHeat } from '../../../chemistry-self-learning/src/energy.js'

const c = specificHeat({ q: 725, m: 152, Ti: 32.0, Tf: 45.0 }, 'c').value // 0.3669
const m = specificHeat({ q: 2215, c: 4.184, Ti: 34.1, Tf: 90.6 }, 'm').value // 9.370
const tf = specificHeat({ q: 535, m: 97.7, c: 0.451, Ti: 15.0 }, 'Tf') // ΔT 12.14, Tf 27.14
const coin = specificHeat({ q: 658, m: 28.3, Ti: 25.3, Tf: 96.7 }, 'c').value // 0.3256
const r3 = x => Number(x.toPrecision(3))
if (r3(c) !== 0.367 || r3(m) !== 9.37 || r3(tf.value) !== 27.1 || r3(coin) !== 0.326) throw new Error('rearranging examples changed')

export default {
  id: '03-solving-q-mct',
  tag: 'CHAPTER 5 · LESSON 3 · REARRANGING q = mcΔT',
  chapters: ['Triangle', 'Find c', 'Find m', 'Find T final', 'Exam tip', 'Your turn', 'Recap'],
  scenes: [
    {
      ch: 0, say: 'Your worksheet doesn’t always ask for q. Sometimes the unknown is the specific heat, the mass, or the final temperature. Here’s how to rearrange.',
      view: { kind: 'title', kicker: 'CHAPTER 5 · LESSON 3', title: 'Solving for', em: 'c, m and T final', sub: 'Cover the unknown' },
    },
    {
      ch: 0, say: 'Use the triangle: q on top, m, c and delta T on the bottom. Cover the unknown. [[1]]Cover c: c equals q over m delta T. [[2]]Cover m: m equals q over c delta T. [[3]]Cover delta T: delta T equals q over m c.',
      view: { kind: 'lines', lines: [
        { tex: 'q = m\\,c\\,\\Delta T', box: true },
        { tex: 'c = \\dfrac{q}{m\\,\\Delta T}', at: 1 },
        { tex: 'm = \\dfrac{q}{c\\,\\Delta T}', at: 2 },
        { tex: '\\Delta T = \\dfrac{q}{m\\,c}', at: 3 },
      ] },
    },
    {
      ch: 1, say: 'From your notes: a hundred fifty-two gram unknown substance absorbs seven hundred twenty-five joules and warms from thirty-two point oh to forty-five point oh degrees. [[1]]Delta T is thirteen point oh. [[2]]c equals seven twenty-five over one fifty-two times thirteen point oh. [[3]]That’s point three six seven joules per gram degree Celsius.',
      view: { kind: 'lines', lines: [
        { tex: '\\Delta T = 45.0 - 32.0 = 13.0\\ {}^{\\circ}\\text{C}', at: 1 },
        { tex: 'c = \\dfrac{725}{(152)(13.0)}', at: 2 },
        { tex: `= ${c.toFixed(5)} \\approx 0.367\\ \\text{J/g}\\cdot{}^{\\circ}\\text{C}`, at: 3, glow: true },
      ] },
    },
    {
      ch: 2, say: 'Worksheet number six: how many grams of water need two thousand two hundred fifteen joules to warm from thirty-four point one to ninety point six degrees? [[1]]Delta T is fifty-six point five. [[2]]m equals two two one five over four point one eight four times fifty-six point five. [[3]]Nine point three seven grams.',
      view: { kind: 'lines', lines: [
        { tex: '\\Delta T = 90.6 - 34.1 = 56.5\\ {}^{\\circ}\\text{C}', at: 1 },
        { tex: 'm = \\dfrac{2215}{(4.184)(56.5)}', at: 2 },
        { tex: `= ${m.toFixed(3)} \\approx 9.37\\ \\text{g}`, at: 3, glow: true },
      ] },
    },
    {
      ch: 3, say: 'Worksheet number eight asks for a final temperature. Five hundred thirty-five joules go into a ninety-seven point seven gram block with a specific heat of point four five one, starting at fifteen point oh degrees. [[1]]First find delta T: five thirty-five over ninety-seven point seven times point four five one: twelve point one degrees. [[2]]Then add it to the starting temperature: [[3]]fifteen point oh plus twelve point one is twenty-seven point one degrees.',
      view: { kind: 'lines', lines: [
        { tex: `\\Delta T = \\dfrac{535}{(97.7)(0.451)} = ${tf.dT.toFixed(2)}\\ {}^{\\circ}\\text{C}`, at: 1 },
        { tex: 'T_f = T_i + \\Delta T', at: 2 },
        { tex: `= 15.0 + ${tf.dT.toFixed(1)} = ${tf.value.toFixed(1)}\\ {}^{\\circ}\\text{C}`, at: 3, glow: true },
      ] },
    },
    {
      ch: 4, say: 'Exam tip: [[1]]the most common mistake is forgetting to add delta T back to the starting temperature. Delta T is the change, not the answer. [[2]]If heat is released, q is negative, so delta T is negative and the temperature goes down.',
      view: { kind: 'cards', title: 'Exam tip', cards: [
        { head: 'ΔT is the change', text: 'answer: $T_f = T_i + \\Delta T$', at: 1 },
        { head: 'Heat released', text: 'q < 0 → ΔT < 0 → it cools', at: 2, dark: true },
      ] },
    },
    {
      ch: 5, say: 'Your turn! Worksheet number ten: a twenty-eight point three gram coin absorbs six hundred fifty-eight joules while it warms from twenty-five point three to ninety-six point seven degrees. What is its specific heat?',
      countdown: 10,
      view: { kind: 'try', tex: 'q = 658\\ \\text{J},\\ m = 28.3\\ \\text{g},\\ 25.3 \\rightarrow 96.7\\ {}^{\\circ}\\text{C},\\ c = ?', hint: ['ΔT first', 'c = q / (mΔT)'] },
    },
    {
      ch: 5, say: '[[1]]Delta T is seventy-one point four. [[2]]c equals six fifty-eight over twenty-eight point three times seventy-one point four: point three two six joules per gram degree Celsius.',
      view: { kind: 'lines', lines: [{ tex: '\\Delta T = 96.7 - 25.3 = 71.4\\ {}^{\\circ}\\text{C}', at: 1 }, { tex: 'c = \\dfrac{658}{(28.3)(71.4)} = 0.326\\ \\text{J/g}\\cdot{}^{\\circ}\\text{C}', at: 2, glow: true }] },
    },
    {
      ch: 6, say: 'Recap. [[1]]Cover the unknown in the triangle to rearrange. [[2]]c equals q over m delta T, and m equals q over c delta T. [[3]]For a final temperature, find delta T, then add it to the starting temperature.',
      view: { kind: 'recap', items: [
        { text: 'Cover the unknown in the q / m c ΔT triangle.', at: 1 },
        { text: 'c = q/(mΔT) · m = q/(cΔT)', at: 2 },
        { text: '$T_f = T_i + q/(mc)$', at: 3 },
      ] },
    },
  ],
}
