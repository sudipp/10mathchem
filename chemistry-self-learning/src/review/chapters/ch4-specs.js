// Chapter 4 worksheet specs shared by the notes and the practice items.
// Covalent spec: [first, n1, second, n2, options]. options.given = the wording printed on the class sheet; options.alt = extra accepted names; options.note = what is odd about it.

export const COV_A = [ // Today – Covalent Nomenclature WS, Part A: name the compound
  ['C', 1, 'O', 1],
  ['C', 1, 'O', 2],
  ['N', 2, 'O', 3],
  ['N', 2, 'O', 7, { note: 'The class writes the vowel drop (heptoxide); "heptaoxide" is accepted too.' }],
  ['N', 1, 'P', 1, { alt: ['phosphorus mononitride'], note: 'Written NP (N first) so it is named as written: nitrogen monophosphide. The standard formula is PN, phosphorus mononitride (P is less electronegative, so P goes first).' }],
  ['S', 1, 'Cl', 2],
  ['P', 2, 'O', 5],
  ['N', 1, 'Br', 3],
  ['C', 1, 'I', 4, { note: 'CI₄ is C + capital I (iodine), not Cl.' }],
  ['C', 1, 'Cl', 4],
  ['P', 1, 'F', 5],
  ['P', 1, 'F', 3],
  ['O', 1, 'S', 1, { alt: ['sulfur monoxide'], note: 'Written OS (O first) so it is named as written: oxygen monosulfide. The usual formula is SO, sulfur monoxide.' }],
  ['Se', 1, 'F', 2],
  ['Te', 1, 'Br', 2],
  ['P', 2, 'S', 5],
  ['C', 3, 'N', 4],
  ['P', 3, 'F', 2],
  ['C', 1, 'H', 4, { alt: ['methane'], note: 'Following the prefix rules it is carbon tetrahydride; its common (hydrocarbon) name is methane.' }],
  ['P', 1, 'H', 3, { alt: ['phosphine'], note: 'Prefix name phosphorus trihydride; the common name is phosphine.' }],
]

export const COV_B = [ // Part B: write the formula
  ['C', 1, 'F', 4, { given: 'carbon tetrafluoride' }],
  ['Si', 1, 'O', 2, { given: 'silicon dioxide' }],
  ['N', 2, 'S', 3, { given: 'dinitrogen trisulfide' }],
  ['P', 1, 'N', 1, { given: 'phosphorus mononitride', note: 'P first, mono- on the second element only: PN.' }],
  ['H', 1, 'N', 6, { given: 'hydrogen hexanitride', note: 'A "paper" compound: write what the name says, H then N₆.' }],
  ['C', 1, 'S', 2, { given: 'carbon disulfide' }],
  ['N', 1, 'Cl', 3, { given: 'nitrogen trichloride' }],
  ['Si', 1, 'Br', 4, { given: 'silicon tetrabromide' }],
  ['C', 1, 'O', 2, { given: 'carbon dioxide' }],
  ['N', 1, 'F', 3, { given: 'nitrogen trifluoride' }],
  ['B', 1, 'S', 3, { given: 'boron trisulfide', note: 'No prefix on boron means 1 boron: BS₃ (a real compound would be diboron trisulfide, B₂S₃).' }],
  ['S', 1, 'O', 3, { given: 'sulphur trioxide', note: '"Sulphur" is the British spelling of sulfur.' }],
  ['Se', 1, 'F', 4, { given: 'selenium tetrafluoride' }],
  ['P', 2, 'S', 5, { given: 'diphosphorus pentasulfide' }],
  ['Xe', 1, 'F', 4, { given: 'xenon tetrafluoride' }],
  ['S', 1, 'Br', 2, { given: 'sulfur dibromide' }],
  ['C', 1, 'Cl', 4, { given: 'carbon tetrachloride' }],
  ['Si', 1, 'O', 2, { given: 'silicone dioxide', note: '"Silicone" is a misspelling of silicon (silicones are polymers): the answer is SiO₂.' }],
  ['F', 1, 'H', 3, { given: 'fluorine trihydride', note: 'A "paper" compound: write what the name says, F then H₃ (FH₃).' }],
  ['N', 2, 'O', 4, { given: 'dinitrogen tetroxide' }],
]

// Covalent examples from the class notes.
export const COV_NOTES_F2N = [['C', 1, 'Cl', 4], ['N', 2, 'O', 1], ['S', 1, 'F', 6], ['P', 3, 'Br', 7], ['Si', 5, 'N', 6]]
export const COV_NOTES_N2F = [
  ['As', 1, 'Cl', 3, { given: 'arsenic trichloride' }],
  ['N', 2, 'F', 5, { given: 'dinitrogen pentafluoride' }],
  ['P', 4, 'O', 10, { given: 'tetraphosphorus decoxide', note: 'The notes spell it "tetraphosphorous decoxide": the element is phosphorus.' }],
  ['C', 6, 'N', 2, { given: 'hexacarbon dinitride' }],
  ['B', 1, 'I', 3, { given: 'boron triiodide' }],
]
// "Covalent & Type I review" row on the Type II WS (formula → name). Mixed Type I / covalent.
export const REVIEW_ROW = [
  { ion: ['Zn', 0, 'P'] }, { ion: ['Al', 0, 'S'] }, { ion: ['Mg', 0, 'Cl'] },
  { cov: ['C', 4, 'F', 7] }, { ion: ['K', 0, 'Br'] }, { ion: ['Ag', 0, 'S'] },
  { cov: ['S', 3, 'O', 7] }, { cov: ['N', 3, 'O', 8] },
]
