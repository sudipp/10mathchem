// Chapter 5 notes: energy, specific heat, heating/cooling curves of water and calorimetry (Hoyer, Unit 5).
// Every number inside a worked example is computed here from the class constants; none is typed by hand.
import { beyond, example, figure, list, p, rule, section, steps as howTo, table, tip, trap } from '../build.js'
import { SPECIFIC_HEATS, WATER, calorimetry, minus, show, specificHeat, waterPath, whole } from '../../energy.js'
import { cal as calItem, curve, sh as shItem } from './ch5-items.js'

const CU = 'J/g·°C'
const nums = o => Object.fromEntries(Object.entries(o).map(([a, b]) => [a, Number(b)]))
const sh = (given, find) => specificHeat(nums(given), find)
const cal = (given, find) => calorimetry(nums(given), find)
const r4 = x => minus(String(Number(Number(x).toFixed(4))))
const f = (x, sf) => show(x, sf)
// Sci-notation companion for answers whose trailing zeros are ambiguous.
const J = (x, sf) => { const s = show(x, sf); return /0$/.test(s) && !s.includes('.') && Math.abs(x) >= 1000 ? `${s} J (${show(x, sf, true)} J)` : `${s} J` }
// Worked examples whose steps come from the same builders as the practice items (so notes and answers cannot disagree).
const calEx = (id, q, given, find, sf, label) => { const it = calItem(id, 'Notes', q, given, find, sf); return example(q, it.steps, `${label} = ${it.answer}`) }
const shEx = (id, q, given, find, sf, label) => { const it = shItem(id, 'Notes', q, given, find, sf); return example(q, it.steps, `${label} = ${it.answer}`) }
let exampleNo = 0
// A heating/cooling curve example whose steps and total come from the same engine as the practice items.
const curveExample = (q, mt, Ti, Tf, path = {}, answerNote = '') => {
  const c = curve(`notes-${++exampleNo}`, mt, Ti, Tf, path)
  return example(q, c.lines, `qtotal = ${whole(c.total)} J${answerNote}`)
}

// ---------------------------------------------------------------------------------------------------
const energyBasics = section('c5-energy-basics', 'Energy basics, conservation of energy, and the Unit 5 vocabulary', 1, [
  p('Chapter 5 is about **energy**: how much of it moves, which way it moves, and what it does to the particles it enters. Every problem on the Unit 5 exam is one of three jobs: (1) a **temperature change** in one substance, solved with **q = mcΔT**; (2) a **phase change** at constant temperature, solved with **q = mΔH**; or (3) **heat passing between two objects**, solved with **qwater = −qmetal**. This section gives you the language and the big idea that all three share.'),
  rule('Law of conservation of energy', 'During physical and chemical processes, energy may **change form**, but it is **never created or destroyed**. If a chemical system gains energy, the surroundings lose that same amount. If the system loses energy, the surroundings gain it.'),
  p('Two examples straight from the notes: when **octane (C₈H₁₈)**, the main component of gasoline, burns in a car engine, chemical bond energy (potential energy) is converted into mechanical energy (the pistons moving, which is kinetic energy) and **heat**. When you turn on a light switch, electrical energy is converted into **light and heat**. In both cases the energy that goes in equals the energy that comes out; it only changes costume.'),
  p('The two kinds of energy you must keep straight are **kinetic energy (KE)**, the energy of motion (particles moving, vibrating, rotating), and **potential energy (PE)**, stored energy due to position or arrangement (attractions between particles, energy in chemical bonds). The entire chapter rests on one pairing: **temperature goes with KE, and phase changes go with PE.** When the temperature of a substance changes, the particles are speeding up or slowing down (KE). When a substance melts or boils at a constant temperature, the particles are being pulled apart or let go (PE).'),
  table('Unit 5 vocabulary (class wording: the review sheet says "know the definitions")', ['Term', 'Definition (say it this way)', 'Memory hook'], [
    ['Thermodynamics', 'The branch of physical science that deals with heat and other forms of energy.', '"thermo" = heat, "dynamics" = change/motion'],
    ['Thermal energy', 'The total of all the kinetic and potential energy within the particles of a substance.', 'TOTAL of KE + PE; depends on how much stuff there is'],
    ['Temperature', 'A measure of the kinetic energy of the particles within a substance.', 'Thermometer reading = how fast the particles move'],
    ['Heat', 'The flow (transfer) of thermal energy from one object to another. It always flows from warmer to cooler. Measured in joules (J) or calories.', 'Energy in transit: a flow, not something an object "has"'],
    ['Specific heat', 'The amount of energy required to raise the temperature of ONE gram of a substance by ONE degree Celsius. Units: J/g·°C.', '"per gram, per degree"'],
    ['System', 'The object or process you are studying (the thing whose energy gain or loss you track).', 'The star of the problem'],
    ['Surroundings', 'Everything else that can exchange energy with the system.', 'The rest of the world (the water, the air, your hand)'],
    ['Calorimetry', 'A measurement of the heat transfer (flow of energy) between two objects, using a calorimeter (a coffee-cup calorimeter in high school).', '"calor" = heat, "metry" = measuring'],
    ['Heating curve', 'A graph showing the temperature of a substance plotted against the amount of energy that was ABSORBED.', 'Energy goes IN'],
    ['Cooling curve', 'A graph showing the temperature of a substance plotted against the amount of energy that was RELEASED.', 'Energy comes OUT'],
    ['Heat of fusion (ΔHfus)', 'The amount of heat needed to melt or freeze a substance. (334 J/g for water.)', 'Fusion = solid ↔ liquid'],
    ['Heat of vaporization (ΔHvap)', 'The amount of heat needed to boil or condense a substance. (2260 J/g for water.)', 'Vapor = liquid ↔ gas'],
    ['Endothermic', 'A change in which energy/heat ENTERS the chemical system; q is positive; it results in an increase in chemical potential energy.', 'ENdo = ENters'],
    ['Exothermic', 'A change in which energy/heat EXITS the chemical system; q is negative; it results in a decrease in chemical potential energy.', 'EXo = EXits'],
    ['Absolute zero', 'The temperature at which particles stop moving: 0 K.', 'Nothing can be colder'],
  ], 'The first 14 rows are the 14 terms listed on the Unit 5 Exam Review. Learn the wording; the exam asks you to define them.'),
  tip('Study the terms as pairs and triples that are easy to confuse: **thermal energy / temperature / heat** (three different things), **heating curve / cooling curve**, **ΔHfus / ΔHvap**, **endothermic / exothermic**, **system / surroundings**. Most wrong answers come from swapping two members of one group.'),
  trap('"Heat" and "temperature" are NOT synonyms in this class. On a definition question include the key phrase: **kinetic energy** for temperature, **kinetic AND potential energy (total)** for thermal energy, and **flow/transfer from warmer to cooler** for heat.'),
  trap('Do not write that energy is "used up" or "lost". When a hot object cools, its energy went into the surroundings (conservation of energy). The word "lost" in a problem always means "transferred to the surroundings".'),
])

// ---------------------------------------------------------------------------------------------------
const endoExo = section('c5-endo-exo', 'Endothermic vs. exothermic, system and surroundings, and the sign of q', 1, [
  p('Every energy problem has a **system** (the thing you are following) and **surroundings** (everything else). Heat is drawn in the notes as arrows between the two. The sign of q is always written **from the system\'s point of view**: did the system gain energy or lose it?'),
  table('Endothermic vs. exothermic (from the system\'s point of view)', ['', 'Endothermic', 'Exothermic'], [
    ['Energy/heat', 'ENTERS the system', 'EXITS the system'],
    ['Sign of q', 'Positive (+q)', 'Negative (−q)'],
    ['Potential energy of the system', 'Increases', 'Decreases'],
    ['Surroundings', 'Lose energy (get cooler)', 'Gain energy (get warmer)'],
    ['Water examples', 'Melting, boiling, warming up', 'Freezing, condensing, cooling down'],
    ['Other examples', 'Ice melting in your hand', 'Burning octane in an engine'],
    ['Which curve?', 'Heating curve (energy absorbed)', 'Cooling curve (energy released)'],
  ]),
  rule('Sign of q', '**q is positive when the system gains (absorbs) heat from the surroundings → endothermic. q is negative when the system loses (transfers) heat to the surroundings → exothermic.** The surroundings always have the opposite sign: whatever the system gains, the surroundings lose.'),
  tip('**ENdo = ENters** (energy goes IN, +q). **EXo = EXits** (energy goes OUT, −q). Think of EXIT signs.'),
  example('An ice cube is held in a bare hand and melts. Name the system and the surroundings, the direction heat flows, the sign of q for the ice, and whether the melting is endothermic or exothermic.', [
    'System = the ice. Surroundings = your hand (and the air).',
    'Heat always flows from warmer to cooler, so heat flows from your warm hand INTO the cold ice.',
    'The ice gains energy, so q of the ice is positive and the process is endothermic (the ice gains potential energy as it melts).',
    'Your hand loses exactly that much energy: q of the hand is negative. That is why your hand feels cold.',
  ], 'Endothermic for the ice (q > 0). The hand (surroundings) loses the heat. "Cold" does not flow; heat does.'),
  example('For each process, decide whether the WATER is endothermic or exothermic and give the sign of q: (a) ice melting, (b) steam condensing on a cold mirror, (c) liquid water boiling, (d) liquid water freezing, (e) hot water cooling from 90 °C to 40 °C.', [
    '(a) Melting: the ice absorbs heat. Endothermic, q > 0.',
    '(b) Condensing: the steam releases heat to the mirror. Exothermic, q < 0.',
    '(c) Boiling: the water absorbs heat. Endothermic, q > 0.',
    '(d) Freezing: the water releases heat. Exothermic, q < 0.',
    '(e) Cooling: ΔT = 40 − 90 = −50 °C, so q = mcΔT is negative. Exothermic.',
  ], '(a) endo, + (b) exo, − (c) endo, + (d) exo, − (e) exo, −. Absorbing phase changes: melting and boiling. Releasing phase changes: freezing and condensing.'),
  trap('**Exothermic does not mean "hot" and endothermic does not mean "cold".** Freezing water is exothermic even though the ice is cold: the water is releasing energy. Use the direction of energy flow, not how the object feels.'),
  trap('The sign belongs to the object you called the system. If a problem says "heat is released by the metal", the metal\'s q is negative; the same heat is absorbed by the water, whose q is positive. Never give both objects the same sign.'),
  beyond('Where "potential energy" lives in chemical reactions', 'In a chemical reaction the stored energy is in the bonds. In an exothermic reaction such as burning fuel, the product molecules sit at lower chemical potential energy than the reactants, and the difference is released as heat and work. Chemists write that as ΔH < 0. In this class you write q (with + for endothermic and − for exothermic), and the idea is the same. For water changing phase there are no bonds being broken inside the molecules: only the attractions BETWEEN molecules change, which is why melting and boiling still count as potential-energy changes.'),
])

