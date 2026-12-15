// Chapter 4 practice items (drill): valence electrons, Lewis structures, resonance, VSEPR, polarity, ionic vs covalent.
import { num, txt, multi } from '../build.js'
import { MOLS } from './ch4-shared.js'
import { TOPIC as T, mcq, molMulti, veNum, polarPart, shapePart, anglePart } from './ch4-kit.js'

const LEWIS_WS = 'Lewis Structure WS'
const VSEPR_WS = 'VSEPR Worksheet'
const NOTES_LEWIS = 'Lewis Structures notes (class example)'
const NOTES_VSEPR = 'VSEPR & Polarity notes (worked example)'

// One multi per molecule or ion on the class sheets (25 unique species).
const SHEET = [
  ['CF4', T.lew, NOTES_LEWIS], ['CO2', T.lew, NOTES_LEWIS], ['HCN', T.lew, `${NOTES_LEWIS} + ${NOTES_VSEPR}`],
  ['NH4', T.lew, `${NOTES_LEWIS} + ${VSEPR_WS}`], ['NO3', T.lew, `${NOTES_LEWIS} + ${LEWIS_WS}`],
  ['CH4', T.lew, `${LEWIS_WS} (Simple Molecules) + ${NOTES_VSEPR}`], ['NH3', T.lew, `${LEWIS_WS} (Simple Molecules) + ${NOTES_VSEPR}`],
  ['H2O', T.lew, `${LEWIS_WS} (Simple Molecules) + ${VSEPR_WS} + polarity notes`], ['SiF4', T.lew, `${LEWIS_WS} (Simple Molecules)`], ['NCl3', T.lew, `${LEWIS_WS} (Simple Molecules)`],
  ['PO4', T.lew, `${LEWIS_WS} (Ions)`], ['ClO3', T.lew, `${LEWIS_WS} (Ions)`], ['ClO4', T.lew, `${LEWIS_WS} (Ions)`],
  ['HSiP', T.lew, `${LEWIS_WS} (Multiple Bonds): Si is central`], ['CO', T.lew, `${LEWIS_WS} (Multiple Bonds)`], ['ONF', T.lew, `${LEWIS_WS} (Multiple Bonds): N is central`],
  ['HCO2', T.lew, `${LEWIS_WS} (Multiple Bonds): C central, both O on C`],
  ['SeO3', T.vs, VSEPR_WS], ['NO2', T.vs, VSEPR_WS], ['BF3', T.vs, VSEPR_WS], ['CBr4', T.vs, `${VSEPR_WS} + polarity notes`], ['SiS3', T.vs, VSEPR_WS],
  ['N2', T.vs, NOTES_VSEPR], ['CO3', T.vs, NOTES_VSEPR], ['SO2', T.vs, NOTES_VSEPR],
]
const sheetItems = SHEET.map(([key, topic, source]) => molMulti(`c4-sh-${key.toLowerCase()}`, key, topic, source, {
  prompt: `${MOLS[key].label}: draw the Lewis structure, then complete the row (valence e⁻, pairs on the central atom, shape, angle, polarity${MOLS[key].noRes ? '' : ', resonance'}).`,
}))

