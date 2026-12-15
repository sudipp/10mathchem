// Chapter 4 practice items (drill): polyatomic ions, Type I / II / III, covalent, acids/bases/special cases, naming strategy.
import { multi, num, txt } from '../build.js'
import { f, ionS, ionic, n2fSteps, AN } from './ch4-shared.js'
import { COV_A, COV_B, COV_NOTES_F2N, COV_NOTES_N2F, REVIEW_ROW } from './ch4-specs.js'
import {
  TOPIC as T, mcq, n2f, f2n, n2fPart, f2nPart, answerOf, covF2N, covN2F, covF2NPart, covN2FPart, covName, acidF2N, acidN2F, alkaneF2N, alkaneN2F,
  ionN2FPart, ionF2NPart, ionSteps,
} from './ch4-kit.js'

const specLine = (cat, z, an) => {
  const k = ionic(cat, z, an)
  return `**${k.name} ⇄ ${f(k.formula)}**: ${n2fSteps(k).slice(0, -1).join(' ')}`
}
const SRC1 = 'Ionic Nomenclature – Type I notes'
const SRC1B = 'Ionic Bonding – Type II notes (Type I review)'
const SRC2 = 'Ionic Bonding – Type II notes'
const SRC2WS = 'Type II WS'
const SRC3 = 'Type III WS'
const SRCC = 'Today – Covalent Nomenclature WS'
const SRCCN = 'Covalent Nomenclature notes'

// ---------------------------------------------------------------- polyatomic ions (all 26, both directions)
const GROUPS = [
  ['plus-and-3', ['ammonium', 'phosphate', 'phosphite', 'arsenate']],
  ['minus2', ['carbonate', 'peroxide', 'chromate', 'sulfate', 'dichromate', 'sulfite', 'oxalate']],
  ['minus1-a', ['acetate', 'hypochlorite', 'hydrogen carbonate', 'iodate', 'bromate']],
  ['minus1-b', ['nitrate', 'chlorate', 'nitrite', 'chlorite', 'permanganate']],
  ['minus1-c', ['cyanide', 'perchlorate', 'formate', 'thiocyanate', 'hydroxide']],
]
const polyItems = GROUPS.flatMap(([tag, names]) => {
  const fwd = names.map(ionN2FPart)
  const rev = names.map(ionF2NPart)
  return [
    multi(`c4-pa-f-${tag}`, T.poly, 'Write the FORMULA WITH CHARGE of each polyatomic ion (for example NO₃⁻¹ or NO3-1).', fwd, { source: 'Polyatomic Ion List – Chemistry Honors', steps: ionSteps(names), answer: answerOf(fwd) }),
    multi(`c4-pa-n-${tag}`, T.poly, 'Name each polyatomic ion from the class list.', rev, { source: 'Polyatomic Ion List – Chemistry Honors', steps: ionSteps(names), answer: answerOf(rev) }),
  ]
})
polyItems.push(
  mcq('c4-pa-sulfite', T.poly, 'Which is the formula and charge of the SULFITE ion?', 'SO₃⁻²', ['SO₄⁻²', 'SO₃⁻¹', 'S⁻²'], 2,
    'Sulfite is the -ite ion: one fewer oxygen than sulfate (SO₄⁻²), with the same −2 charge: SO₃⁻².', { source: 'Polyatomic Ion List' }),
  mcq('c4-pa-plus', T.poly, 'Which polyatomic ion has a POSITIVE charge?', 'ammonium', ['hydroxide', 'nitrite', 'acetate'], 0,
    'Ammonium, NH₄⁺¹, is the only positive polyatomic ion on the class list, which is why it is written first like a metal cation.', { source: 'Polyatomic Ion List' }),
  mcq('c4-pa-ide', T.poly, 'Which of these ions ends in -ide but is POLYATOMIC?', 'cyanide, CN⁻¹', ['chloride, Cl⁻¹', 'nitride, N⁻³', 'sulfide, S⁻²'], 3,
    'Cyanide (CN⁻¹) is two atoms with one charge. Hydroxide and peroxide are the other two polyatomic -ide ions. Chloride, nitride and sulfide are single atoms.', { source: 'Polyatomic Ion List' }),
  mcq('c4-pa-nitrite', T.poly, 'How does the NITRITE ion differ from the nitrate ion?', 'It has one fewer oxygen: NO₂⁻¹ vs NO₃⁻¹', ['It has one fewer nitrogen', 'It has a different charge', 'It is a binary -ide ion'], 1,
    '-ate has one more oxygen than -ite and the charge does not change: nitrate NO₃⁻¹, nitrite NO₂⁻¹.', { source: 'Polyatomic Ion List' }),
  mcq('c4-pa-peroxide', T.poly, 'What is the formula and charge of PEROXIDE?', 'O₂⁻²', ['O⁻²', 'OH⁻¹', 'O₂⁻¹'], 0,
    'Peroxide is two oxygens bonded together with a total charge of −2. Oxide is a single O⁻².', { source: 'Polyatomic Ion List' }),
  mcq('c4-pa-clfamily', T.poly, 'Which list shows the chlorine ions from FEWEST to MOST oxygen?', 'hypochlorite, chlorite, chlorate, perchlorate', ['chlorite, hypochlorite, chlorate, perchlorate', 'perchlorate, chlorate, chlorite, hypochlorite', 'hypochlorite, chlorate, chlorite, perchlorate'], 2,
    'ClO⁻¹ hypochlorite (1 O), ClO₂⁻¹ chlorite (2), ClO₃⁻¹ chlorate (3), ClO₄⁻¹ perchlorate (4). All are −1.', { source: 'Polyatomic Ion List' }),
)

