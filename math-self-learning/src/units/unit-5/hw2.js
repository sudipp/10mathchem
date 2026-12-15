// HW #2: Intro to Rational Exponents (Day 2 notes). The worksheet's answer key leaves out
// absolute values, so every variable is treated as positive (`positive: true`).
const R = String.raw

const rad = (prompt, expr, result, steps, answer) => ({ type: 'steps', prompt, steps, answer, check: { expr, result, positive: true } })
const val = (prompt, value, result, steps, answer) => ({ type: 'steps', prompt, steps, answer, check: { value, result } })
const roots = (prompt, expr, rts, steps, answer, variable = 'x') => ({ type: 'steps', prompt, steps, answer, check: { expr, roots: rts, variable } })

const RULE = R`**Power over root:** $\sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m = a^{\frac mn}$. The root index goes in the **denominator**, the power in the **numerator**.`

export default {
  id: 'hw2', title: 'HW #2', name: 'Intro to Rational Exponents', due: '', lesson: 3,
  intro: 'Switch between radicals and rational exponents (ⁿ√(aᵐ) = a^(m/n)), simplify nth roots, add and subtract like radicals, and find all roots (real and imaginary). The answer key leaves out absolute values, so assume every variable is positive.',
  sections: [
    {
      title: 'Write each expression in exponential form.', lesson: 3,
      problems: [
        rad(R`\left(\sqrt[3]{b}\right)^4`, 'real_root(b, 3)**4', 'b**Rational(4, 3)', [
          RULE,
          R`The index is $3$ and the power is $4$, so $\left(\sqrt[3]{b}\right)^4 = b^{\frac43}$.`,
        ], R`b^{\frac43}`),
        rad(R`\left(\sqrt[4]{x}\right)^7`, 'root(x, 4)**7', 'x**Rational(7, 4)', [
          RULE,
          R`Index $4$, power $7$: $x^{\frac74}$.`,
        ], R`x^{\frac74}`),
        rad(R`\left(\sqrt{6x}\right)^5`, 'sqrt(6*x)**5', '(6*x)**Rational(5, 2)', [
          R`A square root has index $2$ (it just isn't written).`,
          R`**Keep the whole base** $6x$ in parentheses, since the root covers both the $6$ and the $x$: $(6x)^{\frac52}$.`,
        ], R`(6x)^{\frac52}`),
        rad(R`\dfrac{1}{\left(\sqrt{m}\right)^5}`, '1/sqrt(m)**5', 'm**Rational(-5, 2)', [
          R`**Radical to exponent first:** $\left(\sqrt m\right)^5 = m^{\frac52}$, so the expression is $\dfrac{1}{m^{\frac52}}$.`,
          R`**One over a power** is a negative exponent: $\dfrac{1}{a^n} = a^{-n}$.`,
        ], R`m^{-\frac52}`),
      ],
    },
    {
      title: 'Write each expression in radical form.', lesson: 3,
      problems: [
        rad(R`x^{\frac32}`, 'x**Rational(3, 2)', 'sqrt(x)**3', [
          R`**Denominator = index, numerator = power.** The denominator $2$ means a square root, and the numerator $3$ is the power.`,
          R`$x^{\frac32} = \left(\sqrt x\right)^3$ (you could also write $\sqrt{x^3}$).`,
        ], R`\left(\sqrt{x}\right)^3`),
        rad(R`(7n)^{-\frac23}`, '(7*n)**Rational(-2, 3)', '1/real_root(7*n, 3)**2', [
          R`**Negative exponent first:** $(7n)^{-\frac23} = \dfrac{1}{(7n)^{\frac23}}$.`,
          R`**Denominator 3 = cube root, numerator 2 = power:** $(7n)^{\frac23} = \left(\sqrt[3]{7n}\right)^2$.`,
        ], R`\dfrac{1}{\left(\sqrt[3]{7n}\right)^2}`),
        rad(R`(6x)^{\frac12}`, '(6*x)**Rational(1, 2)', 'sqrt(6*x)', [
          R`An exponent of $\frac12$ is a square root (power $1$).`,
          R`The root covers the whole base: $\sqrt{6x}$.`,
        ], R`\sqrt{6x}`),
        rad(R`(5v)^{-\frac53}`, '(5*v)**Rational(-5, 3)', '1/real_root(5*v, 3)**5', [
          R`**Negative exponent first:** $(5v)^{-\frac53} = \dfrac{1}{(5v)^{\frac53}}$.`,
          R`**Denominator 3 = cube root, numerator 5 = power:** $(5v)^{\frac53} = \left(\sqrt[3]{5v}\right)^5$.`,
        ], R`\dfrac{1}{\left(\sqrt[3]{5v}\right)^5}`),
      ],
    },
    {
      title: 'Simplify.', lesson: 3,
      problems: [
        rad(R`\left(25a^4\right)^{-\frac12}`, '(25*a**4)**Rational(-1, 2)', '1/(5*a**2)', [
          R`**Negative exponent = reciprocal:** $\dfrac{1}{\left(25a^4\right)^{\frac12}}$.`,
          R`**Power of a product:** raise each factor to the $\frac12$ (a square root): $25^{\frac12} = 5$ and $\left(a^4\right)^{\frac12} = a^{4 \cdot \frac12} = a^2$.`,
          R`$\dfrac{1}{5a^2}$.`,
        ], R`\dfrac{1}{5a^2}`),
        rad(R`\left(8x^3\right)^{-\frac43}`, '(8*x**3)**Rational(-4, 3)', '1/(16*x**4)', [
          R`**Negative exponent = reciprocal:** $\dfrac{1}{\left(8x^3\right)^{\frac43}}$.`,
          R`**Root first, then power:** $8^{\frac43} = \left(\sqrt[3]8\right)^4 = 2^4 = 16$.`,
          R`**Multiply the exponents:** $\left(x^3\right)^{\frac43} = x^{3 \cdot \frac43} = x^4$. So the answer is $\dfrac{1}{16x^4}$.`,
        ], R`\dfrac{1}{16x^4}`),
        rad(R`\left(n^4\right)^{\frac32}`, '(n**4)**Rational(3, 2)', 'n**6', [
          R`**Power to a power: multiply the exponents.** $4 \cdot \dfrac32 = 6$.`,
        ], R`n^6`),
        rad(R`\left(r^8\right)^{\frac32}`, '(r**8)**Rational(3, 2)', 'r**12', [
          R`**Multiply the exponents:** $8 \cdot \dfrac32 = 12$.`,
        ], R`r^{12}`),
        rad(R`\sqrt[6]{256v^8}`, 'root(256*v**8, 6)', '2*v*root(4*v**2, 6)', [
          R`**Look for 6th powers.** $256 = 2^8 = 2^6 \cdot 4$, and $v^8 = v^6 \cdot v^2$.`,
          R`**Pull out the 6th powers:** $\sqrt[6]{2^6} = 2$ and $\sqrt[6]{v^6} = v$; the $4$ and $v^2$ stay inside.`,
          R`$2v\sqrt[6]{4v^2}$. (Bonus: $\sqrt[6]{4v^2} = (2v)^{\frac26} = \sqrt[3]{2v}$, so this also equals $2v\sqrt[3]{2v}$.)`,
        ], R`2v\sqrt[6]{4v^2}`),
        rad(R`\sqrt[3]{81a^3}`, 'real_root(81*a**3, 3)', '3*a*real_root(3, 3)', [
          R`**Look for perfect cubes:** $81 = 27 \cdot 3$, and $a^3$ is already a cube.`,
          R`$\sqrt[3]{27a^3 \cdot 3} = 3a\sqrt[3]3$.`,
        ], R`3a\sqrt[3]{3}`),
        rad(R`\sqrt[3]{128n^4}`, 'real_root(128*n**4, 3)', '4*n*real_root(2*n, 3)', [
          R`**Perfect cubes:** $128 = 64 \cdot 2$ and $n^4 = n^3 \cdot n$.`,
          R`$\sqrt[3]{64n^3 \cdot 2n} = 4n\sqrt[3]{2n}$.`,
        ], R`4n\sqrt[3]{2n}`),
        rad(R`\sqrt[3]{500a^6}`, 'real_root(500*a**6, 3)', '5*a**2*real_root(4, 3)', [
          R`**Perfect cubes:** $500 = 125 \cdot 4$, and $a^6 = \left(a^2\right)^3$.`,
          R`$\sqrt[3]{125a^6 \cdot 4} = 5a^2\sqrt[3]4$.`,
        ], R`5a^2\sqrt[3]{4}`),
        rad(R`2\sqrt[4]{405m^3}`, '2*root(405*m**3, 4)', '6*root(5*m**3, 4)', [
          R`**Perfect 4th powers:** $405 = 81 \cdot 5$ and $81 = 3^4$. The $m^3$ has no 4th power in it, so it stays inside.`,
          R`$2\sqrt[4]{81 \cdot 5m^3} = 2 \cdot 3\sqrt[4]{5m^3} = 6\sqrt[4]{5m^3}$.`,
        ], R`6\sqrt[4]{5m^3}`),
        rad(R`8\sqrt[3]{40v^3}`, '8*real_root(40*v**3, 3)', '16*v*real_root(5, 3)', [
          R`**Perfect cubes:** $40 = 8 \cdot 5$, and $v^3$ is a cube.`,
          R`$8\sqrt[3]{8v^3 \cdot 5} = 8 \cdot 2v\sqrt[3]5 = 16v\sqrt[3]5$.`,
        ], R`16v\sqrt[3]{5}`),
        rad(R`6\sqrt[4]{162a^6}`, '6*root(162*a**6, 4)', '18*a*root(2*a**2, 4)', [
          R`**Perfect 4th powers:** $162 = 81 \cdot 2$, and $a^6 = a^4 \cdot a^2$.`,
          R`$\sqrt[4]{81a^4} = 3a$; the $2a^2$ stays inside.`,
          R`$6 \cdot 3a\sqrt[4]{2a^2} = 18a\sqrt[4]{2a^2}$.`,
        ], R`18a\sqrt[4]{2a^2}`),
        rad(R`-3\sqrt[3]{750m^8}`, '-3*real_root(750*m**8, 3)', '-15*m**2*real_root(6*m**2, 3)', [
          R`**Perfect cubes:** $750 = 125 \cdot 6$, and $m^8 = m^6 \cdot m^2$ (since $m^6 = \left(m^2\right)^3$).`,
          R`$\sqrt[3]{125m^6} = 5m^2$; the $6m^2$ stays inside.`,
          R`$-3 \cdot 5m^2\sqrt[3]{6m^2} = -15m^2\sqrt[3]{6m^2}$.`,
        ], R`-15m^2\sqrt[3]{6m^2}`),
        val(R`2\sqrt{12} - 2\sqrt{27} + 2\sqrt{5}`, '2*sqrt(12) - 2*sqrt(27) + 2*sqrt(5)', '-2*sqrt(3) + 2*sqrt(5)', [
          R`**Simplify each radical first:** $\sqrt{12} = 2\sqrt3$ and $\sqrt{27} = 3\sqrt3$.`,
          R`$2 \cdot 2\sqrt3 - 2 \cdot 3\sqrt3 + 2\sqrt5 = 4\sqrt3 - 6\sqrt3 + 2\sqrt5$.`,
          R`**Combine like radicals** (same index, same radicand): $4\sqrt3 - 6\sqrt3 = -2\sqrt3$. The $\sqrt5$ is not a like term.`,
        ], R`-2\sqrt{3} + 2\sqrt{5}`),
        val(R`3\sqrt{5} - 3\sqrt{54} - 2\sqrt{6}`, '3*sqrt(5) - 3*sqrt(54) - 2*sqrt(6)', '3*sqrt(5) - 11*sqrt(6)', [
          R`**Simplify:** $\sqrt{54} = \sqrt{9 \cdot 6} = 3\sqrt6$, so $-3\sqrt{54} = -9\sqrt6$.`,
          R`**Combine like radicals:** $-9\sqrt6 - 2\sqrt6 = -11\sqrt6$.`,
          R`$3\sqrt5$ has a different radicand, so it stays separate.`,
        ], R`3\sqrt{5} - 11\sqrt{6}`),
        val(R`-2\sqrt[4]{80} - 3\sqrt[4]{405}`, '-2*root(80, 4) - 3*root(405, 4)', '-13*root(5, 4)', [
          R`**Perfect 4th powers:** $80 = 16 \cdot 5$, so $\sqrt[4]{80} = 2\sqrt[4]5$; $405 = 81 \cdot 5$, so $\sqrt[4]{405} = 3\sqrt[4]5$.`,
          R`$-2 \cdot 2\sqrt[4]5 - 3 \cdot 3\sqrt[4]5 = -4\sqrt[4]5 - 9\sqrt[4]5$.`,
          R`**Combine like radicals:** $-13\sqrt[4]5$.`,
        ], R`-13\sqrt[4]{5}`),
        val(R`-\sqrt[3]{135} + 3\sqrt[3]{-5}`, '-real_root(135, 3) + 3*real_root(-5, 3)', '-6*real_root(5, 3)', [
          R`**Perfect cubes:** $135 = 27 \cdot 5$, so $\sqrt[3]{135} = 3\sqrt[3]5$.`,
          R`**Odd roots of negatives are fine:** $\sqrt[3]{-5} = -\sqrt[3]5$ (because $(-1)^3 = -1$).`,
          R`$-3\sqrt[3]5 + 3\left(-\sqrt[3]5\right) = -3\sqrt[3]5 - 3\sqrt[3]5 = -6\sqrt[3]5$.`,
        ], R`-6\sqrt[3]{5}`),
        val(R`-2\sqrt[5]{96} - \sqrt[5]{-96} + 3\sqrt[5]{192}`, '-2*real_root(96, 5) - real_root(-96, 5) + 3*real_root(192, 5)', '-2*real_root(3, 5) + 6*real_root(6, 5)', [
          R`**Perfect 5th powers:** $96 = 32 \cdot 3$, so $\sqrt[5]{96} = 2\sqrt[5]3$; $192 = 32 \cdot 6$, so $\sqrt[5]{192} = 2\sqrt[5]6$.`,
          R`**Odd root of a negative:** $\sqrt[5]{-96} = -2\sqrt[5]3$, so $-\sqrt[5]{-96} = +2\sqrt[5]3$.`,
          R`$-4\sqrt[5]3 + 2\sqrt[5]3 + 6\sqrt[5]6$.`,
          R`**Combine like radicals:** $-4\sqrt[5]3 + 2\sqrt[5]3 = -2\sqrt[5]3$; $\sqrt[5]6$ is different.`,
        ], R`-2\sqrt[5]{3} + 6\sqrt[5]{6}`),
        val(R`-2\sqrt[3]{2} + 3\sqrt[3]{24} + 3\sqrt[3]{2}`, '-2*real_root(2, 3) + 3*real_root(24, 3) + 3*real_root(2, 3)', 'real_root(2, 3) + 6*real_root(3, 3)', [
          R`**Perfect cubes:** $24 = 8 \cdot 3$, so $3\sqrt[3]{24} = 3 \cdot 2\sqrt[3]3 = 6\sqrt[3]3$.`,
          R`**Combine like radicals:** $-2\sqrt[3]2 + 3\sqrt[3]2 = \sqrt[3]2$.`,
          R`$\sqrt[3]2 + 6\sqrt[3]3$ (different radicands, so stop here).`,
        ], R`\sqrt[3]{2} + 6\sqrt[3]{3}`),
      ],
    },
    {
      title: 'Find all roots.', lesson: 3,
      problems: [
        roots(R`2x^4 - 11x^2 + 9 = 0`, '2*x**4 - 11*x**2 + 9', ['3*sqrt(2)/2', '-3*sqrt(2)/2', '1', '-1'], [
          R`**Quadratic form:** let $u = x^2$. Then $2u^2 - 11u + 9 = 0$.`,
          R`**Factor:** $(2u - 9)(u - 1) = 0$, so $u = \dfrac92$ or $u = 1$.`,
          R`**Back to x:** $x^2 = \dfrac92 \Rightarrow x = \pm\sqrt{\dfrac92} = \pm\dfrac{3}{\sqrt2} = \pm\dfrac{3\sqrt2}{2}$ (rationalize).`,
          R`$x^2 = 1 \Rightarrow x = \pm1$. A degree-4 equation has 4 roots, and here we found all 4.`,
        ], R`\left\{\dfrac{3\sqrt2}{2},\ -\dfrac{3\sqrt2}{2},\ 1,\ -1\right\}`),
        roots(R`3x^4 + 7x^2 - 20 = 0`, '3*x**4 + 7*x**2 - 20', ['2*I', '-2*I', 'sqrt(15)/3', '-sqrt(15)/3'], [
          R`**Quadratic form:** let $u = x^2$. Then $3u^2 + 7u - 20 = 0$.`,
          R`**Factor:** $(3u - 5)(u + 4) = 0$, so $u = \dfrac53$ or $u = -4$.`,
          R`$x^2 = -4 \Rightarrow x = \pm\sqrt{-4} = \pm2i$.`,
          R`$x^2 = \dfrac53 \Rightarrow x = \pm\dfrac{\sqrt5}{\sqrt3} = \pm\dfrac{\sqrt{15}}{3}$ (rationalize).`,
        ], R`\left\{2i,\ -2i,\ \dfrac{\sqrt{15}}{3},\ -\dfrac{\sqrt{15}}{3}\right\}`),
        roots(R`x^6 - 64 = 0`, 'x**6 - 64', ['2', '-1 + I*sqrt(3)', '-1 - I*sqrt(3)', '-2', '1 + I*sqrt(3)', '1 - I*sqrt(3)'], [
          R`**Difference of squares first:** $x^6 - 64 = \left(x^3\right)^2 - 8^2 = \left(x^3 - 8\right)\left(x^3 + 8\right)$.`,
          R`**Difference and sum of cubes:** $x^3 - 8 = (x - 2)\left(x^2 + 2x + 4\right)$ and $x^3 + 8 = (x + 2)\left(x^2 - 2x + 4\right)$.`,
          R`**Real roots:** $x = 2$ and $x = -2$.`,
          R`**Quadratic formula on each trinomial:** $x^2 + 2x + 4 = 0 \Rightarrow x = \dfrac{-2 \pm \sqrt{4 - 16}}{2} = \dfrac{-2 \pm 2i\sqrt3}{2} = -1 \pm i\sqrt3$, and $x^2 - 2x + 4 = 0 \Rightarrow x = 1 \pm i\sqrt3$.`,
          R`Six roots for a degree-6 equation.`,
        ], R`\left\{2,\ -1 + i\sqrt3,\ -1 - i\sqrt3,\ -2,\ 1 + i\sqrt3,\ 1 - i\sqrt3\right\}`),
        roots(R`x^4 - 64x = 0`, 'x**4 - 64*x', ['0', '4', '-2 + 2*I*sqrt(3)', '-2 - 2*I*sqrt(3)'], [
          R`**GCF first:** $x\left(x^3 - 64\right) = 0$, so $x = 0$ is a root. (Don't divide by $x$, or you lose it!)`,
          R`**Difference of cubes:** $x^3 - 64 = (x - 4)\left(x^2 + 4x + 16\right)$, so $x = 4$.`,
          R`**Quadratic formula:** $x = \dfrac{-4 \pm \sqrt{16 - 64}}{2} = \dfrac{-4 \pm \sqrt{-48}}{2} = \dfrac{-4 \pm 4i\sqrt3}{2} = -2 \pm 2i\sqrt3$.`,
        ], R`\left\{0,\ 4,\ -2 + 2i\sqrt3,\ -2 - 2i\sqrt3\right\}`),
      ],
    },
  ],
}
