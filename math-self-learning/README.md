# Self Learning: math

A React 19 learning site for Accelerated Math II/III, organized by unit.
Each unit has narrated video lessons, step-by-step animations, quick checks,
and homework help. Available now: **Unit 0, Linear, Absolute Value &
Piecewise Functions**, **Unit 1, Quadratic Functions**, **Unit 2, Solving
Quadratics, Systems & Inequalities**, **Unit 3, Conic Sections**, **Unit 4,
Polynomial Functions**, and **Unit 5, Radical Expressions & Functions** (with the Fall
Final Exam Review).

## Run locally

```powershell
npm install
npm run dev -- --host 127.0.0.1
```

`npm run build` writes `dist/` (served at `/math/`), and `npm run lint` runs
static checks. To host both the chemistry and math sites on the home network,
use `..\site-host\Start Self Learning Sites.bat`.

## Addresses

| Address | Page |
|---|---|
| `/math/` | All units |
| `/math/#/unit-0` | Unit 0 home (`/lessons`, `/day`, `/resources` jump to a section) |
| `/math/#/unit-1/homework/hw1` | Unit 1 homework help |
| `/math/#/unit-2/homework/hw11` | Unit 2 homework help |
| `/math/#/unit-3` | Unit 3 home |
| `/math/#/unit-3/homework/hw1` | Unit 3 homework help |
| `/math/#/unit-4` | Unit 4 home |
| `/math/#/unit-4/homework/hw3` | Unit 4 homework help |
| `/math/#/unit-5/homework/rev1` | Unit 5 Fall Final Exam Review #1 |

Links from before units existed (`#lessons`, `#/homework/hw3`) redirect to
Unit 4.

## How units are organized

```
src/units/index.js            list of units shown on the site
src/units/unit-4/index.jsx    lessons, day plan, bookshelf, video list
src/units/unit-4/homework.js  homework problems and answer-key values
src/units/unit-4/videos.json  video durations (written by publish.mjs)
src/units/unit-4/visuals.jsx  drawings only this unit uses
public/videos/unit-4/         lesson videos and poster images
```

Shared pieces live in `src/`: the lesson page parts (`Lesson.jsx`), homework
help (`Homework.jsx`, `solve.jsx`), math rendering (`TeX.jsx`), drawings
(`Visuals.jsx`, `ConicGraph.jsx`, `PlaneGraph.jsx`), the polynomial engine
(`poly.js`), the conics engine (`conics.js`), the lines / absolute value /
piecewise engine (`lines.js`), and the quadratics engine (`quadratics.js`).

`PlaneGraph.jsx` draws any coordinate plane from plain data: curves on an
interval, vertical lines, dashed boundaries, shaded half-planes and parabola
regions, an axis of symmetry, and open, closed, vertex, or solution dots. A
problem's `given` graph is shown with the prompt (for "write the equation of
this graph"), and its `plane` graph appears with the last step.

### Adding a unit

1. Copy `src/units/unit-4/` to `src/units/unit-<n>/` and replace its lessons,
   homework, day plan, and bookshelf. Set `number`, `slug: 'unit-<n>'`, and
   `title`. Start `videos.json` as `{}` until videos exist; lessons without a
   narrated video show only their Khan Academy video.
2. Import it in `src/units/index.js` and add it to `UNITS`.
3. Optional videos: write scripts in `../math-videos/videos/unit-<n>/`, render
   them, then `node ../math-videos/publish.mjs unit-<n>`.
4. `npm run build`.

## Unit 0: Linear, Absolute Value & Piecewise Functions

Built from the Day 4–5 notes, the interval notation handout, and HW #1, #2,
#4 (absolute value and piecewise), #5, and #6. Five lessons: lines review
(slope, the three forms, parallel and perpendicular), linear inequalities and
interval notation, absolute value functions, graphing piecewise functions,
and writing piecewise functions with domain and range. `src/lines.js`
generates every line, inequality, absolute value, and piecewise problem from
its equation with exact fractions and draws the graph. Answer-key notes: the
interval handout's "or" example gives $x > 4$ but $5x - 5 > 25$ means
$x > 6$; HW #5 #7's key uses the wrong piece for $f(-2)$ (it is undefined).

## Unit 1: Quadratic Functions