// ---------------------------------------------------------------- Type I
const T1WS = [['Li'], ['Ca'], ['Al'], ['Ag'], ['K']]
const T1AN = ['O', 'Cl', 'P', 'S', 'Br', 'N']
const type1 = [
  (() => {
    const specs = [['potassium chloride', 'K', 'Cl'], ['magnesium phosphide', 'Mg', 'P'], ['sodium oxide', 'Na', 'O'], ['aluminum bromide', 'Al', 'Br'], ['silver sulfide', 'Ag', 'S']]
    const parts = specs.map(([l, c, a]) => n2fPart(l, c, 0, a))
    return multi('c4-t1-n2f', T.t1, 'Write the formula for each Type I compound (class notes).', parts, { source: SRC1, steps: specs.map(([, c, a]) => specLine(c, 0, a)), answer: answerOf(parts) })
  })(),
  (() => {
    const specs = [['Al', 'Br'], ['Li', 'N'], ['Zn', 'F'], ['Ca', 'O'], ['Cd', 'P']]
    const parts = specs.map(([c, a]) => f2nPart(f(ionic(c, 0, a).formula), c, 0, a))
    return multi('c4-t1-f2n', T.t1, 'Name each Type I compound (class notes).', parts, { source: SRC1, steps: specs.map(([c, a]) => specLine(c, 0, a)), answer: answerOf(parts) })
  })(),
  (() => {
    const parts = [n2fPart('sodium sulfide (from Na⁺¹ and S⁻²)', 'Na', 0, 'S'), f2nPart('Ca₃N₂', 'Ca', 0, 'N'), n2fPart('magnesium oxide', 'Mg', 0, 'O'), n2fPart('silver nitride', 'Ag', 0, 'N'), f2nPart('Li₂S', 'Li', 0, 'S')]
    return multi('c4-t1-mix', T.t1, 'Type I review: class examples (formulas for the first, third and fourth; names for the other two).', parts, {
      source: `${SRC1} + ${SRC1B}`, answer: answerOf(parts), steps: [specLine('Na', 0, 'S'), specLine('Ca', 0, 'N'), specLine('Mg', 0, 'O'), specLine('Ag', 0, 'N'), specLine('Li', 0, 'S')],
    })
  })(),
  ...T1WS.map(([c]) => {
    const parts = T1AN.map(a => n2fPart(`${ionS(c, ionic(c, 0, 'Cl').c.z)} + ${ionS(a, AN[a][1])}`, c, 0, a))
    return multi(`c4-t1-ws-${c.toLowerCase()}`, T.t1, `Type I Nomenclature WS: write the formula for ${c} with each anion.`, parts, {
      source: 'Type I WS (the class grid)', steps: T1AN.map(a => specLine(c, 0, a)), answer: answerOf(parts),
    })
  }),
  n2f('c4-t1-srf2', T.t1, 'Sr', 0, 'F', { source: 'Extra Type I practice' }),
  f2n('c4-t1-rb2s', T.t1, 'Rb', 0, 'S', { source: 'Extra Type I practice' }),
  f2n('c4-t1-ag3p', T.t1, 'Ag', 0, 'P', { source: 'Extra Type I practice (silver is Type I)' }),
  n2f('c4-t1-cdbr2', T.t1, 'Cd', 0, 'Br', { source: 'Extra Type I practice (cadmium is Type I)' }),
  mcq('c4-t1-caO', T.t1, 'Ca⁺² and O⁻² combine. Which is the correct formula?', 'CaO', ['Ca₂O₂', 'CaO₂', 'Ca₂O'], 3,
    'The charges +2 and −2 cancel, so just write CaO. The raw criss-cross Ca₂O₂ must be reduced.', { source: 'Type I notes (reduce!)' }),
  mcq('c4-t1-zncl2', T.t1, 'What is the correct name of ZnCl₂?', 'zinc chloride', ['zinc(II) chloride', 'zinc dichloride', 'zinc chlorine'], 1,
    'Zinc is a transition metal but a Type I exception (always +2), so no Roman numeral. Ionic names never use prefixes.', { source: 'Type I notes (exceptions)' }),
  mcq('c4-t1-mg3n2', T.t1, 'What is the correct name of Mg₃N₂?', 'magnesium nitride', ['trimagnesium dinitride', 'magnesium nitrate', 'magnesium(II) nitride'], 0,
    'Mg is 2A (Type I) so no numeral and no prefixes; N becomes nitride. "Nitrate" would be NO₃⁻¹, a polyatomic ion.', { source: 'Type I notes' }),
]

