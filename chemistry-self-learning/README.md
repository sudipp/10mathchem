# Self Learning: beginner chemistry

A React 19 learning site with thirty-six original written lessons across five
chapters, interactive SVG animations, curated video players, and
feedback-based practice questions.

## Run locally

Requires a current Node.js version compatible with Vite 8.

```powershell
npm install
npm run dev -- --host 127.0.0.1
```

Open the local address printed by Vite. For a production build, run
`npm run build`. Run `npm run lint` for static checks.

## Host it on the home network

Run `..\site-host\Start Self Learning Sites.bat` (or this folder's
`Start Chemistry Site.bat`, which calls it). It builds the chemistry and math
sites and serves both on port 8080 for every device on the network:

- `http://<this computer's IP>:8080/`: landing page
- `http://<IP>:8080/chemistry/#lessons`: chemistry
- `http://<IP>:8080/math/#lessons`: math

The window prints the exact addresses. Windows Firewall must allow inbound
TCP 8080 for other devices to connect.

## Lessons

Chapters and worksheets (with optional `YYYY-MM-DD` due dates) are listed in
`src/chapters.js`. Chapter 4 lessons live in `App.jsx`; Chapters 1–3 live in
`src/lessons123.js` and Chapter 5 in `src/lessons5.js` (appended after Chapter 4,
so worksheets link to them by `lessonId`). To add a chapter, add it to
`CHAPTERS`, tag its lessons with `chapter: <n>`, and list its worksheets in
`WORKSHEETS`.
The Type I Ionic WS is due Nov 3, 2026, Type II Nov 10, and Type III
Nov 11; due dates show as "Due today",
"Due …", or "Was due …".

### Chapter 1: Measurement & Reference Sheets

Built from the class reference sheets (there is no Chapter 1 worksheet, so
the Conversion Practice set is self-made and labeled as practice).

1. Metric prefixes: the prefix ladder and moving the decimal.
2. Conversion factors: chaining factors so units cancel.
3. Temperature: °C ↔ K (K = °C + 273).
4. Reading the class periodic table: symbols, atomic number, ion charges.

### Chapter 2: Atomic Theory & Nuclear Chemistry

1. Models of the atom: Dalton to Chadwick timeline.
2. Atomic structure: protons, neutrons, electrons, isotopes, ions.
3. Average atomic mass (with the "beanium" lab).
4. Waves and light: c = λν, the electromagnetic spectrum.
5. Photons: E = hν (class value h = 6.6262 × 10⁻³⁴ J·s).
6. Bohr model: energy levels and hydrogen's bright-line spectrum.
7. Nuclear equations: alpha, beta, positron, gamma, electron capture.
8. Half-life: the class log formulas for m_f, m_i, t½ and time.

### Chapter 3: Electron Configuration & Periodic Trends

1. Blocks and families on the periodic table.
2. Aufbau, Pauli, and Hund (orbital diagrams).
3. Longhand electron configurations (4s written before 3d).
4. Shorthand configurations and the d⁴/d⁹ exceptions (Cr, Cu, Mo, Ag, Au).
5. Ion configurations (cations lose from the highest n first).
6. Atomic and ionic radius.
7. Ionization energy, electronegativity, and electron affinity.

### Chapter 4: Lewis Structures & Nomenclature
1. Valence electrons: carbon, oxygen, and neon shell models.
2. Periodic table: main-group patterns and helium/transition-metal caveats.
3. Lewis symbols: place oxygen's six dots step by step.
4. Covalent bonds: hydrogen shares a pair; single versus multiple bonds.
5. Carbon dioxide: conserve 16 electrons while building O=C=O.
6. VSEPR shapes and polarity: the class VSEPR chart, lone-pair effects,
   the class polarity rule, and resonance.
7. Naming covalent compounds: prefixes, -ide roots, and vowel dropping.
8. Naming ionic compounds (Type I): ion charges, criss-cross, reduce,
   and metal name + nonmetal root + -ide. Includes an ion-charge table.
9. Naming ionic compounds (Type II): transition metals with more than one
   charge, Roman numerals, and working the charge back from a formula.
   Includes a Type II charge table with the old -ous/-ic names.
10. Polyatomic ions (Type III): keep the ion together, use parentheses
    when more than one is needed. Includes the class polyatomic ion table.
11. Naming any compound: the class nomenclature flowchart (1st element H?
    3 or more elements? metal? transition metal?), acids (hydro-…-ic,
    -ate → -ic, -ite → -ous), bases (hydroxides), the diatomic "Lucky 7",
    hydrocarbons (alkanes), and the Ag/Cd/Zn and Pb/Sn exceptions. The
    animation walks seven compounds through the flowchart.