// ---------------------------------------------------------------------------------------------------
const tea = { m: 250, Ti: 20, Tf: 90 }, tub = { m: 80000, Ti: 20, Tf: 40 }
const teaQ = sh({ ...tea, c: WATER.liquid }, 'q').value, tubQ = sh({ ...tub, c: WATER.liquid }, 'q').value
const tempHeat = section('c5-temp-heat', 'Temperature vs. thermal energy vs. heat', 1, [
  p('These three words describe three different things, and the exam likes to test whether you know which is which.'),
  table('Thermal energy, temperature and heat compared', ['', 'Thermal energy', 'Temperature', 'Heat'], [
    ['What it is', 'The TOTAL of all the kinetic and potential energy of the particles', 'A MEASURE of the kinetic energy of the particles', 'The FLOW (transfer) of thermal energy between objects'],
    ['Depends on amount of matter?', 'Yes: more particles, more total energy', 'No: a drop and a lake can have the same temperature', 'Yes: it is a quantity of energy that moved'],
    ['Units', 'J (joules) or calories', '°C, °F or K', 'J (joules) or calories'],
    ['Measured with', 'Calculated (q = mcΔT)', 'A thermometer', 'A calorimeter'],
    ['Direction', 'Not a direction', 'Not a direction', 'Always warmer → cooler'],
  ]),
  p('**Temperature** tells you how fast the particles are moving on average: hotter means faster particles. It can be given in Fahrenheit, Celsius or Kelvin. **Absolute zero is 0 K**, the temperature at which the particles stop moving. In this chapter you almost always work in °C, and a **change** in temperature is the same number in °C and in K (a rise of 10 °C is a rise of 10 K).'),
  rule('Heat flows from warmer to cooler', 'Heat is the flow of thermal energy from one object to another, and it **always flows from the warmer object to the cooler object** until both are at the same temperature (**thermal equilibrium**). In the notes: the cup gets cooler while the hand gets warmer; the ice gets warmer while the hand gets cooler. Heat is measured in joules or calories.'),
  example('A mug holds 250 g of tea at 90 °C. A bathtub holds 80,000 g of water at 40 °C. Both started at 20 °C. Which has the higher temperature, and which has more thermal energy gained above 20 °C? (c of water = 4.184 J/g·°C)', [
    'Temperature: 90 °C is higher than 40 °C, so the TEA has the higher temperature (its particles move faster on average).',
    `Energy in the tea: q = mcΔT = (${tea.m})(4.184)(${tea.Tf - tea.Ti}) ≈ ${f(teaQ, 3)} J.`,
    `Energy in the tub: q = mcΔT = (${tub.m})(4.184)(${tub.Tf - tub.Ti}) ≈ ${f(tubQ, 3)} J.`,
    `The tub holds about ${Math.round(tubQ / teaQ)} times as much added thermal energy even though it is cooler.`,
  ], 'The tea has the higher temperature; the bathtub has far more thermal energy. Temperature is not the same as total energy.'),
  trap('"Cold flows from the ice into your hand" is wrong. **Only heat flows**, and it flows from your warm hand into the cold ice. The ice feels cold because your hand is losing energy to it.'),
  trap('A bigger sample does NOT automatically have a higher temperature. Mass changes the amount of thermal energy and the amount of heat needed; it does not change the temperature of a substance that is already at equilibrium.'),
  beyond('Temperature is really an AVERAGE', 'The particles in a substance do not all move at the same speed. Temperature is proportional to the AVERAGE kinetic energy of the particles. The class definition ("a measure of the kinetic energy of the particles") is what you write on the exam; "average" is the full picture. The Kelvin scale is the Celsius scale shifted by 273.15 (K = °C + 273.15), so 0 K = −273.15 °C.'),
])

// ---------------------------------------------------------------------------------------------------
const speed = c => c < 0.2 ? 'very fast (tiny c)' : c < 0.5 ? 'fast' : c < 1 ? 'moderately fast' : c < 3 ? 'slowly' : 'very slowly (huge c)'
const AL = 0.903, CUc = 0.385
const alDT = sh({ q: 1000, m: 50, c: AL }, 'dT').value, cuDT = sh({ q: 1000, m: 50, c: CUc }, 'dT').value
const alQ = sh({ m: 50, c: AL, dT: 20 }, 'q').value, cuQ = sh({ m: 50, c: CUc, dT: 20 }, 'q').value
const specificConcept = section('c5-specific-concept', 'Specific heat: the idea, the units, and why metals heat up faster than water', 1, [
  rule('Specific heat (c)', 'The **amount of energy required to raise the temperature of ONE gram of a substance by ONE degree Celsius.** Units: **J/g·°C**.'),
  p('Different materials need different amounts of energy to warm up. Specific heat is the number that captures that difference. A specific heat of **4.184 J/g·°C** for liquid water means: put **4.184 joules** into **1 gram** of water and its temperature rises by **1 °C**. Two grams need twice as much (8.368 J) for the same 1 °C, and 1 gram needs twice as much (8.368 J) to rise 2 °C. That is exactly where the equation q = mcΔT comes from: the heat is proportional to the **mass**, to the **specific heat**, and to the **temperature change**.'),
  table('The class specific heat table (J/g·°C)', ['Substance', 'Specific heat, c', 'Warms up…'], [
    ...SPECIFIC_HEATS.map(([name, c]) => [name, String(c), speed(c)]),
  ], 'Use the value the PROBLEM prints when it prints one (the notes use lead = 0.130, Calorimetry WS uses lead = 0.129, Specific Heat WS uses ethanol = 2.44, and Unit 5 Q16 uses 0.129 for silver). For heating/cooling curves of water use the curve constants: ice 2.08, water 4.184, steam 2.04.'),
  rule('Big c = slow to change temperature; small c = quick', 'A **large** specific heat means the substance needs a lot of energy per gram per °C, so it **heats up slowly** (and cools slowly). A **small** specific heat means a little energy changes the temperature a lot, so it **heats up quickly**. Metals have small c; liquid water has a very large c.'),
  example('The notes ask: "Which sample will take longer to heat to 100 °C?" Take 50.0 g of aluminum (c = 0.903 J/g·°C) and 50.0 g of copper (c = 0.385 J/g·°C), both given the same 1000 J of heat. Which warms more, and which takes longer to reach 100 °C?', [
    `Use ΔT = q / (mc). Aluminum: ΔT = 1000 / [(50.0)(0.903)] = ${f(alDT, 3)} °C.`,
    `Copper: ΔT = 1000 / [(50.0)(0.385)] = ${f(cuDT, 3)} °C.`,
    'Same heat and same mass, but copper (smaller c) warms more than twice as much. So copper reaches 100 °C first.',
    'The aluminum needs more energy per degree, so it takes LONGER to heat to 100 °C.',
  ], 'Aluminum takes longer to reach 100 °C because it has the larger specific heat. Copper heats faster.'),
  example('How much energy does each metal need to warm by the same 20.0 °C (50.0 g samples)?', [
    `Aluminum: q = mcΔT = (50.0)(0.903)(20.0) = ${f(alQ, 3)} J.`,
    `Copper: q = mcΔT = (50.0)(0.385)(20.0) = ${f(cuQ, 3)} J.`,
    'The same temperature rise costs aluminum more than twice the energy: that is what "larger specific heat" means.',
  ], `Aluminum ${f(alQ, 3)} J vs. copper ${f(cuQ, 3)} J.`),
  list([
    '**Same mass, same heat:** the substance with the SMALLER c shows the BIGGER temperature rise.',
    '**Same mass, same temperature change:** the substance with the LARGER c absorbs MORE heat.',
    '**Same substance, double the mass:** double the heat for the same temperature change.',
    '**Heating one sample for longer** (steady heat source) means more energy absorbed, so a bigger temperature change.',
  ]),
  trap('A high specific heat does NOT mean the substance gets hot easily. It is the opposite: high c = hard to heat = slow to warm up and slow to cool down. Water (4.184) is the slowest of the common substances in the table.'),
  trap('Specific heat is a property of the SUBSTANCE (per gram). Do not confuse it with the total heat of an object. A big pot and a small pot of the same water have the same specific heat but different amounts of thermal energy.'),
  tip('Think of c as **stubbornness**. Water is very stubborn about changing temperature (c = 4.184); metals are pushovers (c around 0.1–0.9).'),
  beyond('Why water\'s specific heat is so high', 'Water molecules attract each other strongly (hydrogen bonds), so a lot of the energy added goes into stretching and rearranging those attractions as well as speeding the molecules up. That is why oceans warm and cool slowly and moderate coastal climates, and why water is used as a coolant in engines.'),
])

