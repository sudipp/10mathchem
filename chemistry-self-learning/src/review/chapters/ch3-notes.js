// Chapter 3 notes. Every configuration, diagram and worked example below is generated with src/electrons.js,
// so the notes cannot drift from the answer keys (tools/keys-ch3.test.mjs re-derives them independently).
import { p, list, table, rule, trap, tip, steps, example, figure, beyond, section } from '../build.js'
import { CAP, EXCEPTIONS, ORDER, aufbau, compare, configOf, configText, electronCount, orbitals, position, rank, ruleCheck, shorthand, valenceElectrons } from '../../electrons.js'
import { BY_Z } from '../../elements.js'
import { elementOf } from '../../atomic.js'
import { sup } from '../../sci.js'

// ---------- shared helpers (also used by ch3-items.js) ----------
export const Zof = s => elementOf(s).z
export const nameOf = s => elementOf(s).name
export const ionLabel = (s, q = 0) => (q ? `${s}${sup(`${Math.abs(q) > 1 ? Math.abs(q) : ''}${q > 0 ? '+' : '-'}`)}` : s)
export const cfg = (s, q = 0) => configOf(Zof(s), q)
export const longText = (s, q = 0) => configText(cfg(s, q))
export const shortText = (s, q = 0) => shorthand(Zof(s), q).text

const ROWS = [['1s'], ['2s', '2p'], ['3s', '3p'], ['4s', '3d', '4p'], ['5s', '4d', '5p'], ['6s', '4f', '5d', '6p'], ['7s', '5f', '6d', '7p']]
export const boxText = b => `[${b || ' '}]`
export const drawn = d => d.map(x => `${x.sub} ${x.boxes.map(boxText).join('')}`).join('  ')
// One string per period-row of the filling diagram, e.g. "4s [↑↓]  3d [↑↓][↑][↑][↑][↑]".
export const diagramRows = conf => {
  const o = orbitals(conf)
  return ROWS.map(row => drawn(o.filter(x => row.includes(x.sub)))).filter(Boolean)
}
export const diagramLine = conf => diagramRows(conf).join('  ')
export const unpaired = conf => orbitals(conf).reduce((s, x) => s + x.boxes.filter(b => b.length === 1).length, 0)
export const occupied = conf => orbitals(conf).reduce((s, x) => s + x.boxes.filter(b => b.length > 0).length, 0)
export const sumText = conf => `${conf.map(([, k]) => k).join(' + ')} = ${electronCount(conf)}`
const hundText = ([sub, k]) => {
  const m = CAP[sub[1]] / 2
  if (m === 1 || k === 1) return `${sub}${sup(k)}: ${k === 1 ? 'a single electron, drawn ↑' : 'one orbital, two electrons with opposite spins (↑↓)'}`
  if (k <= m) return `${sub}${sup(k)}: ${k} electrons, one ↑ in each of ${k} separate boxes (Hund: no pairing yet)`
  return `${sub}${sup(k)}: first one ↑ in each of the ${m} boxes (Hund), then the remaining ${k - m} electron${k - m > 1 ? 's pair' : ' pairs'} up with ↓ (Pauli)`
}

// The class exception step (d⁴ → s¹d⁵, d⁹ → s¹d¹⁰), or nothing for ordinary atoms.
const exceptionSteps = z => {
  const ex = EXCEPTIONS[z]
  if (!ex) return []
  const plain = aufbau(z), d = plain.find(([sub]) => sub === ex[1])
  return [`Exception: straight filling would end in ${ex[1]}${sup(d[1])}, one electron short of ${d[1] === 4 ? 'half-full' : 'full'}. One ${ex[0]} electron moves into ${ex[1]} for stability: ${configText(configOf(z))}.`]
}

// A fully worked orbital-diagram example generated from the engine. `extra` adds element-specific commentary.
export function orbitalExample(sym, extra = []) {
  const el = elementOf(sym), conf = configOf(el.z)
  const partial = conf.filter(([sub, k]) => k < CAP[sub[1]])
  return example(`Draw the orbital diagram for ${el.name} (${el.symbol}).`, [
    `Electrons: ${el.name} has atomic number ${el.z}, so a neutral atom has ${el.z} electrons.`,
    `Fill sublevels in energy order (Aufbau): ${configText(aufbau(el.z))}.`,
    ...exceptionSteps(el.z),
    ...diagramRows(conf).map(r => `Draw: ${r}`),
    ...partial.map(hundText),
    ...extra,
    `Check: ${sumText(conf)} electrons; ${unpaired(conf)} unpaired; ${valenceElectrons(conf)} valence electron${valenceElectrons(conf) === 1 ? '' : 's'}.`,
  ], `${configText(conf)}  ·  ${diagramLine(conf)}`)
}

// A worked "write the configuration" example (longhand).
export function longhandExample(sym, extra = []) {
  const el = elementOf(sym), conf = configOf(el.z)
  return example(`Write the longhand electron configuration for ${el.name} (${el.symbol}).`, [
    `Atomic number ${el.z} → ${el.z} electrons.`,
    `Fill in energy order, stopping when the electrons run out: ${configText(aufbau(el.z))}.`,
    ...exceptionSteps(el.z),
    ...extra,
    `Check by adding the superscripts: ${sumText(conf)}.`,
  ], configText(conf))
}

// A worked shorthand example.
export function shorthandExample(sym, extra = []) {
  const el = elementOf(sym), sh = shorthand(el.z)
  const pos = position(el.z)
  const coreEl = elementOf(sh.core)
  return example(`Write the shorthand configuration for ${el.name} (${el.symbol}).`, [
    `${el.name} is in period ${pos.period}. Go up one period (period ${pos.period - 1}) and all the way right: ${coreEl.name.toLowerCase()} (${coreEl.symbol}), which has ${coreEl.z} electrons.`,
    `Bracket it: [${coreEl.symbol}]. It stands for ${configText(aufbau(coreEl.z))}.`,
    `Write what is left (${el.z} − ${coreEl.z} = ${el.z - coreEl.z} electrons): ${configText(sh.rest)}.`,
    ...extra,
    `Check: ${coreEl.z} + ${sh.rest.map(([, k]) => k).join(' + ')} = ${el.z}.`,
  ], sh.text)
}

// A worked ion example (class method: count electrons first, then fill).
export function ionExample(sym, q, extra = []) {
  const el = elementOf(sym), n = el.z - q
  const conf = configOf(el.z, q), sh = shorthand(el.z, q)
  const lab = ionLabel(sym, q)
  return example(`Write the shorthand electron configuration for ${lab}.`, [
    `Atomic number of ${el.name}: ${el.z}, so the neutral atom has ${el.z} electrons.`,
    q > 0 ? `A charge of +${q} means it LOST ${q}: ${el.z} − ${q} = ${n} electrons.` : `A charge of −${-q} means it GAINED ${-q}: ${el.z} + ${-q} = ${n} electrons.`,
    `Write the configuration for ${n} electrons: ${configText(conf)}.`,
    ...extra,
    `Shorthand: ${sh.text}.`,
  ], `${lab}: ${sh.text}  (${n} electrons)`)
}

// ---------- 1. Periodic table ----------
const s1 = section('c3-table', 'The periodic table: periods, groups, families, metals and nonmetals', 1, [
  p('The periodic table is a **map of the electrons**. Each **row** is a **period** (1–7) and each **column** is a **group** (1–18). The **period number** is the number of energy levels the atom is using (its outermost energy level is that period). Elements in the same group behave alike because they have the same number of valence electrons.'),
  table('Families you must be able to name and label', ['Family', 'Where', 'Examples', 'Quick facts'], [
    ['Alkali metals', 'Group 1 (NOT hydrogen)', 'Li, Na, K, Rb, Cs, Fr', '1 valence electron; very reactive soft metals; form 1+ ions'],
    ['Alkaline earth metals', 'Group 2', 'Be, Mg, Ca, Sr, Ba, Ra', '2 valence electrons; form 2+ ions'],
    ['Transition metals', 'Groups 3–12 (the d-block)', 'Sc, Ti, Fe, Cu, Zn, Ag, Au', 'The “middle” block; the d sublevel is being filled'],
    ['Halogens', 'Group 17', 'F, Cl, Br, I, At', '7 valence electrons; form 1− ions'],
    ['Noble gases', 'Group 18', 'He, Ne, Ar, Kr, Xe, Rn', 'Full outer level (He 2, the rest 8); very unreactive'],
  ], 'Hydrogen sits in group 1 but is a nonmetal gas, so it is NOT an alkali metal.'),
  p('**Metals** are the elements to the **left of the “stair-step” line**; **nonmetals** are to the **right** of it. The line starts at boron and steps down and to the right. The elements touching the line (B, Si, Ge, As, Sb, Te) are called metalloids; they behave partly like metals and partly like nonmetals. Metals tend to LOSE electrons (forming positive ions); nonmetals tend to GAIN or share electrons (forming negative ions).'),
  p('The two rows pulled out underneath the table are the **f-block** (14 columns wide). Counting columns is the key to Chapter 3: the table is exactly as wide as the number of electrons each sublevel can hold.'),
  list([
    '**s-block**: groups 1 and 2 (plus helium) → 2 columns',
    '**p-block**: groups 13–18 → 6 columns',
    '**d-block** (= the transition metals): groups 3–12 → 10 columns',
    '**f-block**: the two bottom rows → 14 columns',
  ]),
  tip('To label the table on the exam: shade group 1 (skip H) = alkali, group 2 = alkaline earth, the ten middle columns = transition metals, group 17 = halogens, group 18 = noble gases. Draw the stair-step: metals left, nonmetals right.'),
  trap('Hydrogen is not an alkali metal. Helium is a noble gas in group 18 (right edge) even though its configuration 1s² looks like an s-block element.'),
])