// ---------------------------------------------------------------- Type II
const CATS2 = [['Cu', 1], ['Fe', 2], ['Pb', 4]]
const gridLabel = (c, z, a) => `${ionS(c, z)} + ${ionS(a, AN[a][1])}`
const type2Grid = CATS2.flatMap(([c, z]) => [['O', 'Cl', 'P'], ['S', 'Br', 'N']].map((anions, i) => {
  const parts = anions.flatMap(a => [n2fPart(`${gridLabel(c, z, a)}: formula`, c, z, a), f2nPart(`${gridLabel(c, z, a)}: name`, c, z, a)])
  return multi(`c4-t2-ws-${c.toLowerCase()}-${i ? 'b' : 'a'}`, T.t2, `Type II WS: ${ionS(c, z)} with ${anions.map(a => ionS(a, AN[a][1])).join(', ')}: write each formula and each name.`, parts, {
    source: `${SRC2WS} (the class grid; the printed key has typos, see the teacher-materials section)`, steps: anions.map(a => specLine(c, z, a)), answer: answerOf(parts),
  })
}))
const revPart = r => (r.ion ? f2nPart(`${f(ionic(...r.ion).formula)}`, ...r.ion) : covF2NPart(`${f(covName(r.cov).formula)}`, r.cov))
const revSteps = r => (r.ion ? specLine(...r.ion) : `**${f(covName(r.cov).formula)} = ${covName(r.cov).name}**: two nonmetals → prefixes. ${covName(r.cov).steps.slice(1, 3).join(' ')}`)
const reviewItems = [REVIEW_ROW.slice(0, 4), REVIEW_ROW.slice(4)].map((row, i) => {
  const parts = row.map(revPart)
  return multi(`c4-t2-review-${i ? 'b' : 'a'}`, T.t2, 'Covalent & Type I review: name each compound (decide Type I or covalent first).', parts, { source: `${SRC2WS} (Covalent & Type I Review)`, steps: row.map(revSteps), answer: answerOf(parts) })
})
const type2 = [
  ...type2Grid,
  ...reviewItems,
  n2f('c4-t2-fes', T.t2, 'Fe', 3, 'S', { source: SRC2 }),
  n2f('c4-t2-mn4n', T.t2, 'Mn', 4, 'N', { source: SRC2 }),
  n2f('c4-t2-cuo', T.t2, 'Cu', 2, 'O', { source: SRC2 }),
  n2f('c4-t2-pbp', T.t2, 'Pb', 2, 'P', { source: SRC2 }),
  (() => {
    const specs = [['Cr', 3, 'Cl'], ['Zn', 0, 'P'], ['Au', 1, 'O'], ['Pt', 3, 'Br']]
    const parts = specs.map(([c, z, a]) => f2nPart(f(ionic(c, z, a).formula), c, z, a))
    return multi('c4-t2-f2n', T.t2, 'Name each compound (class notes). One of them is NOT a Type II metal.', parts, { source: SRC2, steps: specs.map(s => specLine(...s)), answer: answerOf(parts) })
  })(),
  f2n('c4-t2-fecl3', T.t2, 'Fe', 3, 'Cl', { source: 'Extra Type II practice' }),
  n2f('c4-t2-sns2', T.t2, 'Sn', 4, 'S', { source: 'Extra Type II practice (reduce!)' }),
  n2f('c4-t2-aucl3', T.t2, 'Au', 3, 'Cl', { source: 'Extra Type II practice' }),
  n2f('c4-t2-hgo', T.t2, 'Hg', 2, 'O', { source: 'Extra Type II practice' }),
  f2n('c4-t2-co2o3', T.t2, 'Co', 3, 'O', { source: 'Extra Type II practice' }),
  f2n('c4-t2-ni3n2', T.t2, 'Ni', 2, 'N', { source: 'Extra Type II practice' }),
  num('c4-t2-cr', T.t2, 'In Cr₂O₃, what is the charge on each chromium ion (the Roman numeral)?', 3, '+3, so chromium(III) oxide', {
    exact: true, source: 'Extra Type II practice (find the charge from the anion)', steps: ['3 oxide ions: 3 × (−2) = −6.', '2 chromium ions must total +6, so each is +6 ÷ 2 = +3 → chromium(III) oxide.'],
  }),
  mcq('c4-t2-old', T.t2, 'Which compound is called FERRIC oxide in the old system?', 'iron(III) oxide, Fe₂O₃', ['iron(II) oxide, FeO', 'iron(II) oxide, Fe₂O₃', 'iron oxide, FeO₂'], 0,
    'Old system: -ic is the higher charge, so ferric = iron(III), which with O⁻² gives Fe₂O₃. Ferrous (iron(II)) oxide is FeO.', { source: 'Type II notes (old names)' }),
  txt('c4-t2-cuprous', T.t2, 'Give the OLD-system name for the copper(I) ion (the -ous / -ic name).', ['cuprous'], {
    mode: 'name', source: 'Type II notes (old names)', steps: ['Old names: copper(I) = cuprous (lower charge, -ous); copper(II) = cupric (higher charge, -ic).'],
  }),
  mcq('c4-t2-needs', T.t2, 'Which of these metals needs a Roman numeral in its name?', 'Pb (lead)', ['Zn (zinc)', 'Ag (silver)', 'Al (aluminum)'], 1,
    'Lead has more than one charge (+2, +4) even though it is not a transition metal. Zn, Ag and Al have only one charge each.', { source: 'Type II notes (which metals)' }),
  mcq('c4-t2-exception', T.t2, 'Which of these is a transition metal that does NOT need a Roman numeral?', 'Zn (zinc)', ['Fe (iron)', 'Cu (copper)', 'Mn (manganese)'], 2,
    'Zn, Cd and Ag are transition metals with only one charge, so they behave as Type I. Fe, Cu and Mn are Type II.', { source: 'Nomenclature flowchart (exceptions)' }),
  mcq('c4-t2-typo', T.t2, 'The printed Type II key lists copper(I) phosphide as "Cu₂P". Why is that wrong?', '2 × (+1) + (−3) = −1, so it is not neutral; the correct formula is Cu₃P', ['Copper cannot form a phosphide', 'The formula should be reduced to CuP', 'The numeral should be (II)'], 3,
    'Cu⁺¹ and P⁻³ criss-cross to Cu₃P: 3 × (+1) + (−3) = 0. The key has a typo; follow the rule.', { source: 'Type II WS key (typo)' }),
  mcq('c4-t2-fe3p2', T.t2, 'What is the correct name of Fe₃P₂? (The printed key says "iron(II) chloride".)', 'iron(II) phosphide', ['iron(III) phosphide', 'iron(II) chloride', 'triiron diphosphide'], 0,
    'The anion is P (phosphide), not chloride. 2 P⁻³ = −6 shared by 3 Fe → +2 each: iron(II) phosphide.', { source: 'Type II WS key (typo)' }),
]