// ---------------------------------------------------------------------------------------------------
const e1 = sh({ m: 25.6, c: 4.184, Ti: 20, Tf: 50 }, 'q')
const e2 = sh({ q: 725, m: 152, Ti: 32, Tf: 45 }, 'c')
const e3 = sh({ m: 15, c: 4.184, Ti: 55, Tf: 23 }, 'q')
const e4 = sh({ m: 555, c: 2.03, Ti: -15, Tf: 10 }, 'q')
const e5 = sh({ q: 2215, c: 4.184, Ti: 34.1, Tf: 90.6 }, 'm')
const e6 = sh({ q: 535, m: 97.7, c: 0.451, Ti: 15 }, 'Tf')
const e7 = sh({ q: 245, m: 30, c: 0.385 }, 'dT')
const e8 = sh({ m: 50, c: 0.45, Ti: 30, Tf: 80 }, 'q')
const equation = section('c5-equation', 'q = mcΔT: the equation, its units, and rearranging it', 1, [
  rule('The specific heat equation', '**q = mcΔT**, where **ΔT = Tfinal − Tinitial**.'),
  table('What each letter means', ['Symbol', 'Meaning', 'Unit', 'Notes'], [
    ['q', 'Heat gained or lost', 'J (joules)', '+ if absorbed (endothermic), − if released (exothermic)'],
    ['m', 'Mass of the sample', 'g (grams)', 'Convert kg → g first (1 kg = 1000 g)'],
    ['c', 'Specific heat', 'J/g·°C', 'Look it up in the table or use the value in the problem'],
    ['ΔT', 'Change in temperature', '°C', 'ΔT = Tfinal − Tinitial: ALWAYS final minus initial'],
  ]),
  p('**The sign comes from ΔT.** If the sample warms, Tfinal is bigger than Tinitial, ΔT is positive, and so is q (heat absorbed). If the sample cools, Tfinal is smaller, ΔT is negative, and q is negative (heat released). Mass and specific heat are never negative, so you never need to guess the sign: it is the sign of ΔT.'),
  howTo('The worksheet routine (use it every time)', [
    'Write the four letters down the page: **q = , m = , c = , ΔT =** and put a **?** on the unknown.',
    'Fill in what is given. If you are given two temperatures, calculate **ΔT = Tfinal − Tinitial** (watch negative starting temperatures).',
    'Rearrange the equation for the unknown BEFORE plugging in numbers.',
    'Plug in with units, calculate, and keep a few extra digits.',
    'Round to the **smallest number of sig figs in the givens** and write the unit.',
    'Check the sign: warming → + ; cooling → −.',
  ]),
  table('Rearranging q = mcΔT (cover the unknown in the triangle)', ['To find', 'Use', 'Unit of the answer'], [
    ['q (heat)', 'q = m × c × ΔT', 'J'],
    ['c (specific heat)', 'c = q ÷ (m × ΔT)', 'J/g·°C'],
    ['m (mass)', 'm = q ÷ (c × ΔT)', 'g'],
    ['ΔT (temperature change)', 'ΔT = q ÷ (m × c)', '°C'],
    ['Tfinal', 'Tfinal = Tinitial + q ÷ (m × c)', '°C'],
    ['Tinitial', 'Tinitial = Tfinal − q ÷ (m × c)', '°C'],
  ]),
  p('**The triangle:** draw a triangle with **q on top** and **m, c and ΔT along the bottom**. Cover the quantity you want: if what is left is side by side, multiply; if it is one over the other, divide. Cover q and you see m·c·ΔT (multiply). Cover c and you see q over (m·ΔT) (divide). Same for m and ΔT.'),
  example('How much heat is needed to raise the temperature of 25.6 g of water from 20.0 °C to 50.0 °C? (c of H₂O = 4.184 J/g·°C)', [
    'q = ?   m = 25.6 g   c = 4.184 J/g·°C   ΔT = 50.0 − 20.0 = 30.0 °C',
    `q = mcΔT = (25.6)(4.184)(30.0) = ${r4(e1.value)} J`,
    `Three sig figs in every given → ${f(e1.value, 3)} J. ΔT > 0, so q is positive (heat absorbed, endothermic).`,
  ], `q = ${J(e1.value, 3)}`),
  example('Calculate the specific heat of a 152 g unknown substance that absorbs 725 J of heat. The temperature changes from 32.0 °C to 45.0 °C.', [
    'q = 725 J   m = 152 g   c = ?   ΔT = 45.0 − 32.0 = 13.0 °C',
    'Cover c in the triangle: c = q / (m × ΔT).',
    `c = 725 / [(152)(13.0)] = 725 / ${r4(152 * 13)} = ${r4(e2.value)} J/g·°C`,
    `Round to 3 sig figs: ${f(e2.value, 3)} J/g·°C.`,
  ], `c = ${f(e2.value, 3)} ${CU}`),
  example('How many joules of heat are released when 15.0 g of water is cooled from 55.0 °C to 23.0 °C? (c of H₂O = 4.184 J/g·°C)', [
    'q = ?   m = 15.0 g   c = 4.184 J/g·°C   ΔT = 23.0 − 55.0 = −32.0 °C   (final − initial)',
    `q = mcΔT = (15.0)(4.184)(−32.0) = ${r4(e3.value)} J`,
    `Round to 3 sig figs: ${f(e3.value, 3)} J. q is NEGATIVE: the water released heat (exothermic). "Released" asks for the amount: ${f(-e3.value, 3)} J left the water.`,
  ], `q = −${f(-e3.value, 3)} J (the water releases ${f(-e3.value, 3)} J)`),
  example('The specific heat of wood is 2.03 J/g·°C. How much heat is needed to convert 555 g of wood at −15.0 °C to 10.0 °C?', [
    'q = ?   m = 555 g   c = 2.03 J/g·°C   ΔT = 10.0 − (−15.0) = 25.0 °C   (subtracting a negative: add)',
    `q = mcΔT = (555)(2.03)(25.0) = ${r4(e4.value)} J`,
    `Round to 3 sig figs: ${J(e4.value, 3)}.`,
  ], `q = ${J(e4.value, 3)}`),
  example('How many grams of water would require 2215 J of heat to raise its temperature from 34.1 °C to 90.6 °C? (c of water = 4.184 J/g·°C)', [
    'q = 2215 J   m = ?   c = 4.184 J/g·°C   ΔT = 90.6 − 34.1 = 56.5 °C',
    'Cover m in the triangle: m = q / (c × ΔT).',
    `m = 2215 / [(4.184)(56.5)] = 2215 / ${r4(4.184 * 56.5)} = ${r4(e5.value)} g`,
    `Round to 3 sig figs: ${f(e5.value, 3)} g.`,
  ], `m = ${f(e5.value, 3)} g`),
  example('A 97.7 g block of metal starts at 15.0 °C and has c = 0.451 J/g·°C. What is its final temperature if 535 J of heat is added?', [
    'q = 535 J   m = 97.7 g   c = 0.451 J/g·°C   ΔT = ?   Tinitial = 15.0 °C',
    `Step 1, find the CHANGE: ΔT = q / (mc) = 535 / [(97.7)(0.451)] = 535 / ${r4(97.7 * 0.451)} = ${r4(e6.dT)} °C`,
    `Step 2, add it to the start: Tfinal = Tinitial + ΔT = 15.0 + ${r4(e6.dT)} = ${r4(e6.value)} °C`,
    `Round to 3 sig figs: ${f(e6.value, 3)} °C. (Heat was added, so the final temperature must be higher than the start. It is.)`,
  ], `Tfinal = ${f(e6.value, 3)} °C`),
  example('How much does the temperature of a 30.0 g copper sample (c = 0.385 J/g·°C) rise if it absorbs 245 J?', [
    'q = 245 J   m = 30.0 g   c = 0.385 J/g·°C   ΔT = ?',
    `ΔT = q / (mc) = 245 / [(30.0)(0.385)] = 245 / ${r4(30 * 0.385)} = ${r4(e7.value)} °C`,
    `Round to 3 sig figs: ${f(e7.value, 3)} °C. The answer is the CHANGE in temperature (not the final temperature).`,
  ], `ΔT = ${f(e7.value, 3)} °C`),
  example('How much heat is needed to raise the temperature of 50.0 g of iron from 30.0 °C to 80.0 °C? (c of iron = 0.45 J/g·°C)', [
    'q = ?   m = 50.0 g   c = 0.45 J/g·°C   ΔT = 80.0 − 30.0 = 50.0 °C',
    `q = mcΔT = (50.0)(0.45)(50.0) = ${r4(e8.value)} J`,
    `The specific heat 0.45 has only 2 sig figs, so round to 2: ${J(e8.value, 2)}.`,
  ], `q = ${J(e8.value, 2)}`),
  trap('**ΔT backwards.** ΔT is ALWAYS final minus initial. If you subtract the other way you get the wrong sign: a cooling sample would show a positive q. Check: cooling should give a negative q.'),
  trap('**Forgetting the last step when solving for the final temperature.** q/(mc) gives ΔT, the CHANGE. Tfinal = Tinitial + ΔT. A final temperature of 12 °C when the problem started at 15 °C and added heat is a red flag.'),
  trap('**Double negatives.** For −15.0 °C → 10.0 °C, ΔT = 10.0 − (−15.0) = +25.0 °C, not −5.0 °C. Put parentheses around negative temperatures.'),
  trap('**Units.** m must be in grams and q in joules. If a problem gives kilograms or kilojoules, convert FIRST (1 kg = 1000 g, 1 kJ = 1000 J) or your answer is off by a factor of 1000.'),
])

// ---------------------------------------------------------------------------------------------------
const demo = curve('notes-anatomy', '10.0', '-10.0', '110.0')
const boilShare = Math.round(100 * demo.steps[3].r / demo.total)
const ratioVF = (WATER.vap / WATER.fus).toFixed(1)
const curveAnatomy = section('c5-curve-anatomy', 'Heating curve anatomy: slopes, plateaus, and KE vs. PE', 1, [
  p('A **heating curve** is a graph of **temperature (y-axis) against energy absorbed (x-axis)** for a substance being heated steadily. For water it is NOT a straight line: it climbs, flattens, climbs, flattens, and climbs again. Each piece has a number (1–5) on the Unit 5 review, and each piece has its own equation and its own energy story.'),
  figure('heating-curve'),
  table('The five segments of the heating curve of water', ['#', 'What is happening', 'Phase(s) present', 'Temperature', 'Equation', 'Constant for water', 'Energy that changes'], [
    ['1', 'The ice warms up', 'Solid (ice)', 'Rising, below 0 °C', 'q = mcΔT', 'c = 2.08 J/g·°C', 'KE ↑'],
    ['2', 'The ice MELTS (flat)', 'Solid + liquid together', 'Constant at 0 °C', 'q = mΔHfus', 'ΔHfus = 334 J/g', 'PE ↑'],
    ['3', 'The liquid water warms up', 'Liquid (water)', 'Rising, 0 °C to 100 °C', 'q = mcΔT', 'c = 4.184 J/g·°C', 'KE ↑'],
    ['4', 'The water BOILS (flat)', 'Liquid + gas together', 'Constant at 100 °C', 'q = mΔHvap', 'ΔHvap = 2260 J/g', 'PE ↑'],
    ['5', 'The steam warms up', 'Gas (steam)', 'Rising, above 100 °C', 'q = mcΔT', 'c = 2.04 J/g·°C', 'KE ↑'],
  ]),
  rule('The two-line summary of the whole curve', '**Sloped segments (1, 3, 5): the temperature changes, so use q = mcΔT, and the energy goes into KINETIC energy (the particles speed up).** **Flat segments (2, 4): a phase change at constant temperature, so use q = mΔH, and the energy goes into POTENTIAL energy (the particles rearrange).**'),
  p('Why does the temperature stay flat during melting and boiling even though you keep adding heat? Because temperature measures **kinetic energy**, and the added energy is going somewhere else: into **potential energy**, as the molecules break free of the fixed positions of the solid (melting) or separate from each other to form a gas (boiling). The notes call these **latent ("hidden") periods where molecular rearrangement occurs**: the thermometer cannot see the energy going in, but the substance is changing phase. Once the whole sample has changed phase, the energy goes back into speeding up the particles and the temperature rises again.'),
  list([
    '**1:** the temperature of the ice (solid) is increasing. **KE ↑**',
    '**2:** at 0 °C the ice begins to melt. There is no change in temperature. **PE ↑**',
    '**3:** the temperature of the water (liquid) increases from 0 °C to 100 °C. **KE ↑**',
    '**4:** at 100 °C the water begins to boil. There is no change in temperature. **PE ↑**',
    '**5:** after all the water has boiled, the temperature of the steam (gas) increases. **KE ↑**',
  ]),
  example('A 10.0 g sample of ice at −10.0 °C is heated all the way to steam at 110.0 °C. Which segment takes the most energy, and what share of the total is it?', demo.lines.concat([
    `Boiling (segment 4) is ${whole(demo.steps[3].r)} J out of ${whole(demo.total)} J, about ${boilShare}% of the energy.`,
  ]), `Segment 4 (boiling) takes the most energy: ΔHvap (2260 J/g) is ${ratioVF} times ΔHfus (334 J/g). That is why the boiling plateau is by far the longest.`),
  list([
    '**Plateau length:** at a steady heating rate, the length of a flat segment is proportional to the energy it absorbs: m·ΔH. Boiling is about ' + ratioVF + ' times longer than melting for the same sample.',
    '**Steepness of a slope:** a steady heating rate raises the temperature by 1/(mc) per joule. The larger c is, the shallower the slope. Liquid water (c = 4.184) has the shallowest slope; ice (2.08) and steam (2.04) are steeper.',
    '**A bigger sample** has the same shape and the same plateau temperatures (0 °C and 100 °C) but every segment is longer (the energies scale with m).',
    '**Where is the sample a single phase?** Only on the slopes: segment 1 is solid only, 3 is liquid only, 5 is gas only. On a plateau two phases are present together.',
  ]),
  trap('**Using q = mcΔT on a flat segment.** The temperature is constant there, so ΔT = 0 and mcΔT would give 0 J, but a lot of energy is being absorbed. Flat segment → q = mΔH.'),
  trap('**Calling segment 2 "the solid" or segment 4 "the liquid".** The Unit 5 questions ask about the PHASE CHANGE (melting at 2, boiling at 4). The states are: 1 solid, 3 liquid, 5 gas.'),
  trap('**Saying kinetic energy is constant on the whole curve, or that PE does not change on the slopes.** The rule is KE rises on 1, 3, 5 (temperature rising) and PE rises on 2 and 4 (phase changes). The review asks exactly this (Q9 and Q10).'),
  tip('**P-P-P: Plateau = Phase change = Potential energy.** Slopes = temperature changing = **K**inetic energy.'),
])

