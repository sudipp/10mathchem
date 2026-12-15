// Chapter 4 notes, part 3: covalent naming, worksheet keys, acids/bases/special cases, mixed gallery, teacher-material notes, cheat sheet.
import { p, list, table, rule, trap, tip, steps, example, beyond, section } from '../build.js'
import { f, chg, POLY, ionic, covalent, covalentToFormulaSteps, PRE, ELEM, acid, BINARY_ACIDS, alkane, ALKANE, VSEPR } from './ch4-shared.js'
import { COV_A, COV_B, COV_NOTES_F2N, COV_NOTES_N2F, REVIEW_ROW } from './ch4-specs.js'

const exCovF2N = (...spec) => {
  const k = covalent(...spec)
  return example(`Name the compound ${f(k.formula)}.`, k.steps, k.name)
}
const exCovN2F = (given, ...spec) => {
  const k = covalent(...spec)
  return example(`Write the formula for ${given}.`, covalentToFormulaSteps(k), f(k.formula))
}
const optOf = spec => (typeof spec[spec.length - 1] === 'object' ? spec[spec.length - 1] : {})
const coreOf = spec => spec.slice(0, 4)

const ACID_FORMS = ['nitrate', 'nitrite', 'sulfate', 'sulfite', 'phosphate', 'phosphite', 'perchlorate', 'chlorate', 'chlorite', 'hypochlorite', 'carbonate', 'acetate', 'chromate', 'permanganate']
const GALLERY = [
  ['N₂', 'one element as a pair (diatomic)', 'nitrogen'],
  ['C₈H₁₈', 'only C and H, an alkane', 'octane'],
  ['HCl', 'starts with H + one nonmetal: binary acid', 'hydrochloric acid'],
  ['H₂SO₃', 'starts with H + sulfite (-ite): ternary acid', 'sulfurous acid'],
  ['NaOH', 'metal + OH: a base (Type I)', 'sodium hydroxide'],
  ['N₂O₄', 'two nonmetals: covalent, prefixes', 'dinitrogen tetroxide'],
  ['PCl₅', 'two nonmetals: covalent', 'phosphorus pentachloride'],
  ['MgBr₂', 'Mg is 2A: Type I', 'magnesium bromide'],
  ['Cu₂S', 'Cu is Type II; S⁻² ×1 → Cu is +1', 'copper(I) sulfide'],
  ['SnF₄', 'Sn is Type II; F⁻¹ × 4 → Sn is +4', 'tin(IV) fluoride'],
  ['ZnCl₂', 'zinc is a Type I exception', 'zinc chloride'],
  ['Ag₂O', 'silver is a Type I exception (+1)', 'silver oxide'],
  ['K₂CO₃', 'K + carbonate: Type III', 'potassium carbonate'],
  ['Al₂(SO₄)₃', 'Al + sulfate: Type III', 'aluminum sulfate'],
  ['(NH₄)₂SO₄', 'ammonium + sulfate: Type III', 'ammonium sulfate'],
  ['Fe(NO₃)₂', 'Fe is Type II, 2 nitrates → Fe is +2', 'iron(II) nitrate'],
  ['Cu(OH)₂', 'Cu Type II + hydroxide: a base; 2 OH → Cu is +2', 'copper(II) hydroxide'],
  ['Na₂O₂', 'Na + peroxide O₂⁻²: Type III', 'sodium peroxide'],
  ['CuSO₄', 'Cu Type II + sulfate: Cu is +2', 'copper(II) sulfate'],
  ['HNO₃', 'H + nitrate (-ate): ternary acid', 'nitric acid'],
  ['H₂S', 'H + one nonmetal: binary acid', 'hydrosulfuric acid'],
  ['Cl₂', 'one element as a pair (diatomic)', 'chlorine'],
  ['Li₃N', 'Li is 1A: Type I', 'lithium nitride'],
  ['Pb(C₂H₃O₂)₂', 'Pb Type II + acetate; 2 acetates → Pb is +2', 'lead(II) acetate'],
]

