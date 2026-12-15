// HW #4: Solving Radical Equations (Day 4). Every check is an equation `expr = 0`
// that sympy solves; sympy's own solve() throws away extraneous roots, so the
// roots list must be exactly the real solutions.
// sympy solves over complex numbers, where u**(1/3) is the principal root (not
// the real cube root), and real_root() can't be solved for a plain symbol. So:
//   ∛u = -c (c > 0) is written as (-u)**(1/3) - c (the same equation for real u);
//   (∛u)^4 and (∛u)^2 are written as (u**2)**(2/3) and (u**2)**(1/3), which equal
//   them for every real u.
const R = String.raw

const roots = (prompt, expr, rts, steps, answer, extra = {}) => ({ type: 'steps', prompt, steps, answer, check: { expr, roots: rts, variable: 'x' }, ...extra })

// Real-valued pieces for the graphs (NaN where the root isn't a real number).
const sq = v => v >= 0 ? Math.sqrt(v) : NaN
const r4 = v => v >= 0 ? Math.sqrt(Math.sqrt(v)) : NaN
const cb = Math.cbrt
// Graph Y1 = left side and Y2 = right side; the solutions are where they cross.
const meet = (y1, y2, pts, window, legend) => ({
  plane: {
    items: [{ kind: 'fn', f: y1 }, { kind: 'fn', f: y2, alt: true }, { kind: 'dots', pts, style: 'sol', labels: true }],
    window, legend, label: 'Graphs of Y1 and Y2 crossing at the solutions',
  },
})

