// Chapter 2 notes: atomic theory, atomic structure, light and nuclear chemistry (Unit 2).
// Every number printed in a worked example is computed here with the site engines (src/atomic.js), never typed by hand.
import { p, list, table, rule, trap, tip, steps, example, figure, beyond, section } from '../build.js'
import { atomRow, averageMass, balance, beanium, halfLife, decay, nuclide, PARTICLES } from '../../atomic.js'
import { fixed, sci } from '../../sci.js'

// ---------- shared helpers (also imported by ch2-items.js) ----------
export const C = 3.00e8 // m/s
export const H = 6.63e-34 // J·s, class reference sheet
export const H_WS = 6.6262e-34 // J·s, printed on the wave notes and worksheet
const SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const SUBD = '₀₁₂₃₄₅₆₇₈₉'
const mapChars = (s, digits, plus, minus) => String(s).split('').map(ch => (ch === '+' ? plus : ch === '-' ? minus : digits[Number(ch)])).join('')
export const supN = n => mapChars(n, SUPD, '⁺', '⁻')
export const subN = n => mapChars(n, SUBD, '₊', '₋')
export const nucTxt = (A, Z, sym) => `${supN(A)}${subN(Z)}${sym}`
export const PART = {
  alpha: nucTxt(4, 2, 'He'),
  beta: nucTxt(0, '-1', 'e'),
  positron: nucTxt(0, '+1', 'e'),
  gamma: nucTxt(0, 0, 'γ'),
  neutron: nucTxt(1, 0, 'n'),
}
export const nucOf = x => (x.kind ? PART[x.kind] : nucTxt(x.A, x.Z, x.sym))
export const decayOf = (sym, A, mode) => decay(nuclide(sym, A), mode)
export const eqLine = d => `${d.left.map(nucOf).join(' + ')} → ${d.right.map(nucOf).join(' + ')}`
export const nm = x => `${x.name.toLowerCase()}-${x.A}`
export const nameA = nm
const f = (x, sf) => fixed(x, sf)
const s = (x, sf) => sci(x, sf)
const pn = x => String(Number(x.toPrecision(10)))

// Light calculators (class constants).
export const lightCalc = {
  nuFromLam: lam => C / lam,
  lamFromNu: nu => C / nu,
  EfromNu: (nu, h = H) => h * nu,
  EfromLam: (lam, h = H) => h * C / lam,
  nuFromE: (E, h = H) => E / h,
  lamFromE: (E, h = H) => h * C / E,
}

// Worked lines for "X-A undergoes <mode>" problems (decay/emission = particle is a product; capture = particle is a reactant).
const minus = x => String(x).replace('-', '−')
const zs = z => (z < 0 ? `(${minus(z)})` : String(z))
const cap = t => t[0].toUpperCase() + t.slice(1)
export function decaySteps(parent, mode) {
  const d = decay(parent, mode)
  const pt = d.capture ? d.left[1] : d.right[0]
  const prod = d.product
  const lines = [
    d.capture
      ? `${cap(mode)}: the ${PART[d.kind]} is absorbed, so it is a REACTANT (left side).`
      : `${cap(mode)}: the ${PART[d.kind]} is given off, so it is a PRODUCT (right side).`,
    d.capture ? `Mass numbers (top): ${parent.A} + ${pt.A} = ${prod.A}` : `Mass numbers (top): ${parent.A} = ${pt.A} + ? → ? = ${prod.A}`,
    d.capture ? `Atomic numbers (bottom): ${parent.Z} + ${zs(pt.Z)} = ${prod.Z}` : `Atomic numbers (bottom): ${parent.Z} = ${zs(pt.Z)} + ? → ? = ${prod.Z}`,
    `Atomic number ${prod.Z} is ${prod.name.toLowerCase()} (${prod.sym}), so the new nuclide is ${nm(prod)}.`,
    eqLine(d),
  ]
  return { d, lines }
}

// Half-life worked lines. given: { mi: [value, sigfigs], mf, time, t12, N }; sf = sig figs of the answer; unit: { m: 'g', t: 'h' }.
const p4 = x => String(Number(x.toPrecision(4)))
export function hlSteps(given, find, sf, unit = {}) {
  const raw = Object.fromEntries(Object.entries(given).map(([k, v]) => [k, v[0]]))
  const show = k => given[k][2] ?? f(given[k][0], given[k][1])
  const mu = unit.m ?? 'g'
  const tu = unit.t ?? ''
  const r = halfLife(raw, find)
  const N = r.N
  const label = { mi: 'Mi', mf: 'Mf', time: 'time', t12: 't½', N: 'N' }
  const units = k => (k === 'mi' || k === 'mf' ? ` ${mu}` : k === 'time' || k === 't12' ? ` ${tu}` : '')
  const out = [`Known: ${Object.keys(given).map(k => `${label[k]} = ${show(k)}${units(k)}`).join(', ')}. Find: ${label[find]}.`]
  if (find === 'mf' || find === 'mi') {
    out.push(given.N ? `N = ${show('N')} half-lives (given).` : `N = time ÷ t½ = ${show('time')} ÷ ${show('t12')} = ${f(N, 4)}`)
    out.push(find === 'mf'
      ? `Mf = Mi(½)^N = ${show('mi')} × (0.5)^${f(N, 4)} = ${f(r.value, 4)} ${mu}`
      : `Mi = Mf ÷ (½)^N = ${show('mf')} ÷ (0.5)^${f(N, 4)} = ${f(r.value, 4)} ${mu}`)
  } else {
    const ratio = raw.mf / raw.mi
    out.push(`Mf = Mi(½)^N → (½)^N = Mf ÷ Mi = ${show('mf')} ÷ ${show('mi')} = ${f(ratio, 4)}`)
    out.push(`Take logs: N = log(Mf ÷ Mi) ÷ log(0.5) = log(${f(ratio, 4)}) ÷ log(0.5) = ${f(N, 4)} half-lives`)
    out.push(find === 'time'
      ? `time = N × t½ = ${f(N, 4)} × ${show('t12')} ${tu} = ${f(r.value, 4)} ${tu}`
      : `t½ = time ÷ N = ${show('time')} ${tu} ÷ ${f(N, 4)} = ${f(r.value, 4)} ${tu}`)
  }
  const k = Math.round(N)
  if (Math.abs(N - k) < 0.1 && k >= 1 && k <= 8) {
    if (find === 'mf') out.push(`Quick check: N ≈ ${k}, so halve ${k} times: ${Array.from({ length: k + 1 }, (_, i) => p4(raw.mi / 2 ** i)).join(' → ')}. ✓`)
    else if (find === 'mi') out.push(`Quick check: N ≈ ${k}, so double ${k} times: ${Array.from({ length: k + 1 }, (_, i) => p4(raw.mf * 2 ** i)).join(' → ')}. ✓`)
    else out.push(`Quick check: Mi ÷ Mf = ${p4(raw.mi / raw.mf)} ≈ 2^${k} = ${2 ** k}, so N ≈ ${k}. ✓`)
  }
  const au = find === 'mf' || find === 'mi' ? mu : tu
  out.push(`Round to ${sf} sig figs (the fewest in the givens): ${f(r.value, sf)} ${au}`)
  return { steps: out, value: r.value, N, answer: `${f(r.value, sf)} ${au}`.trim() }
}
const hl = (q, given, find, sf, unit) => {
  const r = hlSteps(given, find, sf, unit)
  return example(q, r.steps, r.answer)
}
const eqEx = (q, sym, A, mode) => {
  const r = decaySteps(nuclide(sym, A), mode)
  return example(q, r.lines.slice(0, -1), `${r.lines.at(-1)}  (${nm(r.d.product)})`)
}
const p3 = x => String(Number(x.toPrecision(3)))
const remaining = n => 0.5 ** n

// ---------- Sections 1-4: theory, particles, isotopes, average mass ----------
const mgEx = atomRow({ sym: 'Mg', A: 26 })
const kEx = atomRow({ Z: 19, n: 21 })
const sEx = atomRow({ e: 16, n: 17 })
const hEx = atomRow({ A: 3, p: 1 })
const agEx = atomRow({ A: 109, p: 47, e: 46 })
const pEx = atomRow({ sym: 'P', A: 32, charge: -3 })
const ionLine = r => `${r.protons} proton${r.protons === 1 ? '' : 's'}, ${r.electrons} electron${r.electrons === 1 ? '' : 's'}, ${r.neutrons} neutron${r.neutrons === 1 ? '' : 's'}`

const iodine = averageMass([[80.0, 127], [17.5, 126], [2.5, 128]])
const zinc = averageMass([[71.5, 65], [20.4, 66], [8.1, 67]])
const bean = beanium([{ name: 'Black', count: 95, mass: 311.0 }, { name: 'Brown', count: 131, mass: 252.8 }, { name: 'White', count: 72, mass: 97.6 }])
const cuAvg = 63.55
const cuHeavyFrac = (cuAvg - 63) / (65 - 63) // x for Cu-65 when only Cu-63 and Cu-65 exist (masses taken as 63 and 65)