// ---------------------------------------------------------------- Type III chart (every row of the class WS)
const t3 = (id, dir, cat, z, an, o = {}) => (dir === 'n2f' ? n2f(id, T.t3, cat, z, an, { source: SRC3, ...o }) : f2n(id, T.t3, cat, z, an, { source: SRC3, ...o }))
const type3 = [
  t3('c4-t3-kco3', 'n2f', 'K', 0, 'CO3'), t3('c4-t3-sn3po42', 'f2n', 'Sn', 2, 'PO4'), t3('c4-t3-fe-clo3', 'n2f', 'Fe', 3, 'ClO3'),
  t3('c4-t3-pb-no3', 'n2f', 'Pb', 4, 'NO3'), t3('c4-t3-auac', 'n2f', 'Au', 1, 'C2H3O2'), t3('c4-t3-naac', 'f2n', 'Na', 0, 'C2H3O2'),
  t3('c4-t3-nh4br', 'f2n', 'NH4', 0, 'Br'), t3('c4-t3-bacn', 'n2f', 'Ba', 0, 'CN'), t3('c4-t3-pboxalate', 'f2n', 'Pb', 2, 'C2O4'),
  t3('c4-t3-camno4', 'n2f', 'Ca', 0, 'MnO4'), t3('c4-t3-crpo4', 'f2n', 'Cr', 3, 'PO4'), t3('c4-t3-ni2so3', 'f2n', 'Ni', 1, 'SO3'),
  t3('c4-t3-mn-no2', 'n2f', 'Mn', 5, 'NO2'), t3('c4-t3-mgclo4', 'n2f', 'Mg', 0, 'ClO4'),
  n2f('c4-t3-caac', T.t3, 'Ca', 0, 'C2H3O2', { source: 'Extra Type III practice' }),
  f2n('c4-t3-nh4co3', T.t3, 'NH4', 0, 'CO3', { source: 'Extra Type III practice (ammonium needs parentheses)' }),
  f2n('c4-t3-cuno3', T.t3, 'Cu', 2, 'NO3', { source: 'Extra Type III practice' }),
  n2f('c4-t3-k2cr2o7', T.t3, 'K', 0, 'Cr2O7', { source: 'Extra Type III practice' }),
  f2n('c4-t3-mghco3', T.t3, 'Mg', 0, 'HCO3', { source: 'Extra Type III practice' }),
  mcq('c4-t3-canO3', T.t3, 'Which is the correct formula for calcium nitrate?', 'Ca(NO₃)₂', ['CaNO₃', 'Ca₂NO₃', 'CaN₂O₆'], 1,
    'Ca⁺² needs two NO₃⁻¹. More than one polyatomic ion means parentheses, and you never change the subscripts inside the ion.', { source: 'Type III notes (parentheses)' }),
  mcq('c4-t3-paren', T.t3, 'Which formula for sodium acetate follows the class rule about parentheses?', 'NaC₂H₃O₂', ['Na(C₂H₃O₂)₂', 'Na₂(C₂H₃O₂)', 'Na₂C₂H₃O₂'], 2,
    'Na⁺¹ and C₂H₃O₂⁻¹ cancel, so only ONE acetate is needed. Parentheses are used only when more than one polyatomic ion is needed.', { source: 'Type III WS (NaC₂H₃O₂)' }),
  num('c4-t3-sn', T.t3, 'In Sn₃(PO₄)₂, what is the charge on each tin ion (the Roman numeral)?', 2, '+2, so tin(II) phosphate', {
    exact: true, source: SRC3, steps: ['2 phosphates: 2 × (−3) = −6.', '3 tin ions must total +6, so each is +6 ÷ 3 = +2 → tin(II) phosphate.'],
  }),
  f2n('c4-t3-fe-no3', T.t3, 'Fe', 3, 'NO3', { source: 'Extra Type III practice (Type II metal + polyatomic)' }),
]

