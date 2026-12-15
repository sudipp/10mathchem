// Chapter 5 · Lesson 4 video. Based on the Heating & Cooling Curves notes: phase changes of water, the five parts
// of the heating curve (KE vs PE), and the cooling curve.
const SIDE = ['1 · ice warms', '2 · melts at 0 °C', '3 · water warms', '4 · boils at 100 °C', '5 · steam warms']
const COOL = ['1 · steam cools', '2 · condenses at 100 °C', '3 · water cools', '4 · freezes at 0 °C', '5 · ice cools']

export default {
  id: '04-heating-curves',
  tag: 'CHAPTER 5 · LESSON 4 · HEATING & COOLING CURVES',
  chapters: ['Phase changes', 'Heating curve', 'KE vs PE', 'Cooling curve', 'Exam tip', 'Your turn', 'Recap'],
  scenes: [
    {
      ch: 0, say: 'Heat ice at a steady rate, and the temperature does something strange: it climbs, stops, climbs, and stops again. Let’s see why.',
      view: { kind: 'title', kicker: 'CHAPTER 5 · LESSON 4', title: 'Heating and', em: 'cooling curves', sub: 'Slopes and plateaus' },
    },
    {
      ch: 0, say: 'Water has four phase changes. [[1]]Melting, solid to liquid, and [[2]]boiling, liquid to gas, absorb heat. [[3]]Condensing, gas to liquid, and [[4]]freezing, liquid to solid, release heat.',
      view: { kind: 'table', title: 'Phase changes of water', rows: [
        { left: 'Melting', right: 'solid → liquid · absorbs heat', at: 1 },
        { left: 'Boiling', right: 'liquid → gas · absorbs heat', at: 2 },
        { left: 'Condensing', right: 'gas → liquid · releases heat', at: 3 },
        { left: 'Freezing', right: 'liquid → solid · releases heat', at: 4 },
      ] },
    },
    {
      ch: 1, say: 'A heating curve plots temperature against the energy absorbed. [[1]]Part one: the ice warms up to zero degrees. [[2]]Part two: at zero degrees the ice melts, and the line goes flat. [[3]]Part three: the liquid water warms from zero to one hundred. [[4]]Part four: at one hundred degrees the water boils, flat again. [[5]]Part five: the steam warms above one hundred.',
      view: { kind: 'curve', title: 'Heating curve of water', drawAt: [1, 2, 3, 4, 5], side: SIDE.map((text, i) => ({ text, at: i + 1 })) },
    },
    {
      ch: 2, say: 'Why the flat parts? [[1]]On the sloped parts, one, three and five, the temperature rises, so the particles speed up: kinetic energy increases. [[2]]On the flat parts, two and four, the temperature stays the same. The energy goes into pulling the molecules apart, so potential energy increases.',
      view: { kind: 'curve', title: 'Sloped vs flat', hl: [[1, 1], [3, 1], [5, 1], [2, 2], [4, 2]], labels: [{ text: 'Slopes: KE ↑', x: 440, y: 230, at: 1, color: '#CC5833' }, { text: 'Flats: PE ↑', x: 440, y: 275, at: 2, color: '#3D6B9A' }] },
    },
    {
      ch: 2, say: 'Notice that part four is much longer than part two. [[1]]Melting takes three hundred thirty-four joules per gram: the heat of fusion. [[2]]Boiling takes two thousand two hundred sixty joules per gram: the heat of vaporization. [[3]]Pulling liquid molecules all the way apart into a gas takes far more energy.',
      view: { kind: 'cards', cards: [
        { head: 'ΔH_fus = 334 J/g', text: 'melt or freeze (part 2)', at: 1 },
        { head: 'ΔH_vap = 2260 J/g', text: 'boil or condense (part 4)', at: 2 },
        { head: 'Boiling is longest', text: 'about 7 times more energy', at: 3, dark: true },
      ] },
    },
    {
      ch: 3, say: 'A cooling curve runs the other way, plotting temperature against energy released. [[1]]The steam cools. [[2]]At one hundred degrees it condenses. [[3]]The water cools. [[4]]At zero degrees it freezes. [[5]]And the ice cools. This time kinetic and potential energy both decrease.',
      view: { kind: 'curve', cooling: true, title: 'Cooling curve of water', drawAt: [1, 2, 3, 4, 5], side: COOL.map((text, i) => ({ text, at: i + 1 })), labels: [{ text: 'KE ↓ · PE ↓', x: 120, y: 260, at: 5, color: '#3D6B9A' }] },
    },
    {
      ch: 4, say: 'Exam tip: [[1]]sloped means the temperature is changing: kinetic energy. [[2]]Flat means a phase change at a constant temperature: potential energy. [[3]]For water, the flats are always at zero and one hundred degrees.',
      view: { kind: 'cards', title: 'Exam tip', cards: [
        { head: 'Sloped', text: 'temperature changes · KE', at: 1 },
        { head: 'Flat', text: 'phase change · PE · temp constant', at: 2 },
        { head: 'Water', text: 'flats at 0 °C and 100 °C', at: 3, dark: true },
      ] },
    },
    {
      ch: 5, say: 'Your turn! On the heating curve, which numbers show potential energy increasing? And what phase change happens at number four?',
      countdown: 8,
      view: { kind: 'try', text: 'Which parts show PE increasing? What happens at part 4?', hint: ['flat or sloped?', 'which temperature?'] },
    },
    {
      ch: 5, say: '[[1]]Potential energy increases on the flat parts, two and four. [[2]]Part four is at one hundred degrees: boiling, liquid to gas.',
      view: { kind: 'curve', title: 'PE ↑ on 2 and 4', hl: [[2, 1], [4, 1], [4, 2]], labels: [{ text: '2 and 4: PE ↑', x: 440, y: 230, at: 1, color: '#CC5833' }, { text: '4: boiling, 100 °C', x: 440, y: 275, at: 2, color: '#3D6B9A' }] },
    },
    {
      ch: 6, say: 'Recap. [[1]]A heating curve has five parts: three slopes and two flats. [[2]]Slopes: the temperature changes and kinetic energy rises. [[3]]Flats: melting at zero and boiling at one hundred, where potential energy rises. A cooling curve runs the same parts backward.',
      view: { kind: 'recap', items: [
        { text: 'Five parts: 3 slopes, 2 flats.', at: 1 },
        { text: 'Slopes: temperature changes (KE).', at: 2 },
        { text: 'Flats: 0 °C melt, 100 °C boil (PE).', at: 3 },
      ] },
    },
  ],
}
