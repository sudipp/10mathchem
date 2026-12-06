// HW #6: more graphing of square-root and cube-root functions (Day 5), then simplifying radicals (Days 1 and 3).
// Every key point and intercept is an exact string that sympy checks on the curve
// (verify_sympy.py `points` check); the graph plots each point at (x, f(x)).
const R = String.raw
const rad = (prompt, expr, result, steps, answer) => ({ type: 'steps', prompt, steps, answer, check: { expr, result, positive: true } })
const num = s => String(s).split('/').map(Number).reduce((p, q) => p / q)
const ALL = R`\{\text{All real numbers.}\}`
const PARENT = {
  sqrt: { tex: R`y = \sqrt x`, pts: R`$(0, 0)$, $(1, 1)$, $(4, 2)$`, form: R`y = a\sqrt{b(x - h)} + k`, f: Math.sqrt, legend: 'parent y = √x' },
  cbrt: { tex: R`y = \sqrt[3]x`, pts: R`$(-1, -1)$, $(0, 0)$, $(1, 1)$`, form: R`y = a\sqrt[3]{b(x - h)} + k`, f: Math.cbrt, legend: 'parent y = ∛x' },
}

// g: kind ('sqrt' | 'cbrt'), a, b, h, k (numbers); match, moves, more, xText, yText (step text);
// pts: [[x, y, where?]] exact strings (where: 'below' puts the label under the dot, 'none' hides it);
// xint: [x, where?] or null; yint: [y, where?] or null; dom, ran (LaTeX, default all reals);
// expr (sympy), result (optional simpler equivalent form); summary (LaTeX line for the answer); parent (show it in the answer).
const graph = (prompt, g) => {
  const sq = g.kind === 'sqrt', P = PARENT[g.kind]
  const { a, b = 1, h, k } = g
  const f = x => a * P.f(b * (x - h)) + k
  const dom = g.dom ?? ALL, ran = g.ran ?? ALL
  const start = [String(h), String(k), g.start]
  const ints = [...(g.xint ? [[g.xint[0], '0', g.xint[1]]] : []), ...(g.yint ? [['0', g.yint[0], g.yint[1]]] : [])]
  const seen = new Set()
  const at = list => list.map(([x, , w]) => { const X = num(x); return [X, f(X), w] }).filter(([x, y]) => {
    const key = `${x.toFixed(6)},${y.toFixed(6)}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
  const [S, K, I] = [at([start]), at(g.pts), at(ints)]
  const dots = (pts, style) => [
    { kind: 'dots', pts: pts.filter(p => p[2] !== 'none').map(([x, y, w]) => w ? [x, y, w] : [x, y]), style, labels: true },
    { kind: 'dots', pts: pts.filter(p => p[2] === 'none').map(([x, y]) => [x, y]), style },
  ]
  const shape = sq
    ? R`The graph starts at $x = ${h}$ and goes **right**, so the domain is $${dom}$. It starts at $y = ${k}$ and goes **${a > 0 ? 'up' : 'down'}** (${a > 0 ? R`$a > 0$` : R`$a < 0$ flips it down`}), so the range is $${ran}$.`
    : R`A cube root accepts every input (even negatives) and gives every output, so the domain and the range are both $${ALL}$.`
  return {
    type: 'steps', prompt,
    steps: [
      R`**Parent function:** $${P.tex}$, through ${P.pts}. Match $${P.form}$: ${g.match}`,
      R`**Transformations:** ${g.moves}`,
      R`**${sq ? 'Starting point' : 'Center (inflection point)'}:** $(h, k) = (${h}, ${k})$. **More points:** ${g.more}`,
      R`**x-intercept** (set $y = 0$): ${g.xText} **y-intercept** (set $x = 0$): ${g.yText}`,
      R`**Domain and range:** ${shape}`,
    ],
    answer: R`\begin{gathered}${g.summary ? R`${g.summary} \\ ` : ''}${g.parent ? R`\text{Parent: } ${P.tex} \\ ` : ''}\text{Domain: } ${dom} \\ \text{Range: } ${ran}\end{gathered}`,
    check: { expr: g.expr, points: [start, ...g.pts, ...ints].map(([x, y]) => [x, y]), ...(g.result ? { result: g.result } : {}) },
    plane: {
      window: [-8, 8, -8, 8],
      label: `Graph of ${g.legend}`,
      legend: [[P.legend, 'alt'], [g.legend, '']],
      items: [
        { kind: 'fn', f: P.f, ...(sq ? { from: 0 } : {}), dashed: true, alt: true },
        { kind: 'fn', f, ...(sq ? { from: h } : {}) },
        ...dots(K, 'key'), ...dots(I, 'sol'), ...dots(S, 'vertex'),
      ],
    },
  }
}

export default {
  id: 'hw6', title: 'HW #6', name: 'More Graphing Radical Functions', due: '', lesson: 6,
  intro: 'Problems 1–12: write each function as y = a√(b(x − h)) + k or y = a∛(b(x − h)) + k (factor out b first), then graph from the starting point or center (h, k). The dashed curve is the parent function. Problems 13–22 review simplifying radicals; assume every variable is positive.',
  sections: [
    {
      title: 'State the parent function and the transformation from the parent function. Identify the domain and range of each. Then sketch the graph.', lesson: 6,
      problems: [
        graph(R`y = \frac{3}{4}\sqrt{x + 1} + 4`, {
          kind: 'sqrt', a: 3 / 4, h: -1, k: 4,
          match: R`$a = \tfrac34$, $b = 1$, $h = -1$, $k = 4$.`,
          moves: R`$0 < a < 1$: **vertical shrink** by a factor of $\tfrac34$. Then translate **left 1** and **up 4**.`,
          more: R`$x = 0$: $\tfrac34\sqrt1 + 4 = \tfrac{19}4$. $x = 3$: $\tfrac34\sqrt4 + 4 = \tfrac{11}2$. $x = 8$: $\tfrac34\sqrt9 + 4 = \tfrac{25}4$.`,
          pts: [['0', '19/4'], ['3', '11/2'], ['8', '25/4', 'none']],
          start: 'below',
          xText: R`$\tfrac34\sqrt{x + 1} = -4$ is impossible (a square root is never negative), so there is **no x-intercept**.`,
          xint: null,
          yText: R`$y = \tfrac34\sqrt1 + 4 = \tfrac{19}4$, so $\left(0, \tfrac{19}4\right)$.`,
          yint: ['19/4'],
          dom: R`x \ge -1`, ran: R`y \ge 4`,
          expr: 'Rational(3, 4)*sqrt(x + 1) + 4',
          parent: true, summary: R`\text{Vertical shrink by } \tfrac34 \text{, left 1, up 4}`,
          legend: 'y = (3/4)√(x + 1) + 4',
        }),
        graph(R`y = \frac{1}{2}\sqrt{x - 4} - 1`, {
          kind: 'sqrt', a: 1 / 2, h: 4, k: -1,
          match: R`$a = \tfrac12$, $b = 1$, $h = 4$, $k = -1$.`,
          moves: R`$0 < a < 1$: **vertical shrink** by a factor of $\tfrac12$. Then translate **right 4** and **down 1**.`,
          more: R`$x = 5$: $\tfrac12\sqrt1 - 1 = -\tfrac12$. $x = 8$: $\tfrac12\sqrt4 - 1 = 0$.`,
          pts: [['5', '-1/2'], ['8', '0', 'none']],
          start: 'below',
          xText: R`$\tfrac12\sqrt{x - 4} = 1 \Rightarrow \sqrt{x - 4} = 2 \Rightarrow x - 4 = 4$, so $x = 8$: the point $(8, 0)$, at the right edge of the grid.`,
          xint: ['8', 'none'],
          yText: R`$x = 0$ gives $\sqrt{-4}$, not real, so there is **no y-intercept**.`,
          yint: null,
          dom: R`x \ge 4`, ran: R`y \ge -1`,
          expr: 'Rational(1, 2)*sqrt(x - 4) - 1',
          parent: true, summary: R`\text{Vertical shrink by } \tfrac12 \text{, right 4, down 1}`,
          legend: 'y = (1/2)√(x − 4) − 1',
        }),
        graph(R`y = -3 + 3\sqrt[3]{x + 4}`, {
          kind: 'cbrt', a: 3, h: -4, k: -3,
          match: R`rewrite it as $y = 3\sqrt[3]{x + 4} - 3$, so $a = 3$, $b = 1$, $h = -4$, $k = -3$.`,
          moves: R`$a = 3$: **vertical stretch** by a factor of $3$. Then translate **left 4** and **down 3**.`,
          more: R`$x = -3$: $3(1) - 3 = 0$. $x = -5$: $3(-1) - 3 = -6$. $x = 4$: $3(2) - 3 = 3$.`,
          pts: [['-3', '0'], ['-5', '-6', 'below'], ['4', '3']],
          xText: R`$3\sqrt[3]{x + 4} = 3 \Rightarrow \sqrt[3]{x + 4} = 1 \Rightarrow x + 4 = 1$, so $x = -3$: the point $(-3, 0)$.`,
          xint: ['-3'],
          yText: R`$y = 3\sqrt[3]4 - 3 \approx 1.76$, so $\left(0,\ 3\sqrt[3]4 - 3\right)$.`,
          yint: ['3*real_root(4, 3) - 3'],
          expr: '-3 + 3*real_root(x + 4, 3)',
          parent: true, summary: R`\text{Vertical stretch by 3, left 4, down 3}`,
          legend: 'y = −3 + 3∛(x + 4)',
        }),
        graph(R`y = 3 + 2\sqrt[3]{x - 4}`, {
          kind: 'cbrt', a: 2, h: 4, k: 3,
          match: R`rewrite it as $y = 2\sqrt[3]{x - 4} + 3$, so $a = 2$, $b = 1$, $h = 4$, $k = 3$.`,
          moves: R`$a = 2$: **vertical stretch** by a factor of $2$. Then translate **right 4** and **up 3**.`,
          more: R`$x = 5$: $2(1) + 3 = 5$. $x = 3$: $2(-1) + 3 = 1$. $x = -4$: $2(-2) + 3 = -1$.`,
          pts: [['5', '5'], ['3', '1', 'none'], ['-4', '-1']],
          xText: R`$2\sqrt[3]{x - 4} = -3 \Rightarrow \sqrt[3]{x - 4} = -\tfrac32 \Rightarrow x - 4 = -\tfrac{27}8$, so $x = \tfrac58$: the point $\left(\tfrac58, 0\right)$.`,
          xint: ['5/8'],
          yText: R`$y = 2\sqrt[3]{-4} + 3 = 3 - 2\sqrt[3]4 \approx -0.17$.`,
          yint: ['3 - 2*real_root(4, 3)', 'below'],
          expr: '3 + 2*real_root(x - 4, 3)',
          parent: true, summary: R`\text{Vertical stretch by 2, right 4, up 3}`,
          legend: 'y = 3 + 2∛(x − 4)',
        }),
        graph(R`y = \frac{3}{5}\sqrt[3]{x + 6} - 4`, {
          kind: 'cbrt', a: 3 / 5, h: -6, k: -4,
          match: R`$a = \tfrac35$, $b = 1$, $h = -6$, $k = -4$.`,
          moves: R`$0 < a < 1$: **vertical shrink** by a factor of $\tfrac35$. Then translate **left 6** and **down 4**.`,
          more: R`$x = -5$: $\tfrac35 - 4 = -\tfrac{17}5$. $x = -7$: $-\tfrac35 - 4 = -\tfrac{23}5$. $x = 2$: $\tfrac35(2) - 4 = -\tfrac{14}5$.`,
          pts: [['-5', '-17/5', 'none'], ['-7', '-23/5', 'below'], ['2', '-14/5']],
          xText: R`$\tfrac35\sqrt[3]{x + 6} = 4 \Rightarrow \sqrt[3]{x + 6} = \tfrac{20}3 \Rightarrow x + 6 = \tfrac{8000}{27}$, so $x = \tfrac{7838}{27} \approx 290$, far off this grid.`,
          xint: ['7838/27'],
          yText: R`$y = \tfrac35\sqrt[3]6 - 4 \approx -2.91$.`,
          yint: ['Rational(3, 5)*real_root(6, 3) - 4', 'below'],
          expr: 'Rational(3, 5)*real_root(x + 6, 3) - 4',
          parent: true, summary: R`\text{Vertical shrink by } \tfrac35 \text{, left 6, down 4}`,
          legend: 'y = (3/5)∛(x + 6) − 4',
        }),
        graph(R`y = \frac{2}{5}\sqrt[3]{x - 1} + 5`, {
          kind: 'cbrt', a: 2 / 5, h: 1, k: 5,
          match: R`$a = \tfrac25$, $b = 1$, $h = 1$, $k = 5$.`,
          moves: R`$0 < a < 1$: **vertical shrink** by a factor of $\tfrac25$. Then translate **right 1** and **up 5**.`,
          more: R`$x = 2$: $\tfrac25 + 5 = \tfrac{27}5$. $x = 0$: $-\tfrac25 + 5 = \tfrac{23}5$. $x = -7$: $\tfrac25(-2) + 5 = \tfrac{21}5$.`,
          pts: [['2', '27/5', 'none'], ['0', '23/5', 'below'], ['-7', '21/5']],
          xText: R`$\tfrac25\sqrt[3]{x - 1} = -5 \Rightarrow \sqrt[3]{x - 1} = -\tfrac{25}2 \Rightarrow x - 1 = -\tfrac{15625}8$, so $x = -\tfrac{15617}8 \approx -1952$, far off this grid.`,
          xint: ['-15617/8'],
          yText: R`$y = \tfrac25\sqrt[3]{-1} + 5 = \tfrac{23}5$, so $\left(0, \tfrac{23}5\right)$.`,
          yint: ['23/5'],
          expr: 'Rational(2, 5)*real_root(x - 1, 3) + 5',
          parent: true, summary: R`\text{Vertical shrink by } \tfrac25 \text{, right 1, up 5}`,
          legend: 'y = (2/5)∛(x − 1) + 5',
        }),
        graph(R`y = \sqrt[3]{\frac{-x + 2}{8}} + 4`, {
          kind: 'cbrt', a: 1, b: -1 / 8, h: 2, k: 4,
          match: R`**factor out $b$**: $\dfrac{-x + 2}{8} = -\tfrac18(x - 2)$, so $y = \sqrt[3]{-\tfrac18(x - 2)} + 4$: $a = 1$, $b = -\tfrac18$, $h = 2$, $k = 4$.`,
          moves: R`$b < 0$: **reflect over the y-axis**. $|b| = \tfrac18$: **horizontal stretch** by a factor of $8$. (Same graph as $y = -\tfrac12\sqrt[3]{x - 2} + 4$, since $\sqrt[3]{-\tfrac18} = -\tfrac12$.) Then translate **right 2** and **up 4**.`,
          more: R`$x = -6$: $\sqrt[3]{\tfrac88} + 4 = 5$. $x = 1$: $\sqrt[3]{\tfrac18} + 4 = \tfrac92$. $x = 3$: $\sqrt[3]{-\tfrac18} + 4 = \tfrac72$.`,
          pts: [['-6', '5'], ['1', '9/2', 'none'], ['3', '7/2', 'none']],
          start: 'below',
          xText: R`$\sqrt[3]{\tfrac{-x + 2}8} = -4 \Rightarrow \tfrac{-x + 2}8 = -64 \Rightarrow -x + 2 = -512$, so $x = 514$, far off this grid.`,
          xint: ['514'],
          yText: R`$y = \sqrt[3]{\tfrac28} + 4 = \sqrt[3]{\tfrac14} + 4 = 4 + \tfrac{\sqrt[3]2}{2} \approx 4.63$ (since $\sqrt[3]{\tfrac14} = \sqrt[3]{\tfrac28} = \tfrac{\sqrt[3]2}{2}$).`,
          yint: ['4 + real_root(2, 3)/2'],
          expr: 'real_root((-x + 2)/8, 3) + 4',
          parent: true, summary: R`\text{Reflect over the y-axis, horizontal stretch by 8, right 2, up 4}`,
          legend: 'y = ∛((−x + 2)/8) + 4',
        }),
        graph(R`y = \sqrt[3]{\frac{-64x - 192}{125}} - 5`, {
          kind: 'cbrt', a: 1, b: -64 / 125, h: -3, k: -5,
          match: R`**factor out $b$**: $\dfrac{-64x - 192}{125} = -\tfrac{64}{125}(x + 3)$, so $a = 1$, $b = -\tfrac{64}{125}$, $h = -3$, $k = -5$.`,
          moves: R`$b < 0$: **reflect over the y-axis**. $|b| = \tfrac{64}{125}$: **horizontal stretch** by a factor of $\tfrac{125}{64}$. (Same graph as $y = -\tfrac45\sqrt[3]{x + 3} - 5$, since $\sqrt[3]{-\tfrac{64}{125}} = -\tfrac45$.) Then translate **left 3** and **down 5**.`,
          more: R`Use $y = -\tfrac45\sqrt[3]{x + 3} - 5$. $x = -2$: $-\tfrac45 - 5 = -\tfrac{29}5$. $x = -4$: $\tfrac45 - 5 = -\tfrac{21}5$. $x = 5$: $-\tfrac45(2) - 5 = -\tfrac{33}5$.`,
          pts: [['-2', '-29/5', 'none'], ['-4', '-21/5', 'none'], ['5', '-33/5']],
          xText: R`$\sqrt[3]{\tfrac{-64x - 192}{125}} = 5 \Rightarrow -64x - 192 = 125 \cdot 125 = 15625$, so $x = -\tfrac{15817}{64} \approx -247$, far off this grid.`,
          xint: ['-15817/64'],
          yText: R`$y = \sqrt[3]{-\tfrac{192}{125}} - 5 = -\tfrac{4\sqrt[3]3}{5} - 5 \approx -6.15$ (because $192 = 64 \cdot 3$).`,
          yint: ['-5 - 4*real_root(3, 3)/5', 'below'],
          expr: 'real_root((-64*x - 192)/125, 3) - 5',
          parent: true, summary: R`\text{Reflect over the y-axis, horizontal stretch by } \tfrac{125}{64} \text{, left 3, down 5}`,
          legend: 'y = ∛((−64x − 192)/125) − 5',
        }),
        graph(R`y = \sqrt[3]{8x - 8} + 1`, {
          kind: 'cbrt', a: 1, b: 8, h: 1, k: 1,
          match: R`**factor out $b$**: $\sqrt[3]{8x - 8} = \sqrt[3]{8(x - 1)}$, so $a = 1$, $b = 8$, $h = 1$, $k = 1$.`,
          moves: R`$b = 8$: **horizontal shrink** by a factor of $\tfrac18$. (Same graph as $y = 2\sqrt[3]{x - 1} + 1$, since $\sqrt[3]8 = 2$.) Then translate **right 1** and **up 1**.`,
          more: R`$x = 2$: $\sqrt[3]8 + 1 = 3$. $x = 0$: $\sqrt[3]{-8} + 1 = -1$. $x = -7$: $\sqrt[3]{-64} + 1 = -3$.`,
          pts: [['2', '3'], ['0', '-1', 'none'], ['-7', '-3']],
          xText: R`$\sqrt[3]{8x - 8} = -1 \Rightarrow 8x - 8 = -1 \Rightarrow x = \tfrac78$, so $\left(\tfrac78, 0\right)$.`,
          xint: ['7/8', 'below'],
          yText: R`$y = \sqrt[3]{-8} + 1 = -1$, so $(0, -1)$.`,
          yint: ['-1'],
          expr: 'real_root(8*x - 8, 3) + 1', result: '2*real_root(x - 1, 3) + 1',
          parent: true, summary: R`\text{Horizontal shrink by } \tfrac18 \text{, right 1, up 1}`,
          legend: 'y = ∛(8x − 8) + 1',
        }),
        graph(R`y = -1 - \frac{4}{5}\sqrt[3]{x + 5}`, {
          kind: 'cbrt', a: -4 / 5, h: -5, k: -1,
          match: R`rewrite it as $y = -\tfrac45\sqrt[3]{x + 5} - 1$, so $a = -\tfrac45$, $b = 1$, $h = -5$, $k = -1$.`,
          moves: R`$a < 0$: **reflect over the x-axis**. $|a| = \tfrac45$: **vertical shrink** by a factor of $\tfrac45$. Then translate **left 5** and **down 1**.`,
          more: R`$x = -4$: $-\tfrac45 - 1 = -\tfrac95$. $x = -6$: $\tfrac45 - 1 = -\tfrac15$. $x = 3$: $-\tfrac45(2) - 1 = -\tfrac{13}5$.`,
          pts: [['-4', '-9/5', 'none'], ['-6', '-1/5', 'none'], ['3', '-13/5']],
          start: 'below',
          xText: R`$\tfrac45\sqrt[3]{x + 5} = -1 \Rightarrow \sqrt[3]{x + 5} = -\tfrac54 \Rightarrow x + 5 = -\tfrac{125}{64}$, so $x = -\tfrac{445}{64} \approx -6.95$.`,
          xint: ['-445/64'],
          yText: R`$y = -1 - \tfrac45\sqrt[3]5 \approx -2.37$.`,
          yint: ['-1 - Rational(4, 5)*real_root(5, 3)', 'below'],
          expr: '-1 - Rational(4, 5)*real_root(x + 5, 3)',
          parent: true, summary: R`\text{Reflect over the x-axis, vertical shrink by } \tfrac45 \text{, left 5, down 1}`,
          legend: 'y = −1 − (4/5)∛(x + 5)',
        }),
        graph(R`y = \sqrt{\frac{9x + 27}{16}} - 4`, {
          kind: 'sqrt', a: 1, b: 9 / 16, h: -3, k: -4,
          match: R`**factor out $b$**: $\dfrac{9x + 27}{16} = \tfrac9{16}(x + 3)$, so $a = 1$, $b = \tfrac9{16}$, $h = -3$, $k = -4$.`,
          moves: R`$0 < b < 1$: **horizontal stretch** by a factor of $\tfrac{16}9$. (Same graph as $y = \tfrac34\sqrt{x + 3} - 4$, since $\sqrt{\tfrac9{16}} = \tfrac34$.) Then translate **left 3** and **down 4**.`,
          more: R`$x = -2$: $\sqrt{\tfrac9{16}} - 4 = -\tfrac{13}4$. $x = 1$: $\sqrt{\tfrac{36}{16}} - 4 = -\tfrac52$. $x = 6$: $\sqrt{\tfrac{81}{16}} - 4 = -\tfrac74$.`,
          pts: [['-2', '-13/4', 'none'], ['1', '-5/2'], ['6', '-7/4']],
          start: 'below',
          xText: R`$\sqrt{\tfrac{9x + 27}{16}} = 4 \Rightarrow \tfrac{9x + 27}{16} = 16 \Rightarrow 9x + 27 = 256$, so $x = \tfrac{229}9 \approx 25.4$ (off this grid).`,
          xint: ['229/9'],
          yText: R`$y = \sqrt{\tfrac{27}{16}} - 4 = \tfrac{3\sqrt3}4 - 4 \approx -2.70$.`,
          yint: ['3*sqrt(3)/4 - 4', 'below'],
          dom: R`x \ge -3`, ran: R`y \ge -4`,
          expr: 'sqrt((9*x + 27)/16) - 4', result: '3*sqrt(x + 3)/4 - 4',
          parent: true, summary: R`\text{Horizontal stretch by } \tfrac{16}9 \text{, left 3, down 4}`,
          legend: 'y = √((9x + 27)/16) − 4',
        }),
        graph(R`y = 2\sqrt[3]{x + 1} - 4`, {
          kind: 'cbrt', a: 2, h: -1, k: -4,
          match: R`$a = 2$, $b = 1$, $h = -1$, $k = -4$.`,
          moves: R`$a = 2$: **vertical stretch** by a factor of $2$. Then translate **left 1** and **down 4**.`,
          more: R`$x = 0$: $2(1) - 4 = -2$. $x = -2$: $2(-1) - 4 = -6$. $x = 7$: $2(2) - 4 = 0$.`,
          pts: [['0', '-2'], ['-2', '-6', 'below'], ['7', '0']],
          start: 'below',
          xText: R`$2\sqrt[3]{x + 1} = 4 \Rightarrow \sqrt[3]{x + 1} = 2 \Rightarrow x + 1 = 8$, so $x = 7$: the point $(7, 0)$.`,
          xint: ['7'],
          yText: R`$y = 2\sqrt[3]1 - 4 = -2$, so $(0, -2)$.`,
          yint: ['-2'],
          expr: '2*real_root(x + 1, 3) - 4',
          parent: true, summary: R`\text{Vertical stretch by 2, left 1, down 4}`,
          legend: 'y = 2∛(x + 1) − 4',
        }),
      ],
    },
    {
      title: 'Simplify.', lesson: 0,
      problems: [
        rad(R`-\sqrt{8} - 2\sqrt{2} + 2\sqrt{20}`, '-sqrt(8) - 2*sqrt(2) + 2*sqrt(20)', '-4*sqrt(2) + 4*sqrt(5)', [
          R`**Simplify each radical:** $\sqrt8 = \sqrt{4 \cdot 2} = 2\sqrt2$ and $\sqrt{20} = \sqrt{4 \cdot 5} = 2\sqrt5$.`,
          R`Substitute: $-2\sqrt2 - 2\sqrt2 + 2 \cdot 2\sqrt5 = -2\sqrt2 - 2\sqrt2 + 4\sqrt5$.`,
          R`**Combine like radicals** (same number under the root): $-2\sqrt2 - 2\sqrt2 = -4\sqrt2$.`,
        ], R`-4\sqrt2 + 4\sqrt5`),
        rad(R`-\sqrt{45} - 2\sqrt{27} - 3\sqrt{12}`, '-sqrt(45) - 2*sqrt(27) - 3*sqrt(12)', '-3*sqrt(5) - 12*sqrt(3)', [
          R`**Simplify each radical:** $\sqrt{45} = 3\sqrt5$, $\sqrt{27} = 3\sqrt3$, $\sqrt{12} = 2\sqrt3$.`,
          R`Substitute: $-3\sqrt5 - 2 \cdot 3\sqrt3 - 3 \cdot 2\sqrt3 = -3\sqrt5 - 6\sqrt3 - 6\sqrt3$.`,
          R`**Combine like radicals:** $-6\sqrt3 - 6\sqrt3 = -12\sqrt3$. The $\sqrt5$ term has no partner.`,
        ], R`-3\sqrt5 - 12\sqrt3`),
        rad(R`3\sqrt{6} - \sqrt{3} - 3\sqrt{6}`, '3*sqrt(6) - sqrt(3) - 3*sqrt(6)', '-sqrt(3)', [
          R`All three radicals are already simplified.`,
          R`**Combine like radicals:** $3\sqrt6 - 3\sqrt6 = 0$, so only $-\sqrt3$ is left.`,
        ], R`-\sqrt3`),
        rad(R`-3\sqrt[4]{80} - 2\sqrt[4]{405} - 3\sqrt{16}`, '-3*80**Rational(1, 4) - 2*405**Rational(1, 4) - 3*sqrt(16)', '-12*5**Rational(1, 4) - 12', [
          R`**Find perfect 4th powers:** $80 = 16 \cdot 5 = 2^4 \cdot 5$, so $\sqrt[4]{80} = 2\sqrt[4]5$. $405 = 81 \cdot 5 = 3^4 \cdot 5$, so $\sqrt[4]{405} = 3\sqrt[4]5$. And $\sqrt{16} = 4$.`,
          R`Substitute: $-3 \cdot 2\sqrt[4]5 - 2 \cdot 3\sqrt[4]5 - 3 \cdot 4 = -6\sqrt[4]5 - 6\sqrt[4]5 - 12$.`,
          R`**Combine like radicals:** $-6\sqrt[4]5 - 6\sqrt[4]5 = -12\sqrt[4]5$.`,
        ], R`-12\sqrt[4]5 - 12`),
      ],
    },
    {
      title: 'Simplify. (multiplying binomials)', lesson: 4,
      problems: [
        rad(R`\left(-\sqrt{3n} - 5\right)\left(-\sqrt{3} - 1\right)`, '(-sqrt(3*n) - 5)*(-sqrt(3) - 1)', '3*sqrt(n) + sqrt(3*n) + 5*sqrt(3) + 5', [
          R`**FOIL.** First: $(-\sqrt{3n})(-\sqrt3) = \sqrt{9n} = 3\sqrt n$. Outer: $(-\sqrt{3n})(-1) = \sqrt{3n}$.`,
          R`Inner: $(-5)(-\sqrt3) = 5\sqrt3$. Last: $(-5)(-1) = 5$.`,
          R`No like radicals to combine: $3\sqrt n + \sqrt{3n} + 5\sqrt3 + 5$.`,
        ], R`3\sqrt n + \sqrt{3n} + 5\sqrt3 + 5`),
        rad(R`\left(-1 + 4\sqrt{5n}\right)\left(-2 - 4\sqrt{5}\right)`, '(-1 + 4*sqrt(5*n))*(-2 - 4*sqrt(5))', '2 + 4*sqrt(5) - 8*sqrt(5*n) - 80*sqrt(n)', [
          R`**FOIL.** First: $(-1)(-2) = 2$. Outer: $(-1)(-4\sqrt5) = 4\sqrt5$.`,
          R`Inner: $4\sqrt{5n}(-2) = -8\sqrt{5n}$. Last: $4\sqrt{5n}(-4\sqrt5) = -16\sqrt{25n} = -16 \cdot 5\sqrt n = -80\sqrt n$.`,
          R`No like radicals to combine: $2 + 4\sqrt5 - 8\sqrt{5n} - 80\sqrt n$.`,
        ], R`2 + 4\sqrt5 - 8\sqrt{5n} - 80\sqrt n`),
      ],
    },
    {
      title: 'Simplify. (rationalizing binomial denominators)', lesson: 4,
      problems: [
        rad(R`\dfrac{4\sqrt{5r^2}}{2r^3 + 4\sqrt{3r^4}}`, '4*sqrt(5*r**2)/(2*r**3 + 4*sqrt(3*r**4))', '(2*r*sqrt(5) - 4*sqrt(15))/(r**3 - 12*r)', [
          R`**Simplify the radicals:** $\sqrt{5r^2} = r\sqrt5$ and $\sqrt{3r^4} = r^2\sqrt3$, so the fraction is $\dfrac{4r\sqrt5}{2r^3 + 4r^2\sqrt3}$. Cancel the common factor $2r$: $\dfrac{2\sqrt5}{r^2 + 2r\sqrt3}$.`,
          R`**Multiply by the conjugate** $\dfrac{r^2 - 2r\sqrt3}{r^2 - 2r\sqrt3}$. Bottom: $(r^2)^2 - (2r\sqrt3)^2 = r^4 - 12r^2$. Top: $2\sqrt5(r^2 - 2r\sqrt3) = 2r^2\sqrt5 - 4r\sqrt{15}$.`,
          R`**Divide top and bottom by $r$:** $\dfrac{2r\sqrt5 - 4\sqrt{15}}{r^3 - 12r}$.`,
        ], R`\dfrac{2r\sqrt5 - 4\sqrt{15}}{r^3 - 12r}`),
        rad(R`\dfrac{3n^3}{2\sqrt{3n^4} + 3\sqrt{5n}}`, '3*n**3/(2*sqrt(3*n**4) + 3*sqrt(5*n))', '(2*n**4*sqrt(3) - 3*n**2*sqrt(5*n))/(4*n**3 - 15)', [
          R`**Simplify the radicals:** $\sqrt{3n^4} = n^2\sqrt3$, so the bottom is $2n^2\sqrt3 + 3\sqrt{5n}$.`,
          R`**Multiply by the conjugate** $2n^2\sqrt3 - 3\sqrt{5n}$ on top and bottom. Bottom: $(2n^2\sqrt3)^2 - (3\sqrt{5n})^2 = 12n^4 - 45n$. Top: $3n^3(2n^2\sqrt3 - 3\sqrt{5n}) = 6n^5\sqrt3 - 9n^3\sqrt{5n}$.`,
          R`**Divide top and bottom by $3n$:** $\dfrac{2n^4\sqrt3 - 3n^2\sqrt{5n}}{4n^3 - 15}$.`,
        ], R`\dfrac{2n^4\sqrt3 - 3n^2\sqrt{5n}}{4n^3 - 15}`),
        rad(R`\dfrac{3 - 5\sqrt{5x^3}}{-2 + 5\sqrt{5x}}`, '(3 - 5*sqrt(5*x**3))/(-2 + 5*sqrt(5*x))', '(-6 - 15*sqrt(5*x) + 10*x*sqrt(5*x) + 125*x**2)/(4 - 125*x)', [
          R`**Simplify the radical:** $\sqrt{5x^3} = x\sqrt{5x}$, so the top is $3 - 5x\sqrt{5x}$.`,
          R`**Multiply by the conjugate** $-2 - 5\sqrt{5x}$ on top and bottom. Bottom: $(-2)^2 - (5\sqrt{5x})^2 = 4 - 125x$.`,
          R`**FOIL the top:** $3(-2) + 3(-5\sqrt{5x}) + (-5x\sqrt{5x})(-2) + (-5x\sqrt{5x})(-5\sqrt{5x}) = -6 - 15\sqrt{5x} + 10x\sqrt{5x} + 125x^2$ (the last term is $25x \cdot 5x$).`,
        ], R`\dfrac{-6 - 15\sqrt{5x} + 10x\sqrt{5x} + 125x^2}{4 - 125x}`),
        rad(R`\dfrac{5\sqrt{3a^4} + 2\sqrt{2a^3}}{3 - 2\sqrt{a}}`, '(5*sqrt(3*a**4) + 2*sqrt(2*a**3))/(3 - 2*sqrt(a))', '(15*a**2*sqrt(3) + 10*a**2*sqrt(3*a) + 6*a*sqrt(2*a) + 4*a**2*sqrt(2))/(9 - 4*a)', [
          R`**Simplify the radicals:** $\sqrt{3a^4} = a^2\sqrt3$ and $\sqrt{2a^3} = a\sqrt{2a}$, so the top is $5a^2\sqrt3 + 2a\sqrt{2a}$.`,
          R`**Multiply by the conjugate** $3 + 2\sqrt a$ on top and bottom. Bottom: $3^2 - (2\sqrt a)^2 = 9 - 4a$.`,
          R`**FOIL the top:** $15a^2\sqrt3 + 10a^2\sqrt{3a} + 6a\sqrt{2a} + 4a\sqrt{2a^2}$, and $4a\sqrt{2a^2} = 4a \cdot a\sqrt2 = 4a^2\sqrt2$.`,
        ], R`\dfrac{15a^2\sqrt3 + 10a^2\sqrt{3a} + 6a\sqrt{2a} + 4a^2\sqrt2}{9 - 4a}`),
      ],
    },
  ],
}