export const sections3 = [
  section('c4-covalent', 'Covalent (molecular) nomenclature', 1, [
    rule('Covalent (molecular) compounds', 'A compound of TWO NONMETALS (binary). Use the PREFIX system. The LESS electronegative atom comes first. Add prefixes to show the number of atoms; OMIT mono- on the FIRST element. Add the ending -ide to the root of the SECOND element. Pattern: (prefix + nonmetal #1) (prefix + root of nonmetal #2 + -ide).'),
    table('The prefixes', ['Prefix', 'Number', 'Prefix', 'Number'], [
      ['mono', '1', 'hexa', '6'],
      ['di', '2', 'hepta', '7'],
      ['tri', '3', 'octa', '8'],
      ['tetra', '4', 'nona', '9'],
      ['penta', '5', 'deca', '10'],
    ]),
    table('Nonmetal roots (the second element)', ['Nonmetal', 'Root', 'Ends in', 'Nonmetal', 'Root', 'Ends in'], [
      ['hydrogen', 'hydr-', 'hydride', 'chlorine', 'chlor-', 'chloride'],
      ['boron', 'bor-', 'boride', 'sulfur', 'sulf-', 'sulfide'],
      ['carbon', 'carb-', 'carbide', 'selenium', 'selen-', 'selenide'],
      ['nitrogen', 'nitr-', 'nitride', 'arsenic', 'arsen-', 'arsenide'],
      ['oxygen', 'ox-', 'oxide', 'phosphorus', 'phosph-', 'phosphide'],
      ['fluorine', 'fluor-', 'fluoride', 'bromine', 'brom-', 'bromide'],
      ['silicon', 'silic-', 'silicide', 'iodine', 'iod-', 'iodide'],
    ], 'Tellurium follows the same pattern (tellur- → telluride). The FIRST element keeps its full name (selenium, xenon, tellurium).'),
    steps('Formula → name', [
      'Check: two nonmetals → covalent.',
      'Write the first element\'s full name; add a prefix for its subscript only if the subscript is 2 or more (never mono-).',
      'Write the root of the second element + -ide, with a prefix for its subscript, INCLUDING mono- if the subscript is 1 (CO is carbon MONoxide).',
      'Drop the last vowel of the prefix before "oxide": mono + oxide = monoxide; tetra + oxide = tetroxide; penta + oxide = pentoxide; hepta → heptoxide; deca → decoxide. (Di- and tri- keep their i: dioxide, trioxide.) Spellings like pentaoxide are also accepted.',
    ]),
    steps('Name → formula', [
      'The first name gives the first symbol; no prefix means ONE atom.',
      'The second name gives the second symbol; its prefix is its subscript.',
      'Write the symbols in the order named, with those subscripts. Do NOT reduce.',
    ]),
    ...COV_NOTES_F2N.map(s => exCovF2N(...s)),
    ...COV_NOTES_N2F.map(s => exCovN2F(optOf(s).given, ...coreOf(s))),
    rule('Two rules that cost the most points', '(1) mono- is NEVER written on the FIRST element (CO is carbon monoxide, not monocarbon monoxide) but IS written on the second. (2) NEVER reduce a covalent formula: N₂O₄ (dinitrogen tetroxide) is a different molecule from NO₂ (nitrogen dioxide).'),
    table('Element order in the formula', ['Rule', 'Why it matters'], [
      ['The less electronegative atom goes first (the one further left or lower on the periodic table).', 'Examples: CO₂ (not O₂C), SF₆, PCl₃, N₂O.'],
      ['In a name → formula question, keep the order of the name.', 'The name already lists the elements in the right order, even for odd sheet items such as "hydrogen hexanitride" (HN₆).'],
      ['In a formula → name question, name the elements in the order they are written.', 'NP is named as written: nitrogen monophosphide. (The correct formula for the compound is PN, phosphorus mononitride.)'],
    ]),
    trap([
      '**mono- on the first element.** Never. "Monocarbon monoxide" is wrong; carbon monoxide is right. But "dinitrogen" is right because 2 is not mono.',
      '**Ionic habits in a covalent name.** No Roman numerals: PCl₃ is phosphorus trichloride, not "phosphorus(III) chloride".',
      '**Prefixes in an ionic name.** The reverse mistake: NaCl is sodium chloride, never "sodium monochloride".',
      '**Reducing covalent subscripts.** N₂O₄, P₄O₁₀, C₆N₂ stay as written.',
      '**Wrong root.** oxide (ox-), sulfide (sulf-), chloride (chlor-), nitride (nitr-). The second element ends in -ide.',
      '**Double vowels.** Say "pentoxide", not "pentaoxide" (accepted, but the class form drops the a); "tetraiodide" keeps its a because iodide starts with i, not o.',
      '**Spelling of the elements.** Sulfur (not sulphur), phosphorus (not phosphorous), silicon (not silicone).',
    ]),
    tip('Count the atoms out loud: "P₂O₅: two phosphorus, five oxygen → di-phosphorus, pent-oxide." Turn the number into the prefix for BOTH elements, then drop the mono- from the front if it is there.'),
    p('**Common names you should recognize:** H₂O is water (not "dihydrogen monoxide" on the flowchart), NH₃ is ammonia (nitrogen trihydride in the prefix system), CH₄ is methane (an alkane), PH₃ is phosphine. These common names are accepted where the worksheet asks for them; otherwise use the prefix system.'),
  ]),

  section('c4-covalent-ws', 'Covalent Nomenclature WS: full key and the odd items', 1, [
    p('This is the "Today – Covalent Nomenclature WS" worked out. A few items are deliberately odd (OS, NP, "fluorine trihydride", "silicone dioxide"): they test whether you follow the rule or just recall famous compounds. Answer what the page says, using the rule.'),
    table('Part A: name the covalent compounds', ['#', 'Formula', 'Name', 'Note'],
      COV_A.map((s, i) => {
        const k = covalent(...coreOf(s))
        return [String(i + 1), f(k.formula), k.name, optOf(s).note ?? '']
      })),
    table('Part B: write the chemical formula', ['#', 'Name (as printed)', 'Formula', 'Note'],
      COV_B.map((s, i) => {
        const k = covalent(...coreOf(s))
        return [String(i + 1), optOf(s).given, f(k.formula), optOf(s).note ?? '']
      })),
    table('Covalent & Type I review (bottom of the Type II WS): name each', ['Formula', 'Type', 'Name'],
      REVIEW_ROW.map(r => {
        if (r.ion) { const k = ionic(...r.ion); return [f(k.formula), 'Type I ionic', k.name] }
        const k = covalent(...r.cov)
        return [f(k.formula), 'covalent (prefixes)', k.name]
      }),
      'C₄F₇, S₃O₇ and N₃O₈ are not real stable compounds: they are practice for the prefix rule. Notice that Zn₃P₂ and Ag₂S look Type II (transition metals) but are Type I.'),
    trap([
      'Part A #5 and #13 (NP, OS) are written with the more electronegative atom first. Name them as written (nitrogen monophosphide, oxygen monosulfide); the "normal" formulas would be PN and SO.',
      'Part B #5 and #19 do not exist as stable compounds: just follow the name. HN₆ and FH₃ are the answers.',
      'Part B #11: "boron trisulfide" has no prefix on boron, so it is BS₃ (one boron), not B₂S₃.',
      'Part B #18 "silicone dioxide": the sheet misspelled silicon. The answer is SiO₂.',
    ]),
  ]),

  section('c4-acids-special', 'Acids, bases, diatomic elements and hydrocarbons', 1, [
    p('These are the "special case" boxes at the bottom of the Nomenclature Flowchart. They are quick points if you spot them FIRST, before you try to apply covalent or ionic rules.'),
    table('The special cases at a glance', ['Category', 'Clue', 'Rule', 'Example'], [
      ['Diatomic molecule ("Lucky 7")', 'one element written as a pair', 'name = the element (no prefixes)', 'N₂ nitrogen · Cl₂ chlorine'],
      ['Hydrocarbon (alkane)', 'only C and H, H = 2C + 2', 'prefix for #C + -ane', 'C₃H₈ propane'],
      ['Binary acid', 'H + ONE nonmetal', 'hydro- + root + -ic + acid', 'H₂S hydrosulfuric acid'],
      ['Ternary acid', 'H + a polyatomic ion', '-ate → -ic · -ite → -ous · no hydro-', 'H₂SO₄ sulfuric acid · HNO₂ nitrous acid'],
      ['Base (hydroxide)', 'metal + OH', 'metal name + hydroxide', 'NaOH sodium hydroxide'],
    ]),
    rule('The Lucky 7 diatomic elements', 'Seven elements travel in pairs: **H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂**. The letters spell the mnemonic "Br I N Cl H O F" (the "BrINClHOF twins"); the class calls them the "Lucky 7" (on the periodic table N, O, F, Cl, Br, I trace a 7, plus hydrogen). When the question says "hydrogen gas" or "oxygen" as an element, write the pair. The name of H₂ is "hydrogen", of O₂ "oxygen".'),
    steps('Naming an acid', [
      'It starts with H. Look at what follows the H.',
      'ONE nonmetal (HF, HCl, HBr, HI, H₂S, HCN): **binary acid**. Name = hydro- + root + -ic + acid (hydrochloric acid, hydrosulfuric acid, hydrocyanic acid).',
      'A polyatomic ion: **ternary acid**. Do NOT use hydro-. Ion ends in **-ate → -ic acid** (nitrate → nitric acid). Ion ends in **-ite → -ous acid** (nitrite → nitrous acid).',
      'Writing the formula from the name: H first, then the anion; the NUMBER of H equals the charge of the anion (sulfuric acid: sulfate is −2 → H₂SO₄).',
    ]),
    table('Binary acids (hydro-…-ic acid)', ['Formula', 'Anion', 'Name'], BINARY_ACIDS.map(([fm, key]) => {
      const a = acid(key)
      return [f(fm), key === 'CN' ? 'cyanide' : { F: 'fluoride', Cl: 'chloride', Br: 'bromide', I: 'iodide', S: 'sulfide' }[key], a.name]
    })),
    table('Ternary acids (no hydro-): -ate → -ic, -ite → -ous', ['Formula', 'Polyatomic ion', 'Ending change', 'Name'], ACID_FORMS.map(n => {
      const a = acid(n)
      const ion = POLY.find(x => x.name === n)
      return [f(a.formula), `${n} ${f(ion.f)}${chg(ion.z)}`, n.endsWith('ate') ? '-ate → -ic' : '-ite → -ous', a.name]
    }), 'Sulfuric and phosphoric keep a longer stem (sulfuric, not sulfic; phosphoric, not phosphic). Chlorine family: HClO₄ perchloric, HClO₃ chloric, HClO₂ chlorous, HClO hypochlorous.'),
    table('Bases (metal + hydroxide)', ['Formula', 'Name', 'Note'], [
      ['NaOH', 'sodium hydroxide', 'Type I metal'],
      ['KOH', 'potassium hydroxide', 'Type I metal'],
      ['Ca(OH)₂', 'calcium hydroxide', '2 OH needed → parentheses'],
      ['Al(OH)₃', 'aluminum hydroxide', 'the class Type III example'],
      ['Fe(OH)₃', 'iron(III) hydroxide', 'Type II: 3 OH⁻¹ → Fe is +3'],
      ['Cu(OH)₂', 'copper(II) hydroxide', 'Type II: 2 OH⁻¹ → Cu is +2'],
      ['NH₄OH', 'ammonium hydroxide', 'ammonium is the cation'],
    ]),
    table('Alkanes (single-bond hydrocarbons): CₙH₂ₙ₊₂', ['Carbons', 'Prefix', 'Formula', 'Name', 'Carbons', 'Prefix', 'Formula', 'Name'],
      [1, 2, 3, 4, 5].map(n => {
        const a = alkane(n), b = alkane(n + 5)
        return [String(n), ALKANE[n], f(a.formula), a.name, String(n + 5), ALKANE[n + 5], f(b.formula), b.name]
      }),
      'Memorize meth-, eth-, prop-, but- (these four are NOT mono, di, tri, tetra). From five on they match the covalent prefixes without the final a: pent, hex, hept, oct, non, dec. Alkenes (double bond) and alkynes (triple bond) exist, but the class names only alkanes.'),
    exCovF2N('C', 1, 'Cl', 4),
    example('Name H₂SO₃, H₃PO₄ and HI.', [
      'H₂SO₃: H + sulfite (-ite) → -ous → sulfurous acid.',
      'H₃PO₄: H + phosphate (-ate) → -ic → phosphoric acid. (3 H balance the −3 charge.)',
      'HI: H + ONE nonmetal (iodine) → binary: hydro + iod + ic → hydroiodic acid.',
    ], 'sulfurous acid · phosphoric acid · hydroiodic acid.'),
    example('Write the formulas for nitrous acid, perchloric acid and phosphorous acid.', [
      'Nitrous → -ous → from nitrite NO₂⁻¹ → one H: HNO₂.',
      'Perchloric → -ic → from perchlorate ClO₄⁻¹ → one H: HClO₄.',
      'Phosphorous → -ous → from phosphite PO₃⁻³ → three H: H₃PO₃.',
    ], 'HNO₂ · HClO₄ · H₃PO₃.'),
    trap([
      'Do not use hydro- on a ternary acid: H₂SO₄ is sulfuric acid, not "hydrosulfuric". Hydro- is ONLY for H + one nonmetal.',
      'Do not mix up -ic and -ous: -ATE → -IC, -ITE → -OUS. HNO₃ nitric (nitrate), HNO₂ nitrous (nitrite).',
      'H₂O is WATER, not an acid, and is not named with the acid rules.',
      'H₂S is hydrosulfuric acid (aqueous). A flowchart question that starts with H is an acid unless it is water. (In a Lewis-structure question HCN is just the molecule; in a naming question it is hydrocyanic acid, or hydrogen cyanide for the pure gas.)',
      'The prefix words for hydrocarbons are not the covalent prefixes: meth, eth, prop, but (not mono, di, tri, tetra).',
      'For H₂: the diatomic hydrogen gas is just "hydrogen". An H₂ + O₂ question wants the pairs, not single atoms.',
      'Bases are hydroxides (OH⁻¹), not oxides. Mg(OH)₂ and MgO are different compounds.',
    ]),
    tip('"I ATE something ICky": ate → ic. The other ending is the leftover: ite → ous. And H plus ONE element wears a HAT (hydro-); H plus a polyatomic ion goes bare-headed.'),
  ]),

  section('c4-name-any-gallery', 'Mixed naming: 24 compounds, classified and named', 2, [
    p('Work down the list: cover the right-hand columns, classify, name, then check. If you miss one, find which question in the classification routine you answered wrongly.'),
    table('Formula → classification → name', ['Formula', 'Classification (the key clue)', 'Name'], GALLERY.map(r => [...r])),
    example('Name Fe₂(SO₄)₃. Show the classification.', [
      'Does it start with H? No. First element a metal? Yes (Fe).',
      'Polyatomic ion? SO₄ is sulfate (−2). So this is Type III.',
      'Fe is Type II, so find its charge: 3 sulfates × (−2) = −6, shared by 2 Fe → each Fe is +3.',
      'Name: iron(III) sulfate (the ion keeps the name sulfate; no -ide).',
    ], 'iron(III) sulfate'),
    example('Write the formula for copper(II) nitrate, copper(I) oxide and tin(IV) oxide.', [
      'Copper(II) nitrate: Cu⁺² and NO₃⁻¹ → Cu(NO₃)₂ (2 nitrates → parentheses).',
      'Copper(I) oxide: Cu⁺¹ and O⁻² → Cu₂O.',
      'Tin(IV) oxide: Sn⁺⁴ and O⁻² → Sn₂O₄ → reduce → SnO₂.',
    ], 'Cu(NO₃)₂ · Cu₂O · SnO₂.'),
    example('Name ZnSO₄, CuSO₄ and NaHCO₃.', [
      'ZnSO₄: zinc is Type I (+2): zinc sulfate (no numeral).',
      'CuSO₄: Cu is Type II; 1 sulfate (−2) → Cu is +2 → copper(II) sulfate.',
      'NaHCO₃: Na + hydrogen carbonate (HCO₃⁻¹) → sodium hydrogen carbonate (also sodium bicarbonate).',
    ], 'zinc sulfate · copper(II) sulfate · sodium hydrogen carbonate (sodium bicarbonate).'),
    tip('If you cannot tell whether a metal needs a numeral, do the charge check: if the formula forces a charge that is NOT the Type I charge (e.g. Cu₂S makes Cu +1, FeCl₃ makes Fe +3), the numeral is required.'),
  ]),

  section('c4-teacher-materials', 'Teacher materials: typos, odd items and what to do', 2, [
    p('The class worksheets and keys contain a few typos and deliberately odd items. Use the RULES, not the printed key, when the two disagree, and know the corrected answers.'),
    table('Errors in the printed Type II WS answer key', ['Printed in the key', 'Correct answer', 'Why'], [
      ['Cu₃P written as "Cu2P"', 'Cu₃P: copper(I) phosphide', 'Cu⁺¹ and P⁻³ criss-cross to Cu₃P. Cu₂P would have a total charge of −1.'],
      ['Fe₃P₂ named "iron(II) chloride"', 'iron(II) phosphide', 'The anion is phosphide (P), not chloride. Iron(II) chloride is FeCl₂.'],
      ['Lead(IV) bromide written "PBr₄"', 'PbBr₄', 'The symbol for lead is Pb; P is phosphorus.'],
    ], 'All the other cells of the Type II grid are correct. A corrected grid is in the Type II section.'),
    table('Odd or non-standard items on the Covalent WS', ['Item', 'What is odd', 'Answer to give'], [
      ['NP (Part A #5)', 'N is written first although it is more electronegative than P', 'nitrogen monophosphide (named as written); standard formula PN'],
      ['OS (Part A #13)', 'O is written first although it is more electronegative than S', 'oxygen monosulfide (as written); standard formula SO, sulfur monoxide'],
      ['CI₄ (Part A #9)', 'looks like "Cl₄"', 'carbon tetraiodide (C + capital I)'],
      ['hydrogen hexanitride', 'not a real stable compound', 'HN₆ (follow the name)'],
      ['fluorine trihydride', 'not a real compound (F makes only one bond)', 'FH₃ (follow the name)'],
      ['boron trisulfide', 'real compound is B₂S₃ (diboron trisulfide)', 'BS₃ (no prefix = 1 boron)'],
      ['silicone dioxide', 'misspelling of silicon', 'SiO₂'],
      ['sulphur trioxide', 'British spelling', 'SO₃'],
      ['tetraphosphorous decoxide (notes)', 'phosphorous vs phosphorus', 'P₄O₁₀: tetraphosphorus decoxide'],
    ]),
    table('Unusual charges on the Type II and Type III sheets', ['Compound', 'Charge forced by the formula', 'Answer'], [
      ['PtBr₃', 'Pt is +3', 'platinum(III) bromide'],
      ['Ni₂SO₃', 'Ni is +1', 'nickel(I) sulfite'],
      ['manganese(V) nitrite', 'Mn is +5', 'Mn(NO₂)₅'],
      ['Au₂O', 'Au is +1', 'gold(I) oxide'],
      ['C₄F₇, S₃O₇, N₃O₈', 'not real: prefix practice only', 'tetracarbon heptafluoride, trisulfur heptoxide, trinitrogen octoxide'],
    ], 'These are not mistakes: the formula (or the numeral) decides the charge, whether or not it is the most common one.'),
    list([
      'The Type I WS PDF and the classroom photo of the Lewis Structure WS contain no readable text, so this guide rebuilds the Type I grid from the class notes and the site grid; the Lewis structure list comes from the typed Lewis Structure WS.',
      'On the class periodic table "Cesium" and "Aluminum" are the American spellings the class uses; "Halfnium" and "Tantalium" are misspelled there (hafnium, tantalum) but are not needed in Chapter 4.',
      'The VSEPR chart lists (1 bonding pair, 0 lone pairs) as linear 180°: that row is for diatomic molecules such as N₂.',
    ]),
    trap('If your own answer disagrees with a printed key, first check your charge sum (cation charge × count + anion charge × count = 0) and your reduction. If your answer balances and the key does not (like Cu₂P), trust the rule and mention it to Mr. Hoyer politely.'),
  ]),

  section('c4-beyond', 'Enrichment: real chemistry behind the class rules', 3, [
    p('These ideas are NOT on the class sheets. Read them only if you have time left after the practice; they never contradict the class rules.'),
    beyond('Electronegativity and bond type', 'Electronegativity is how strongly an atom pulls shared electrons. A difference larger than about 1.7 behaves as ionic, about 0.4–1.7 as polar covalent, and below about 0.4 as nonpolar covalent. This is why the "less electronegative atom first" naming rule works: the element on the left of the table is usually the less electronegative one.'),
    beyond('Formal charge', 'Formal charge = (valence electrons) − (nonbonding electrons) − (number of bonds). Chemists use it to pick the best Lewis structure and to draw expanded-octet structures for ions like [PO₄]⁻³. The class method does not use it.'),
    beyond('Hydrates, alkenes and alkynes', 'Alkenes (C=C, CₙH₂ₙ, ending -ene) and alkynes (C≡C, CₙH₂ₙ₋₂, ending -yne) are named like alkanes; hydrates (CuSO₄·5H₂O) use prefixes for the water. The class stops at alkanes and does not name hydrates.'),
    beyond('Other names for the same ions', 'Mercury(I) exists as the paired ion Hg₂⁺²; lead and tin also have old Latin-based names (plumbous/plumbic, stannous/stannic). Oxyanion families extend to perbromate and periodate; none of these are on the class list.'),
    beyond('Why N₂O₄ is not NO₂', 'A covalent formula is a molecular formula: N₂O₄ and NO₂ are different molecules with different properties, so the covalent subscripts are never reduced. An ionic formula is only a ratio, so ionic subscripts always are.'),
  ]),

  section('c4-cheatsheet', 'One-page exam-day cheat sheet', 1, [
    p('Read this last. Everything in Chapter 4 on one page: structure first, then naming.'),
    steps('Lewis structure (5 steps)', [
      'Total valence electrons (group numbers; add the charge for an anion, subtract for a cation).',
      'Arrange atoms around the central atom (never H).',
      'Bonds: each line = 2 e⁻.',
      'Distribute the rest: outside atoms first (octet; H gets 2).',
      'Short on electrons? Make double or triple bonds. Draw brackets and charge for ions.',
    ]),
    table('VSEPR chart (bonding pairs, lone pairs on the central atom)', ['Bonding', 'Lone', 'Shape', 'Angle'], VSEPR.map(r => [String(r.bp), String(r.lp), r.shape, r.angle])),
    rule('Polarity', 'POLAR if the outside atoms are DIFFERENT or the central atom has a LONE PAIR. Otherwise NONPOLAR. (H₂O polar, CBr₄ nonpolar.)'),
    rule('Resonance', 'Cannot be drawn correctly as one structure; the real structure is the AVERAGE; draw all forms with ↔. Yes: NO₃⁻¹, CO₃⁻², SO₂, SeO₃, NO₂⁻¹, SiS₃⁻², HCO₂⁻¹. No: CO₂, BF₃, all-single-bond molecules.'),
    table('Naming at a glance', ['Type', 'Pattern', 'Remember'], [
      ['Type I', 'metal + nonmetal-ide', '1A, 2A, Al, Ag, Zn, Cd: no numeral; reduce subscripts'],
      ['Type II', 'metal(Roman numeral) + nonmetal-ide', 'numeral = cation charge; find it from the anion; Fe, Cu, Pb, Sn, Mn, Cr, Au, Pt, Ni, Co, Hg'],
      ['Type III', 'metal + polyatomic ion name', 'parentheses only when more than 1; NH₄ is the cation; ion keeps its name'],
      ['Covalent', 'prefix + element, prefix + root-ide', 'no mono- on the first; do not reduce; 2 nonmetals'],
      ['Binary acid', 'hydro-root-ic acid', 'H + one nonmetal'],
      ['Ternary acid', '-ate → -ic acid, -ite → -ous acid', 'H + polyatomic ion; no hydro-'],
      ['Base', 'metal hydroxide', 'metal + OH'],
      ['Diatomic', 'element name', 'H₂ N₂ O₂ F₂ Cl₂ Br₂ I₂'],
      ['Alkane', 'meth, eth, prop, but, pent, hex, hept, oct, non, dec + -ane', 'CₙH₂ₙ₊₂'],
    ]),
    table('Prefixes · roots', ['Prefixes', 'Roots'], [
      [PRE.slice(1).map((x, i) => `${i + 1} ${x}`).join(' · '), Object.values(ELEM).slice(0, 14).map(v => v[1]).join(' · ')],
    ]),
    table('The 26 polyatomic ions by charge', ['Charge', 'Ions'], [
      ['+1', 'NH₄ ammonium'],
      ['−1', 'C₂H₃O₂ acetate · ClO hypochlorite · HCO₃ hydrogen carbonate · IO₃ iodate · BrO₃ bromate · NO₃ nitrate · ClO₃ chlorate · NO₂ nitrite · ClO₂ chlorite · MnO₄ permanganate · CN cyanide · ClO₄ perchlorate · CHO₂ formate · SCN thiocyanate · OH hydroxide'],
      ['−2', 'CO₃ carbonate · O₂ peroxide · CrO₄ chromate · SO₄ sulfate · Cr₂O₇ dichromate · SO₃ sulfite · C₂O₄ oxalate'],
      ['−3', 'AsO₄ arsenate · PO₃ phosphite · PO₄ phosphate'],
    ]),
    trap([
      'Count the double bond as ONE bonding pair.',
      'Roman numeral = the charge, never a subscript. Type I never gets one.',
      'Reduce ionic subscripts; never reduce covalent ones.',
      'No prefixes in ionic names; no numerals in covalent names.',
      'Parentheses only for MORE than one polyatomic ion.',
      'Pb and Sn are Type II; Ag, Zn, Cd are Type I.',
      'Polyatomic ions keep their own names: do not add -ide (hydroxide, cyanide and peroxide already end in -ide and keep it).',
      'Start every naming question with the classification routine.',
    ]),
  ]),
]
