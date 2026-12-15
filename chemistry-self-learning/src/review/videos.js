// Videos shown under each chapter's Visual tab.
//
// NARRATED: the site's own lesson videos, [path, title]. The files are public/videos/chapter-N/<id>.{mp4,webm,jpg} and
// their lengths are in src/videos/chapter-N.json (written by `node publish.mjs chem-N` in ../math-videos). The titles
// match the lesson titles in lessons123.js / lessons5.js and REVIEW_VIDEOS in narrated.js.
//
// OUTSIDE: Chapter 4 has no narrated lessons yet, so it lists the outside videos its lessons already use (the `video`
// fields in App.jsx). `id` is a YouTube id; `url` is a page that cannot be embedded.
export const NARRATED = {
  1: [
    ['chapter-1/01-prefixes', 'Metric prefixes'],
    ['chapter-1/02-conversion-factors', 'Converting units with conversion factors'],
    ['chapter-1/03-temperature', 'Temperature, energy and pressure'],
    ['chapter-1/04-periodic-table', 'Reading the periodic table'],
  ],
  2: [
    ['chapter-2/01-atomic-theory', 'Models of the atom: a timeline'],
    ['chapter-2/02-atomic-structure', 'Protons, neutrons, electrons and isotopes'],
    ['chapter-2/03-average-mass', 'Average atomic mass'],
    ['chapter-2/04-waves', 'Waves and the electromagnetic spectrum'],
    ['chapter-2/05-photons', 'Photons and quantum theory'],
    ['chapter-2/06-bohr', 'The Bohr model and line spectra'],
    ['chapter-2/07-nuclear', 'Nuclear radiation and equations'],
    ['chapter-2/08-half-life', 'Half-life'],
    ['chapter-2/09-exam-review', 'Chapter 2 exam review: 8 quick questions'],
  ],
  3: [
    ['chapter-3/01-blocks', 'Blocks and families of the periodic table'],
    ['chapter-3/02-orbital-rules', 'Three rules for orbital diagrams'],
    ['chapter-3/03-configurations', 'Writing electron configurations'],
    ['chapter-3/04-shorthand', 'Shorthand configurations and exceptions'],
    ['chapter-3/05-ions', 'Electron configurations of ions'],
    ['chapter-3/06-radius', 'Atomic and ionic radius'],
    ['chapter-3/07-ionization-electronegativity', 'Ionization energy, electronegativity and electron affinity'],
    ['chapter-3/08-exam-review', 'Chapter 3 exam review: 8 quick questions'],
  ],
  5: [
    ['chapter-5/01-energy-heat', 'Energy, heat and temperature'],
    ['chapter-5/02-specific-heat', 'Specific heat and q = mcΔT'],
    ['chapter-5/03-solving-q-mct', 'Solving for c, m, ΔT and the final temperature'],
    ['chapter-5/04-heating-curves', 'Heating and cooling curves'],
    ['chapter-5/05-curve-calculations', 'Heating curve calculations'],
    ['chapter-5/06-calorimetry', 'Calorimetry: q_water = −q_metal'],
    ['chapter-5/07-exam-review', 'Chapter 5 exam review: 8 quick questions'],
  ],
}

export const OUTSIDE = {
  4: [
    { id: 'yADrWdNTWEc', title: 'Valence Electrons and the Periodic Table', by: 'Tyler DeWitt', topic: 'Valence electrons' },
    { url: 'https://www.khanacademy.org/science/hs-chemistry/x2613d8165d88df5e:chemical-bonding/x2613d8165d88df5e:covalent-bonds/v/lewis-diagrams-for-molecules', title: 'Lewis diagrams for molecules', by: 'Khan Academy', topic: 'Lewis structures and CO₂' },
    { id: 'PKA4CZwbZWU', title: 'Ionic vs. Molecular', by: 'Tyler DeWitt', topic: 'Ionic and covalent bonds' },
    { id: 'nxebQZUVvTg', title: 'VSEPR Theory: Introduction', by: 'Tyler DeWitt', topic: 'VSEPR shapes' },
    { id: 'DejkvR4pvRw', title: 'Naming Covalent Molecular Compounds', by: 'Tyler DeWitt', topic: 'Covalent naming' },
    { id: 'URc75hoKGLY', title: 'Writing Ionic Formulas: Introduction', by: 'Tyler DeWitt', topic: 'Type I ionic' },
    { id: 'Rq0A-AHdB74', title: 'Naming Ionic Compounds with Transition Metals Introduction', by: 'Tyler DeWitt', topic: 'Type II: Roman numerals' },
    { id: 'MJZeZvDxcx8', title: 'What’s a polyatomic ion?', by: 'Tyler DeWitt', topic: 'Type III: polyatomic ions' },
    { id: '5Jb2u9ihfm4', title: 'Naming Acids Introduction', by: 'Tyler DeWitt', topic: 'Naming acids' },
  ],
}