const dots = [
  num('c4-val-se', T.val, 'How many valence electrons does a neutral selenium atom (group 6A) have?', 6, '6 valence electrons', {
    exact: true, source: 'Lewis Structures notes', steps: ['For a main-group atom, valence electrons = the group number.', 'Selenium is in group 6A (below oxygen and sulfur) → 6.'],
  }),
  mcq('c4-val-n', T.val, 'Which Lewis dot symbol is correct for nitrogen?', '5 dots: 3 single electrons and 1 pair', ['5 dots: 1 single electron and 2 pairs', '3 dots, all single', '8 dots arranged as 4 pairs'], 0,
    'Nitrogen is in group 5A, so it has 5 valence electrons. Put one on each of 4 sides first, then pair the fifth: 1 pair + 3 singles.', { source: 'Lewis Structures notes (Lewis dot symbols)' }),
  mcq('c4-val-cl-', T.val, 'How many dots appear in the Lewis symbol of the chloride ion, Cl⁻¹ (drawn in brackets)?', '8 dots (four pairs)', ['7 dots', '1 dot', '0 dots'], 2,
    'Chlorine has 7 valence electrons and GAINS 1 to become Cl⁻¹, so it has 8: a full octet of four pairs, shown inside brackets with the 1− charge.', { source: 'Lewis Structures notes' }),
  num('c4-val-triple', T.val, 'How many electrons are shared in ONE triple bond?', 6, '6 electrons (3 shared pairs)', {
    exact: true, source: 'Lewis Structures notes', steps: ['Each shared pair is 2 electrons.', 'A triple bond is 3 shared pairs: 3 × 2 = 6.'],
  }),
  mcq('c4-val-duet', T.val, 'Which common bonding atom follows the DUET rule (2 valence electrons) instead of the octet rule?', 'hydrogen', ['carbon', 'nitrogen', 'fluorine'], 1,
    'Hydrogen has only the 1s level, which holds 2 electrons, so one bond completes it. That is also why H is always an outside atom.', { source: 'Lewis Structures notes (octet rule)' }),
  mcq('c4-val-group4', T.val, 'Which group of atoms has Lewis dot symbols with four single dots and NO pairs?', 'group 4A (C, Si)', ['group 2A (Be, Mg)', 'group 6A (O, S)', 'group 8A (Ne, Ar)'], 3,
    'Group 4A atoms have 4 valence electrons: one on each of the four sides, with nothing left to pair.', { source: 'Lewis Structures notes' }),
]

const lewisSingles = [
  mcq('c4-lw-short', T.lew, 'After all the electrons are placed, the central atom has fewer than 8. What do the class steps tell you to do?', 'Turn a lone pair from an outside atom into a double (or triple) bond', ['Add extra electrons to the central atom', 'Remove one outside atom', 'Give hydrogen four electrons'], 1,
    'You never add electrons. Step 5 of the class method: if there are not enough electrons to go around, form double or triple bonds by sharing lone pairs.', { source: 'Lewis Structures notes (steps)' }),
  mcq('c4-lw-central', T.lew, 'Which atom can NEVER be the central atom of a Lewis structure?', 'hydrogen', ['carbon', 'nitrogen', 'sulfur'], 2,
    'Hydrogen can form only one bond (it has a duet), so it must be an outside atom. In H₂O, O is central; in NH₃, N is central.', { source: 'Lewis Structures notes' }),
  mcq('c4-lw-charge', T.lew, 'For the ion [PO₄]⁻³, what do you do to the sum of the valence electrons?', 'Add 3 (an anion has gained electrons)', ['Subtract 3', 'Ignore the charge', 'Multiply by 3'], 0,
    'Anions have extra electrons, so ADD the charge: 5 + 4(6) + 3 = 32. Cations lose electrons, so you subtract their charge.', { source: 'Lewis Structures notes (adjust for ions)' }),
  num('c4-lw-flp', T.lew, 'How many lone pairs are on EACH fluorine in the Lewis structure of CF₄?', 3, '3 lone pairs', {
    exact: true, source: 'Lewis Structures notes (CF₄)', steps: ['Each F has one bond (2 e⁻) and needs 6 more to reach an octet.', '6 electrons = 3 lone pairs.'],
  }),
  num('c4-lw-co2lp', T.lew, 'How many lone pairs are on EACH oxygen in CO₂ (O=C=O)?', 2, '2 lone pairs', {
    exact: true, source: 'Lewis Structures notes (CO₂)', steps: ['Each O has a double bond (4 shared electrons).', 'To reach 8 it needs 4 more electrons = 2 lone pairs.'],
  }),
  num('c4-lw-h2olp', T.lew, 'Count ALL the lone pairs in a whole H₂O molecule (both on O and on H).', 2, '2 lone pairs', {
    exact: true, source: 'Lewis Structure WS', steps: ['H₂O has 8 valence electrons; the 2 O–H bonds use 4.', 'The other 4 electrons are 2 lone pairs, both on O (each H has none).'],
  }),
  molMulti('c4-lw-h3o', 'H3O', T.lew, 'Extra practice (a polyatomic cation with a lone pair)', { which: ['ve', 'bp', 'lp', 'shape', 'polar'] }),
  molMulti('c4-lw-cs2', 'CS2', T.lew, 'Extra practice (the sulfur version of CO₂)'),
  molMulti('c4-lw-ccl4', 'CCl4', T.vs, 'Extra practice (the chlorine version of CBr₄)'),
  veNum('c4-lw-ch3cl', 'CH3Cl', T.lew, 'Extra practice (different outside atoms)'),
]