export const sectionsA = [
  section('c2-theory', 'Atomic theory: who found what (and how)', 1, [
    p('Your Unit 2 review says: **“Know the contribution (including model and experiment if applicable)”** for nine names: Democritus, Alchemy, Dalton, Becquerel, Thomson, Rutherford, Bohr, Schrödinger and Chadwick. For each one be ready to say **who and when → what they discovered or proposed → the model or experiment behind it → what it showed (or what it got wrong)**. The picture of the atom changed every time a new experiment did not fit the old model.'),
    table('The nine names on your review (in order of history)', ['Who', 'When', 'Contribution', 'Model / experiment', 'What it showed (and what it got wrong)'], [
      ['Democritus', '~400 BC', 'Matter is made of tiny, indivisible particles he called “atomos” (uncuttable).', 'No model and no experiment: pure reasoning (philosophy).', 'The first atom idea, but with no evidence it was ignored for about 2,000 years.'],
      ['Alchemy', '~300 BC to the 1600s', 'Tried to change (transmute) cheap metals like lead into gold and to make an elixir of life.', 'Furnaces, distillation, heating and mixing by trial and error: no real model.', 'Never made gold, but invented lab tools and techniques (distilling, filtering) and discovered substances and elements such as phosphorus. The road to modern chemistry.'],
      ['Dalton', '1803 (published 1808)', 'Atomic theory: all matter is made of atoms; atoms of one element are identical, atoms of different elements differ; atoms combine in simple whole-number ratios; in a reaction atoms are rearranged, not created or destroyed.', 'Model: a solid, indivisible sphere (“billiard ball”). Evidence: measured masses in chemical reactions.', 'Right about rearranging atoms and fixed ratios. Wrong that atoms cannot be divided (they contain particles) and that every atom of an element is identical (isotopes).'],
      ['Becquerel', '1896', 'Discovered radioactivity: some atoms give off rays on their own.', 'Uranium salts fogged a photographic plate wrapped in black paper, even in a dark drawer with no sunlight.', 'Some atoms are unstable and change by themselves, giving off energy and particles. The start of nuclear chemistry.'],
      ['Thomson', '1897', 'Discovered the electron: a negative particle far smaller than an atom.', 'Cathode ray tube: the beam bent toward a positive plate, so it is made of negative particles (same for every metal). Model: plum pudding (electrons scattered through a positive sphere).', 'Atoms are divisible and contain negative electrons. Got wrong: positive charge is NOT spread out like pudding.'],
      ['Rutherford', '1911 (experiment 1909)', 'Discovered the nucleus: a tiny, dense, positively charged center. The atom is mostly empty space.', 'Gold foil experiment: alpha particles fired at thin gold foil. Model: nuclear atom (electrons around a small nucleus).', 'Most alphas went straight through (empty space), a few were deflected, and about 1 in 8,000 bounced almost straight back (hit a small dense positive nucleus). Disproved plum pudding.'],
      ['Bohr', '1913', 'Electrons travel in fixed orbits with specific energies (energy levels) and jump between them.', 'Explained the line-emission spectrum of hydrogen. Model: planetary (Bohr) model.', 'Matched hydrogen’s IR, visible and UV lines, but his calculations only worked for hydrogen.'],
      ['Schrödinger', '1926', 'Wrote a wave equation for the electron: electrons behave as waves, so we can only find where they are likely to be.', 'Math (wave equation), not a single experiment. Model: electron cloud / quantum mechanical model with orbitals.', 'Replaced Bohr’s orbits with orbitals (regions where an electron is most likely found). This is today’s model.'],
      ['Chadwick', '1932', 'Discovered the neutron: a particle with no charge and about the mass of a proton, in the nucleus.', 'Shot alpha particles at beryllium and detected a neutral, penetrating radiation that knocked protons out of paraffin.', 'Explained why mass number is bigger than atomic number and why isotopes exist.'],
    ]),
    p('**How the model changed:** Dalton’s solid sphere → Thomson’s plum pudding (electrons found) → Rutherford’s nuclear atom (nucleus found) → Bohr’s planetary levels (energy levels) → Schrödinger’s electron cloud (orbitals). Chadwick then completed the nucleus: protons **and** neutrons.'),
    tip('Chronological order: **D**inosaurs **A**te **D**alton’s **B**agels; **T**hen **R**utherford **B**it **S**everal **C**hickens = Democritus, Alchemy, Dalton, Becquerel, Thomson, Rutherford, Bohr, Schrödinger, Chadwick.'),
    tip('One word per model: Dalton = **billiard ball**, Thomson = **plum pudding**, Rutherford = **nuclear**, Bohr = **planetary / energy levels**, Schrödinger = **electron cloud**. One word per experiment: Becquerel = **uranium + photographic plate**, Thomson = **cathode ray tube**, Rutherford = **gold foil**, Chadwick = **beryllium + alpha particles**.'),
    example('Explain what Rutherford observed in the gold foil experiment and what he concluded.', [
      'Observation 1: nearly all of the alpha particles passed straight through the foil → most of an atom is empty space.',
      'Observation 2: a few alpha particles were deflected at large angles → there is a small region of strong positive charge (alphas are positive and were repelled).',
      'Observation 3: about 1 in 8,000 bounced almost straight back → that positive region is also very dense and heavy.',
      'Conclusion: the atom has a tiny, dense, positive nucleus with electrons outside it. This replaced Thomson’s plum pudding, which would have let every alpha pass through with only tiny bends.',
    ], 'Rutherford (1911): the atom is mostly empty space with a tiny, dense, positive nucleus (nuclear model), shown by the gold foil experiment.'),
    example('A scientist fires a beam in a cathode ray tube and sees it bend toward the positive plate. Who is this, what was found, and which model followed?', [
      'The beam is attracted to the positive plate, so its particles are negative.',
      'The same beam appears whatever metal the cathode is made of, so these particles are in all atoms.',
      'This is Thomson (1897): he discovered the electron. Because atoms are neutral overall, he pictured negative electrons stuck in a positive sphere.',
    ], 'Thomson discovered the electron; model: plum pudding.'),
    trap([
      'Thomson found the **electron**; Chadwick found the **neutron**; Rutherford found the **nucleus** (he did not find neutrons).',
      'Bohr’s model has **orbits** (fixed paths); Schrödinger’s has **orbitals** (regions of probability). Do not mix them up.',
      'Dalton’s theory was a **solid sphere**: it did not contain electrons or a nucleus. Democritus had **no experiments**; alchemy had no model.',
      'Becquerel discovered radioactivity from **uranium**; he did not “split” the atom or find the electron.',
    ]),
    beyond('Other names that appear in textbooks', 'Marie and Pierre Curie named “radioactivity” and discovered polonium and radium (1898). Millikan’s oil drop experiment (1909) measured the charge of one electron. Moseley (1913) showed that the atomic number (protons) orders the periodic table. De Broglie (1924) proposed that electrons have wavelengths and Heisenberg (1927) showed we cannot know an electron’s exact position and speed at once. These are NOT on your review but help you understand why Schrödinger’s model replaced Bohr’s.'),
  ]),

  section('c2-particles', 'Subatomic particles and nuclear symbols', 1, [
    p('Every atom is a **nucleus** (protons and neutrons, held together in a tiny space) surrounded by a large **electron cloud**. The nucleus holds almost all of the mass but takes up only about 1/100,000 of the atom’s width, so an atom is mostly empty space (Rutherford).'),
    table('The three subatomic particles', ['Particle', 'Symbol', 'Charge', 'Mass (amu)', 'Location'], [
      ['Proton', 'p⁺  (¹₁p)', '+1', '1 (about 1.007)', 'Inside the nucleus'],
      ['Neutron', 'n⁰  (¹₀n)', '0 (neutral)', '1 (1.009)', 'Inside the nucleus'],
      ['Electron', 'e⁻  (⁰₋₁e)', '−1', 'about 1/1836 (≈ 0)', 'Outside the nucleus, in the electron cloud (energy levels / orbitals)'],
    ], 'Protons and neutrons each weigh about 1 amu; electrons are so light they are ignored when you count mass number.'),
    rule('Nuclear (isotope) symbol', 'ᴬ_Z X^charge, written like ²⁶₁₂Mg or ³²₁₅P³⁻. **Top = mass number A** (protons + neutrons). **Bottom = atomic number Z** (protons). The charge goes at the upper right.'),
    table('The three counting rules', ['Quantity', 'How to get it', 'Why'], [
      ['Protons', '= atomic number Z', 'The number of protons defines the element: every atom with 12 protons is magnesium.'],
      ['Neutrons', '= mass number A − atomic number Z', 'Mass number counts protons + neutrons, so subtract the protons.'],
      ['Electrons', '= protons − charge  (neutral: electrons = protons)', 'A positive charge means electrons were lost; a negative charge means electrons were gained.'],
    ]),
    steps('How to fill in any row of the atomic structure table', [
      'Find the atomic number Z first: it is the number of protons. If you only know the element symbol, look Z up on the periodic table; if you only know Z, the periodic table gives you the symbol.',
      'Use A = protons + neutrons to find whichever of A or neutrons is missing.',
      'Find the charge: if the electrons are given, charge = protons − electrons. If no charge is mentioned, the atom is neutral.',
      'Electrons = protons − charge (so a 3− ion has 3 MORE electrons than protons).',
      'Name the element from Z. Write the symbol, and add the charge if it is an ion (Ag⁺, P³⁻).',
    ]),
    p('Your Unit 2 review table has six rows. Here they are, one at a time (the engine behind this guide computed every number):'),
    example('Row 1: ²⁶₁₂Mg. Fill in atomic #, mass #, protons, electrons, neutrons.', [
      'The symbol gives you Z = 12 (bottom) and A = 26 (top).',
      `Protons = Z = ${mgEx.protons}. No charge is shown, so the atom is neutral and electrons = protons = ${mgEx.electrons}.`,
      `Neutrons = A − Z = ${mgEx.A} − ${mgEx.Z} = ${mgEx.neutrons}.`,
    ], `Mg: atomic # ${mgEx.Z}, mass # ${mgEx.A}, ${ionLine(mgEx)}.`),
    example('Row 2: atomic # 19 and 21 neutrons. Find the symbol, mass #, protons, electrons.', [
      `Atomic number 19 is ${kEx.name.toLowerCase()} (${kEx.sym}), so protons = ${kEx.protons}.`,
      `Mass number = protons + neutrons = ${kEx.Z} + 21 = ${kEx.A}.`,
      `Nothing says it is an ion, so it is neutral: electrons = ${kEx.electrons}.`,
    ], `${nucTxt(kEx.A, kEx.Z, kEx.sym)}: mass # ${kEx.A}, ${ionLine(kEx)}.`),
    example('Row 3: 16 electrons and 17 neutrons. Find everything else.', [
      `No charge is given, so assume a neutral atom: protons = electrons = ${sEx.protons}.`,
      `Atomic number 16 is ${sEx.name.toLowerCase()} (${sEx.sym}).`,
      `Mass number = ${sEx.protons} + 17 = ${sEx.A}.`,
    ], `${nucTxt(sEx.A, sEx.Z, sEx.sym)}: atomic # ${sEx.Z}, mass # ${sEx.A}, ${ionLine(sEx)}. (If the problem listed a charge, electrons would no longer equal protons.)`),
    example('Row 4: mass # 3 and 1 proton. Find everything else.', [
      `1 proton means atomic number 1 = ${hEx.name.toLowerCase()} (${hEx.sym}).`,
      `Neutrons = A − Z = ${hEx.A} − ${hEx.Z} = ${hEx.neutrons}.`,
      `Neutral: electrons = protons = ${hEx.electrons}.`,
    ], `${nucTxt(hEx.A, hEx.Z, hEx.sym)} (hydrogen-3, called tritium): atomic # ${hEx.Z}, ${ionLine(hEx)}.`),
    example('Row 5: mass # 109, 47 protons, 46 electrons. Find everything else.', [
      `47 protons = atomic number 47 = ${agEx.name.toLowerCase()} (${agEx.sym}).`,
      `Charge = protons − electrons = ${agEx.protons} − ${agEx.electrons} = +${agEx.charge}, so it is the ion Ag⁺ (it lost one electron).`,
      `Neutrons = A − Z = ${agEx.A} − ${agEx.Z} = ${agEx.neutrons}.`,
    ], `${nucTxt(agEx.A, agEx.Z, 'Ag')}⁺: atomic # ${agEx.Z}, mass # ${agEx.A}, ${ionLine(agEx)}.`),
    example('Row 6: ³²₁₅P³⁻. Find atomic #, mass #, protons, electrons, neutrons.', [
      'Z = 15 and A = 32 come straight from the symbol; protons = 15.',
      `The 3− charge means 3 extra electrons: electrons = 15 − (−3) = ${pEx.electrons}.`,
      `Neutrons = 32 − 15 = ${pEx.neutrons} (the nucleus does not change when an ion forms).`,
    ], `P³⁻: atomic # ${pEx.Z}, mass # ${pEx.A}, ${ionLine(pEx)}.`),
    trap([
      '**Mass number is not on the periodic table.** The decimal number there (30.974 for P) is an average atomic mass. A mass number is a whole number for ONE isotope.',
      'Protons = electrons **only for a neutral atom**. For an ion: electrons = protons − charge. The ion Ag⁺ has 46 electrons but still 47 protons.',
      'Gaining electrons gives a **negative** charge. P³⁻ has MORE electrons than protons (18 vs 15), not fewer.',
      'Ions never change the number of protons or neutrons. Changing protons would make a different element.',
    ]),
  ]),

  section('c2-isotopes', 'Isotopes, ions, and mass number vs atomic mass', 1, [
    p('**Isotopes** are atoms of the same element (same number of protons) with different numbers of neutrons, so they have different mass numbers. They are named with the mass number: carbon-12, carbon-13, carbon-14. Chemical behavior is the same because the electrons are the same; only the mass (and nuclear stability) changes.'),
    table('Three isotopes of carbon', ['Isotope', 'Symbol', 'Protons', 'Neutrons', 'Electrons (neutral)'], [
      ['carbon-12', '¹²₆C', '6', '6', '6'],
      ['carbon-13', '¹³₆C', '6', '7', '6'],
      ['carbon-14', '¹⁴₆C', '6', '8', '6'],
    ], 'Same Z (protons), different A because the neutrons differ. Carbon-14 is radioactive; carbon-12 and -13 are stable.'),
    p('An **ion** is a charged atom. A **cation** (positive) lost electrons; an **anion** (negative) gained electrons. Use electrons = protons − charge:'),
    table('Ions at a glance', ['Ion', 'Protons', 'Electrons', 'Charge from', 'Example (with a mass number)'], [
      ['Na⁺', '11', '10', 'lost 1 e⁻', `${nucTxt(23, 11, 'Na')}⁺: ${ionLine(atomRow({ sym: 'Na', A: 23, charge: 1 }))}`],
      ['Cl⁻', '17', '18', 'gained 1 e⁻', `${nucTxt(35, 17, 'Cl')}⁻: ${ionLine(atomRow({ sym: 'Cl', A: 35, charge: -1 }))}`],
      ['Ca²⁺', '20', '18', 'lost 2 e⁻', `${nucTxt(40, 20, 'Ca')}²⁺: ${ionLine(atomRow({ sym: 'Ca', A: 40, charge: 2 }))}`],
      ['O²⁻', '8', '10', 'gained 2 e⁻', `${nucTxt(16, 8, 'O')}²⁻: ${ionLine(atomRow({ sym: 'O', A: 16, charge: -2 }))}`],
      ['Al³⁺', '13', '10', 'lost 3 e⁻', `${nucTxt(27, 13, 'Al')}³⁺: ${ionLine(atomRow({ sym: 'Al', A: 27, charge: 3 }))}`],
      ['Fe³⁺', '26', '23', 'lost 3 e⁻', `${nucTxt(56, 26, 'Fe')}³⁺: ${ionLine(atomRow({ sym: 'Fe', A: 56, charge: 3 }))}`],
    ]),
    table('Mass number vs atomic mass: never mix these up', ['', 'Mass number (A)', 'Atomic mass (periodic table)'], [
      ['What it is', 'Protons + neutrons of ONE isotope', 'Weighted average mass of all natural isotopes of an element'],
      ['Type of number', 'Whole number (26, 235)', 'Decimal (24.305, 126.90)'],
      ['Units', 'None (just a count)', 'amu (atomic mass units)'],
      ['Where you see it', 'Top-left of a nuclear symbol; after the name (uranium-235)', 'Under the element symbol on the periodic table'],
    ]),
    example('How many protons, neutrons and electrons are in ⁵⁶₂₆Fe³⁺?', [
      'Protons = Z = 26.',
      'Neutrons = A − Z = 56 − 26 = 30.',
      'The charge is 3+, so 3 electrons were lost: electrons = 26 − 3 = 23.',
    ], '26 protons, 30 neutrons, 23 electrons.'),
    example('Which of these are isotopes of each other: ¹²₆C, ¹⁴₇N, ¹⁴₆C, ¹³₆C?', [
      'Isotopes have the SAME atomic number (bottom) but different mass numbers (top).',
      'Carbon has Z = 6: ¹²₆C, ¹³₆C and ¹⁴₆C all share it.',
      '¹⁴₇N has Z = 7: it is nitrogen, not an isotope of carbon (even though it has the same mass number as ¹⁴₆C).',
    ], '¹²₆C, ¹³₆C and ¹⁴₆C are isotopes of carbon; ¹⁴₇N is a different element.'),
    trap([
      'Isotopes differ in **neutrons only**. Protons and electrons (in neutral atoms) are the same.',
      'Same mass number does not mean same element (¹⁴₆C and ¹⁴₇N). The **atomic number** decides the element.',
      'Do not subtract the charge in the wrong direction. Cation (+): electrons < protons. Anion (−): electrons > protons.',
    ]),
  ]),

  section('c2-avg-mass', 'Average atomic mass (and the Beanium lab)', 1, [
    p('Almost every element is a mixture of isotopes, so the mass on the periodic table is a **weighted average**: common isotopes count more than rare ones. That is why it is a decimal. The answer is always in **amu**.'),
    rule('Average atomic mass', 'Average = (fraction₁ × mass₁) + (fraction₂ × mass₂) + … where fraction = percent ÷ 100. The fractions must add up to 1 (100%).'),
    steps('Method', [
      'Turn each percent into a decimal (80.0% → 0.800).',
      'Multiply each decimal by the mass of that isotope (the mass number is fine for this class).',
      'Add all the products.',
      'Check: the average must lie BETWEEN the lightest and heaviest isotope and be closest to the most abundant isotope. If it does not, you made an error.',
    ]),
    example('Review #1: 80.0% iodine-127, 17.5% iodine-126, 2.5% iodine-128. Find the average atomic mass.', [
      ...iodine.parts.map(x => `${pn(x.pct / 100)} × ${x.mass} = ${pn(x.contribution)}`),
      `Add: ${iodine.parts.map(x => pn(x.contribution)).join(' + ')} = ${pn(iodine.total)} amu`,
      'Check: between 126 and 128 and closest to 127 (the most abundant isotope). ✓',
    ], `${pn(iodine.total)} amu, about ${f(iodine.total, 4)} amu (the periodic table shows 126.90 for iodine).`),
    example('Review #2: 71.5% zinc-65, 20.4% zinc-66, 8.1% zinc-67. Find the average atomic mass.', [
      ...zinc.parts.map(x => `${pn(x.pct / 100)} × ${x.mass} = ${pn(x.contribution)}`),
      `Add: ${zinc.parts.map(x => pn(x.contribution)).join(' + ')} = ${pn(zinc.total)} amu`,
      'Check: between 65 and 67, closest to 65 (71.5% is the most abundant). ✓',
    ], `${f(zinc.total, 3)} amu (3 sig figs; the percents have 3 or 2 sig figs, so 65.4 is the safe answer).`),
    p('**Beanium (the bean lab).** In the lab the colors of beans play the role of isotopes: same “element”, different masses. You were given the number of beans and the total mass of each color. You need two extra columns, then a weighted average:'),
    list([
      '**Average mass of one bean** = mass of beans ÷ number of beans (one value per color).',
      '**% of beans** = (beans of that color ÷ total beans) × 100.',
      '**Average atomic mass** = Σ (% as a decimal × average mass of one bean).',
      '**Shortcut / check:** total mass ÷ total number of beans gives the same answer.',
    ]),
    table('Review: Beanium', ['Isotope (color)', 'Number of beans', 'Mass of beans', 'Average mass of one bean (g)', '% of beans'],
      [...bean.rows.map(r => [r.name, String(r.count), `${f(r.mass, 4)} g`, f(r.each, 4), `${f(r.pct, 3)}%`]), ['Total', String(bean.count), `${f(bean.mass, 4)} g`, '—', '100%']],
      'The % of beans are rounded, so they may add to 100.1%. Do not worry: keep full calculator values until the end.'),
    example('Beanium: compute the average atomic mass from the table above.', [
      ...bean.rows.map(r => `${r.name}: (${f(r.pct / 100, 4)})(${f(r.each, 4)} g) = ${f(r.pct / 100 * r.each, 4)} g`),
      `Add: ${f(bean.average, 5)} g`,
      `Check with the shortcut: ${f(bean.mass, 4)} g ÷ ${bean.count} beans = ${f(bean.mass / bean.count, 5)} g. ✓`,
      `Sanity check: ${f(bean.average, 3)} g is between the brown bean (${f(bean.rows[1].each, 3)} g) and the black bean (${f(bean.rows[0].each, 3)} g) and closest to brown, the most common bean (${f(bean.rows[1].pct, 3)}%). ✓`,
    ], `Average atomic mass of Beanium ≈ ${f(bean.average, 3)} g per bean (3 sig figs).`),
    example('Harder (level 3): Copper is only copper-63 and copper-65 and has an average atomic mass of 63.55. What percent is copper-65? (Use masses 63 and 65.)', [
      'Let x = the fraction that is Cu-65. Then Cu-63 is 1 − x.',
      '63(1 − x) + 65x = 63.55 → 63 + 2x = 63.55',
      `2x = 0.55 → x = ${f(cuHeavyFrac, 3)} (that is ${f(cuHeavyFrac * 100, 3)}% Cu-65 and ${f((1 - cuHeavyFrac) * 100, 3)}% Cu-63)`,
      'Check: closer to 63 than 65, so Cu-63 should be the more common one. ✓',
    ], `${f(cuHeavyFrac * 100, 3)}% copper-65.`),
    trap([
      'Do **not** just average the masses (e.g. (126 + 127 + 128) ÷ 3). The percent weights matter.',
      'Convert the percent to a decimal first. 80.0 × 127 = 10,160 is not an atomic mass.',
      'The answer has to sit near the **most abundant** isotope. If your answer for 71.5% Zn-65 is 66.9, something is wrong.',
      'The unit is amu for atoms (grams for a bean). Do not forget it.',
    ]),
  ]),
]

