// Chapter 4 notes, part 2: naming strategy, ion charges, criss-cross, Type I / II / III, the 26 polyatomic ions.
import { p, list, table, rule, trap, tip, steps, example, section } from '../build.js'
import { f, chg, ionS, POLY, T1, ionic, n2fSteps, f2nSteps } from './ch4-shared.js'

const sg = n => `${n < 0 ? '−' : '+'}${Math.abs(n)}`
const polyIon = (fm, z) => `(${f(fm)})${chg(z)}`
const catS = k => (k.c.poly ? polyIon(k.c.sym, k.c.z) : ionS(k.c.sym, k.c.z))
const anS = k => (k.a.poly ? polyIon(k.a.sym, k.a.z) : ionS(k.a.sym, k.a.z))
// the raw criss-cross, showing every subscript of 1 so the swap is visible
const crossStr = k => {
  const cs = k.c.poly && Math.abs(k.a.z) > 1 ? `(${f(k.c.sym)})` : f(k.c.sym)
  const as = k.a.poly && k.c.z > 1 ? `(${f(k.a.sym)})` : f(k.a.sym)
  return `${cs}${f(String(Math.abs(k.a.z)))}${as}${f(String(k.c.z))}`
}
const exN2F = (name, cat, z, an) => {
  const k = ionic(cat, z, an)
  return example(`Write the formula for ${name}.`, n2fSteps(k), f(k.formula))
}
const exF2N = (cat, z, an) => {
  const k = ionic(cat, z, an)
  return example(`Name the compound ${f(k.formula)}.`, f2nSteps(k), k.name)
}
const cell = k => `${f(k.formula)} · ${k.name}`

const CROSS_DEMOS = [['Na', 0, 'Cl'], ['Mg', 0, 'Cl'], ['Na', 0, 'S'], ['Ca', 0, 'O'], ['Al', 0, 'O'], ['Ca', 0, 'N'], ['Zn', 0, 'P'], ['Fe', 3, 'S'], ['Pb', 4, 'S'], ['Pb', 4, 'O'], ['Cu', 1, 'O'], ['Fe', 2, 'P'], ['Ca', 0, 'NO3'], ['Al', 0, 'SO4']]

const TYPE1_ANIONS = ['O', 'Cl', 'P', 'S', 'Br', 'N']
const T1_ANION_HEAD = ['Cation', 'O⁻²', 'Cl⁻¹', 'P⁻³', 'S⁻²', 'Br⁻¹', 'N⁻³']