const resonance = [
  mcq('c4-rs-def', T.res, 'Which is the class definition of resonance structures?', 'Molecules that cannot be correctly represented by a single Lewis structure; the actual structure is an average of all the possibilities', ['Molecules whose electrons rapidly switch between two structures', 'Molecules that contain only single bonds', 'Two different molecules with the same formula'], 2,
    'Class definition: a molecule that cannot be correctly represented by one Lewis structure; the real structure is the average of all the possibilities.', { source: 'Lewis Structures notes (resonance)' }),
  mcq('c4-rs-arrow', T.res, 'Which symbol do you put BETWEEN resonance structures?', '↔ (a double-headed arrow)', ['⇌ (equilibrium arrows)', '→ (a reaction arrow)', '= (an equals sign)'], 1,
    'The class says to separate all possible structures with a double-headed arrow. Equilibrium arrows would wrongly suggest the structures interconvert.', { source: 'Lewis Structures notes (resonance)' }),
  num('c4-rs-co3', T.res, 'How many resonance structures does [CO₃]⁻² have?', 3, '3 structures', {
    exact: true, source: 'VSEPR & Polarity notes', steps: ['C is short of an octet after 3 single bonds, so ONE C=O double bond is made.', 'It can be on any of the 3 equivalent oxygens → 3 structures.'],
  }),
  mcq('c4-rs-which', T.res, 'Which of these has resonance?', 'SO₂', ['CF₄', 'NH₃', 'H₂O'], 3,
    'SO₂ needs one S=O double bond, which can go on either O (2 structures). CF₄, NH₃ and H₂O have only single bonds, so there is nothing to move.', { source: 'VSEPR Worksheet' }),
  txt('c4-rs-co2', T.res, 'Does CO₂ have resonance? Answer yes or no.', ['no'], {
    mode: 'name', source: 'Lewis Structures notes (CO₂)', steps: ['CO₂ needs TWO double bonds, and both oxygens take one.', 'There is only one way to draw it (O=C=O), so there is no resonance.'],
  }),
  mcq('c4-rs-why', T.res, 'Why does [NO₃]⁻¹ have resonance?', 'The N=O double bond can be drawn to any of the 3 equivalent oxygens', ['It has a negative charge', 'It has more than three atoms', 'It contains nitrogen'], 0,
    'After 3 single bonds N has only 6 electrons, so ONE double bond is needed. Because 3 oxygens are equivalent, it can go on any of them.', { source: 'Lewis Structures notes ([NO₃]⁻¹)' }),
  mcq('c4-rs-true', T.res, 'Which statement about resonance is TRUE?', 'The real structure is an average of all the resonance structures', ['The molecule flips back and forth between the structures', 'Each structure exists for part of the time', 'The structures differ in where the atoms are placed'], 2,
    'Only the position of the double bond (electrons) differs between resonance forms; the atoms stay put, and the real molecule is the average of all of them.', { source: 'Lewis Structures notes (resonance)' }),
]

