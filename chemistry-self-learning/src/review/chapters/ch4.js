// Chapter 4: Bonding, Lewis structures, VSEPR / polarity & nomenclature.
// Assembles the notes (ch4-notes-1/2/3.js), flashcards (ch4-cards.js) and the practice bank
// (ch4-lewis-items.js, ch4-naming-items.js, ch4-exam-items.js). Shared generators live in ch4-shared.js.
import { sections1 } from './ch4-notes-1.js'
import { sections2 } from './ch4-notes-2.js'
import { sections3 } from './ch4-notes-3.js'
import { cards } from './ch4-cards.js'
import { lewisDrill } from './ch4-lewis-items.js'
import { namingDrill } from './ch4-naming-items.js'
import { examItems } from './ch4-exam-items.js'

const topics = [
  'Valence & Lewis dots',
  'Lewis structures',
  'Resonance',
  'VSEPR shapes',
  'Polarity',
  'Ionic vs covalent',
  'Polyatomic ions',
  'Type I ionic',
  'Type II ionic',
  'Type III polyatomic',
  'Covalent naming',
  'Acids bases & special cases',
  'Naming strategy',
]

const checklist = [
  'I can find valence electrons from the group number and draw a Lewis dot symbol (one dot per side before pairing).',
  'I can total the valence electrons of a molecule or ion, adjusting for the charge.',
  'I can draw a Lewis structure with the class steps: central atom, bonds, outside atoms first, then double or triple bonds if the central atom is short.',
  'I can count bonding pairs and lone pairs on the central atom, counting a double or triple bond as ONE bonding pair.',
  'I know all 7 rows of the VSEPR chart (shape and bond angle) and why lone pairs shrink the angle.',
  'I can decide polar or nonpolar with the class rule: different outside atoms OR lone pair(s) on the central atom.',
  'I can say whether a molecule has resonance, state the class definition, and draw the forms with ↔.',
  'I can tell ionic from covalent (transfer vs sharing) and I know ammonium compounds are ionic.',
  'I can sort metals into Type I (1A, 2A, Al, Ag, Zn, Cd) and Type II (all others, including Pb and Sn).',
  'I can write and name Type I compounds with the criss-cross method and reduce the subscripts.',
  'I can write and name Type II compounds, finding the Roman numeral from the anion (the numeral is the charge, not a subscript).',
  'I know all 26 polyatomic ions on the class list (name, formula, charge) and the ate/ite/per/hypo patterns.',
  'I can write and name Type III compounds, using parentheses only when more than one polyatomic ion is needed.',
  'I can name covalent compounds and write their formulas with prefixes and roots, never reducing and never using mono- on the first element.',
  'I can name acids (hydro-…-ic, -ate → -ic, -ite → -ous), bases (hydroxides), the Lucky 7 diatomic elements and alkanes (meth to dec).',
  'I can classify ANY compound with the flowchart questions before I name it, and I know the typos in the teacher\'s Type II key.',
]

export default {
  n: 4,
  title: 'Bonding, Lewis Structures, VSEPR / Polarity & Nomenclature',
  tagline: 'Draw it, shape it, name it: every Lewis structure count, all 7 VSEPR shapes, the polarity rule and all four naming systems.',
  teacherFocus: [
    'Mr. Hoyer says outright: "You will need to know the 7 common shapes and their bond angles." Learn all 7 rows of the VSEPR chart (bonding pairs, lone pairs → shape, angle).',
    'Molecular polarity uses the class rule: POLAR if the outside atoms are different OR the central atom has lone pair(s); otherwise nonpolar (CBr₄ nonpolar, H₂O polar).',
    'The VSEPR Worksheet and Lewis Structure WS molecules and ions are the model exam questions: SeO₃, [NH₄]⁺, [NO₂]⁻, H₂O, BF₃, CBr₄, [SiS₃]²⁻ and CH₄, NH₃, SiF₄, NCl₃, [PO₄]³⁻, [ClO₃]⁻, [ClO₄]⁻, [NO₃]⁻, HSiP, CO, ONF, [HCO₂]⁻.',
    'Resonance has a class definition: molecules that cannot be correctly represented by a single Lewis structure; the actual structure is an average; show all forms with a double-headed arrow.',
    'Know the three ionic types: Type I (1A, 2A, Al, Ag, Zn, Cd; no numeral), Type II (all other metals; Roman numeral = cation charge; Pb and Sn count) and Type III (polyatomic ions; parentheses only when more than one).',
    'Memorize the 26-ion class polyatomic list (name, formula, charge): the Type III worksheet is built on it.',
    'Covalent compounds use prefixes (mono-deca), the root + -ide on the second element, no mono- on the first and no reducing. The Covalent Nomenclature WS has deliberately odd items (NP, OS, "fluorine trihydride", "silicone dioxide").',
    'The Nomenclature Flowchart: classify first (diatomic "Lucky 7", alkanes meth–dec, acids hydro-…-ic and -ate/-ite, bases = hydroxides, then covalent vs Type I/II/III).',
  ],
  topics,
  minutes: { read: 75, practice: 80 },
  sections: [...sections1, ...sections2, ...sections3],
  checklist,
  cards,
  items: [...lewisDrill, ...namingDrill, ...examItems],
}
