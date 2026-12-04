// Unit 5: Radical Expressions and Functions, plus the Fall Final Exam Review. Lessons, homework, videos, and the day plan.
// Lessons 1–3 are built from HW #1; lessons 4–7 follow the Day 2–5 class notes. Each lesson has a
// narrated video (math-videos/videos/unit-5) plus a Khan Academy video.
import { MathLines } from '../../Visuals.jsx'
import { PlaneGraph } from '../../PlaneGraph.jsx'
import { HOMEWORK } from './homework.js'
import VIDEOS from './videos.json'

const R = String.raw

const LESSONS = [
  {
    title: 'Simplifying radicals', short: 'Simplifying', tag: 'Pull the perfect squares out',
    intro: R`A square root is **simplified** when nothing under the root is a perfect square any more. You pull every perfect square out of the root: numbers and variables both.`,
    points: [
      ['Product property', R`$\sqrt{ab} = \sqrt a \cdot \sqrt b$. So split the number into **(biggest perfect square) × (what is left)**: $\sqrt{80} = \sqrt{16 \cdot 5} = 4\sqrt5$. Perfect squares to know: $4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144$.`],
      ['Even powers', R`Take **half** the exponent out: $\sqrt{x^4} = x^2$, $\sqrt{y^2} = y$, $\sqrt{m^{10}} = m^5$. (In this unit every variable is positive, so you never need $|x|$.)`],
      ['Odd powers', R`Split off **one** copy, which stays inside: $\sqrt{x^3} = \sqrt{x^2 \cdot x} = x\sqrt x$, and $\sqrt{x^5} = x^2\sqrt x$.`],
      ['Check yourself', R`Look under the root: no perfect-square factor (like $4$ or $9$) and no exponent of $2$ or more means you are done.`],
    ],
    steps: [
      R`Simplify $6\sqrt{80x^4y^2}$ (HW #1, problem 1).`,
      R`**Number:** the biggest perfect square that divides $80$ is $16$: $80 = 16 \cdot 5$.`,
      R`**Variables:** $x^4$ and $y^2$ have even exponents, so they come out halved: $x^2$ and $y$.`,
      R`**Pull them out:** $6 \cdot \sqrt{16} \cdot x^2 \cdot y \cdot \sqrt5 = 6 \cdot 4x^2y\sqrt5$.`,
      R`**Multiply the outside:** $24x^2y\sqrt5$. Only the $5$ is left inside, and it has no perfect-square factor ✓.`,
    ],
    visual: step => <MathLines step={step} lines={[R`6\sqrt{80x^4y^2}`, R`6\sqrt{16 \cdot 5 \cdot x^4 \cdot y^2}`, R`\sqrt{x^4} = x^2,\quad \sqrt{y^2} = y`, R`6 \cdot 4x^2y\sqrt5`, R`24x^2y\sqrt5`]} />,
    question: R`Simplify $\sqrt{72x^3}$.`,
    options: [R`$6x\sqrt{2x}$`, R`$36x\sqrt{2x}$`, R`$6x^2\sqrt{2}$`], correct: 0,
    explanation: R`$72 = 36 \cdot 2$, so $\sqrt{36} = 6$ comes out. $x^3 = x^2 \cdot x$, so one $x$ comes out and one stays: $6x\sqrt{2x}$.`,
    video: 'uggD8mwglyc', videoTitle: 'Simplifying square roots',
    more: [['3MijXB91DVo', 'Simplifying square-root expressions'], ['NuccqpiUHrk', 'Simplifying cube roots (two variables)']],
    watch: 'Watch how he hunts for the biggest perfect square first.',
    homework: 'hw1',
  },
  {
    title: 'Multiplying radicals', short: 'Multiplying', tag: 'Outside times outside, inside times inside',
    intro: R`To multiply radicals, multiply the numbers **outside** together and the numbers **inside** together, then simplify the new root.`,
    points: [
      ['The rule', R`$a\sqrt b \cdot c\sqrt d = ac\sqrt{bd}$. For example $2\sqrt5 \cdot \sqrt5 = 2\sqrt{25} = 10$. A root times itself is the number inside: $\sqrt5 \cdot \sqrt5 = 5$.`],
      ['Simplify at the end', R`After multiplying, look for perfect squares again: $\sqrt5 \cdot \sqrt{10} = \sqrt{50} = 5\sqrt2$, and $-5\sqrt{5x^3} \cdot \sqrt{3x^2} = -5\sqrt{15x^5} = -5x^2\sqrt{15x}$.`],
      ['Distribute', R`A radical times a sum works just like $a(b + c)$: multiply it by **each** term. Then simplify each term on its own. Terms combine only if the parts under the root match exactly (like terms).`],
    ],
    steps: [
      R`Simplify $\sqrt{15x}\left(\sqrt{10} + 4\sqrt{3x}\right)$ (HW #1, problem 16).`,
      R`**Distribute** $\sqrt{15x}$ to both terms: $\sqrt{15x}\cdot\sqrt{10} + 4\sqrt{15x}\cdot\sqrt{3x}$.`,
      R`**Multiply inside the roots:** $\sqrt{150x} + 4\sqrt{45x^2}$.`,
      R`**Simplify each:** $150 = 25 \cdot 6$, so $\sqrt{150x} = 5\sqrt{6x}$. And $45x^2 = 9x^2 \cdot 5$, so $4\sqrt{45x^2} = 4 \cdot 3x\sqrt5 = 12x\sqrt5$.`,
      R`**Answer:** $5\sqrt{6x} + 12x\sqrt5$. The roots ($6x$ and $5$) differ, so these are not like terms.`,
    ],
    visual: step => <MathLines step={step} lines={[R`\sqrt{15x}\left(\sqrt{10} + 4\sqrt{3x}\right)`, R`\sqrt{15x}\cdot\sqrt{10} + 4\sqrt{15x}\cdot\sqrt{3x}`, R`\sqrt{150x} + 4\sqrt{45x^2}`, R`5\sqrt{6x} + 4 \cdot 3x\sqrt5`, R`5\sqrt{6x} + 12x\sqrt5`]} />,
    question: R`Simplify $3\sqrt2 \cdot 4\sqrt6$.`,
    options: [R`$12\sqrt{12}$`, R`$24\sqrt3$`, R`$7\sqrt8$`], correct: 1,
    explanation: R`Outside: $3 \cdot 4 = 12$. Inside: $2 \cdot 6 = 12$, and $\sqrt{12} = 2\sqrt3$. So $12 \cdot 2\sqrt3 = 24\sqrt3$. ($12\sqrt{12}$ is right but not simplified.)`,
    video: 'sBvRJUwXJPo', videoTitle: 'Multiply and simplify a radical expression',
    more: [['yAH3722GrP8', 'Multiplying binomials with radicals']],
    watch: 'Notice that he simplifies the root at the very end.',
    homework: 'hw1',
  },
  {
    title: 'Dividing radicals and rationalizing', short: 'Dividing', tag: 'No roots left in the denominator',
    intro: R`To divide radicals, put everything under **one** root and simplify the fraction. A simplified answer never has a square root in the denominator, so you **rationalize** it away.`,
    points: [
      ['Quotient property', R`$\dfrac{\sqrt a}{\sqrt b} = \sqrt{\dfrac ab}$. Reduce the fraction inside first: $\dfrac{5\sqrt{20}}{\sqrt{125}} = 5\sqrt{\dfrac{20}{125}} = 5\sqrt{\dfrac{4}{25}} = 5 \cdot \dfrac25 = 2$.`],
      ['Rationalize', R`If a root is left on the bottom, multiply the top **and** bottom by that root (this is multiplying by $1$): $\dfrac{5}{\sqrt3} \cdot \dfrac{\sqrt3}{\sqrt3} = \dfrac{5\sqrt3}{3}$, because $\sqrt3 \cdot \sqrt3 = 3$.`],
      ['With variables', R`Cancel variables inside the single root first, then rationalize: $\sqrt{\dfrac{4y}{5}} = \dfrac{2\sqrt y}{\sqrt5} = \dfrac{2\sqrt{5y}}{5}$.`],
    ],
    steps: [
      R`Simplify $\dfrac{\sqrt{16x^3y^2}}{\sqrt{20x^3y}}$ (HW #1, problem 22).`,
      R`**One root:** $\sqrt{\dfrac{16x^3y^2}{20x^3y}}$.`,
      R`**Reduce inside:** $\dfrac{16}{20} = \dfrac45$; $x^3$ cancels; $\dfrac{y^2}{y} = y$. So it is $\sqrt{\dfrac{4y}{5}} = \dfrac{2\sqrt y}{\sqrt5}$.`,
      R`**Rationalize:** multiply top and bottom by $\sqrt5$: $\dfrac{2\sqrt y \cdot \sqrt5}{\sqrt5 \cdot \sqrt5} = \dfrac{2\sqrt{5y}}{5}$.`,
      R`**Answer:** $\dfrac{2\sqrt{5y}}{5}$. There is no root in the denominator ✓.`,
    ],
    visual: step => <MathLines step={step} lines={[R`\dfrac{\sqrt{16x^3y^2}}{\sqrt{20x^3y}}`, R`\sqrt{\dfrac{16x^3y^2}{20x^3y}}`, R`\sqrt{\dfrac{4y}{5}} = \dfrac{2\sqrt y}{\sqrt5}`, R`\dfrac{2\sqrt y}{\sqrt5}\cdot\dfrac{\sqrt5}{\sqrt5}`, R`\dfrac{2\sqrt{5y}}{5}`]} />,
    question: R`Rationalize $\dfrac{6}{\sqrt2}$.`,
    options: [R`$3\sqrt2$`, R`$6\sqrt2$`, R`$\dfrac{\sqrt6}{2}$`], correct: 0,
    explanation: R`$\dfrac{6}{\sqrt2}\cdot\dfrac{\sqrt2}{\sqrt2} = \dfrac{6\sqrt2}{2} = 3\sqrt2$.`,
    video: 'gY5TvlHg4Vk', videoTitle: 'How to rationalize a denominator',
    watch: 'See why multiplying by √3 / √3 does not change the value.',
    homework: 'hw1',
  },
  {
    title: 'Rational exponents and nth roots', short: 'Rational exponents', tag: 'Power over root',
    intro: R`A root is just an exponent that is a fraction. $\sqrt[n]{a} = a^{1/n}$, so every exponent rule you already know works for roots too. The index $n$ tells you which root: $\sqrt{\phantom{a}}$ is $n = 2$, $\sqrt[3]{\phantom{a}}$ is $n = 3$.`,
    points: [
      ['Power over root', R`$a^{m/n} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m$: the **top** is the power, the **bottom** is the root. $4^{3/2} = (\sqrt4)^3 = 2^3 = 8$ and $\sqrt[5]{x^4} = x^{4/5}$. Take the root first when you can; the numbers stay small.`],
      ['Same exponent rules', R`$a^m a^n = a^{m+n}$, $(a^m)^n = a^{mn}$, $a^{-m} = \dfrac{1}{a^m}$, $\dfrac{a^m}{a^n} = a^{m-n}$. So $(125k^6)^{1/3} = 125^{1/3}k^{6/3} = 5k^2$, and $(81n^8)^{-1/2} = \dfrac{1}{9n^4}$.`],
      ['Even roots and absolute value', R`An **even** root is never negative, so $\sqrt[n]{a^n} = |a|$ when $n$ is even: $\sqrt{9x^{10}} = 3|x^5|$. Leave the bars off when the answer can't be negative anyway: $\sqrt[4]{81x^{16}y^4} = 3x^4|y|$. **Odd** roots keep the sign: $\sqrt[3]{-1000a^3b^3} = -10ab$.`],
      ['Adding radicals', R`Only **like radicals** combine: same index **and** same thing inside. $8\sqrt x - 3\sqrt x = 5\sqrt x$, but $\sqrt[3]6 - \sqrt6$ can't be combined. Simplify first, because hidden like terms appear: $2\sqrt[4]{6x^5} + x\sqrt[4]{6x} = 2x\sqrt[4]{6x} + x\sqrt[4]{6x} = 3x\sqrt[4]{6x}$.`],
    ],
    steps: [
      R`Simplify $\dfrac{\sqrt[3]{192x^8}}{\sqrt[3]{3x}}$ (Day 2, Example 3F).`,
      R`**One root:** both are cube roots, so put the fraction under one: $\sqrt[3]{\dfrac{192x^8}{3x}}$.`,
      R`**Reduce inside:** $192 \div 3 = 64$ and $x^8 \div x = x^7$, so it is $\sqrt[3]{64x^7}$.`,
      R`**Pull out perfect cubes:** $64 = 4^3$ and $x^7 = x^6 \cdot x = (x^2)^3 \cdot x$. So $4x^2$ comes out and $x$ stays in.`,
      R`**Answer:** $4x^2\sqrt[3]{x}$. A cube root can be of anything, so no absolute value is needed ✓.`,
    ],
    visual: step => <MathLines step={step} lines={[R`\dfrac{\sqrt[3]{192x^8}}{\sqrt[3]{3x}}`, R`\sqrt[3]{\dfrac{192x^8}{3x}}`, R`\sqrt[3]{64x^7}`, R`\sqrt[3]{4^3 \cdot (x^2)^3 \cdot x}`, R`4x^2\sqrt[3]{x}`]} />,
    question: R`Evaluate $8^{2/3}$.`,
    options: [R`$\dfrac{16}{3}$`, R`$4$`, R`$64$`], correct: 1,
    explanation: R`Root first: $\sqrt[3]8 = 2$. Then the power: $2^2 = 4$. (The exponent $\tfrac23$ does **not** mean multiply by $\tfrac23$.)`,
    video: 'jO4wOQQiVZg', videoTitle: 'Radical equivalent to rational exponents',
    more: [['S34NM0Po0eA', 'Fractional exponents with numerators other than 1'], ['iX7ivCww2ws', 'Radical expressions with higher roots'], ['egNq4tSfi1I', 'Adding and simplifying radicals']],
    watch: 'Notice how he turns the bottom of the fraction into the root.',
    homework: 'hw2',
  },
  {
    title: 'FOIL, conjugates and binomial denominators', short: 'Conjugates', tag: 'Flip the sign in the middle',
    intro: R`Radicals multiply like any binomials: FOIL, then simplify. A **conjugate** is the same binomial with the middle sign flipped. Multiplying by it makes the radical disappear, which is how you rationalize a denominator like $4 + \sqrt3$.`,
    points: [
      ['FOIL', R`$(2 + 4\sqrt3)(1 - 5\sqrt3) = 2 - 10\sqrt3 + 4\sqrt3 - 20 \cdot 3 = -58 - 6\sqrt3$. Remember $\sqrt3 \cdot \sqrt3 = 3$, and combine only like radicals.`],
      ['Squaring', R`$(\sqrt2 - \sqrt3)^2 = (\sqrt2 - \sqrt3)(\sqrt2 - \sqrt3) = 2 - 2\sqrt6 + 3 = 5 - 2\sqrt6$. It is **not** $2 - 3$: the middle terms don't disappear.`],
      ['Conjugates', R`The conjugate of $a + \sqrt b$ is $a - \sqrt b$. Their product is a difference of squares, $a^2 - b$, with **no radical**: $(3 + \sqrt7)(3 - \sqrt7) = 9 - 7 = 2$. This is the same trick you used with complex numbers: $\dfrac{3}{2 - i}\cdot\dfrac{2 + i}{2 + i}$.`],
      ['Binomial denominators', R`Multiply the top **and** bottom by the conjugate of the denominator. The bottom becomes a whole number; FOIL the top, then reduce if every term shares a factor.`],
    ],
    steps: [
      R`Rationalize $\dfrac{2 - \sqrt3}{4 + \sqrt3}$ (Day 3, Example 3A).`,
      R`**Conjugate of the bottom:** $4 - \sqrt3$. Multiply top and bottom by it (that's multiplying by $1$).`,
      R`**Bottom:** $(4 + \sqrt3)(4 - \sqrt3) = 16 - 3 = 13$. No radical left ✓.`,
      R`**Top (FOIL):** $(2 - \sqrt3)(4 - \sqrt3) = 8 - 2\sqrt3 - 4\sqrt3 + 3 = 11 - 6\sqrt3$.`,
      R`**Answer:** $\dfrac{11 - 6\sqrt3}{13}$. Nothing divides $11$, $6$ and $13$, so it's fully simplified.`,
    ],
    visual: step => <MathLines step={step} lines={[R`\dfrac{2 - \sqrt3}{4 + \sqrt3}`, R`\dfrac{2 - \sqrt3}{4 + \sqrt3}\cdot\dfrac{4 - \sqrt3}{4 - \sqrt3}`, R`\text{bottom: } 16 - 3 = 13`, R`\text{top: } 8 - 2\sqrt3 - 4\sqrt3 + 3 = 11 - 6\sqrt3`, R`\dfrac{11 - 6\sqrt3}{13}`]} />,
    question: R`Rationalize $\dfrac{1}{\sqrt5 - 2}$.`,
    options: [R`$\sqrt5 - 2$`, R`$\dfrac{\sqrt5 + 2}{3}$`, R`$\sqrt5 + 2$`], correct: 2,
    explanation: R`Multiply by $\dfrac{\sqrt5 + 2}{\sqrt5 + 2}$. The bottom is $5 - 4 = 1$, so the answer is just $\sqrt5 + 2$.`,
    video: 'yAH3722GrP8', videoTitle: 'Multiplying binomials with radicals',
    more: [['ENIUcjdPO54', 'Rationalizing denominators with conjugates'], ['Z3db5itCIiQ', 'Rationalizing denominators of expressions']],
    watch: 'Watch the middle terms cancel when he multiplies by the conjugate.',
    homework: 'hw3',
  },
  {
    title: 'Solving radical equations', short: 'Radical equations', tag: 'Isolate, power up, check',
    intro: R`A **radical equation** has a variable under a root or in a rational exponent. Undo the root by raising both sides to a power. But powering both sides can add fake answers, so you **always check** in the original equation.`,
    points: [
      ['Five steps', R`**1.** Isolate the radical (or the power). **2.** Raise both sides to the matching power: square a $\sqrt{\phantom{a}}$, cube a $\sqrt[3]{\phantom{a}}$, use $\tfrac nm$ for $x^{m/n}$. **3.** Solve. **4.** Simplify. **5.** Check every answer in the original.`],
      ['Examples', R`$\sqrt{2x + 8} - 4 = 6 \Rightarrow \sqrt{2x + 8} = 10 \Rightarrow 2x + 8 = 100 \Rightarrow x = 46$. Cube roots can equal negatives: $\sqrt[3]{3x - 4} = -4 \Rightarrow 3x - 4 = -64 \Rightarrow x = -20$.`],
      ['Rational exponents', R`$3x^{4/3} = 243 \Rightarrow x^{4/3} = 81 \Rightarrow (\sqrt[3]x)^4 = 81 \Rightarrow \sqrt[3]x = \pm3 \Rightarrow x = \pm27$. When the top of the exponent is **even**, keep the $\pm$; both answers check. (Some answer keys list only the positive one, so ask your teacher which they want.)`],
      ['Extraneous solutions', R`An answer that comes out of the algebra but fails the check is **extraneous**. $\sqrt x = -1$ squares to $x = 1$, but $\sqrt1 = 1 \ne -1$: no solution. (A square root is never negative.) With two radicals, put one on each side first: $\sqrt{4x + 28} = 3\sqrt{2x} \Rightarrow 4x + 28 = 18x \Rightarrow x = 2$.`],
    ],
    steps: [
      R`Solve $x + 2 = \sqrt{2x + 28}$ (Day 4, Example 8).`,
      R`**The radical is already alone.** Square both sides: $(x + 2)^2 = 2x + 28$, so $x^2 + 4x + 4 = 2x + 28$.`,
      R`**Solve the quadratic:** $x^2 + 2x - 24 = 0$, so $(x + 6)(x - 4) = 0$ and $x = -6$ or $x = 4$.`,
      R`**Check $x = 4$:** $4 + 2 = 6$ and $\sqrt{8 + 28} = \sqrt{36} = 6$ ✓. **Check $x = -6$:** $-6 + 2 = -4$ but $\sqrt{-12 + 28} = \sqrt{16} = 4$ ✗, so $-6$ is extraneous.`,
      R`**Answer:** $x = 4$ only.`,
    ],
    visual: step => <MathLines step={step} lines={[R`x + 2 = \sqrt{2x + 28}`, R`(x + 2)^2 = 2x + 28`, R`x^2 + 2x - 24 = 0 \Rightarrow x = -6,\ 4`, R`x = 4:\ 6 = 6\ \checkmark \qquad x = -6:\ -4 \ne 4\ \times`, R`x = 4`]} />,
    question: R`Solve $\sqrt{x + 3} = x - 3$.`,
    options: [R`$x = 6$`, R`$x = 1$ and $x = 6$`, R`$x = 1$`], correct: 0,
    explanation: R`Squaring gives $x + 3 = x^2 - 6x + 9$, so $x^2 - 7x + 6 = 0$ and $x = 1$ or $6$. Check: $x = 6$ gives $3 = 3$ ✓; $x = 1$ gives $2 = -2$ ✗ (extraneous).`,
    video: 'pFFoAGIEyJc', videoTitle: 'Solving radical equations',
    more: [['711pdW8TbbY', 'Extraneous solutions to radical equations'], ['wt6XqG59t5U', 'Solving square-root equations: two solutions'], ['ibeyn2QGjCM', 'Solving square-root equations: no solution']],
    watch: 'Pay attention to the check at the end: that is where extraneous answers get caught.',
    homework: 'hw4',
  },
  {
    title: 'Graphing square-root and cube-root functions', short: 'Graphing radicals', tag: 'Start at (h, k)',
    intro: R`Square-root and cube-root graphs are transformations of two parent graphs. In $y = a\sqrt{b(x - h)} + k$ and $y = a\sqrt[3]{b(x - h)} + k$, the point $(h, k)$ is where the graph **starts** (square root) or its **center** (cube root).`,
    points: [
      ['Parent graphs', R`$y = \sqrt x$ starts at $(0, 0)$ and goes through $(1, 1), (4, 2), (9, 3)$; domain $x \ge 0$, range $y \ge 0$. $y = \sqrt[3]x$ goes through $(-8, -2), (-1, -1), (0, 0), (1, 1), (8, 2)$; domain and range are **all real numbers**.`],
      ['a and b', R`$a$ stretches **vertically** ($|a| > 1$) or shrinks ($|a| < 1$); $a < 0$ reflects over the **x-axis**. $b$ shrinks **horizontally** by $\tfrac1{|b|}$; $b < 0$ reflects over the **y-axis**. Factor $b$ out first: $\sqrt{2x - 2} = \sqrt{2(x - 1)}$.`],
      ['h and k', R`$h$ shifts **right** (the sign inside flips: $\sqrt{x + 2}$ moves left $2$), and $k$ shifts **up**. So $y = \sqrt{x + 2} - 4$ starts at $(-2, -4)$.`],
      ['Intercepts, domain, range', R`x-intercept: set $y = 0$ and solve. y-intercept: put $x = 0$ (only if $0$ is in the domain). For a square root with $a > 0$, $b > 0$: domain $x \ge h$, range $y \ge k$. A cube root's domain and range are always all reals.`],
    ],
    steps: [
      R`Graph $y = \sqrt{2x - 2} + 3$ and find the intercepts, domain and range (Day 5, Example 3).`,
      R`**Factor out $b$:** $y = \sqrt{2(x - 1)} + 3$, so $a = 1$, $b = 2$, $h = 1$, $k = 3$. The parent $\sqrt x$ (dashed) shrinks horizontally by $\tfrac12$.`,
      R`**Start point** $(h, k) = (1, 3)$.`,
      R`**More points:** $x = 1.5$ gives $\sqrt1 + 3 = 4$, and $x = 3$ gives $\sqrt4 + 3 = 5$. Draw the curve from $(1, 3)$ through $(1.5, 4)$ and $(3, 5)$.`,
      R`**Domain** $x \ge 1$, **range** $y \ge 3$. No x-intercept (the graph stays at or above $y = 3$) and no y-intercept ($x = 0$ is not in the domain).`,
    ],
    visual: step => <PlaneGraph window={[-2, 8, -2, 8]} items={[
      { kind: 'fn', f: Math.sqrt, from: 0, dashed: true, alt: true },
      ...(step >= 3 ? [{ kind: 'fn', f: x => Math.sqrt(2 * x - 2) + 3, from: 1 }] : []),
      ...(step >= 2 ? [{ kind: 'dots', pts: [[1, 3]], style: 'vertex', labels: true }] : []),
      ...(step >= 3 ? [{ kind: 'dots', pts: [[1.5, 4], [3, 5]], style: 'key', labels: true }] : []),
    ]} legend={[['parent y = √x', 'alt'], ...(step >= 3 ? [['y = √(2x − 2) + 3', '']] : [])]} />,
    question: R`What is the domain of $y = -\sqrt{x + 5} + 1$?`,
    options: [R`$x \ge -5$`, R`$x \ge 5$`, R`$x \le 1$`], correct: 0,
    explanation: R`The inside $x + 5$ can't be negative, so $x \ge -5$. (The minus sign in front flips the graph down, which changes the **range** to $y \le 1$, not the domain.)`,
    video: 'outcfkh69U0', videoTitle: 'Graphs of square-root functions',
    more: [['t5ry2rasWvI', 'Flipping and shifting radical functions'], ['PI6IV7K3DbM', 'Graphing square and cube root functions']],
    watch: 'See how each change to the equation moves the starting point.',
    homework: 'hw5',
  },
]
const HW_FOR = { 0: 'hw1', 1: 'hw1', 2: 'hw1', 3: 'hw2', 4: 'hw3', 5: 'hw4', 6: 'hw5' }