// ---------------------------------------------------------------- covalent
const chunk = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n))
const covParts = []
chunk(COV_A, 5).forEach((rows, i) => {
  const parts = rows.map((s, j) => covF2NPart(`${i * 5 + j + 1}. ${f(covName(s).formula)}`, s))
  covParts.push(multi(`c4-cv-a${i + 1}`, T.cov, `Covalent Nomenclature WS Part A, #${i * 5 + 1}–${i * 5 + 5}: name each compound.`, parts, {
    source: `${SRCC}, Part A`, answer: answerOf(parts), steps: rows.map((s, j) => `**${i * 5 + j + 1}. ${f(covName(s).formula)} = ${covName(s).name}**: ${covName(s).steps.slice(1, 3).join(' ')}${covName(s).note ? ` Note: ${covName(s).note}` : ''}`),
  }))
})
chunk(COV_B, 5).forEach((rows, i) => {
  const parts = rows.map((s, j) => covN2FPart(`${i * 5 + j + 1}. ${covName(s).given}`, s))
  covParts.push(multi(`c4-cv-b${i + 1}`, T.cov, `Covalent Nomenclature WS Part B, #${i * 5 + 1}–${i * 5 + 5}: write the formula for each compound (follow the name exactly).`, parts, {
    source: `${SRCC}, Part B`, answer: answerOf(parts), steps: rows.map((s, j) => `**${i * 5 + j + 1}. ${covName(s).given} = ${f(covName(s).formula)}**: prefixes become subscripts, no prefix on the first element means 1, do not reduce.${covName(s).note ? ` Note: ${covName(s).note}` : ''}`),
  }))
})
const covNotes = [
  (() => {
    const parts = COV_NOTES_F2N.map(s => covF2NPart(f(covName(s).formula), s))
    return multi('c4-cv-notes-f2n', T.cov, 'Class notes, formula → name: name each compound.', parts, { source: SRCCN, answer: answerOf(parts), steps: COV_NOTES_F2N.map(s => `**${f(covName(s).formula)} = ${covName(s).name}**: ${covName(s).steps.slice(1, 3).join(' ')}`) })
  })(),
  (() => {
    const parts = COV_NOTES_N2F.map(s => covN2FPart(covName(s).given, s))
    return multi('c4-cv-notes-n2f', T.cov, 'Class notes, name → formula: write each formula.', parts, { source: SRCCN, answer: answerOf(parts), steps: COV_NOTES_N2F.map(s => `**${covName(s).given} = ${f(covName(s).formula)}**: prefixes become subscripts; no prefix on the first element means 1.${covName(s).note ? ` Note: ${covName(s).note}` : ''}`) })
  })(),
]
const covExtra = [
  covN2F('c4-cv-sf6', ['S', 1, 'F', 6, { given: 'sulfur hexafluoride' }], { source: 'Extra covalent practice' }),
  covN2F('c4-cv-cl2o7', ['Cl', 2, 'O', 7, { given: 'dichlorine heptoxide' }], { source: 'Extra covalent practice' }),
  covF2N('c4-cv-cl2o', ['Cl', 2, 'O', 1], { source: 'Extra covalent practice (mono- on the SECOND element)' }),
  covF2N('c4-cv-n2s5', ['N', 2, 'S', 5], { source: 'Extra covalent practice' }),
  covN2F('c4-cv-b2o3', ['B', 2, 'O', 3, { given: 'diboron trioxide' }], { source: 'Extra covalent practice' }),
  mcq('c4-cv-hepta', T.cov, 'Which prefix means 7?', 'hepta-', ['hexa-', 'octa-', 'penta-'], 0,
    'mono 1, di 2, tri 3, tetra 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10.', { source: 'Covalent Nomenclature notes (prefixes)' }),
  mcq('c4-cv-co', T.cov, 'Which is the correct name for CO?', 'carbon monoxide', ['monocarbon monoxide', 'carbon oxide', 'carbon(II) oxide'], 2,
    'Never use mono- on the FIRST element, but DO use it on the second (monoxide). Covalent names use prefixes, not Roman numerals.', { source: 'Covalent Nomenclature WS #1' }),
  mcq('c4-cv-n2o5', T.cov, 'Which is the correct name for N₂O₅?', 'dinitrogen pentoxide', ['nitrogen pentoxide', 'dinitrogen oxide', 'nitrogen(V) oxide'], 3,
    'Two nitrogens → dinitrogen (di- is needed because the subscript is 2). Five oxygens → pent(a) + oxide = pentoxide.', { source: 'Covalent Nomenclature notes' }),
  mcq('c4-cv-reduce', T.cov, 'Why can N₂O₄ NOT be rewritten as NO₂?', 'Covalent subscripts show the actual atoms in one molecule, so they are never reduced', ['N₂O₄ is an ionic compound', 'NO₂ has the wrong charge', 'Subscripts must be even numbers'], 1,
    'N₂O₄ (dinitrogen tetroxide) and NO₂ (nitrogen dioxide) are different molecules. Only ionic formulas are reduced.', { source: 'Covalent Nomenclature notes' }),
  txt('c4-cv-root', T.cov, 'What root is used for phosphorus when it is the SECOND element (phosph-ide)? Type the root.', ['phosph'], {
    mode: 'name', source: 'Covalent Nomenclature notes (roots)', steps: ['The class root list: hydr-, bor-, carb-, nitr-, ox-, fluor-, silic-, chlor-, sulf-, selen-, arsen-, phosph-, brom-, iod-.', 'Phosphorus → phosph- → phosphide.'],
  }),
]