// ---------------------------------------------------------------------------------------------------
const exact12 = (() => { const c = curve('notes-q12-probe', '94.0', '-13.0', '110.0'); return { sum: c.total, steps: c.steps.map(s => s.r) } })()
const curveCalcs = section('c5-curve-calcs', 'Heating curve calculations: the five-step method and the whole-number rule', 1, [
  p('To find the total energy for a heating curve problem, **split the trip into the segments the sample passes through, find q for each one, and add.** You never need a formula for the whole trip, only the same two equations over and over.'),
  figure('heating-curve'),
  table('Constants for water (given on the Unit 5 review)', ['Quantity', 'Value', 'Used at'], [
    ['Specific heat of ice (solid), c', '2.08 J/g·°C', 'Segment 1 (q = mcΔT)'],
    ['Specific heat of liquid water, c', '4.184 J/g·°C', 'Segment 3 (q = mcΔT)'],
    ['Specific heat of steam (gas), c', '2.04 J/g·°C', 'Segment 5 (q = mcΔT)'],
    ['Heat of fusion, ΔHfus', '± 334 J/g', 'Segment 2 (q = mΔHfus): + when heating (melting), − when cooling (freezing)'],
    ['Heat of vaporization, ΔHvap', '± 2260 J/g', 'Segment 4 (q = mΔHvap): + when heating (boiling), − when cooling (condensing)'],
    ['Melting / freezing point', '0 °C', 'Where segment 2 sits'],
    ['Boiling / condensing point', '100 °C', 'Where segment 4 sits'],
  ], 'These are printed on the exam review. The class table lists ice as 2.03 and steam as 2.02, but for heating/cooling curves use 2.08 and 2.04.'),
  howTo('Ice to steam in 5 easy steps (the class method)', [
    '**q₁** = heat the ice to 0 °C: **q₁ = m·c(ice)·ΔT**, with c(ice) = 2.08.',
    '**q₂** = melt the ice into a liquid at 0 °C: **q₂ = m·ΔHfus**, with ΔHfus = 334 J/g.',
    '**q₃** = heat the water from 0 °C to 100 °C: **q₃ = m·c(liquid)·ΔT**, with c(liquid) = 4.184.',
    '**q₄** = boil the liquid into a gas at 100 °C: **q₄ = m·ΔHvap**, with ΔHvap = 2260 J/g.',
    '**q₅** = heat the gas above 100 °C: **q₅ = m·c(gas)·ΔT**, with c(gas) = 2.04.',
    '**qtotal = q₁ + q₂ + q₃ + q₄ + q₅.** Use only the steps your sample actually passes through.',
  ]),
  rule('The rounding rule for curve problems', 'The teacher\'s instruction on the review: **"Round your answers to the nearest whole number… NO sig figs."** Round **each step** (each q) to the nearest whole joule, then **add the rounded values.** Do not write the total in scientific notation or with 3 sig figs.'),
  p(`Why it matters: in Question 12 the five steps are ${exact12.steps.map(whole).join(' + ')}. Rounding each step first and adding gives **${whole(exact12.sum)} J** (the teacher's key). If you kept the decimals and rounded only the total you would get ${whole(Math.round(waterPath(94, -13, 110).exact))} J, which does not match the key.`),
  table('Which steps do I need? (use the 5-step labels)', ['The sample starts as…', '…and ends as…', 'Steps used'], [
    ['ice below 0 °C', 'ice, still below 0 °C', 'q₁ only'],
    ['ice below 0 °C', 'water at 0 °C (just melted)', 'q₁ and q₂'],
    ['ice below 0 °C', 'liquid water between 0 °C and 100 °C', 'q₁, q₂, q₃'],
    ['ice below 0 °C', 'steam above 100 °C', 'q₁, q₂, q₃, q₄, q₅ (all five)'],
    ['ice at exactly 0 °C', 'liquid water above 0 °C', 'q₂, q₃'],
    ['liquid water', 'liquid water at a different temperature', 'q₃ only (mcΔT with c = 4.184)'],
    ['liquid water', 'steam above 100 °C', 'q₃ (up to 100 °C), q₄, q₅'],
    ['liquid water at 100 °C', 'steam at 100 °C', 'q₄ only'],
    ['steam', 'steam at a different temperature', 'q₅ only (mcΔT with c = 2.04)'],
  ], 'Cooling problems use the same steps in reverse order with negative signs (next section). In the worked examples below the steps are numbered in the order they are used (q₁, q₂, q₃…), as in the teacher\'s key; this table uses the full five-step labels.'),
  tip('Before any arithmetic, **sketch the curve**, put a dot where the sample STARTS and another where it ENDS, and count the segments between the dots. That count is the number of q values. A final temperature below 100 °C means NO boiling step; a starting temperature above 0 °C means NO ice steps.'),
  curveExample('Unit 5 Q11. How much heat is required to change a 35.0 g sample of H₂O at −25.0 °C to 83.0 °C?', '35.0', '-25.0', '83.0', { remark: 'Final 83.0 °C is below 100 °C: no boiling.' }),
  curveExample('Unit 5 Q12. How much heat is required to change a 94.0 g sample of H₂O at −13.0 °C to 110.0 °C?', '94.0', '-13.0', '110.0', { remark: 'Crosses both phase changes: all five steps.' }),
  curveExample('Notes: How much energy is required to melt 12.5 g of ice at −10.0 °C to water at 0.0 °C?', '12.5', '-10.0', '0.0', { from: 'solid', to: 'liquid', remark: 'Final state is liquid at 0 °C: warm the ice, then melt it. No water-warming step (ΔT would be 0).' }),
  curveExample('Notes: How much energy is required to melt 25.0 g of ice at −25.0 °C to water at 95.0 °C?', '25.0', '-25.0', '95.0', {}, ''),
  curveExample('A 45.0 g sample of liquid water at 20.0 °C is heated to steam at 115.0 °C. How much heat is required?', '45.0', '20.0', '115.0', { remark: 'Starts as liquid: no ice or melting steps.' }),
  curveExample('How much heat is needed to take 30.0 g of ice that is already at 0.0 °C to liquid water at 60.0 °C?', '30.0', '0.0', '60.0', { from: 'solid', remark: 'The ice is already at 0 °C, so there is no ice-warming step (ΔT = 0): melt it, then warm the water.' }),
  curveExample('How much heat is needed to warm 22.0 g of steam from 105.0 °C to 135.0 °C?', '22.0', '105.0', '135.0', {}, ''),
  trap('**Using mcΔT on a flat segment** (or mΔH on a sloped one). Ask: is the temperature changing? Yes → mcΔT. No (the sample is melting or boiling) → mΔH.'),
  trap('**Forgetting a phase change.** From −25 °C to 83 °C you cross 0 °C, so the melting step (q₂ = mΔHfus) is required even though the starting and ending temperatures look like "just a temperature change".'),
  trap('**Using the wrong specific heat for the phase.** Warming ice → 2.08. Warming liquid water → 4.184. Warming steam → 2.04. A very common slip is using 4.184 for all three.'),
  trap('**Wrong ΔT on a segment.** Each sloped segment has its OWN ΔT between the segment\'s endpoints: for q₃ it is 100 − 0 (or Tfinal − 0 for a partial trip), not Tfinal − Tinitial for the whole trip.'),
  trap('**Adding an extra boiling step for a final temperature of 95 °C.** Water at 95 °C has not reached 100 °C, so it has not boiled. Boiling only enters when the final state is steam (above 100 °C, or boiled completely at 100 °C).'),
  trap('**Mixing rounding rules.** Curve problems: whole joules, each step, no sig figs. Specific-heat and calorimetry problems: fewest sig figs in the givens. Writing 2.6 × 10⁴ J for Q11, or rounding a curve step to 2 or 3 sig figs, loses credit.'),
])

// ---------------------------------------------------------------------------------------------------
const heatFreeze = 58 * WATER.fus
const cooling = section('c5-cooling', 'Cooling curves: the same five segments, in reverse, with negative signs', 1, [
  p('A **cooling curve** is a graph of **temperature against energy RELEASED.** It is the heating curve run backwards: the sample starts as steam (or whatever the hottest state is) and loses energy, so every step is **exothermic** and every q is **negative**.'),
  figure('cooling-curve'),
  list([
    '**1:** the temperature of the steam (gas) is decreasing. **KE ↓**',
    '**2:** at 100 °C the steam begins to condense. There is no change in temperature. **PE ↓**',
    '**3:** the temperature of the water (liquid) decreases from 100 °C to 0 °C. **KE ↓**',
    '**4:** at 0 °C the water begins to freeze. There is no change in temperature. **PE ↓**',
    '**5:** after all the water has frozen, the temperature of the ice (solid) is decreasing. **KE ↓**   (The notes print "ice (gas)" here; it is a typo. Ice is the solid.)',
  ]),
  table('The cooling curve of water, segment by segment', ['Segment', 'What is happening', 'Equation', 'Constant', 'Sign of q', 'Energy'], [
    ['1', 'Steam cools down to 100 °C', 'q = mcΔT', 'c = 2.04 J/g·°C', '−  (ΔT < 0)', 'KE ↓'],
    ['2', 'Steam CONDENSES at 100 °C (flat)', 'q = mΔHvap', 'ΔHvap = −2260 J/g', '−', 'PE ↓'],
    ['3', 'Liquid water cools from 100 °C to 0 °C', 'q = mcΔT', 'c = 4.184 J/g·°C', '−  (ΔT < 0)', 'KE ↓'],
    ['4', 'Water FREEZES at 0 °C (flat)', 'q = mΔHfus', 'ΔHfus = −334 J/g', '−', 'PE ↓'],
    ['5', 'Ice cools below 0 °C', 'q = mcΔT', 'c = 2.08 J/g·°C', '−  (ΔT < 0)', 'KE ↓'],
  ]),
  rule('Cooling = every q is negative', 'The constants are the same as for heating, but **ΔHfus = −334 J/g** and **ΔHvap = −2260 J/g** (the teacher: "+" if heating and "−" if cooling), and on every sloped segment **ΔT = Tfinal − Tinitial is negative** because the final temperature is lower. A cooling answer is a negative number (heat released, exothermic). The steps are the SAME size as in the matching heating problem; only the signs flip.'),
  p(`Energy is conserved, so melting and freezing the same sample at 0 °C are mirror images. Melting 58.0 g of ice absorbs +${whole(heatFreeze)} J; freezing 58.0 g of water releases −${whole(heatFreeze)} J. That is why one pair of numbers (±334 and ±2260) is enough for both directions.`),
  p('**"How much heat is RELEASED?"** The teacher\'s key for Question 13 gives the NEGATIVE number (−29,299 J), the q of the system. If you want to be safe on a worded problem write **"q = −29,299 J (29,299 J released)"**. Never give a positive q for a cooling problem without saying what it means.'),
  curveExample('Unit 5 Q13. How much heat is released from 58.0 g of H₂O as it cools from 25.0 °C to −32.0 °C?', '58.0', '25.0', '-32.0', { remark: 'Cooling: the water cools to 0 °C, freezes, then the ice cools. Every q is negative.' }, ' (heat released)'),
  curveExample('How much heat is released when 50.0 g of steam at 150.0 °C cools to liquid water at 25.0 °C?', '50.0', '150.0', '25.0', { remark: 'Steam cools to 100 °C, condenses at 100 °C, then the liquid cools to 25.0 °C. It never reaches 0 °C, so there is no freezing.' }, ' (heat released)'),
  curveExample('How much heat is released when 100. g of liquid water at 0 °C freezes completely into ice at 0 °C?', '100.', '0', '0', { from: 'liquid', to: 'solid', remark: 'Only the flat freezing segment: the temperature does not change, so there is no mcΔT step.' }, ' (heat released)'),
  curveExample('How much heat is released when 15.0 g of water at 40.0 °C is cooled to ice at −20.0 °C?', '15.0', '40.0', '-20.0', {}, ' (heat released)'),
  trap('**Positive answers on a cooling problem.** If the sample is losing energy, every q (and the total) must be negative. A positive total means a sign error, usually ΔT = initial − final.'),
  trap('**Using +334 or +2260 when cooling.** Freezing and condensing RELEASE heat: use −334 and −2260.'),
  trap('**Wrong order.** Cooling from steam: cool the steam → condense → cool the liquid → freeze → cool the ice. Start from the sample\'s starting phase and stop at its final phase.'),
  trap('**Treating the cooling curve as a different problem type.** It is not. Same equations, same constants, negative signs. If you can do the heating problem you can do the cooling problem.'),
  tip('A cooling curve read left to right is a heating curve read right to left. KE ↓ on the slopes, PE ↓ on the plateaus, and energy flows OUT.'),
])

