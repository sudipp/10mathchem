// Chapter 5 · Lesson 1 video. Based on the Specific Heat notes (conservation of energy, endothermic vs exothermic,
// thermal energy, temperature, heat).
export default {
  id: '01-energy-heat',
  tag: 'CHAPTER 5 · LESSON 1 · ENERGY & HEAT',
  chapters: ['Energy', 'Endo vs exo', 'Temperature', 'Heat flow', 'Exam tip', 'Your turn', 'Recap'],
  scenes: [
    {
      ch: 0, say: 'Chapter five is all about energy: where it goes when things heat up, cool down, melt and boil.',
      view: { kind: 'title', kicker: 'CHAPTER 5 · LESSON 1', title: 'Energy, heat and', em: 'temperature', sub: 'Where does the energy go?' },
    },
    {
      ch: 0, say: 'First, the law of conservation of energy. Energy can change form, but it is never created or destroyed. [[1]]When gasoline burns in a car engine, chemical potential energy [[2]]turns into motion, the pistons moving, [[3]]and heat.',
      view: { kind: 'chain', title: 'Burning octane, C₈H₁₈', items: [{ text: 'Chemical potential energy', at: 1 }, { text: 'Kinetic energy: pistons move', at: 2 }, { text: 'Heat', at: 3 }] },
    },
    {
      ch: 1, say: 'Next, two words you will use all chapter. The system is the thing you are studying; everything else is the surroundings. [[1]]Endothermic: heat enters the system. Its energy goes up, and q is positive, like ice melting. [[2]]Exothermic: heat exits the system. Its energy goes down, and q is negative, like fuel burning.',
      view: { kind: 'table', title: 'System vs surroundings', rows: [
        { left: 'Endothermic', right: 'heat ENTERS the system · q is + · melting ice', at: 1 },
        { left: 'Exothermic', right: 'heat EXITS the system · q is − · burning fuel', at: 2 },
      ] },
    },
    {
      ch: 2, say: 'Temperature and heat are not the same thing. [[1]]Thermal energy is all the kinetic and potential energy of the particles. [[2]]Temperature measures the kinetic energy of the particles: hotter particles move faster. [[3]]Heat is thermal energy that flows from one object to another, measured in joules or calories.',
      view: { kind: 'cards', cards: [
        { head: 'Thermal energy', text: 'total KE + PE of the particles', at: 1 },
        { head: 'Temperature', text: 'measures particle kinetic energy', at: 2 },
        { head: 'Heat', text: 'thermal energy on the move (J or cal)', at: 3, dark: true },
      ] },
    },
    {
      ch: 3, say: 'Heat always flows the same way: [[1]]from the warmer object [[2]]to the cooler one. Hold a cup of hot cocoa: the cup cools down and your hand warms up. [[3]]The flow stops when both are at the same temperature. That is called thermal equilibrium.',
      view: { kind: 'chain', title: 'Heat flows downhill', items: [{ text: 'Warmer object: loses heat', at: 1 }, { text: 'Cooler object: gains heat', at: 2 }, { text: 'Same temperature: thermal equilibrium', at: 3 }] },
    },
    {
      ch: 4, say: 'Exam tip: [[1]]there is no such thing as cold flowing. Only heat flows, from warm to cool. [[2]]And always decide what the system is first, then ask: did heat go in, or out?',
      view: { kind: 'cards', title: 'Exam tip', cards: [
        { head: 'Only heat flows', text: 'never “cold”; always warm → cool', at: 1 },
        { head: 'Pick the system', text: 'heat in = endo (+) · heat out = exo (−)', at: 2, dark: true },
      ] },
    },
    {
      ch: 5, say: 'Your turn! You hold an ice cube and it melts. Which way does heat flow? And is melting endothermic or exothermic for the ice?',
      countdown: 8,
      view: { kind: 'try', text: 'An ice cube melts in your hand. Which way does heat flow? Endo or exo for the ice?', hint: ['Which is warmer?', 'The ice is the system'] },
    },
    {
      ch: 5, say: '[[1]]Your hand is warmer, so heat flows from your hand into the ice. [[2]]The ice gains energy, so melting is endothermic, and q is positive.',
      view: { kind: 'lines', lines: [{ text: 'hand (warmer) → ice (cooler)', at: 1, big: true }, { text: 'ice gains heat: endothermic, q > 0', at: 2, glow: true }] },
    },
    {
      ch: 6, say: 'Recap. [[1]]Energy changes form but is never created or destroyed. [[2]]Endothermic: heat in, q positive. Exothermic: heat out, q negative. [[3]]Temperature measures particle motion; heat flows from warm to cool until they match.',
      view: { kind: 'recap', items: [
        { text: 'Energy is conserved: it only changes form.', at: 1 },
        { text: 'Endo: heat in (q > 0). Exo: heat out (q < 0).', at: 2 },
        { text: 'Heat flows warm → cool until equilibrium.', at: 3 },
      ] },
    },
  ],
}