### Chapter 5: Energy & Calorimetry

Built from the Specific Heat, Heating & Cooling Curves and Calorimetry notes.
Figures, reference tables and worksheet sections are in `src/ch5.jsx`; data and
worksheet items in `src/ch5-data.js`; the math in `src/energy.js`.

1. Energy, heat and temperature: conservation of energy, system and
   surroundings, endothermic (+q) vs exothermic (−q), heat flows warm → cool.
2. Specific heat and q = mcΔT (ΔT = final − initial; the sign of q).
3. Solving for c, m, ΔT and the final temperature (the q / m c ΔT triangle).
4. Heating and cooling curves: five parts, KE on slopes, PE on flats.
5. Heating-curve calculations with the class values (ice 2.08, water 4.184,
   steam 2.04 J/g·°C; ΔH_fus 334 and ΔH_vap 2260 J/g); each step rounded to
   a whole number, as the notes say.
6. Calorimetry: q_water = −q_metal, solving for T_f, c or a mass.

## Extra pages

- `#/periodic-table`: all 118 elements with search, category and group
  highlighting, valence electrons, shells (Z ≤ 20), and Lewis symbols.
- `#/worksheets`: step-by-step help for the VSEPR Worksheet (7 species)
  and the Covalent Nomenclature WS (Parts A and B, 40 items). VSEPR steps
  are revealed one at a time; naming answers can be typed and checked.
  Pair counts follow the class notes: pairs on the central atom only.
  The Type I Ionic WS tab (`#/worksheets/ionic`) has the 30-cell
  cation × anion grid plus the class-notes practice lists. The Type II tab
  (`#/worksheets/type2`) has the 18-cell grid, the review section, and the
  notes practice; the Type III tab (`#/worksheets/type3`) has the
  polyatomic name/formula chart (the sheet has no key, and row 5 is blank).
  Answers are computed in `src/ionic.js`; run
  `node scripts/verify_ionic.mjs` to check all Type I–III answers (90)
  against independently written expected answers. The printed Type II key
  has three typos (Cu₂S shown as Cu₂P, Fe₃P₂ named "iron(II) chloride",
  PbBr₄ shown as PBr₄); the site shows the correct answers and a note.
  The Nomenclature Flowchart tab (`#/worksheets/flowchart`) walks any
  formula through the flowchart one question at a time, then has the
  class-notes examples and 21 mixed practice compounds. Names come from
  `src/nomenclature.js` (which reuses the ion tables in `src/ionic.js`);
  run `node scripts/verify_nomenclature.mjs` to check every name, every
  flowchart path, and formulas that must be rejected.
- Chapter 1–3 worksheet tabs: Conversion Practice; Wave Calculations,
  Nuclear Equations, Half-Life, and the Unit 2 Exam Review; Orbital
  Diagram, Orbital & Electron Configuration, Periodic Trends, and the
  Unit 3 Exam Review. Each problem has a typed or multiple-choice check,
  steps revealed one at a time, and the final answer (with nuclear
  equations and orbital diagrams drawn in). Answers are computed by the
  engines in `src/measure.js`, `src/atomic.js`, and `src/electrons.js`;
  run `node scripts/verify_ch123.mjs` to check them against the class
  answer keys (310 checks). Where a printed key has a mistake (for
  example, Rn-219 positron decay gives At-219, not Fr-219), the site shows
  the correct answer with a note.
- Chapter 5 worksheet tabs: Specific Heat WS, Heating Curve WS, Calorimetry WS
  and the Unit 5 Exam Review, each with the class-notes examples. Steps follow
  the handwritten answer keys line by line; run `node scripts/verify_ch5.mjs`
  to check every answer against the keys (184 checks). Notes flag where a
  sheet’s numbers are not realistic (Calorimetry WS #1 uses 1500.0 g of water,
  so aluminum comes out 3.39 J/g·°C) or a key has a slip.

Animations have previous, next, play, pause, and restart controls. Electron
motion can be disabled and defaults off for reduced-motion preferences.
Lesson checks last for the current page visit, not across reloads.
The lesson selector supports arrow keys, Home, and End.

## Videos and outside resources

Every Chapter 1–3 and Chapter 5 lesson has its own narrated, captioned video
(2–3 minutes) hosted with the site in `public/videos/chapter-N/`, plus an
exam-review video on the Unit 2, Unit 3 and Unit 5 Exam Review worksheet tabs. They are made with the
pipeline in `../math-videos` (see its README) and listed in
`src/videos/chapter-N.json`; `src/narrated.js` and `src/NarratedVideo.jsx`
show them.