// ---------------------------------------------------------------------------------------------------
const phaseVocab = section('c5-phase-vocab', 'Phase-change vocabulary: melting, freezing, boiling, condensing, fusion and vaporization', 1, [
  p('Water has three states of matter, solid (ice), liquid (water) and gas (steam), and four phase changes between them. The notes group them by whether the sample is **absorbing heat** (going toward the right: solid → liquid → gas) or **releasing heat** (going toward the left).'),
  table('The four phase changes of water', ['Phase change', 'From → to', 'Heat', 'Endo / exo', 'Where (water)', 'ΔH', 'Equation'], [
    ['Melting', 'solid → liquid', 'Absorbs', 'Endothermic (+q)', '0 °C', '+334 J/g', 'q = mΔHfus'],
    ['Freezing', 'liquid → solid', 'Releases', 'Exothermic (−q)', '0 °C', '−334 J/g', 'q = mΔHfus (negative)'],
    ['Boiling', 'liquid → gas', 'Absorbs', 'Endothermic (+q)', '100 °C', '+2260 J/g', 'q = mΔHvap'],
    ['Condensing', 'gas → liquid', 'Releases', 'Exothermic (−q)', '100 °C', '−2260 J/g', 'q = mΔHvap (negative)'],
  ]),
  rule('Heat of fusion and heat of vaporization', '**Heat of fusion (ΔHfus)** is the amount of heat needed to **melt OR freeze** a substance: 334 J/g for water. **Heat of vaporization (ΔHvap)** is the amount of heat needed to **boil OR condense** a substance: 2260 J/g for water. The number is the same in both directions; only the sign changes (+ when the sample absorbs, − when it releases).'),
  table('What the particles are doing in each state', ['State', 'Particles', 'Energy picture'], [
    ['Solid (ice)', 'Locked in fixed positions, vibrating in place', 'Lowest potential energy; KE depends on the temperature'],
    ['Liquid (water)', 'Close together but free to slide past each other', 'More potential energy than the solid (melting added ΔHfus)'],
    ['Gas (steam)', 'Far apart, moving freely', 'Highest potential energy (boiling added ΔHvap, much larger than ΔHfus)'],
  ]),
  list([
    'Melting and boiling are **endothermic**; freezing and condensing are **exothermic**.',
    'During any of the four, the **temperature stays constant** (0 °C or 100 °C for water) until the whole sample has changed.',
    'Because a phase change happens at constant temperature, you use **q = mΔH**, never mcΔT.',
    'ΔHvap (2260) is much bigger than ΔHfus (334): it takes far more energy to pull the molecules completely apart than to loosen them into a liquid.',
  ]),
  trap('**Mixing up fusion and vaporization.** Fusion = melt/freeze = 334 J/g = solid ↔ liquid = 0 °C. Vaporization = boil/condense = 2260 J/g = liquid ↔ gas = 100 °C.'),
  trap('**"Boiling breaks the bonds in the water molecules."** It does not. The O–H bonds INSIDE each molecule stay intact; boiling overcomes the attractions BETWEEN molecules. That is the potential energy that increases.'),
  tip('**Fusion = Freeze/melt (F–F). Vaporization = liquid ↔ vapor.** Small number (334) for the small change; big number (2260) for the big change.'),
  beyond('Evaporation, sublimation, deposition', 'Evaporation is vaporization from the surface of a liquid at ANY temperature below its boiling point (boiling happens throughout the liquid at the boiling point). Both absorb heat, which is why sweating cools you. Solids can also change directly to gas (sublimation, e.g. dry ice) and gases directly to solids (deposition, e.g. frost). Those changes are not on the Unit 5 curves.'),
])

// ---------------------------------------------------------------------------------------------------
const lead = cal({ mw: 125, Tw: 23, mm: 75, cm: 0.130, Tm: 435 }, 'Tf')
const leadItem = calItem('notes-cal-lead', 'Notes: Calorimetry', 'lead problem', { mw: '125', Tw: '23', mm: '75', cm: '0.130', Tm: '435' }, 'Tf', 2)
const calSetup = section('c5-calorimetry-setup', 'Calorimetry: setup and logic (qwater = −qmetal)', 1, [
  rule('Calorimetry', '**Calorimetry** is a measurement of the heat transfer (flow of energy) between two objects. The device used is a **calorimeter**; in high school we use a **coffee-cup calorimeter** (an insulated foam cup with a lid and a thermometer, holding water).'),
  p('The classic setup: heat a piece of metal (in boiling water, so it starts at about 99–100 °C), drop it into the cup of cooler water, put on the lid, and watch the thermometer. **Heat flows from the hot metal to the cooler water** until they reach **thermal equilibrium**, one shared final temperature. The metal cools; the water warms.'),
  rule('The big assumption', 'We assume **no heat is lost** out of the calorimeter. So the heat released by the warmer object equals the heat absorbed by the cooler one: **Qabsorbed = −Qreleased**. For water and metal: **qwater = −qmetal**.'),
  table('Hot metal dropped into cool water (the standard problem)', ['', 'The metal (system)', 'The water (surroundings)'], [
    ['Starts at', 'Tmetal (hot)', 'Twater (cool)'],
    ['Ends at', 'Tf (shared)', 'Tf (the same)'],
    ['ΔT = Tf − its own start', 'Negative (it cools)', 'Positive (it warms)'],
    ['q = mcΔT', 'Negative (releases heat)', 'Positive (absorbs heat)'],
    ['Endo / exo', 'Exothermic', 'Endothermic'],
    ['Equation for each', 'qmetal = (mm)(cm)(Tf − Tm)', 'qwater = (mw)(4.184)(Tf − Tw)'],
  ], 'Heat lost by the metal = heat gained by the water, so the two q values are equal in size and opposite in sign.'),
  howTo('Setting up ANY calorimetry problem', [
    'Name the two objects (usually the metal and the water). Write what you know about each: **mass, specific heat, starting temperature.**',
    'Note the shared **final temperature Tf** (given, or the unknown).',
    'Write **qwater = −qmetal** and replace each q with **mcΔT**, using **ΔT = Tf − (that object\'s OWN starting temperature)**.',
    'Plug in the knowns and solve for the unknown (c of the metal, the mass of the metal or water, or Tf).',
    'Round to the smallest number of sig figs in the givens.',
    '**Check:** Tf lies between the two starting temperatures, the metal\'s ΔT is negative, the water\'s ΔT is positive.',
  ]),
  example('75 grams of lead (c = 0.130 J/g·°C) at 435 °C is placed in 125 grams of water (c = 4.184 J/g·°C) at 23 °C. What is the final temperature of the mixture?', leadItem.steps,
    `Tf = ${f(lead.value, 2)} °C (${r4(lead.value)} °C before rounding)`),
  p(`Notice where the answer lands: ${f(lead.value, 2)} °C is **between** 23 °C and 435 °C, and it is very close to the water's starting temperature. The water has a much larger **mc** (125 × 4.184 = ${r4(125 * 4.184)} J/°C) than the lead (75 × 0.130 = ${r4(75 * 0.130)} J/°C), so the water changes temperature only a little while the lead changes a lot. **Tf is a weighted average of the two starting temperatures, weighted by mc**, so it always sits closer to the object with the bigger mc.`),
  trap('**Using one ΔT for both objects.** The metal\'s ΔT is Tf − Tmetal (negative); the water\'s ΔT is Tf − Twater (positive). They are different numbers.'),
  trap('**Dropping the minus sign.** qwater = qmetal (no minus) forces both sides to have the same sign, which is impossible when one object warms and the other cools. Keep **qwater = −qmetal**.'),
  trap('**Assuming Tf is the average of the two starting temperatures.** That is only true when the two objects have equal mc. In general Tf is closer to the object with the larger mc.'),
  trap('**Using 4.184 for the metal** (or the metal\'s c for the water). 4.184 J/g·°C belongs only to liquid water. The metal\'s c is given, or it is the unknown.'),
  tip('**The hot object loses exactly what the cold object gains.** If your two q values do not have equal size and opposite signs, something is wrong.'),
  beyond('Real calorimeters are not perfect', 'A real coffee-cup calorimeter loses a little heat to the room and the cup itself absorbs some heat, so lab results are slightly off. Chemists correct for this with a calorimeter constant (the heat capacity of the cup). In this class you assume none of that happens: all the heat the metal loses goes into the water.'),
])

// ---------------------------------------------------------------------------------------------------
const calSolve = section('c5-calorimetry-solve', 'Solving calorimetry for c, the mass of the metal, the mass of the water, or the final temperature', 1, [
  p('Every calorimetry problem starts from the same equation, **qwater = −qmetal**, with q = mcΔT on both sides. What changes is which letter is the unknown. Write the full equation first, plug in everything you know, and then solve for the one thing left.'),
  rule('The master equation', '**(mw)(cw)(Tf − Tw) = −(mm)(cm)(Tf − Tm)**   where w = water (cw = 4.184 J/g·°C) and m = metal. Each object\'s ΔT = Tf − its OWN starting temperature.'),
  p('Because the metal cools, (Tf − Tm) is negative, so the minus sign out front turns the right side positive: the right side is just **(mm)(cm)(Tm − Tf)**, the metal\'s mass × specific heat × (hot start − final). That is a handy shortcut: **heat gained by the water = mm·cm·(Tm − Tf) = mw·cw·(Tf − Tw)**, both positive numbers.'),
  table('Solving for each unknown', ['Unknown', 'Solve', 'Notes'], [
    ['c of the metal', 'cm = mw·cw·(Tf − Tw) ÷ [mm·(Tm − Tf)]', 'Compute the water\'s heat first; divide by mm × the metal\'s drop in temperature'],
    ['mass of the metal', 'mm = mw·cw·(Tf − Tw) ÷ [cm·(Tm − Tf)]', 'Same idea; the unknown is now the mass'],
    ['mass of the water', 'mw = mm·cm·(Tm − Tf) ÷ [cw·(Tf − Tw)]', 'Compute the metal\'s heat first, then divide by cw × the water\'s rise'],
    ['final temperature Tf', 'Tf = (mw·cw·Tw + mm·cm·Tm) ÷ (mw·cw + mm·cm)', 'Algebra needed: expand both sides, collect the Tf terms (shown below)'],
  ]),
  howTo('Solving for Tf by algebra (the notes\' "solve for Tf")', [
    'Write **(mw)(cw)(Tf − Tw) = −(mm)(cm)(Tf − Tm)** and plug in the numbers (so the left is a·(Tf − Tw) and the right is −b·(Tf − Tm), with a = mw·cw and b = mm·cm).',
    '**Distribute:** a·Tf − a·Tw = −b·Tf + b·Tm.',
    '**Collect the Tf terms on one side:** a·Tf + b·Tf = a·Tw + b·Tm.',
    '**Factor and divide:** (a + b)·Tf = a·Tw + b·Tm, so **Tf = (a·Tw + b·Tm) ÷ (a + b).**',
    '**Check:** Tf must lie between Tw and Tm.',
  ]),
  calEx('notes-cal-c', '68 g of a metal is heated to 125.0 °C and placed in 145 g of water at 25.0 °C. The final temperature of the water in the calorimeter increased to 28.0 °C. What is the specific heat of the metal?',
    { mw: '145', Tw: '25.0', Tf: '28.0', mm: '68', Tm: '125.0' }, 'cm', 2, 'c of the metal'),
  calEx('notes-cal-q19', 'Unit 5 Q19. 73.5 g of metal is heated in boiling water to 99.0 °C. The metal is then placed in a calorimeter containing 150.0 g of water at 25.0 °C. The temperature of the water increases to a final temperature of 28.0 °C. What is the specific heat of the metal?',
    { mw: '150.0', Tw: '25.0', Tf: '28.0', mm: '73.5', Tm: '99.0' }, 'cm', 3, 'c of the metal'),
  calEx('notes-cal-q20', 'Unit 5 Q20. A piece of metal with a specific heat capacity of 0.460 J/g·°C at 100.0 °C is dropped into an insulated container holding 140.0 g of water at 16.0 °C. The final temperature of the water is 17.6 °C. What is the mass of the metal?',
    { mw: '140.0', Tw: '16.0', Tf: '17.6', cm: '0.460', Tm: '100.0' }, 'mm', 3, 'mass of the metal'),
  calEx('notes-cal-mw', 'Calorimetry WS #5. Hot lead with a mass of 200.0 g (c = 0.129 J/g·°C) at 176.4 °C is dropped into a calorimeter containing an unknown mass of water. The temperature of the water increases from 21.7 °C to 56.4 °C. What mass of water is in the calorimeter?',
    { Tw: '21.7', Tf: '56.4', mm: '200.0', cm: '0.129', Tm: '176.4' }, 'mw', 3, 'mass of the water'),
  calEx('notes-cal-tf', 'Calorimetry WS #6. A 10.8 g sample of graphite (c = 0.709 J/g·°C) at 55 °C is dropped into a calorimeter containing 27 g of water at 24 °C. What is the final temperature of the mixture?',
    { mw: '27', Tw: '24', mm: '10.8', cm: '0.709', Tm: '55' }, 'Tf', 2, 'Tf'),
  trap('**Tf outside the range.** The final temperature must lie between the two starting temperatures (no heat is created). If it does not, you have a sign or substitution error. Check this before you round.'),
  trap('**Swapping the starting temperatures.** The water\'s ΔT uses the WATER\'s starting temperature and the metal\'s ΔT uses the METAL\'s. A very common slip is Tf − Tmetal for the water.'),
  trap('**Forgetting to distribute** when solving for Tf: (Tf − Tw) multiplies by a, and (Tf − Tm) multiplies by b. Missing the second term (a·Tw and b·Tm) gives a wildly wrong answer.'),
  trap('**Dividing the wrong way.** For c and mass, the water\'s heat goes on TOP and (metal quantity × metal ΔT) goes on the BOTTOM. A specific heat of 40 J/g·°C or 0.0003 J/g·°C should make you re-check.'),
  tip('**Sanity check for metals:** most specific heats in the table are between about 0.1 and 1 J/g·°C. If your answer for a metal is not in that range, re-check the setup. (A worksheet may print made-up numbers, but the arithmetic must still be right.)'),
  tip('**Plug your answer back in.** Compute qwater and qmetal with your answer. They must be equal in size and opposite in sign. This catches almost every mistake and takes 20 seconds.'),
])