// Bookshelf in learning order (Khan Academy).
const SHELF = [
  [['uggD8mwglyc', 'Simplifying square roots'], ['3MijXB91DVo', 'Simplifying square-root expressions'], ['NuccqpiUHrk', 'Simplifying cube roots (two variables)']],
  [['sBvRJUwXJPo', 'Multiply and simplify a radical expression'], ['yAH3722GrP8', 'Multiplying binomials with radicals']],
  [['gY5TvlHg4Vk', 'How to rationalize a denominator']],
  [['jO4wOQQiVZg', 'Radical equivalent to rational exponents'], ['S34NM0Po0eA', 'Fractional exponents with numerators other than 1'], ['iX7ivCww2ws', 'Radical expressions with higher roots'], ['egNq4tSfi1I', 'Adding and simplifying radicals']],
  [['ENIUcjdPO54', 'Rationalizing denominators with conjugates'], ['Z3db5itCIiQ', 'Rationalizing denominators of expressions']],
  [['pFFoAGIEyJc', 'Solving radical equations'], ['711pdW8TbbY', 'Extraneous solutions to radical equations'], ['wt6XqG59t5U', 'Solving square-root equations: two solutions'], ['ibeyn2QGjCM', 'Solving square-root equations: no solution']],
  [['outcfkh69U0', 'Graphs of square-root functions'], ['t5ry2rasWvI', 'Flipping and shifting radical functions'], ['PI6IV7K3DbM', 'Graphing square and cube root functions']],
]