export const sections2 = [
  section('c4-naming-strategy', 'Name any compound: classify FIRST', 1, [
    p('Almost every naming mistake is a **classification** mistake, not a spelling mistake: the student used prefixes on an ionic compound, or forgot the Roman numeral on iron. Before you write anything, run the formula (or the name) through the questions below. They follow the class Nomenclature Flowchart.'),
    steps('Formula → name: classification routine', [
      '**One element written as a pair?** (H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂) → it is a diatomic molecule: the name is just the element ("nitrogen"). No prefixes, no endings.',
      '**Only C and H?** (CₙH₂ₙ₊₂) → hydrocarbon (alkane): meth-, eth-, prop-, but-, pent-, hex-, hept-, oct-, non-, dec- + **-ane** (CH₄ methane).',
      '**Does the formula START with H** (and it is not H₂O)? → it is an **acid**. H + one nonmetal → hydro-…-ic acid. H + a polyatomic ion → -ate → -ic acid, -ite → -ous acid (no hydro-).',
      '**Is the first element a metal (or NH₄⁺¹)?** If NOT, there are two nonmetals → **covalent**: prefixes, no charges (CCl₄ carbon tetrachloride).',
      'Yes, a metal: **does it have a polyatomic ion** (3 or more elements, or OH, CN, NO₃…)? Yes → **Type III** (metal + OH is a base: metal hydroxide).',
      'No polyatomic ion, so it is **binary ionic**. Is the metal from 1A, 2A, 3A (Al), or Ag, Zn, Cd? Yes → **Type I** (no Roman numeral). No → **Type II** (find the charge from the anion and write the Roman numeral).',
      'Write the cation name first, then the anion: -ide for a single nonmetal, the ion\'s own name for a polyatomic ion.',
    ]),
    table('Clue → naming system', ['Clue', 'System', 'Pattern', 'Example'], [
      ['One element written as a pair', 'diatomic ("Lucky 7")', 'name of the element', 'N₂ → nitrogen'],
      ['Only C and H', 'hydrocarbon (alkane)', 'carbon-count prefix + -ane', 'C₃H₈ → propane'],
      ['H first + one nonmetal', 'binary acid', 'hydro- + root + -ic acid', 'H₂S → hydrosulfuric acid'],
      ['H first + polyatomic ion', 'ternary acid', '-ate → -ic acid, -ite → -ous acid', 'H₂SO₄ → sulfuric acid'],
      ['Two nonmetals', 'covalent (molecular)', 'prefix + element, prefix + root + -ide', 'N₂O₅ → dinitrogen pentoxide'],
      ['1A / 2A / Al / Ag / Zn / Cd + nonmetal', 'Type I', 'metal name + root + -ide', 'Ca₃N₂ → calcium nitride'],
      ['Any other metal + nonmetal', 'Type II', 'metal(Roman numeral) + root + -ide', 'Fe₂O₃ → iron(III) oxide'],
      ['Metal or NH₄ + polyatomic ion', 'Type III', 'metal (numeral if Type II) + ion name', 'Mg(NO₃)₂ → magnesium nitrate'],
      ['Metal + OH', 'base (a Type I/II/III hydroxide)', 'metal hydroxide', 'NaOH → sodium hydroxide'],
    ]),
    steps('Name → formula: read the name for clues', [
      'Ends in "acid"? → write H first, then the anion; use the ion charge to find the number of H.',
      'Has prefixes (mono, di, tri…) and two nonmetals? → covalent: turn every prefix into a subscript; do not reduce.',
      'Has a Roman numeral? → the numeral is the cation charge (Type II). Use it to criss-cross.',
      'Contains a polyatomic ion name (ammonium, hydroxide, cyanide, nitrate, sulfite…)? → Type III: look up the ion\'s formula and charge in the list; parentheses only if you need more than one.',
      'Metal + "-ide" with no numeral? → Type I binary: criss-cross and reduce.',
      'A bare element name for a gas (nitrogen, oxygen, chlorine…)? → write the diatomic pair.',
      'Ends in "-ane"? → alkane: CₙH₂ₙ₊₂.',
    ]),
    trap([
      'Using prefixes in an ionic name (NaCl is "sodium chloride", never "sodium monochloride") or a Roman numeral in a covalent name.',
      'Forgetting the Roman numeral on a Type II metal, or adding one to a Type I metal (zinc, silver and cadmium NEVER get one).',
      'Treating NH₄Br as covalent because it has no metal: ammonium is the cation, so it is ionic (Type III).',
      'Calling H₂O an acid or "dihydrogen monoxide": it is water. HCl (in water) is hydrochloric acid.',
      'Reducing the subscripts of a covalent formula (N₂O₄ is not NO₂), or NOT reducing an ionic one (Ca₂O₂ must be CaO).',
    ]),
    tip('Ten-second test: (1) pair? (2) C and H only? (3) starts with H? (4) metal first? (5) any polyatomic ion? (6) Type I or II? Say the answers aloud before you write a single letter of the name.'),
  ]),

  section('c4-ion-charges', 'Ion charges, and sorting Type I vs Type II metals', 1, [
    p('Every ionic formula and name depends on the charges of the ions. The periodic table tells you the charge of most of them. The metals fall into two groups: **Type I** metals have only ONE possible charge (so no Roman numeral); **Type II** metals can have more than one (so the Roman numeral is required).'),
    table('Ion charges from the periodic table', ['Where', 'Charge', 'Ions (the ones you will use)', 'Name rule'], [
      ['Group 1A', '+1', 'Li⁺¹, Na⁺¹, K⁺¹, Rb⁺¹, Cs⁺¹', 'element name (lithium, sodium…)'],
      ['Group 2A', '+2', 'Be⁺², Mg⁺², Ca⁺², Sr⁺², Ba⁺²', 'element name'],
      ['Group 3A', '+3', 'Al⁺³ (the only one you will see)', 'aluminum'],
      ['Type I exceptions', '+1 / +2 / +2', 'Ag⁺¹, Zn⁺², Cd⁺²', 'silver, zinc, cadmium: NO numeral'],
      ['Group 5A nonmetals', '−3', 'N⁻³, P⁻³', 'nitride, phosphide'],
      ['Group 6A nonmetals', '−2', 'O⁻², S⁻², (Se⁻²)', 'oxide, sulfide'],
      ['Group 7A nonmetals', '−1', 'F⁻¹, Cl⁻¹, Br⁻¹, I⁻¹', 'fluoride, chloride, bromide, iodide'],
    ], 'A nonmetal anion has the charge that gives it 8 valence electrons: 8 − (group number): 5A gains 3, 6A gains 2, 7A gains 1. The anion name is the root of the element + -ide.'),
    table('Sorting the metals', ['', 'Metals', 'Roman numeral?'], [
      ['TYPE I (one charge)', 'Group 1A: Li, Na, K, Rb, Cs · Group 2A: Be, Mg, Ca, Sr, Ba · Group 3A: Al · PLUS Ag, Zn, Cd', 'NO'],
      ['TYPE II (more than one charge)', 'Fe, Cu, Pb, Sn, Mn, Cr, Au, Pt, Ni, Co, Hg and every other metal not listed under Type I', 'YES'],
    ]),
    table('Common Type II charges and old names', ['Metal', 'Charges', 'Stock name', 'Old name (-ous lower, -ic higher)'], [
      ['Iron', '+2, +3', 'iron(II), iron(III)', 'ferrous, ferric'],
      ['Copper', '+1, +2', 'copper(I), copper(II)', 'cuprous, cupric'],
      ['Tin', '+2, +4', 'tin(II), tin(IV)', 'stannous, stannic'],
      ['Lead', '+2, +4', 'lead(II), lead(IV)', '(plumbous, plumbic: not needed)'],
      ['Manganese', '+2, +3, +4, +7…', 'manganese(IV), manganese(V) on the worksheets', '—'],
      ['Chromium', '+2, +3, +6', 'chromium(III)', '—'],
      ['Gold', '+1, +3', 'gold(I), gold(III)', '—'],
      ['Platinum', '+2, +4', 'platinum(II), platinum(IV)', '—'],
    ], 'The formula decides the charge, even when it is unusual: the class sheets use platinum(III) (PtBr₃), manganese(V) (Mn(NO₂)₅) and nickel(I) (Ni₂SO₃). Do not "correct" a numeral because the real-world charge is rare.'),
    trap([
      '**Pb (lead) and Sn (tin) are NOT transition metals but they ARE Type II.** They need Roman numerals: lead(IV) oxide, tin(II) fluoride.',
      '**Ag, Zn and Cd ARE transition metals but they are Type I.** They have only one charge, so: silver sulfide, zinc phosphide, cadmium nitride. No numeral.',
      'Aluminum is the only group 3A metal on your Type I list, and it never gets a numeral.',
      'The Roman numeral is the cation charge. It is NOT the number of atoms, and it is NOT the anion charge.',
      'Hydrogen, nonmetals and metalloids do not get numerals in the ionic naming system.',
    ]),
    tip('Memory device for the exceptions: "Zn, Cd, Ag are the three that stay put" (they have a single charge) and "Pb and Sn are the two that sneak in" (they change charge even though they are not transition metals). Everything else that is not 1A, 2A or Al needs a numeral.'),
  ]),

  section('c4-criss-cross', 'Writing ionic formulas: the criss-cross method', 1, [
    p('An ionic compound is **neutral**: total positive charge = total negative charge. The criss-cross method finds the smallest set of ions that balances the charges.'),
    steps('Writing an ionic formula (class steps)', [
      'Write each ion with its charge, the **cation first**.',
      'If the charges already cancel (+2 and −2), just write the symbols.',
      'If they do not cancel, **criss-cross**: the number of the cation\'s charge becomes the ANION\'s subscript, and the number of the anion\'s charge becomes the CATION\'s subscript (drop the signs).',
      '**Reduce** the subscripts if they have a common factor (Ca₂O₂ → CaO).',
      'Do not show the charges in the final formula. Subscripts of 1 are not written.',
      'Check: (cation charge × cation subscript) + (anion charge × anion subscript) = 0.',
    ]),
    table('Criss-cross demonstrations', ['Ions', 'Criss-cross (1s shown)', 'After reducing', 'Name'],
      CROSS_DEMOS.map(([c, z, a]) => {
        const k = ionic(c, z, a)
        return [`${catS(k)} + ${anS(k)}`, crossStr(k), f(k.formula) + (k.g > 1 ? ` (÷${k.g})` : ''), k.name]
      })),
    example('Write the formula for the ions Ca⁺² and O⁻².', [
      'The charges are +2 and −2: they already cancel.',
      'If you criss-cross anyway you get Ca₂O₂ (the 2 from O⁻² goes to Ca and the 2 from Ca⁺² goes to O).',
      'Reduce: both subscripts divide by 2 → CaO.',
    ], 'CaO (calcium oxide). When the charges cancel, just write the symbols.'),
    example('Write the formula for the ions Pb⁺⁴ and S⁻².', [
      'Criss-cross: Pb gets the 2 from S⁻², S gets the 4 from Pb⁺⁴ → Pb₂S₄.',
      'Reduce: both subscripts divide by 2 → PbS₂.',
      'Check: 1 × (+4) + 2 × (−2) = 0 ✓',
    ], 'PbS₂ (lead(IV) sulfide).'),
    example('Write the formula for Fe⁺² and P⁻³.', [
      'Criss-cross: Fe gets 3 (from P⁻³) and P gets 2 (from Fe⁺²) → Fe₃P₂.',
      '3 and 2 have no common factor, so nothing reduces.',
      'Check: 3 × (+2) + 2 × (−3) = 0 ✓',
    ], 'Fe₃P₂ (iron(II) phosphide).'),
    trap([
      'Never change the CHARGE of an ion to make the formula balance. Only the subscripts change.',
      'Never change a subscript INSIDE a polyatomic ion: nitrate is always NO₃. Put the ion in parentheses and put your subscript outside.',
      'Forgetting to reduce. Ca₂O₂, Pb₂S₄ and Sn₂O₄ are all wrong in their unreduced form.',
      'Reducing the wrong way: you reduce BOTH subscripts by their greatest common factor. Do not drop one subscript to 1 without dividing the other.',
      'Writing the anion first. The cation (the metal) always comes first.',
      'Showing charges in the finished formula (Na⁺¹Cl⁻¹). The charges are used to build the formula, then dropped.',
    ]),
    tip('"Swap the numbers, drop the signs, reduce." Then check the charges add to zero. The check takes 5 seconds and catches almost every error.'),
  ]),

  section('c4-type1', 'Type I: binary ionic compounds', 1, [
    rule('Type I binary compound', 'A metal from 1A, 2A, 3A (Al), or Ag, Zn, Cd + a nonmetal. FORMULA: cation first, no charges in the final formula, criss-cross, reduce. NAME: the cation name as on the periodic table + the nonmetal root + **-ide**. No prefixes. No Roman numeral.'),
    table('Anion names (root + -ide)', ['Nonmetal', 'Anion', 'Charge', 'Nonmetal', 'Anion', 'Charge'], [
      ['nitrogen', 'nitride', '−3', 'fluorine', 'fluoride', '−1'],
      ['phosphorus', 'phosphide', '−3', 'chlorine', 'chloride', '−1'],
      ['oxygen', 'oxide', '−2', 'bromine', 'bromide', '−1'],
      ['sulfur', 'sulfide', '−2', 'iodine', 'iodide', '−1'],
    ]),
    example('Name Ca₃N₂ (the class example).', [
      'Ca is in group 2A → Type I, charge +2, no Roman numeral → calcium.',
      'N is a nonmetal in group 5A → nitrogen → nitr + ide = nitride.',
      'Check the formula: 3 × (+2) + 2 × (−3) = 0 ✓',
    ], 'calcium nitride'),
    exF2N('Al', 0, 'Br'),
    exF2N('Zn', 0, 'F'),
    exF2N('Cd', 0, 'P'),
    exN2F('potassium chloride', 'K', 0, 'Cl'),
    exN2F('magnesium phosphide', 'Mg', 0, 'P'),
    exN2F('silver sulfide', 'Ag', 0, 'S'),
    table('Class notes: name → formula and formula → name', ['Given', 'Answer', 'Type I clue'], [
      ['potassium chloride', 'KCl', 'K⁺¹ and Cl⁻¹ cancel'],
      ['magnesium phosphide', 'Mg₃P₂', 'Mg⁺² and P⁻³: criss-cross 3 and 2'],
      ['sodium oxide', 'Na₂O', 'Na⁺¹ ×2 balances O⁻²'],
      ['aluminum bromide', 'AlBr₃', 'Al⁺³ and Br⁻¹'],
      ['silver sulfide', 'Ag₂S', 'Ag⁺¹ ×2 balances S⁻² (silver: Type I)'],
      ['AlBr₃', 'aluminum bromide', 'Al is 3A'],
      ['Li₃N', 'lithium nitride', 'Li is 1A'],
      ['ZnF₂', 'zinc fluoride', 'zinc is a Type I exception: no numeral'],
      ['CaO', 'calcium oxide', 'Ca⁺² and O⁻² cancel'],
      ['Cd₃P₂', 'cadmium phosphide', 'cadmium is a Type I exception'],
      ['magnesium oxide', 'MgO', 'charges cancel'],
      ['silver nitride', 'Ag₃N', 'Ag⁺¹ ×3 balances N⁻³'],
      ['Li₂S', 'lithium sulfide', 'Li⁺¹ ×2'],
    ]),
    table('Type I Nomenclature WS (the class grid, formulas only)', T1_ANION_HEAD,
      ['Li', 'Ca', 'Al', 'Ag', 'K'].map(c => [`${ionS(c, T1[c][1])}`, ...TYPE1_ANIONS.map(a => f(ionic(c, 0, a).formula))]),
      'Worksheet example: Li₂O (lithium oxide). To name any cell, say the metal, then the nonmetal root + -ide: Ca₃P₂ calcium phosphide, Al₂S₃ aluminum sulfide, Ag₃N silver nitride.'),
    trap([
      'Never use prefixes in an ionic name: "aluminum tribromide" is wrong; it is aluminum bromide.',
      'Reduce the raw criss-cross when you can: Ca₂O₂ is wrong, CaO is right. But a formula whose subscripts share no common factor stays as it is: Mg₃P₂ is already reduced.',
      'Change the anion ending to -ide: oxide, not oxygen; sulfide, not sulfur.',
      'The metal name is unchanged: "sodium", not "sodide".',
      'Zinc, silver, cadmium: NO Roman numeral, ever.',
    ]),
  ]),

  section('c4-type2', 'Type II: metals that need a Roman numeral', 1, [
    rule('Type II binary compound', 'A metal that is NOT 1A, 2A, 3A (Al), Ag, Zn or Cd + a nonmetal. The formula is written exactly like Type I. In the NAME you must use the STOCK SYSTEM: a Roman numeral in parentheses, right after the metal name, equal to the CHARGE of the cation. Name: metal(numeral) + nonmetal root + -ide.'),
    table('Old names for some Type II cations', ['Ion', 'Old system', 'Stock system'], [
      [ionS('Fe', 2), 'ferrous', 'iron(II)'],
      [ionS('Fe', 3), 'ferric', 'iron(III)'],
      [ionS('Cu', 1), 'cuprous', 'copper(I)'],
      [ionS('Cu', 2), 'cupric', 'copper(II)'],
      [ionS('Sn', 2), 'stannous', 'tin(II)'],
      [ionS('Sn', 4), 'stannic', 'tin(IV)'],
    ], 'Old system: -ous = the LOWER charge, -ic = the HIGHER charge. Ferrous oxide = iron(II) oxide = FeO; ferric oxide = iron(III) oxide = Fe₂O₃. The Stock system (Roman numerals) is what you must use unless the question asks for old names.'),
    steps('Name → formula (Type II)', [
      'Read the Roman numeral as the cation charge: lead(II) is Pb⁺², manganese(IV) is Mn⁺⁴.',
      'Write the anion and its charge (from the periodic table).',
      'Criss-cross and reduce, exactly as in Type I. The numeral is NOT a subscript.',
      'Check that the charges add to zero.',
    ]),
    steps('Formula → name (Type II): find the cation charge from the anion', [
      'Decide it is Type II (the metal is not 1A, 2A, Al, Ag, Zn, Cd).',
      'The total charge is zero, so the cations must balance the anions: (number of cations) × x + (number of anions) × (anion charge) = 0.',
      'Solve for x. Quick method: multiply the anion charge by its subscript, then divide by the cation subscript. PbO₂: 2 × (−2) = −4, shared by 1 Pb → Pb is +4.',
      'Write the metal name, the numeral in parentheses, then the anion with -ide: lead(IV) oxide.',
    ]),
    exN2F('iron(III) sulfide', 'Fe', 3, 'S'),
    exN2F('manganese(IV) nitride', 'Mn', 4, 'N'),
    exN2F('copper(II) oxide', 'Cu', 2, 'O'),
    exN2F('lead(II) phosphide', 'Pb', 2, 'P'),
    exF2N('Cr', 3, 'Cl'),
    exF2N('Au', 1, 'O'),
    exF2N('Pt', 3, 'Br'),
    example('Name Zn₃P₂ (it looks like a Type II question, but check the metal).', [
      'Zinc is a transition metal, but it is one of the Type I exceptions (always +2).',
      'No Roman numeral. Check: 3 × (+2) + 2 × (−3) = 0 ✓',
      'The anion is phosphide.',
    ], 'zinc phosphide (no Roman numeral)'),
    example('Name PbS₂ and Cu₂O. Watch the reduced subscripts.', [
      'PbS₂: 2 sulfides = 2 × (−2) = −4, so the one Pb is +4 → lead(IV) sulfide. (Do not read the subscript 2 as the numeral.)',
      'Cu₂O: 1 oxide = −2, shared by 2 Cu → each Cu is +1 → copper(I) oxide.',
    ], 'PbS₂ = lead(IV) sulfide · Cu₂O = copper(I) oxide.'),
    table('Type II Nomenclature WS: complete grid (formula · name)', T1_ANION_HEAD,
      [['Cu', 1], ['Fe', 2], ['Pb', 4]].map(([c, z]) => [ionS(c, z), ...TYPE1_ANIONS.map(a => cell(ionic(c, z, a)))]),
      'Worksheet example: Cu₂O, copper(I) oxide. Compare each cell with your own work. (Three typos in the teacher\'s printed key are corrected here: see the teacher-materials section.)'),
    table('Class notes: Type II examples', ['Given', 'Answer'], [
      ['iron(III) sulfide', 'Fe₂S₃'], ['manganese(IV) nitride', 'Mn₃N₄'], ['copper(II) oxide', 'CuO'], ['lead(II) phosphide', 'Pb₃P₂'],
      ['CrCl₃', 'chromium(III) chloride'], ['Zn₃P₂', 'zinc phosphide (Type I)'], ['Au₂O', 'gold(I) oxide'], ['PtBr₃', 'platinum(III) bromide'],
    ]),
    trap([
      '**The Roman numeral is the CHARGE, not a subscript.** Fe₂O₃ is iron(III) oxide (Fe is +3), not "iron(II)" and not "iron(2)(3)".',
      'Find the charge BEFORE you read the subscripts as numbers, especially after reducing: PbS₂ is lead(IV), CuO is copper(II), Cu₂O is copper(I).',
      'A Type II metal with no numeral is an incomplete name: "iron oxide" is wrong because it could be FeO or Fe₂O₃.',
      'Do not use Roman numerals for zinc, silver, cadmium or any 1A, 2A, 3A (Al) metal.',
      'Lead and tin are Type II even though they are not transition metals.',
      'Write the numeral in parentheses with no space before it: copper(II) oxide.',
    ]),
    tip('Two-way trick: to find the charge of the metal, "criss-cross backwards": the subscript on the nonmetal times the nonmetal\'s charge, divided by the metal\'s subscript. Fe₂O₃: 3 × 2 = 6, ÷ 2 Fe = +3.'),
  ]),

  section('c4-polyatomic-table', 'The class list of 26 polyatomic ions', 1, [
    p('A **polyatomic ion** is a group of atoms that stays together and carries one overall charge. You are given this list in class: it has **26 ions**. Know the name, the formula and the charge of every one. Ammonium is the only positive one. The charge is NOT shown in the formula of a finished compound.'),
    table('Polyatomic Ion List — Chemistry Honors (all 26)', ['#', 'Name', 'Formula', 'Charge', 'Memory hook'],
      POLY.map((x, i) => [String(i + 1), `${x.name}${x.alt ? ` (${x.alt.map(a => (/^[A-Z]/.test(a) ? f(a) : a)).join(', ')})` : ''}`, `${f(x.f)}`, `${sg(x.z)}`, x.hook])),
    list([
      '**By charge:** +1 → ammonium (1 ion). −1 → acetate, hypochlorite, hydrogen carbonate, iodate, bromate, nitrate, chlorate, nitrite, chlorite, permanganate, cyanide, perchlorate, formate, thiocyanate, hydroxide (15 ions). −2 → carbonate, peroxide, chromate, sulfate, dichromate, sulfite, oxalate (7 ions). −3 → arsenate, phosphite, phosphate (3 ions). Total 1 + 15 + 7 + 3 = **26**.',
      '**Two spellings are allowed:** acetate = C₂H₃O₂⁻¹ = CH₃COO⁻¹ (the class uses C₂H₃O₂ in formulas like NaC₂H₃O₂). Hydrogen carbonate = bicarbonate = HCO₃⁻¹.',
      '**Three end in -ide but are polyatomic:** hydroxide OH⁻¹, cyanide CN⁻¹, peroxide O₂⁻². In a compound they keep their own names: do not "fix" them by dropping or adding an ending.',
      '**The charge of each ion is the charge of the whole group,** e.g. NO₃⁻¹ is one N and three O sharing a single −1 charge.',
    ]),
    trap([
      'Peroxide is O₂⁻², two oxygens bonded together. It is NOT oxide (O⁻²). Na₂O₂ is sodium peroxide and does NOT reduce to NaO. BaO₂ is barium peroxide (Ba⁺² with an ordinary oxide would be BaO).',
      'For a Type II metal, a formula such as PbO₂ or SnO₂ is read as the OXIDE of the higher charge (lead(IV) oxide, tin(IV) oxide) unless the question says peroxide.',
      'Oxalate is C₂O₄⁻². Never reduce it to CO₂. PbC₂O₄ is lead(II) oxalate.',
      'Hydrogen carbonate HCO₃⁻¹ and carbonate CO₃⁻² are different ions. Count the H.',
      'Look-alikes: nitrate NO₃⁻¹ / nitrite NO₂⁻¹ / nitride N⁻³; sulfate / sulfite / sulfide; phosphate / phosphite / phosphide; chloride Cl⁻¹ / chlorate ClO₃⁻¹.',
      'NH₄ is the only positive polyatomic ion: it is the CATION, so it is written FIRST: NH₄Br, (NH₄)₂SO₄.',
    ]),
  ]),

  section('c4-polyatomic-memory', 'How to memorize the 26 ions (families, patterns, charges)', 2, [
    p('Twenty-six ions is a lot, but they are not 26 unrelated facts. They fall into a few **families**. Learn each family\'s pattern once and half the list follows. Then learn the charges as groups, then the oddballs.'),
    table('The oxyanion ladder: same central atom, more and more oxygen', ['Family', 'hypo-…-ite (fewest O)', '-ite', '-ate', 'per-…-ate (most O)'], [
      ['Chlorine', 'hypochlorite ClO⁻¹', 'chlorite ClO₂⁻¹', 'chlorate ClO₃⁻¹', 'perchlorate ClO₄⁻¹'],
      ['Bromine', 'hypobromite BrO⁻¹*', 'bromite BrO₂⁻¹*', 'bromate BrO₃⁻¹', 'perbromate BrO₄⁻¹*'],
      ['Iodine', 'hypoiodite IO⁻¹*', 'iodite IO₂⁻¹*', 'iodate IO₃⁻¹', 'periodate IO₄⁻¹*'],
      ['Nitrogen', '—', 'nitrite NO₂⁻¹', 'nitrate NO₃⁻¹', '—'],
      ['Sulfur', '—', 'sulfite SO₃⁻²', 'sulfate SO₄⁻²', '—'],
      ['Phosphorus', '—', 'phosphite PO₃⁻³', 'phosphate PO₄⁻³', '—'],
      ['Arsenic', '—', '(arsenite AsO₃⁻³*)', 'arsenate AsO₄⁻³', '—'],
    ], '* not on the class list. Bromine and iodine follow the same pattern as chlorine, so if you ever see one of them you can name it. Only the unstarred names are on the class list.'),
    rule('Three pattern rules', '(1) **-ate has ONE MORE oxygen than -ite**, and the charge does NOT change (NO₃⁻¹ → NO₂⁻¹; SO₄⁻² → SO₃⁻²; PO₄⁻³ → PO₃⁻³; ClO₃⁻¹ → ClO₂⁻¹). (2) **per-…-ate has one more O than -ate** (ClO₄⁻¹). (3) **hypo-…-ite has one fewer O than -ite** (ClO⁻¹). Chlorine ladder: 1, 2, 3, 4 oxygens = hypochlorite, chlorite, chlorate, perchlorate.'),
    table('The charge families', ['Charge', 'Ions'], [
      ['+1', 'ammonium NH₄'],
      ['−1', 'ClO, ClO₂, ClO₃, ClO₄ (all four chlorine ions) · BrO₃, IO₃ · NO₂, NO₃ · MnO₄ · CN · OH · SCN · CHO₂ (formate) · C₂H₃O₂ (acetate) · HCO₃'],
      ['−2', 'CO₃ · O₂ (peroxide) · CrO₄ · Cr₂O₇ · SO₃ · SO₄ · C₂O₄'],
      ['−3', 'PO₃ · PO₄ · AsO₄ (the group 5A "P and As" ions)'],
    ]),
    rule('Charge shortcut for -ate / -ite ions of P, As, S, Cl, Br, I', 'Charge = (group number) − 8. Phosphorus and arsenic are in 5A → −3 (phosphate, phosphite, arsenate). Sulfur is in 6A → −2 (sulfate, sulfite). Chlorine, bromine, iodine are in 7A → −1 (chlorate, bromate, iodate, perchlorate…). The two exceptions: **nitrate** (N is 5A but the ion is −1) and **carbonate** (C is 4A but the ion is −2).'),
    list([
      `**Mnemonic for the big five:** "Nick the Camel ate a Clam for Supper in Phoenix" = **N**itrate NO₃⁻¹, **C**arbonate CO₃⁻², **Cl**… chlorate ClO₃⁻¹, **S**ulfate SO₄⁻², **P**hosphate PO₄⁻³.`,
      '**Oxygen counts:** N, C, Cl, Br and I use 3 O for the -ate ion (nitrate, carbonate, chlorate, bromate, iodate); S, P and As use 4 O for the -ate ion (sulfate, phosphate, arsenate) and 3 O for the -ite (sulfite, phosphite).',
      '**Add one H to an ion and the charge goes up by 1:** CO₃⁻² + H⁺¹ → HCO₃⁻¹ (hydrogen carbonate). This is also how acid formulas are built.',
      '**The carbon-acid trio:** acetate C₂H₃O₂⁻¹ (vinegar), formate CHO₂⁻¹ (ant sting), oxalate C₂O₄⁻² (rhubarb). Count the carbons: 2, 1, 2.',
      '**Chromium pair:** chromate CrO₄⁻² (1 Cr) and dichromate Cr₂O₇⁻² (2 Cr, 7 O).',
      '**The three -ide oddballs:** hydroxide, cyanide, peroxide. They are polyatomic even though they end in -ide.',
      '**Thiocyanate** is SCN⁻¹: "thio" means a sulfur is in the position where an oxygen would be.',
    ]),
    table('Do not confuse these', ['Ion', 'Formula', 'Ion', 'Formula'], [
      ['nitride', 'N⁻³', 'nitrate', 'NO₃⁻¹'],
      ['nitrite', 'NO₂⁻¹', 'nitrate', 'NO₃⁻¹'],
      ['sulfide', 'S⁻²', 'sulfate', 'SO₄⁻²'],
      ['sulfite', 'SO₃⁻²', 'sulfate', 'SO₄⁻²'],
      ['phosphide', 'P⁻³', 'phosphate', 'PO₄⁻³'],
      ['oxide', 'O⁻²', 'peroxide', 'O₂⁻²'],
      ['oxide', 'O⁻²', 'hydroxide', 'OH⁻¹'],
      ['chloride', 'Cl⁻¹', 'chlorate', 'ClO₃⁻¹'],
      ['carbonate', 'CO₃⁻²', 'hydrogen carbonate', 'HCO₃⁻¹'],
      ['chlorate', 'ClO₃⁻¹', 'perchlorate', 'ClO₄⁻¹'],
    ]),
    tip('Study method that works: (1) cover the Formula and Charge columns and say each name; (2) cover the Names and say each formula with its charge; (3) write all 26 from memory by charge group (+1, −1, −2, −3) and mark the ones you missed; (4) repeat only the missed ones. Do the flashcards in both directions: name → formula and formula → name.'),
    trap([
      'Do not mix up the number of oxygens: sulfate is SO₄ but sulfite is SO₃; nitrate is NO₃ but nitrite is NO₂.',
      'The charge stays the same between the -ate and -ite of the same element, only the O count changes.',
      'Do not memorize a charge from a metal ion: the charge of a polyatomic ion is its own (permanganate MnO₄ is −1, not related to Mn⁺²).',
    ]),
  ]),

  section('c4-type3', 'Type III: ionic compounds with polyatomic ions', 1, [
    rule('Type III', 'An ionic compound that contains a polyatomic ion. The ion is treated as ONE unit: it keeps its formula and its name (no -ide). Put it in **parentheses only when you need more than one** of that ion. A Type II metal still needs its Roman numeral.'),
    steps('Writing a Type III formula (name → formula)', [
      'Write the cation and anion with charges (use the polyatomic ion list for the formula and charge; a Roman numeral gives the metal\'s charge).',
      'Criss-cross the charge numbers into subscripts and reduce, as before.',
      'If the polyatomic ion needs a subscript greater than 1, put the whole ion in **parentheses** and the subscript after it. If it needs just 1, **no parentheses**.',
      'Never change anything inside the ion. Never write the charges in the final formula.',
      'Check that the charges add to zero.',
    ]),
    steps('Naming a Type III compound (formula → name)', [
      'Spot the polyatomic ion (use the list). Everything else is the cation.',
      'Name the cation (metal, or **ammonium**). If it is a Type II metal, find its charge: (ion charge × number of ions) ÷ (number of cations) → Roman numeral.',
      'Name the polyatomic ion exactly as listed (do not change the ending).',
      'Cation name + anion name. Example: Sn₃(PO₄)₂: 2 × (−3) = −6, shared by 3 Sn → +2 → tin(II) phosphate.',
    ]),
    table('When do you need parentheses?', ['Compound', 'Polyatomic ions needed', 'Formula', 'Why'], [
      ['calcium nitrate', '2 nitrates', 'Ca(NO₃)₂', 'subscript 2 applies to the whole NO₃'],
      ['sodium nitrate', '1 nitrate', 'NaNO₃', 'only 1 → no parentheses'],
      ['potassium carbonate', '1 carbonate', 'K₂CO₃', 'the 2 belongs to K; one CO₃ needs none'],
      ['ammonium sulfate', '2 ammonium, 1 sulfate', '(NH₄)₂SO₄', 'ammonium needs 2 → parentheses; sulfate needs 1 → none'],
      ['aluminum sulfate', '3 sulfates (and 2 Al)', 'Al₂(SO₄)₃', 'Al⁺³ × 2 = +6, SO₄⁻² × 3 = −6'],
      ['aluminum hydroxide', '3 hydroxides', 'Al(OH)₃', 'class example'],
      ['sodium acetate', '1 acetate', 'NaC₂H₃O₂', 'no parentheses'],
      ['ammonium phosphate', '3 ammoniums, 1 phosphate', '(NH₄)₃PO₄', 'ammonium needs parentheses'],
    ]),
    exN2F('aluminum hydroxide (class example)', 'Al', 0, 'OH'),
    exN2F('iron(III) chlorate', 'Fe', 3, 'ClO3'),
    exN2F('lead(IV) nitrate', 'Pb', 4, 'NO3'),
    exN2F('gold(I) acetate', 'Au', 1, 'C2H3O2'),
    exN2F('barium cyanide', 'Ba', 0, 'CN'),
    exN2F('calcium permanganate', 'Ca', 0, 'MnO4'),
    exN2F('manganese(V) nitrite', 'Mn', 5, 'NO2'),
    exF2N('Sn', 2, 'PO4'),
    exF2N('Cr', 3, 'PO4'),
    exF2N('Ni', 1, 'SO3'),
    example('Name (NH₄)₂SO₄ and write the formula for ammonium bromide.', [
      'NH₄ is the ammonium ion (+1), the cation; SO₄ is sulfate (−2). No Roman numeral, because ammonium is not a metal.',
      'Two NH₄⁺¹ balance one SO₄⁻², so (NH₄)₂SO₄ = ammonium sulfate.',
      'Ammonium bromide: NH₄⁺¹ and Br⁻¹ cancel → NH₄Br (no parentheses).',
    ], '(NH₄)₂SO₄ = ammonium sulfate · ammonium bromide = NH₄Br.'),
    table('Type III WS: the whole chart (formula · charges)', ['Name', 'Cation (+)', 'Anion (−)', 'Formula'],
      [['Al', 0, 'OH'], ['K', 0, 'CO3'], ['Sn', 2, 'PO4'], ['Fe', 3, 'ClO3'], ['Pb', 4, 'NO3'], ['Au', 1, 'C2H3O2'], ['Na', 0, 'C2H3O2'], ['NH4', 0, 'Br'], ['Ba', 0, 'CN'], ['Pb', 2, 'C2O4'], ['Ca', 0, 'MnO4'], ['Cr', 3, 'PO4'], ['Ni', 1, 'SO3'], ['Mn', 5, 'NO2'], ['Mg', 0, 'ClO4']].map(([c, z, a]) => {
        const k = ionic(c, z, a)
        return [k.name, catS(k), anS(k), f(k.formula)]
      }),
      'The sheet gives the first row (aluminum hydroxide) as the example. One row on the sheet is blank. Ni₂SO₃ forces nickel(I): nickel is usually +2 or +3, but the formula decides the numeral.'),
    trap([
      '**Parentheses only when you need MORE THAN ONE** polyatomic ion. NaC₂H₃O₂, CuNO₃ and K₂CO₃ have no parentheses; Ca(NO₃)₂ does. Writing Na(C₂H₃O₂) is not the class style.',
      'Never change the subscripts INSIDE the ion: Ca(NO₃)₂ is correct, but CaN₂O₆ (which rewrites the inside of nitrate) is wrong.',
      'Do not put -ide on a polyatomic ion: "calcium nitrate", not "calcium nitride". Nitride is N⁻³; nitrate is NO₃⁻¹.',
      'Ammonium is the CATION. NH₄Br is ammonium bromide (ionic), written NH₄ first.',
      'A Type II metal still needs a numeral: Fe(ClO₃)₃ is iron(III) chlorate. Calculate the charge from the TOTAL charge of the polyatomic ions.',
      'Do not reduce the numbers INSIDE the ion (oxalate C₂O₄ stays C₂O₄; peroxide O₂ stays O₂: Na₂O₂ is sodium peroxide).',
      'A metal + OH is a base (NaOH sodium hydroxide, Ca(OH)₂ calcium hydroxide): hydroxide is polyatomic, so it is not "oxide".',
    ]),
  ]),
]