// ---------------------------------------------------------------------------------------------------
const KEY = [
  ['Q14', '2500 (2), 100. (3), 10.→70. (2)', 2, sh({ q: 2500, m: 100, Ti: 10, Tf: 70 }, 'c').value, v => `${f(v, 2)} ${CU}`],
  ['Q15', '200. (3), 24.→99. (2), 4.184', 2, sh({ m: 200, c: 4.184, Ti: 24, Tf: 99 }, 'q').value, v => J(v, 2)],
  ['Q16', '1200 (2), 0.129 (3), 34.→67. (2)', 2, sh({ q: 1200, c: 0.129, Ti: 34, Tf: 67 }, 'm').value, v => `${f(v, 2)} g`],
  ['Q17', '450 (2), 55 (2), 0.385 (3), 15. (2)', 2, sh({ q: 450, m: 55, c: 0.385, Ti: 15 }, 'Tf').value, v => `${f(v, 2)} °C`],
  ['Q18', '980 (2), 75 (2), 0.903 (3)', 2, sh({ q: -980, m: 75, c: 0.903 }, 'dT').value, v => `${f(v, 2)} °C`],
  ['Q19', '73.5 (3), 99.0 (3), 150.0 (4), 25.0 (3), 28.0 (3)', 3, cal({ mw: 150, Tw: 25, Tf: 28, mm: 73.5, Tm: 99 }, 'cm').value, v => `${f(v, 3)} ${CU}`],
  ['Q20', '0.460 (3), 100.0 (4), 140.0 (4), 16.0 (3), 17.6 (3)', 3, cal({ mw: 140, Tw: 16, Tf: 17.6, cm: 0.46, Tm: 100 }, 'mm').value, v => `${f(v, 3)} g`],
  ['Q21', '5.00 (3), 100.0 (4), 20.0 (3), 10.0 (3), 15.0 (3)', 3, cal({ mw: 20, Tw: 10, Tf: 15, mm: 5, Tm: 100 }, 'cm').value, v => `${f(v, 3)} ${CU}`],
]
const sigfigs = section('c5-sigfigs', 'Rounding and significant figures: two different rules for two kinds of problem', 1, [
  p('The teacher uses **two different rounding rules** on the Unit 5 review, and getting them mixed up costs points even when your arithmetic is perfect.'),
  table('Which rounding rule?', ['Problem type', 'Rule (the teacher\'s words)', 'Example from the key'], [
    ['Heating/cooling curve (several q steps)', '"Round your answers to the nearest whole number… NO sig figs." Round EACH step to a whole joule, then add.', 'Q11: 1820 + 11690 + 12155 = 25,665 J'],
    ['Specific heat (q, c, m, ΔT, Tf)', '"Round your answer to the smallest number of sig figs in the given."', 'Q15: 63,000 J (not 62,760 J)'],
    ['Calorimetry (c, m, Tf)', 'Same: the smallest number of sig figs in the given.', 'Q19: 0.361 J/g·°C'],
  ]),
  p('**Counting significant figures in the givens.** All nonzero digits count; zeros between digits count; zeros after the decimal point count; leading zeros never count; and trailing zeros in a number with NO decimal point do not count (a decimal point at the end, as in "100.", makes them count).'),
  table('Quick sig-fig counts for numbers on this unit\'s problems', ['Number', 'Sig figs', 'Why'], [
    ['2500, 1200, 980', '2, 2, 2', 'Trailing zeros without a decimal point are not significant'],
    ['100., 200., 10., 70., 24.', '3, 3, 2, 2, 2', 'The decimal point after the number makes the zeros count (10. has 2)'],
    ['150.0, 140.0, 100.0', '4, 4, 4', 'Zeros after the decimal point count'],
    ['0.129, 0.460, 0.385, 0.903', '3, 3, 3, 3', 'Leading zeros do not count; the trailing 0 in 0.460 does'],
    ['5.00, 28.0, 73.5, 99.0', '3, 3, 3, 3', ''],
    ['55, 75, 15.', '2, 2, 2', ''],
    ['4.184 (water), 334, 2260', 'not limiting', 'These are the class constants. They do not reduce the sig figs'],
  ]),
  table('The Unit 5 key: how each specific-heat and calorimetry answer is rounded', ['Problem', 'Givens (sig figs)', 'Fewest', 'Calculator value', 'Teacher\'s rounded answer'], KEY.map(([q, g, sf, v, fmt]) => [q, g, String(sf), r4(v), fmt(v)])),
  list([
    '**Keep extra digits while you calculate and round only once, at the end.** Rounding in the middle (except the whole-joule rounding of curve steps, which the teacher requires) adds error.',
    '**Trailing zeros:** 63,000 J and 280 g have only 2 sig figs. If you want to show a trailing zero is significant, write scientific notation (6.30 × 10⁴ J).',
    '**The teacher\'s key counts sig figs in the numbers AS PRINTED in the problem**, not in intermediate subtractions. For example Q19 keeps 3 sig figs (0.361) even though the water\'s ΔT is 28.0 − 25.0 = 3.0. Follow the key.',
    '**Always include the unit** (J, g, °C, J/g·°C). A correct number with no unit, or with the wrong unit, can lose credit.',
  ]),
  trap('**Using whole-number rounding on a specific-heat problem** (writing 62,760 J for Q15) or **sig-fig rounding on a curve problem** (writing 2.6 × 10⁴ J for Q11). Read the instruction line above the problem set: curves say "nearest whole number, NO sig figs"; specific heat and calorimetry say "smallest number of sig figs in the given".'),
  trap('**Rounding only the total on a curve problem.** The rule is round each step, then add. In Q12 the two methods differ by 1 J (287,626 vs. 287,625) and only the first matches the key.'),
  trap('**Dropping a significant trailing zero** (writing 0.46 for 0.460, or 28 for 28.0) can make you think you have fewer sig figs than you do. Copy the numbers exactly as printed.'),
])

// ---------------------------------------------------------------------------------------------------
const whichCurve = curve('notes-which-1', '40.0', '-5.0', '20.0', { remark: 'Final 20.0 °C is below 100 °C: no boiling.' })
const whichEq = section('c5-which-equation', 'Which equation? A decision strategy for every Unit 5 problem', 1, [
  p('Half of getting these problems right is choosing the right tool before you touch the calculator. Ask three questions, in this order.'),
  howTo('The three questions', [
    '**How many objects are exchanging heat?** Two objects (a metal and water, "dropped into", "placed in a calorimeter", "final temperature of the mixture") → **calorimetry: qwater = −qmetal.** One substance by itself → go to question 2.',
    '**Does the substance cross a phase change?** For water: does the path cross 0 °C (ice ↔ water) or 100 °C (water ↔ steam), or does the problem say melt, freeze, boil or condense? **Yes → heating/cooling curve:** sloped steps with **q = mcΔT**, flat steps with **q = mΔH**, add the rounded steps. **No → one step: q = mcΔT.**',
    '**What is the unknown?** q, c, m, ΔT or Tf: rearrange q = mcΔT (or the master calorimetry equation) for it BEFORE plugging in numbers.',
  ]),
  table('Clue words → equation', ['The problem says…', 'Use', 'Remember'], [
    ['"how much heat is needed/absorbed/released" for a temperature change in one substance, no phase change', 'q = mcΔT', 'ΔT = final − initial; sign shows absorbed (+) or released (−)'],
    ['"specific heat of the substance/metal" with q, m and two temperatures given', 'c = q ÷ (mΔT)', 'Sig figs: fewest in the givens'],
    ['"how many grams" with q, c and two temperatures', 'm = q ÷ (cΔT)', ''],
    ['"final temperature" with q, m, c and the starting temperature', 'ΔT = q ÷ (mc), then Tfinal = Tinitial + ΔT', 'Add ΔT to the start'],
    ['"change in temperature" with q, m, c', 'ΔT = q ÷ (mc)', 'Released heat → negative q → negative ΔT'],
    ['"melt", "freeze", "at 0 °C" and the temperature does not change', 'q = mΔHfus (±334 J/g)', '+ melting, − freezing'],
    ['"boil", "condense", "at 100 °C" and the temperature does not change', 'q = mΔHvap (±2260 J/g)', '+ boiling, − condensing'],
    ['ice/water/steam passing through 0 °C and/or 100 °C', 'Five-step method, only the steps crossed', 'Each step rounded to a whole joule, then add'],
    ['"dropped into", "placed in a calorimeter", "final temperature of the mixture", "insulated container"', 'qwater = −qmetal', 'Tf between the two starting temperatures'],
  ]),
  table('Which specific heat for water?', ['Phase of the water in the segment', 'c to use'], [
    ['Ice (solid)', '2.08 J/g·°C'],
    ['Liquid water', '4.184 J/g·°C (also the c of the water in a calorimeter)'],
    ['Steam (gas)', '2.04 J/g·°C'],
    ['A metal or other substance', 'The value in the table or the one the problem prints'],
  ]),
  example('Plan (do not solve): "How much heat is needed to change 40.0 g of ice at −5.0 °C into liquid water at 20.0 °C?" Which equations, how many steps, which constants?', [
    'One substance, and the path crosses 0 °C, so this is a heating-curve problem.',
    'q₁ warm the ice from −5.0 °C to 0 °C: mcΔT with c = 2.08.',
    'q₂ melt the ice at 0 °C: mΔHfus with 334 J/g.',
    'q₃ warm the water from 0 °C to 20.0 °C: mcΔT with c = 4.184.',
    ...whichCurve.lines.slice(1),
  ], `Three steps (warm ice, melt, warm water): qtotal = ${whole(whichCurve.total)} J`),
  example('Plan (do not solve): "A 60.0 g piece of an unknown metal absorbs 500. J and warms from 20.0 °C to 32.0 °C. What is its specific heat?" Then solve it.', [
    'One substance, no phase change, no second object: q = mcΔT with c as the unknown.',
    ...shItem('notes-which-2', 'Notes', 'plan', { q: '500.', m: '60.0', Ti: '20.0', Tf: '32.0' }, 'c', 3).steps.slice(0, 4),
  ], `c = ${f(sh({ q: 500, m: 60, Ti: 20, Tf: 32 }, 'c').value, 3)} ${CU}`),
  example('Plan (do not solve): "80.0 g of aluminum at 95.0 °C is dropped into 150.0 g of water at 21.0 °C in an insulated cup. What is the final temperature?"', [
    'Two objects exchanging heat in an insulated cup: calorimetry, qwater = −qmetal.',
    'Unknown is Tf, so use the algebra route: (a + b)·Tf = a·Tw + b·Tm with a = mw·cw and b = mm·cm.',
    'The answer must be between 21.0 °C and 95.0 °C, and much closer to 21.0 °C because the water has the larger mc.',
  ], `Tf ≈ ${f(cal({ mw: 150, Tw: 21, mm: 80, cm: 0.903, Tm: 95 }, 'Tf').value, 3)} °C (check: between 21.0 and 95.0)`),
  trap('**Using the calorimetry equation on a one-object problem.** If the problem gives a single sample and says how much heat it absorbs or releases, there is no second object: q = mcΔT.'),
  trap('**Using q = mcΔT with a single ΔT for a path that crosses a phase change.** If ice is heated to 83 °C, the energy is NOT m·2.08·(83 − (−25)); each segment has its own c and the melting step has none.'),
])