const vsepr = [
  mcq('c4-vs-31', T.vs, 'A central atom has 3 bonding pairs and 1 lone pair. What is the shape?', 'trigonal pyramidal', ['trigonal planar', 'tetrahedral', 'bent'], 1,
    'Class chart: (3 bonding, 1 lone) → trigonal pyramidal, 107°, like NH₃.', { source: 'VSEPR chart' }),
  mcq('c4-vs-22', T.vs, 'What is the bond angle for a central atom with 2 bonding pairs and 2 lone pairs?', '104.5°', ['109.5°', '107°', '180°'], 0,
    'Class chart: (2 bonding, 2 lone) → bent, 104.5°, like H₂O.', { source: 'VSEPR chart' }),
  mcq('c4-vs-lp', T.vs, 'Why is the H–O–H bond angle in water smaller than the H–C–H angle in methane?', 'Lone pairs repel more strongly than bonding pairs', ['Oxygen is a larger atom than carbon', 'Water has fewer atoms', 'Hydrogen atoms repel each other more in water'], 3,
    'Both have 4 pairs on the central atom, but water has 2 lone pairs that squeeze the bonds closer: 104.5° vs 109.5°.', { source: 'VSEPR notes (lone pairs reduce angles)' }),
  num('c4-vs-hcn', T.vs, 'How many bonding pairs does the central carbon of HCN have? (The triple bond counts as ONE.)', 2, '2 bonding pairs', {
    exact: true, source: 'VSEPR & Polarity notes (HCN)', steps: ['H–C≡N: C is bonded to H (1 pair) and to N (the triple bond counts as 1 pair).', 'Bonding pairs = 2, lone pairs = 0 → linear, 180°.'],
  }),
  mcq('c4-vs-small', T.vs, 'Which molecule has the SMALLEST bond angle?', 'H₂O', ['CH₄', 'NH₃', 'CO₂'], 2,
    'H₂O is 104.5°, NH₃ is 107°, CH₄ is 109.5° and CO₂ is 180°: more lone pairs on the central atom means a smaller angle.', { source: 'VSEPR chart' }),
  mcq('c4-vs-bent', T.vs, 'Both SO₂ and H₂O are "bent". How do their angles differ?', 'SO₂ is <120° (1 lone pair); H₂O is 104.5° (2 lone pairs)', ['SO₂ is 104.5°; H₂O is <120°', 'Both are exactly 109.5°', 'SO₂ is 180°; H₂O is 104.5°'], 1,
    'The shape name is the same, but the lone-pair count differs: (2,1) is bent <120° and (2,2) is bent 104.5°.', { source: 'VSEPR chart' }),
  mcq('c4-vs-nh3', T.vs, 'Which shape and angle belong to NH₃?', 'trigonal pyramidal, 107°', ['trigonal planar, 120°', 'tetrahedral, 109.5°', 'bent, 104.5°'], 3,
    'N has 3 bonding pairs and 1 lone pair: trigonal pyramidal, 107°. The lone pair is why it is not flat or tetrahedral.', { source: 'VSEPR notes (NH₃)' }),
  multi('c4-vs-chart', T.vs, 'Complete the class VSEPR chart rows (bonding pairs, lone pairs on the central atom).', [
    shapePart('3 bonding, 0 lone: shape', 'trigonal planar'), shapePart('4 bonding, 0 lone: shape', 'tetrahedral'), shapePart('3 bonding, 1 lone: shape', 'trigonal pyramidal'),
    anglePart('4 bonding, 0 lone: angle', 109.5), anglePart('3 bonding, 0 lone: angle', 120), anglePart('2 bonding, 1 lone: angle', '<120'),
  ], {
    source: 'VSEPR chart', answer: 'trigonal planar · tetrahedral · trigonal pyramidal · 109.5° · 120° · <120°',
    steps: ['Chart rows: (3,0) trigonal planar 120°; (4,0) tetrahedral 109.5°; (3,1) trigonal pyramidal 107°; (2,1) bent <120°; (2,2) bent 104.5°; (2,0) linear 180°.', 'Lone pairs repel more strongly, so more lone pairs means a smaller angle.'],
  }),
]

const polarity = [
  mcq('c4-pl-rule', T.pol, 'What is the class rule for deciding that a molecule is polar?', 'Different outside atoms OR lone pair(s) around the central atom', ['Any bond between two different elements', 'The molecule is bent', 'The molecule contains oxygen'], 2,
    'Class rule: POLAR if there are different outside atoms or lone pair(s) on the central atom; otherwise nonpolar.', { source: 'VSEPR & Polarity notes' }),
  mcq('c4-pl-np', T.pol, 'Which of these molecules is NONPOLAR?', 'CBr₄', ['H₂O', 'NH₃', 'HCN'], 0,
    'CBr₄ has all-identical outside atoms and no lone pair on C. H₂O and NH₃ have lone pairs; HCN has different outside atoms.', { source: 'VSEPR & Polarity notes (CBr₄ vs H₂O)' }),
  multi('c4-pl-four', T.pol, 'Polar or nonpolar? Decide each with the class rule.', [
    polarPart('CCl₄', false), polarPart('CH₃Cl', true), polarPart('[H₃O]⁺¹', true), polarPart('CS₂', false),
  ], {
    source: 'Extra practice (class polarity rule)', answer: 'CCl₄ nonpolar · CH₃Cl polar · [H₃O]⁺¹ polar · CS₂ nonpolar',
    steps: ['CCl₄: all outside atoms are Cl and C has no lone pair → nonpolar.', 'CH₃Cl: C has no lone pair but the outside atoms (H and Cl) are different → polar.', '[H₃O]⁺¹: O has one lone pair → polar.', 'CS₂ (S=C=S): same outside atoms and no lone pair on C → nonpolar.'],
  }),
  mcq('c4-pl-ch2cl2', T.pol, 'CH₂Cl₂ has no lone pairs on carbon. Why is it still polar?', 'Its outside atoms are different (H and Cl)', ['Carbon is the central atom', 'It contains chlorine atoms', 'It is tetrahedral'], 3,
    'The class rule has two triggers: lone pairs OR different outside atoms. CH₂Cl₂ has the second one.', { source: 'VSEPR & Polarity notes (class rule)' }),
  mcq('c4-pl-diatomic', T.pol, 'Which diatomic molecule is polar?', 'HF', ['F₂', 'O₂', 'N₂'], 1,
    'HF is made of two DIFFERENT atoms, so it is polar. F₂, O₂ and N₂ contain two identical atoms and are nonpolar.', { source: 'VSEPR & Polarity notes' }),
]