// ---------- Sections 5-9: waves, c = λν, quantum theory, E = hν, Bohr ----------
const nu434 = lightCalc.nuFromLam(434e-9)
const lamRed = lightCalc.lamFromNu(4.3e14)
const nu925 = lightCalc.nuFromLam(925e-9)
const nuX = lightCalc.nuFromLam(1.00e-10)
const lam8 = lightCalc.lamFromNu(8.0e14)
const eRed = lightCalc.EfromNu(4.57e14)
const eRedWs = lightCalc.EfromNu(4.57e14, H_WS)
const e630 = lightCalc.EfromLam(630e-9)
const e630Ws = lightCalc.EfromLam(630e-9, H_WS)
const nu630 = lightCalc.nuFromLam(630e-9)
const e795 = lightCalc.EfromLam(795e-9)
const eIr = lightCalc.EfromNu(2.0e12)
const nuMicro = lightCalc.nuFromE(3.4e-25)
const eWs4 = lightCalc.EfromNu(2.68e6)
const eWs5 = lightCalc.EfromNu(6.165e14)
const lamWs5 = lightCalc.lamFromNu(6.165e14)
const lamWs6 = lightCalc.lamFromNu(1.5e15)
const eWs6 = lightCalc.EfromNu(1.5e15)
const lines = [[656, 'red', '3 → 2'], [486, 'blue-green', '4 → 2'], [434, 'blue-violet', '5 → 2'], [410, 'violet', '6 → 2']]
  .map(([nmv, color, jump]) => ({ nmv, color, jump, nu: lightCalc.nuFromLam(nmv * 1e-9), E: lightCalc.EfromLam(nmv * 1e-9) }))
const regionRows = [
  ['Radio waves (TV is just above radio on the class chart)', '> 1 m', `< ${s(3e8, 1)} Hz`, `< ${s(H * 3e8, 2)} J`, 'AM/FM radio, TV broadcast'],
  ['Microwaves', '1 mm to 1 m', `${s(3e8, 1)} to ${s(3e11, 1)} Hz`, `${s(H * 3e8, 2)} to ${s(H * 3e11, 2)} J`, 'Microwave ovens, radar, Wi-Fi'],
  ['Infrared (IR)', '700 nm to 1 mm', `${s(3e11, 1)} to ${s(4.3e14, 2)} Hz`, `${s(H * 3e11, 2)} to ${s(H * 4.3e14, 2)} J`, 'Heat, remote controls, night vision'],
  ['Visible light', '400 nm to 700 nm', `${s(4.3e14, 2)} to ${s(7.5e14, 2)} Hz`, `${s(H * 4.3e14, 2)} to ${s(H * 7.5e14, 2)} J`, 'What your eyes see (red → violet)'],
  ['Ultraviolet (UV)', '10 nm to 400 nm', `${s(7.5e14, 2)} to ${s(3e16, 1)} Hz`, `${s(H * 7.5e14, 2)} to ${s(H * 3e16, 2)} J`, 'Sunburn, black lights, sterilizing'],
  ['X-rays', '0.01 nm to 10 nm', `${s(3e16, 1)} to ${s(3e19, 1)} Hz`, `${s(H * 3e16, 2)} to ${s(H * 3e19, 2)} J`, 'Medical imaging'],
  ['Gamma rays (cosmic rays are at the far end of the class chart)', '< 0.01 nm', `> ${s(3e19, 1)} Hz`, `> ${s(H * 3e19, 2)} J`, 'Nuclear decay, cancer treatment'],
]

