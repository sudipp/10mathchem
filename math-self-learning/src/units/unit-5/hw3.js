// Unit 5 HW #3: Multiplying & Dividing Radicals (rational exponents, products, FOIL,
// rationalizing monomial and binomial denominators). Kuta assumes every variable is
// positive, so checks use `positive: true`; real_root(x, 3) is the real cube root.
const R = String.raw

const rad = (prompt, expr, result, steps, answer) => ({ type: 'steps', prompt, steps, answer, check: { expr, result, positive: true } })

export default {
  id: 'hw3', title: 'HW #3', name: 'Multiplying & Dividing Radicals', due: '', lesson: 4,
  intro: 'Assume every variable is positive. Problems 1–4 and 23–32 use rational exponents; 5–18 multiply and divide radicals; 9–12 and 19–22 use FOIL and conjugates.',
  sections: [
    {
      title: 'Simplify (rational exponents).', lesson: 3,
      problems: [
        rad(R`\left(64p^4\right)^{-\frac12}`, '(64*p**4)**(-Rational(1,2))', '1/(8*p**2)', [
          R`**Negative exponent means flip:** $\left(64p^4\right)^{-\frac12} = \dfrac{1}{\left(64p^4\right)^{\frac12}}$.`,
          R`**The $\tfrac12$ power is a square root:** $\sqrt{64} = 8$ and $\left(p^4\right)^{\frac12} = p^{2}$.`,
          R`So the answer is $\dfrac{1}{8p^2}$.`,
        ], R`\dfrac{1}{8p^2}`),
        rad(R`\left(9x^6\right)^{\frac32}`, '(9*x**6)**Rational(3,2)', '27*x**9', [
          R`**Root first, then power:** the denominator 2 means square root, the numerator 3 means cube.`,
          R`$9^{\frac32} = \left(\sqrt9\right)^3 = 3^3 = 27$.`,
          R`**Multiply the exponents:** $\left(x^6\right)^{\frac32} = x^{6 \cdot \frac32} = x^9$.`,
        ], R`27x^9`),
        rad(R`\left(216n^3\right)^{\frac23}`, '(216*n**3)**Rational(2,3)', '36*n**2', [
          R`**Cube root, then square:** $216^{\frac23} = \left(\sqrt[3]{216}\right)^2 = 6^2 = 36$.`,
          R`$\left(n^3\right)^{\frac23} = n^{3 \cdot \frac23} = n^2$.`,
        ], R`36n^2`),
        rad(R`\left(1000000n^6\right)^{\frac56}`, '(1000000*n**6)**Rational(5,6)', '100000*n**5', [
          R`**Sixth root, then fifth power:** $1000000 = 10^6$, so $\sqrt[6]{1000000} = 10$ and $10^5 = 100000$.`,
          R`$\left(n^6\right)^{\frac56} = n^{6 \cdot \frac56} = n^5$.`,
        ], R`100000n^5`),
      ],
    },
    {
      title: 'Simplify (multiplying radicals).', lesson: 1,
      problems: [
        rad(R`\sqrt[3]{-20} \cdot 4\sqrt[3]{-25}`, 'real_root(-20, 3)*4*real_root(-25, 3)', '20*real_root(4, 3)', [
          R`**Same index, so multiply inside by inside:** $4\sqrt[3]{(-20)(-25)} = 4\sqrt[3]{500}$.`,
          R`**Find the biggest perfect cube in 500:** $500 = 125 \cdot 4$, and $\sqrt[3]{125} = 5$.`,
          R`$4 \cdot 5\sqrt[3]{4} = 20\sqrt[3]{4}$.`,
        ], R`20\sqrt[3]{4}`),
        rad(R`4\sqrt[4]{18} \cdot 2\sqrt[4]{18}`, '4*18**Rational(1,4)*2*18**Rational(1,4)', '24*4**Rational(1,4)', [
          R`**Outside times outside, inside times inside:** $8\sqrt[4]{18 \cdot 18} = 8\sqrt[4]{324}$.`,
          R`**Find the biggest perfect fourth power in 324:** $324 = 81 \cdot 4$, and $\sqrt[4]{81} = 3$.`,
          R`$8 \cdot 3\sqrt[4]{4} = 24\sqrt[4]{4}$.`,
        ], R`24\sqrt[4]{4}`),
      ],
    },
    {
      title: 'Simplify (distributing and FOIL).', lesson: 4,
      problems: [
        rad(R`-4\sqrt5\left(5 + \sqrt6\right)`, '-4*sqrt(5)*(5 + sqrt(6))', '-20*sqrt(5) - 4*sqrt(30)', [
          R`**Distribute** $-4\sqrt5$ to both terms: $-4\sqrt5 \cdot 5 + \left(-4\sqrt5\right)\sqrt6$.`,
          R`$= -20\sqrt5 - 4\sqrt{30}$. The radicands differ, so stop here.`,
        ], R`-20\sqrt5 - 4\sqrt{30}`),
        rad(R`\sqrt{5x}\left(3x^2 + \sqrt{3x}\right)`, 'sqrt(5*x)*(3*x**2 + sqrt(3*x))', '3*x**2*sqrt(5*x) + x*sqrt(15)', [
          R`**Distribute:** $3x^2\sqrt{5x} + \sqrt{5x}\sqrt{3x} = 3x^2\sqrt{5x} + \sqrt{15x^2}$.`,
          R`**Pull out the perfect square:** $\sqrt{15x^2} = x\sqrt{15}$.`,
        ], R`3x^2\sqrt{5x} + x\sqrt{15}`),
        rad(R`\left(\sqrt3 - 3\sqrt5\right)\left(\sqrt3 + \sqrt5\right)`, '(sqrt(3) - 3*sqrt(5))*(sqrt(3) + sqrt(5))', '-12 - 2*sqrt(15)', [
          R`**FOIL:** First $\sqrt3 \cdot \sqrt3 = 3$; Outer $\sqrt3 \cdot \sqrt5 = \sqrt{15}$; Inner $-3\sqrt5 \cdot \sqrt3 = -3\sqrt{15}$; Last $-3\sqrt5 \cdot \sqrt5 = -15$.`,
          R`**Combine like terms:** $3 - 15 = -12$ and $\sqrt{15} - 3\sqrt{15} = -2\sqrt{15}$.`,
        ], R`-12 - 2\sqrt{15}`),
        rad(R`\left(\sqrt2 - 2\right)\left(\sqrt{2b} - 4\right)`, '(sqrt(2) - 2)*(sqrt(2*b) - 4)', '2*sqrt(b) - 4*sqrt(2) - 2*sqrt(2*b) + 8', [
          R`**FOIL:** First $\sqrt2 \cdot \sqrt{2b} = \sqrt{4b}$; Outer $\sqrt2 \cdot (-4) = -4\sqrt2$; Inner $-2\sqrt{2b}$; Last $(-2)(-4) = 8$.`,
          R`**Simplify:** $\sqrt{4b} = 2\sqrt b$.`,
          R`No two terms have the same radicand, so the answer has four terms.`,
        ], R`2\sqrt b - 4\sqrt2 - 2\sqrt{2b} + 8`),
        rad(R`\left(-2 + \sqrt{2r}\right)\left(-5 - 5\sqrt2\right)`, '(-2 + sqrt(2*r))*(-5 - 5*sqrt(2))', '10 + 10*sqrt(2) - 5*sqrt(2*r) - 10*sqrt(r)', [
          R`**FOIL:** First $(-2)(-5) = 10$; Outer $(-2)\left(-5\sqrt2\right) = 10\sqrt2$; Inner $-5\sqrt{2r}$; Last $\sqrt{2r}\left(-5\sqrt2\right) = -5\sqrt{4r}$.`,
          R`**Simplify:** $-5\sqrt{4r} = -5 \cdot 2\sqrt r = -10\sqrt r$.`,
        ], R`10 + 10\sqrt2 - 5\sqrt{2r} - 10\sqrt r`),
        rad(R`\left(-2\sqrt2 + \sqrt5\right)\left(-\sqrt2 + \sqrt{5r}\right)`, '(-2*sqrt(2) + sqrt(5))*(-sqrt(2) + sqrt(5*r))', '4 - 2*sqrt(10*r) - sqrt(10) + 5*sqrt(r)', [
          R`**FOIL:** First $\left(-2\sqrt2\right)\left(-\sqrt2\right) = 2 \cdot 2 = 4$; Outer $-2\sqrt{10r}$; Inner $-\sqrt{10}$; Last $\sqrt{25r}$.`,
          R`**Simplify:** $\sqrt{25r} = 5\sqrt r$.`,
        ], R`4 - 2\sqrt{10r} - \sqrt{10} + 5\sqrt r`),
      ],
    },
    {
      title: 'Simplify (rationalizing monomial denominators).', lesson: 2,
      problems: [
        rad(R`\dfrac{\sqrt2}{\sqrt3}`, 'sqrt(2)/sqrt(3)', 'sqrt(6)/3', [
          R`**Rationalize:** multiply top and bottom by $\sqrt3$ (that is multiplying by $1$).`,
          R`$\dfrac{\sqrt2 \cdot \sqrt3}{\sqrt3 \cdot \sqrt3} = \dfrac{\sqrt6}{3}$.`,
        ], R`\dfrac{\sqrt6}{3}`),
        rad(R`-\dfrac{1}{\sqrt3}`, '-1/sqrt(3)', '-sqrt(3)/3', [
          R`**Rationalize:** multiply top and bottom by $\sqrt3$.`,
          R`$-\dfrac{\sqrt3}{3}$.`,
        ], R`-\dfrac{\sqrt3}{3}`),
        rad(R`\dfrac{\sqrt[3]{-5}}{\sqrt[3]{25}}`, 'real_root(-5, 3)/real_root(25, 3)', '-real_root(25, 3)/5', [
          R`**Move the negative out:** an odd root of a negative is negative, so $\sqrt[3]{-5} = -\sqrt[3]{5}$.`,
          R`**Make the bottom a perfect cube:** $25 = 5^2$ needs one more $5$, so multiply top and bottom by $\sqrt[3]{5}$.`,
          R`$-\dfrac{\sqrt[3]{5} \cdot \sqrt[3]{5}}{\sqrt[3]{125}} = -\dfrac{\sqrt[3]{25}}{5}$.`,
        ], R`-\dfrac{\sqrt[3]{25}}{5}`),
        rad(R`\dfrac{\sqrt[3]{3}}{5\sqrt[3]{-9}}`, 'real_root(3, 3)/(5*real_root(-9, 3))', '-real_root(9, 3)/15', [
          R`**Move the negative out:** $\sqrt[3]{-9} = -\sqrt[3]{9}$, so the fraction is $-\dfrac{\sqrt[3]{3}}{5\sqrt[3]{9}}$.`,
          R`**Make the bottom a perfect cube:** $9 = 3^2$ needs one more $3$, so multiply top and bottom by $\sqrt[3]{3}$.`,
          R`$-\dfrac{\sqrt[3]{9}}{5\sqrt[3]{27}} = -\dfrac{\sqrt[3]{9}}{5 \cdot 3} = -\dfrac{\sqrt[3]{9}}{15}$.`,
        ], R`-\dfrac{\sqrt[3]{9}}{15}`),
        rad(R`\dfrac{-1 + \sqrt[3]{2}}{4\sqrt[3]{19}}`, '(-1 + real_root(2, 3))/(4*real_root(19, 3))', '(-real_root(361, 3) + real_root(722, 3))/76', [
          R`**Make the bottom a perfect cube:** $19$ needs two more $19$s, so multiply top and bottom by $\sqrt[3]{19^2} = \sqrt[3]{361}$.`,
          R`**Bottom:** $4\sqrt[3]{19^3} = 4 \cdot 19 = 76$.`,
          R`**Top (distribute):** $-1 \cdot \sqrt[3]{361} + \sqrt[3]{2 \cdot 361} = -\sqrt[3]{361} + \sqrt[3]{722}$.`,
        ], R`\dfrac{-\sqrt[3]{361} + \sqrt[3]{722}}{76}`),
        rad(R`\dfrac{5 + \sqrt5}{5\sqrt7}`, '(5 + sqrt(5))/(5*sqrt(7))', '(5*sqrt(7) + sqrt(35))/35', [
          R`**Rationalize:** multiply top and bottom by $\sqrt7$.`,
          R`**Bottom:** $5\sqrt7 \cdot \sqrt7 = 5 \cdot 7 = 35$.`,
          R`**Top (distribute):** $5\sqrt7 + \sqrt{35}$. Nothing cancels with $35$, because $\sqrt{35}$ has no 5 out front.`,
        ], R`\dfrac{5\sqrt7 + \sqrt{35}}{35}`),
      ],
    },
    {
      title: 'Simplify (binomial denominators: multiply by the conjugate).', lesson: 4,
      problems: [
        rad(R`\dfrac{5}{3 + \sqrt3}`, '5/(3 + sqrt(3))', '(15 - 5*sqrt(3))/6', [
          R`**Multiply top and bottom by the conjugate** $3 - \sqrt3$ (same terms, opposite sign in the middle).`,
          R`**Bottom:** $(3 + \sqrt3)(3 - \sqrt3) = 9 - 3 = 6$ (the middle terms cancel).`,
          R`**Top:** $5(3 - \sqrt3) = 15 - 5\sqrt3$.`,
        ], R`\dfrac{15 - 5\sqrt3}{6}`),
        rad(R`\dfrac{5}{-1 - 5\sqrt3}`, '5/(-1 - 5*sqrt(3))', '(5 - 25*sqrt(3))/74', [
          R`**Multiply top and bottom by the conjugate** $-1 + 5\sqrt3$.`,
          R`**Bottom:** $(-1)^2 - \left(5\sqrt3\right)^2 = 1 - 75 = -74$.`,
          R`**Top:** $5(-1 + 5\sqrt3) = -5 + 25\sqrt3$.`,
          R`**Clean up the negative denominator:** $\dfrac{-5 + 25\sqrt3}{-74} = \dfrac{5 - 25\sqrt3}{74}$.`,
        ], R`\dfrac{5 - 25\sqrt3}{74}`),
        rad(R`\dfrac{-3 + 5\sqrt2}{4 + \sqrt2}`, '(-3 + 5*sqrt(2))/(4 + sqrt(2))', '(-22 + 23*sqrt(2))/14', [
          R`**Multiply top and bottom by the conjugate** $4 - \sqrt2$.`,
          R`**Bottom:** $16 - 2 = 14$.`,
          R`**Top (FOIL):** $(-3)(4) + (-3)\left(-\sqrt2\right) + 5\sqrt2 \cdot 4 + 5\sqrt2\left(-\sqrt2\right) = -12 + 3\sqrt2 + 20\sqrt2 - 10$.`,
          R`**Combine like terms:** $-22 + 23\sqrt2$, so the answer is $\dfrac{-22 + 23\sqrt2}{14}$.`,
        ], R`\dfrac{-22 + 23\sqrt2}{14}`),
        rad(R`\dfrac{-5 - 2\sqrt5}{2 + \sqrt3}`, '(-5 - 2*sqrt(5))/(2 + sqrt(3))', '-10 + 5*sqrt(3) - 4*sqrt(5) + 2*sqrt(15)', [
          R`**Multiply top and bottom by the conjugate** $2 - \sqrt3$.`,
          R`**Bottom:** $4 - 3 = 1$, so there is no fraction left.`,
          R`**Top (FOIL):** $(-5)(2) + (-5)\left(-\sqrt3\right) + \left(-2\sqrt5\right)(2) + \left(-2\sqrt5\right)\left(-\sqrt3\right) = -10 + 5\sqrt3 - 4\sqrt5 + 2\sqrt{15}$.`,
        ], R`-10 + 5\sqrt3 - 4\sqrt5 + 2\sqrt{15}`),
      ],
    },
    {
      title: 'Simplify. Your answer should contain only positive exponents with no fractional exponents in the denominator.', lesson: 3,
      problems: [
        rad(R`m^{\frac32}n^{-\frac13} \cdot 2n \cdot 4m^{\frac74}n^{\frac32}`, 'm**Rational(3,2)*n**(-Rational(1,3))*2*n*4*m**Rational(7,4)*n**Rational(3,2)', '8*n**Rational(13,6)*m**Rational(13,4)', [
          R`**Multiply the numbers:** $2 \cdot 4 = 8$.`,
          R`**Same base, add exponents:** $m^{\frac32 + \frac74} = m^{\frac64 + \frac74} = m^{\frac{13}{4}}$.`,
          R`$n^{-\frac13 + 1 + \frac32} = n^{-\frac26 + \frac66 + \frac96} = n^{\frac{13}{6}}$.`,
        ], R`8n^{\frac{13}{6}}m^{\frac{13}{4}}`),
        rad(R`3u^{-\frac14} \cdot 3vu^{-\frac32}`, '3*u**(-Rational(1,4))*3*v*u**(-Rational(3,2))', '9*v*u**Rational(1,4)/u**2', [
          R`**Multiply numbers, add exponents:** $9v\,u^{-\frac14 - \frac32} = 9v\,u^{-\frac74}$.`,
          R`**Make the exponent positive:** $u^{-\frac74} = \dfrac{1}{u^{\frac74}}$, but a fractional exponent can't stay in the denominator.`,
          R`**Split off a whole power:** $u^{-\frac74} = u^{\frac14 - 2} = \dfrac{u^{\frac14}}{u^2}$, so the answer is $\dfrac{9vu^{\frac14}}{u^2}$.`,
        ], R`\dfrac{9vu^{\frac14}}{u^2}`),
        rad(R`3x^{\frac32}y^{-\frac32} \cdot 2x^{\frac43}y^{-\frac12} \cdot 3y^{\frac23}`, '3*x**Rational(3,2)*y**(-Rational(3,2))*2*x**Rational(4,3)*y**(-Rational(1,2))*3*y**Rational(2,3)', '18*x**Rational(17,6)*y**Rational(2,3)/y**2', [
          R`**Numbers:** $3 \cdot 2 \cdot 3 = 18$.`,
          R`**$x$:** $x^{\frac32 + \frac43} = x^{\frac96 + \frac86} = x^{\frac{17}{6}}$.`,
          R`**$y$:** $y^{-\frac32 - \frac12 + \frac23} = y^{-2 + \frac23} = y^{-\frac43}$.`,
          R`**No fractional exponent in the denominator:** $y^{-\frac43} = y^{\frac23 - 2} = \dfrac{y^{\frac23}}{y^2}$, so the answer is $\dfrac{18x^{\frac{17}{6}}y^{\frac23}}{y^2}$.`,
        ], R`\dfrac{18x^{\frac{17}{6}}y^{\frac23}}{y^2}`),
        rad(R`3ba^{-\frac13} \cdot 3a^{-1}b^2`, '3*b*a**(-Rational(1,3))*3*a**(-1)*b**2', '9*b**3*a**Rational(2,3)/a**2', [
          R`**Multiply numbers, add exponents:** $9\,b^{1 + 2}a^{-\frac13 - 1} = 9b^3a^{-\frac43}$.`,
          R`**No fractional exponent in the denominator:** $a^{-\frac43} = a^{\frac23 - 2} = \dfrac{a^{\frac23}}{a^2}$.`,
          R`So the answer is $\dfrac{9b^3a^{\frac23}}{a^2}$.`,
        ], R`\dfrac{9b^3a^{\frac23}}{a^2}`),
        rad(R`\left(m^4n^{\frac53}\right)^{-2}`, '(m**4*n**Rational(5,3))**(-2)', 'n**Rational(2,3)/(m**8*n**4)', [
          R`**Power of a power, multiply exponents:** $m^{4 \cdot (-2)}n^{\frac53 \cdot (-2)} = m^{-8}n^{-\frac{10}{3}}$.`,
          R`$m^{-8} = \dfrac{1}{m^8}$.`,
          R`**No fractional exponent in the denominator:** $n^{-\frac{10}{3}} = n^{\frac23 - 4} = \dfrac{n^{\frac23}}{n^4}$, so the answer is $\dfrac{n^{\frac23}}{m^8n^4}$.`,
        ], R`\dfrac{n^{\frac23}}{m^8n^4}`),
        rad(R`\left(u^{-\frac12}v^{-\frac74}\right)^{\frac32}`, '(u**(-Rational(1,2))*v**(-Rational(7,4)))**Rational(3,2)', 'u**Rational(1,4)*v**Rational(3,8)/(u*v**3)', [
          R`**Multiply exponents:** $u^{-\frac12 \cdot \frac32}v^{-\frac74 \cdot \frac32} = u^{-\frac34}v^{-\frac{21}{8}}$.`,
          R`**Split off whole powers:** $u^{-\frac34} = u^{\frac14 - 1} = \dfrac{u^{\frac14}}{u}$ and $v^{-\frac{21}{8}} = v^{\frac38 - 3} = \dfrac{v^{\frac38}}{v^3}$.`,
          R`So the answer is $\dfrac{u^{\frac14}v^{\frac38}}{uv^3}$.`,
        ], R`\dfrac{u^{\frac14}v^{\frac38}}{uv^3}`),
        rad(R`\left(x^{\frac34}y^{\frac74}\right)^2`, '(x**Rational(3,4)*y**Rational(7,4))**2', 'x**Rational(3,2)*y**Rational(7,2)', [
          R`**Multiply exponents:** $x^{\frac34 \cdot 2}y^{\frac74 \cdot 2} = x^{\frac32}y^{\frac72}$.`,
          R`Both exponents are positive and nothing is in a denominator, so we are done.`,
        ], R`x^{\frac32}y^{\frac72}`),
        rad(R`\left(b^{-1}\right)^{\frac74}`, '(b**(-1))**Rational(7,4)', 'b**Rational(1,4)/b**2', [
          R`**Multiply exponents:** $b^{-1 \cdot \frac74} = b^{-\frac74}$.`,
          R`**No fractional exponent in the denominator:** $b^{-\frac74} = b^{\frac14 - 2} = \dfrac{b^{\frac14}}{b^2}$.`,
        ], R`\dfrac{b^{\frac14}}{b^2}`),
        rad(R`\dfrac{y^{\frac12}}{3y^{-\frac12}}`, 'y**Rational(1,2)/(3*y**(-Rational(1,2)))', 'y/3', [
          R`**Dividing, subtract exponents:** $\dfrac{y^{\frac12 - \left(-\frac12\right)}}{3} = \dfrac{y^{1}}{3}$.`,
        ], R`\dfrac{y}{3}`),
        rad(R`\dfrac{3a^2b^{\frac32}}{4a^{-1}}`, '3*a**2*b**Rational(3,2)/(4*a**(-1))', '3*a**3*b**Rational(3,2)/4', [
          R`**Dividing, subtract exponents:** $a^{2 - (-1)} = a^3$.`,
          R`$b^{\frac32}$ stays on top, and $\dfrac34$ stays as is, so the answer is $\dfrac{3a^3b^{\frac32}}{4}$.`,
        ], R`\dfrac{3a^3b^{\frac32}}{4}`),
      ],
    },
  ],
}