const unit5 = {
  number: 5,
  slug: 'unit-5',
  title: 'Radical Expressions & Functions',
  short: 'Radicals',
  course: 'Accelerated Math II/III',
  summary: 'Simplifying, multiplying, and dividing radicals, rational exponents and nth roots, conjugates and rationalizing denominators, solving radical equations (and spotting extraneous solutions), and graphing square-root and cube-root functions, plus the full Fall Final Exam Review (linear equations, conics, polynomials, quadratics, and complex numbers).',
  hero: { title: 'Pull out the squares.', em: 'Keep the rest inside.', text: 'Simplify radicals, use rational exponents, solve radical equations, and graph root functions.', sub: 'Then review the whole fall semester for the final.', side: 'A ROOT IS JUST A FRACTION EXPONENT.' },
  path: { title: 'From roots to', em: 'root functions.' },
  lessons: LESSONS,
  homework: HOMEWORK,
  hwFor: HW_FOR,
  shelf: SHELF,
  videoIds: ['01-simplifying-radicals', '02-multiplying-radicals', '03-dividing-rationalizing', '04-rational-exponents', '05-conjugates', '06-radical-equations', '07-graphing-radicals'],
  videos: VIDEOS,
  dayPlan: {
    title: 'Radicals in three sessions, then the final',
    sessions: [
      { name: 'Session 1', title: 'Simplify, multiply, divide', lessons: [0, 1, 2], hw: ['hw1'] },
      { name: 'Session 2', title: 'Rational exponents and conjugates', lessons: [3, 4], hw: ['hw2', 'hw3'] },
      { name: 'Session 3', title: 'Radical equations and graphs', lessons: [5, 6], hw: ['hw4', 'hw5', 'hw6'] },
      { name: 'Session 4', title: 'Fall final review: lines, conics, polynomials', lessons: [], hw: ['rev1'] },
      { name: 'Session 5', title: 'Fall final review: quadratics and complex numbers', lessons: [], hw: ['rev2'] },
    ],
  },
}
export default unit5