The Final review (`#/review`) shows the same videos at the bottom of each
chapter's **Visual** tab, as one player with a list to pick from
(`src/review/VideoShelf.jsx`, lists in `src/review/videos.js`). Chapters 1, 2, 3
and 5 list their 28 narrated videos. Chapter 4 has no narrated lessons yet, so it
lists the 9 outside videos its lessons already use; they load only after a click.
The saved offline guide (`Chemistry/chemistry-mastery-guide.html`) cannot play
site videos, so there the shelf shows links, and the printed Visual summary
leaves videos out. After adding a narrated video, add it to `src/review/videos.js`;
`npm run test:review` checks that the list matches what is published.

The other videos come only from Khan Academy and Tyler DeWitt. The Lewis dot and CO2
lessons link to the [Khan Academy lesson](https://www.khanacademy.org/science/hs-chemistry/x2613d8165d88df5e:chemical-bonding/x2613d8165d88df5e:covalent-bonds/v/lewis-diagrams-for-molecules),
which opens on khanacademy.org. The other lessons embed Tyler DeWitt or Khan
Academy videos from YouTube. This project does not download or reproduce
their videos.

Players load only after a click. Network access and permission from the video
host are required; school restrictions or embed policies may block playback.
Direct video links remain available. Fonts use Google Fonts and the hero
photograph uses Unsplash. Written explanations and SVG diagrams work without
those third-party resources once the application itself has loaded.

## Final review: the format exams

`#/review` has five **Format exams** (sets C to G in `src/review/formatSets.js`) that
copy the teacher's real final: 40 questions each, 5 points each (200 points), so
5 × 40 = 200 questions in all. `formatKit.js` holds the plan, which is the topic
list and quantities from *Honors Chemistry 1st Semester Final - Questions &
Quantities*: Unit 1 (13 questions: sig figs in a number 2, rounding 1, sig-fig
calculations 2, scientific notation 1, scientific-notation calculations 2, metric 1,
unit conversion 1, density 2, percent error 1), Unit 2 (8: atomic structure chart 1,
average mass 1, nuclear equations 2, half-life 2, wavelength/frequency 2), Unit 3 (5:
groups 1, trends 2, longhand 1, shorthand 1), Unit 4 (10: Lewis/VSEPR 2, name → formula 4,
formula → name 4, each covering covalent, Type I, II and III) and Unit 5 (4: definitions 1,
specific heat 1, calorimetry 1, heating/cooling curve 1). Acids are left out because the
review sheet says they will not be on the final.

Every question follows the pattern of the matching problem on *Honors Chemistry - 1st
Semester Final Review* with fresh numbers. `formatBank1.js`, `formatBank2.js` and
`formatBank3.js` hold one builder per topic, and each exam takes the next block of
variants, so no question repeats across the five exams or with the chapter practice.
Answers are computed with the class rules (K = °C + 273, c = 3.00 × 10⁸ m/s,
h = 6.63 × 10⁻³⁴ J·s, curve problems rounded to whole joules), and the definitions are
self-graded against the class wording. `tools/format-exam.test.mjs` re-derives every
numeric answer with its own code and checks the counts per topic and unit, the
covalent / Type I / II / III coverage, and scoring.

## Final review: the 1-page cheat sheet

`#/review` → **Cheat sheet** opens a one-page, color-coded Letter sheet
(`src/review/onePage.js` holds the text, `OnePage.jsx` and `onepage.css` draw it).
It leaves out what the exam hands out (periodic table, nomenclature sheet,
conversions and constants, VSEPR chart, specific heats and ΔH values), so every
line is a rule, method or trap the student still has to know; the longer
multi-page reference stays below it. **Print the 1-page sheet** (also first in
the **Print…** menu) prints it on a zero-margin Letter page, and
`public/chemistry-final-cheat-sheet.pdf` is the same sheet as a PDF.

After editing `onePage.js` or `onepage.css`, rebuild and remake the PDF; the
script fails unless the result is exactly one page:

```powershell
npm run build:review
python tools/cheatsheet_pdf.py
```

It needs the Python `playwright` package and Microsoft Edge, and also copies the
PDF to `..\Chemistry\`. `npm run test:review` checks that the sheet has a card
for every chapter, that none of the excluded reference content has crept back
in, that the text is short enough for one page, and that the PDF is one Letter
page. The text size is the `--pt` variable in `onepage.css`; the sheet fills
about 90% of the page so another browser's fonts cannot push it onto a second page.

## Scope of the models

Electron circles are simplified diagrams, not real orbital trajectories.
Valence shortcuts cover neutral main-group atoms, not transition metals.
CO2 electron accounting includes lone pairs, bonding electrons, octets,
and zero formal charges in the final structure.