export const sectionsB = [
  section('c2-waves', 'Waves and the electromagnetic spectrum', 1, [
    p('Light is an **electromagnetic wave**. Every kind of electromagnetic radiation, from radio waves to gamma rays, travels through empty space at the same speed: **c = 3.00 × 10⁸ m/s**. What makes them different is their wavelength, frequency and energy.'),
    table('Wave vocabulary (from your notes and worksheet)', ['Term', 'Symbol', 'Meaning', 'Units'], [
      ['Wavelength', 'λ (lambda)', 'Length of one complete wave: crest to crest (or trough to trough).', 'm, nm (1 nm = 10⁻⁹ m)'],
      ['Frequency', 'ν (nu)', 'How many waves pass a point per second.', 'Hertz: 1 Hz = 1/s = s⁻¹'],
      ['Amplitude', 'A', 'Distance from the center (equilibrium) line to the top of a crest or bottom of a trough.', 'Same units as height'],
      ['Crest / trough', '—', 'The highest point / lowest point of a wave.', '—'],
      ['Speed', 'c', 'Speed = wavelength × frequency. For light in a vacuum it is always 3.00 × 10⁸ m/s.', 'm/s'],
    ]),
    p('**Amplitude and energy.** Your worksheet says amplitude “measures the energy of a transverse wave.” A bigger amplitude means a brighter, more intense beam. But the energy of **one photon** depends only on its frequency (E = hν, later in this chapter), not on how tall the wave is.'),
    p('**Drawing a wave (Wave Calculations WS #1).** High frequency = lots of waves squeezed into the same distance, so each wave is short (short wavelength). Low frequency = only a few long, stretched-out waves (long wavelength). Draw them with the same amplitude so the only difference is how many crests you fit in.'),
    figure('em-spectrum'),
    p('Memorize the order of the spectrum from **lowest frequency (longest wavelength, lowest energy)** to **highest frequency (shortest wavelength, highest energy)**:'),
    p('**radio → microwave → infrared → visible → ultraviolet → X-ray → gamma**'),
    tip('Raging Martians Invaded Venus Using X-ray Guns = Radio, Microwave, Infrared, Visible, Ultraviolet, X-ray, Gamma. (Your teacher’s chart also lists TV just above radio and cosmic rays beyond gamma.) Visible colors from long to short wavelength: **ROY G BIV**: red, orange, yellow, green, blue, indigo, violet.'),
    table('Typical values for each region (approximate; books vary slightly)', ['Region', 'Wavelength', 'Frequency', 'Energy of one photon (E = hν)', 'Everyday example'], regionRows),
    table('Direction of change along the spectrum', ['Moving from radio toward gamma…', 'Frequency ν', 'Wavelength λ', 'Photon energy E'], [
      ['Going this way', 'increases', 'decreases', 'increases'],
      ['Radio waves (the extreme)', 'lowest', 'longest', 'lowest'],
      ['Gamma rays (the extreme)', 'highest', 'shortest', 'highest'],
    ]),
    rule('Two relationships to know cold (Wave WS #10 and #11)', '**Frequency and wavelength are INVERSE** (one goes up, the other goes down). **Frequency and energy are DIRECT** (E = hν, so doubling ν doubles E). So wavelength and energy are inverse too.'),
    example('Which has the highest frequency, the shortest wavelength, and the most energy per photon: microwaves, ultraviolet, or infrared?', [
      'Order from low to high frequency: radio < microwave < infrared < visible < ultraviolet.',
      'So ultraviolet is highest in frequency of the three.',
      'Highest frequency = shortest wavelength (inverse) and = highest energy (E = hν, direct).',
    ], 'Ultraviolet for all three.'),
    trap([
      'Do not reverse the order. Radio is the LOW-frequency, LONG-wavelength end; gamma is the HIGH-frequency, SHORT-wavelength end.',
      'Wavelength and frequency do **not** rise together: they are inverse. A higher-frequency wave has a shorter wavelength.',
      '“Red has more energy because it is warm” is wrong: violet photons carry more energy than red photons because violet has the higher frequency.',
      'Frequency in **Hz = 1/s**. If you ever get “m/s” or “s” for a frequency, you flipped something.',
    ]),
    beyond('Class chart quirks', 'Your teacher’s chart labels “cosmic rays” past gamma rays. In real physics cosmic rays are mostly fast-moving particles (protons and nuclei), not electromagnetic waves, and the boundaries between regions overlap. Use the class order for the exam.'),
  ]),

  section('c2-c-equation', 'c = λν: wavelength and frequency', 1, [
    rule('The wave equation', '**c = λν**, so **ν = c ÷ λ** and **λ = c ÷ ν**. c = 3.00 × 10⁸ m/s. λ must be in **meters**; ν is in **hertz (s⁻¹)**.'),
    steps('Method for every light problem', [
      'Write what you are given (λ, ν or E) and what you need.',
      'Convert wavelength to meters FIRST: nm × (1 m ÷ 10⁹ nm). Example: 434 nm = 4.34 × 10⁻⁷ m.',
      'Pick the equation: λ ↔ ν uses c = λν. (Energy problems are in the next section.)',
      'Substitute with units and use parentheses on a calculator: (3.00×10^8) ÷ (4.34×10^−7).',
      'Round to the fewest significant figures in your givens (c = 3.00 × 10⁸ has 3 sig figs, so 3 sig figs is the most you can ever have in these problems).',
    ]),
    table('Wavelength unit conversions', ['Unit', 'In meters', 'To get meters'], [
      ['nanometer (nm)', '10⁻⁹ m', 'multiply by 10⁻⁹ (or divide by 10⁹)'],
      ['micrometer (µm)', '10⁻⁶ m', 'multiply by 10⁻⁶'],
      ['picometer (pm)', '10⁻¹² m', 'multiply by 10⁻¹²'],
      ['centimeter (cm)', '10⁻² m', 'multiply by 10⁻²'],
      ['millimeter (mm)', '10⁻³ m', 'multiply by 10⁻³'],
    ], 'These come from your Chemistry Conversions and Constants sheet (nano = 10⁻⁹, micro = 10⁻⁶, pico = 10⁻¹²).'),
    example('Class example: find the frequency of a photon with a wavelength of 434 nm.', [
      `λ = 434 nm → ${s(434e-9, 3)} m`,
      'c = λν → ν = c ÷ λ',
      `ν = (3.00 × 10⁸ m/s) ÷ (${s(434e-9, 3)} m) = ${s(nu434, 3)} s⁻¹`,
    ], `${s(nu434, 3)} Hz`),
    example('Review #2: what is the wavelength of a red light wave whose frequency is 4.3 × 10¹⁴ Hz?', [
      'λ = c ÷ ν  (no conversion needed: ν is already in Hz)',
      `λ = (3.00 × 10⁸ m/s) ÷ (4.3 × 10¹⁴ s⁻¹) = ${s(lamRed, 3)} m`,
      `Round to 2 sig figs (4.3 has 2): ${s(lamRed, 2)} m. In nanometers that is ${f(lamRed * 1e9, 2)} nm, right at the red end of the visible spectrum. ✓`,
    ], `${s(lamRed, 2)} m (about 700 nm)`),
    example('Review #3: calculate the frequency of an “X-ray” wave that has a wavelength of 925 nm.', [
      `λ = 925 nm = ${s(925e-9, 3)} m`,
      `ν = c ÷ λ = (3.00 × 10⁸ m/s) ÷ (${s(925e-9, 3)} m) = ${s(nu925, 3)} Hz`,
      'Compute it exactly as the problem asks. (Real-world note: 925 nm is actually infrared light, not an X-ray, but the arithmetic is identical.)',
    ], `${s(nu925, 3)} Hz`),
    example('Wave WS #3: an X-ray machine emits electromagnetic radiation with λ = 1.00 × 10⁻¹⁰ m. What is the frequency?', [
      'The wavelength is already in meters, so go straight to ν = c ÷ λ.',
      `ν = (3.00 × 10⁸ m/s) ÷ (1.00 × 10⁻¹⁰ m) = ${s(nuX, 3)} s⁻¹`,
    ], `${s(nuX, 3)} Hz  (a very high frequency: X-rays are near the top of the spectrum)`),
    example('Wave WS #7: calculate the wavelength of radiation with a frequency of 8.0 × 10¹⁴ Hz.', [
      'λ = c ÷ ν',
      `λ = (3.00 × 10⁸ m/s) ÷ (8.0 × 10¹⁴ s⁻¹) = ${s(lam8, 3)} m`,
      `Round to 2 sig figs: ${s(lam8, 2)} m = ${f(lam8 * 1e9, 2)} nm, right at the violet / ultraviolet border of visible light (about 400 nm). ✓`,
    ], `${s(lam8, 2)} m`),
    trap([
      '**Forgetting nm → m** is the #1 mistake. If λ is in nm and you skip the conversion, your frequency is off by a factor of a billion.',
      'ν = c ÷ λ, not λ ÷ c. Check units: m/s ÷ m = 1/s = Hz. If your unit comes out wrong, flip.',
      'On a calculator type (3.00×10^8) ÷ (4.34×10^−7) with parentheses. Typing 3.00×10^8 ÷ 4.34×10^−7 without them can multiply by 10⁻⁷ instead of dividing.',
      'Frequency is **not** the number of nanometers: do not mix up “1/s” and “m”.',
    ]),
    tip('Sanity check with the order of the spectrum: visible light has ν around 10¹⁴ Hz and λ around 10⁻⁷ m. X-rays have ν near 10¹⁸ Hz and λ near 10⁻¹⁰ m. If your answer is wildly off from the neighborhood, recheck the conversion.'),
  ]),

  section('c2-quantum', 'Quantum theory: Planck, Einstein and wave-particle duality', 2, [
    p('By 1900 physicists treated light as a **wave** and matter as **particles**. Two discoveries broke that picture.'),
    table('Quantum theory timeline (from your notes)', ['Who / when', 'What they observed', 'What they concluded'], [
      ['Planck, 1900', 'The light emitted by hot objects (like glowing metal in a furnace).', 'Energy is given off in small, specific amounts called **quanta**. A **quantum** is the minimum amount of energy that can change. Think of a staircase (quantum) rather than a ramp (classical): you can only be on a step.'],
      ['Einstein, 1905', 'The photoelectric effect: shining light on a metal can knock electrons out of the metal, but only if the light has high enough frequency. Dim high-frequency light works; bright low-frequency light does not.', 'Light comes in packets called **photons**. Each photon carries one quantum of energy. One photon with enough energy ejects one electron. So light behaves like both a wave and a particle: **wave-particle duality**.'],
      ['Electrons (later work, e.g. the double-slit experiment)', 'Electrons fired through two slits make an interference (wave) pattern, yet are detected one at a time (particle).', 'Matter also has wave-particle duality: electrons can behave as both a wave and a particle. This idea leads straight to Schrödinger’s model.'],
    ]),
    rule('Photon', 'A **photon** is a particle of light that carries one quantum of energy. It has no charge and no mass. The photon’s energy is **directly proportional to its frequency**: **E = hν**, where h = Planck’s constant.'),
    list([
      '**Wave evidence for light:** it has wavelength and frequency; it can interfere and diffract (the double-slit pattern).',
      '**Particle evidence for light:** the photoelectric effect and Planck’s quanta: energy comes in individual packets (photons).',
      '**Duality** means BOTH descriptions are needed: light is not purely a wave or purely a particle.',
    ]),
    table('Photoelectric effect: what happens if I change…', ['Change', 'Result', 'Why'], [
      ['Use higher-frequency light (above the metal’s threshold)', 'Electrons are ejected (with extra energy to spare)', 'Each photon has E = hν, which is large enough to free an electron.'],
      ['Use lower-frequency light (below the threshold)', 'NO electrons come out, however bright the light', 'No single photon has enough energy; photons cannot pool their energy.'],
      ['Make the light brighter at the same (high) frequency', 'MORE electrons come out, each with the same energy', 'More photons arrive per second, but each photon is the same.'],
    ]),
    trap([
      'Brighter light does **not** mean more energetic photons. Frequency decides the energy of each photon; brightness only decides how many photons arrive.',
      'Planck (1900) = **quanta** from hot objects. Einstein (1905) = **photoelectric effect** and photons. Do not swap the years or the discoveries.',
      'Wave-particle duality is not “sometimes a wave, sometimes a particle at random”: it means light and electrons have both kinds of properties, shown by different experiments.',
    ]),
    beyond('The photoelectric equation', 'Einstein’s full relationship is KE of the ejected electron = hν − Φ, where Φ (the work function) is the minimum energy needed to free an electron from that metal. If hν < Φ, no electrons escape. Einstein won the 1921 Nobel Prize in Physics for explaining the photoelectric effect (not for relativity).'),
  ]),

  section('c2-photon-energy', 'E = hν and E = hc/λ: the energy of one photon', 1, [
    rule('Photon energy', '**E = hν** (frequency known) and **E = hc ÷ λ** (wavelength known; it comes from substituting ν = c ÷ λ). E is in **joules (J)** for ONE photon. h = Planck’s constant, c = speed of light.'),
    table('Constants (class house rules)', ['Constant', 'Value you use', 'Where it comes from'], [
      ['Speed of light, c', '3.00 × 10⁸ m/s', 'Reference sheet and worksheets'],
      ['Planck’s constant, h', '6.63 × 10⁻³⁴ J·s', 'Class reference sheet “Chemistry Conversions and Constants”'],
      ['h on the wave notes/worksheet', '6.6262 × 10⁻³⁴ J·s', 'Printed on the Waves & Particles notes and the Wave Calculations worksheet'],
    ], 'The two values of h differ by only 0.06%, so answers agree to 3 significant figures (occasionally the last digit differs by 1). Use 6.63 unless a worksheet tells you otherwise.'),
    table('Which equation? (the decision table)', ['You are given…', 'You want…', 'Use…'], [
      ['wavelength λ', 'frequency ν', 'c = λν → ν = c ÷ λ'],
      ['frequency ν', 'wavelength λ', 'λ = c ÷ ν'],
      ['frequency ν', 'energy E', 'E = hν'],
      ['wavelength λ (nm → m first!)', 'energy E', 'E = hc ÷ λ (or find ν first, then E = hν: same answer)'],
      ['energy E', 'frequency ν', 'ν = E ÷ h'],
      ['energy E', 'wavelength λ', 'λ = hc ÷ E'],
    ]),
    rule('Direct and inverse', 'E is **directly proportional** to ν (double ν → double E) and **inversely proportional** to λ (double λ → half the E). Violet light has MORE energy per photon than red; radio waves have LESS energy than X-rays.'),
    example('Class example: find the energy of a red photon with a frequency of 4.57 × 10¹⁴ Hz.', [
      'Frequency is given, so E = hν.',
      `E = (6.63 × 10⁻³⁴ J·s)(4.57 × 10¹⁴ s⁻¹) = ${s(eRed, 3)} J`,
      `With the worksheet value 6.6262 × 10⁻³⁴: ${s(eRedWs, 3)} J, the same to 3 sig figs.`,
    ], `${s(eRed, 3)} J`),
    example('Wave Calculations WS #1: how many joules of energy are in one photon of orange light with λ = 630 nm?', [
      `Convert first: 630 nm = ${s(630e-9, 3)} m`,
      'Wavelength is given, so E = hc ÷ λ.',
      `E = (6.63 × 10⁻³⁴ J·s)(3.00 × 10⁸ m/s) ÷ (${s(630e-9, 3)} m) = ${s(e630, 4)} J`,
      `Round: ${s(e630, 2)} J if you treat 630 as 2 sig figs (${s(e630, 3)} J if you treat it as 3). With h = 6.6262 × 10⁻³⁴ you get ${s(e630Ws, 3)} J.`,
      `Two-step check: ν = c ÷ λ = ${s(nu630, 3)} Hz, then E = hν = ${s(lightCalc.EfromNu(nu630), 3)} J. ✓`,
    ], `${s(e630, 2)} J (${s(e630, 3)} J with 3 sig figs)`),
    example('Review #1: find the energy of an infrared photon whose frequency is 2.0 × 10¹² Hz.', [
      'E = hν',
      `E = (6.63 × 10⁻³⁴ J·s)(2.0 × 10¹² s⁻¹) = ${s(eIr, 4)} J`,
      `Round to 2 sig figs (2.0 has 2): ${s(eIr, 2)} J. That is a small energy, as expected for infrared.`,
    ], `${s(eIr, 2)} J`),
    example('Review #4: what is the energy of a “cosmic ray” photon whose wavelength is 795 nm?', [
      `λ = 795 nm = ${s(795e-9, 3)} m`,
      `E = hc ÷ λ = (6.63 × 10⁻³⁴)(3.00 × 10⁸) ÷ (${s(795e-9, 3)}) = ${s(e795, 4)} J`,
      'Compute as asked. (In reality 795 nm is near-infrared light, not a cosmic ray, but the method does not change.)',
    ], `${s(e795, 3)} J`),
    example('Review #5: find the frequency of a microwave that carries 3.4 × 10⁻²⁵ J of energy.', [
      'Energy is given and frequency is wanted: E = hν → ν = E ÷ h.',
      `ν = (3.4 × 10⁻²⁵ J) ÷ (6.63 × 10⁻³⁴ J·s) = ${s(nuMicro, 4)} s⁻¹`,
      `Round to 2 sig figs: ${s(nuMicro, 2)} Hz. Check: that falls between radio and microwave frequencies. ✓`,
    ], `${s(nuMicro, 2)} Hz`),
    example('Wave WS #5: a photon has ν = 6.165 × 10¹⁴ Hz. Calculate its energy and its wavelength.', [
      `E = hν = (6.63 × 10⁻³⁴)(6.165 × 10¹⁴) = ${s(eWs5, 4)} J (about ${s(eWs5, 3)} J)`,
      `λ = c ÷ ν = (3.00 × 10⁸) ÷ (6.165 × 10¹⁴) = ${s(lamWs5, 4)} m (about ${s(lamWs5, 3)} m = ${f(lamWs5 * 1e9, 3)} nm, blue-green light)`,
      'Because c and h are only given to 3 sig figs, report 3 sig figs.',
    ], `E ≈ ${s(eWs5, 3)} J, λ ≈ ${s(lamWs5, 3)} m`),
    example('Wave WS #6: calculate the wavelength and energy of light with ν = 1.5 × 10¹⁵ Hz.', [
      `λ = c ÷ ν = (3.00 × 10⁸) ÷ (1.5 × 10¹⁵) = ${s(lamWs6, 3)} m`,
      `E = hν = (6.63 × 10⁻³⁴)(1.5 × 10¹⁵) = ${s(eWs6, 4)} J`,
      `Round both to 2 sig figs: λ = ${s(lamWs6, 2)} m (200 nm, ultraviolet); E = ${s(eWs6, 2)} J.`,
    ], `λ = ${s(lamWs6, 2)} m, E = ${s(eWs6, 2)} J`),
    example('Wave WS #4: a photon has a frequency of 2.68 × 10⁶ Hz. Calculate its energy.', [
      'E = hν',
      `E = (6.63 × 10⁻³⁴ J·s)(2.68 × 10⁶ s⁻¹) = ${s(eWs4, 4)} J`,
    ], `${s(eWs4, 3)} J (a tiny energy: radio frequency)`),
    trap([
      '**Never** use E = hν with a wavelength, or E = hc ÷ λ with a frequency. Match the equation to what is given.',
      'Convert nm to m before using hc ÷ λ. The combined constant hc is about 1.99 × 10⁻²⁵ J·m: a 500 nm photon is 1.99 × 10⁻²⁵ ÷ 5.00 × 10⁻⁷ ≈ 4.0 × 10⁻¹⁹ J.',
      'This is the energy of ONE photon, in joules. Do not multiply by Avogadro’s number unless the question asks for a mole of photons.',
      'Frequency and wavelength are inverse, but **energy and frequency are direct**. A shorter wavelength means a bigger energy.',
      'Do not round the answer to fewer than the sig figs of your givens, and do not round in the middle of the calculation.',
    ]),
  ]),

  section('c2-bohr', 'The Bohr model, line spectra, and Schrödinger’s electron cloud', 2, [
    p('Bohr (1913) explained **why hydrogen gives off only certain colors of light** by saying electrons can only exist at certain energies.'),
    list([
      '**Energy levels:** electrons exist only in orbits with specific amounts of energy, called energy levels (numbered 1, 2, 3, … outward from the nucleus).',
      'Therefore an electron can only **gain or lose certain amounts of energy**: the difference between two levels.',
      'Therefore **only certain photons are produced**: the photon’s energy equals the difference in energy between the two levels.',
      'Bohr’s calculated energies matched the **IR, visible and UV lines of the hydrogen atom**.',
    ]),
    p('**Ground state and excited state.** The **ground state** is the lowest-energy arrangement (the electron sits in the lowest level available). When energy goes IN (heat, electricity), the electron jumps up to an **excited state**. Excited states do not last: the electron falls back down and a **photon goes OUT** with energy E = E(higher level) − E(lower level).'),
    table('Energy in, photon out', ['Step', 'What happens to the electron', 'What the atom does'], [
      ['1. Ground state', 'In the lowest available level', 'Nothing: stable'],
      ['2. Energy in', 'Absorbs a specific amount of energy and jumps UP', 'Excited state'],
      ['3. Falls back', 'Drops DOWN to a lower level', 'Gives off a photon whose energy = the level difference'],
    ]),
    p('**Line-emission spectrum.** If you pass light from a glowing gas through a prism, you do NOT see a continuous rainbow. You see a few **sharp, bright lines** at specific colors, because only certain energy jumps are possible so only certain photons are made. Each element has its own pattern of lines, its **atomic fingerprint**, which is how we identify elements in distant stars, flame tests, and neon signs. (White light from a bulb gives a continuous rainbow; a gas tube gives a line spectrum.)'),
    table('Hydrogen’s four visible lines (the colored lines on the class slide)', ['Jump', 'Wavelength', 'Color', 'Frequency', 'Photon energy E = hc/λ'],
      lines.map(l => [l.jump, `${l.nmv} nm`, l.color, `${s(l.nu, 3)} Hz`, `${s(l.E, 3)} J`]),
      'All four fall to level 2. A BIGGER energy drop gives a photon with a higher frequency, a shorter wavelength and more energy: the 6 → 2 jump (410 nm) is the largest of the four.'),
    example('Why does hydrogen gas show a few separate lines instead of a rainbow?', [
      'Electrons in hydrogen can only be in certain energy levels.',
      'So they can only make certain jumps, and each jump releases a photon with one specific energy (one specific wavelength).',
      'A prism spreads those few wavelengths out as separate lines, with dark gaps between them where no photons exist.',
    ], 'Only certain energy levels exist, so only certain photons are produced: a line-emission spectrum instead of a continuous rainbow.'),
    example('The 486 nm line of hydrogen is made when an electron falls from level 4 to level 2. What is the energy of that photon?', [
      `λ = 486 nm = ${s(486e-9, 3)} m`,
      `E = hc ÷ λ = (6.63 × 10⁻³⁴ J·s)(3.00 × 10⁸ m/s) ÷ (${s(486e-9, 3)} m) = ${s(lightCalc.EfromLam(486e-9), 3)} J`,
      'That equals the energy difference between level 4 and level 2 in the hydrogen atom (the atom loses this much energy as it emits the photon).',
    ], `${s(lightCalc.EfromLam(486e-9), 3)} J`),
    table('Bohr vs Schrödinger', ['', 'Bohr model (1913)', 'Schrödinger / quantum mechanical model (1926)'], [
      ['Electron picture', 'Particle on a fixed circular path (orbit), like a planet', 'Wave: an electron cloud with no fixed path'],
      ['Energy', 'Fixed energy levels (quantized)', 'Fixed energy levels (quantized) too'],
      ['Location', 'Exact orbit at each level', 'Orbital = a region where the electron is most likely to be found'],
      ['Works for', 'Only hydrogen (one electron)', 'All atoms'],
      ['Status', 'Replaced', 'Accepted today'],
    ]),
    trap([
      'An electron that **falls** to a lower level **emits** a photon. An electron that **absorbs** energy **rises** to a higher level. Do not reverse these.',
      'The photon’s energy equals the **difference** between two levels, not the energy of one level.',
      'A line spectrum is **not** a rainbow. A rainbow (continuous) means every wavelength is present.',
      'Bohr’s model only worked for **hydrogen**. It fails for every atom with more than one electron.',
      'Schrödinger’s **orbitals** are regions of probability, not orbits. “Orbit” belongs to Bohr.',
    ]),
    beyond('Bohr’s hydrogen energy formula', 'For hydrogen, E(n) = −2.18 × 10⁻¹⁸ J ÷ n². The 3 → 2 jump releases 2.18 × 10⁻¹⁸ × (1/4 − 1/9) = 3.03 × 10⁻¹⁹ J, which matches the 656 nm red line from the table above. You do not need this on the exam, but it shows how the same E = hc/λ connects the spectrum to energy levels.'),
  ]),
]