Built from the Day 1–5 notes and HW #1–#7. Five lessons: graphing in standard
form, transformations and vertex form, characteristics (intercepts, domain and
range, increasing and decreasing), intercept form, and writing quadratics.
`src/quadratics.js` finds the vertex, axis, intercepts (exact roots), range,
and intervals, makes a table around the vertex, converts between forms, and
writes equations from a vertex or zeros and a point. Answer-key notes: HW #1
#3 and #9 have wrong vertices in the key, and HW #7 additional review #2's key
writes $2x + 4$ where the graph shows $2x - 4$.

## Unit 2: Solving Quadratics, Systems & Inequalities

Built from the Day 11–18 notes (with the filled-in formula and discriminant
notes) and HW #11–#19. Six lessons: the quadratic formula, the discriminant
and complex numbers, completing the square and changing forms,
linear–quadratic systems, quadratic–quadratic systems, and quadratic
inequalities. The quadratics engine solves by formula, factoring, square
roots, or completing the square, with simplified surds and imaginary roots;
does complex arithmetic; solves systems by substitution; and shades quadratic
inequalities. One-variable inequalities reuse the Unit 4 sign-chart engine.

## Unit 3: Conic Sections

Built from the class notes (Days 1–7) and HW #1 to HW #8 (HW #8 is the unit
review). Eight lessons, each with a narrated video (2–3 minutes, rendered by
`../math-videos`), a step-by-step animation drawn by `ConicGraph.jsx`, a short
reading, a quick check, and a Khan Academy video:

1. Circles: standard form, center and radius, completing the square.
2. Parabolas: vertex form, $p = \tfrac{1}{4a}$, focus, directrix, axis.
3. Writing equations of circles and parabolas from clues.
4. Ellipses: vertices, co-vertices, and foci ($c^2 = a^2 - b^2$).
5. Writing equations of ellipses.
6. Hyperbolas: transverse axis, the box, asymptotes, foci ($c^2 = a^2 + b^2$).
7. Writing equations of hyperbolas.
8. Classifying conics from $Ax^2 + Cy^2 + Dx + Ey + F = 0$.

Homework help covers HW #1–#8 plus the class-note examples. Graphing problems
give only the equation's coefficients: `src/conics.js` completes the square
with exact fractions and simplified square roots, reads off the center,
vertices, co-vertices, foci, directrix, and asymptotes, and draws the graph.
Writing problems have worked steps and an engine-drawn answer. `verify.mjs`
checks every answer-key value, the definition of each conic on sample points
(focus–directrix distance, constant sum or difference to the foci), and that
general and standard forms describe the same curve; sympy confirms each
equation matches the answer key. Answer-key notes: HW #8 Ellipses #2 writes
$\sqrt{63}$ (the site also shows the simplified $3\sqrt7$), and HW #8
Ellipses #10–11 ask for the foci, which the key leaves out; the site lists them.

## Unit 4: Polynomial Functions

Built from the class notes (Days 1–5, 7, 9–12, 14, 15) and HW #1 to HW #17.

1. Polynomial basics: standard form, degree, and names.
2. Zeros and linear factors: multiplicity and writing polynomials from zeros.
3. Polynomial long division and the Remainder Theorem.
4. Synthetic division and evaluating f(k).
5. Factoring: sum/difference of cubes, quadratic form, grouping.
6. Solving polynomial equations, including complex roots.
7. Function operations and composition.
8. Solving by graphing: calculator zeros and completing the square.
9. End behavior and graphing from intercepts and multiplicity.
10. The Rational Root Theorem: candidates p/q, testing, and dividing them out.
11. Irrational and complex roots: conjugate pairs and building polynomials.
12. The Fundamental Theorem of Algebra: counting zeros and finding them all.
13. Polynomial inequalities: critical points, sign charts, interval notation.
14. Inverse functions: switch and solve, composition checks, reflections.

Each lesson has a narrated video (2–3 minutes), a step-by-step animation, a
short reading, a quick check, and a Khan Academy video as another
explanation. The unit page has a "Polynomials in a day" plan: six short
sessions of videos and homework, with breaks between.

Homework help covers HW #1 to HW #17 plus the class-note examples, revealed
one step at a time. Division layouts, synthetic division tables, graphs,
polynomials built from zeros, and the HW #9 graph analyses (end behavior,
intercepts, multiplicity, test points) are **computed** by `src/poly.js` with
exact fractions rather than typed by hand. HW #9 has no answer key, so its
answers are also confirmed independently with sympy. HW #10 and #11 (possible
rational zeros, testing and dividing, the final quadratic with exact surds,
conjugate partners, and polynomials built from roots) come from
`src/roots.js`; their roots are also cross-checked with sympy. HW #1 and #2 (naming
polynomials, products, and function operations and composition) come from
`src/funcs.js`, and each result is re-computed independently with sympy.
HW #12–#14 (zero counts, all zeros including given complex zeros and
`w = x^2` substitution, parabolas from focus and directrix, and inequality
sign charts) come from `src/roots.js` and `src/extra.js`; sympy re-solves every
zero set and every inequality. HW #15 inverses are checked numerically both
ways (`f(g(x)) = g(f(x)) = x`). HW #11 assigns
the odd problems, so the page shows those first and hides the evens until
asked.