// ---------------------------------------------------------------------------------------------------
const unitsTraps = section('c5-units-traps', 'Unit sanity checks and exam-day traps', 1, [
  table('Units and conversions you may need', ['Conversion', 'Use', 'Why it matters'], [
    ['1 kJ = 1000 J', 'Divide J by 1000 for kJ; multiply kJ by 1000 for J', 'c and ΔH here are in J, so a problem that gives kJ must be converted FIRST'],
    ['1 kg = 1000 g', 'Convert mass to grams', 'c is per GRAM; using kg makes q 1000 times too small'],
    ['ΔT in °C = ΔT in K', 'A 10 °C rise is a 10 K rise', 'You can use either unit for a temperature CHANGE'],
    ['1 cal = 4.184 J', 'Heat can be given in calories', 'Only if a problem gives calories; convert to joules'],
  ]),
  list([
    '**Rule-of-thumb sizes for 1 gram of water:** about 4 J per °C of warming, 334 J to melt, 2260 J to boil. A 100 g sample that boils needs about 226,000 J. If your boiling step is 2,260 J or 22,600,000 J, the decimal is wrong.',
    '**Boiling dominates.** On a full ice-to-steam trip the boiling step is by far the biggest number (about three-quarters of the total for 10.0 g from −10 °C to 110 °C). If it is not the biggest, check q₄.',
    '**Sign check:** warming or melting/boiling → positive; cooling or freezing/condensing → negative. For heat RELEASED, the signed q is negative.',
    '**Range check for Tf:** between the two starting temperatures.',
    '**Specific heat check:** the c of a metal should be roughly 0.1–1 J/g·°C; liquid water is 4.184.',
    '**Magnitude check:** q = mcΔT is roughly (mass in g) × (c) × (ΔT). A 200 g sample of water warmed by 75 °C is about 200 × 4 × 75 = 60,000 J: the 62,760 J from the calculator fits.',
  ]),
  trap([
    '**Using mcΔT on a flat segment** (ΔT = 0 gives 0 J). Phase change → mΔH.',
    '**Forgetting a phase change** because the problem only lists two temperatures. Check whether 0 °C or 100 °C lies between them.',
    '**Wrong c for the phase** (4.184 for ice or steam). Ice 2.08, water 4.184, steam 2.04.',
    '**ΔT sign.** ΔT = final − initial, always. Cooling → negative q.',
    '**Tf outside the range** of the two starting temperatures in a calorimetry problem.',
    '**kJ vs. J, kg vs. g.** Convert first; c and ΔH are per gram and in joules.',
    '**An extra boiling step for a final temperature of 95 °C.** Water at 95 °C has not boiled; boiling needs 100 °C.',
    '**Mixing rounding rules:** whole joules per step for curves, fewest sig figs for specific heat and calorimetry.',
    '**Heat vs. temperature in a definition.** Heat is a FLOW of energy warmer → cooler; temperature measures the kinetic energy of the particles.',
    '**Same sign on both calorimetry objects.** qwater = −qmetal: one is positive and the other negative.',
  ]),
  howTo('Last 60 seconds on every problem', [
    'Did I use the right equation for this segment or object?',
    'Is every ΔT = final − initial, and does each q have the sign I expect?',
    'Are m in grams and q in joules?',
    'Did I cross 0 °C or 100 °C and include the phase-change step(s)?',
    'Is the answer reasonable (size, sign, Tf between the starting temperatures)?',
    'Did I round with the RIGHT rule and include the unit?',
  ]),
])

// ---------------------------------------------------------------------------------------------------
const keyWalk = section('c5-key-walkthrough', 'The Unit 5 Exam Review, solved: Q1–Q21 with the teacher\'s answers', 1, [
  p('This is the most predictive page in the chapter: your teacher\'s review sheet, with every answer from the key and a short reason for each. Cover the answer column and try each one first.'),
  table('Q1–Q10: reading the heating curve (numbers 1–5 on the curve)', ['Q', 'Question', 'Answer', 'Reason'], [
    ['1', 'Physical state at number 1?', 'Solid', 'First rising segment, ice warming'],
    ['2', 'Physical state at number 3?', 'Liquid', 'Rising segment between 0 °C and 100 °C'],
    ['3', 'Physical state at number 5?', 'Gas', 'Last rising segment, steam warming'],
    ['4', 'Phase change at number 2 (melting or boiling)?', 'Melting (solid → liquid)', 'First flat segment, at 0 °C'],
    ['5', 'Phase change at number 4?', 'Boiling (liquid → gas)', 'Second flat segment, at 100 °C'],
    ['6', 'Equation at numbers 1, 3 and 5?', 'q = mcΔT', 'Temperature changes'],
    ['7', 'Equation at number 2?', 'q = mΔHfus', 'Melting at constant temperature'],
    ['8', 'Equation at number 4?', 'q = mΔHvap', 'Boiling at constant temperature'],
    ['9', 'Where is kinetic energy increasing?', '1, 3 and 5', 'Temperature rising = KE rising'],
    ['10', 'Where is potential energy increasing?', '2 and 4', 'Phase changes = PE rising'],
  ]),
  table('Q11–Q13: heating and cooling curve calculations (round each step to a whole number)', ['Q', 'Problem', 'Steps', 'Answer'], [
    ['11', '35.0 g H₂O from −25.0 °C to 83.0 °C', '1820 + 11690 + 12155', '25,665 J'],
    ['12', '94.0 g H₂O from −13.0 °C to 110.0 °C', '2542 + 31396 + 39330 + 212440 + 1918', '287,626 J'],
    ['13', '58.0 g H₂O cooling from 25.0 °C to −32.0 °C', '(−6067) + (−19372) + (−3860)', '−29,299 J'],
  ], 'The full step-by-step work for Q11, Q12 and Q13 is in the curve sections above.'),
  shEx('rev-14', 'Q14. What is the specific heat of a substance that absorbs 2500 J of heat when a sample of 100. g of the substance increases in temperature from 10.°C to 70.°C?', { q: '2500', m: '100.', Ti: '10.', Tf: '70.' }, 'c', 2, 'c'),
  shEx('rev-15', 'Q15. If 200. g of water is to be heated from 24.°C to 99.°C to make a cup of tea, how much heat must be added? (c of water = 4.184 J/g·°C)', { m: '200.', c: '4.184', Ti: '24.', Tf: '99.' }, 'q', 2, 'q'),
  shEx('rev-16', 'Q16. How many grams of silver would require 1200 J of heat to raise its temperature from 34.°C to 67.°C? (The sheet says "water" but uses 0.129 J/g·°C, the metal\'s value.)', { q: '1200', c: '0.129', Ti: '34.', Tf: '67.' }, 'm', 2, 'm'),
  shEx('rev-17', 'Q17. A 55 g block of copper has an original temperature of 15.°C. What will be its final temperature if 450 J of heat energy is added? (c of copper = 0.385 J/g·°C)', { q: '450', m: '55', c: '0.385', Ti: '15.' }, 'Tf', 2, 'Tfinal'),
  shEx('rev-18', 'Q18. What is the change in temperature of 75 g of aluminum if it releases 980 J of heat? (c of aluminum = 0.903 J/g·°C)', { q: '-980', m: '75', c: '0.903' }, 'dT', 2, 'ΔT'),
  calEx('rev-19', 'Q19. 73.5 g of metal is heated in boiling water to 99.0 °C, then placed in a calorimeter containing 150.0 g of water at 25.0 °C. The water warms to a final temperature of 28.0 °C. What is the specific heat of the metal?',
    { mw: '150.0', Tw: '25.0', Tf: '28.0', mm: '73.5', Tm: '99.0' }, 'cm', 3, 'c of the metal'),
  calEx('rev-21', 'Q21. A 5.00 g piece of metal is heated to 100.0 °C, then placed in a beaker containing 20.0 g of water at 10.0 °C. The water rises to 15.0 °C. Calculate the specific heat of the metal.',
    { mw: '20.0', Tw: '10.0', Tf: '15.0', mm: '5.00', Tm: '100.0' }, 'cm', 3, 'c of the metal'),
  tip('Q20 is solved in the calorimetry section (24.7 g). Q16 uses 0.129 J/g·°C even though the sheet says "water": answer 280 g, exactly as the key says. Q18 is negative because the aluminum RELEASES heat.'),
])

// ---------------------------------------------------------------------------------------------------
const enrichment = section('c5-enrichment', 'Enrichment: calories, heat capacity, real water values (not required for the exam)', 3, [
  p('Nothing on this page is on the Unit 5 review. It explains where the numbers come from and connects Chapter 5 to things you will see later. If you are short on time, skip it; if you want the "why" behind the constants, read on.'),
  beyond('Why c of water is exactly 4.184', 'The calorie was originally defined as the energy needed to warm 1 gram of water by 1 °C. Today 1 calorie = 4.184 J exactly, so the specific heat of liquid water is 4.184 J/g·°C = 1.000 cal/g·°C. The "Calorie" on a food label is a kilocalorie: 1 Calorie = 1000 cal = 4184 J.'),
  beyond('Heat capacity vs. specific heat', 'Specific heat is per gram. The heat capacity of a whole object is C = m·c, in J/°C: the energy to warm THAT object by 1 °C. In calorimetry the product mc for each object is exactly what decides how far each temperature moves, and Tf is the mc-weighted average of the two starting temperatures.'),
  beyond('The class constants vs. real measurements', 'Real values at 1 atm are close to the class numbers: ΔHfus of water ≈ 333.6 J/g, ΔHvap ≈ 2257 J/g (at 100 °C), c of ice ≈ 2.09 J/g·°C and c of steam ≈ 2.0 J/g·°C. Your teacher\'s review uses 334, 2260, 2.08 and 2.04, so always use those on the exam. The boiling point also depends on pressure (water boils below 100 °C at altitude), but the class always uses 0 °C and 100 °C.'),
  beyond('Why a calorimeter must be insulated', 'Heat flows between any two objects that are at different temperatures, including the cup and the room. If the cup is a poor insulator, some of the metal\'s heat escapes and the water gains less than the metal loses, so the measured specific heat comes out too small. That is why the assumption "no heat is lost" is stated explicitly.'),
  beyond('Phase changes at the molecular level', 'During melting the added energy overcomes some of the attractions that hold the water molecules in the rigid ice lattice; during boiling it overcomes nearly all the attractions between molecules (and also does work pushing the atmosphere back as the gas expands). That is why ΔHvap is about ' + ratioVF + ' times ΔHfus, and why the boiling plateau is so much longer.'),
  list([
    '**Memory dump to write on the first line of the exam:** c(ice) 2.08, c(water) 4.184, c(steam) 2.04 J/g·°C; ΔHfus 334 J/g; ΔHvap 2260 J/g; q = mcΔT; q = mΔH; ΔT = final − initial; qwater = −qmetal.',
    '**Sorting the 5 steps:** slope, flat, slope, flat, slope = mcΔT, mΔHfus, mcΔT, mΔHvap, mcΔT.',
  ]),
])

export const sections = [
  energyBasics, endoExo, tempHeat, specificConcept, equation, curveAnatomy, curveCalcs, cooling, phaseVocab,
  calSetup, calSolve, sigfigs, whichEq, unitsTraps, keyWalk, enrichment,
]