// ---------- Sections 10-16: radiation, nuclear equations, half-life, strategy, traps, enrichment ----------
const poChain = decay(nuclide('Po', 215), 'beta decay').product
const chain2 = decay(poChain, 'beta decay').product
const chain3 = decay(chain2, 'alpha capture').product
const chain4 = decay(chain3, 'positron decay').product
const poEx = decaySteps(nuclide('Po', 210), 'alpha emission')
const poHalf = hlSteps({ mi: [80.0, 3], t12: [138, 3], time: [414, 3] }, 'mf', 3, { m: 'g', t: 'days' })
const nu410 = lightCalc.nuFromLam(410e-9)
const e410 = lightCalc.EfromLam(410e-9)
const e656 = lightCalc.EfromLam(656e-9)
const halfRows = Array.from({ length: 11 }, (_, n) => [String(n), n === 0 ? '1' : `1/${2 ** n}`, `${p3(100 * remaining(n))}%`, `${p3(100 * remaining(n))} g`])
const co60Rows = Array.from({ length: 6 }, (_, n) => [String(n), n === 0 ? '0 y' : `${p4(5.27 * n)} y`, `${p3(10 * remaining(n))} g`])

export const sectionsC = [
  section('c2-radiation', 'Nuclear radiation: alpha, beta, positron and gamma', 1, [
    p('**Chemical reactions** rearrange **electrons** (they are stolen, lost or shared) and never change the element. **Nuclear reactions** rearrange **protons and neutrons inside the nucleus** to form a more stable nucleus, and the element itself usually changes. Unstable nuclei give off particles or energy in a process called **radioactive decay** (Becquerel discovered this in 1896). Atoms with **short half-lives are less stable**.'),
    table('The four types of radiation on your review', ['Particle', 'Nuclear symbol', 'Charge', 'What it is', 'Minimum substance that blocks it'], [
      ['Alpha (α)', `${PART.alpha}  (mass 4)`, '+2', 'A helium nucleus: 2 protons + 2 neutrons. Heavy and slow.', 'A sheet of paper (or skin)'],
      ['Beta (β⁻)', `${PART.beta}  (mass ≈ 0)`, '−1', 'A high-speed electron that comes from the nucleus.', 'Thin sheet of aluminum (foil) or thin metal'],
      ['Positron (β⁺)', `${PART.positron}  (mass ≈ 0)`, '+1', 'A “positively charged electron” (anti-electron). It destroys itself when it meets an electron (annihilation).', 'Same as beta: thin aluminum or thin metal'],
      ['Gamma (γ)', `${PART.gamma}`, '0', 'Pure high-energy electromagnetic radiation (a photon). No mass, no charge.', 'Thick lead (several cm) or thick concrete'],
    ], 'Standard textbook answers. Your teacher’s key may list a thicker barrier (such as lead) for beta and positrons. Lead also stops them, but “minimum” means the thinnest barrier that works. Write what your teacher taught if it differs.'),
    figure('penetration'),
    table('Penetrating power vs ionizing power', ['Radiation', 'Penetrating power', 'Ionizing (damage to cells nearby)', 'Why'], [
      ['Alpha', 'Lowest', 'Highest', 'Large (+2) and heavy: it hits atoms and loses energy fast.'],
      ['Beta / positron', 'Medium', 'Medium', 'Small and light, charge ±1, moves very fast.'],
      ['Gamma', 'Highest', 'Lowest', 'No charge or mass, so it goes through most things; blocking it takes dense material.'],
    ]),
    p('**Where do the particles come from?** The electron in beta decay was NOT orbiting the atom: inside the nucleus a neutron changes into a proton and an electron (n → p⁺ + e⁻), and the electron flies out. In positron decay a proton changes into a neutron and a positron (p⁺ → n + e⁺). In **electron capture** (also called **beta capture** in class), the nucleus absorbs an electron from the electron cloud and a proton becomes a neutron (p⁺ + e⁻ → n). Alpha decay ejects 2 protons and 2 neutrons together.'),
    tip('Penetration order: **α < β < γ** (alpha weakest, gamma strongest). Blockers: **paper → aluminum → lead/concrete**.'),
    example('A particle has mass number 4 and atomic number 2. Another has mass number 0 and atomic number +1. A third has mass number 0 and atomic number 0. Name them.', [
      'Mass 4, charge +2 is a helium nucleus: alpha, ⁴₂He.',
      'Mass 0 (nearly), charge +1 is a positron, ⁰₊₁e. (An electron would be ⁰₋₁e.)',
      'Mass 0 and charge 0 is a gamma ray, ⁰₀γ.',
    ], 'Alpha ⁴₂He; positron ⁰₊₁e; gamma ⁰₀γ.'),
    trap([
      '**Beta ≠ gamma.** Beta particles are electrons (charge −1); gamma rays are energy (charge 0). They are not the same thing.',
      'A **positron** is not a proton. It has the same tiny mass as an electron but a +1 charge.',
      'Alpha is the largest and **least** penetrating (stopped by paper), not the most. Gamma needs the thickest shield.',
      'Beta particle ⁰₋₁e: the bottom number is its **charge**, not an atomic number of an element.',
    ]),
  ]),

  section('c2-nuclear-eq', 'Writing and balancing nuclear equations', 1, [
    rule('The one rule', 'In a nuclear equation the **mass numbers (top)** add up to the same total on both sides, and the **atomic numbers (bottom)** add up to the same total on both sides. Balance the tops and bottoms **separately**. Then use the atomic number to name the new element on the periodic table.'),
    rule('Class wording: emission, decay and capture', '**Emission = decay**: the particle is given off, so it is a **PRODUCT** (right side). **Capture**: the particle is absorbed by the nucleus, so it is a **REACTANT** (left side). **Beta capture = electron capture**: ⁰₋₁e on the LEFT. Alpha capture: ⁴₂He on the left. Positron capture: ⁰₊₁e on the left.'),
    table('Patterns: how A and Z change (parent → new nuclide)', ['Process', 'Particle is…', 'Mass number A', 'Atomic number Z', 'New element is…'], [
      ['Alpha decay / emission', `product ${PART.alpha}`, 'decreases by 4', 'decreases by 2', '2 places LEFT'],
      ['Beta decay / emission', `product ${PART.beta}`, 'no change', 'increases by 1', '1 place RIGHT'],
      ['Positron decay / emission', `product ${PART.positron}`, 'no change', 'decreases by 1', '1 place LEFT'],
      ['Gamma emission', `product ${PART.gamma}`, 'no change', 'no change', 'same element (loses energy)'],
      ['Alpha capture', `reactant ${PART.alpha}`, 'increases by 4', 'increases by 2', '2 places RIGHT'],
      ['Beta (electron) capture', `reactant ${PART.beta}`, 'no change', 'decreases by 1', '1 place LEFT'],
      ['Positron capture', `reactant ${PART.positron}`, 'no change', 'increases by 1', '1 place RIGHT'],
    ], 'Notice: beta decay and positron capture both raise Z by 1; positron decay and electron (beta) capture both lower Z by 1.'),
    steps('Method: “X-A undergoes ____”', [
      'Write the parent nuclide with its mass number (top) and atomic number (bottom), looking Z up on the periodic table.',
      'Decide the side from the wording: emission/decay → particle on the right (product); capture → particle on the left (reactant).',
      'Write the particle with its numbers: ⁴₂He (alpha), ⁰₋₁e (beta), ⁰₊₁e (positron).',
      'Balance the TOP numbers, then the BOTTOM numbers, to find the new nuclide.',
      'Name the new element from its atomic number and write it as symbol with both numbers.',
      'Check: add the tops on each side, add the bottoms on each side. Both must match.',
    ]),
    p('**Worked examples from your Nuclear Worksheet** (the teacher’s three examples): thorium-232 undergoes alpha decay: ²³²₉₀Th → ⁴₂He + ²²⁸₈₈Ra. Uranium-239 undergoes beta decay: ²³⁹₉₂U → ⁰₋₁e + ²³⁹₉₃Np. Polonium-210 undergoes beta capture: ²¹⁰₈₄Po + ⁰₋₁e → ²¹⁰₈₃Bi. Now the seven equations from the **Unit 2 review** one at a time:'),
    eqEx('Review: uranium-235 undergoes alpha emission.', 'U', 235, 'alpha emission'),
    eqEx('Review: thorium-231 undergoes beta capture.', 'Th', 231, 'beta capture'),
    eqEx('Review: protactinium-231 undergoes alpha decay.', 'Pa', 231, 'alpha decay'),
    eqEx('Review: actinium-227 undergoes positron decay.', 'Ac', 227, 'positron decay'),
    eqEx('Review: Th-227 undergoes alpha capture.', 'Th', 227, 'alpha capture'),
    eqEx('Review: Ra-223 undergoes beta emission.', 'Ra', 223, 'beta emission'),
    eqEx('Review: Rn-219 undergoes alpha capture.', 'Rn', 219, 'alpha capture'),
    p('**Filling in a missing piece** (Exercise 21.2a on your Nuclear WS). One species is blank: subtract to find its mass number and atomic number, then identify it. If A = 4 and Z = 2 it is alpha; A = 0 and Z = −1 is beta; A = 0 and Z = +1 is a positron; otherwise name the element from Z.'),
    example(`Fill in the blank: [?] → ${nucTxt(209, 82, 'Pb')} + ${PART.alpha}`, [
      'The blank is on the LEFT (the parent), so its numbers must equal the sum of the products.',
      `Mass number: 209 + 4 = ${balance([null], [nuclide('Pb', 209), { ...PARTICLES.alpha, kind: 'alpha' }]).A}. Atomic number: 82 + 2 = ${balance([null], [nuclide('Pb', 209), { ...PARTICLES.alpha, kind: 'alpha' }]).Z}.`,
      `Atomic number ${balance([null], [nuclide('Pb', 209), { ...PARTICLES.alpha, kind: 'alpha' }]).Z} is ${balance([null], [nuclide('Pb', 209), { ...PARTICLES.alpha, kind: 'alpha' }]).name.toLowerCase()} (${balance([null], [nuclide('Pb', 209), { ...PARTICLES.alpha, kind: 'alpha' }]).sym}).`,
    ], `${nucTxt(213, 84, 'Po')} → ${nucTxt(209, 82, 'Pb')} + ${PART.alpha}  (polonium-213)`),
    example(`Fill in the blank: ${nucTxt(75, 35, 'Br')} → [?] + ${nucTxt(75, 34, 'Se')}`, [
      'The blank is on the RIGHT: parent = products. Mass number: 75 = 75 + ? → ? = 0.',
      'Atomic number: 35 = 34 + ? → ? = +1. A particle with mass 0 and charge +1 is a positron.',
      'Z dropped by 1 with no change in mass number, and the particle is a product (on the right): positron decay.',
    ], `${nucTxt(75, 35, 'Br')} → ${PART.positron} + ${nucTxt(75, 34, 'Se')}`),
    example(`Fill in the blank: ${nucTxt(38, 18, 'Ar')} + [?] → ${nucTxt(38, 17, 'Cl')}`, [
      'The blank is a REACTANT, so the particle was captured. Mass number: 38 + ? = 38 → ? = 0.',
      'Atomic number: 18 + ? = 17 → ? = −1. Mass 0 and charge −1 is an electron (⁰₋₁e).',
      'A captured electron is beta (electron) capture, and Z goes down by 1. ✓',
    ], `${nucTxt(38, 18, 'Ar')} + ${PART.beta} → ${nucTxt(38, 17, 'Cl')}`),
    p('**Decay chains (“the daughter from above”).** The product of one equation (the **daughter**) becomes the parent of the next. In the last three lines of your Nuclear WS, use the new nuclide from the line directly above as the starting nuclide.'),
    example(`Chain: Po-215 undergoes beta decay. Then its daughter undergoes beta decay. Then THAT daughter undergoes alpha capture. Then THAT daughter undergoes positron decay.`, [
      `Po-215 beta decay: ${eqLine(decay(nuclide('Po', 215), 'beta decay'))}  → daughter ${nm(poChain)}.`,
      `${cap(nm(poChain))} beta decay: ${eqLine(decay(poChain, 'beta decay'))}  → daughter ${nm(chain2)}.`,
      `${cap(nm(chain2))} alpha capture: ${eqLine(decay(chain2, 'alpha capture'))}  → daughter ${nm(chain3)}.`,
      `${cap(nm(chain3))} positron decay: ${eqLine(decay(chain3, 'positron decay'))}  → daughter ${nm(chain4)}.`,
    ], `Po-215 → ${nm(poChain)} → ${nm(chain2)} → ${nm(chain3)} → ${nm(chain4)}`),
    trap([
      '**Beta decay RAISES the atomic number by 1** even though the beta particle has a charge of −1. The bottoms must balance: ²³¹₉₀Th → ⁰₋₁e + ²³¹₉₁Pa works because 91 + (−1) = 90.',
      '**Capture puts the particle on the LEFT.** If you write a captured electron on the right, you have written beta decay by mistake.',
      'Name the new element by its **atomic number**, never by its mass number. Z = 90 is thorium whatever the mass is.',
      'Do not subtract 4 from the **bottom** in alpha decay. Mass number drops by 4; atomic number drops by 2.',
      'Beta capture and electron capture are the **same thing** in this class. Emission and decay are the same thing too.',
      'Write the particle as ⁰₋₁e (beta) or ⁰₊₁e (positron). The sign on the bottom is the whole difference.',
    ]),
    beyond('Real nuclei also emit neutrinos', 'In real beta and positron decay a very light neutral particle (a neutrino or antineutrino) is also emitted, and alpha decay is usually followed by a gamma ray as the nucleus relaxes. Class equations leave these out, and so should you.'),
  ]),

  section('c2-half-life', 'Half-life: the idea and the equation', 1, [
    p('The **half-life (t½)** is the amount of time required for **half of the atoms of a radioactive nuclide to decay**. After one half-life, half the sample is still the original nuclide; after two half-lives, half of THAT; and so on. **Atoms with short half-lives are less stable.**'),
    rule('Class half-life equation', '**Mf = Mi (½)ᴺ**   where **Mf** = final (remaining) mass, **Mi** = initial mass, and **N = number of half-lives = time ÷ t½**. Time and t½ must be in the SAME unit.'),
    table('What is left after N half-lives', ['N (half-lives)', 'Fraction left', 'Percent left', 'From a 100 g sample'], halfRows, 'After 2 half-lives 25% is left (NOT 0%). The sample never exactly reaches zero in the math.'),
    table('The class graph: Co-60 (1 half-life = 5.27 y), starting with 10 g', ['N', 'Time', 'Cobalt-60 left'], co60Rows, 'The curve drops fast at first and then flattens: the same fraction (½) disappears in every equal time period.'),
    steps('Method for any half-life problem', [
      'List the givens: t½, Mi, Mf, time, N (use the same time unit for t½ and time).',
      'If you know both time and t½, find N = time ÷ t½. Do NOT round N to a whole number: 4.75 half-lives is fine.',
      'Pick the unknown: Mf = Mi(½)ᴺ  or  Mi = Mf ÷ (½)ᴺ  (that is, Mf × 2ᴺ).',
      'If N is the unknown (you know Mi and Mf), use logs: N = log(Mf ÷ Mi) ÷ log(0.5). The next section shows how to get t½ or time from N.',
      'Round to the fewest significant figures in the givens. Keep the unrounded N in the calculator until the end.',
    ]),
    table('Half-lives of some common isotopes (from your class slide)', ['Isotope', 'Half-life', 'Note'], [
      ['H-3', '12.28 years', 'Tritium'],
      ['C-14', '5730 years', 'Radiocarbon dating of once-living things'],
      ['Na-22', '2.602 years', ''],
      ['P-32', '14.29 days', ''],
      ['S-35', '87.44 days', ''],
      ['Cl-36', '301,000 years', ''],
      ['K-40', '1.277 × 10⁹ years', 'In rocks and in your body'],
      ['Fe-55', '2.7 years', ''],
      ['Cobalt (printed “Co-27” on the slide)', '70.80 days', 'The slide’s “27” is cobalt’s ATOMIC number, not a mass number: probably a typo for Co-58'],
      ['U-238', '4.468 × 10⁹ years', 'Uranium ore, Earth’s age scale'],
      ['Pu-239', '24,000 years', ''],
      ['Tc-99', '6.01 hours', 'Medical imaging (the form used is Tc-99m)'],
      ['I-131', '8.02 days', 'Treats thyroid cancer. NOTE: your Half-Life WS #7 gives 5.02 days, so use the number in the question.'],
    ]),
    hl('Class example: fluorine-21 has a half-life of 5.0 s. If you start with 25.0 g, how much remains after 60.0 s?', { mi: [25.0, 3], t12: [5.0, 2], time: [60.0, 3] }, 'mf', 2, { m: 'g', t: 's' }),
    hl('Unit 2 review #1: a 64.7 g sample of a radioactive isotope (t½ = 5.36 hours) decays for 16.1 hours. What is the final mass?', { mi: [64.7, 3], t12: [5.36, 3], time: [16.1, 3] }, 'mf', 3, { m: 'g', t: 'h' }),
    hl('Unit 2 review #2: a 27.3 g sample of carbon-14 (t½ = 5730 years) decays for 17,200 years. What is the final mass?', { mi: [27.3, 3], t12: [5730, 4, '5730'], time: [17200, 3] }, 'mf', 3, { m: 'g', t: 'y' }),
    hl('Half-Life WS #4: how much of a 144.00 g sample remains after 4.75 half-lives?', { mi: [144.00, 5], N: [4.75, 3] }, 'mf', 3, { m: 'g' }),
    hl('Half-Life WS #7: iodine-131 has a half-life of 5.02 days. How much of a 185.00 g sample remains after 32.08 days?', { mi: [185.00, 5], t12: [5.02, 3], time: [32.08, 4] }, 'mf', 3, { m: 'g', t: 'days' }),
    trap([
      '**Two half-lives is 25% left, not 0%.** One half-life removes half; the second removes half of the remainder.',
      'Do not multiply the mass by N. The decay is a repeated **halving**, written (½)ᴺ.',
      'N is time ÷ t½ and has no units. Keep time and t½ in the same units first (convert days to hours, etc.).',
      '4.75 half-lives is a perfectly good N. Do not round it to 5. Use the calculator’s exponent key.',
    ]),
  ]),

  section('c2-half-life-log', 'Half-life: finding Mi, time and t½ (including non-whole N)', 1, [
    p('The hard ones on your review leave Mi, the time, or t½ as the unknown. You still use **Mf = Mi(½)ᴺ**; the algebra changes.'),
    table('Which form do I use?', ['Unknown', 'Formula', 'How to get N'], [
      ['Mf (final mass)', 'Mf = Mi(½)ᴺ', 'N = time ÷ t½ (or given)'],
      ['Mi (initial mass)', 'Mi = Mf ÷ (½)ᴺ  =  Mf × 2ᴺ', 'N = time ÷ t½ (or given)'],
      ['time', 'time = N × t½', 'N = log(Mf ÷ Mi) ÷ log(0.5)'],
      ['t½ (half-life)', 't½ = time ÷ N', 'N = log(Mf ÷ Mi) ÷ log(0.5)'],
    ]),
    rule('The logarithm route (works for every case)', 'Start from Mf = Mi(½)ᴺ and divide: **(½)ᴺ = Mf ÷ Mi**. Take the log of both sides: **N · log(0.5) = log(Mf ÷ Mi)**, so **N = log(Mf ÷ Mi) ÷ log(0.5)**. This equals **N = log(Mi ÷ Mf) ÷ log 2** because log(0.5) = −log 2 = −0.30103. Either form gives the same N. Your teacher’s version of the t½ answer is **t½ = time × log(0.5) ÷ log(Mf ÷ Mi)**.'),
    tip('**Doubling/halving shortcut (no logs needed):** if Mi ÷ Mf is exactly 2, 4, 8, 16 or 32, then N is exactly 1, 2, 3, 4 or 5. Review #6 is 12.4 → 0.775: 12.4 ÷ 0.775 = 16 = 2⁴, so N = 4 and the time is 4 × 15.0 h. If Mi ÷ Mf is not a power of 2 (like 12.8), N is not a whole number and you need the log.'),
    hl('Class example: calcium-47 has a half-life of 4.5 days. How many grams were initially present if 2.50 g remain after 25 days?', { mf: [2.50, 3], t12: [4.5, 2], time: [25, 2] }, 'mi', 2, { m: 'g', t: 'days' }),
    hl('Unit 2 review #4: a 7.56 g sample remains after 4.00 half-lives. Find the initial mass.', { mf: [7.56, 3], N: [4.00, 3] }, 'mi', 3, { m: 'g' }),
    hl('Half-Life WS #9: after 24.00 hours a sample has decayed to 10.94 g. The half-life is 5.13 hours. What was the original mass?', { mf: [10.94, 4], time: [24.00, 4], t12: [5.13, 3] }, 'mi', 3, { m: 'g', t: 'h' }),
    hl('Unit 2 review #5: a 182 g sample of cesium-137 (t½ = 30.1 years) decays to 22.6 g. How many years have passed?', { mi: [182, 3], mf: [22.6, 3], t12: [30.1, 3] }, 'time', 3, { m: 'g', t: 'years' }),
    hl('Unit 2 review #6: a 12.4 g sample of sodium-24 (t½ = 15.0 hours) decays to 0.775 g. How long has it decayed?', { mi: [12.4, 3], mf: [0.775, 3], t12: [15.0, 3] }, 'time', 3, { m: 'g', t: 'hours' }),
    hl('Half-Life WS #10: a 500.00 g sample decays to 62.50 g. If the half-life is 3.25 days, how much time has passed?', { mi: [500.00, 5], mf: [62.50, 4], t12: [3.25, 3] }, 'time', 3, { m: 'g', t: 'days' }),
    hl('Class example: a 173.0 g sample decays to 11.8 g in 3.78 hours. What is the half-life?', { mi: [173.0, 4], mf: [11.8, 3], time: [3.78, 3] }, 't12', 3, { m: 'g', t: 'hours' }),
    hl('Unit 2 review #8: a 58.3 g sample decays to 9.72 g in 26.4 minutes. What is its half-life?', { mi: [58.3, 3], mf: [9.72, 3], time: [26.4, 3] }, 't12', 3, { m: 'g', t: 'minutes' }),
    hl('Half-Life WS #8 (12.8× decay): a 225.00 g sample decays to 17.58 g in 21.50 hours. What is the half-life?', { mi: [225.00, 5], mf: [17.58, 4], time: [21.50, 4] }, 't12', 4, { m: 'g', t: 'hours' }),
    hl('Half-Life WS #6: a piece of wood contains 15.63% of its original carbon-14 (t½ = 5,730 years). How old is it?', { mi: [100, 3, '100'], mf: [15.63, 4], t12: [5730, 4, '5730'] }, 'time', 4, { m: '%', t: 'years' }),
    p('**Percent problems (WS #6).** When the problem gives a percent instead of masses, treat the original as Mi = 100 and the remaining as Mf = 15.63. Only the **ratio** Mf ÷ Mi matters, so the units cancel.'),
    trap([
      '**Do not round N** before the last step. The teacher’s Ca-47 example rounds N to 5.6 and gets 121 g, while keeping N = 5.556 gives 118 g; with 2 sig figs both are 120 g. Rounding early can move the third digit.',
      'In t½ = time ÷ N, N is the one you found with logs. A 3.78 h sample that is 14.7× smaller is NOT “14.7 half-lives”.',
      'If Mi ÷ Mf is 8.05 (not exactly 8), N is just over 3 (3.01), not exactly 3. Use the calculator to be precise, but your answer will be very close to the power-of-2 shortcut.',
      'When you divide by (½)ᴺ you get a BIGGER number (Mi > Mf). If your Mi came out smaller than Mf, you multiplied by (½)ᴺ by mistake.',
      'Log of a number less than 1 is negative. log(0.1242) ÷ log(0.5) is negative ÷ negative = positive N. If N is negative, recheck which mass is on top.',
    ]),
  ]),

  section('c2-strategy', 'Putting it together: which tool do I use?', 2, [
    p('On the exam the questions are mixed. Read the question for **clue words and units**, then choose the tool.'),
    table('Clue-word decision table', ['The question mentions…', 'The topic is…', 'Use…'], [
      ['protons, neutrons, electrons, mass number, atomic number, ion charge', 'Atomic structure', 'Z = protons; neutrons = A − Z; electrons = Z − charge'],
      ['percent abundance of isotopes, “average atomic mass”, beans', 'Average atomic mass', 'Σ (percent ÷ 100) × mass; answer in amu, near the most abundant isotope'],
      ['wavelength, frequency, speed of light, Hz, nm', 'Waves & light', 'c = λν (convert nm → m first)'],
      ['energy of a photon, joules, Planck', 'Quantum / photon energy', 'E = hν (have ν) or E = hc ÷ λ (have λ)'],
      ['ground state, excited state, spectrum lines, fingerprint', 'Bohr model', 'Energy in → electron up; falls → photon out; only certain photons'],
      ['alpha, beta, positron, gamma, emission, decay, capture', 'Nuclear equation', 'Balance tops and bottoms separately; emission → product, capture → reactant'],
      ['half-life, how much is left, how old', 'Half-life', 'Mf = Mi(½)ᴺ, N = time ÷ t½; logs for N, t½, time'],
      ['“Know the contribution of…”, experiment, model', 'Atomic theory', 'The scientist table'],
    ]),
    table('Significant figures and constants', ['Situation', 'Rule'], [
      ['Light problems', 'c = 3.00 × 10⁸ and h = 6.63 × 10⁻³⁴ have 3 sig figs, so 3 sig figs is the MOST you can report. If a given has 2 sig figs, report 2.'],
      ['Half-life problems', 'Round to the fewest sig figs in the givens. Keep the unrounded N in your calculator.'],
      ['Average atomic mass', 'The answer’s decimal places follow your data (a percent like 80.0 has 3 sig figs, 2.5 has 2). If in doubt, give 3 or 4 sig figs and show work.'],
      ['Counting problems', 'Protons, neutrons and electrons are exact counts: no rounding.'],
    ]),
    steps('A 5-step routine for every calculation', [
      'Underline the unknown and write the givens with units.',
      'Convert units (nm → m; make half-life and elapsed time use the same unit).',
      'Choose the equation (use the decision table).',
      'Plug in with parentheses, keep extra digits, round only at the end.',
      'Sanity-check: is the answer in the right neighborhood (visible light ν ≈ 10¹⁴ Hz; mass remaining less than the starting mass; average mass near the most abundant isotope)?',
    ]),
    example(`Mixed problem. Polonium-210 (t½ = 138 days) undergoes alpha emission. (a) Write the equation. (b) How much is left of an 80.0 g sample after 414 days?`, [
      ...poEx.lines.slice(0, 4),
      `(a) ${poEx.lines.at(-1)}`,
      ...poHalf.steps.map(x => `(b) ${x}`),
    ], `(a) ${poEx.lines.at(-1)}; (b) ${poHalf.answer} of Po-210 remains.`),
    example('Mixed problem. The violet line of hydrogen has λ = 410 nm and the red line has λ = 656 nm. Find the frequency and energy of the violet photon, and compare its energy with the red photon.', [
      `λ = 410 nm = ${s(410e-9, 3)} m`,
      `ν = c ÷ λ = ${s(nu410, 3)} Hz`,
      `E = hν = ${s(e410, 3)} J (equivalently hc ÷ λ)`,
      `Red photon: E = ${s(e656, 3)} J. Violet ÷ red = ${f(e410 / e656, 3)}.`,
      'Shorter wavelength → higher frequency → more energy, so the violet photon is about 1.6 times as energetic as the red one.',
    ], `Violet: ν = ${s(nu410, 3)} Hz, E = ${s(e410, 3)} J; it carries about ${f(e410 / e656, 2)}× the energy of the red photon.`),
    list([
      '**Quick-fire:** “What do I do with nm?” Convert to m. “Frequency from wavelength?” c ÷ λ. “Energy from frequency?” h × ν. “Energy from wavelength?” h × c ÷ λ. “Wavelength from energy?” h × c ÷ E.',
      '**Quick-fire:** “Alpha decay?” A − 4, Z − 2. “Beta decay?” Z + 1. “Positron decay?” Z − 1. “Electron capture?” Z − 1. “Alpha capture?” A + 4, Z + 2. “Positron capture?” Z + 1.',
      '**Quick-fire:** “Percent left after n half-lives?” 100 × (½)ⁿ. “Which isotope is less stable?” The one with the shorter half-life.',
    ]),
  ]),

  section('c2-traps', 'The exam traps (read this the night before)', 1, [
    p('These are the mistakes that cost the most points on Unit 2-type questions. Each is paired with its fix.'),
    trap([
      '**Mass number vs atomic mass.** Mass number is a whole number (protons + neutrons, ONE isotope). Atomic mass is the decimal weighted average on the periodic table.',
      '**Forgetting nm → m.** Convert λ to meters before using c = λν or E = hc ÷ λ. Visible light is about 4 × 10⁻⁷ m, not 400.',
      '**Beta raises Z by 1.** ²³¹₉₀Th beta-decays to ²³¹₉₁Pa. The bottom numbers must balance, and −1 on the right means +1 on the new nuclide.',
      '**Capture puts the particle on the reactant side.** “Beta capture” = electron capture = ⁰₋₁e on the left. “Emission” = “decay” = particle on the right.',
      '**Two half-lives = 25%, not 0%.** Three = 12.5%, four = 6.25%.',
    ]),
    trap([
      '**Rounding N.** N does not have to be a whole number. Keep it unrounded and round only the final answer.',
      '**Ions.** Electrons = protons − charge. Ag⁺: 47 − 1 = 46. P³⁻: 15 + 3 = 18.',
      '**Average atomic mass** must be near the most abundant isotope and between the lightest and heaviest.',
      '**Direct vs inverse.** Frequency and wavelength: inverse. Frequency and energy: direct. Wavelength and energy: inverse.',
      '**Photon energy** depends on frequency, not brightness (amplitude).',
    ]),
    trap([
      '**Bohr vs Schrödinger.** Bohr: orbits, energy levels, hydrogen only. Schrödinger: orbitals, electron cloud, probability.',
      '**Who found what.** Thomson: electron. Rutherford: nucleus. Chadwick: neutron. Becquerel: radioactivity. Dalton: atomic theory. Democritus: the idea (no experiments).',
      '**Penetration.** α stops at paper, β at aluminum, γ needs thick lead/concrete.',
      '**Line spectrum vs rainbow.** A hydrogen tube makes a few lines, not a rainbow, because energy levels are fixed.',
      '**Units and sig figs.** Hz, m, J, g, amu, years, hours. Include units and round to the fewest sig figs.',
    ]),
    p(`**Class vs real-world notes in your materials.** Some labels on the review are chemically odd, but compute them as asked: “X-ray” at 925 nm and “cosmic ray” at 795 nm are really infrared / near-infrared light; Wave WS #2 calls 4.10 × 10⁻¹² m “violet” (real violet is about 4.1 × 10⁻⁷ m, 10⁵ times longer); Nuclear WS Exercise 21.2a #12 shows C-11 undergoing beta (electron) decay (real C-11 is a positron emitter, but the equation is balanced as printed). None of this changes the arithmetic or the method.`),
  ]),

  section('c2-beyond', 'Beyond the class rules (enrichment)', 3, [
    p('None of this is on the Unit 2 review. Read it only after you are comfortable with everything above; it explains the “why” behind some rules.'),
    beyond('Why do nuclei decay at all?', 'Protons repel one another and the strong nuclear force holds the nucleus together. If a nucleus has too many neutrons it tends to beta-decay (neutron → proton); too few neutrons, positron decay or electron capture (proton → neutron); too many nucleons altogether, alpha decay. Decay moves the nucleus toward a more stable neutron-to-proton ratio.'),
    beyond('Where does the energy come from? (E = mc²)', 'The products of a nuclear reaction weigh slightly less than the reactants. The missing mass (mass defect) is released as energy, E = mc². This is why nuclear reactions release millions of times more energy per atom than chemical reactions.'),
    beyond('Radiocarbon dating', 'Living things keep a nearly constant fraction of carbon-14. After death the fraction halves every 5730 years. A sample with 15.63% of the original carbon-14 is N = log(100 ÷ 15.63) ÷ log 2 ≈ 2.68 half-lives old (about 15,300 years), the same calculation as Half-Life WS #6.'),
    beyond('Medical isotopes and PET', 'Iodine-131 treats thyroid disease; technetium-99m (6 h half-life) is used for imaging. PET scans use positron emitters such as fluorine-18: each positron meets an electron within millimeters and both vanish, giving off two gamma photons in opposite directions that the scanner detects. This is the “annihilation” of a positron in your notes.'),
    beyond('Smoke detectors', 'Many household smoke detectors contain a tiny amount of americium-241, an alpha emitter. The alpha particles ionize the air in a small chamber so a current flows; smoke blocks the alphas, the current drops, and the alarm sounds. A sheet of paper blocks alpha, so it is safe while sealed.'),
    beyond('Quantum numbers (the Chapter 3 preview)', 'Schrödinger’s model gives each electron four quantum numbers (n, ℓ, mℓ, ms). They describe the energy level, the shape of the orbital, its orientation and the electron’s spin. You will use them for electron configurations in the next unit.'),
  ]),
]

export const sections = [...sectionsA, ...sectionsB, ...sectionsC]