const ionicCovalent = [
  mcq('c4-ic-def', T.ic, 'Which statement describes an IONIC bond?', 'Electrons are transferred from a metal to a nonmetal', ['Two nonmetals share electrons', 'Two metals share electrons', 'Neutral molecules attract each other'], 3,
    'Ionic = transfer of electron(s): the metal becomes a cation and the nonmetal an anion. Covalent = sharing between nonmetals.', { source: 'Ionic Nomenclature – Type I notes' }),
  mcq('c4-ic-pair', T.ic, 'Which pair of elements will form an IONIC compound?', 'Mg and Cl', ['C and O', 'N and H', 'S and O'], 0,
    'Mg is a metal and Cl is a nonmetal (ionic). The other pairs are two nonmetals each, which share electrons (covalent).', { source: 'Ionic Nomenclature – Type I notes' }),
  multi('c4-ic-six', T.ic, 'Ionic or covalent? Answer each with the word ionic or covalent.', [
    { label: 'NaCl', type: 'txt', mode: 'name', accepts: ['ionic'] }, { label: 'CO₂', type: 'txt', mode: 'name', accepts: ['covalent'] }, { label: 'K₂SO₄', type: 'txt', mode: 'name', accepts: ['ionic'] },
    { label: 'SO₃', type: 'txt', mode: 'name', accepts: ['covalent'] }, { label: 'NH₄Cl', type: 'txt', mode: 'name', accepts: ['ionic'] }, { label: 'CaO', type: 'txt', mode: 'name', accepts: ['ionic'] },
  ], {
    source: 'Extra practice (sorting by bond type)', answer: 'NaCl ionic · CO₂ covalent · K₂SO₄ ionic · SO₃ covalent · NH₄Cl ionic · CaO ionic',
    steps: ['Metal + nonmetal (NaCl, CaO) → ionic. Two nonmetals (CO₂, SO₃) → covalent.', 'A polyatomic ion makes it ionic: K₂SO₄ (K + sulfate) and NH₄Cl (ammonium is a cation, so no metal is needed).'],
  }),
  mcq('c4-ic-nh4', T.ic, 'NH₄Cl contains no metal. Is it ionic or covalent?', 'Ionic: NH₄⁺¹ is a polyatomic cation', ['Covalent: it contains only nonmetals', 'Neither: it is an acid', 'Covalent: it has N–H bonds'], 1,
    'NH₄⁺¹ (ammonium) behaves like a metal cation and bonds ionically to Cl⁻¹. The N–H bonds INSIDE the ion are covalent, but the compound is ionic.', { source: 'Type III WS (NH₄Br)' }),
  mcq('c4-ic-reduce', T.ic, 'Which kind of formula must have its subscripts REDUCED to the simplest ratio?', 'an ionic formula such as Ca₂O₂ → CaO', ['a covalent formula such as N₂O₄', 'both ionic and covalent formulas', 'neither kind'], 2,
    'Ionic formulas show the simplest ratio of ions, so reduce them. Covalent subscripts count the real atoms in a molecule, so they never reduce.', { source: 'Ionic Bonding – Type I / Type II notes' }),
]

export const lewisDrill = [...dots, ...sheetItems, ...lewisSingles, ...resonance, ...vsepr, ...polarity, ...ionicCovalent]
