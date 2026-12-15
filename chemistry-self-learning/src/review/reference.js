// The cheat sheet: every formula, constant and rule from Chapters 1-5 on one page, using the class conventions.
import { list, p, rule, table, tip, trap } from './build.js'

export const SHEET = [
  {
    id: 'sheet-constants', title: 'Constants & equalities (class reference sheet)',
    body: [
      table('Metric prefixes', ['Prefix', 'Symbol', 'Power of 10', 'Example'], [
        ['mega', 'M', '10⁶', '1 Mg = 10⁶ g'], ['kilo', 'k', '10³', '1 kg = 1000 g'], ['base unit', 'g · L · m · s', '10⁰', '—'],
        ['deci', 'd', '10⁻¹', '10 dg = 1 g'], ['centi', 'c', '10⁻²', '100 cg = 1 g'], ['milli', 'm', '10⁻³', '1000 mg = 1 g'],
        ['micro', 'µ', '10⁻⁶', '10⁶ µg = 1 g'], ['nano', 'n', '10⁻⁹', '10⁹ ng = 1 g'], ['pico', 'p', '10⁻¹²', '10¹² pg = 1 g'],
      ]),
      table('Other equalities', ['Type', 'Equalities'], [
        ['Mass', '16 oz = 1 lb · 1 kg = 2.2 lb · 454 g = 1 lb · 1 ton = 2000 lb'],
        ['Volume', '1 L = 1.0567 qt · 1 mL = 1 cm³ · 1 gal = 3.78 L = 4 qt = 128 oz · 1 qt = 2 pt = 32 oz · 1 pt = 2 cups = 16 oz'],
        ['Length', '1 in = 2.54 cm · 1 mi = 5280 ft = 1.609 km · 1 yd = 3 ft = 36 in = 0.9144 m · 1 m = 39.37 in = 3.281 ft = 1.094 yd · 1 km = 1094 yd = 0.6215 mi'],
        ['Time', '1 yr = 365 d = 12 mo = 52 wk · 1 d = 24 h · 1 h = 60 min · 1 min = 60 s'],
        ['Pressure', '1 atm = 760 torr = 760 mm Hg = 101.325 kPa = 14.7 psi'],
        ['Energy', '1 cal = 4.184 J'],
        ['Water', 'density 1 g/mL = 1 g/cm³'],
      ]),
      table('Constants', ['Constant', 'Value'], [
        ['Speed of light, c', '3.00 × 10⁸ m/s'],
        ['Planck’s constant, h', '6.63 × 10⁻³⁴ J·s on the reference sheet (class notes also print 6.6262 × 10⁻³⁴: answers agree to 3 sig figs)'],
        ['Avogadro’s number', '6.02 × 10²³ molecules/mol'],
        ['Gas constant, R', '0.0821 L·atm/(mol·K) or 8.314 L·kPa/(mol·K)'],
      ]),
    ],
  },
  {
    id: 'sheet-c1', title: 'Chapter 1 · Measurement',
    body: [
      rule('Conversions', ['Write the given number and unit, then multiply by fractions so the **unwanted unit is on the bottom** and cancels.', 'Smaller unit → bigger number. Squared or cubed units: square or cube the **whole** factor (1 m³ = (100 cm)³ = 10⁶ cm³).']),
      table('Temperature (class formulas)', ['To find', 'Formula'], [
        ['°C from °F', '°C = (°F − 32) × 5/9'], ['°F from °C', '°F = (°C × 9/5) + 32'], ['K from °C', 'K = °C + 273 (no degree sign on K)'],
        ['Fixed points', 'Water freezes 0 °C = 32 °F = 273 K · water boils 100 °C = 212 °F = 373 K · absolute zero 0 K = −273 °C'],
      ]),
      table('Significant figures', ['Rule', 'Example'], [
        ['Non-zero digits and zeros between them count', '1005 → 4 sig figs'], ['Leading zeros never count', '0.0042 → 2'], ['Trailing zeros count only with a decimal point', '250. → 3 · 250 → 2 · 2.50 → 3'],
        ['Multiply/divide → fewest sig figs', '2.5 × 3.42 = 8.6'], ['Add/subtract → fewest decimal places', '12.1 + 0.55 = 12.7'],
        ['Exact numbers (counts, defined equalities) never limit', '12 in = 1 ft'], ['Round once, at the very end', 'keep extra digits on the calculator'],
      ]),
      p('Scientific notation: coefficient from 1 up to (not including) 10, times a power of 10 — 0.000345 = 3.45 × 10⁻⁴. On a calculator use the **EE / EXP** key, never ×10 typed as a multiplication.'),
    ],
  },
  {
    id: 'sheet-c2', title: 'Chapter 2 · Atoms, light & nuclear chemistry',
    body: [
      table('Equations', ['Idea', 'Formula'], [
        ['Particles in an atom or ion', 'protons = Z · neutrons = A − Z · electrons = Z − charge'],
        ['Average atomic mass', 'Σ (decimal abundance × isotope mass); % ÷ 100 first; answer sits closest to the most abundant isotope'],
        ['Wave speed', 'c = λν  (λ in meters! nm × 10⁻⁹ = m)'],
        ['Photon energy', 'E = hν = hc/λ   (E ∝ ν, E ∝ 1/λ)'],
        ['Half-life', 'N = time ÷ t½ · Mf = Mi (½)ᴺ · Mi = Mf ÷ (½)ᴺ · non-integer N: N = log(Mi/Mf) ÷ log 2'],
      ]),
      table('Nuclear particles', ['Particle', 'Symbol', 'Charge', 'Stopped by'], [
        ['Alpha', '⁴₂He', '+2', 'paper / skin'], ['Beta', '⁰₋₁e', '−1', 'aluminum foil'], ['Positron', '⁰₊₁e', '+1', 'thin metal (like beta)'], ['Gamma', '⁰₀γ', '0', 'thick lead / concrete'],
      ]),
      list([
        '**Decay / emission:** parent → daughter + particle (particle on the **right**). **Capture:** parent + particle → daughter (particle on the **left**). Beta capture = electron capture.',
        'Balance the **top** numbers and the **bottom** numbers separately, then name the new element by its atomic number.',
        'Spectrum, low → high frequency: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Wavelength runs the opposite way; energy rises with frequency.',
        'Scientists: Democritus (atomos), Alchemy (lab techniques), Dalton (solid atoms), Becquerel (radioactivity), Thomson (electron; plum pudding; cathode ray), Rutherford (nucleus; gold foil), Bohr (energy levels), Schrödinger (orbitals / electron cloud), Chadwick (neutron).',
      ]),
    ],
  },
  {
    id: 'sheet-c3', title: 'Chapter 3 · Electrons & periodic trends',
    body: [
      table('Sublevels', ['Sublevel', 'Orbitals', 'Max electrons', 'Block'], [
        ['s', '1', '2', '2 columns'], ['p', '3', '6', '6 columns'], ['d', '5', '10', '10 columns (energy level n − 1)'], ['f', '7', '14', '14 columns (energy level n − 2)'],
      ]),
      rule('Filling order', '1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s. **4s fills before 3d.** In 2p⁴: 2 = energy level, p = sublevel, 4 = electrons in it.'),
      list([
        '**Aufbau** (“lazy tenant”): lowest energy first. **Pauli:** max two electrons per orbital, opposite spins. **Hund** (“empty bus seat”): one electron in each orbital before pairing.',
        '**Shorthand:** go up one period to the noble gas at the right, bracket it, write what is left (S = [Ne] 3s² 3p⁴).',
        '**Exceptions:** Cr = [Ar] 4s¹ 3d⁵ and Cu = [Ar] 4s¹ 3d¹⁰ (half-full and full d are extra stable; the class rule also covers Mo, Ag, Au).',
        '**Ions:** find the electron count (− charge adds electrons, + charge removes them) then write the configuration for that many electrons: P³⁻ has 18 → [Ne] 3s² 3p⁶.',
        'Helium has 2 valence electrons; every other noble gas has 8. Valence electrons = group number (main groups).',
      ]),
      table('Periodic trends (general direction)', ['Property', 'Bigger toward…', 'Why'], [
        ['Atomic radius', 'bottom-left', 'more energy levels down a group; fewer protons pulling across a period'],
        ['Ionic radius', 'cation < atom < anion', 'cations lose electrons (and a level); anions gain electrons, more repulsion'],
        ['1st ionization energy', 'top-right', 'smaller atoms hold electrons tighter; noble gases highest'],
        ['Electronegativity', 'top-right', 'F is highest; noble gases left out'],
        ['Electron affinity', 'top-right (general)', 'halogens greatest'],
      ]),
    ],
  },
  {
    id: 'sheet-c4', title: 'Chapter 4 · Bonding, shapes & nomenclature',
    body: [
      steps4(),
      table('VSEPR chart (class): count pairs on the CENTRAL atom; a double or triple bond counts as ONE bonding pair', ['Bonding pairs', 'Lone pairs', 'Shape', 'Angle', 'Example'], [
        ['1', '0', 'linear', '180°', 'N₂, HCl'], ['2', '0', 'linear', '180°', 'CO₂'], ['3', '0', 'trigonal planar', '120°', 'BF₃'], ['2', '1', 'bent', '<120°', 'SO₂'],
        ['4', '0', 'tetrahedral', '109.5°', 'CH₄'], ['3', '1', 'trigonal pyramidal', '107°', 'NH₃'], ['2', '2', 'bent', '104.5°', 'H₂O'],
      ]),
      rule('Polarity (class rule)', 'A molecule is **polar** if the outside atoms are **different** OR the central atom has **lone pair(s)**. Otherwise it is **nonpolar** (CBr₄ nonpolar; H₂O polar).'),
      table('Name any compound: classify first', ['What you see', 'Type', 'How to name'], [
        ['Metal (1A, 2A, 3A, Ag, Zn, Cd) + nonmetal', 'Type I ionic', 'metal name + nonmetal root + -ide (no prefixes, no numeral)'],
        ['Any other metal (Fe, Cu, Pb, Sn, Cr, Mn, Au, Pt…) + nonmetal', 'Type II ionic', 'metal name + (Roman numeral = its charge) + nonmetal root + -ide'],
        ['Metal or NH₄⁺ + polyatomic ion', 'Type III ionic', 'cation (numeral if Type II) + the polyatomic name unchanged; parentheses only for 2+ ions'],
        ['Two nonmetals', 'Covalent', 'prefix + element 1 (no mono-), prefix + element 2 root + -ide'],
        ['H + nonmetal (aq) / H + polyatomic ion', 'Acid', 'hydro-…-ic acid; -ate → -ic acid; -ite → -ous acid'],
        ['Metal + OH', 'Base', 'metal hydroxide'],
        ['H₂ N₂ O₂ F₂ Cl₂ Br₂ I₂', 'Diatomic (“Lucky 7”)', 'the element’s name'],
        ['CₙH₂ₙ₊₂', 'Alkane', 'meth, eth, prop, but, pent, hex, hept, oct, non, dec + -ane'],
      ]),
      table('Covalent prefixes', ['Prefix', 'mono', 'di', 'tri', 'tetra', 'penta', 'hexa', 'hepta', 'octa', 'nona', 'deca'], [['Number', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']]),
      p('Roots: hydr-, bor-, carb-, nitr-, ox-, fluor-, silic-, chlor-, sulf-, selen-, arsen-, phosph-, brom-, iod-. Charges by group: 1A +1, 2A +2, 3A +3, 5A −3, 6A −2, 7A −1.'),
      table('Class polyatomic ion list (26)', ['Charge', 'Ions'], [
        ['+1', 'ammonium NH₄⁺'],
        ['−1', 'acetate C₂H₃O₂⁻ · hypochlorite ClO⁻ · chlorite ClO₂⁻ · chlorate ClO₃⁻ · perchlorate ClO₄⁻ · bromate BrO₃⁻ · iodate IO₃⁻ · nitrite NO₂⁻ · nitrate NO₃⁻ · bicarbonate (hydrogen carbonate) HCO₃⁻ · permanganate MnO₄⁻ · cyanide CN⁻ · formate CHO₂⁻ · thiocyanate SCN⁻ · hydroxide OH⁻'],
        ['−2', 'carbonate CO₃²⁻ · sulfite SO₃²⁻ · sulfate SO₄²⁻ · peroxide O₂²⁻ · chromate CrO₄²⁻ · dichromate Cr₂O₇²⁻ · oxalate C₂O₄²⁻'],
        ['−3', 'phosphite PO₃³⁻ · phosphate PO₄³⁻ · arsenate AsO₄³⁻'],
      ]),
      trap(['The Roman numeral is the metal’s charge, never a subscript or an atom count.', 'Do not reduce covalent subscripts (P₄O₁₀ stays P₄O₁₀). Do reduce ionic ones.', 'Never use prefixes in ionic names; never use Roman numerals in covalent names.']),
    ],
  },
  {
    id: 'sheet-c5', title: 'Chapter 5 · Energy',
    body: [
      table('Equations', ['Situation', 'Equation'], [
        ['Temperature changes (slopes)', 'q = mcΔT, with ΔT = T_final − T_initial'],
        ['Phase changes (flat parts)', 'q = mΔH_fus (melt/freeze) · q = mΔH_vap (boil/condense)'],
        ['Rearranged', 'c = q / (mΔT) · m = q / (cΔT) · ΔT = q / (mc) · T_f = T_i + ΔT'],
        ['Calorimetry', 'q_water = −q_metal → (m c ΔT)_water = −(m c ΔT)_metal; solve for the unknown (T_f needs algebra)'],
      ]),
      table('Water constants (class)', ['Quantity', 'Value'], [
        ['c ice (solid)', '2.08 J/g·°C'], ['c water (liquid)', '4.184 J/g·°C'], ['c steam (gas)', '2.04 J/g·°C'],
        ['ΔH_fus', '± 334 J/g (+ heating, − cooling)'], ['ΔH_vap', '± 2260 J/g (+ heating, − cooling)'],
      ]),
      list([
        '**Heating curve, 5 steps:** q₁ warm ice to 0 °C → q₂ melt → q₃ warm water 0 → 100 °C → q₄ boil → q₅ warm steam. Only use the steps the path actually crosses; add them for q_total.',
        '**Rounding:** curve problems → round **each step to the nearest whole joule (no sig figs)**, then add. Specific heat and calorimetry → fewest sig figs in the givens.',
        '**Signs:** q > 0 = endothermic (system absorbs, energy enters); q < 0 = exothermic (system releases). A cooling object has ΔT < 0 and q < 0.',
        '**Slope** = temperature changes, kinetic energy changes. **Plateau** = phase change, potential energy changes.',
        'Heat flows from warmer to cooler. In calorimetry the final temperature lies **between** the two starting temperatures.',
      ]),
      tip('Slope: mcΔT. Plateau: mΔH. Calorimeter: heat gained = −heat lost.'),
    ],
  },
]

function steps4() {
  return {
    type: 'steps', title: 'Lewis structure (class steps)', items: [
      'Count total valence electrons (add for a − charge, subtract for a + charge).',
      'Arrange the atoms around the central atom (H is never central; the less electronegative atom is usually in the center).',
      'Join atoms with single bonds (each line = 2 electrons).',
      'Distribute remaining electrons, outside atoms first, to complete octets (H gets 2).',
      'If the central atom is short of an octet, move lone pairs in to make double or triple bonds. If more than one equal drawing exists, show **resonance**.',
    ],
  }
}
