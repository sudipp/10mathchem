// Chapter 2 practice bank. Every numeric answer is computed here (src/atomic.js engines or plain JS), never hand-typed.
// 'drill' recreates every problem on the Unit 2 review, Half-Life WS, Nuclear WS and Wave Calculations WS; 'A' and 'B' are
// separate cumulative-exam pools of fresh variations.
import { mc, num, txt, multi, inExam } from '../build.js'
import { atomRow, averageMass, balance, beanium, decay, nuclide, PARTICLES } from '../../atomic.js'
import { fixed, sci } from '../../sci.js'
import { C, H, H_WS, PART, decaySteps, eqLine, hlSteps, nm, nucOf, nucTxt } from './ch2-notes.js'

export const T = {
  theory: 'Atomic theory',
  struct: 'Atomic structure',
  avg: 'Average atomic mass',
  waves: 'Waves & light',
  quantum: 'Quantum & photon energy',
  bohr: 'Bohr model & spectra',
  rad: 'Nuclear radiation',
  eq: 'Nuclear equations',
  half: 'Half-life',
}

// ---------- helpers ----------
const f = (x, sf) => fixed(x, sf)
const s = (x, sf) => sci(x, sf)
const pn = x => String(Number(x.toPrecision(10)))

// Multiple choice with the correct answer rotated through all four positions.
let mcCount = 0
const POS = [2, 0, 3, 1, 3, 1, 0, 2]
const M = (id, topic, prompt, right, wrong, why, o = {}) => {
  const pos = POS[mcCount++ % POS.length]
  const choices = [...wrong]
  choices.splice(pos, 0, right)
  return mc(id, topic, prompt, choices, pos, why, o)
}

const REV = 'Unit 2 Exam Review'
const HLWS = 'Half-Life WS'
const NUCWS = 'Nuclear WS'
const WAVEWS = 'Wave Calculations WS'

// ---------- Atomic theory ----------
const theory = [
  M('c2-d-th-democritus', T.theory, 'Democritus (about 400 BC): which statement best describes his contribution to atomic theory?',
    'Matter is made of tiny, indivisible particles called “atomos”; he reasoned this out with no experiments',
    ['Atoms are solid spheres and all atoms of one element are identical (billiard ball model)', 'Atoms contain negative electrons embedded in a positive sphere', 'Electrons travel around the nucleus in fixed energy levels'],
    'Democritus proposed “atomos” (uncuttable) by pure reasoning, about 2,000 years before experiments. The solid sphere is Dalton’s model, electrons in a positive sphere is Thomson’s, and fixed energy levels are Bohr’s.',
    { source: `${REV}: Atomic Theory (Democritus)` }),
  M('c2-d-th-alchemy', T.theory, 'What was the lasting contribution of alchemy to chemistry?',
    'They never made gold, but they developed lab tools and techniques (heating, distilling, filtering) and discovered new substances',
    ['They proved that all matter is made of atoms by measuring masses in reactions', 'They discovered radioactivity from uranium salts', 'They succeeded in turning lead into gold, showing atoms can change into other atoms'],
    'Alchemists tried to turn cheap metals into gold and failed, but their furnaces, flasks and trial-and-error methods (and some discovered elements) led to modern chemistry. Atomic theory is Dalton’s and radioactivity is Becquerel’s.',
    { source: `${REV}: Atomic Theory (Alchemy)` }),
  M('c2-d-th-dalton', T.theory, 'Which description matches Dalton (1803)?',
    'Atomic theory with a solid, indivisible “billiard ball” model; atoms are rearranged, not created or destroyed, in reactions',
    ['Plum pudding model, after discovering the electron', 'Nuclear model, after the gold foil experiment', 'Electron cloud model, from a wave equation'],
    'Dalton pictured atoms as solid spheres and said reactions rearrange them. Plum pudding is Thomson, the nuclear model is Rutherford, and the electron cloud is Schrödinger.',
    { source: `${REV}: Atomic Theory (Dalton)` }),
  M('c2-d-th-becquerel', T.theory, 'Becquerel (1896) found that uranium salts fogged a photographic plate wrapped in black paper, even in a dark drawer. What did this show?',
    'Some elements give off energy and particles on their own: radioactivity',
    ['Atoms contain negatively charged electrons', 'Atoms have a tiny, dense, positive nucleus', 'Light behaves as both a wave and a particle'],
    'The plate was exposed with no sunlight, so the uranium itself must emit rays: radioactivity. Electrons are Thomson, the nucleus is Rutherford, and wave-particle duality is Einstein.',
    { source: `${REV}: Atomic Theory (Becquerel)` }),
  M('c2-d-th-thomson', T.theory, 'Thomson’s cathode ray tube experiment (1897) led to which discovery and which model?',
    'The electron; the plum pudding model',
    ['The nucleus; the nuclear model', 'The neutron; the planetary model', 'Radioactivity; the billiard ball model'],
    'The cathode ray beam bent toward a positive plate, so it was made of negative particles (electrons). Thomson pictured them stuck in a positive sphere like plums in a pudding.',
    { source: `${REV}: Atomic Theory (Thomson)` }),
  M('c2-d-th-rutherford', T.theory, 'In the gold foil experiment most alpha particles passed straight through, but a few bounced almost straight back. What did Rutherford conclude?',
    'The atom is mostly empty space with a tiny, dense, positively charged nucleus',
    ['Electrons are scattered through a uniform positive sphere', 'Electrons can only have certain fixed energies', 'The nucleus also contains neutral particles called neutrons'],
    'Passing through means empty space; bouncing back means a small, dense, positive center. A uniform positive sphere (Thomson) would never have reflected alphas, fixed energies are Bohr, and neutrons were found later by Chadwick.',
    { source: `${REV}: Atomic Theory (Rutherford)` }),
  M('c2-d-th-bohr', T.theory, 'Which statement describes Bohr’s contribution (1913)?',
    'Electrons orbit in fixed energy levels, and jumps between levels explain hydrogen’s line-emission spectrum',
    ['Electrons are waves in a cloud with no fixed path', 'Atoms have a dense nucleus, shown by alpha scattering', 'Atoms are indivisible solid spheres'],
    'Bohr’s planetary model with fixed energy levels matched the lines of hydrogen. A cloud with no fixed path is Schrödinger, the dense nucleus is Rutherford, and solid spheres are Dalton.',
    { source: `${REV}: Atomic Theory (Bohr)` }),
  M('c2-d-th-schrodinger', T.theory, 'Schrödinger (1926) is associated with which model of the atom?',
    'The electron cloud (quantum mechanical) model, in which orbitals are regions where an electron is likely to be found',
    ['The planetary model with electrons in fixed circular orbits', 'The plum pudding model', 'The solid sphere (billiard ball) model'],
    'Schrödinger treated the electron as a wave and described where it is likely to be (an orbital) instead of drawing a path. Fixed circular orbits are Bohr’s idea.',
    { source: `${REV}: Atomic Theory (Schrödinger)` }),
  M('c2-d-th-chadwick', T.theory, 'Chadwick (1932) bombarded beryllium with alpha particles and detected a neutral radiation. What did he discover?',
    'The neutron: a neutral particle in the nucleus with about the mass of a proton',
    ['The electron: a light negative particle outside the nucleus', 'The nucleus: a tiny dense positive center', 'Radioactivity: rays given off by uranium'],
    'The new radiation had no charge and knocked protons out of paraffin, so it was a neutral particle of proton mass: the neutron. The electron is Thomson, the nucleus Rutherford, and radioactivity Becquerel.',
    { source: `${REV}: Atomic Theory (Chadwick)` }),
  txt('c2-d-th-neutron', T.theory, 'Which scientist discovered the neutron in 1932? (last name)', ['Chadwick', 'James Chadwick'], {
    steps: ['Chadwick shot alpha particles at beryllium, found a neutral penetrating radiation, and showed it was made of particles with about the mass of a proton but no charge.'],
    source: `${REV}: Atomic Theory (Chadwick)`,
  }),
  txt('c2-d-th-plum', T.theory, 'What is the name of the model Thomson proposed after discovering the electron?', ['plum pudding', 'plum pudding model', 'plum pudding atom'], {
    steps: ['Thomson’s model: negative electrons scattered through a positive sphere, like plums in a pudding (some books say raisins in a bun).'],
    source: `${REV}: Atomic Theory (Thomson)`,
  }),
  M('c2-d-th-order', T.theory, 'Which list shows these scientists in the order of their atomic models, earliest to latest?',
    'Dalton → Thomson → Rutherford → Bohr → Schrödinger',
    ['Thomson → Dalton → Bohr → Rutherford → Schrödinger', 'Dalton → Rutherford → Thomson → Schrödinger → Bohr', 'Rutherford → Dalton → Thomson → Bohr → Schrödinger'],
    'The models changed in this order: solid sphere (1803), plum pudding (1897), nuclear (1911), planetary (1913), electron cloud (1926). Each new model was needed because an experiment did not fit the old one.',
    { source: `${REV}: Atomic Theory (timeline)` }),
  M('c2-d-th-replace', T.theory, 'Which result of the gold foil experiment could the plum pudding model NOT explain?',
    'A few alpha particles bounced back at very large angles',
    ['Most alpha particles passed through the foil', 'Atoms are neutral overall', 'Electrons are negatively charged'],
    'If positive charge were spread evenly (plum pudding), alphas would pass through with only slight bends. Large-angle rebounds require a tiny, dense, positive nucleus. The other three are consistent with plum pudding.',
    { source: `${REV}: Atomic Theory (Rutherford vs Thomson)` }),
  M('c2-d-th-reasoning', T.theory, 'Which idea came from reasoning alone, with no experiments?',
    'Democritus’s idea that matter is made of indivisible “atomos”',
    ['Rutherford’s idea of a nucleus', 'Chadwick’s idea of the neutron', 'Thomson’s idea of the electron'],
    'Democritus had no way to test his idea. Thomson (cathode ray tube), Rutherford (gold foil) and Chadwick (beryllium + alpha particles) all based their discoveries on experiments.',
    { source: `${REV}: Atomic Theory (Democritus)` }),
]

// ---------- Atomic structure ----------
const SYM_VARIANTS = (sym, q) => {
  if (!q) return [sym]
  const sign = q > 0 ? '+' : '-'
  const n = Math.abs(q)
  return n === 1 ? [`${sym}${sign}`, `${sym}1${sign}`, `${sym}${sign}1`] : [`${sym}${n}${sign}`, `${sym}${sign}${n}`]
}
const chargeText = q => (q === 0 ? '' : `${Math.abs(q) === 1 ? '' : Math.abs(q)}${q > 0 ? '⁺' : '⁻'}`.replace(/(\d)/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]))
const symText = r => `${nucTxt(r.A, r.Z, r.sym)}${chargeText(r.charge)}`

// Fill-in-the-table row: `given` feeds atomRow; `blanks` lists the cells to ask for.
function structItem(id, prompt, given, blanks, o = {}) {
  const r = atomRow(given)
  const spec = {
    sym: { label: r.charge ? 'Symbol (with charge, e.g. Ag+)' : 'Symbol', type: 'txt', accepts: SYM_VARIANTS(r.sym, r.charge), mode: 'formula' },
    Z: { label: 'Atomic #', type: 'num', value: r.Z, exact: true },
    A: { label: 'Mass #', type: 'num', value: r.A, exact: true },
    p: { label: '# of protons', type: 'num', value: r.protons, exact: true },
    e: { label: '# of electrons', type: 'num', value: r.electrons, exact: true },
    n: { label: '# of neutrons', type: 'num', value: r.neutrons, exact: true },
  }
  const steps = [...(o.steps ?? [])]
  steps.push(`Atomic number = protons = ${r.Z} → ${r.name.toLowerCase()} (${r.sym}).`)
  steps.push(given.n != null && given.A == null ? `Mass number = protons + neutrons = ${r.Z} + ${given.n} = ${r.A}.` : `Neutrons = mass number − atomic number = ${r.A} − ${r.Z} = ${r.neutrons}.`)
  steps.push(r.charge === 0 ? `Neutral atom: electrons = protons = ${r.electrons}.` : `Electrons = protons − charge = ${r.Z} − (${r.charge > 0 ? '+' : '−'}${Math.abs(r.charge)}) = ${r.electrons}; charge = protons − electrons = ${r.charge > 0 ? '+' : '−'}${Math.abs(r.charge)}.`)
  return multi(id, T.struct, prompt, blanks.map(b => spec[b]), {
    answer: `${symText(r)}: atomic # ${r.Z} · mass # ${r.A} · ${r.protons} p · ${r.electrons} e⁻ · ${r.neutrons} n`,
    steps, ...o, ...(o.steps ? { steps } : {}),
  })
}