export const teacherFocus = [
  'Know the DEFINITIONS of all 14 vocabulary terms on the review sheet, in the class wording: thermodynamics, thermal energy, temperature, heat, specific heat, system, surroundings, calorimetry, heating curve, cooling curve, heat of fusion, heat of vaporization, endothermic, exothermic.',
  'Heating-curve reading (review Q1–10): number 1 = solid, 3 = liquid, 5 = gas; 2 = melting, 4 = boiling; use q = mcΔT at 1, 3, 5, q = mΔHfus at 2, q = mΔHvap at 4; KE increases at 1, 3, 5 and PE increases at 2 and 4.',
  'Heating and cooling curve calculations (Q11–13): the five-step method with c(ice) 2.08, c(water) 4.184, c(steam) 2.04, ΔHfus ±334, ΔHvap ±2260; round EACH step to the nearest whole number (NO sig figs), then add: 25,665 J, 287,626 J, −29,299 J.',
  'Specific heat problems (Q14–18 and Specific Heat WS): q = mcΔT solved for q, c, m, ΔT and the final temperature; ΔT = final − initial; round to the smallest number of sig figs in the givens (0.42 J/g·°C, 63,000 J, 280 g, 36 °C, −14 °C).',
  'Calorimetry (Q19–21 and Calorimetry WS): no heat lost, qwater = −qmetal, each object\'s ΔT uses its own starting temperature, solve for c, mass or Tf (0.361 J/g·°C, 24.7 g, 0.984 J/g·°C); Tf must lie between the starting temperatures.',
  'Endothermic (q +, energy enters, PE up) vs. exothermic (q −, energy exits, PE down); system vs. surroundings; heat flows from warmer to cooler.',
  'The worked examples in the notes are fair game: 25.6 g of water 20.0→50.0 °C; 152 g unknown with 725 J; 15.0 g of water cooling 55.0→23.0 °C; 50.0 g of iron; ice at −10 °C to water at 0 °C; ice at −25 °C to water at 95 °C; lead at 435 °C in water; the 68 g metal in 145 g of water.',
]

export const checklist = [
  'I can define all 14 Unit 5 vocabulary terms in the class wording.',
  'I can explain the difference between thermal energy, temperature and heat, and say which way heat flows.',
  'I can state the law of conservation of energy and give an example.',
  'I can tell whether a process is endothermic or exothermic and give the sign of q for the system.',
  'I can use q = mcΔT, with ΔT = final − initial and the right units, and rearrange it for c, m, ΔT and the final temperature.',
  'I can explain why a metal with a small specific heat warms faster than water for the same energy.',
  'I can label the five segments of a heating curve: the state or phase change at each, the equation used, and whether KE or PE is increasing.',
  'I can recall c(ice) = 2.08, c(water) = 4.184, c(steam) = 2.04 J/g·°C, ΔHfus = 334 J/g and ΔHvap = 2260 J/g.',
  'I can work a multi-step heating curve problem using only the steps the sample passes through, rounding each step to a whole number.',
  'I can work the same problem as a cooling curve with negative signs.',
  'I can tell which problems use whole-number rounding and which use the fewest sig figs in the givens.',
  'I can set up qwater = −qmetal with each object\'s own ΔT and the shared final temperature.',
  'I can solve a calorimetry problem for the specific heat of the metal, the mass of the metal, the mass of the water, or the final temperature.',
  'I can check a calorimetry answer (Tf between the starting temperatures; the two q values equal and opposite).',
  'I can spot the common traps: mcΔT on a flat segment, a missing phase change, the wrong c, a reversed ΔT, kJ vs. J, and an extra boiling step.',
  'I can reproduce the teacher\'s Unit 5 key answers: 25,665 J; 287,626 J; −29,299 J; 0.42; 63,000 J; 280 g; 36 °C; −14 °C; 0.361; 24.7 g; 0.984.',
]

export const cards = [
  { q: 'Define thermodynamics.', a: 'The branch of physical science that deals with heat and other forms of energy.' },
  { q: 'Define thermal energy.', a: 'The total of all the kinetic and potential energy within the particles of a substance.' },
  { q: 'Define temperature.', a: 'A measure of the kinetic energy of the particles within a substance (measured with a thermometer in °F, °C or K).' },
  { q: 'Define heat. Which way does it flow? Units?', a: 'The flow (transfer) of thermal energy from one object to another. Always from the warmer object to the cooler object. Units: joules (J) or calories.' },
  { q: 'Define specific heat. Units?', a: 'The amount of energy required to raise the temperature of ONE gram of a substance by ONE °C. Units: J/g·°C.' },
  { q: 'Define system and surroundings.', a: 'System: the object or process you are studying. Surroundings: everything else that exchanges energy with it.' },
  { q: 'Define calorimetry. What device is used?', a: 'A measurement of the heat transfer (flow of energy) between two objects. A calorimeter (a coffee-cup calorimeter in high school).' },
  { q: 'Define heating curve.', a: 'A graph showing the temperature of a substance plotted against the amount of energy that was absorbed.' },
  { q: 'Define cooling curve.', a: 'A graph showing the temperature of a substance plotted against the amount of energy that was released.' },
  { q: 'Define heat of fusion (ΔHfus). Value for water?', a: 'The amount of heat needed to melt or freeze a substance. 334 J/g for water (+ melting, − freezing).' },
  { q: 'Define heat of vaporization (ΔHvap). Value for water?', a: 'The amount of heat needed to boil or condense a substance. 2260 J/g for water (+ boiling, − condensing).' },
  { q: 'Define endothermic.', a: 'Energy/heat ENTERS the system; q is positive; chemical potential energy increases. (Melting, boiling.)' },
  { q: 'Define exothermic.', a: 'Energy/heat EXITS the system; q is negative; potential energy decreases. (Freezing, condensing.)' },
  { q: 'What is absolute zero?', a: '0 K: the temperature at which particles stop moving.' },
  { q: 'State the law of conservation of energy.', a: 'During physical and chemical processes energy may change form but is never created or destroyed. If the system gains energy, the surroundings lose it (and vice versa).' },
  { q: 'Write the specific heat equation with units.', a: 'q = mcΔT: q in J, m in g, c in J/g·°C, ΔT in °C.' },
  { q: 'How do you calculate ΔT?', a: 'ΔT = Tfinal − Tinitial (always final minus initial). Warming: +. Cooling: −.' },
  { q: 'Rearrange q = mcΔT for c, m, ΔT and Tfinal.', a: 'c = q/(mΔT); m = q/(cΔT); ΔT = q/(mc); Tfinal = Tinitial + q/(mc).' },
  { q: 'What are the three specific heats of water in the curves?', a: 'Ice (solid) 2.08; liquid water 4.184; steam (gas) 2.04 J/g·°C.' },
  { q: 'What are ΔHfus and ΔHvap for water, and when are they negative?', a: 'ΔHfus = ±334 J/g, ΔHvap = ±2260 J/g. + when heating (melting, boiling); − when cooling (freezing, condensing).' },
  { q: 'Which equation do you use on the sloped segments of a heating/cooling curve?', a: 'q = mcΔT (temperature changes; KE changes), with c of that phase.' },
  { q: 'Which equation do you use on the flat segments?', a: 'q = mΔH (constant temperature; PE changes): ΔHfus at 0 °C, ΔHvap at 100 °C.' },
  { q: 'On a heating curve, where does KE increase and where does PE increase?', a: 'KE ↑ on the slopes 1, 3, 5 (temperature rising). PE ↑ on the plateaus 2 and 4 (phase changes).' },
  { q: 'Name the five segments of the heating curve of water.', a: '1 ice warms (mcΔT); 2 melts at 0 °C (mΔHfus); 3 water warms (mcΔT); 4 boils at 100 °C (mΔHvap); 5 steam warms (mcΔT).' },
  { q: 'What is the order of a cooling curve of water starting from steam?', a: 'Steam cools (KE ↓) → condenses at 100 °C (PE ↓) → water cools (KE ↓) → freezes at 0 °C (PE ↓) → ice cools (KE ↓). Every q is negative.' },
  { q: 'Write the five-step method.', a: 'q₁ = mc(ice)ΔT; q₂ = mΔHfus; q₃ = mc(water)ΔT; q₄ = mΔHvap; q₅ = mc(steam)ΔT; qtotal = sum of the steps the sample actually crosses.' },
  { q: 'What is the rounding rule for heating/cooling curve problems?', a: 'Round EACH step to the nearest whole number (NO sig figs), then add.' },
  { q: 'What is the rounding rule for specific heat and calorimetry problems?', a: 'Round to the smallest number of sig figs in the givens.' },
  { q: 'What is the master equation of calorimetry?', a: 'qwater = −qmetal, i.e. (mw)(cw)(Tf − Tw) = −(mm)(cm)(Tf − Tm). Qabsorbed = −Qreleased.' },
  { q: 'What assumption does calorimetry make?', a: 'No heat is lost out of the calorimeter, so the heat released equals the heat absorbed.' },
  { q: 'In calorimetry, what is ΔT for each object?', a: 'Tf − that object\'s OWN starting temperature. The metal\'s ΔT is negative (it cools); the water\'s is positive.' },
  { q: 'How do you check a calorimetry answer?', a: 'Tf must be between the two starting temperatures, the two q values must be equal and opposite, and c of a metal should be about 0.1–1 J/g·°C.' },
  { q: 'Solve calorimetry for Tf (formula).', a: 'Tf = (mw·cw·Tw + mm·cm·Tm) ÷ (mw·cw + mm·cm). Expand, collect Tf terms, divide.' },
  { q: 'What does the sign of q mean?', a: '+q: the system absorbed heat (endothermic). −q: the system released heat (exothermic).' },
  { q: 'Which has the higher specific heat, water or a metal? What does that mean?', a: 'Water (4.184). It takes a lot of energy to change its temperature, so it heats and cools slowly. Metals (c < 1) heat up fast.' },
  { q: 'Same mass and same heat: which warms more, aluminum (0.903) or copper (0.385)?', a: 'Copper (smaller c). Aluminum takes longer to reach a given temperature.' },
  { q: 'Why is the boiling plateau longer than the melting plateau?', a: 'ΔHvap (2260 J/g) is about 6.8 times ΔHfus (334 J/g), so boiling absorbs far more energy for the same mass.' },
  { q: 'Melting/freezing and boiling/condensing temperatures of water?', a: '0 °C (melting and freezing) and 100 °C (boiling and condensing).' },
  { q: 'Which two phase changes absorb heat, and which two release heat?', a: 'Absorb: melting and boiling. Release: freezing and condensing.' },
  { q: 'Do you add a boiling step when the final temperature is 95 °C?', a: 'No. Water at 95 °C has not reached 100 °C, so it has not boiled: no q₄ and no q₅.' },
  { q: 'Why not use q = mcΔT on a flat segment?', a: 'ΔT = 0 there, so mcΔT would give 0 J. Energy is still absorbed (PE increases), so use q = mΔH.' },
  { q: 'How do you decide how many steps a curve problem has?', a: 'Sketch the curve, mark the start and end, and count the segments between them. Start above 0 °C → no ice steps; end below 100 °C → no boiling step.' },
  { q: 'Conversions to check before using q = mcΔT?', a: '1 kJ = 1000 J and 1 kg = 1000 g. c is per gram and in joules, so convert first.' },
  { q: 'Heat vs. temperature: the one-line difference?', a: 'Heat is a FLOW of energy from warmer to cooler; temperature MEASURES the kinetic energy of the particles.' },
  { q: 'Unit 5 Q16 prints "specific heat of water is 0.129". What do you use?', a: 'Use 0.129 J/g·°C as the metal\'s specific heat. The key answer is 280 g.' },
  { q: 'Reproduce the Unit 5 key for Q11, Q12 and Q13.', a: '25,665 J (1820 + 11690 + 12155); 287,626 J (2542 + 31396 + 39330 + 212440 + 1918); −29,299 J ((−6067) + (−19372) + (−3860)).' },
  { q: 'Reproduce the Unit 5 key for Q14–Q21.', a: 'Q14 0.42 J/g·°C; Q15 63,000 J; Q16 280 g; Q17 36 °C; Q18 −14 °C; Q19 0.361 J/g·°C; Q20 24.7 g; Q21 0.984 J/g·°C.' },
]