export default {
  id: 'hw4', title: 'HW #4', name: 'Solving Radical Equations', due: '', lesson: 5,
  intro: 'Isolate the radical (or power), raise BOTH sides to the power that undoes it, solve, and then check every answer in the original equation. Squaring (any even power) can create extraneous solutions, so the check is required. Cubing (odd powers) never does.',
  sections: [
    {
      title: 'Solve. Check for extraneous solutions.', lesson: 5,
      problems: [
        roots(R`(x - 2)^{\frac13} = 5`, '(x-2)**Rational(1,3) - 5', ['127'], [
          R`**The power is already alone.** The exponent $\tfrac13$ is a cube root.`,
          R`**Cube both sides:** $\left((x - 2)^{\frac13}\right)^3 = 5^3$, so $x - 2 = 125$ and $x = 127$.`,
          R`**Check:** $(127 - 2)^{\frac13} = 125^{\frac13} = 5$ ✓.`,
        ], R`x = 127`),
        roots(R`3x^{\frac43} + 5 = 53`, '3*(x**2)**Rational(2,3) + 5 - 53', ['8', '-8'], [
          R`**Isolate the power:** subtract 5, then divide by 3: $x^{\frac43} = 16$.`,
          R`**Raise both sides to the** $\tfrac34$ **power** (the reciprocal). The numerator 4 is even, so use $\pm$: $x = \pm16^{\frac34} = \pm\left(\sqrt[4]{16}\right)^3 = \pm2^3 = \pm8$.`,
          R`**Check:** $x = 8$: $3\left(\sqrt[3]{8}\right)^4 + 5 = 3(16) + 5 = 53$ ✓. $x = -8$: $3\left(\sqrt[3]{-8}\right)^4 + 5 = 3(-2)^4 + 5 = 53$ ✓.`,
          R`**About the key:** the answer key lists only $x = 8$, but $x = -8$ checks too (the cube root of a negative number is a real number). If your teacher only wants the positive answer, write $x = 8$.`,
        ], R`x = \pm8`, meet(x => 3 * cb(x) ** 4 + 5, () => 53, [[-8, 53], [8, 53]], [-12, 12, -5, 70], [['Y1 = 3x^(4/3) + 5', ''], ['Y2 = 53', 'alt']])),
        roots(R`4x^{\frac32} - 5 = 103`, '4*x**Rational(3,2) - 5 - 103', ['9'], [
          R`**Isolate the power:** add 5, divide by 4: $x^{\frac32} = 27$.`,
          R`**Raise both sides to the** $\tfrac23$ **power:** $x = 27^{\frac23} = \left(\sqrt[3]{27}\right)^2 = 3^2 = 9$. (The numerator 3 is odd, so no $\pm$; a square root also needs $x \ge 0$.)`,
          R`**Check:** $4 \cdot 9^{\frac32} - 5 = 4\left(\sqrt9\right)^3 - 5 = 4(27) - 5 = 103$ ✓.`,
        ], R`x = 9`),
        roots(R`\sqrt{x + 1} = x - 1`, 'sqrt(x+1) - (x-1)', ['3'], [
          R`**The radical is alone. Square both sides:** $x + 1 = (x - 1)^2 = x^2 - 2x + 1$.`,
          R`**Solve:** $0 = x^2 - 3x = x(x - 3)$, so $x = 0$ or $x = 3$.`,
          R`**Check:** $x = 3$: $\sqrt4 = 2$ and $3 - 1 = 2$ ✓. $x = 0$: $\sqrt1 = 1$ but $0 - 1 = -1$ ✗, so $0$ is **extraneous**.`,
          R`**About the key:** the answer key says $x = 0, 3$, but $x = 0$ fails the check above (a square root can't equal $-1$), so the only solution is $x = 3$.`,
        ], R`x = 3\ (0 \text{ is extraneous})`, meet(x => sq(x + 1), x => x - 1, [[3, 2]], [-2, 6, -3, 4], [['Y1 = √(x + 1)', ''], ['Y2 = x − 1', 'alt']])),
        roots(R`\sqrt{2x + 1} = -3`, 'sqrt(2*x+1) + 3', [], [
          R`**Look before you square:** a square root is never negative, so it can't equal $-3$.`,
          R`If you square anyway: $2x + 1 = 9$, so $x = 4$. **Check:** $\sqrt{9} = 3 \ne -3$ ✗, so $4$ is **extraneous**.`,
        ], R`\text{No solution}`),
        roots(R`x^{\frac12} - 5 = 0`, 'x**Rational(1,2) - 5', ['25'], [
          R`**Isolate:** $x^{\frac12} = 5$ (that's $\sqrt x = 5$).`,
          R`**Square both sides:** $x = 25$.`,
          R`**Check:** $25^{\frac12} - 5 = 5 - 5 = 0$ ✓.`,
        ], R`x = 25`),
        roots(R`\sqrt{x + 7} = x - 5`, 'sqrt(x+7) - (x-5)', ['9'], [
          R`**Square both sides:** $x + 7 = x^2 - 10x + 25$.`,
          R`**Solve:** $0 = x^2 - 11x + 18 = (x - 9)(x - 2)$, so $x = 9$ or $x = 2$.`,
          R`**Check:** $x = 9$: $\sqrt{16} = 4$ and $9 - 5 = 4$ ✓. $x = 2$: $\sqrt9 = 3$ but $2 - 5 = -3$ ✗, so $2$ is **extraneous**.`,
        ], R`x = 9\ (2 \text{ is extraneous})`),
        roots(R`(2x + 1)^{\frac13} = -3`, '(-(2*x+1))**Rational(1,3) - 3', ['-14'], [
          R`**Cube both sides** (a cube root can be negative): $2x + 1 = (-3)^3 = -27$.`,
          R`**Solve:** $2x = -28$, so $x = -14$.`,
          R`**Check:** $(2(-14) + 1)^{\frac13} = (-27)^{\frac13} = -3$ ✓.`,
        ], R`x = -14`),
        roots(R`2x^{\frac13} - 2 = 0`, '2*x**Rational(1,3) - 2', ['1'], [
          R`**Isolate:** $2x^{\frac13} = 2$, so $x^{\frac13} = 1$.`,
          R`**Cube both sides:** $x = 1^3 = 1$.`,
          R`**Check:** $2(1) - 2 = 0$ ✓.`,
        ], R`x = 1`),
        roots(R`\sqrt{2x - 5} = 7`, 'sqrt(2*x-5) - 7', ['27'], [
          R`**Square both sides:** $2x - 5 = 49$.`,
          R`**Solve:** $2x = 54$, so $x = 27$.`,
          R`**Check:** $\sqrt{54 - 5} = \sqrt{49} = 7$ ✓.`,
        ], R`x = 27`),
        roots(R`\sqrt{2x - 4} = x - 2`, 'sqrt(2*x-4) - (x-2)', ['4', '2'], [
          R`**Square both sides:** $2x - 4 = x^2 - 4x + 4$.`,
          R`**Solve:** $0 = x^2 - 6x + 8 = (x - 4)(x - 2)$, so $x = 4$ or $x = 2$.`,
          R`**Check:** $x = 4$: $\sqrt4 = 2$ and $4 - 2 = 2$ ✓. $x = 2$: $\sqrt0 = 0$ and $2 - 2 = 0$ ✓. Both work.`,
        ], R`x = 4,\ 2`),
        roots(R`\sqrt{x} + 6 = x`, 'sqrt(x) + 6 - x', ['9'], [
          R`**Isolate the radical:** $\sqrt x = x - 6$.`,
          R`**Square both sides:** $x = x^2 - 12x + 36$, so $0 = x^2 - 13x + 36 = (x - 9)(x - 4)$.`,
          R`**Check:** $x = 9$: $\sqrt9 + 6 = 9$ ✓. $x = 4$: $\sqrt4 + 6 = 8 \ne 4$ ✗, so $4$ is **extraneous**.`,
        ], R`x = 9\ (4 \text{ is extraneous})`),
        roots(R`\sqrt{x + 2} = 10 - x`, 'sqrt(x+2) - (10-x)', ['7'], [
          R`**Square both sides:** $x + 2 = (10 - x)^2 = 100 - 20x + x^2$.`,
          R`**Solve:** $0 = x^2 - 21x + 98 = (x - 7)(x - 14)$, so $x = 7$ or $x = 14$.`,
          R`**Check:** $x = 7$: $\sqrt9 = 3$ and $10 - 7 = 3$ ✓. $x = 14$: $\sqrt{16} = 4$ but $10 - 14 = -4$ ✗, so $14$ is **extraneous**.`,
        ], R`x = 7\ (14 \text{ is extraneous})`),
        roots(R`\sqrt{4x + 2} = \sqrt{3x + 4}`, 'sqrt(4*x+2) - sqrt(3*x+4)', ['2'], [
          R`**One radical on each side. Square both sides:** $4x + 2 = 3x + 4$.`,
          R`**Solve:** $x = 2$.`,
          R`**Check:** $\sqrt{10} = \sqrt{10}$ ✓.`,
        ], R`x = 2`),
        roots(R`(7x - 3)^{\frac12} = 5`, '(7*x-3)**Rational(1,2) - 5', ['4'], [
          R`**Square both sides:** $7x - 3 = 25$.`,
          R`**Solve:** $7x = 28$, so $x = 4$.`,
          R`**Check:** $(28 - 3)^{\frac12} = \sqrt{25} = 5$ ✓.`,
        ], R`x = 4`),
        roots(R`(x - 2)^{\frac23} - 4 = 5`, '((x-2)**2)**Rational(1,3) - 4 - 5', ['29', '-25'], [
          R`**Isolate the power:** $(x - 2)^{\frac23} = 9$.`,
          R`**Raise both sides to the** $\tfrac32$ **power.** The numerator 2 is even, so use $\pm$: $x - 2 = \pm9^{\frac32} = \pm\left(\sqrt9\right)^3 = \pm27$.`,
          R`**Solve:** $x = 2 + 27 = 29$ or $x = 2 - 27 = -25$.`,
          R`**Check:** $x = 29$: $27^{\frac23} - 4 = 3^2 - 4 = 5$ ✓. $x = -25$: $(-27)^{\frac23} - 4 = (-3)^2 - 4 = 5$ ✓.`,
          R`**About the key:** the answer key lists only $x = 29$, but $x = -25$ checks too. If your teacher only wants the positive-base answer, write $x = 29$.`,
        ], R`x = 29 \text{ or } x = -25`, meet(x => cb(x - 2) ** 2 - 4, () => 5, [[-25, 5], [29, 5]], [-35, 40, -6, 10], [['Y1 = (x − 2)^(2/3) − 4', ''], ['Y2 = 5', 'alt']])),
        roots(R`2\sqrt{x - 1} = \sqrt{26 + x}`, '2*sqrt(x-1) - sqrt(26+x)', ['10'], [
          R`**Square both sides** (square the 2 too!): $4(x - 1) = 26 + x$.`,
          R`**Solve:** $4x - 4 = 26 + x$, so $3x = 30$ and $x = 10$.`,
          R`**Check:** $2\sqrt9 = 6$ and $\sqrt{36} = 6$ ✓.`,
        ], R`x = 10`),
        roots(R`2x^{\frac34} = 16`, '2*x**Rational(3,4) - 16', ['16'], [
          R`**Isolate the power:** $x^{\frac34} = 8$.`,
          R`**Raise both sides to the** $\tfrac43$ **power:** $x = 8^{\frac43} = \left(\sqrt[3]{8}\right)^4 = 2^4 = 16$.`,
          R`**Check:** $2 \cdot 16^{\frac34} = 2\left(\sqrt[4]{16}\right)^3 = 2 \cdot 8 = 16$ ✓.`,
        ], R`x = 16`),
        roots(R`\sqrt{7x - 6} - \sqrt{5x + 2} = 0`, 'sqrt(7*x-6) - sqrt(5*x+2)', ['4'], [
          R`**One radical on each side:** $\sqrt{7x - 6} = \sqrt{5x + 2}$.`,
          R`**Square both sides:** $7x - 6 = 5x + 2$, so $2x = 8$ and $x = 4$.`,
          R`**Check:** $\sqrt{22} - \sqrt{22} = 0$ ✓.`,
        ], R`x = 4`),
        roots(R`\sqrt{3x - 3} - 6 = 0`, 'sqrt(3*x-3) - 6', ['13'], [
          R`**Isolate the radical:** $\sqrt{3x - 3} = 6$.`,
          R`**Square both sides:** $3x - 3 = 36$, so $3x = 39$ and $x = 13$.`,
          R`**Check:** $\sqrt{36} - 6 = 0$ ✓.`,
        ], R`x = 13`),
        roots(R`5\sqrt{x} + 2 = 12`, '5*sqrt(x) + 2 - 12', ['4'], [
          R`**Isolate the radical:** $5\sqrt x = 10$, so $\sqrt x = 2$.`,
          R`**Square both sides:** $x = 4$.`,
          R`**Check:** $5\sqrt4 + 2 = 12$ ✓.`,
        ], R`x = 4`),
        roots(R`2x^{\frac43} - 2 = 160`, '2*(x**2)**Rational(2,3) - 2 - 160', ['27', '-27'], [
          R`**Isolate the power:** $2x^{\frac43} = 162$, so $x^{\frac43} = 81$.`,
          R`**Raise both sides to the** $\tfrac34$ **power.** The numerator 4 is even, so use $\pm$: $x = \pm81^{\frac34} = \pm\left(\sqrt[4]{81}\right)^3 = \pm3^3 = \pm27$.`,
          R`**Check:** $x = 27$: $2\left(\sqrt[3]{27}\right)^4 - 2 = 2(81) - 2 = 160$ ✓. $x = -27$: $2(-3)^4 - 2 = 160$ ✓.`,
          R`**About the key:** the answer key lists only $x = 27$, but $x = -27$ checks too. If your teacher only wants the positive answer, write $x = 27$.`,
        ], R`x = \pm27`),
        roots(R`4x^{\frac12} - 5 = 27`, '4*x**Rational(1,2) - 5 - 27', ['64'], [
          R`**Isolate the power:** $4x^{\frac12} = 32$, so $x^{\frac12} = 8$.`,
          R`**Square both sides:** $x = 64$.`,
          R`**Check:** $4\sqrt{64} - 5 = 32 - 5 = 27$ ✓.`,
        ], R`x = 64`),
        roots(R`\sqrt{x + 1} = x + 1`, 'sqrt(x+1) - (x+1)', ['-1', '0'], [
          R`**Square both sides:** $x + 1 = x^2 + 2x + 1$.`,
          R`**Solve:** $0 = x^2 + x = x(x + 1)$, so $x = 0$ or $x = -1$.`,
          R`**Check:** $x = 0$: $\sqrt1 = 1$ ✓. $x = -1$: $\sqrt0 = 0$ ✓. Both work.`,
        ], R`x = -1,\ 0`),
        roots(R`\sqrt{2x + 1} = -5`, 'sqrt(2*x+1) + 5', [], [
          R`**Look before you square:** a square root is never negative, so it can't equal $-5$.`,
          R`If you square anyway: $2x + 1 = 25$, so $x = 12$. **Check:** $\sqrt{25} = 5 \ne -5$ ✗, so $12$ is **extraneous**.`,
        ], R`\text{No solution}`),
        roots(R`x^{\frac16} - 2 = 0`, 'x**Rational(1,6) - 2', ['64'], [
          R`**Isolate:** $x^{\frac16} = 2$.`,
          R`**Raise both sides to the 6th power:** $x = 2^6 = 64$.`,
          R`**Check:** $64^{\frac16} - 2 = 2 - 2 = 0$ ✓.`,
        ], R`x = 64`),
        roots(R`\sqrt{x + 2} = x - 18`, 'sqrt(x+2) - (x-18)', ['23'], [
          R`**Square both sides:** $x + 2 = x^2 - 36x + 324$.`,
          R`**Solve:** $0 = x^2 - 37x + 322 = (x - 23)(x - 14)$, so $x = 23$ or $x = 14$.`,
          R`**Check:** $x = 23$: $\sqrt{25} = 5$ and $23 - 18 = 5$ ✓. $x = 14$: $\sqrt{16} = 4$ but $14 - 18 = -4$ ✗, so $14$ is **extraneous**.`,
        ], R`x = 23\ (14 \text{ is extraneous})`),
        roots(R`(2x + 1)^{\frac13} = 1`, '(2*x+1)**Rational(1,3) - 1', ['0'], [
          R`**Cube both sides:** $2x + 1 = 1$.`,
          R`**Solve:** $2x = 0$, so $x = 0$.`,
          R`**Check:** $1^{\frac13} = 1$ ✓.`,
        ], R`x = 0`),
        roots(R`x^{\frac14} + 3 = 0`, 'x**Rational(1,4) + 3', [], [
          R`**Isolate:** $x^{\frac14} = -3$. A 4th root (an even root) is never negative, so this can't happen.`,
          R`If you raise to the 4th power anyway: $x = (-3)^4 = 81$. **Check:** $81^{\frac14} + 3 = 3 + 3 = 6 \ne 0$ ✗, so $81$ is **extraneous**.`,
        ], R`\text{No solution}`),
        roots(R`\sqrt[3]{2x - 4} = -2`, '(-(2*x-4))**Rational(1,3) - 2', ['-2'], [
          R`**Cube both sides:** $2x - 4 = (-2)^3 = -8$.`,
          R`**Solve:** $2x = -4$, so $x = -2$.`,
          R`**Check:** $\sqrt[3]{-4 - 4} = \sqrt[3]{-8} = -2$ ✓.`,
        ], R`x = -2`),
      ],
    },
    {
      title: 'For each equation, let Y1 = left side and Y2 = right side. Find where Y1 = Y2 (graph both to check that you have found all solutions).', lesson: 5,
      problems: [
        roots(R`x^{\frac14} - 1 = 0`, 'x**Rational(1,4) - 1', ['1'], [
          R`**Isolate:** $x^{\frac14} = 1$.`,
          R`**Raise both sides to the 4th power:** $x = 1^4 = 1$.`,
          R`**Check:** $1^{\frac14} - 1 = 0$ ✓. **Graph:** $Y_1 = x^{\frac14} - 1$ crosses $Y_2 = 0$ only once, at $x = 1$.`,
        ], R`x = 1`, meet(x => r4(x) - 1, () => 0, [[1, 0]], [-2, 8, -4, 4], [['Y1 = x^(1/4) − 1', ''], ['Y2 = 0', 'alt']])),
        roots(R`(x - 2)^{\frac13} = -5`, '(-(x-2))**Rational(1,3) - 5', ['-123'], [
          R`**Cube both sides:** $x - 2 = (-5)^3 = -125$.`,
          R`**Solve:** $x = -123$.`,
          R`**Check:** $(-125)^{\frac13} = -5$ ✓. **Graph:** use a wide window (x from $-150$ to $10$) to see $Y_1 = (x - 2)^{\frac13}$ meet $Y_2 = -5$ once, at $x = -123$.`,
        ], R`x = -123`),
        roots(R`x^{\frac13} - 2 = 0`, 'x**Rational(1,3) - 2', ['8'], [
          R`**Isolate:** $x^{\frac13} = 2$.`,
          R`**Cube both sides:** $x = 2^3 = 8$.`,
          R`**Check:** $8^{\frac13} - 2 = 0$ ✓. The graphs cross once, at $x = 8$.`,
        ], R`x = 8`, meet(x => cb(x) - 2, () => 0, [[8, 0]], [-4, 12, -5, 3], [['Y1 = x^(1/3) − 2', ''], ['Y2 = 0', 'alt']])),
        roots(R`\sqrt{3x} = 6`, 'sqrt(3*x) - 6', ['12'], [
          R`**Square both sides:** $3x = 36$.`,
          R`**Solve:** $x = 12$.`,
          R`**Check:** $\sqrt{36} = 6$ ✓. The graphs cross once, at $(12, 6)$.`,
        ], R`x = 12`, meet(x => sq(3 * x), () => 6, [[12, 6]], [-2, 16, -2, 10], [['Y1 = √(3x)', ''], ['Y2 = 6', 'alt']])),
        roots(R`(2x + 7)^{\frac12} - x = 2`, '(2*x+7)**Rational(1,2) - x - 2', ['1'], [
          R`**Isolate the radical:** $(2x + 7)^{\frac12} = x + 2$.`,
          R`**Square both sides:** $2x + 7 = x^2 + 4x + 4$, so $0 = x^2 + 2x - 3 = (x + 3)(x - 1)$: $x = -3$ or $x = 1$.`,
          R`**Check:** $x = 1$: $\sqrt9 - 1 = 2$ ✓. $x = -3$: $\sqrt1 - (-3) = 4 \ne 2$ ✗, so $-3$ is **extraneous**.`,
          R`**Graph:** $Y_1$ meets $Y_2 = 2$ only at $x = 1$, which confirms $-3$ is not a solution.`,
        ], R`x = 1\ (-3 \text{ is extraneous})`, meet(x => sq(2 * x + 7) - x, () => 2, [[1, 2]], [-4, 6, -3, 6], [['Y1 = (2x + 7)^(1/2) − x', ''], ['Y2 = 2', 'alt']])),
        roots(R`\sqrt{4x} - 8 = 0`, 'sqrt(4*x) - 8', ['16'], [
          R`**Isolate the radical:** $\sqrt{4x} = 8$.`,
          R`**Square both sides:** $4x = 64$, so $x = 16$.`,
          R`**Check:** $\sqrt{64} - 8 = 0$ ✓.`,
        ], R`x = 16`, meet(x => sq(4 * x) - 8, () => 0, [[16, 0]], [-2, 20, -10, 4], [['Y1 = √(4x) − 8', ''], ['Y2 = 0', 'alt']])),
        roots(R`\sqrt{3x + 1} - 5 = 0`, 'sqrt(3*x+1) - 5', ['8'], [
          R`**Isolate the radical:** $\sqrt{3x + 1} = 5$.`,
          R`**Square both sides:** $3x + 1 = 25$, so $3x = 24$ and $x = 8$.`,
          R`**Check:** $\sqrt{25} - 5 = 0$ ✓.`,
        ], R`x = 8`, meet(x => sq(3 * x + 1) - 5, () => 0, [[8, 0]], [-2, 12, -6, 4], [['Y1 = √(3x + 1) − 5', ''], ['Y2 = 0', 'alt']])),
        roots(R`3(2x + 4)^{\frac43} = 48`, '3*((2*x+4)**2)**Rational(2,3) - 48', ['2', '-6'], [
          R`**Isolate the power:** $(2x + 4)^{\frac43} = 16$.`,
          R`**Raise both sides to the** $\tfrac34$ **power.** The numerator 4 is even, so use $\pm$: $2x + 4 = \pm16^{\frac34} = \pm8$.`,
          R`**Solve:** $2x + 4 = 8 \Rightarrow x = 2$, or $2x + 4 = -8 \Rightarrow x = -6$.`,
          R`**Check:** $x = 2$: $3\left(\sqrt[3]{8}\right)^4 = 3 \cdot 16 = 48$ ✓. $x = -6$: $3\left(\sqrt[3]{-8}\right)^4 = 3(-2)^4 = 48$ ✓.`,
          R`**About the key:** the answer key lists only $x = 2$, but $x = -6$ checks too, and the graph shows $Y_1$ hitting $48$ twice. If your teacher only wants the positive-base answer, write $x = 2$.`,
        ], R`x = 2 \text{ or } x = -6`, meet(x => 3 * cb(2 * x + 4) ** 4, () => 48, [[-6, 48], [2, 48]], [-10, 6, -5, 60], [['Y1 = 3(2x + 4)^(4/3)', ''], ['Y2 = 48', 'alt']])),
        roots(R`2\sqrt{x} = \sqrt{x + 6}`, '2*sqrt(x) - sqrt(x+6)', ['2'], [
          R`**Square both sides** (square the 2 too): $4x = x + 6$.`,
          R`**Solve:** $3x = 6$, so $x = 2$.`,
          R`**Check:** $2\sqrt2 = \sqrt8$ ✓ (both are about $2.83$).`,
        ], R`x = 2`, meet(x => 2 * sq(x), x => sq(x + 6), [[2, 2 * Math.SQRT2]], [-7, 8, -2, 6], [['Y1 = 2√x', ''], ['Y2 = √(x + 6)', 'alt']])),
        roots(R`(2x + 1)^{\frac12} = (5 - 2x)^{\frac12}`, '(2*x+1)**Rational(1,2) - (5-2*x)**Rational(1,2)', ['1'], [
          R`**Square both sides:** $2x + 1 = 5 - 2x$.`,
          R`**Solve:** $4x = 4$, so $x = 1$.`,
          R`**Check:** $\sqrt3 = \sqrt3$ ✓.`,
        ], R`x = 1`, meet(x => sq(2 * x + 1), x => sq(5 - 2 * x), [[1, Math.sqrt(3)]], [-2, 4, -1, 4], [['Y1 = (2x + 1)^(1/2)', ''], ['Y2 = (5 − 2x)^(1/2)', 'alt']])),
        roots(R`(x + 14)^{\frac14} = (2x)^{\frac12}`, '(x+14)**Rational(1,4) - (2*x)**Rational(1,2)', ['2'], [
          R`**Raise both sides to the 4th power** (that clears both roots): $x + 14 = (2x)^2 = 4x^2$.`,
          R`**Solve:** $0 = 4x^2 - x - 14 = (4x + 7)(x - 2)$, so $x = 2$ or $x = -\tfrac74$.`,
          R`**Check:** $x = 2$: $16^{\frac14} = 2$ and $4^{\frac12} = 2$ ✓. $x = -\tfrac74$: $(2x)^{\frac12} = \sqrt{-3.5}$ is not a real number ✗, so $-\tfrac74$ is **extraneous**.`,
        ], R`x = 2\ \left(-\tfrac74 \text{ is extraneous}\right)`, meet(x => r4(x + 14), x => sq(2 * x), [[2, 2]], [-15, 6, -1, 5], [['Y1 = (x + 14)^(1/4)', ''], ['Y2 = (2x)^(1/2)', 'alt']])),
        roots(R`\sqrt[3]{x - 2} = 4`, '(x-2)**Rational(1,3) - 4', ['66'], [
          R`**Cube both sides:** $x - 2 = 4^3 = 64$.`,
          R`**Solve:** $x = 66$.`,
          R`**Check:** $\sqrt[3]{64} = 4$ ✓.`,
        ], R`x = 66`, meet(x => cb(x - 2), () => 4, [[66, 4]], [-10, 80, -6, 8], [['Y1 = ∛(x − 2)', ''], ['Y2 = 4', 'alt']])),
      ],
    },
  ],
}