const structure = [
  structItem('c2-d-st-1', 'Fill in the missing information for ²⁶₁₂Mg (symbol given): atomic #, mass #, protons, electrons, neutrons.', { sym: 'Mg', A: 26 }, ['Z', 'A', 'p', 'e', 'n'], { source: `${REV}: Atomic Structure row 1`, hint: 'The top number is the mass number, the bottom number is the atomic number. No charge shown means neutral.' }),
  structItem('c2-d-st-2', 'Atomic Structure row 2: the atomic # is 19 and there are 21 neutrons (neutral atom). Fill in the symbol, mass #, protons and electrons.', { Z: 19, n: 21 }, ['sym', 'A', 'p', 'e'], { source: `${REV}: Atomic Structure row 2` }),
  structItem('c2-d-st-3', 'Atomic Structure row 3: the atom has 16 electrons and 17 neutrons (assume neutral). Fill in the symbol, atomic #, mass # and protons.', { e: 16, n: 17 }, ['sym', 'Z', 'A', 'p'], { source: `${REV}: Atomic Structure row 3`, steps: ['No charge is given, so assume neutral: protons = electrons = 16.'] }),
  structItem('c2-d-st-4', 'Atomic Structure row 4: the mass # is 3 and there is 1 proton. Fill in the symbol, atomic #, electrons and neutrons.', { A: 3, p: 1 }, ['sym', 'Z', 'e', 'n'], { source: `${REV}: Atomic Structure row 4` }),
  structItem('c2-d-st-5', 'Atomic Structure row 5: the mass # is 109, with 47 protons and 46 electrons. Fill in the symbol (include the charge), atomic # and neutrons.', { A: 109, p: 47, e: 46 }, ['sym', 'Z', 'n'], { source: `${REV}: Atomic Structure row 5 (ion)`, hint: '47 protons but only 46 electrons: is it neutral?' }),
  structItem('c2-d-st-6', 'Atomic Structure row 6: ³²₁₅P³⁻. Fill in the atomic #, mass #, protons, electrons and neutrons.', { sym: 'P', A: 32, charge: -3 }, ['Z', 'A', 'p', 'e', 'n'], { source: `${REV}: Atomic Structure row 6 (ion)`, hint: 'A 3− ion has gained 3 electrons.' }),
  multi('c2-d-st-particles', T.struct, 'Subatomic particles: give the charge of each and where it is found.', [
    { label: 'Charge of a proton', type: 'num', value: 1, exact: true },
    { label: 'Charge of a neutron', type: 'num', value: 0, exact: true },
    { label: 'Charge of an electron', type: 'num', value: -1, exact: true },
    { label: 'Protons and neutrons are found in the…', type: 'txt', accepts: ['nucleus', 'the nucleus', 'in the nucleus'], mode: 'name' },
    { label: 'Electrons are found in the…', type: 'txt', accepts: ['electron cloud', 'the electron cloud', 'cloud', 'energy levels', 'orbitals', 'outside the nucleus', 'around the nucleus', 'electron shells'], mode: 'name' },
  ], {
    answer: 'p⁺ +1 · n⁰ 0 · e⁻ −1 · p and n in the nucleus · e⁻ in the electron cloud',
    steps: ['Proton: +1, 1 amu, nucleus. Neutron: 0, 1 amu, nucleus. Electron: −1, about 1/1836 amu, electron cloud (energy levels/orbitals) outside the nucleus.'],
    source: 'Waves & Particles / Atomic structure notes',
  }),
  num('c2-d-st-u238', T.struct, 'How many neutrons are in an atom of uranium-238? (Uranium has atomic number 92.)', 238 - 92, `${238 - 92} neutrons`, {
    exact: true, steps: ['Mass number = 238 (it is in the name). Atomic number = protons = 92.', `Neutrons = A − Z = 238 − 92 = ${238 - 92}.`], source: 'Atomic structure practice',
  }),
  num('c2-d-st-al3', T.struct, 'How many electrons does an Al³⁺ ion have? (Aluminum has atomic number 13.)', 10, '10 electrons', {
    exact: true, steps: ['Aluminum has 13 protons.', 'A 3+ ion has lost 3 electrons: electrons = protons − charge = 13 − 3 = 10.'], source: 'Atomic structure practice (ions)',
  }),
  M('c2-d-st-isotopes', T.struct, 'Which pair of atoms are isotopes of each other?',
    '¹²₆C and ¹⁴₆C', ['¹⁴₆C and ¹⁴₇N', '¹⁶₈O and ¹⁶₈O²⁻', '⁴⁰₁₈Ar and ⁴⁰₂₀Ca'],
    'Isotopes have the same atomic number (same element) but different mass numbers (different neutrons). ¹⁴₆C and ¹⁴₇N share a mass number but are different elements; O and O²⁻ are the same isotope (the ion just has extra electrons).',
    { source: 'Atomic structure practice (isotopes)' }),
  M('c2-d-st-mass', T.struct, 'The periodic table lists 35.45 for chlorine. What does this number represent?',
    'The average atomic mass: a weighted average of the masses of chlorine’s isotopes',
    ['The mass number of chlorine', 'The number of protons plus neutrons in every chlorine atom', 'The atomic number of chlorine'],
    'A decimal on the periodic table is the weighted average atomic mass (in amu). A mass number is a whole number for one isotope, and the atomic number (17) is the proton count.',
    { source: 'Atomic structure practice (mass number vs atomic mass)' }),
  M('c2-d-st-ion', T.struct, 'An ion has 20 protons and 18 electrons. What is its charge?',
    '2+', ['2−', '18+', '20−'],
    'Charge = protons − electrons = 20 − 18 = +2. The ion lost two electrons (it is Ca²⁺). If it had gained electrons the charge would be negative.',
    { source: 'Atomic structure practice (ions)' }),
  M('c2-d-st-light', T.struct, 'Which subatomic particle contributes almost nothing to an atom’s mass?',
    'Electron', ['Proton', 'Neutron', 'Alpha particle'],
    'An electron is about 1/1836 the mass of a proton, so mass number counts only protons and neutrons. A proton and neutron are each about 1 amu; an alpha particle is 4 amu.',
    { source: 'Atomic structure practice (particles)' }),
]

// ---------- Average atomic mass ----------
function avgItem(id, prompt, isotopes, sf, o = {}) {
  const r = averageMass(isotopes)
  const names = o.names ?? isotopes.map(([, m]) => m)
  const steps = [
    'Turn each percent into a decimal and multiply by that isotope’s mass:',
    ...r.parts.map((x, i) => `${pn(x.pct / 100)} × ${names[i]} = ${pn(x.contribution)}`),
    `Add: ${r.parts.map(x => pn(x.contribution)).join(' + ')} = ${pn(r.total)} amu`,
    `Round to ${sf} sig figs: ${f(r.total, sf)} amu. Sanity check: between the lightest and heaviest isotope and closest to the most abundant one.`,
  ]
  return num(id, T.avg, prompt, r.total, `${f(r.total, sf)} amu`, { sf, steps, ...o })
}
const BEAN_ROWS = [{ name: 'Black', count: 95, mass: 311.0, mtxt: '311.0' }, { name: 'Brown', count: 131, mass: 252.8, mtxt: '252.8' }, { name: 'White', count: 72, mass: 97.6, mtxt: '97.6' }]
const bean = beanium(BEAN_ROWS)

const average = [
  avgItem('c2-d-av-iodine', 'Average atomic mass: a sample of iodine is 80.0% iodine-127, 17.5% iodine-126, and 2.5% iodine-128. Calculate the average atomic mass.', [[80.0, 127], [17.5, 126], [2.5, 128]], 4, { source: `${REV}: Average atomic mass #1`, hint: 'Percent → decimal, multiply by each mass, add.' }),
  avgItem('c2-d-av-zinc', 'Average atomic mass: 71.5% zinc-65, 20.4% zinc-66, and 8.1% zinc-67. Calculate the average atomic mass.', [[71.5, 65], [20.4, 66], [8.1, 67]], 3, { source: `${REV}: Average atomic mass #2` }),
  multi('c2-d-av-bean-table', T.avg, 'Beanium table: Black = 95 beans, 311.0 g; Brown = 131 beans, 252.8 g; White = 72 beans, 97.6 g. Find the average mass of ONE bean (g) and the % of beans for each color.', [
    ...bean.rows.map(r => ({ label: `${r.name}: average mass of one bean (g)`, type: 'num', value: r.each, sf: 4 })),
    ...bean.rows.map(r => ({ label: `${r.name}: % of beans`, type: 'num', value: r.pct, sf: 3 })),
  ], {
    answer: bean.rows.map(r => `${r.name}: ${f(r.each, 4)} g, ${f(r.pct, 3)}%`).join(' · '),
    steps: [
      'Average mass of one bean = mass ÷ number of beans.',
      ...bean.rows.map(r => `${r.name}: ${r.mtxt} g ÷ ${r.count} beans = ${f(r.each, 4)} g per bean`),
      `Total beans = ${bean.count}. % of beans = (beans of that color ÷ ${bean.count}) × 100.`,
      ...bean.rows.map(r => `${r.name}: ${r.count} ÷ ${bean.count} × 100 = ${f(r.pct, 3)}%`),
    ],
    source: `${REV}: Beanium table`,
  }),
  num('c2-d-av-bean-avg', T.avg, 'Beanium: use the average bean masses and the % of beans from the table (Black 95 beans / 311.0 g, Brown 131 / 252.8 g, White 72 / 97.6 g) to find the average atomic mass of Beanium, in grams.', bean.average, `${f(bean.average, 3)} g`, {
    sf: 3,
    steps: [
      ...bean.rows.map(r => `${r.name}: (${f(r.pct / 100, 4)})(${f(r.each, 4)} g) = ${f(r.pct / 100 * r.each, 4)} g`),
      `Add the three: ${f(bean.average, 5)} g`,
      `Shortcut check: total mass ÷ total beans = ${f(bean.mass, 4)} g ÷ ${bean.count} = ${f(bean.mass / bean.count, 5)} g.`,
      `Round to 3 sig figs: ${f(bean.average, 3)} g.`,
    ],
    source: `${REV}: Beanium average atomic mass`,
  }),
  M('c2-d-av-bean-check', T.avg, 'The Beanium average is about 2.22 g (black bean 3.27 g, brown 1.93 g, white 1.36 g). Which sanity check does this answer pass?',
    'It lies between the lightest and heaviest bean and is closest to the brown bean, the most abundant bean (44.0%)',
    ['It is exactly halfway between the black and white beans', 'It is closest to the black bean because black is the heaviest', 'It must equal the brown bean’s mass because brown is most common'],
    'A weighted average falls between the smallest and largest values and is pulled toward the most abundant one (brown). It is not the midpoint, not the heaviest, and not exactly the most common bean because the others also contribute.',
    { source: `${REV}: Beanium (sanity check)` }),
  M('c2-d-av-decimal', T.avg, 'Why is the atomic mass of an element on the periodic table usually not a whole number?',
    'It is a weighted average of the masses of the element’s naturally occurring isotopes',
    ['Atoms contain fractions of protons and neutrons', 'Electrons add a fractional mass to each atom', 'It is rounded badly to save space'],
    'Elements are mixtures of isotopes with different mass numbers; the table lists their weighted average. Protons and neutrons are whole particles, and electrons contribute almost nothing to mass.',
    { source: 'Average atomic mass practice' }),
  M('c2-d-av-range', T.avg, 'An element has isotopes with masses 50 (85% abundant) and 52 (15% abundant). Which average atomic mass is reasonable?',
    '50.3 amu', ['51.0 amu', '49.7 amu', '51.7 amu'],
    '0.85 × 50 + 0.15 × 52 = 42.5 + 7.8 = 50.3 amu, just above the common isotope. 51.0 is the simple average (ignores abundance), 49.7 is below the lightest isotope, and 51.7 is too close to the rare isotope.',
    { source: 'Average atomic mass practice (reasonableness)' }),
]