// ---------------------------------------------------------------- acids, bases, diatomics, alkanes
const AC = 'Nomenclature Flow Chart (acids)'
const acids = [
  acidF2N('c4-ac-hcl', 'Cl', { source: AC }), acidF2N('c4-ac-h2s', 'S', { source: AC }), acidF2N('c4-ac-hno3', 'nitrate', { source: AC }), acidF2N('c4-ac-hno2', 'nitrite', { source: AC }),
  acidF2N('c4-ac-h2so4', 'sulfate', { source: AC }), acidF2N('c4-ac-h3po4', 'phosphate', { source: AC }), acidF2N('c4-ac-hc2h3o2', 'acetate', { source: AC }), acidF2N('c4-ac-h2co3', 'carbonate', { source: AC }),
  acidN2F('c4-ac-hf', 'F', { source: AC }), acidN2F('c4-ac-h2so3', 'sulfite', { source: AC }), acidN2F('c4-ac-hclo4', 'perchlorate', { source: AC }), acidN2F('c4-ac-hbr', 'Br', { source: AC }), acidN2F('c4-ac-hclo3', 'chlorate', { source: AC }),
  f2n('c4-bs-naoh', T.acid, 'Na', 0, 'OH', { prompt: 'Name this base: NaOH', source: 'Nomenclature Flow Chart (bases)' }),
  f2n('c4-bs-caoh2', T.acid, 'Ca', 0, 'OH', { prompt: 'Name this base: Ca(OH)₂', source: 'Nomenclature Flow Chart (bases)' }),
  n2f('c4-bs-feoh3', T.acid, 'Fe', 3, 'OH', { source: 'Nomenclature Flow Chart (bases, Type II metal)' }),
  n2f('c4-bs-koh', T.acid, 'K', 0, 'OH', { source: 'Nomenclature Flow Chart (bases)' }),
  txt('c4-dia-cl2', T.acid, 'Write the formula for chlorine as an element (chlorine gas).', ['Cl2'], {
    mode: 'formula', answer: 'Cl₂', source: 'Nomenclature Flow Chart (diatomic "Lucky 7")', steps: ['Chlorine is one of the Lucky 7 elements that travel in pairs: H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂.', 'The element as a gas is written as a pair: Cl₂.'],
  }),
  txt('c4-dia-br2', T.acid, 'Write the formula for bromine as an element.', ['Br2'], {
    mode: 'formula', answer: 'Br₂', source: 'Nomenclature Flow Chart (diatomic "Lucky 7")', steps: ['Br is in the "Lucky 7" (the BrINClHOF twins): it is written as a pair.', 'Bromine as an element: Br₂.'],
  }),
  mcq('c4-dia-not', T.acid, 'Which of these elements is NOT diatomic?', 'neon', ['nitrogen', 'oxygen', 'iodine'], 1,
    'The diatomic elements are H, N, O, F, Cl, Br, I. Neon is a noble gas that exists as single atoms, Ne.', { source: 'Nomenclature Flow Chart (diatomic)' }),
  mcq('c4-dia-list', T.acid, 'Which list contains all seven diatomic elements (the "Lucky 7")?', 'H, N, O, F, Cl, Br, I', ['H, N, O, F, Cl, Br, S', 'He, N, O, F, Cl, Br, I', 'H, C, N, O, F, Cl, I'], 3,
    'The Lucky 7 spell Br-I-N-Cl-H-O-F: bromine, iodine, nitrogen, chlorine, hydrogen, oxygen, fluorine.', { source: 'Nomenclature Flow Chart (diatomic)' }),
  mcq('c4-dia-name', T.acid, 'What is the name of N₂?', 'nitrogen', ['dinitrogen', 'nitride', 'nitrogen(0)'], 2,
    'A diatomic element is not a compound: its name is just the element name, nitrogen. No prefixes and no -ide.', { source: 'Nomenclature Flow Chart (diatomic)' }),
  alkaneF2N('c4-hc-c3h8', 3, { source: 'Nomenclature Flow Chart (hydrocarbons; the propane example)' }), alkaneF2N('c4-hc-ch4', 1, { source: 'Nomenclature Flow Chart (hydrocarbons)' }), alkaneF2N('c4-hc-c6h14', 6, { source: 'Nomenclature Flow Chart (hydrocarbons)' }),
  alkaneN2F('c4-hc-butane', 4, { source: 'Nomenclature Flow Chart (hydrocarbons)' }), alkaneN2F('c4-hc-octane', 8, { source: 'Nomenclature Flow Chart (hydrocarbons)' }), alkaneN2F('c4-hc-decane', 10, { source: 'Nomenclature Flow Chart (hydrocarbons)' }),
  num('c4-hc-heptane', T.acid, 'How many hydrogen atoms are in one molecule of heptane?', 16, '16 (heptane is C₇H₁₆)', {
    exact: true, source: 'Nomenclature Flow Chart (hydrocarbons)', steps: ['Hept- means 7 carbons; -ane means an alkane (single bonds).', 'Alkane formula CₙH₂ₙ₊₂: H = 2 × 7 + 2 = 16.'],
  }),
  mcq('c4-ac-hydro', T.acid, 'Which acids use the prefix hydro- in their names?', 'only acids made of H + ONE nonmetal (like HCl)', ['only acids whose ion ends in -ate', 'every acid', 'only acids whose ion ends in -ite'], 0,
    'Binary acids are hydro-…-ic acid (hydrochloric acid). Ternary acids, with a polyatomic ion, never use hydro-: H₂SO₄ is sulfuric acid.', { source: 'Nomenclature Flow Chart (acids)' }),
  mcq('c4-ac-ite', T.acid, 'The polyatomic ion in an acid ends in -ite. How is the acid named?', '-ous acid (for example nitrous acid)', ['-ic acid', 'hydro-…-ic acid', '-ide acid'], 2,
    '-ate → -ic and -ite → -ous. Nitrite NO₂⁻¹ gives HNO₂, nitrous acid.', { source: 'Nomenclature Flow Chart (acids)' }),
]