HW #16 & 17 is the unit test review (50 problems, due Nov 17). Each section
links to the lesson video that teaches it. Engine types cover classifying,
end behavior, evaluation, division, factor tests, zero counts, and rational
roots; "factor, one zero given" and RRT factoring problems also show the
factored form the key asks for, and sympy confirms both the factored form
and every root. The hand-written factoring and quadratic-form problems are
checked the same way.

Two more test-review activities follow it. **Circuit Training: Factoring
Completely** has the 16 circuit cards in circuit order, starting with the first
card on the sheet: each card is factored, and its last step names the next card
(the one whose printed answer is one of your factors). Sympy confirms every
factorization and that each "next" answer really is a factor. **Pixel Review**
is the 24-question multiple-choice review (it has no answer key): each question
shows the choices, works the problem, and highlights the correct letter.
`verify.mjs` checks that every marked letter matches the worked answer; the two
graph-sketch questions describe the pictured choices in words and draw the
actual graph.

## Unit 5: Radical Expressions & Functions

Seven lessons. The first three are built from HW #1; lessons 4–7 follow the
Day 2–5 class notes:

1. Simplifying radicals: pull out perfect squares and even powers.
2. Multiplying radicals: outside × outside, inside × inside, distribute.
3. Dividing radicals and rationalizing the denominator.
4. Rational exponents and nth roots: power over root, exponent rules, absolute
   values for even roots, adding like radicals (Day 2).
5. FOIL, conjugates and binomial denominators (Day 3).
6. Solving radical equations: isolate, raise to a power, check, and spot
   extraneous solutions (Day 4).
7. Graphing square-root and cube-root functions: y = a√(b(x − h)) + k,
   intercepts, domain and range (Day 5).

Each lesson has a narrated video (rendered by `../math-videos`), a
step-by-step animation, a short reading, a quick check, and Khan Academy
videos. Homework help covers HW #1 (radicals, plus parabola features and
zeros as spiral review), HW #2 (rational exponents), HW #3 (multiplying and
dividing, conjugates), HW #4 (radical equations), HW #5–#6 (graphing radical
functions, each with its graph), and both Fall Final Exam Review packets.
**Review #1** (Sections 1–4: linear equations and functions, distance and
midpoint, every conic, polynomials, factoring, quadratics, complex numbers)
and **Review #2** (projectile, quadratics, complex numbers, factoring,
polynomial zeros, and multiple choice #32–34) keep the worksheet numbering
(1a, 1b, …). Conic, division, zero, and conjugate problems are computed by the
Unit 3 and Unit 4 engines, and every hand-written answer is confirmed with
sympy. Radical checks assume positive variables unless the worksheet asks for
absolute values (`check.real`), and radical equations are checked by solving
them with sympy, which drops extraneous solutions.
## Checking the answers

```powershell
node scripts/verify.mjs          # engine output vs. the Unit 0–5 answer keys
python scripts/verify_sympy.py   # hand-written solutions vs. sympy
$env:ONLY='hw4'; $env:CHECKS_OUT='tmp.json'; node scripts/verify.mjs; python scripts/verify_sympy.py tmp.json   # one homework
```

`verify.mjs` checks every division, evaluation, factor test, zero list,
polynomial-from-zeros, and graph (zeros and extrema to the nearest tenth)
against the worksheet answer keys. It also exports the hand-written
solutions (factoring, roots, function operations) to `scripts/checks.json`,
which `verify_sympy.py` confirms with sympy (needs `pip install sympy`).

For Units 0–2, sympy also confirms every line (same line as the key, through the given points, parallel or perpendicular as asked), every quadratic's vertex and zeros, every system's intersection points, point-in-system checks, piecewise functions written from graphs (compared to the key on sample inputs, including endpoints), and inequality solution sets. Engine facts such as open and closed endpoint dots, the direction a parabola opens, and the shaded side are compared to the key in `verify.mjs`.