// ---------- Nuclear radiation: the particle table ----------
const SYMS = {
  gamma: ['00γ', 'γ', '0γ', 'γ-ray'],
  alpha: ['42He', 'He-4', '4He', 'He4', 'α', 'He2+'],
  beta: ['0-1e', '-1e', 'e-', 'e', 'β-', 'β', '0-1β', 'β-1'],
  positron: ['0+1e', '+1e', 'e+', 'β+', '0+1β', 'β+1'],
}
const BLOCK = {
  gamma: ['lead', 'thick lead', 'several cm of lead', 'several centimeters of lead', 'concrete', 'thick concrete', 'lead or concrete', 'thick lead or concrete', 'lead and concrete', 'thick lead or thick concrete', 'a thick block of lead', 'thick block of lead'],
  alpha: ['paper', 'a sheet of paper', 'sheet of paper', 'a piece of paper', 'piece of paper', 'skin', 'paper or skin', 'skin or paper', 'thin paper', 'sheet of paper or skin'],
  beta: ['aluminum', 'aluminium', 'aluminum foil', 'thin aluminum', 'a thin sheet of aluminum', 'thin sheet of aluminum', 'sheet of aluminum', 'aluminum sheet', 'thin metal', 'a thin sheet of metal', 'thin metal sheet', 'metal foil', 'foil', 'wood', 'lead'],
  positron: ['aluminum', 'aluminium', 'aluminum foil', 'thin aluminum', 'a thin sheet of aluminum', 'thin sheet of aluminum', 'sheet of aluminum', 'aluminum sheet', 'thin metal', 'a thin sheet of metal', 'thin metal sheet', 'metal foil', 'foil', 'wood', 'lead'],
}
const PCHARGE = { gamma: 0, alpha: 2, beta: -1, positron: 1 }
const PNAME = { gamma: 'Gamma', alpha: 'Alpha', beta: 'Beta', positron: 'Positron' }
const PSHOW = { gamma: 'thick lead or concrete', alpha: 'paper (or skin)', beta: 'thin aluminum (foil)', positron: 'thin aluminum (like beta); it also annihilates with an electron' }
const PNOTE = {
  gamma: 'Gamma rays are pure energy, so they pass through most things; several cm of lead or thick concrete is the standard blocker.',
  alpha: 'Alpha particles are big (a helium nucleus, +2) and slow: a sheet of paper or your skin stops them.',
  beta: 'Beta particles are fast electrons: thin aluminum foil stops them. Lead also works, but thin metal is the minimum.',
  positron: 'Positrons behave like beta particles for shielding: thin aluminum stops them (lead also works, but it is more than the minimum).',
}
const particleItem = key => multi(`c2-d-rad-${key}`, T.rad, `${PNAME[key]}: give the nuclear symbol, the charge, and the minimum substance that will block it.`, [
  { label: 'Nuclear symbol', type: 'txt', accepts: SYMS[key], mode: 'formula' },
  { label: 'Charge', type: 'num', value: PCHARGE[key], exact: true },
  { label: 'Minimum substance that blocks it', type: 'txt', accepts: BLOCK[key], mode: 'name' },
], {
  answer: `${PART[key]} · charge ${PCHARGE[key] > 0 ? '+' : PCHARGE[key] < 0 ? '−' : ''}${Math.abs(PCHARGE[key])} · ${PSHOW[key]}`,
  steps: [PNOTE[key], 'Typing tips: alpha = He-4 (or 42He); beta = 0-1e; positron = 0+1e; gamma = 00γ.'],
  source: `${REV}: Nuclear Chemistry particle table (${PNAME[key]})`,
})

const particles = [
  particleItem('gamma'), particleItem('alpha'), particleItem('beta'), particleItem('positron'),
  M('c2-d-rad-order', T.rad, 'Which list ranks the radiation from LEAST penetrating to MOST penetrating?',
    'Alpha < beta < gamma', ['Gamma < beta < alpha', 'Beta < alpha < gamma', 'Alpha < gamma < beta'],
    'Alpha (large, +2) is stopped by paper, beta by aluminum, and gamma needs thick lead or concrete. The wrong lists reverse the order or put gamma in the middle.',
    { source: 'Nuclear radiation practice (penetration)' }),
  M('c2-d-rad-mc-gamma', T.rad, 'Which statement about gamma rays is correct?',
    'They are high-energy electromagnetic radiation with no mass and no charge',
    ['They are electrons moving at high speed', 'They are helium nuclei with a +2 charge', 'They have the mass of an electron and a +1 charge'],
    'Gamma (⁰₀γ) is pure energy. Fast electrons are beta particles, helium nuclei are alpha particles, and an electron-mass particle with +1 charge is a positron.',
    { source: 'Nuclear radiation practice (gamma)' }),
  M('c2-d-rad-mc-positron', T.rad, 'Which particle has the same mass as an electron but the opposite charge?',
    'Positron (⁰₊₁e)', ['Beta particle (⁰₋₁e)', 'Proton (¹₁p)', 'Gamma ray (⁰₀γ)'],
    'A positron is an anti-electron: tiny mass, +1 charge. A beta particle IS an electron (−1), a proton is about 1,836 times heavier, and a gamma ray has no charge.',
    { source: 'Nuclear radiation practice (positron)' }),
]


// ---------- Nuclear equations ----------
const LEFT = ['left', 'left side', 'the left', 'reactants', 'reactant', 'reactant side', 'left-hand side', 'left hand side']
const RIGHT = ['right', 'right side', 'the right', 'products', 'product', 'product side', 'right-hand side', 'right hand side']
const PNAMES = { alpha: 'alpha particle', beta: 'beta particle', positron: 'positron' }
const SPECIES = {
  alpha: ['alpha', 'alpha particle', 'α', 'He', 'He-4', 'helium', 'helium-4', 'helium nucleus', '42He'],
  beta: ['beta', 'beta particle', 'electron', 'e', 'e-', 'β', 'β-', '0-1e', '-1e'],
  positron: ['positron', 'β+', 'e+', '0+1e', '+1e', 'positive electron'],
  gamma: ['gamma', 'γ', 'gamma ray'],
}
const zs = z => (z < 0 ? `(−${-z})` : String(z))

// "X-A undergoes <mode>": new nuclide (A, Z, symbol) plus the side the particle is on.
function eqItem(id, parent, mode, phrase, o = {}) {
  const { d, lines } = decaySteps(parent, mode)
  const prod = d.product
  const pname = PNAMES[d.kind]
  return multi(id, T.eq, `${phrase}. Write the nuclear equation: give the new nuclide (mass number, atomic number, symbol) and say which side of the equation the ${pname} (${PART[d.kind]}) is on.`, [
    { label: 'New nuclide: mass number', type: 'num', value: prod.A, exact: true },
    { label: 'New nuclide: atomic number', type: 'num', value: prod.Z, exact: true },
    { label: 'New nuclide: element symbol', type: 'txt', accepts: [prod.sym, prod.name], mode: 'name' },
    { label: `The ${pname} is on the… (left or right)`, type: 'txt', accepts: d.capture ? LEFT : RIGHT, mode: 'name' },
  ], {
    answer: `${eqLine(d)}  (${nm(prod)})`,
    steps: [...lines.slice(0, -1), `Equation: ${eqLine(d)}. Check: tops ${d.left.map(x => x.A).join(' + ')} = ${d.right.map(x => x.A).join(' + ')}; bottoms ${d.left.map(x => zs(x.Z)).join(' + ')} = ${d.right.map(x => zs(x.Z)).join(' + ')}.`],
    hint: d.capture ? 'Capture: the particle is absorbed, so it is a reactant.' : 'Emission/decay: the particle is given off, so it is a product.',
    ...o,
  })
}
const N = (sym, A) => nuclide(sym, A)

const reviewEq = [
  ['uranium-235 undergoes alpha emission', 'U', 235, 'alpha emission'],
  ['thorium-231 undergoes beta capture', 'Th', 231, 'beta capture'],
  ['protactinium-231 undergoes alpha decay', 'Pa', 231, 'alpha decay'],
  ['actinium-227 undergoes positron decay', 'Ac', 227, 'positron decay'],
  ['Th-227 undergoes alpha capture', 'Th', 227, 'alpha capture'],
  ['Ra-223 undergoes beta emission', 'Ra', 223, 'beta emission'],
  ['Rn-219 undergoes alpha capture', 'Rn', 219, 'alpha capture'],
].map(([phrase, sym, A, mode], i) => eqItem(`c2-d-eq-rev${i + 1}`, N(sym, A), mode, `Unit 2 review: ${phrase}`, { source: `${REV}: Nuclear equation ${i + 1}` }))

const wsExamples = [
  ['Example 1: thorium-232 undergoes alpha decay', 'Th', 232, 'alpha decay'],
  ['Example 2: uranium-239 undergoes beta decay', 'U', 239, 'beta decay'],
  ['Example 3: polonium-210 undergoes beta capture', 'Po', 210, 'beta capture'],
].map(([phrase, sym, A, mode], i) => eqItem(`c2-d-eq-ex${i + 1}`, N(sym, A), mode, phrase, { source: `${NUCWS}: Example ${i + 1}` }))

const wsEq = [
  ['uranium-235 undergoes alpha decay', 'U', 235, 'alpha decay'],
  ['thorium-231 undergoes beta decay', 'Th', 231, 'beta decay'],
  ['protactinium-231 undergoes alpha capture', 'Pa', 231, 'alpha capture'],
  ['actinium-227 undergoes beta decay', 'Ac', 227, 'beta decay'],
  ['Th-227 undergoes positron capture', 'Th', 227, 'positron capture'],
  ['Ra-223 undergoes alpha capture', 'Ra', 223, 'alpha capture'],
  ['Rn-219 undergoes positron decay', 'Rn', 219, 'positron decay'],
  ['Po-215 undergoes beta decay', 'Po', 215, 'beta decay'],
].map(([phrase, sym, A, mode], i) => eqItem(`c2-d-eq-ws${i + 1}`, N(sym, A), mode, `Nuclear WS: ${phrase}`, { source: `${NUCWS}: radioactive decay series #${i + 1}` }))

// "The daughter from above" chain: each daughter is the new nuclide made in the line directly above.
const chainModes = ['beta decay', 'alpha capture', 'positron decay']
let chainParent = decay(N('Po', 215), 'beta decay').product
const chainEq = chainModes.map((mode, i) => {
  const item = eqItem(`c2-d-eq-chain${i + 9}`, chainParent, mode,
    `Nuclear WS line ${i + 9}: the daughter from the line above (${nm(chainParent)}) undergoes ${mode}`,
    { source: `${NUCWS}: “daughter from above” #${i + 9}` })
  item.steps = [`Chain reading: the “daughter from above” is the new nuclide made in the line directly above (${nm(chainParent)}).`, ...item.steps]
  chainParent = decay(chainParent, mode).product
  return item
})

// Exercise 21.2a (page 1 of the Nuclear WS): one blank per equation.
const P = k => ({ ...PARTICLES[k], kind: k })
function blankItem(n, left, right, o = {}) {
  const missing = balance(left, right)
  const onLeft = left.includes(null)
  const sideTxt = (list, k) => list.map(x => (x ? (k === 'Z' ? zs(x.Z) : x.A) : '?')).join(' + ')
  const show = list => list.map(x => (x ? nucOf(x) : '[?]')).join(' + ')
  const full = list => list.map(x => nucOf(x ?? missing)).join(' + ')
  const ident = missing.kind
    ? `Mass ${missing.A} and charge ${missing.Z > 0 ? '+' : ''}${missing.Z === 0 ? '0' : missing.Z < 0 ? `−${-missing.Z}` : missing.Z} is the ${missing.kind === 'gamma' ? 'gamma ray' : PNAMES[missing.kind]} ${PART[missing.kind]}.`
    : `Atomic number ${missing.Z} is ${missing.name.toLowerCase()} (${missing.sym}), so the missing nuclide is ${nm(missing)}.`
  return multi(o.id ?? `c2-d-eq-21a-${n}`, T.eq, `${o.prefix ?? `Exercise 21.2a #${n}`}: complete the equation  ${show(left)} → ${show(right)}`, [
    { label: 'Missing mass number', type: 'num', value: missing.A, exact: true },
    { label: 'Missing atomic number (or charge)', type: 'num', value: missing.Z, exact: true },
    { label: 'Missing species (symbol, name or particle)', type: 'txt', accepts: missing.kind ? SPECIES[missing.kind] : [missing.sym, missing.name], mode: 'name' },
  ], {
    answer: `${full(left)} → ${full(right)}`,
    steps: [
      `The blank is on the ${onLeft ? 'LEFT (a captured particle or the parent)' : 'RIGHT (a product)'}. Left total = right total, separately for tops and bottoms.`,
      `Mass numbers (top): ${sideTxt(left, 'A')} = ${sideTxt(right, 'A')} → ? = ${missing.A}`,
      `Atomic numbers (bottom): ${sideTxt(left, 'Z')} = ${sideTxt(right, 'Z')} → ? = ${String(missing.Z).replace('-', '−')}`,
      ident,
      ...(n === 12 ? ['Note: as printed, this is balanced with a beta particle (N-11). In real life C-11 is a positron emitter, but compute it as the worksheet asks.'] : []),
    ],
    source: o.source ?? `${NUCWS}: Exercise 21.2a #${n}`,
  })
}
const blanks21a = [
  [1, [N('C', 14)], [null, P('beta')]],
  [2, [N('B', 8)], [null, N('Be', 8)]],
  [3, [N('U', 238)], [null, P('alpha')]],
  [4, [N('Kr', 81)], [N('Rb', 81), null]],
  [5, [N('Po', 212)], [N('Pb', 208), null]],
  [6, [null], [N('Pb', 209), P('alpha')]],
  [7, [N('Ba', 140)], [null, P('beta')]],
  [8, [N('Br', 75)], [null, N('Se', 75)]],
  [9, [N('Ar', 38), null], [N('Cl', 38)]],
  [10, [N('I', 131)], [null, P('beta')]],
  [11, [N('Sr', 80), null], [N('Rb', 80)]],
  [12, [N('C', 11)], [null, P('beta')]],
].map(([n, l, r]) => blankItem(n, l, r))

