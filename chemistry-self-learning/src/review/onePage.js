// The one-page exam cheat sheet (Letter, portrait). It leaves out what the exam hands out, so every line is something the
// student still has to know: the periodic table, the nomenclature sheet, the conversions & constants sheet (c, h, prefixes,
// equalities), the VSEPR chart and the specific-heat / ΔHfus / ΔHvap values. tools/onepage.test.mjs checks that none of those
// values sneak back in. Markup: **accent bold**, ==highlight== (key formula or rule), !!red bold!! (trap).
export const ONE_PAGE = {
  columns: [
    [
      {
        id: 'c1', title: 'Ch 1 · Measurement', color: '#0f766e', tint: '#ecfdf5',
        items: [
          `**Sig figs:** nonzero ✔ · zeros between ✔ · leading zeros ✘ · trailing zeros ✔ only if a decimal point is shown (250 → 2, 250. → 3, 2.50 → 3). **Atlantic–Pacific:** point **P**resent → count from the Pacific (left); **A**bsent → from the Atlantic (right); start at the 1st nonzero digit.`,
          `==× ÷ → fewest sig figs== · ==+ − → fewest decimal places== · exact numbers (counts, defined equalities) never limit · round **once, at the very end** (1st dropped digit 5+ rounds up, 4− stays).`,
          `**Sci notation:** 1 ≤ coefficient < 10, × 10ⁿ; decimal moved left → n **+**, right → n **−**. × → ==add exponents==, ÷ → ==subtract==, + − → same power first. Calculator: **EE / EXP** key (6.02 EE 23), never “×10”; put a divisor in ( ).`,
          `**Factor-label:** given + unit → × fractions with the ==unwanted unit on the bottom== → cancel → only the goal unit is left. Smaller unit = bigger number. Squared / cubed units: square / cube the **whole** factor (1 m³ = 10⁶ cm³). Rates (mi/h): convert both parts. !!Never round mid-chain.!!`,
          `**Prefix shift:** start power − goal power; positive → goal unit is smaller → number gets bigger. M (mega) ≠ m (milli).`,
          `**Temperature:** convert through °C; kelvin has no ° sign; class value is 273 (not 273.15).`,
          `**Which constant?** wavelength / frequency / speed → c = λν · energy of one photon → h · heat from a ΔT → q = mcΔT.`,
        ],
      },
      {
        id: 'c2', title: 'Ch 2 · Atoms, light & nuclear', color: '#1d4ed8', tint: '#eff6ff',
        items: [
          `**Symbol** ²⁶₁₂Mg²⁺: A (top) = p + n · Z (bottom) = p · ==n = A − Z== · ==e⁻ = Z − charge== (12 p, 14 n, 10 e⁻). Isotopes: same Z, different n. Same A ≠ same element (¹⁴C, ¹⁴N). !!Mass number (whole) ≠ atomic mass (decimal average).!!`,
          `**Average atomic mass** = Σ (% ÷ 100 × isotope mass); fractions add to 1; the answer sits ==between== the isotope masses, closest to the most abundant.`,
          `**Who found what (in order):** Democritus (atomos) → Alchemy → **Dalton** solid sphere → **Becquerel** radioactivity → **Thomson** electron, plum pudding, cathode ray → **Rutherford** nucleus, gold foil → **Bohr** energy levels / orbits (H) → **Schrödinger** orbitals, electron cloud → **Chadwick** neutron.`,
          `**Light:** ==c = λν== (λ in **m**: nm × 10⁻⁹) · ==E = hν = hc/λ== (one photon, in J). λ↔ν **inverse** · ν↔E **direct** · λ↔E inverse. !!Never use E = hν with a wavelength.!! Low → high ν: **R**adio, **M**icrowave, **I**nfrared, **V**isible (red 700 → violet 400 nm), **U**V, **X**-ray, **G**amma.`,
          `**Bohr:** energy in → e⁻ jumps up; falls back → photon out; each colored line = one jump.`,
          `**Radiation:** α ⁴₂He (+2; paper / skin; A − 4, Z − 2) · β ⁰₋₁e (−1; Al foil; A same, Z **+ 1**) · positron ⁰₊₁e (+1; thin metal; Z − 1) · γ ⁰₀γ (0; thick lead / concrete; no change). Penetration α < β < γ. !!β ≠ γ!!`,
          `**Nuclear equations:** balance the TOPS and the BOTTOMS separately, then name the element from Z. ==Emission / decay → particle on the RIGHT; capture → particle on the LEFT== (β capture = electron capture). ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He · ²³⁹₉₂U → ²³⁹₉₃Np + ⁰₋₁e.`,
          `**Half-life:** ==Mf = Mi (½)ᴺ==, N = time ÷ t½ (same units; don't round N) · Mi = Mf ÷ (½)ᴺ · N unknown: N = log(Mi/Mf) ÷ log 2. Mi/Mf = 2, 4, 8, 16 → N = 1, 2, 3, 4. Two half-lives = 25 % left, not 0.`,
        ],
      },
    ],
    [
      {
        id: 'c3', title: 'Ch 3 · Electrons & periodic trends', color: '#7e22ce', tint: '#faf5ff',
        items: [
          `**Capacity:** s 1 orbital / 2 e⁻ · p 3 / 6 · d 5 / 10 · f 7 / 14; ==max 2 e⁻ per orbital==. In 2p⁴: 2 = level, p = sublevel, 4 = e⁻. **Valence e⁻** = outermost level only (Ga 3, Zn 2; He 2, other noble gases 8).`,
          `**Order:** 1s 2s 2p 3s 3p ==4s== 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s. d is level **n − 1**, f is **n − 2**. Read the table like a book (s, d, p blocks).`,
          `**Rules:** **Aufbau** = lowest energy first (lazy tenant) · **Pauli** = ≤ 2 e⁻ per orbital, opposite spins ↑↓ · **Hund** = one ↑ in every box before pairing (bus seats). Example O: 1s [↑↓] · 2s [↑↓] · 2p [↑↓][↑][↑]. Rule detective: same-direction pair in a box = Pauli; pair formed while a box is empty = Hund; skipped lower sublevel = Aufbau (name the rule AND the error). Unpaired e⁻ in a partly filled sublevel: k if k ≤ boxes, else 2 × boxes − k.`,
          `**Configurations:** Z = e⁻ (neutral); fill in order; ==superscripts must add up to Z==. Shorthand: go ==UP one period== to the noble gas in [ ], then write EVERYTHING left, including full d / f (S = [Ne] 3s² 3p⁴; Sb = [Kr] 5s² 4d¹⁰ 5p³, not [Xe]). H and He have no core.`,
          `**Exceptions:** Cr = [Ar] 4s¹ 3d⁵ · Cu = [Ar] 4s¹ 3d¹⁰ (also Mo, Ag, Au): only d⁴ → d⁵ and d⁹ → d¹⁰. !!Zn and Mn are NOT exceptions.!!`,
          `**Ions:** ==+ charge → subtract e⁻, − charge → add== (Br⁻ = 36 e⁻), then write the configuration. Cations lose the OUTERMOST level first (Al³⁺ loses 3p¹ and 3s²). The teacher's Te⁻² means Te²⁻.`,
          `**Trends:** ==radius grows down & LEFT== · ==IE, EN, EA grow up & RIGHT== (opposite!). Compare **PERIOD first**, then group (IE: F > Ar). F is the most electronegative; noble gases are left out of EN. Cation < its atom < anion (same protons). Rank by position, never by atomic number; “smallest → largest” starts with the smallest.`,
          `**Label the table:** group 1 (not H) alkali · 2 alkaline earth · 3–12 transition (10 columns) · 17 halogens · 18 noble gases; metals sit left of the stair-step.`,
          `**Examples:** O 1s² 2s² 2p⁴ · Cl [Ne] 3s² 3p⁵ · Fe [Ar] 4s² 3d⁶ (the class lists filling order) · Cl⁻ = [Ar] · Mg²⁺ = [Ne]. Check every answer: superscripts add up to the electron count.`,
          `!!Trap:!! “electrons in the 2nd energy level” = add ALL level-2 sublevels (S: 2s² 2p⁶ = 8), which is not the valence count (S has 6). “Outermost level” and “second level” are different questions. Do not stop reading at a bracket: [Kr] 5s¹ 4d¹⁰ = 36 + 11 = 47 e⁻.`,
        ],
      },
      {
        id: 'c5a', title: 'Ch 5 · Energy: equations & curves', color: '#15803d', tint: '#f0fdf4',
        items: [
          `**Routine:** write q = , m = , c = , ΔT = down the page → fill in the givens (ΔT = T_final − T_initial; put negative temperatures in parentheses) → rearrange first → plug in with units → round at the end.`,
          `==q = mcΔT== (temperature changes) · ==q = mΔH== (phase changes) · ==ΔT = T_final − T_initial== always (−15 → 10 °C is + 25). c = q / (mΔT) · m = q / (cΔT) · ΔT = q / (mc) · !!T_final = T_initial + ΔT!! (q/(mc) is only the change). m in **g**, q in **J** (kg, kJ × 1000).`,
          `**Heating curve:** slopes (1 solid, 3 liquid, 5 gas) = temperature changes, q = mcΔT, energy → **kinetic**; plateaus (2 melt, 4 boil) = constant T, q = mΔH, energy → **potential**. Five steps: warm ice to 0 °C · melt · warm water 0 → 100 · boil · warm steam. Use only the steps the path crosses, then add. Cooling: every q is negative (freezing, condensing release energy).`,
          `**Rounding:** curve problems → ==each step to the nearest whole joule (no sig figs)==, then add. Specific heat and calorimetry → fewest sig figs in the givens.`,
        ],
      },
    ],
    [
      {
        id: 'c4', title: 'Ch 4 · Bonding & naming rules', color: '#c2410c', tint: '#fff7ed',
        items: [
          `**Ionic vs covalent:** metal + nonmetal = ionic (cation + loses e⁻, anion − gains e⁻; ==NH₄⁺ and any polyatomic ion make it ionic==); two nonmetals = covalent. Octet = 8 (H duet = 2). Valence e⁻ = group number (C 4, N 5, O 6, halogens 7). Charges: 1A +1 · 2A +2 · 3A +3 · 5A −3 · 6A −2 · 7A −1.`,
          `**Lewis dot symbol:** one dot on each of the 4 sides FIRST, then pair up (O is not three pairs and no singles). No dot symbols for transition metals.`,
          `**Lewis steps:** ① total valence e⁻ (==− charge add, + charge subtract==: NO₃⁻ = 24, NH₄⁺ = 8) ② atoms around the central atom (never H; least electronegative in the center) ③ single bonds (each line = 2 e⁻) ④ spread the rest, outside atoms first ⑤ central atom short? move a lone pair from an outside atom in → double / triple bond (do not add e⁻; no double bonds to H or halogens; B may keep 6). Check: 2 × bonds + 2 × lone pairs = total. Ions go in [ ] with the charge.`,
          `**Resonance:** one drawing cannot show it; the real structure is the average; draw every form with ↔. Yes: NO₃⁻, CO₃²⁻, SO₂, SeO₃, NO₂⁻, SiS₃²⁻, HCO₂⁻. No: CO₂, BF₃, all-single-bond molecules.`,
          `**Shape:** count pairs on the ==CENTRAL atom only==; ==a double or triple bond = ONE bonding pair== (CO₂ is 2 bonding, 0 lone → linear); then use the chart. Lone pairs squeeze the bond angles smaller.`,
          `**Polarity:** ==POLAR if the outside atoms differ OR the central atom has a lone pair==; otherwise nonpolar (H₂O, NH₃ polar; CBr₄, BF₃ nonpolar). Polar ≠ ionic.`,
          `**Naming, classify first:** diatomic? (H₂ N₂ O₂ F₂ Cl₂ Br₂ I₂ → the element's name) · only C and H? alkane · starts with H? acid · metal or NH₄⁺ first? ionic · polyatomic ion inside? Type III · two nonmetals? covalent.`,
          `**Ionic formulas:** cation first → criss-cross → drop the signs → ==reduce== (Ca₂O₂ → CaO). Never change a charge or the inside of an ion; ( ) only for 2+ of a polyatomic ion: Ca(NO₃)₂, K₂CO₃. **Type I** = 1A, 2A, Al, ==Ag, Zn, Cd== (no numeral). **Type II** = every other metal, ==including Pb and Sn==. Roman numeral = the metal's **charge**, not a subscript (Fe₂O₃ = iron(III) oxide; criss-cross backwards to find it). No prefixes in ionic names. Peroxide O₂²⁻ ≠ oxide.`,
          `**Covalent:** two nonmetals, prefixes, ==no mono- on the first element== (CO = carbon monoxide), ==never reduce== (N₂O₄ ≠ NO₂), no Roman numerals; drop the vowel before oxide (monoxide, pentoxide).`,
          `**Acids:** H + one nonmetal → hydro-…-ic; H + polyatomic ion → no hydro-, ==-ate → -ic, -ite → -ous== (H₂SO₄ sulfuric, HNO₂ nitrous). H₂O is water, not an acid.`,
        ],
      },
      {
        id: 'c5b', title: 'Ch 5 · Energy: signs & calorimetry', color: '#15803d', tint: '#f0fdf4',
        items: [
          `**Signs:** q + = endothermic (**EN**ters) · q − = exothermic (**EX**its); system and surroundings have opposite signs; exo ≠ “hot”. Energy is never used up; “lost” means transferred.`,
          `**Calorimetry:** ==q_water = −q_metal== → (mcΔT)_water = −(mcΔT)_metal; solve for the unknown; T_final lies ==between== the two starting temperatures.`,
          `**Concepts:** heat flows warm → cool until equilibrium · temperature = KE · thermal energy = KE + PE · big c = hard to heat, slow to cool (water); metals have small c. **Slope: mcΔT · plateau: mΔH · calorimeter: gained = −lost.**`,
        ],
      },
    ],
  ],
}