// ---------------------------------------------------------------- naming strategy: classify, then name
const NS_CHOICES = ['Type I (binary ionic, no numeral)', 'Type II (binary ionic, Roman numeral)', 'Type III (ionic with a polyatomic ion)', 'covalent (prefixes)']
const ns = (id, formula, rightIdx, why, pos) => {
  const wrongs = NS_CHOICES.filter((_, i) => i !== rightIdx)
  return mcq(id, T.strat, `Which naming system do you use for ${formula}?`, NS_CHOICES[rightIdx], wrongs, pos, why, { source: 'Nomenclature Flow Chart (classify first)' })
}
const strategy = [
  ns('c4-ns-al2o3', 'Al₂O₃', 0, 'Al is in group 3A, a Type I metal with only one charge, bonded to a single nonmetal: aluminum oxide, no numeral.', 0),
  ns('c4-ns-fes', 'FeS', 1, 'Iron is a Type II metal, so the name needs a Roman numeral from the charge: iron(II) sulfide.', 1),
  ns('c4-ns-caco3', 'CaCO₃', 2, 'CO₃ is the polyatomic carbonate ion, so this is Type III: calcium carbonate (Ca is Type I, no numeral).', 3),
  ns('c4-ns-ncl3', 'NCl₃', 3, 'Two nonmetals means covalent: nitrogen trichloride. No metal, no Roman numeral.', 2),
  ns('c4-ns-znbr2', 'ZnBr₂', 0, 'Zinc is a transition metal but a Type I exception (always +2): zinc bromide with no Roman numeral.', 2),
  ns('c4-ns-pbo2', 'PbO₂', 1, 'Lead is not a transition metal but is Type II: lead(IV) oxide. Its numeral comes from 2 × (−2) = −4.', 0),
  ns('c4-ns-nh4cl', 'NH₄Cl', 2, 'NH₄ is the polyatomic ammonium ion (a cation), so this is ionic Type III: ammonium chloride.', 1),
  mcq('c4-ns-hbr', T.strat, 'HBr dissolved in water starts with H and has one nonmetal. How is it named?', 'hydrobromic acid', ['hydrogen bromate', 'bromic acid', 'hydrogen bromide(IV)'], 3,
    'H + ONE nonmetal is a binary acid: hydro- + brom + -ic + acid.', { source: 'Nomenclature Flow Chart (classify first)' }),
  f2n('c4-ns-na2so3', T.strat, 'Na', 0, 'SO3', { source: 'Mixed naming' }),
  f2n('c4-ns-fe2o3', T.strat, 'Fe', 3, 'O', { source: 'Nomenclature Flow Chart (Fe₂O₃ type)' }),
  f2n('c4-ns-mgno2', T.strat, 'Mg', 0, 'NO2', { source: 'Mixed naming' }),
  f2n('c4-ns-cucl2', T.strat, 'Cu', 2, 'Cl', { source: 'Mixed naming' }),
  f2n('c4-ns-baso4', T.strat, 'Ba', 0, 'SO4', { source: 'Mixed naming' }),
  f2n('c4-ns-croh3', T.strat, 'Cr', 3, 'OH', { prompt: 'Name this compound: Cr(OH)₃ (a base).', source: 'Mixed naming' }),
  f2n('c4-ns-lif', T.strat, 'Li', 0, 'F', { source: 'Mixed naming' }),
  n2f('c4-ns-znno32', T.strat, 'Zn', 0, 'NO3', { source: 'Mixed naming (zinc: Type I, no numeral)' }),
  n2f('c4-ns-cu2s', T.strat, 'Cu', 1, 'S', { source: 'Mixed naming' }),
  n2f('c4-ns-pbso4', T.strat, 'Pb', 2, 'SO4', { source: 'Mixed naming' }),
  n2f('c4-ns-agno3', T.strat, 'Ag', 0, 'NO3', { source: 'Mixed naming (silver: Type I)' }),
  covN2F('c4-ns-p2f4', ['P', 2, 'F', 4, { given: 'diphosphorus tetrafluoride' }], { topic: T.strat, source: 'Mixed naming (covalent)' }),
]

export const namingDrill = [...polyItems, ...type1, ...type2, ...type3, ...covParts, ...covNotes, ...covExtra, ...acids, ...strategy]