// Describe the change in the nucleus (Exercise 21.2a #13-16).
const describe = [
  ['alpha decay', 'U', 238, 'alpha decay', 13],
  ['beta decay', 'Cs', 137, 'beta decay', 14],
  ['positron decay', 'P', 30, 'positron decay', 15],
  ['electron capture', 'I', 125, 'beta capture', 16],
].map(([name, sym, A, mode, n]) => {
  const parent = N(sym, A)
  const prod = decay(parent, mode).product
  const dA = prod.A - parent.A
  const dZ = prod.Z - parent.Z
  const dN = (prod.A - prod.Z) - (parent.A - parent.Z)
  const sg = x => (x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0')
  return multi(`c2-d-eq-desc${n}`, T.eq, `Exercise 21.2a #${n}: describe the changes in the nucleus during ${name}. Give each change with a sign (for example −2, 0, +1).`, [
    { label: 'Change in mass number', type: 'num', value: dA, exact: true },
    { label: 'Change in atomic number (protons)', type: 'num', value: dZ, exact: true },
    { label: 'Change in number of neutrons', type: 'num', value: dN, exact: true },
  ], {
    answer: `Mass number ${sg(dA)} · protons ${sg(dZ)} · neutrons ${sg(dN)}`,
    steps: [
      `Example: ${eqLine(decay(parent, mode))}.`,
      `Mass number: ${parent.A} → ${prod.A} (${sg(dA)}). Protons: ${parent.Z} → ${prod.Z} (${sg(dZ)}). Neutrons: ${parent.A - parent.Z} → ${prod.A - prod.Z} (${sg(dN)}).`,
      { 'alpha decay': 'Alpha decay ejects 2 protons and 2 neutrons together.', 'beta decay': 'In beta decay a neutron changes into a proton and an electron; the electron is emitted.', 'positron decay': 'In positron decay a proton changes into a neutron and a positron; the positron is emitted.', 'electron capture': 'In electron capture the nucleus absorbs an electron and a proton becomes a neutron.' }[name],
    ],
    source: `${NUCWS}: Exercise 21.2a #${n}`,
  })
})

const bc14 = decay(N('C', 14), 'beta decay')
const eqMc = [
  M('c2-d-eq-mc-correct', T.eq, 'Which equation correctly shows the beta decay of carbon-14?',
    eqLine(bc14),
    [`${nucTxt(14, 6, 'C')} → ${PART.beta} + ${nucTxt(14, 5, 'B')}`, `${nucTxt(14, 6, 'C')} → ${PART.beta} + ${nucTxt(13, 7, 'N')}`, `${nucTxt(14, 6, 'C')} + ${PART.beta} → ${nucTxt(14, 7, 'N')}`],
    'Only the first balances: tops 14 = 0 + 14 and bottoms 6 = (−1) + 7. Beta decay RAISES Z by 1 (the second choice lowers it), the mass number must stay 14 (the third changes it), and in decay the beta particle is a product, not a reactant.',
    { source: 'Nuclear equations practice (beta decay)' }),
  M('c2-d-eq-mc-capture', T.eq, 'In class wording, which statement correctly describes beta capture (electron capture)?',
    'The nucleus absorbs an electron (⁰₋₁e is a reactant): the mass number stays the same and the atomic number decreases by 1',
    ['The nucleus emits an electron (⁰₋₁e is a product): the mass number stays the same and the atomic number increases by 1', 'The nucleus absorbs an alpha particle: the mass number increases by 4 and the atomic number increases by 2', 'The nucleus absorbs an electron, so the mass number drops by 1 and the atomic number stays the same'],
    'Capture means the particle is a REACTANT. An absorbed electron cancels one positive charge, so Z goes down by 1, while its mass is about zero so A is unchanged. The second choice is beta decay, the third is alpha capture.',
    { source: 'Nuclear equations practice (capture vs decay)' }),
  M('c2-d-eq-mc-z', T.eq, 'Bismuth-210 (Z = 83) undergoes beta decay. What is the new nuclide?',
    nm(decay(N('Bi', 210), 'beta decay').product).replace(/^./, c => c.toUpperCase()),
    [nm(decay(N('Bi', 210), 'positron decay').product).replace(/^./, c => c.toUpperCase()), `Bismuth-${211}`, nm(decay(N('Bi', 210), 'alpha decay').product).replace(/^./, c => c.toUpperCase())],
    'Beta decay keeps the mass number (210) and raises Z by 1 to 84, which is polonium. Lead-210 would come from positron decay (Z − 1), and thallium-206 from alpha decay (A − 4, Z − 2).',
    { source: 'Nuclear equations practice (naming the daughter)' }),
]

const eqDrill = [...reviewEq, ...wsExamples, ...wsEq, ...chainEq, ...blanks21a, ...describe, ...eqMc]

// ---------- Half-life ----------
function hlItem(id, prompt, given, find, sf, unit, o = {}) {
  const r = hlSteps(given, find, sf, unit)
  return num(id, T.half, prompt, r.value, r.answer, { sf, steps: r.steps, ...o })
}
const G = (v, sfig, show) => (show ? [v, sfig, show] : [v, sfig])
const reviewHalf = [
  hlItem('c2-d-hl-rev1', 'A 64.7 g sample of a radioactive isotope with a half-life of 5.36 hours decays for 16.1 hours. What is the final mass?', { mi: G(64.7, 3), t12: G(5.36, 3), time: G(16.1, 3) }, 'mf', 3, { m: 'g', t: 'hours' }, { source: `${REV}: Half-Life #1` }),
  hlItem('c2-d-hl-rev2', 'A 27.3 g sample of carbon-14 (half-life = 5730 years) decays for 17,200 years. What is the final mass?', { mi: G(27.3, 3), t12: G(5730, 4, '5730'), time: G(17200, 3) }, 'mf', 3, { m: 'g', t: 'years' }, { source: `${REV}: Half-Life #2` }),
  hlItem('c2-d-hl-rev3', 'After 42.5 minutes, a radioactive isotope (half-life = 14.2 minutes) has 4.83 g remaining. What was the initial mass?', { mf: G(4.83, 3), t12: G(14.2, 3), time: G(42.5, 3) }, 'mi', 3, { m: 'g', t: 'minutes' }, { source: `${REV}: Half-Life #3` }),
  hlItem('c2-d-hl-rev4', 'A 7.56 g sample remains after 4.00 half-lives. Find the initial mass.', { mf: G(7.56, 3), N: G(4.00, 3) }, 'mi', 3, { m: 'g' }, { source: `${REV}: Half-Life #4`, hint: 'Going backward doubles the mass once per half-life.' }),
  hlItem('c2-d-hl-rev5', 'A 182 g sample of cesium-137 (half-life = 30.1 years) decays to 22.6 g. How many years have passed?', { mi: G(182, 3), mf: G(22.6, 3), t12: G(30.1, 3) }, 'time', 3, { m: 'g', t: 'years' }, { source: `${REV}: Half-Life #5` }),
  hlItem('c2-d-hl-rev6', 'A 12.4 g sample of sodium-24 (half-life = 15.0 hours) decays to 0.775 g. How long has it decayed?', { mi: G(12.4, 3), mf: G(0.775, 3), t12: G(15.0, 3) }, 'time', 3, { m: 'g', t: 'hours' }, { source: `${REV}: Half-Life #6` }),
  hlItem('c2-d-hl-rev7', 'A 146 g sample decays to 18.2 g in 29.7 hours. Determine the half-life of the isotope.', { mi: G(146, 3), mf: G(18.2, 3), time: G(29.7, 3) }, 't12', 3, { m: 'g', t: 'hours' }, { source: `${REV}: Half-Life #7` }),
  hlItem('c2-d-hl-rev8', 'A 58.3 g sample decays to 9.72 g in 26.4 minutes. What is its half-life?', { mi: G(58.3, 3), mf: G(9.72, 3), time: G(26.4, 3) }, 't12', 3, { m: 'g', t: 'minutes' }, { source: `${REV}: Half-Life #8` }),
]
const wsHalf = [
  hlItem('c2-d-hl-ws1', 'A 127.45 g sample decays to 31.86 g in 14.25 hours. What is the half-life of the substance?', { mi: G(127.45, 5), mf: G(31.86, 4), time: G(14.25, 4) }, 't12', 4, { m: 'g', t: 'hours' }, { source: `${HLWS} #1` }),
  hlItem('c2-d-hl-ws2', 'A radioactive element has a half-life of 6.50 hours. How much of a 200.00 g sample remains after 19.50 hours?', { mi: G(200.00, 5), t12: G(6.50, 3), time: G(19.50, 4) }, 'mf', 3, { m: 'g', t: 'hours' }, { source: `${HLWS} #2` }),
  hlItem('c2-d-hl-ws3', 'A 96.00 g substance decays to 12.00 g over a period of 18.00 years. What is the half-life?', { mi: G(96.00, 4), mf: G(12.00, 4), time: G(18.00, 4) }, 't12', 4, { m: 'g', t: 'years' }, { source: `${HLWS} #3` }),
  hlItem('c2-d-hl-ws4', 'How much of a 144.00 g sample will remain after 4.75 half-lives?', { mi: G(144.00, 5), N: G(4.75, 3) }, 'mf', 3, { m: 'g' }, { source: `${HLWS} #4`, hint: 'N is given, and it does not have to be a whole number.' }),
  hlItem('c2-d-hl-ws5', 'A 310.00 g sample has decayed to 77.50 g. If the half-life is 2.25 days, how much time has passed?', { mi: G(310.00, 5), mf: G(77.50, 4), t12: G(2.25, 3) }, 'time', 3, { m: 'g', t: 'days' }, { source: `${HLWS} #5` }),
  hlItem('c2-d-hl-ws6', 'A piece of wood contains 15.63% of its original carbon-14. If carbon-14 has a half-life of 5,730 years, how old is the sample?', { mi: G(100, 3, '100'), mf: G(15.63, 4), t12: G(5730, 4, '5730') }, 'time', 4, { m: '%', t: 'years' }, { source: `${HLWS} #6`, hint: 'Treat the original as 100 and the remainder as 15.63; only the ratio matters.' }),
  hlItem('c2-d-hl-ws7', 'Iodine-131 has a half-life of 5.02 days. How much of a 185.00 g sample remains after 32.08 days?', { mi: G(185.00, 5), t12: G(5.02, 3), time: G(32.08, 4) }, 'mf', 3, { m: 'g', t: 'days' }, { source: `${HLWS} #7` }),
  hlItem('c2-d-hl-ws8', 'A 225.00 g sample of a substance decays to 17.58 g in 21.50 hours. What is the half-life?', { mi: G(225.00, 5), mf: G(17.58, 4), time: G(21.50, 4) }, 't12', 4, { m: 'g', t: 'hours' }, { source: `${HLWS} #8` }),
  hlItem('c2-d-hl-ws9', 'After 24.00 hours, a sample has decayed to 10.94 g. The half-life is 5.13 hours. What was the original mass?', { mf: G(10.94, 4), time: G(24.00, 4), t12: G(5.13, 3) }, 'mi', 3, { m: 'g', t: 'hours' }, { source: `${HLWS} #9` }),
  hlItem('c2-d-hl-ws10', 'A 500.00 g sample decays to 62.50 g. If the half-life is 3.25 days, how much time has passed?', { mi: G(500.00, 5), mf: G(62.50, 4), t12: G(3.25, 3) }, 'time', 3, { m: 'g', t: 'days' }, { source: `${HLWS} #10` }),
]
const classHalf = [
  hlItem('c2-d-hl-cls1', 'Fluorine-21 has a half-life of 5.0 seconds. If you start with 25.0 grams, how much would remain after 60.0 seconds?', { mi: G(25.0, 3), t12: G(5.0, 2), time: G(60.0, 3) }, 'mf', 2, { m: 'g', t: 'seconds' }, { source: 'Half-Life notes: example 1' }),
  hlItem('c2-d-hl-cls2', 'Calcium-47 has a half-life of 4.5 days. How many grams were initially present if 2.50 grams remain after 25 days?', { mf: G(2.50, 3), t12: G(4.5, 2), time: G(25, 2) }, 'mi', 2, { m: 'g', t: 'days' }, { source: 'Half-Life notes: example 2', hint: 'Keep N unrounded (5.556), or at least note 5.6 gives about the same 2-sig-fig answer.' }),
  hlItem('c2-d-hl-cls3', 'A 173.0 g sample of a substance decays to 11.8 g in 3.78 hours. What is the half-life?', { mi: G(173.0, 4), mf: G(11.8, 3), time: G(3.78, 3) }, 't12', 3, { m: 'g', t: 'hours' }, { source: 'Half-Life notes: example 3 (log method)' }),
]
const halfMc = [
  M('c2-d-hl-pct', T.half, 'After 2 half-lives, what percent of the original radioactive sample remains?',
    '25%', ['0%', '50%', '12.5%'],
    'Each half-life halves what is left: 100% → 50% → 25%. Two half-lives is not “all gone” (0%), one half-life is 50%, and 12.5% is three half-lives.',
    { source: 'Half-life practice (percent left)' }),
  M('c2-d-hl-stable', T.half, 'Which isotope is the LEAST stable?',
    'One with a half-life of 2.5 seconds', ['One with a half-life of 14.29 days (P-32)', 'One with a half-life of 5730 years (C-14)', 'One with a half-life of 4.468 × 10⁹ years (U-238)'],
    'Atoms with short half-lives decay quickly, so they are less stable. A long half-life means the nuclei last a long time.',
    { source: 'Half-Life notes (stability)' }),
  M('c2-d-hl-formula', T.half, 'Which is the class half-life equation?',
    'Mf = Mi(½)ᴺ, where N = time ÷ half-life', ['Mf = Mi × N ÷ 2', 'Mf = Mi − (half-life × time)', 'Mf = Mi(½)^(half-life ÷ time)'],
    'The sample is halved once per half-life, so Mf = Mi(½)ᴺ with N = time ÷ t½. The last choice flips N upside down; the others do not describe repeated halving.',
    { source: 'Half-Life notes (equation)' }),
  M('c2-d-hl-87', T.half, 'A radioactive isotope has a half-life of 8 days. How long until 87.5% of a sample has decayed?',
    '24 days', ['16 days', '40 days', '70 days'],
    '87.5% decayed means 12.5% remains, which is (½)³, so N = 3 half-lives and the time is 3 × 8 = 24 days. 16 days (N = 2) is only 75% decayed, and 40 days (N = 5) is about 97% decayed.',
    { source: 'Half-life practice (percent decayed)' }),
  M('c2-d-hl-ratio', T.half, 'A sample’s initial mass is exactly 16 times its final mass. How many half-lives have passed?',
    '4', ['2', '8', '16'],
    'Each half-life halves the mass: 16 = 2⁴, so N = 4. A ratio of 16 does not mean 16 half-lives, and 8 would be a ratio of 256.',
    { source: 'Half-life practice (power of 2 shortcut)' }),
  M('c2-d-hl-three', T.half, 'A 80.0 g sample goes through 3 half-lives. How much of the original isotope is left?',
    '10.0 g', ['26.7 g', '40.0 g', '20.0 g'],
    '80.0 → 40.0 → 20.0 → 10.0 g (or 80.0 × (½)³). Dividing by 3 gives 26.7 g, and 40.0 and 20.0 g are the amounts after one and two half-lives.',
    { source: 'Half-life practice (halving)' }),
]

// ---------- Light, waves and energy ----------
const lamToM = ([v, u]) => (u === 'nm' ? v * 1e-9 : v)
// given: { lam: [value, 'nm'|'m'] } | { nu } | { E }. find: 'nu' | 'lam' | 'E'. o.gShow: how the given is displayed.
function lightItem(id, prompt, given, find, sf, o = {}) {
  const { sfIn = sf, gShow, answer: ansOverride, ...rest } = o
  const sym = { nu: 'ν', lam: 'λ', E: 'E' }[find]
  const unit = { nu: 'Hz', lam: 'm', E: 'J' }[find]
  const lines = []
  let value
  let usesH = true
  if (given.lam) {
    const lamM = lamToM(given.lam)
    const gtxt = given.lam[1] === 'nm' ? `${gShow ?? f(given.lam[0], sfIn)} nm` : `${s(given.lam[0], sfIn)} m`
    lines.push(`Given: λ = ${gtxt}. Find ${sym}.`)
    if (given.lam[1] === 'nm') lines.push(`Convert nm → m FIRST: ${gtxt} × (1 m ÷ 10⁹ nm) = ${s(lamM, sfIn)} m`)
    if (find === 'nu') {
      value = lightCalcNu(lamM)
      usesH = false
      lines.push('c = λν, so ν = c ÷ λ', `ν = (3.00 × 10⁸ m/s) ÷ (${s(lamM, sfIn)} m) = ${s(value, 4)} s⁻¹ = ${s(value, 4)} Hz`)
    } else {
      value = H * C / lamM
      lines.push('Wavelength is given, so E = hc ÷ λ', `E = (6.63 × 10⁻³⁴ J·s)(3.00 × 10⁸ m/s) ÷ (${s(lamM, sfIn)} m) = ${s(value, 4)} J`, `Two-step check: ν = c ÷ λ = ${s(C / lamM, 4)} Hz, then E = hν = ${s(H * (C / lamM), 4)} J.`)
    }
  } else if (given.nu) {
    lines.push(`Given: ν = ${s(given.nu, sfIn)} Hz. Find ${sym}.`)
    if (find === 'lam') {
      value = C / given.nu
      usesH = false
      lines.push('c = λν, so λ = c ÷ ν', `λ = (3.00 × 10⁸ m/s) ÷ (${s(given.nu, sfIn)} s⁻¹) = ${s(value, 4)} m`)
    } else {
      value = H * given.nu
      lines.push('Frequency is given, so E = hν', `E = (6.63 × 10⁻³⁴ J·s)(${s(given.nu, sfIn)} s⁻¹) = ${s(value, 4)} J`)
    }
  } else {
    lines.push(`Given: E = ${s(given.E, sfIn)} J. Find ${sym}.`)
    if (find === 'nu') {
      value = given.E / H
      lines.push('E = hν, so ν = E ÷ h', `ν = (${s(given.E, sfIn)} J) ÷ (6.63 × 10⁻³⁴ J·s) = ${s(value, 4)} s⁻¹ = ${s(value, 4)} Hz`)
    } else {
      value = H * C / given.E
      lines.push('E = hc ÷ λ, so λ = hc ÷ E', `λ = (6.63 × 10⁻³⁴ J·s)(3.00 × 10⁸ m/s) ÷ (${s(given.E, sfIn)} J) = ${s(value, 4)} m`)
    }
  }
  lines.push(`Round to ${sf} sig figs: ${s(value, sf)} ${unit}.`)
  if (usesH) {
    const alt = given.lam ? (find === 'E' ? H_WS * C / lamToM(given.lam) : 0) : given.nu ? H_WS * given.nu : find === 'nu' ? given.E / H_WS : H_WS * C / given.E
    lines.push(s(alt, sf) === s(value, sf) ? 'With h = 6.6262 × 10⁻³⁴ J·s (the worksheet value) you get the same answer.' : `With h = 6.6262 × 10⁻³⁴ J·s (the worksheet value) you get ${s(alt, sf)} ${unit}; the last digit differs by about 1, which is fine (both accepted).`)
  }
  const topic = given.E || find === 'E' ? T.quantum : T.waves
  return num(id, topic, prompt, value, ansOverride ?? `${s(value, sf)} ${unit}`, { sf, steps: lines, ...rest })
}
const lightCalcNu = lamM => C / lamM

// Two answers from one frequency (Wave WS #5 and #6).
function lightPair(id, prompt, nu, sf, order, o = {}) {
  const E = H * nu
  const lam = C / nu
  const parts = { E: { label: 'Energy E (J)', type: 'num', value: E, sf }, lam: { label: 'Wavelength λ (m)', type: 'num', value: lam, sf } }
  return multi(id, T.quantum, prompt, order.map(k => parts[k]), {
    answer: `E = ${s(E, sf)} J · λ = ${s(lam, sf)} m`,
    steps: [
      `Given ν = ${s(nu, sf >= 3 ? 4 : sf)} Hz.`,
      `E = hν = (6.63 × 10⁻³⁴ J·s)(${s(nu, sf >= 3 ? 4 : sf)} s⁻¹) = ${s(E, 4)} J`,
      `λ = c ÷ ν = (3.00 × 10⁸ m/s) ÷ (${s(nu, sf >= 3 ? 4 : sf)} s⁻¹) = ${s(lam, 4)} m`,
      `Round to ${sf} sig figs: E = ${s(E, sf)} J, λ = ${s(lam, sf)} m (with h = 6.6262 × 10⁻³⁴ you get E = ${s(H_WS * nu, sf)} J).`,
    ],
    ...o,
  })
}

const reviewLight = [
  lightItem('c2-d-lt-rev1', 'Find the energy of an infrared photon whose frequency is 2.0 × 10¹² Hz.', { nu: 2.0e12 }, 'E', 2, { source: `${REV}: Light & Energy #1` }),
  lightItem('c2-d-lt-rev2', 'What is the wavelength of a red light wave whose frequency is 4.3 × 10¹⁴ Hz?', { nu: 4.3e14 }, 'lam', 2, { source: `${REV}: Light & Energy #2` }),
  lightItem('c2-d-lt-rev3', 'Calculate the frequency of an X-ray wave that has a wavelength of 925 nm.', { lam: [925, 'nm'] }, 'nu', 3, { source: `${REV}: Light & Energy #3`, hint: 'Convert nm to m first. (925 nm is really infrared light, but compute it as asked.)' }),
  lightItem('c2-d-lt-rev4', 'What is the energy of a cosmic ray photon whose wavelength is 795 nm?', { lam: [795, 'nm'] }, 'E', 3, { source: `${REV}: Light & Energy #4`, hint: 'Wavelength given, energy wanted: E = hc ÷ λ. (795 nm is really near-infrared, but compute it as asked.)' }),
  lightItem('c2-d-lt-rev5', 'Find the frequency of a microwave that carries 3.4 × 10⁻²⁵ J of energy.', { E: 3.4e-25 }, 'nu', 2, { source: `${REV}: Light & Energy #5` }),
]
const wsLight = [
  lightItem('c2-d-lt-ws1', 'How many joules of energy are there in one photon of orange light whose wavelength is 630 nm? (Work required.)', { lam: [630, 'nm'] }, 'E', 2, {
    gShow: '630', sfIn: 3, answer: `${s(H * C / 630e-9, 2)} J (${s(H * C / 630e-9, 3)} J if you treat 630 as 3 sig figs)`, source: `${WAVEWS} #1`,
  }),
  lightItem('c2-d-lt-ws2', 'Violet light has a wavelength of 4.10 × 10⁻¹² m. What is the frequency?', { lam: [4.10e-12, 'm'] }, 'nu', 3, { source: `${WAVEWS} #2`, hint: 'Compute as given. (Real violet light is about 4.1 × 10⁻⁷ m; 10⁻¹² m is a gamma-ray wavelength.)' }),
  lightItem('c2-d-lt-ws3', 'If an X-ray machine emits E.M.R. with a wavelength of 1.00 × 10⁻¹⁰ meters, what is the frequency?', { lam: [1.00e-10, 'm'] }, 'nu', 3, { source: `${WAVEWS} #3` }),
  lightItem('c2-d-lt-ws4', 'A photon has a frequency (ν) of 2.68 × 10⁶ Hz. Calculate its energy.', { nu: 2.68e6 }, 'E', 3, { source: `${WAVEWS} #4` }),
  lightPair('c2-d-lt-ws5', 'Calculate the energy (E) and wavelength (λ) of a photon of light with a frequency (ν) of 6.165 × 10¹⁴ Hz.', 6.165e14, 3, ['E', 'lam'], { source: `${WAVEWS} #5` }),
  lightPair('c2-d-lt-ws6', 'Calculate the wavelength and energy of light that has a frequency of 1.5 × 10¹⁵ Hz.', 1.5e15, 2, ['lam', 'E'], { source: `${WAVEWS} #6` }),
  lightItem('c2-d-lt-ws7', 'Calculate the wavelength of radiation with a frequency of 8.0 × 10¹⁴ Hz.', { nu: 8.0e14 }, 'lam', 2, { source: `${WAVEWS} #7` }),
]
const classLight = [
  lightItem('c2-d-lt-cls1', 'Find the frequency of a photon with a wavelength of 434 nm.', { lam: [434, 'nm'] }, 'nu', 3, { source: 'Waves & Particles notes: example 1' }),
  lightItem('c2-d-lt-cls2', 'Find the energy of a red photon with a frequency of 4.57 × 10¹⁴ Hz.', { nu: 4.57e14 }, 'E', 3, { source: 'Waves & Particles notes: example 2' }),
  lightItem('c2-d-lt-h656', 'The red line in hydrogen’s spectrum has a wavelength of 656 nm. What is the energy of one photon of this light?', { lam: [656, 'nm'] }, 'E', 3, { source: 'Bohr Model notes (hydrogen lines)' }),
]

// Spectrum ranking (order mode): list variants so abbreviations and plurals are accepted.
const ALT = {
  radio: ['radio'], microwave: ['microwave', 'microwaves'], infrared: ['infrared', 'ir'], visible: ['visible'],
  ultraviolet: ['ultraviolet', 'uv'], 'x-ray': ['x-ray', 'x-rays', 'xray', 'xrays'], gamma: ['gamma', 'gamma-ray', 'gamma-rays', 'gammaray', 'gammarays'],
}
const orderAccepts = keys => keys.reduce((acc, k) => acc.flatMap(a => ALT[k].map(v => [...a, v])), [[]]).map(a => a.join(', '))
const SPEC = ['radio', 'microwave', 'infrared', 'visible', 'ultraviolet', 'x-ray', 'gamma']
const SPEC_TXT = ['radio', 'microwave', 'infrared', 'visible', 'ultraviolet', 'X-ray', 'gamma']
const rankItem = (id, prompt, keys, answerKeys, o = {}) => txt(id, T.waves, prompt, orderAccepts(keys), { mode: 'order', answer: answerKeys.join(' < '), ...o })

const waves = [
  rankItem('c2-d-wv-ws8', 'Rank these parts of the electromagnetic spectrum from LOWEST frequency to HIGHEST: ultraviolet, radio, gamma, infrared, X-ray, visible, microwave. (Separate with commas.)', SPEC, SPEC_TXT, {
    steps: ['Lowest frequency = longest wavelength = lowest energy: radio.', 'Order: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma (memory aid: Raging Martians Invaded Venus Using X-ray Guns).'],
    source: `${WAVEWS} #8`,
  }),
  rankItem('c2-d-wv-ws9', 'Rank these parts of the electromagnetic spectrum from SHORTEST wavelength to LONGEST: microwave, gamma, visible, radio, X-ray, infrared, ultraviolet. (Separate with commas.)', [...SPEC].reverse(), [...SPEC_TXT].reverse(), {
    steps: ['Shortest wavelength = highest frequency: gamma.', 'It is the reverse of the frequency order: gamma, X-ray, ultraviolet, visible, infrared, microwave, radio.'],
    source: `${WAVEWS} #9`,
  }),
  M('c2-d-wv-ws10', T.waves, 'What is the relationship between frequency and wavelength?',
    'Inverse: when frequency doubles, wavelength is cut in half',
    ['Direct: when frequency doubles, wavelength doubles', 'No relationship: wavelength depends only on amplitude', 'Direct, but only for visible light'],
    'c = λν and c is constant, so λ = c ÷ ν: as one goes up the other goes down. The relationship holds for every kind of electromagnetic wave, and amplitude does not set the wavelength.',
    { source: `${WAVEWS} #10` }),
  M('c2-d-wv-ws11', T.waves, 'What is the relationship between frequency and energy?',
    'Direct: E = hν, so doubling the frequency doubles the energy', ['Inverse: higher frequency means less energy', 'No relationship: energy depends only on brightness', 'Energy equals frequency squared'],
    'Planck’s constant h is fixed, so E is proportional to ν. Brightness changes how many photons arrive, not the energy of each one.',
    { source: `${WAVEWS} #11` }),
  M('c2-d-wv-draw', T.waves, 'Wave Calculations WS #1: which drawing shows a wave of light with HIGH frequency?',
    'Many waves packed close together, each with a short wavelength', ['Only a few long, stretched-out waves', 'One very tall wave with a long wavelength', 'Waves with a large amplitude but the same spacing as a low-frequency wave'],
    'High frequency means many waves pass a point each second, so each one is short. Few long waves is LOW frequency, and amplitude is the height, not the frequency.',
    { source: `${WAVEWS}: #1 (draw a wave)` }),
  M('c2-d-wv-lambda', T.waves, 'What is the wavelength of a wave?',
    'The length of one complete wave, such as crest to crest', ['The number of waves that pass a point each second', 'The height from the center line to a crest', 'How fast the wave travels'],
    'Wavelength (λ) is a length, measured in meters or nanometers. The number of waves per second is frequency, the height from the center is amplitude, and speed is c for light.',
    { source: 'Waves & Particles notes (vocabulary)' }),
  M('c2-d-wv-amp', T.waves, 'On a wave diagram, what does the amplitude measure?',
    'The distance from the center (equilibrium) line to the top of a crest or bottom of a trough', ['The distance between two crests', 'The number of crests passing a point per second', 'The time for one wave to pass'],
    'Amplitude is the vertical distance from the middle line to a crest or trough and is related to the wave’s energy/intensity. Crest-to-crest is wavelength, and crests per second is frequency.',
    { source: `${WAVEWS} (amplitude)` }),
  M('c2-d-wv-hz', T.waves, 'Which unit is equivalent to one hertz (Hz)?',
    'One wave per second (s⁻¹)', ['One meter per second (m/s)', 'One joule-second (J·s)', 'One meter (m)'],
    'Frequency counts waves per second, so 1 Hz = 1/s = s⁻¹. m/s is a speed, J·s are the units of Planck’s constant, and m is a wavelength.',
    { source: 'Waves & Particles notes (hertz)' }),
  M('c2-d-wv-violet', T.waves, 'Compared with red light, violet light in a vacuum has…',
    'a higher frequency, a shorter wavelength, and the same speed', ['a lower frequency and a longer wavelength', 'a higher frequency and a faster speed', 'the same frequency but a shorter wavelength'],
    'All electromagnetic waves travel at c in a vacuum. Violet has the higher frequency, so by c = λν it must have the shorter wavelength, and by E = hν more energy per photon.',
    { source: 'Waves & light practice (spectrum)' }),
  M('c2-d-wv-energy', T.waves, 'Which type of electromagnetic radiation has the most energy per photon?',
    'Ultraviolet', ['Microwave', 'Infrared', 'Visible light'],
    'Energy rises with frequency, and ultraviolet has the highest frequency of these four (radio < microwave < infrared < visible < ultraviolet).',
    { source: 'Waves & light practice (energy order)' }),
]

// ---------- Quantum theory, Bohr model and spectra ----------
const quantum = [
  M('c2-d-qt-planck', T.quantum, 'Planck (1900) studied the light emitted by hot objects. What did he conclude?',
    'Energy is emitted in small, specific amounts called quanta', ['Light travels only as a continuous wave', 'Electrons move in fixed circular orbits', 'Atoms have a tiny, dense nucleus'],
    'Planck’s key idea was that energy comes in tiny packets (quanta), not a smooth flow. Fixed circular orbits are Bohr’s idea, and the nucleus is Rutherford’s.',
    { source: 'Waves & Particles notes (Planck 1900)' }),
  M('c2-d-qt-quantum', T.quantum, 'What is a quantum?',
    'The minimum amount of energy that can be gained or lost', ['The speed of light in a vacuum', 'The largest amount of energy an atom can hold', 'A particle in the nucleus with no charge'],
    'A quantum is the smallest possible change in energy: think of stairs (only whole steps) versus a ramp. The speed of light is c, and a neutral nuclear particle is a neutron.',
    { source: 'Waves & Particles notes (quantum)' }),
  M('c2-d-qt-einstein', T.quantum, 'Einstein (1905) explained the photoelectric effect. What did he conclude about light?',
    'Light has properties of both waves and particles (wave-particle duality)', ['Light is only a continuous wave', 'Light has no energy until it hits a metal', 'Light is made of electrons'],
    'One photon with enough energy knocks out one electron, which only makes sense if light comes in particle-like packets, while diffraction shows its wave side. Light is made of photons, not electrons.',
    { source: 'Waves & Particles notes (Einstein 1905)' }),
  M('c2-d-qt-photon', T.quantum, 'What is a photon?',
    'A particle of light that carries one quantum of energy', ['A positively charged electron', 'A neutral particle in the nucleus', 'A helium nucleus given off in radioactive decay'],
    'A photon is a packet of electromagnetic energy with no mass and no charge. A positively charged electron is a positron, a neutral nuclear particle is a neutron, and a helium nucleus is an alpha particle.',
    { source: 'Waves & Particles notes (photon)' }),
  M('c2-d-qt-duality', T.quantum, 'Electrons can behave as both a wave and a particle. What is this idea called?',
    'Wave-particle duality', ['The photoelectric effect', 'A line-emission spectrum', 'The atomic fingerprint'],
    'Wave-particle duality (shown by the double slit experiment) is the idea that light and matter have both wave and particle properties. The photoelectric effect is one experiment supporting it for light.',
    { source: 'Waves & Particles notes (electron duality)' }),
  M('c2-d-qt-bright', T.quantum, 'Red light shines on a metal and no electrons come out, even when the light is made much brighter. Why?',
    'Each red photon has too little energy, and brightness only adds more photons of the same energy', ['Bright light heats the metal so electrons stay in', 'Brighter light has lower-frequency photons', 'Red photons always carry more energy than blue photons'],
    'A photon’s energy is E = hν, set by frequency alone. If one photon cannot free an electron, more photons will not help. Blue light (higher ν) can.',
    { source: 'Photoelectric effect practice' }),
  M('c2-d-qt-compare', T.quantum, 'Which photon carries the most energy?',
    'Violet light', ['Red light', 'Infrared radiation', 'Microwaves'],
    'E = hν, and violet has the highest frequency of these. Red light, infrared and microwaves have progressively lower frequencies and energies.',
    { source: 'Quantum theory practice (E = hν)' }),
  M('c2-d-bh-ground', T.bohr, 'In the Bohr model, what is an atom’s ground state?',
    'The state in which its electrons are in the lowest available energy levels', ['The state in which electrons have left the atom', 'The state in which the atom is giving off a photon', 'The state in which electrons are in the highest energy level'],
    'The ground state is the lowest-energy arrangement. Adding energy produces an excited state; the electron falling back down emits a photon.',
    { source: 'Bohr Model notes (ground state)' }),
  M('c2-d-bh-emit', T.bohr, 'An electron in an excited hydrogen atom falls to a lower energy level. What happens?',
    'A photon is emitted whose energy equals the difference between the two levels', ['A photon is absorbed whose energy equals the energy of the lower level', 'A neutron is released from the nucleus', 'No energy change occurs'],
    'Energy in raises the electron; falling back releases the difference as a photon (“energy in, photon out”). Absorbing a photon would move the electron up, not down.',
    { source: 'Bohr Model notes (line-emission spectrum)' }),
  M('c2-d-bh-lines', T.bohr, 'Why does hydrogen gas produce a few sharp colored lines instead of a continuous rainbow?',
    'Its electrons can only be in certain energy levels, so only certain photons are produced', ['A prism can only separate four colors', 'Hydrogen’s one electron moves randomly and emits random colors', 'The gas absorbs all the other colors from white light'],
    'Fixed energy levels mean only certain energy differences, so only certain photon energies (colors) appear. A prism can separate any number of colors, and in an emission spectrum the gas is the light source.',
    { source: 'Bohr Model notes (line spectrum)' }),
  M('c2-d-bh-finger', T.bohr, 'Why is an element’s bright-line emission spectrum called its “atomic fingerprint”?',
    'Every element has its own unique pattern of lines', ['Every element has exactly the same four lines', 'It shows the number of neutrons in the nucleus', 'It looks the same as the spectrum of a hot solid'],
    'Different elements have different energy levels, so different line patterns, which can identify an element in a lab or a star. A hot solid gives a continuous spectrum.',
    { source: 'Bohr Model notes (atomic fingerprint)' }),
  M('c2-d-bh-limit', T.bohr, 'Bohr’s calculations of energy levels accurately matched the spectrum of which atoms?',
    'Hydrogen only', ['All elements up to neon', 'Hydrogen and helium only', 'Only the noble gases'],
    'Bohr’s model worked for hydrogen (one electron) but failed for atoms with more electrons, even helium. That is why Schrödinger’s model replaced it.',
    { source: 'Bohr Model notes (other elements)' }),
  M('c2-d-bh-orbital', T.bohr, 'What replaced Bohr’s fixed orbits in the modern model of the atom?',
    'Orbitals: regions where an electron is likely to be found', ['Smaller, tighter circular orbits', 'Fixed paths shared by pairs of electrons', 'Layers of neutrons around the nucleus'],
    'Schrödinger’s wave model gives probabilities, so we describe an electron cloud with orbitals instead of exact paths. Orbits (paths) belong to Bohr.',
    { source: 'Bohr Model / Schrödinger (orbitals)' }),
  M('c2-d-bh-jump', T.bohr, 'Which of these hydrogen electron drops gives off the highest-energy photon?',
    'Level 6 → level 2 (the 410 nm violet line)', ['Level 3 → level 2 (the 656 nm red line)', 'Level 4 → level 2 (the 486 nm blue-green line)', 'Level 5 → level 2 (the 434 nm blue line)'],
    'A bigger drop means more energy, a higher frequency and a shorter wavelength. Among the four visible lines the 6 → 2 drop is the largest, at 410 nm.',
    { source: 'Bohr Model notes (hydrogen lines)' }),
]

// ---------- Putting it together ----------
const strategy = [
  M('c2-d-str-nm', T.quantum, 'A problem gives a wavelength in nanometers and asks for the energy of one photon. What is the best approach?',
    'Convert nm to m first, then use E = hc ÷ λ', ['Use E = hν directly with the wavelength in nm', 'Use c = λν and report the frequency as the energy', 'Multiply the wavelength by Avogadro’s number'],
    'Wavelength must be in meters. With λ known use E = hc ÷ λ (or find ν = c ÷ λ and then E = hν). E = hν needs a frequency, not a wavelength.',
    { source: 'Putting it together: choosing the equation' }),
  M('c2-d-str-hl', T.half, 'You know Mi, Mf and the elapsed time, and you want the half-life. Which method is right?',
    'Find N = log(Mf ÷ Mi) ÷ log(0.5), then t½ = time ÷ N', ['t½ = time × N', 't½ = Mi ÷ Mf', 't½ = time ÷ (Mi − Mf)'],
    'Mf = Mi(½)ᴺ gives N through logarithms, and N is the number of half-lives that fit in the elapsed time, so t½ = time ÷ N. The other expressions have wrong units or no basis in the decay equation.',
    { source: 'Putting it together: half-life with logs' }),
  M('c2-d-str-sf', T.waves, 'How many significant figures should the energy of a photon with ν = 2.0 × 10¹² Hz have (using h = 6.63 × 10⁻³⁴ J·s)?',
    '2', ['1', '3', '4'],
    'The answer is limited by the fewest sig figs in the givens: 2.0 × 10¹² has 2 (h has 3). Do not report 3 or 4 digits just because the calculator shows them.',
    { source: 'Putting it together: significant figures' }),
  M('c2-d-str-capture', T.eq, 'A nuclear equation has ⁰₋₁e on the LEFT side. What process is this?',
    'Beta (electron) capture', ['Beta decay', 'Positron decay', 'Alpha capture'],
    'A particle on the reactant side was captured. ⁰₋₁e is an electron/beta particle, so this is beta (electron) capture. Beta decay would put ⁰₋₁e on the right.',
    { source: 'Putting it together: decay vs capture' }),
]

// ---------- Cumulative exam pool A (fresh variations) ----------
const CUM = 'Unit 2 cumulative practice'
const setA = [
  M('c2-a-th1', T.theory, 'A scientist finds that a beam from beryllium bombarded with alpha particles is neutral and knocks protons out of paraffin wax. Who is this, and what was discovered?',
    'Chadwick; the neutron', ['Rutherford; the nucleus', 'Thomson; the electron', 'Becquerel; radioactivity'],
    'Neutral radiation with about the mass of a proton is the neutron, found by Chadwick in 1932. Rutherford found the nucleus (gold foil), Thomson the electron (cathode ray tube), and Becquerel radioactivity (uranium and photographic plates).',
    { source: `${CUM}: atomic theory` }),
  M('c2-a-th2', T.theory, 'Which part of Dalton’s atomic theory was shown to be wrong by Thomson’s discovery of the electron?',
    'Atoms are indivisible', ['Atoms of different elements are different', 'Atoms combine in whole-number ratios', 'Atoms are rearranged, not created or destroyed, in reactions'],
    'Finding electrons inside atoms showed that atoms can be divided into smaller particles. The other three ideas are still part of modern chemistry (although isotopes later showed that atoms of one element can differ in mass).',
    { source: `${CUM}: atomic theory` }),
  structItem('c2-a-st1', 'Fill in the missing information for ⁴⁰₂₀Ca²⁺: atomic #, protons, electrons and neutrons.', { sym: 'Ca', A: 40, charge: 2 }, ['Z', 'p', 'e', 'n'], { source: `${CUM}: atomic structure (ion)` }),
  structItem('c2-a-st2', 'A neutral atom has a mass # of 31 and 16 neutrons. Fill in the symbol, atomic #, protons and electrons.', { Z: 15, A: 31 }, ['sym', 'Z', 'p', 'e'], { source: `${CUM}: atomic structure`, steps: ['Protons = mass number − neutrons = 31 − 16 = 15.'] }),
  structItem('c2-a-st3', 'An ion has 7 protons, 10 electrons and a mass # of 15. Fill in the symbol (include the charge) and the number of neutrons.', { p: 7, e: 10, A: 15 }, ['sym', 'n'], { source: `${CUM}: atomic structure (ion)` }),
  avgItem('c2-a-av1', 'Chlorine has two common isotopes: 75.8% chlorine-35 and 24.2% chlorine-37. Calculate the average atomic mass.', [[75.8, 35], [24.2, 37]], 3, { source: `${CUM}: average atomic mass` }),
  avgItem('c2-a-av2', 'Neon is 90.48% neon-20, 0.27% neon-21, and 9.25% neon-22. Calculate the average atomic mass.', [[90.48, 20], [0.27, 21], [9.25, 22]], 4, { source: `${CUM}: average atomic mass` }),
  (() => {
    const jb = beanium([{ name: 'Red', count: 48, mass: 163.2 }, { name: 'Green', count: 30, mass: 81.0 }, { name: 'Yellow', count: 22, mass: 63.8 }])
    return multi('c2-a-av3', T.avg, 'Jellybeanium: Red = 48 beans, 163.2 g; Green = 30 beans, 81.0 g; Yellow = 22 beans, 63.8 g. Find the average mass of one red bean, the % of beans that are red, and the average atomic mass of Jellybeanium.', [
      { label: 'Red: average mass of one bean (g)', type: 'num', value: jb.rows[0].each, sf: 3 },
      { label: 'Red: % of beans', type: 'num', value: jb.rows[0].pct, sf: 3 },
      { label: 'Average atomic mass (g)', type: 'num', value: jb.average, sf: 3 },
    ], {
      answer: `Red bean ${f(jb.rows[0].each, 3)} g · ${f(jb.rows[0].pct, 3)}% red · average ${f(jb.average, 3)} g`,
      steps: [
        `Red: 163.2 g ÷ 48 beans = ${f(jb.rows[0].each, 4)} g per bean. Total beans = ${jb.count}, so red is 48 ÷ ${jb.count} × 100 = ${f(jb.rows[0].pct, 3)}%.`,
        ...jb.rows.map(r => `${r.name}: ${f(r.each, 4)} g each × ${f(r.pct / 100, 3)} = ${f(r.each * r.pct / 100, 4)} g`),
        `Average atomic mass = ${f(jb.average, 4)} g (check: total mass ${f(jb.mass, 4)} g ÷ ${jb.count} beans = ${f(jb.mass / jb.count, 4)} g).`,
      ],
      source: `${CUM}: Beanium-style problem`,
    })
  })(),
  M('c2-a-av4', T.avg, 'Element Q has two isotopes: Q-80 (30% abundant) and Q-82 (70% abundant). Which average atomic mass is reasonable?',
    '81.4 amu', ['81.0 amu', '80.6 amu', '82.4 amu'],
    '0.30 × 80 + 0.70 × 82 = 24.0 + 57.4 = 81.4 amu, closer to the abundant Q-82. 81.0 is the simple average, 80.6 would suit 70% Q-80, and 82.4 is above the heaviest isotope.',
    { source: `${CUM}: average atomic mass` }),
  M('c2-a-rad1', T.rad, 'Which radiation is a stream of helium nuclei and can be blocked by a sheet of paper?',
    'Alpha particles', ['Beta particles', 'Gamma rays', 'Positrons'],
    'Alpha particles (⁴₂He, +2) are large and slow, so paper or skin stops them. Beta particles and positrons need aluminum, and gamma rays need thick lead or concrete.',
    { source: `${CUM}: nuclear radiation` }),
  M('c2-a-rad2', T.rad, 'Which pairing of radiation and minimum shielding is correct?',
    'Beta particles: a thin sheet of aluminum', ['Alpha particles: several cm of lead', 'Gamma rays: a sheet of paper', 'Positrons: a sheet of paper'],
    'Alpha is stopped by paper, beta and positrons by thin aluminum, and gamma by thick lead or concrete. The wrong pairs mismatch the penetrating power.',
    { source: `${CUM}: nuclear radiation` }),
  eqItem('c2-a-eq1', N('Ra', 226), 'alpha decay', 'Radium-226 undergoes alpha decay', { source: `${CUM}: nuclear equations` }),
  eqItem('c2-a-eq2', N('Pb', 210), 'beta emission', 'Lead-210 undergoes beta emission', { source: `${CUM}: nuclear equations` }),
  eqItem('c2-a-eq3', N('Na', 22), 'positron decay', 'Sodium-22 undergoes positron decay', { source: `${CUM}: nuclear equations` }),
  eqItem('c2-a-eq4', N('Be', 7), 'beta capture', 'Beryllium-7 undergoes beta capture', { source: `${CUM}: nuclear equations` }),
  blankItem(0, [N('Np', 239)], [null, P('beta')], { id: 'c2-a-eq5', prefix: 'Fill in the blank', source: `${CUM}: nuclear equations (missing piece)` }),
  hlItem('c2-a-hl1', 'A 250.0 g sample of a radioactive isotope with a half-life of 3.20 hours decays for 12.8 hours. What is the final mass?', { mi: G(250.0, 4), t12: G(3.20, 3), time: G(12.8, 3) }, 'mf', 3, { m: 'g', t: 'hours' }, { source: `${CUM}: half-life` }),
  hlItem('c2-a-hl2', 'After 7.50 days, 1.50 g of an isotope (half-life = 2.50 days) remain. What was the initial mass?', { mf: G(1.50, 3), t12: G(2.50, 3), time: G(7.50, 3) }, 'mi', 3, { m: 'g', t: 'days' }, { source: `${CUM}: half-life` }),
  hlItem('c2-a-hl3', 'A 90.0 g sample of iodine-131 (half-life = 8.02 days) decays to 5.00 g. How many days have passed?', { mi: G(90.0, 3), mf: G(5.00, 3), t12: G(8.02, 3) }, 'time', 3, { m: 'g', t: 'days' }, { source: `${CUM}: half-life (non-integer N)` }),
  hlItem('c2-a-hl4', 'A 75.0 g sample decays to 12.0 g in 45.0 minutes. What is the half-life?', { mi: G(75.0, 3), mf: G(12.0, 3), time: G(45.0, 3) }, 't12', 3, { m: 'g', t: 'minutes' }, { source: `${CUM}: half-life (non-integer N)` }),
  M('c2-a-hl5', T.half, 'What fraction of a radioactive sample remains after 3 half-lives?',
    '1/8', ['1/6', '1/3', '1/4'],
    'Each half-life halves the sample: ½ × ½ × ½ = 1/8 (12.5%). 1/4 is two half-lives, and 1/6 or 1/3 come from dividing by N instead of halving N times.',
    { source: `${CUM}: half-life` }),
  lightItem('c2-a-lt1', 'A green laser pointer emits light with a wavelength of 532 nm. What is the frequency of this light?', { lam: [532, 'nm'] }, 'nu', 3, { source: `${CUM}: waves & light` }),
  lightItem('c2-a-lt2', 'An ultraviolet photon has a frequency of 1.2 × 10¹⁵ Hz. What is its energy?', { nu: 1.2e15 }, 'E', 2, { source: `${CUM}: photon energy` }),
  lightItem('c2-a-lt3', 'Blue light has a wavelength of 4.50 × 10⁻⁷ m. What is the energy of one photon of this light?', { lam: [4.50e-7, 'm'] }, 'E', 3, { source: `${CUM}: photon energy` }),
  M('c2-a-lt4', T.quantum, 'Photon X has twice the frequency of photon Y. Compared with Y, photon X has…',
    'half the wavelength and twice the energy', ['twice the wavelength and twice the energy', 'half the wavelength and half the energy', 'twice the wavelength and half the energy'],
    'c = λν: doubling ν halves λ (inverse). E = hν: doubling ν doubles E (direct). Both relationships must be right for the correct choice.',
    { source: `${CUM}: waves & light (relationships)` }),
  rankItem('c2-a-wv1', 'Rank these from HIGHEST photon energy to LOWEST: infrared, gamma, visible, radio. (Separate with commas.)', ['gamma', 'visible', 'infrared', 'radio'], ['gamma', 'visible', 'infrared', 'radio'], {
    steps: ['Energy rises with frequency: radio < infrared < visible < gamma.', 'Highest to lowest: gamma, visible, infrared, radio.'], source: `${CUM}: electromagnetic spectrum`,
  }),
  M('c2-a-bh1', T.bohr, 'In a hydrogen atom, an electron falls from level 4 to level 2. Which statement is correct?',
    'A photon is emitted (a blue-green 486 nm line) with energy equal to the difference between the levels', ['A photon is absorbed with energy equal to level 4', 'A red 656 nm photon is emitted, always', 'No photon is emitted, because falling electrons lose no energy'],
    'Dropping to a lower level releases the energy difference as a photon. The 4 → 2 jump is the 486 nm line; the red 656 nm line is 3 → 2. Absorption raises an electron.',
    { source: `${CUM}: Bohr model` }),
  M('c2-a-bh2', T.bohr, 'Neon signs glow in sharp colors that can identify the gas inside. Which idea explains this?',
    'Each element has a unique set of energy levels, so it emits a unique line spectrum', ['Neon atoms emit a continuous rainbow that the glass filters', 'Neon has more neutrons than other gases', 'The electrons orbit faster in neon than in other atoms'],
    'Only certain photon energies are possible, and the set is different for each element (its atomic fingerprint). A rainbow means every wavelength is present, which is not a line spectrum.',
    { source: `${CUM}: Bohr model (atomic fingerprint)` }),
  M('c2-a-qt1', T.quantum, 'Blue light ejects electrons from a metal, but red light of any brightness does not. What does this support?',
    'Light comes in photons whose energy depends on frequency (E = hν)', ['Light energy depends only on brightness', 'Electrons in a metal are waves', 'Red light has more energy per photon than blue light'],
    'Each blue photon has enough energy to free an electron while each red photon does not. This photoelectric evidence led Einstein to treat light as particle-like photons with E = hν.',
    { source: `${CUM}: quantum theory` }),
]

// ---------- Cumulative exam pool B (fresh variations) ----------
const setB = [
  M('c2-b-th1', T.theory, 'Which statement about Bohr’s model is TRUE?',
    'It explained hydrogen’s line spectrum but failed for atoms with more electrons', ['It showed the atom has a dense nucleus, using gold foil', 'It described electrons as a probability cloud', 'It was based on the discovery of the neutron'],
    'Bohr’s fixed energy levels matched hydrogen only. The nucleus (gold foil) is Rutherford, the probability cloud is Schrödinger, and the neutron is Chadwick.',
    { source: `${CUM}: atomic theory` }),
  M('c2-b-th2', T.theory, 'Which of these discoveries happened FIRST in history?',
    'Becquerel discovered radioactivity (1896)', ['Rutherford discovered the nucleus (1911)', 'Bohr proposed fixed energy levels (1913)', 'Chadwick discovered the neutron (1932)'],
    'Becquerel’s 1896 uranium-and-photographic-plate discovery came first, then Thomson (1897), Rutherford (1911), Bohr (1913), Schrödinger (1926) and Chadwick (1932).',
    { source: `${CUM}: atomic theory (timeline)` }),
  txt('c2-b-th3', T.theory, 'What was the name of the experiment Rutherford used to discover the nucleus?', ['gold foil', 'gold foil experiment', 'gold leaf', 'alpha scattering', 'alpha particle scattering'], {
    steps: ['Rutherford (with Geiger and Marsden) fired alpha particles at thin gold foil. Most passed through; a few rebounded, showing a tiny, dense, positive nucleus.'], source: `${CUM}: atomic theory`,
  }),
  structItem('c2-b-st1', 'Fill in the missing information for ²⁷₁₃Al³⁺: atomic #, protons, electrons and neutrons.', { sym: 'Al', A: 27, charge: 3 }, ['Z', 'p', 'e', 'n'], { source: `${CUM}: atomic structure (ion)` }),
  structItem('c2-b-st2', 'Fill in the missing information for ⁸¹₃₅Br⁻: atomic #, protons, electrons and neutrons.', { sym: 'Br', A: 81, charge: -1 }, ['Z', 'p', 'e', 'n'], { source: `${CUM}: atomic structure (ion)` }),
  structItem('c2-b-st3', 'A neutral atom has 20 electrons and 20 neutrons. Fill in the symbol, atomic #, mass # and protons.', { e: 20, n: 20 }, ['sym', 'Z', 'A', 'p'], { source: `${CUM}: atomic structure`, steps: ['Neutral atom: protons = electrons = 20.'] }),
  avgItem('c2-b-av1', 'Gallium is 60.1% gallium-69 and 39.9% gallium-71. Calculate the average atomic mass.', [[60.1, 69], [39.9, 71]], 3, { source: `${CUM}: average atomic mass` }),
  avgItem('c2-b-av2', 'Magnesium is 78.99% magnesium-24, 10.00% magnesium-25, and 11.01% magnesium-26. Calculate the average atomic mass.', [[78.99, 24], [10.00, 25], [11.01, 26]], 4, { source: `${CUM}: average atomic mass` }),
  num('c2-b-av3', T.avg, 'Boron has two isotopes with masses 10 and 11. Its average atomic mass is 10.8. What percent of boron atoms are boron-11? (Level 3)', (10.8 - 10) / (11 - 10) * 100, `${Math.round((10.8 - 10) / (11 - 10) * 100)}%`, {
    sf: 2,
    steps: ['Let x = the fraction that is boron-11, so boron-10 is 1 − x.', '10(1 − x) + 11x = 10.8 → 10 + x = 10.8', 'x = 0.8, so 80% is boron-11 and 20% is boron-10.', 'Check: 10.8 is much closer to 11 than to 10, so boron-11 should be the more abundant isotope. ✓'],
    source: `${CUM}: average atomic mass (reverse)`,
  }),
  (() => {
    const pb = beanium([{ name: 'Large', count: 24, mass: 96.0 }, { name: 'Medium', count: 56, mass: 168.0 }, { name: 'Small', count: 20, mass: 40.0 }])
    return multi('c2-b-av4', T.avg, 'Peanium: Large = 24 peanuts, 96.0 g; Medium = 56 peanuts, 168.0 g; Small = 20 peanuts, 40.0 g. Find the average mass of one large peanut, the % of peanuts that are medium, and the average atomic mass of Peanium.', [
      { label: 'Large: average mass of one peanut (g)', type: 'num', value: pb.rows[0].each, sf: 3 },
      { label: 'Medium: % of peanuts', type: 'num', value: pb.rows[1].pct, sf: 3 },
      { label: 'Average atomic mass (g)', type: 'num', value: pb.average, sf: 3 },
    ], {
      answer: `Large ${f(pb.rows[0].each, 3)} g · medium ${f(pb.rows[1].pct, 3)}% · average ${f(pb.average, 3)} g`,
      steps: [
        `Large: 96.0 g ÷ 24 = ${f(pb.rows[0].each, 4)} g each. Total peanuts = ${pb.count}; medium = 56 ÷ ${pb.count} × 100 = ${f(pb.rows[1].pct, 3)}%.`,
        ...pb.rows.map(r => `${r.name}: ${f(r.each, 4)} g × ${f(r.pct / 100, 3)} = ${f(r.each * r.pct / 100, 4)} g`),
        `Average atomic mass = ${f(pb.average, 4)} g (shortcut: ${f(pb.mass, 4)} g ÷ ${pb.count} peanuts).`,
      ],
      source: `${CUM}: Beanium-style problem`,
    })
  })(),
  M('c2-b-rad1', T.rad, 'Which type of radiation is the MOST penetrating?',
    'Gamma rays', ['Alpha particles', 'Beta particles', 'Positrons'],
    'Gamma rays are energy with no mass or charge and need several cm of lead or thick concrete. Alpha is least penetrating (paper), and beta and positrons stop at thin aluminum.',
    { source: `${CUM}: nuclear radiation` }),
  M('c2-b-rad2', T.rad, 'Which description fits a beta particle?',
    'A high-speed electron, ⁰₋₁e, with a charge of −1', ['A helium nucleus, ⁴₂He, with a charge of +2', 'A positively charged electron, ⁰₊₁e', 'A neutral packet of energy, ⁰₀γ'],
    'Beta particles are fast electrons. The helium nucleus is an alpha particle, the positively charged electron is a positron, and the neutral energy packet is a gamma ray.',
    { source: `${CUM}: nuclear radiation` }),
  eqItem('c2-b-eq1', N('Pu', 239), 'alpha emission', 'Plutonium-239 undergoes alpha emission', { source: `${CUM}: nuclear equations` }),
  eqItem('c2-b-eq2', N('Tl', 201), 'beta capture', 'Thallium-201 undergoes beta capture', { source: `${CUM}: nuclear equations` }),
  eqItem('c2-b-eq3', N('F', 18), 'positron decay', 'Fluorine-18 undergoes positron decay', { source: `${CUM}: nuclear equations` }),
  eqItem('c2-b-eq4', N('Pb', 206), 'alpha capture', 'Lead-206 undergoes alpha capture', { source: `${CUM}: nuclear equations` }),
  blankItem(0, [N('Na', 24)], [null, P('beta')], { id: 'c2-b-eq5', prefix: 'Fill in the blank', source: `${CUM}: nuclear equations (missing piece)` }),
  blankItem(0, [N('Xe', 127), null], [N('I', 127)], { id: 'c2-b-eq6', prefix: 'Fill in the blank', source: `${CUM}: nuclear equations (missing piece)` }),
  hlItem('c2-b-hl1', 'A 120.0 g sample of an isotope with a half-life of 138 days decays for 552 days. What is the final mass?', { mi: G(120.0, 4), t12: G(138, 3), time: G(552, 3) }, 'mf', 3, { m: 'g', t: 'days' }, { source: `${CUM}: half-life` }),
  hlItem('c2-b-hl2', 'After 20.0 minutes, 2.50 g of a nuclide with a half-life of 4.00 minutes remain. What was the initial mass?', { mf: G(2.50, 3), t12: G(4.00, 3), time: G(20.0, 3) }, 'mi', 3, { m: 'g', t: 'minutes' }, { source: `${CUM}: half-life` }),
  hlItem('c2-b-hl3', 'A 120.0 g sample of phosphorus-32 (half-life = 14.29 days) decays to 40.0 g. How many days have passed?', { mi: G(120.0, 4), mf: G(40.0, 3), t12: G(14.29, 4) }, 'time', 3, { m: 'g', t: 'days' }, { source: `${CUM}: half-life (non-integer N)` }),
  hlItem('c2-b-hl4', 'A 48.0 g sample decays to 7.50 g in 9.60 hours. What is the half-life?', { mi: G(48.0, 3), mf: G(7.50, 3), time: G(9.60, 3) }, 't12', 3, { m: 'g', t: 'hours' }, { source: `${CUM}: half-life (non-integer N)` }),
  M('c2-b-hl5', T.half, 'What percent of a radioactive sample remains after 4 half-lives?',
    '6.25%', ['25%', '12.5%', '0%'],
    'Percent left = 100 × (½)⁴ = 6.25%. 25% is two half-lives, 12.5% is three, and the sample never reaches exactly 0% in the math.',
    { source: `${CUM}: half-life` }),
  lightItem('c2-b-lt1', 'Red light has a wavelength of 6.50 × 10⁻⁷ m. What is its frequency?', { lam: [6.50e-7, 'm'] }, 'nu', 3, { source: `${CUM}: waves & light` }),
  lightItem('c2-b-lt2', 'A photon of light carries 4.0 × 10⁻¹⁹ J of energy. What is its wavelength?', { E: 4.0e-19 }, 'lam', 2, { source: `${CUM}: photon energy` }),
  lightItem('c2-b-lt3', 'A radio station broadcasts at a frequency of 9.5 × 10⁹ Hz. What is the wavelength of its signal?', { nu: 9.5e9 }, 'lam', 2, { source: `${CUM}: waves & light` }),
  lightItem('c2-b-lt4', 'An ultraviolet photon has a wavelength of 3.50 × 10⁻⁷ m. What is its energy?', { lam: [3.50e-7, 'm'] }, 'E', 3, { source: `${CUM}: photon energy` }),
  rankItem('c2-b-wv1', 'Rank these from SHORTEST wavelength to LONGEST: visible, microwave, X-ray, infrared. (Separate with commas.)', ['x-ray', 'visible', 'infrared', 'microwave'], ['X-ray', 'visible', 'infrared', 'microwave'], {
    steps: ['Shortest wavelength = highest frequency: X-ray, then visible, infrared, and microwave is the longest.'], source: `${CUM}: electromagnetic spectrum`,
  }),
  M('c2-b-bh1', T.bohr, 'Which hydrogen electron drop produces the lowest-energy visible photon (the red 656 nm line)?',
    'Level 3 → level 2', ['Level 4 → level 2', 'Level 5 → level 2', 'Level 6 → level 2'],
    'Smaller drop means less energy, a lower frequency and a longer wavelength. The 3 → 2 drop is the smallest of the four visible lines, so it gives the red 656 nm photon.',
    { source: `${CUM}: Bohr model` }),
  M('c2-b-bh2', T.bohr, 'An electron absorbs energy and moves from the ground state to a higher energy level. What is the atom now said to be?',
    'In an excited state', ['In a ground state', 'Radioactive', 'Ionized and negatively charged'],
    'Energy in raises the electron to an excited state. The ground state is the lowest level, and absorbing energy does not make a nucleus radioactive or add charge.',
    { source: `${CUM}: Bohr model` }),
  M('c2-b-qt1', T.quantum, 'Which experiment gave evidence that light behaves as particles (photons)?',
    'The photoelectric effect', ['The gold foil experiment', 'The cathode ray tube experiment', 'The line-emission spectrum of hydrogen'],
    'In the photoelectric effect, single photons eject single electrons, which shows particle behavior. Gold foil (nucleus), cathode rays (electron) and line spectra (energy levels) are about atoms, not light’s particle nature.',
    { source: `${CUM}: quantum theory` }),
  M('c2-b-qt2', T.quantum, 'Which scientist observed hot glowing objects and concluded that energy is emitted in quanta?',
    'Planck', ['Einstein', 'Bohr', 'Schrödinger'],
    'Planck (1900) introduced quanta from hot-object radiation. Einstein (1905) used quanta to explain the photoelectric effect, Bohr used fixed energy levels for hydrogen, and Schrödinger wrote the wave equation.',
    { source: `${CUM}: quantum theory` }),
]

const drill = [
  ...theory, ...structure, ...average, ...waves, ...reviewLight, ...wsLight, ...classLight, ...quantum, ...particles,
  ...eqDrill, ...reviewHalf, ...wsHalf, ...classHalf, ...halfMc, ...strategy,
]

export default [...drill, ...inExam('A', ...setA), ...inExam('B', ...setB)]