// ---------- 2. Valence electrons ----------
const s2 = section('c3-valence', 'Valence electrons: the outermost energy level', 1, [
  p('**Valence electrons** are the electrons in the **outermost energy level** (the highest n). They are the ones that react, so they decide an element’s chemistry. Inner electrons are “core” electrons.'),
  rule('Valence electrons and the group number', 'For the main-group (s and p block) elements the number of valence electrons equals the group’s last digit. **Helium has 2** valence electrons; **every other noble gas has 8**.'),
  table('Group → valence electrons (main groups)', ['Group', '1', '2', '13', '14', '15', '16', '17', '18'], [
    ['Valence electrons', '1', '2', '3', '4', '5', '6', '7', '8 (He = 2)'],
    ['Outer configuration', 'ns¹', 'ns²', 'ns² np¹', 'ns² np²', 'ns² np³', 'ns² np⁴', 'ns² np⁵', 'ns² np⁶ (He 1s²)'],
    ['Example', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'],
  ]),
  p('**From a configuration:** find the largest energy-level number n, then add up every superscript on sublevels with that n. Sublevels from lower levels (such as 3d in period 4, or 4f in period 6) are NOT valence.'),
  example(`How many valence electrons does gallium have? (Unit 3 Review #9: ${longText('Ga')})`, [
    `Atomic number 31 → ${longText('Ga')}.`,
    'Highest energy level present: n = 4.',
    'Count only the n = 4 sublevels: 4s² and 4p¹ → 2 + 1 = 3. The 3d¹⁰ is inside the third level, so it does not count.',
  ], '3 valence electrons (gallium is in group 13)'),
  example('How many valence electrons are in the atom 1s² 2s² 2p⁶ 3s² 3p⁴? (Unit 3 Review #12)', [
    'Highest energy level: n = 3.',
    'n = 3 sublevels: 3s² and 3p⁴ → 2 + 4 = 6.',
    'Check with the table: 16 electrons is sulfur, group 16 → 6 valence electrons.',
  ], '6 valence electrons'),
  example('How many valence electrons do iron and copper have by the class rule?', [
    `Iron: ${longText('Fe')}. Highest n = 4: only 4s² → 2.`,
    `Copper (exception): ${longText('Cu')}. Highest n = 4: only 4s¹ → 1.`,
    'The 3d electrons sit in the third level, so they are not counted as outermost electrons.',
  ], 'Fe: 2 valence electrons · Cu: 1 valence electron'),
  tip('Transition metals are not drawn with Bohr models in class, and their “valence” is usually the s electrons in the highest level (1 or 2). On the exam, expect valence questions about main-group atoms.'),
  trap('Do not count d electrons as valence for gallium, zinc and the like: Ga is 4s² 4p¹ → 3, Zn is 4s² → 2. Count only the highest n.'),
])

// ---------- 3. Sublevels, orbitals, capacity ----------
const s3 = section('c3-sublevels', 'Energy levels, sublevels, orbitals and capacity', 1, [
  p('Electrons live in **energy levels** (n = 1, 2, 3…). Each level is divided into **sublevels** named s, p, d, f. Each sublevel is made of **orbitals**, and every orbital holds a **maximum of 2 electrons** (with opposite spins).'),
  table('Sublevel facts (memorize this table)', ['Sublevel', 'Number of orbitals', 'Max electrons', 'Width on the periodic table', 'First appears at'], [
    ['s', '1', '2', '2 columns (groups 1–2, plus He)', '1s'],
    ['p', '3', '6', '6 columns (groups 13–18)', '2p'],
    ['d', '5', '10', '10 columns (groups 3–12)', '3d'],
    ['f', '7', '14', '14 columns (bottom two rows)', '4f'],
  ], 'Max electrons = (number of orbitals) × 2. The table’s widths 2 / 6 / 10 / 14 are exactly these capacities.'),
  table('What each energy level contains', ['Energy level n', 'Sublevels', 'Total electrons it can hold'], [
    ['1', '1s', '2'],
    ['2', '2s 2p', '2 + 6 = 8'],
    ['3', '3s 3p 3d', '2 + 6 + 10 = 18'],
    ['4', '4s 4p 4d 4f', '2 + 6 + 10 + 14 = 32'],
  ], 'Level n has n sublevels and holds 2n² electrons.'),
  rule('How to read the notation 2p⁴', 'In **2p⁴**: **2** = the period / energy level, **p** = the block (sublevel), **4** = the electron count, i.e. the **4th column of that block**. Oxygen is the 4th element in the p-block of period 2.'),
  rule('d and f blocks lag behind', 'The **d-block** in period n uses energy level **n − 1** (period 4 → 3d). The **f-block** in period n uses level **n − 2** (period 6 → 4f).'),
  example('How many p orbitals are there in a p sublevel, and what is the maximum number of electrons it can hold? (Unit 3 Review #2–3)', [
    'A p sublevel has 3 orbitals (px, py, pz).',
    'Each orbital holds a maximum of 2 electrons.',
    '3 × 2 = 6 electrons.',
  ], '3 orbitals · 6 electrons'),
  example('How many electrons can the second energy level hold, and which sublevels does it contain?', [
    'Level 2 contains 2s (1 orbital) and 2p (3 orbitals): 4 orbitals total.',
    '4 orbitals × 2 electrons = 8 electrons (2s² + 2p⁶).',
  ], '8 electrons: 2s² 2p⁶'),
  trap('“How many p orbitals?” (3) and “how many electrons can p hold?” (6) are different questions: orbitals × 2 = electrons. And no more than **2** electrons ever fit in a single orbital (Review #7).'),
])

// ---------- 4. Energy order & filling diagram ----------
const fillRows = ORDER.slice(0, 16).map((sub, i) => {
  const run = ORDER.slice(0, i + 1).reduce((s, x) => s + CAP[x[1]], 0)
  const noble = { 2: 'helium', 10: 'neon', 18: 'argon', 36: 'krypton', 54: 'xenon', 86: 'radon' }[run]
  return [sub, String(CAP[sub[1]]), String(run), noble ? `ends at ${noble}` : '']
})
const s4 = section('c3-energy-order', 'Energy order and the filling diagram (4s before 3d)', 1, [
  p('Electrons fill sublevels from **lowest energy to highest energy**. That order is not simply 1, 2, 3 by level, because the sublevels of different levels overlap. The one that surprises everyone: **4s has LOWER energy than 3d**, so 4s fills first (and **3d has more energy than 4s**, Review #4).'),
  rule('Filling order', ORDER.slice(0, 16).join(' → ') + ' → …'),
  figure('filling-order'),
  steps('Three ways to get the order right every time', [
    '**Diagonal diagram:** write the rows 1s / 2s 2p / 3s 3p 3d / 4s 4p 4d 4f / 5s 5p 5d 5f… and draw diagonal arrows from the upper right to the lower left; follow the arrows.',
    '**Read the periodic table like a book:** left to right, top to bottom. The s-block of a period comes first, then (for the d-block) the level n − 1, then the p-block.',
    '**Learn the landmarks:** each period ends in a noble gas, and a p sublevel finishes there: 2p (Ne), 3p (Ar), 4p (Kr), 5p (Xe), 6p (Rn).',
  ]),
  table('Sublevels in filling order, with running totals', ['Sublevel', 'Capacity', 'Total electrons so far', 'Landmark'], fillRows),
  example('Which of these sublevels has the lowest energy: 3d, 3p, 2s, 2p? (Unit 3 Review #10)', [
    'Put them in filling order: 2s → 2p → 3p → 3d.',
    'The first one filled is the lowest in energy: 2s.',
  ], '2s'),
  example('Rank 4p, 3d, 4s and 3p from lowest to highest energy.', [
    'Use the filling order: … 3p → 4s → 3d → 4p …',
    'Lowest to highest: 3p < 4s < 3d < 4p.',
  ], '3p < 4s < 3d < 4p'),
  example('In sodium, which sublevel has the highest energy? (Unit 3 Review #5)', [
    `Sodium has 11 electrons: ${longText('Na')}.`,
    'The last sublevel filled is the highest in energy: 3s.',
  ], '3s'),
  trap('4s is filled BEFORE 3d, but when you write the configuration of a period-4 transition metal the class lists them in filling order (4s² 3d⁶). The “highest-energy sublevel” of Fe is therefore 3d, while its outermost energy level is n = 4.'),
])

// ---------- 5. The three rules ----------
const ruleTable = [
  ['Pauli exclusion principle', 'No nickname in your notes (hook: “Pair”)', 'Each orbital holds a maximum of TWO electrons, with OPPOSITE spins (↑↓).', '[↑↑] or three arrows in one box'],
  ['Aufbau principle', '“Lazy Tenant Rule”', 'Fill the LOWEST-energy sublevel first, before moving up.', 'Electrons in 3p while 3s is empty; 3d filled before 4s'],
  ['Hund’s rule', '“Empty Bus Seat Rule”', 'Within a sublevel, put ONE electron in every orbital before pairing any up.', '2p: [↑↓][ ][ ] (a pair while a box is empty)'],
]
const s5 = section('c3-rules', 'The three rules: Pauli, Aufbau and Hund', 1, [
  p('An **orbital diagram** shows each orbital as a box (or line) and each electron as an arrow. Three rules decide where every arrow goes. Know each rule’s name, its nickname, and what breaking it looks like.'),
  rule('1. Pauli exclusion principle', 'Each orbital can hold a maximum of TWO electrons, and the two must have OPPOSITE spins (one arrow up ↑, one arrow down ↓). So ↑↓ is allowed, ↑↑ is not.'),
  rule('2. Aufbau principle (the “Lazy Tenant Rule”)', 'Electrons fill the lowest-energy orbitals first before moving up. Tenants are lazy: they take the lowest floor first and only climb when it is full. (“Aufbau” is German for “building up”.)'),
  rule('3. Hund’s rule (the “Empty Bus Seat Rule”)', 'Within a sublevel, place ONE electron in each orbital before you pair any up. On a bus, people sit alone in empty seats first and only sit next to someone when no empty seat is left.'),
  table('Rules at a glance', ['Rule', 'Class nickname', 'What it says', 'A violation looks like'], ruleTable),
  tip('Memory hooks: **P**auli → **P**air of opposite spins (max 2 per box). **A**ufbau → **A**scending energy order (lowest first). **H**und → **H**alf-fill first (one arrow per box before doubling up).'),
  p('All three rules work together when you build a diagram. For oxygen’s 2p⁴: Aufbau says 2p comes after 2s; Hund says the first three electrons go into three separate boxes (all ↑); Pauli says the fourth must pair with opposite spin (↓).'),
  trap('The most common mix-up is Hund vs Pauli. Ask: is the problem **two arrows in one box pointing the same way** (Pauli) or **a pair formed while another box in the same sublevel is still empty** (Hund)? And a problem with a whole sublevel being skipped is Aufbau.'),
])
// ---------- 6. Building orbital diagrams ----------
const s6 = section('c3-diagrams', 'Building orbital diagrams, step by step', 1, [
  p('An orbital diagram is just an electron configuration drawn with boxes. Use **1 box for an s sublevel, 3 for p, 5 for d and 7 for f**. Write each arrow as ↑ first; only add ↓ when Hund’s rule says every box already has one.'),
  steps('Procedure (works for every element)', [
    '**Count the electrons.** A neutral atom has as many electrons as its atomic number.',
    '**List sublevels in energy order** (1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s …) and draw the right number of boxes for each.',
    '**Fill the lowest sublevel completely first** (Aufbau, the Lazy Tenant). A sublevel holds 2 / 6 / 10 / 14 electrons.',
    '**Inside a sublevel, put one ↑ in every box first** (Hund, the Empty Bus Seat), and only then add ↓ to make pairs (Pauli: opposite spins).',
    '**Stop when you run out of electrons.** The last sublevel is usually only partly filled.',
    '**Check:** count the arrows (must equal the atomic number), make sure no sublevel was skipped, and no box has two ↑.',
  ]),
  tip('Unpaired electrons: in the partly filled sublevel with k electrons and m boxes, the unpaired count is k if k ≤ m, otherwise 2m − k. Full sublevels contribute 0. (Oxygen: 2p⁴, m = 3 → 2 unpaired. Chromium: 4s¹ and 3d⁵ → 1 + 5 = 6 unpaired.)'),
  p('The next six diagrams are the ones from your notes and your Unit 3 review (oxygen, chlorine, iron, magnesium, silicon, titanium). Try each one on scratch paper before you reveal the work.'),
  orbitalExample('O', ['Oxygen is the 4th element in the 2p block, so its 2p has 4 electrons: three lone ↑ and one ↓ added to the first box. The two lone ↑ in 2p make it 2 unpaired electrons.']),
  orbitalExample('Cl', ['Chlorine is the 5th element of the 3p block. The 3p⁵ has two pairs and one lone ↑: one electron short of a full level, which is why chlorine likes to gain one electron.']),
  orbitalExample('Fe', ['The d-block lags a level behind: iron’s d electrons are 3d, and 4s is filled BEFORE 3d (4s has lower energy). Five ↑ go into the five 3d boxes and the sixth pairs, leaving 4 unpaired.']),
  orbitalExample('Mg', ['Every sublevel is completely full, so there are no unpaired electrons. Magnesium’s outer level is 3s², so 2 valence electrons (group 2).']),
  orbitalExample('Si', ['Hund’s rule matters here: the two 3p electrons go into SEPARATE boxes (both ↑), not into one box as ↑↓.']),
  orbitalExample('Ti', ['Titanium is the 2nd element of the d-block in period 4, so 3d² (the d-block level is n − 1 = 3). 4s must fill before 3d. The two 3d electrons occupy separate boxes.']),
  trap('Draw ↑ in every box of a sublevel before you draw any ↓. For nitrogen 2p³ the picture is [↑][↑][↑], never [↑↓][↑][ ].'),
  trap('Do not skip 4s. After 3p is full (argon, 18 electrons) the next electron goes into 4s, not 3d. Potassium is [Ar] 4s¹, calcium [Ar] 4s², and only scandium starts 3d.'),
])

const WS_ORBITALS = ['N', 'Al', 'Cu', 'Xe', 'Mn', 'F', 'Ba', 'Zn', 'Sn', 'S', 'K']
const WS_NOTES = {
  N: ['Nitrogen’s 2p³ is exactly half full: [↑][↑][↑]. All three are unpaired, the maximum possible for a p sublevel.'],
  Al: ['Aluminum is the 1st element in the 3p block: one lone ↑ in the first 3p box, and the other two boxes stay empty.'],
  Cu: ['Copper is a class exception: it “should” be 4s² 3d⁹, but moving one 4s electron into 3d gives a full d sublevel, which is more stable. So 4s has one ↑ and every 3d box is ↑↓. (Only the 4s electron is unpaired.)'],
  Xe: ['Xenon completes the 5p sublevel, so everything is full: no unpaired electrons and 8 valence electrons (5s² 5p⁶). Notice the 4d¹⁰ in the middle: do not skip it.'],
  Mn: ['Manganese: 4s² then 3d⁵. A d⁵ is exactly half full (five lone ↑), so no exception is needed and 4s stays at 2. Five unpaired electrons!'],
  F: ['Fluorine’s 2p⁵: three ↑, then two of the boxes pair up. Only one lone ↑ remains, and the level is one electron short of full.'],
  Ba: ['Barium sits in period 6, group 2 (6s²). All 54 electrons of xenon’s configuration come first, then 6s². Every sublevel is full, so 0 unpaired.'],
  Zn: ['Zinc: 3d¹⁰ is full and 4s² is full. No exception applies (only d⁴ and d⁹ endings are “fixed”). 0 unpaired.'],
  Sn: ['Tin (period 5, group 14): after 5s² the 4d¹⁰ fills before 5p. The 5p² electrons go in separate boxes (Hund).'],
  S: ['Sulfur’s 3p⁴ has the same pattern as oxygen’s 2p⁴: three ↑ and one pairing ↓.'],
  K: ['Potassium: after 3p is full the 19th electron goes into 4s (NOT 3d). A single ↑ in 4s.'],
}
const s6b = section('c3-diagrams-ws', 'More diagrams: the Orbital Diagram worksheet elements', 2, [
  p('These are the other elements from the Orbital Diagram worksheet and the Orbital & Electron Configuration worksheet. Cover the answer, draw it, then reveal. Notice how quickly the pattern repeats: once you can do O, you can do S; once you can do N, you can do P.'),
  ...WS_ORBITALS.map(s => orbitalExample(s, WS_NOTES[s])),
  table('Quick table: unpaired electrons and occupied boxes', ['Element', 'Configuration', 'Unpaired', 'Boxes with electrons', 'Valence e⁻'],
    ['O', 'Cl', 'Fe', 'Mg', 'Si', 'Ti', ...WS_ORBITALS, 'Cr'].map(s => [s, configText(cfg(s)), String(unpaired(cfg(s))), String(occupied(cfg(s))), String(valenceElectrons(cfg(s)))]),
    'Unpaired = lone arrows. Boxes with electrons = every box holding at least one arrow.'),
  trap('Copper on the Orbital Diagram worksheet: the class rule (and your Orbital & Electron Configuration worksheet) uses the exception 4s¹ 3d¹⁰. Draw one ↑ in 4s and a completely full 3d.'),
])

// ---------- 7. Which rule is violated? ----------
const VIOLATIONS = [
  { who: 'carbon (6 electrons)', d: [{ sub: '1s', boxes: ['↑↓'] }, { sub: '2s', boxes: ['↑↓'] }, { sub: '2p', boxes: ['↑↓', '', ''] }], fix: '2p [↑][↑][ ]' },
  { who: 'sodium (11 electrons)', d: [{ sub: '1s', boxes: ['↑↓'] }, { sub: '2s', boxes: ['↑↓'] }, { sub: '2p', boxes: ['↑↓', '↑↓', '↑↓'] }, { sub: '3s', boxes: [''] }, { sub: '3p', boxes: ['↑', '', ''] }], fix: '3s [↑] and nothing in 3p' },
  { who: 'boron (5 electrons)', d: [{ sub: '1s', boxes: ['↑↓'] }, { sub: '2s', boxes: ['↑↑'] }, { sub: '2p', boxes: ['↑', '', ''] }], fix: '2s [↑↓]' },
  { who: 'potassium (19 electrons)', d: [{ sub: '1s', boxes: ['↑↓'] }, { sub: '2s', boxes: ['↑↓'] }, { sub: '2p', boxes: ['↑↓', '↑↓', '↑↓'] }, { sub: '3s', boxes: ['↑↓'] }, { sub: '3p', boxes: ['↑↓', '↑↓', '↑↓'] }, { sub: '4s', boxes: [''] }, { sub: '3d', boxes: ['↑', '', '', '', ''] }], fix: '4s [↑] and an empty 3d' },
]
const RULE_NAME = { Hund: 'Hund’s rule', Pauli: 'Pauli exclusion principle', Aufbau: 'Aufbau principle' }
const s7 = section('c3-violations', 'Which rule is broken? Reading a drawn diagram', 1, [
  p('The Orbital Diagram worksheet and the exam ask you to look at a finished diagram and name the rule it breaks (and explain). Do the same three checks in the same order every time.'),
  steps('Rule detective: three quick checks', [
    '**Pauli check:** look inside every box. Two arrows pointing the same way (↑↑ or ↓↓), or more than two arrows, = Pauli exclusion principle.',
    '**Hund check:** look at each sublevel with several boxes (p, d, f). If any box is doubled (↑↓) while another box in the SAME sublevel is still empty = Hund’s rule.',
    '**Aufbau check:** look at the order. If a higher-energy sublevel has electrons while a lower one is not full (3p used while 3s is empty; 3d used while 4s is empty) = Aufbau principle.',
  ]),
  table('Name the broken rule from the symptom', ['What you see', 'Rule broken'], [
    ['[↑↑] or [↓↓] in one box', 'Pauli exclusion principle'],
    ['[↑↓][ ][ ] (pairing while a box in that sublevel is empty)', 'Hund’s rule'],
    ['A sublevel with electrons above an empty or not-full lower sublevel', 'Aufbau principle'],
  ]),
  ...VIOLATIONS.map(v => {
    const found = [...new Set(ruleCheck(v.d).map(x => x.rule))]
    if (found.length !== 1) throw new Error(`notes violation diagram for ${v.who} breaks ${found.join('+')}`)
    return example(`A student draws ${v.who}: ${drawn(v.d)}. Which rule is violated?`, [
      `Pauli check: no box has two arrows pointing the same way. ${found[0] === 'Pauli' ? 'FAILS: a box holds ↑↑.' : 'Passes.'}`,
      `Hund check: ${found[0] === 'Hund' ? 'FAILS: a box is paired while another box in the same sublevel is empty.' : 'passes.'}`,
      `Aufbau check: ${found[0] === 'Aufbau' ? 'FAILS: a higher sublevel is occupied while a lower one is not full.' : 'passes.'}`,
      `Corrected diagram piece: ${v.fix}.`,
    ], `${RULE_NAME[found[0]]} is violated`)
  }),
  trap('Explain your answer in a sentence on the exam: name the rule AND say what the diagram does wrong (for example “Hund’s rule: it paired two electrons in 2p while another 2p orbital was empty”).'),
  trap('A box with ↑↓ is fine. A single arrow in a box is fine. Do not call a diagram “wrong” just because some boxes are empty: empty boxes only matter if electrons are paired in the same sublevel (Hund) or if a higher sublevel already has electrons (Aufbau).'),
])
// ---------- 8. Longhand configuration ----------
const s8 = section('c3-longhand', 'Writing longhand electron configurations', 1, [
  p('A **longhand electron configuration** lists every occupied sublevel in energy order with the number of electrons as a superscript: **1s² 2s² 2p⁴** for oxygen. It is the orbital diagram with the boxes and arrows removed.'),
  steps('Procedure', [
    '**Atomic number = number of electrons** (for a neutral atom).',
    '**Write sublevels in filling order** (1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p …). Never write more than 2 / 6 / 10 / 14 electrons in an s / p / d / f.',
    '**Fill each sublevel completely** and move on, until the electrons run out. The last sublevel is usually only partly filled.',
    '**Check:** the superscripts must add up to the atomic number.',
    '**Exceptions:** if the atom is chromium or copper (or Mo, Ag, Au) use the stability exception (next sections).',
  ]),
  rule('Read the table like a book', 'The configuration is just the path you take across the periodic table: s-block, then (for the d-block) the level n − 1, then the p-block, row by row. Stop at your element: the block you are in gives the last sublevel, and how many columns across that block you are gives its superscript.'),
  longhandExample('N', ['Nitrogen is the 3rd element in the 2p block (group 15), so the last sublevel is 2p³.']),
  longhandExample('K', ['After 3p⁶ (argon), the 19th electron goes in 4s, not 3d: potassium is the 1st element of period 4.']),
  longhandExample('Cr', ['The class exception for chromium gives a half-full 3d: every 3d box has exactly one electron.']),
  longhandExample('Be'),
  longhandExample('Fe', ['Count: 4s² then 3d⁶. Iron is the 6th element across the d-block (groups 3–8 → 3d⁶), so d⁶ is right.']),
  longhandExample('Br', ['Bromine is the 5th element in the 4p block (group 17 → 4p⁵). The 3d¹⁰ is written between 4s and 4p, in filling order.']),
  tip('In filling order the class writes 4s² 3d⁶. Many books write 3d⁶ 4s² (grouped by level). The Unit 3 review and this guide use the filling order; the answer checker here accepts either order, but your teacher’s key follows the filling order.'),
  trap('Check the sum every time. A very common error is 2p⁸ or 3d¹¹ (over-filling a sublevel), or leaving out the full 3d¹⁰ (elements Ga–Kr and beyond) or 4d¹⁰ (elements In–Xe and beyond) that sits between the s and p sublevels.'),
])

// ---------- 8b. Reference table ----------
const refRows = Array.from({ length: 36 }, (_, i) => {
  const z = i + 1, el = BY_Z(z), conf = configOf(z)
  return [String(z), `${el.symbol} (${el.name})`, shorthand(z).text, String(valenceElectrons(conf)), String(unpaired(conf))]
})
const sRef = section('c3-ref36', 'Reference: configurations of elements 1–36', 2, [
  p('Use this table to check your practice, not to memorize it. Watch the two exceptions in period 4 (Cr and Cu) and notice how the shorthand always starts from the noble gas one period up. Elements 1–2 have no noble gas above them, so they are written out in full.'),
  table('Elements 1–36 (shorthand, valence electrons, unpaired electrons)', ['Z', 'Element', 'Shorthand configuration', 'Valence e⁻', 'Unpaired e⁻'], refRows,
    'Hydrogen and helium are written 1s¹ and 1s². Cr and Cu are the class exceptions.'),
])

// ---------- 9. Reading notation & identifying elements ----------
const s9 = section('c3-reading', 'Reading a configuration: identify the element', 1, [
  p('Two skills show up on every Unit 3 review: (1) **add the superscripts** to find the atomic number and name the element; (2) use the **last sublevel** to find the period, block and column.'),
  steps('Name the element from a configuration', [
    '**Add every superscript.** For a neutral atom the total is the atomic number. (With a bracket like [Kr], add the noble gas’s atomic number: He 2, Ne 10, Ar 18, Kr 36, Xe 54, Rn 86.)',
    '**Look up that atomic number** (or count across the periodic table).',
    '**Sanity-check with the last sublevel:** ns¹ = group 1, ns² = group 2, np^x = group 12 + x, and for the d-block group = (s electrons + d electrons).',
  ]),
  table('The last sublevel tells you where the element is', ['Ends in…', 'Period', 'Group', 'Block / family'], [
    ['ns¹', 'n', '1', 's-block, alkali metal (or H)'],
    ['ns²', 'n', '2', 's-block, alkaline earth metal (He is 1s², a noble gas)'],
    ['(n−1)d^x (with ns electrons)', 'n', '(electrons in ns) + (electrons in (n−1)d)', 'd-block, transition metal'],
    ['np^x', 'n', '12 + x', 'p-block (np⁵ = halogen, np⁶ = noble gas)'],
  ], 'Example: 4s² 3d⁶ → period 4, group 2 + 6 = 8, iron. 3p⁴ → period 3, group 12 + 4 = 16, sulfur.'),
  example('The configuration 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ is that of which element? (Unit 3 Review #8)', [
    'Add the superscripts: 2 + 2 + 6 + 2 + 6 + 1 = 19.',
    'Atomic number 19 is potassium.',
    'Check: it ends in 4s¹ → period 4, group 1 (alkali metal).',
  ], 'Potassium (K)'),
  example('Identify the element: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁶ 5s¹. (Unit 3 Review #15)', [
    'Add: 2 + 2 + 6 + 2 + 6 + 2 + 10 + 6 + 1 = 37.',
    'Atomic number 37 is rubidium.',
    'Check: it ends in 5s¹ → period 5, group 1 (alkali metal).',
  ], 'Rubidium (Rb)'),
  example('Identify the element: 1s² 2s² 2p⁶ 3s² 3p². (Unit 3 Review #16)', [
    'Add: 2 + 2 + 6 + 2 + 2 = 14.',
    'Atomic number 14 is silicon.',
    'Check: ends in 3p² → period 3, group 12 + 2 = 14.',
  ], 'Silicon (Si)'),
  example('Identify the element: [Kr] 5s¹ 4d¹⁰. (Unit 3 Review #17)', [
    'Krypton’s symbol in brackets stands for 36 electrons. Add the rest: 36 + 1 + 10 = 47.',
    'Atomic number 47 is silver.',
    'Check: group = 1 + 10 = 11 (the same group as copper), and it is the class exception 5s¹ 4d¹⁰ instead of 5s² 4d⁹.',
  ], 'Silver (Ag)'),
  example('Atomic number 36 is which element, and how many electrons are in its 3d sublevel? (Unit 3 Review #6)', [
    `Atomic number 36 is krypton, a noble gas: ${longText('Kr')}.`,
    'Read the 3d superscript: 3d¹⁰.',
  ], 'Krypton; 10 electrons in 3d'),
  example('Base your answers on the neutral atom 1s² 2s² 2p⁶ 3s² 3p⁴: valence electrons, electrons in the second energy level, and the element. (Unit 3 Review #12–14)', [
    'Valence electrons = outermost level (n = 3): 3s² 3p⁴ → 2 + 4 = 6.',
    'Second energy level = every sublevel starting with 2: 2s² 2p⁶ → 2 + 6 = 8.',
    'Total electrons: 2 + 2 + 6 + 2 + 4 = 16, so the element is sulfur.',
  ], '6 valence electrons · 8 electrons in level 2 · sulfur (S)'),
  trap('“Number of electrons in the second energy level” means add up ALL sublevels beginning with 2 (2s and 2p): 8. It does not mean “the 2nd sublevel” and it is not the same as the valence count. “Outermost level” and “second level” are different questions on the same atom.'),
  trap('Do not stop reading at a bracket. [Kr] 5s¹ 4d¹⁰ is 36 + 11 = 47 electrons, not 11.'),
])

// ---------- 10. Shorthand ----------
const NOBLES = [2, 10, 18, 36, 54, 86]
const coreRows = NOBLES.map(z => [`[${BY_Z(z).symbol}]`, `${BY_Z(z).name}, ${z} electrons`, configText(aufbau(z)), ORDER[aufbau(z).length]])
const s10 = section('c3-shorthand', 'Shorthand (noble-gas) configurations', 1, [
  p('**Shorthand configuration** is a condensed version of the longhand configuration. The inner electrons that match a noble gas are replaced by that noble gas’s symbol in brackets.'),
  steps('The class method', [
    '**Find your atom** on the periodic table and note its period.',
    '**Go up one period and all the way to the right:** that is a noble gas.',
    '**Put that noble gas in brackets** (it stands for all of its electrons).',
    '**Write the configuration for whatever is left over**, continuing in filling order.',
    '**Check:** noble-gas atomic number + the leftover superscripts = your atom’s atomic number.',
  ]),
  table('The noble-gas cores', ['Core', 'Which noble gas', 'What it replaces', 'Leftover starts at'], coreRows,
    'Period 2 atoms use [He]; period 3 use [Ne]; period 4 use [Ar]; period 5 use [Kr]; period 6 use [Xe]; period 7 use [Rn].'),
  shorthandExample('S', ['Sulfur is the 4th element of the 3p block: 3s² 3p⁴ is what is left over after neon.']),
  shorthandExample('Sb', ['Do not forget the 4d¹⁰: in period 5 the d-block is level n − 1 = 4, written between 5s and 5p.']),
  shorthandExample('Bi', ['Period 6 has the f-block too: after 6s² comes 4f¹⁴ (level n − 2 = 4), then 5d¹⁰, then 6p³.']),
  shorthandExample('Tc', ['Technetium is the 5th element across the d-block in period 5, so 4d⁵. A half-full d⁵ is already stable, so there is NO exception (that applies only to d⁴ and d⁹): the s stays at 5s².']),
  shorthandExample('Ge', ['Germanium is the 2nd element in the 4p block (group 14): 4p². Keep the 3d¹⁰ before it.']),
  trap('“Up one period” matters. Antimony is in period 5, so its core is krypton (end of period 4), NOT xenon (end of period 5). Using xenon would give [Xe] 5p³, which is wrong because xenon already has 54 electrons and antimony only has 51.'),
  trap('Write EVERYTHING after the bracket, including the full d and f sublevels (4d¹⁰, 4f¹⁴, 5d¹⁰). Shorthand only replaces the noble-gas core.'),
  tip('H and He have no noble gas above them, so hydrogen is just 1s¹ and helium 1s². Period 2 atoms start with [He] (Li = [He] 2s¹).'),
])

// ---------- 11. Exceptions ----------
const EXC = [['Cr', 'half-full d (d⁵)'], ['Cu', 'full d (d¹⁰)'], ['Mo', 'half-full d (d⁵)'], ['Ag', 'full d (d¹⁰)'], ['Au', 'full d (d¹⁰)']]
const shortOfConf = conf => {
  const total = electronCount(conf), coreZ = [...NOBLES].reverse().find(n => n < total), core = aufbau(coreZ)
  const rest = conf.filter(([sub, k]) => !core.some(([cs, ck]) => cs === sub && ck === k))
  return `[${BY_Z(coreZ).symbol}] ${configText(rest)}`
}
const excRows = EXC.map(([s, why]) => [`${s} (${nameOf(s)})`, shortOfConf(aufbau(Zof(s))), shortText(s), why])
const s11 = section('c3-exceptions', 'Stability and the exceptions: Cr, Cu (and Mo, Ag, Au)', 1, [
  p('Atoms like to be **stable**. Three arrangements are especially stable: **full energy levels**, **full sublevels** (s², p⁶, d¹⁰, f¹⁴) and **half-full sublevels** (p³, d⁵, f⁷). The d and s sublevels are very close in energy, so an atom will sometimes “borrow” an s electron to reach a half-full or full d.'),
  rule('Class exceptions', '**Chromium** is [Ar] **4s¹ 3d⁵** (expected 4s² 3d⁴): it gains stability with a **half-full** d sublevel. **Copper** is [Ar] **4s¹ 3d¹⁰** (expected 4s² 3d⁹): it gains stability with a **full** d sublevel.'),
  p('The class pattern is: if straight filling would end in **d⁴**, move one electron from s to make **s¹ d⁵**; if it would end in **d⁹**, make **s¹ d¹⁰**. The same rule applies one row down (molybdenum, silver) and in period 6 (gold).'),
  table('The five atoms to apply it to', ['Atom', 'Expected (straight filling)', 'Actual (use this)', 'Why'], excRows),
  longhandExample('Cr'),
  longhandExample('Cu'),
  orbitalExample('Cr', ['Chromium has SIX unpaired electrons: one ↑ in 4s and one ↑ in each of the five 3d boxes. That is the maximum for any atom in period 4.']),
  example('Write the shorthand configuration for silver, and for gold. Use the class rule.', [
    'Silver would end 5s² 4d⁹ (d⁹ is one short of full) → move one 5s electron: 5s¹ 4d¹⁰.',
    'Gold would end 6s² 4f¹⁴ 5d⁹ → move one 6s electron: 6s¹ 4f¹⁴ 5d¹⁰.',
    `Silver: ${shortText('Ag')}. Gold: ${shortText('Au')}.`,
  ], `Ag: ${shortText('Ag')}  ·  Au: ${shortText('Au')}`),
  trap('Only d⁴ → s¹d⁵ and d⁹ → s¹d¹⁰ are exceptions. Zinc (3d¹⁰ already full), manganese (3d⁵ already half-full), technetium (4d⁵) and the others are written the ordinary way with s². And never apply the exception to a p-block element.'),
  trap('Count the s electron too: Cr is 4s¹ 3d⁵ (1 + 5 = 6), not 3d⁶. The total must still equal 24.'),
  beyond('Real chemistry: other exceptions (probably beyond class)', 'Measured configurations show more irregular atoms than your class rule covers: niobium [Kr] 5s¹ 4d⁴, ruthenium and rhodium (5s¹), palladium [Kr] 4d¹⁰ (no 5s electrons at all), platinum [Xe] 4f¹⁴ 5d⁹ 6s¹, and several lanthanides. Your class only tests Cr and Cu (and the same pattern in Mo, Ag, Au), so use the d⁴/d⁹ rule on this exam.'),
])

// ---------- 12. Ion configurations ----------
const s12 = section('c3-ions', 'Ion configurations: add or subtract electrons first', 1, [
  p('An **ion** is an atom that has gained or lost electrons. Its **ion configuration** is the configuration for the new number of electrons. The protons never change.'),
  steps('The class method (from your notes)', [
    '**Find the atomic number** of the element. That is the number of electrons in the neutral atom.',
    '**Positive charge → subtract.** A +2 charge means the atom LOST 2 electrons: subtract 2.',
    '**Negative charge → add.** A −3 charge means the atom GAINED 3 electrons: add 3.',
    '**Write the configuration** (longhand or shorthand) for that many electrons, exactly as you would for an atom.',
  ]),
  tip('Both [Ne] 3s² 3p⁶ and [Ar] describe the same 18 electrons. The class method brackets the noble gas from the period above the element, but the checker in this guide accepts any correct way of writing the same electrons, so use whichever you are surest of.'),
  ionExample('P', -3, ['Phosphorus has 15 electrons, and a 3− charge means 3 extra: this is the example from your notes. P³⁻ now has the same 18 electrons as argon.']),
  ionExample('Te', -2, ['Tellurium is in period 5, so use krypton as the core; the 5p sublevel is filled up to 5p⁶.']),
  ionExample('B', 3, ['Only 2 electrons remain, so there is nothing to bracket: B³⁺ is just 1s² (the same as He). You may also write [He].']),
  ionExample('Ba', 2, ['Barium loses its two 6s electrons. All 54 electrons that remain match xenon, so Ba²⁺ is the same as [Xe]. In the longer form: [Kr] 5s² 4d¹⁰ 5p⁶.']),
  ionExample('Br', -1, ['Bromine gains one electron to finish 4p: 4p⁵ becomes 4p⁶. That is exactly krypton’s 36 electrons.']),
  ionExample('K', 1, ['Potassium loses its single 4s electron. K⁺ has 18 electrons, identical to argon: [Ne] 3s² 3p⁶ = [Ar].']),
  ionExample('Al', 3, ['Aluminum loses 3 electrons (3p¹ and 3s²), leaving neon’s configuration.']),
  ionExample('O', -2, ['Oxygen’s 2p⁴ gains two electrons to become 2p⁶: neon’s configuration.']),
  p('**Why these ions?** Metals lose their few valence electrons (the outer level empties, leaving the full level underneath). Nonmetals gain enough electrons to fill their outer level to 8. Either way the ion ends up with a **noble-gas configuration**, which is very stable.'),
  trap('Direction of the charge: positive charge = LOST electrons = subtract. Br⁻ is 35 + 1 = 36 electrons, not 34. Check the sign before you do the arithmetic.'),
  trap('The teacher writes charges as Te⁻², B⁺³, Ba⁺², Br⁻¹, K⁺¹. They mean Te²⁻, B³⁺, Ba²⁺, Br⁻, K⁺. The number is how many electrons moved; the sign is the direction.'),
  trap('A cation is NOT written by deleting the LAST sublevel in the string. For main-group cations the electrons come off the OUTERMOST energy level. (K⁺: 4s¹ leaves. Al³⁺: 3p¹ and 3s² leave.) Counting the electrons first, as in the steps, avoids the problem.'),
  beyond('Real chemistry: transition-metal cations (probably beyond class)', 'For d-block atoms the “subtract the electron count” shortcut can mislead, because the ns electrons leave BEFORE the (n−1)d electrons. Real iron is [Ar] 4s² 3d⁶, but Fe²⁺ is [Ar] 3d⁶ and Fe³⁺ is [Ar] 3d⁵ (the 4s² electrons go first), and Cu²⁺ is [Ar] 3d⁹. Your class method would instead give Fe²⁺ = [Ar] 4s² 3d⁴. Chapter 3 questions use main-group ions, where the method is exactly right; do not use this note on the exam.'),
])

// ---------- 13. Isoelectronic ----------
const ISO = [
  [2, 'helium', [['H', -1], ['Li', 1], ['Be', 2], ['B', 3]]],
  [10, 'neon', [['N', -3], ['O', -2], ['F', -1], ['Na', 1], ['Mg', 2], ['Al', 3]]],
  [18, 'argon', [['P', -3], ['S', -2], ['Cl', -1], ['K', 1], ['Ca', 2]]],
  [36, 'krypton', [['Se', -2], ['Br', -1], ['Rb', 1], ['Sr', 2]]],
  [54, 'xenon', [['Te', -2], ['I', -1], ['Cs', 1], ['Ba', 2]]],
]
for (const [n, , ions] of ISO) for (const [s, q] of ions) if (Zof(s) - q !== n) throw new Error(`${s} ${q} is not ${n} electrons`)
const s13 = section('c3-isoelectronic', 'Noble-gas look-alikes: isoelectronic ions', 2, [
  p('Particles with the **same number of electrons** are called **isoelectronic**. Many common ions are isoelectronic with a noble gas, which is why they form: they reach a full outer level of 8 (or 2 for helium-like ions).'),
  table('Ions with a noble-gas number of electrons', ['Same electrons as…', 'Electrons', 'Common ions that match'], ISO.map(([n, name, ions]) => [name, String(n), ions.map(([s, q]) => ionLabel(s, q)).join(', ')]),
    'Only the electron count matches. The protons are different, so these are different particles with different sizes.'),
  table('Group number → usual ion charge (main groups)', ['Group', '1', '2', '13', '15', '16', '17'], [
    ['Ion charge', '+1', '+2', '+3', '−3', '−2', '−1'],
    ['Example', 'Na⁺', 'Ca²⁺', 'Al³⁺', 'P³⁻', 'S²⁻', 'Cl⁻'],
  ], 'These are the charges you will use in Chapter 4 to write ionic formulas.'),
  example('Name an atom and two ions that have exactly the same electron configuration as neon (1s² 2s² 2p⁶).', [
    'Neon has 10 electrons.',
    'Fluorine (9) gains 1 → F⁻ has 10. Sodium (11) loses 1 → Na⁺ has 10. Oxygen gains 2 → O²⁻ has 10. Mg²⁺ and Al³⁺ also have 10.',
  ], 'For example O²⁻ and Na⁺ (also F⁻, Mg²⁺, Al³⁺, N³⁻)'),
  example('Do K⁺ and Cl⁻ have the same electron configuration? How many valence electrons do they have?', [
    `K⁺: 19 − 1 = 18 electrons → ${longText('K', 1)}.`,
    `Cl⁻: 17 + 1 = 18 electrons → ${longText('Cl', -1)}.`,
    'Same 18 electrons, same configuration (argon’s). The outer level is n = 3 with 3s² 3p⁶ = 8 valence electrons each.',
  ], 'Yes, both are [Ar]-like with 8 valence electrons'),
  beyond('Enrichment: size of isoelectronic ions', 'For ions with identical electrons, the one with MORE protons pulls harder and is smaller. So N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺ in radius. This extends the class reasoning (“more protons, same level, pulled tighter”) but is not on the review.'),
])
// ---------- shared by the trend sections ----------
const pos = s => position(Zof(s))
// A one-line class-rule reason for why `w` beats `l` on a trend.
const reasonFor = (w, l, trend) => {
  const a = pos(w), b = pos(l), up = trend !== 'radius'
  if (a.period !== b.period) return up ? `${w} is higher on the table (period ${a.period} vs ${b.period}): fewer levels, outer electrons held tighter` : `${w} is lower on the table (period ${a.period} vs ${b.period}): more energy levels`
  return up ? `same period; ${w} is further right (group ${a.group} vs ${b.group}): more protons` : `same period; ${w} is further left (group ${a.group} vs ${b.group}): fewer protons pulling`
}
const pairRows = (pairs, trend) => pairs.map(([a, b]) => {
  const r = compare(a, b, trend)
  const w = r.answer, l = w === a ? b : a
  return [`${a} or ${b}`, w, reasonFor(w, l, trend)]
})
const rankLine = (list, trend) => rank(list, trend).join(' < ')
const rankSteps = (list, trend) => [
  `Positions: ${list.map(s => `${s} (period ${pos(s).period}, group ${pos(s).group})`).join('; ')}.`,
  trend === 'radius' ? 'Radius: more periods (lower) = bigger; in the same period, further LEFT = bigger.' : 'Energy trends: fewer periods (higher) = bigger; in the same period, further RIGHT = bigger.',
  `Smallest → largest: ${rankLine(list, trend)}.`,
]

// ---------- 14. Atomic radius ----------
const RAD_PAIRS = [['Li', 'K'], ['Ca', 'Ni'], ['Ga', 'B'], ['O', 'C'], ['Cl', 'Br'], ['Be', 'Ba'], ['Si', 'S'], ['Fe', 'Au']]
const s14 = section('c3-radius', 'Atomic radius', 1, [
  p('**Atomic radius** is the size of an atom: roughly the distance from the nucleus to the outer edge of its electron cloud. Two things decide it: **how many energy levels** the atom uses (more levels = farther away and more shielding by inner electrons) and **how many protons** pull on those electrons.'),
  rule('Atomic radius trend', '**Down a group: INCREASES** (each period adds an energy level, so the outer electrons are farther from the nucleus and shielded by more inner electrons). **Left to right across a period: DECREASES** (more protons pull the SAME energy level in tighter). The biggest atoms are at the bottom left (francium); the smallest at the top right (helium).'),
  figure('trends'),
  list([
    '**Why bigger down a group:** one extra energy level per period.',
    '**Why smaller across a period:** each step adds one proton and one electron, but the electrons go into the same level, so the nucleus (+) pulls the whole cloud closer.',
    '**Shielding:** inner electrons block some of the nucleus’s pull on the outer electrons; this is why adding a level makes the atom larger even though the nuclear charge grows too.',
  ]),
  example('Which atom has the larger atomic radius: carbon or tin? (Unit 3 Review #40)', [
    'Carbon is in period 2, group 14. Tin is in period 5, group 14: the same group.',
    'Down a group the radius increases (more energy levels).',
  ], 'Sn (tin)'),
  example('Which atom has the larger atomic radius: strontium or indium? (Unit 3 Review #41)', [
    'Strontium is in period 5, group 2. Indium is in period 5, group 13: the same period.',
    'Across a period the radius decreases, so the atom further LEFT is bigger. Sr is further left (fewer protons).',
  ], 'Sr (strontium)'),
  example('Rank from smallest to largest atomic radius: Li, K, Cs, O. (Unit 3 Review #42)', rankSteps(['Li', 'K', 'Cs', 'O'], 'radius'), rankLine(['Li', 'K', 'Cs', 'O'], 'radius')),
  example('Rank from smallest to largest atomic radius: Fe, P, Ra, Ti. (Unit 3 Review #43)', rankSteps(['Fe', 'P', 'Ra', 'Ti'], 'radius'), rankLine(['Fe', 'P', 'Ra', 'Ti'], 'radius')),
  example('Arrange in order of increasing atomic radius: Mg, Na, P, Si and Ar. (Periodic Trends worksheet #5)', rankSteps(['Mg', 'Na', 'P', 'Si', 'Ar'], 'radius'), rankLine(['Mg', 'Na', 'P', 'Si', 'Ar'], 'radius')),
  table('Periodic Trends worksheet #1: which atom is larger?', ['Pair', 'Larger atom', 'Reason (class rule)'], pairRows(RAD_PAIRS, 'radius')),
  tip('Quick rule for atomic size: **same period → look left; different periods → look down.** Then check that the reason matches (more levels, or fewer protons).'),
  trap('A bigger atomic number does NOT mean a bigger atom across a period. Sulfur (16) is smaller than silicon (14). More protons with the same number of levels pull tighter.'),
  trap('Read the direction: “smallest to largest” / “increasing” means start with the smallest. Writing the list backwards loses the whole question.'),
  trap('Noble gases are included in radius rankings (Ar is the smallest of Mg, Na, P, Si, Ar by the class trend). Just apply the trend; do not exclude them.'),
])

// ---------- 15. Ionic radius ----------
const IONSIZE = [['Na', 1, 186, 98], ['Mg', 2, 160, 72], ['Al', 3, 143, 50], ['O', -2, 73, 140], ['F', -1, 71, 133], ['S', -2, 104, 184], ['Cl', -1, 99, 181], ['Br', -1, 114, 196], ['I', -1, 133, 220]]
const s15 = section('c3-ionic-radius', 'Ionic radius: cations shrink, anions swell', 1, [
  p('An **ion** is an atom (or group of atoms) with a charge, because it has gained or lost electrons. A **cation** is a positive ion (lost electrons, usually a metal); an **anion** is a negative ion (gained electrons, usually a nonmetal).'),
  rule('Ion size', 'A **cation is SMALLER than its atom** (it lost electrons, often its whole outer energy level, and the same protons now pull fewer electrons tighter). An **anion is LARGER than its atom** (it gained electrons: more electron–electron repulsion spreads the cloud while the number of protons stays the same). The bigger the charge, the bigger the change.'),
  table('Sizes, approximately (picometers; values vary a little by source)', ['Atom', 'Radius', 'Ion', 'Radius', 'Change'], IONSIZE.map(([s, q, a, b]) => [s, String(a), ionLabel(s, q), String(b), q > 0 ? 'much smaller' : 'larger']),
    'Exact numbers are not tested; the direction and the reason are.'),
  example('Which particle has the larger radius: Mg or Mg²⁺? (Unit 3 Review #51)', [
    'Mg²⁺ is a cation: it lost 2 electrons (its entire 3s² outer level).',
    'Mg has 3 energy levels; Mg²⁺ has only 2 and the same 12 protons now pull 10 electrons.',
  ], 'Mg (the neutral atom) is larger'),
  example('Which particle has the larger radius: I or I⁻? (Unit 3 Review #52 prints “I vs. I”; read it as I vs I⁻)', [
    'I⁻ is an anion: it gained one electron, so it now has 54 electrons but still 53 protons.',
    'More electron–electron repulsion expands the cloud, so the anion is larger than the atom.',
  ], 'I⁻ is larger'),
  table('Periodic Trends worksheet #9: which particle is larger?', ['Pair', 'Larger', 'Reason'], [
    ['Na, Na⁺', 'Na', 'cation lost its whole outer level'],
    ['S, S²⁻', 'S²⁻', 'anion gained 2 electrons: more repulsion'],
    ['I, I⁻', 'I⁻', 'anion gained an electron'],
    ['Al, Al³⁺', 'Al', 'cation lost 3 electrons (the whole outer level)'],
  ]),
  p('**Explain-it sentence (worksheet #8):** positive ions are smaller than their neutral atoms and negative ions are larger; the more electrons lost, the smaller the ion, and the more electrons gained, the larger the ion.'),
  trap('Do not compare an ion with a DIFFERENT element’s atom using “cation smaller / anion larger”. That rule is only for an atom versus its own ion (Na vs Na⁺, S vs S²⁻).'),
  trap('Protons never change when an ion forms. Say “same protons, fewer electrons → pulled tighter” (cation) or “same protons, more electrons → more repulsion” (anion).'),
])

// ---------- 16. First ionization energy ----------
const IE_PAIRS = [['Na', 'O'], ['Be', 'Ba'], ['Ar', 'F'], ['Cu', 'Ra'], ['I', 'Ne'], ['K', 'V'], ['Ca', 'Fr'], ['W', 'Se']]
const s16 = section('c3-ie', 'First ionization energy', 1, [
  p('**Ionization energy** is the energy needed to remove an electron from an atom. The **first ionization energy** is the energy needed to remove the **first (outermost) electron** from a neutral atom. A high value means the atom holds its electrons tightly.'),
  rule('First ionization energy trend', '**Increases going UP a group and going RIGHT across a period** (up and to the right). Noble gases are the highest in their period; alkali metals are the lowest.'),
  p('**Why:** small atoms hold their outer electrons close to the nucleus (few energy levels, little shielding), and more protons across a period hold them harder. That is why ionization energy runs in the **opposite direction to atomic radius**: small atoms are hard to take an electron from.'),
  table('Real data: first ionization energy (kJ/mol)', ['Group 1 (down the group)', 'IE', 'Group 18 (down the group)', 'IE'], [
    ['Li', '520', 'He', '2372'], ['Na', '496', 'Ne', '2081'], ['K', '419', 'Ar', '1521'], ['Rb', '403', 'Kr', '1351'], ['Cs', '376', 'Xe', '1170'],
  ], 'Going down, each atom is bigger, so its outer electron is easier to remove. Going across period 3 from Na (496) to Ar (1521) the value more than triples.'),
  example('Which atom has the larger first ionization energy: Fr or Ne? (Unit 3 Review #44)', [
    'Neon is in period 2, group 18 (top right). Francium is in period 7, group 1 (bottom left).',
    'Ionization energy increases up and to the right, so Ne is much higher.',
  ], 'Ne'),
  example('Which atom has the larger first ionization energy: Na or Si? (Unit 3 Review #45)', [
    'Both are in period 3. Si (group 14) is further right than Na (group 1).',
    'More protons pull the same level tighter, so Si is harder to ionize.',
  ], 'Si'),
  example('Rank from smallest to largest first ionization energy: Ar, Xe, Ba, Sn. (Unit 3 Review #46)', rankSteps(['Ar', 'Xe', 'Ba', 'Sn'], 'ionization'), rankLine(['Ar', 'Xe', 'Ba', 'Sn'], 'ionization')),
  example('Rank from smallest to largest first ionization energy: Mg, C, F, Sr. (Unit 3 Review #47)', rankSteps(['Mg', 'C', 'F', 'Sr'], 'ionization'), rankLine(['Mg', 'C', 'F', 'Sr'], 'ionization')),
  table('Periodic Trends worksheet #12: which has the larger ionization energy?', ['Pair', 'Larger', 'Reason (class rule)'], pairRows(IE_PAIRS, 'ionization')),
  table('Periodic Trends worksheet #13: arrange in order of increasing ionization energy', ['Elements', 'Smallest → largest'], [
    ['Be, Mg, Sr', rankLine(['Be', 'Mg', 'Sr'], 'ionization')],
    ['Bi, Cs, Ba', rankLine(['Bi', 'Cs', 'Ba'], 'ionization')],
    ['Na, Al, S', rankLine(['Na', 'Al', 'S'], 'ionization')],
  ]),
  tip('Remember the memory picture: ionization energy, electronegativity and electron affinity all go **up and to the right**; atomic radius goes **down and to the left**. Opposite directions.'),
  trap('“Which has the larger first ionization energy: Ar or F?” They are in different periods: F (period 2) beats Ar (period 3) even though Ar is further right. Period first (higher on the table wins), then group.'),
  trap('Do not mix up IE with radius. A larger atom has a SMALLER ionization energy.'),
])

// ---------- 17. Electronegativity ----------
const s17 = section('c3-en', 'Electronegativity', 1, [
  p('**Electronegativity** is the ability of an atom to **attract shared electrons in a chemical bond**. A high value means that atom pulls bonding electrons strongly toward itself.'),
  rule('Electronegativity trend', '**Increases up a group and left to right across a period** (up and to the right), the same direction as ionization energy. **Fluorine is the most electronegative element.** The lowest values are at the bottom left (Cs, Fr). Noble gases are usually left out because they rarely form bonds.'),
  table('Pauling electronegativity values (for scale; the class tests the trend, not these numbers)', ['Element', 'F', 'O', 'Cl', 'N', 'Br', 'C', 'H', 'Mg', 'Na', 'Cs'], [
    ['Value', '3.98', '3.44', '3.16', '3.04', '2.96', '2.55', '2.20', '1.31', '0.93', '0.79'],
  ]),
  example('Which atom has the higher electronegativity: Cs or W? (Unit 3 Review #48)', [
    'Cesium is in period 6, group 1. Tungsten is in period 6, group 6: the same period.',
    'Electronegativity increases to the right, so W is higher (it attracts bonding electrons more strongly).',
  ], 'W'),
  example('Which atom has the higher electronegativity: Fe or As? (Unit 3 Review #49)', [
    'Iron is in period 4, group 8. Arsenic is in period 4, group 15: the same period.',
    'As is further right, so it has the higher electronegativity.',
  ], 'As'),
  example('Which atom has the higher electronegativity: Na or Si? (Unit 3 Review #50)', [
    'Both are in period 3. Si (group 14) is further right than Na (group 1).',
    'Electronegativity increases to the right (more protons pulling the shared electrons), so silicon is higher.',
  ], 'Si'),
  table('Periodic Trends worksheet #16: which has the higher electronegativity?', ['Pair', 'Higher', 'Reason (class rule)'], [
    ...pairRows([['Cl', 'F'], ['C', 'N']], 'electronegativity'),
    ['Mg or Ne', 'Mg', 'Ne is a noble gas: it is left out of electronegativity (no bonds, no value), so Mg is the answer'],
    ...pairRows([['As', 'Ca']], 'electronegativity'),
  ]),
  tip('Use the F test: the closer an atom is to fluorine (top right, not counting the noble gases), the more electronegative it is.'),
  trap('Worksheet #16c (Mg or Ne): the class rule says noble gases are usually left out of electronegativity, so answer Mg. If you ever see a noble gas with a real metal, say so in one sentence: “Ne is a noble gas and does not form bonds”.'),
  trap('Electronegativity ≠ ionization energy ≠ electron affinity. EN is about electrons SHARED in a bond; IE is about REMOVING an electron from an atom; EA is about GAINING an electron. The trend direction is the same, the definitions are not.'),
  p('You will use this in Chapter 4: a big electronegativity difference between two bonded atoms means electrons are pulled to one side (a polar or ionic bond).'),
])

// ---------- 18. Electron affinity ----------
const s18 = section('c3-ea', 'Electron affinity', 2, [
  p('**Electron affinity** is the **energy change when an atom gains an electron**: how strongly an atom “wants” an extra electron. It generally **increases up and to the right**, with the **halogens greatest**. Noble gases are usually left out (their outer level is already full).'),
  table('Real data: electron affinity of period-5 elements versus the halogens (kJ/mol of energy released)', ['Sb', 'Te', 'I', 'Br', 'Cl'], [['103', '190', '295', '325', '349']],
    'Larger = atom attracts the added electron more strongly. These are real values and agree with the class trend.'),
  example('Arrange in order of increasing electron affinity: Br, Sb, I, Te, Cl. (Periodic Trends worksheet #19)', [
    'Positions: Sb (period 5, group 15), Te (5, 16), I (5, 17), Br (4, 17), Cl (3, 17).',
    'Period first: the higher the atom (smaller period number), the greater the electron affinity: Cl > Br > the period-5 atoms.',
    'Within period 5, further right is greater: Sb < Te < I.',
    `Increasing: ${rankLine(['Br', 'Sb', 'I', 'Te', 'Cl'], 'affinity')}.`,
  ], rankLine(['Br', 'Sb', 'I', 'Te', 'Cl'], 'affinity')),
  p('**Worksheet check (explain-it answers):** electron affinity is the energy change that occurs when an atom gains an electron; the periodic trend is that it generally increases from left to right across a period and decreases from top to bottom within a group, with the halogens having the greatest values.'),
  trap('Do not mix up electron affinity (energy when an atom GAINS an electron) with ionization energy (energy to REMOVE one). Gain vs remove.'),
  trap('When a worksheet asks about “increasing” affinity, list the smallest first (here Sb), and end with the greatest (here Cl).'),
])

// ---------- 19. Comparing and ranking strategy ----------
const s19 = section('c3-compare', 'Comparing and ranking: the master strategy', 1, [
  p('Every trend question on the review is one of three shapes: **“which is larger?”** (a pair), **“rank these”** (3–5 atoms), or **“atom vs its ion”**. Use the same plan each time.'),
  table('Trend summary (memorize)', ['Property', 'Down a group', 'Left → right across a period', 'Biggest value at', 'Smallest value at'], [
    ['Atomic radius', 'Increases ↑', 'Decreases ↓', 'Bottom left (Fr)', 'Top right (He)'],
    ['First ionization energy', 'Decreases ↓', 'Increases ↑', 'Top right (He, Ne)', 'Bottom left (Fr, Cs)'],
    ['Electronegativity', 'Decreases ↓', 'Increases ↑', 'Top right: F', 'Bottom left (Fr, Cs)'],
    ['Electron affinity', 'Decreases ↓ (generally)', 'Increases ↑ (generally)', 'Halogens', 'Bottom left; noble gases left out'],
  ]),
  figure('trends'),
  steps('The 3-step comparing method', [
    '**Locate each element** (period and group). Write them down, e.g. Sn (5, 14), C (2, 14).',
    '**Same group?** Then only the period matters: lower on the table = larger radius; higher = larger IE / EN / EA.',
    '**Same period?** Then only the group matters: further LEFT = larger radius; further RIGHT = larger IE / EN / EA.',
    '**Different period AND group?** Decide by the PERIOD first (more energy levels dominate), then use the group to break ties among atoms in the same period.',
  ]),
  steps('Ranking 3–5 elements', [
    '**List (period, group)** for every element.',
    '**Sort by period** (group the atoms by row).',
    '**Sort each row by group** (left to right).',
    '**Apply the direction:** for radius the leftmost atom of the lowest row is biggest; for IE / EN / EA the rightmost atom of the highest row is biggest.',
    '**Write the answer in the order asked** (smallest → largest or the reverse).',
  ]),
  example('Rank from smallest to largest first ionization energy: Bi, Cs, Ba. (Periodic Trends worksheet #13b)', rankSteps(['Bi', 'Cs', 'Ba'], 'ionization'), rankLine(['Bi', 'Cs', 'Ba'], 'ionization')),
  example('Rank from smallest to largest electron affinity: Sb, Te, I. Then add Br and Cl.', [
    'Same period (5): further right is greater: Sb < Te < I.',
    'Br is in period 4 and Cl is in period 3: higher up, so greater: I < Br < Cl.',
  ], 'Sb < Te < I < Br < Cl'),
  table('Atom or ion: which is larger?', ['Particle pair', 'Larger', 'Reason'], [
    ['Mg, Mg²⁺', 'Mg', 'cation = smaller than its atom'],
    ['I, I⁻', 'I⁻', 'anion = larger than its atom'],
  ]),
  tip('Mixed positions are decided by the period first. That is the shortcut your teacher’s questions are built for, and the answers in this guide follow it. It is only a shortcut: real data can disagree when two atoms are very far apart in group number (Na vs Br for radius, for example), but the review’s pairs avoid that situation.'),
  trap('Do not rank by atomic number or atomic mass. Rank by position: period, then group.'),
  trap('For radius the “biggest” atom is the one lowest and furthest LEFT; for IE/EN/EA the “biggest” is the one highest and furthest RIGHT. If your radius answer and your IE answer for the same list come out in the same order, you have made a mistake: under the class rules they are exactly reversed.'),
])

// ---------- 20. Vocabulary ----------
const VOCAB = [
  ['Aufbau principle', 'Electrons fill the lowest-energy orbitals first (“Lazy Tenant Rule”). [Review #18]'],
  ['Pauli exclusion principle', 'Each orbital can hold two electrons with opposite spins. [Review #19]'],
  ['Hund’s rule', 'When filling a sublevel, put one electron in each orbital before pairing (“Empty Bus Seat Rule”). [Review #20]'],
  ['Valence electrons', 'The outermost electrons of an atom (electrons in the highest energy level). [Review #21]'],
  ['Metals', 'Elements to the LEFT of the stair-step line. [Review #22]'],
  ['Nonmetals', 'Elements to the RIGHT of the stair-step line. [Review #23]'],
  ['Transition metals', 'The elements of the d-block (groups 3–12). [Review #24]'],
  ['Energy level / sublevel / orbital', 'Level n (1, 2, 3…) contains sublevels (s, p, d, f), which contain orbitals (1, 3, 5, 7), each holding up to 2 electrons.'],
  ['Electron configuration', 'The list of occupied sublevels with the number of electrons in each (1s² 2s² 2p⁴).'],
  ['Orbital diagram', 'A picture of the configuration using boxes for orbitals and arrows for electrons.'],
  ['Shorthand (noble-gas) configuration', 'A configuration where the inner electrons are replaced by a bracketed noble gas.'],
  ['Ion / cation / anion', 'An atom with a charge. Cation = positive (lost electrons). Anion = negative (gained electrons).'],
  ['Alkali / alkaline earth metals', 'Group 1 (not H) and group 2.'],
  ['Halogens / noble gases', 'Group 17 and group 18.'],
  ['Atomic radius', 'The size of an atom. Increases down and to the left.'],
  ['First ionization energy', 'Energy needed to remove the first (outermost) electron from a neutral atom. Increases up and to the right.'],
  ['Electronegativity', 'The ability of an atom to attract shared electrons in a bond. Increases up and to the right (fluorine highest).'],
  ['Electron affinity', 'The energy change when an atom gains an electron. Generally increases up and to the right (halogens greatest).'],
  ['Shielding', 'Inner electrons block part of the nucleus’s pull on outer electrons.'],
  ['Isoelectronic', 'Having the same number of electrons (and the same configuration), like Na⁺ and F⁻.'],
]
const s20 = section('c3-vocab', 'Vocabulary: define-it questions (Review #18–24 and more)', 1, [
  p('Unit 3 Review #18–24 gives a definition and asks for the term. The terms below are the ones to be able to produce from a description AND to define from the term.'),
  table('Know both directions', ['Term', 'Definition'], VOCAB),
  tip('Pair each rule with its picture: Aufbau = staircase (lowest step first); Pauli = a box with ↑↓ (opposite spins); Hund = bus seats (one arrow per box before doubling).'),
  trap('Pauli says nothing about order and Hund says nothing about two electrons in the same box. If the question says “opposite spins”, it is Pauli. If it says “one electron per orbital before pairing”, it is Hund. If it says “lowest energy first”, it is Aufbau.'),
])

// ---------- 21. Label the table ----------
const GRID = Array.from({ length: 7 }, () => Array(18).fill(''))
for (let z = 1; z <= 118; z++) { const q = position(z); if (q.block !== 'f') GRID[q.period - 1][q.group - 1] = BY_Z(z).symbol }
const s21 = section('c3-label', 'Label-the-table task: families, metals and nonmetals', 1, [
  p('The last item of the review asks you to label **alkali metals, alkaline earth metals, transition metals, halogens and noble gases** on a blank periodic table. This is the table to practice on (symbols shown so you can check your groups).'),
  table('The periodic table, groups 1–18 (f-block rows pulled out below)', ['Period', ...Array.from({ length: 18 }, (_, i) => String(i + 1))], GRID.map((r, i) => [String(i + 1), ...r]),
    'Below the table: the lanthanides (La–Yb) and the actinides (Ac–No) form the two f-block rows. Lutetium and lawrencium are written in group 3 on your class table.'),
  table('Family key', ['Label', 'Columns', 'Sample symbols'], [
    ['Alkali metals', 'Group 1 (not H)', 'Li, Na, K, Rb, Cs, Fr'],
    ['Alkaline earth metals', 'Group 2', 'Be, Mg, Ca, Sr, Ba, Ra'],
    ['Transition metals', 'Groups 3–12 (the d-block)', 'Sc … Zn, Y … Cd, Lu … Hg'],
    ['Halogens', 'Group 17', 'F, Cl, Br, I, At'],
    ['Noble gases', 'Group 18', 'He, Ne, Ar, Kr, Xe, Rn'],
  ]),
  steps('How to label it in 60 seconds', [
    'Draw the **stair-step line** from boron down and to the right: metals on the left, nonmetals on the right.',
    'Label **group 1** (skipping hydrogen) as alkali metals, then **group 2** as alkaline earth metals.',
    'Label the ten middle columns (**groups 3–12**) as the transition metals (the d-block).',
    'Label **group 17** as halogens and **group 18** as noble gases (He goes with the noble gases).',
    'Check that hydrogen is not labelled as an alkali metal.',
  ]),
  trap('Count columns: there are exactly 10 transition-metal columns, and 2 + 6 + 10 columns = the s, p and d blocks. If your transition metals are not 10 wide, recount.'),
])

// ---------- 22. Cheat sheet ----------
const s22 = section('c3-sheet', 'One-page cheat sheet', 1, [
  table('Facts you must have memorized', ['Topic', 'Fact'], [
    ['Valence electrons', 'Outermost level. He 2; all other noble gases 8. Main group = last digit of the group number.'],
    ['Orbitals per sublevel', 's 1 · p 3 · d 5 · f 7'],
    ['Electrons per sublevel', 's 2 · p 6 · d 10 · f 14 (max 2 per orbital)'],
    ['Block widths', 's 2 columns · p 6 · d 10 · f 14'],
    ['Block levels', 'd = n − 1, f = n − 2'],
    ['Filling order', ORDER.slice(0, 15).join(' ')],
    ['3d vs 4s', '3d has MORE energy than 4s: 4s fills first'],
    ['Noble-gas atomic numbers', 'He 2 · Ne 10 · Ar 18 · Kr 36 · Xe 54 · Rn 86'],
    ['Three rules', 'Pauli (2 per orbital, opposite spins) · Aufbau (lowest first, Lazy Tenant) · Hund (one per box first, Empty Bus Seat)'],
    ['Exceptions', 'Cr [Ar] 4s¹ 3d⁵ · Cu [Ar] 4s¹ 3d¹⁰ · (Mo 5s¹ 4d⁵ · Ag 5s¹ 4d¹⁰ · Au 6s¹ 4f¹⁴ 5d¹⁰)'],
    ['Shorthand', 'Up one period, all the way right: noble gas in brackets, then write the rest'],
    ['Ions', '+ charge: subtract electrons · − charge: add electrons · then fill'],
    ['Radius', 'Increases down and left; cation < atom < anion'],
    ['IE, EN, EA', 'Increase up and to the right (F highest EN; noble gases left out of EN and EA)'],
    ['Comparing', 'Same group: period decides · same period: group decides · mixed: period first'],
  ]),
  p('**Last look before the exam:** Cr and Cu are different from the rest (4s¹). Zn, Mn and Tc are NOT exceptions. K⁺ and Ba²⁺ are noble-gas configurations. Hydrogen is not an alkali metal. F beats Ar for ionization energy because period 2 is above period 3.'),
])

// ---------- 23. Exam traps ----------
const s23 = section('c3-traps', 'Exam traps: the mistakes that cost points', 1, [
  p('Read this section last. These are the classic mistakes on this unit; each one is worth checking before you hand in the exam.'),
  trap('**Hund vs Pauli.** Hund’s rule is about spreading out (one arrow per box before pairing). Pauli’s is about opposite spins inside a box. Aufbau is about order.'),
  trap('**4s before 3d.** After 3p⁶ comes 4s (K and Ca), then 3d (Sc–Zn), then 4p. If you fill 3d first you will lose Aufbau marks.'),
  trap('**Superscript sum.** The superscripts must add up to the atomic number (or the electron count for an ion). Always check.'),
  trap('**Shorthand core.** Go UP one period to find the noble gas (Sb uses [Kr], not [Xe]; Bi uses [Xe]). Write the d and f electrons after the bracket.'),
  trap('**Exceptions.** Cr and Cu are 4s¹ (not 4s²). But Zn, Mn and Tc are NOT exceptions. Ag [Kr] 5s¹ 4d¹⁰ shows up in Review #17.'),
  trap('**Ion arithmetic.** Positive charge = subtract. Negative = add. The teacher writes Te⁻², B⁺³ (number first), so read the sign carefully.'),
  trap('**Valence electrons.** Count only the outermost energy level: Ga has 3 (not 13), because the 3d¹⁰ is a lower level.'),
  trap('**Second energy level ≠ valence level.** For sulfur, level 2 holds 8 electrons (2s² 2p⁶) but sulfur has 6 valence electrons (3s² 3p⁴).'),
  trap('**Direction of the trend.** Radius increases down and left; IE, EN and EA increase up and right. Ranking “smallest to largest” starts with the smallest.'),
  trap('**Periods before groups.** Compare by period first (Ar vs F for IE: F wins because it is in period 2).'),
  trap('**Atom vs ion.** Cation smaller than its atom; anion larger. Review #52 prints “I vs. I”; it means I vs I⁻.'),
  trap('**Naming things.** Hydrogen is not an alkali metal; the d-block is the “transition metals”; metals are LEFT of the stair-step, nonmetals RIGHT.'),
  steps('Order of attack on exam day', [
    'Do the quick fill-ins first (valence electrons, orbitals, 3d vs 4s, naming the element).',
    'Write the three rule names and nicknames from memory before the orbital-diagram problems.',
    'For each configuration, write the electron count first and check the sum afterward.',
    'For trend pairs, write (period, group) beside each element before you choose.',
  ]),
])

// ---------- 24. Enrichment ----------
const s24 = section('c3-enrichment', 'Enrichment: where the class rules are simplified', 3, [
  p('Everything on this page is **real chemistry that goes beyond the class rules**. It will not be on the cumulative exam, and it never overrides the rules your teacher uses. Read it only if you want to understand why the rules are simplified.'),
  beyond('Why 4s fills before 3d, and why 4s electrons leave first', 'Orbital energies are not fixed numbers: they shift as other electrons arrive. 4s orbitals spend more time close to the nucleus than 3d orbitals do, so they are lower in energy for K and Ca. Once 3d starts to fill, the 3d electrons are pulled in and 3d drops below 4s. That is why transition-metal cations lose their 4s electrons first. The filling order you use is a very good bookkeeping rule, but not the whole truth.'),
  beyond('Real ionization-energy dips', 'Looking at real data, ionization energy has small dips across a period: boron is a little lower than beryllium (the 2p electron is easier to remove than a 2s electron), and oxygen is a little lower than nitrogen (a paired 2p electron is easier to remove than an unpaired one). The class trend (“increases to the right”) is the one tested; just avoid worrying about these exceptions on this exam.'),
  beyond('Electron affinity: sign and the chlorine surprise', 'Tables list electron affinity as a negative number when energy is released. The real halogen values peak at chlorine (349 kJ/mol), slightly higher than fluorine (328 kJ/mol), because fluorine’s small 2p level is so crowded. The class rule is simply “halogens greatest”.'),
  beyond('Radii of noble gases and the transition metals', 'A noble gas does not bond to its neighbors, so its “radius” is measured differently (the van der Waals radius), which makes it look larger than the atom to its left. The class ignores that and treats the trend as a smooth decrease. Across the d-block the radii change only slowly (and level off in the middle), so the “further left is bigger” rule is only a rough guide there.'),
  beyond('Why the trends happen: effective nuclear charge', 'The pull an outer electron actually feels is the nuclear charge minus the shielding by inner electrons (called the effective nuclear charge, Z_eff). Across a period Z_eff grows (more protons, same shielding), so the atom shrinks and ionization energy rises. Down a group the outer electron is in a bigger level, so it feels the nucleus less.'),
])

export const sections = [s1, s2, s3, s4, s5, s6, s6b, s7, s8, sRef, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24]
