// Lesson 7 video script: graphing square-root and cube-root functions. Based on the Day 5 notes (Examples 1–3).
const R = String.raw
const sq = (a, b, h, k) => x => a * Math.sqrt(b * (x - h)) + k
const cb = (a, b, h, k) => x => a * Math.cbrt(b * (x - h)) + k

export default {
  id: '07-graphing-radicals',
  tag: 'UNIT 5 · LESSON 7 · GRAPHING RADICAL FUNCTIONS',
  chapters: ['Parents', 'a, b, h, k', 'Square root', 'Cube root', 'Your turn', 'Recap'],
  layouts: {
    sqrtParent: { type: 'plane', window: [-2, 10, -2, 6], tex: R`y = \sqrt x`, items: [
      { key: 'curve', kind: 'fn', f: Math.sqrt, from: 0 },
      { key: 'start', kind: 'dots', pts: [[0, 0]], style: 'vertex', labels: true },
      { key: 'pts', kind: 'dots', pts: [[1, 1], [4, 2], [9, 3]], style: 'key', labels: true },
    ] },
    cbrtParent: { type: 'plane', window: [-9, 9, -4, 4], tex: R`y = \sqrt[3]x`, items: [
      { key: 'curve', kind: 'fn', f: Math.cbrt },
      { key: 'center', kind: 'dots', pts: [[0, 0]], style: 'vertex', labels: true },
      { key: 'pts', kind: 'dots', pts: [[-8, -2], [-1, -1], [1, 1], [8, 2]], style: 'key', labels: true },
    ] },
    ex1: { type: 'plane', window: [-4, 16, -6, 4], tex: R`y = \sqrt{x + 2} - 4`, items: [
      { key: 'parent', kind: 'fn', f: Math.sqrt, from: 0, dashed: true, alt: true },
      { key: 'start', kind: 'dots', pts: [[-2, -4]], style: 'vertex', labels: true },
      { key: 'pts', kind: 'dots', pts: [[-1, -3], [2, -2], [7, -1]], style: 'key' },
      { key: 'curve', kind: 'fn', f: sq(1, 1, -2, -4), from: -2 },
      { key: 'xint', kind: 'dots', pts: [[14, 0]], style: 'sol', labels: true },
      { key: 'yint', kind: 'dots', pts: [[0, Math.sqrt(2) - 4]], style: 'sol' },
    ] },
    ex2: { type: 'plane', window: [-7, 9, -5, 7], tex: R`y = 2\sqrt[3]{x - 3} + 2`, items: [
      { key: 'parent', kind: 'fn', f: Math.cbrt, dashed: true, alt: true },
      { key: 'center', kind: 'dots', pts: [[3, 2]], style: 'vertex', labels: true },
      { key: 'pts', kind: 'dots', pts: [[2, 0], [4, 4], [-5, -2]], style: 'key', labels: true },
      { key: 'curve', kind: 'fn', f: cb(2, 1, 3, 2) },
      { key: 'yint', kind: 'dots', pts: [[0, 2 * Math.cbrt(-3) + 2]], style: 'sol' },
    ] },
    ex3: { type: 'plane', window: [-2, 8, -1, 7], tex: R`y = \sqrt{2x - 2} + 3`, items: [
      { key: 'parent', kind: 'fn', f: Math.sqrt, from: 0, dashed: true, alt: true },
      { key: 'start', kind: 'dots', pts: [[1, 3]], style: 'vertex', labels: true },
      { key: 'pts', kind: 'dots', pts: [[1.5, 4], [3, 5]], style: 'key', labels: true },
      { key: 'curve', kind: 'fn', f: sq(1, 2, 1, 3), from: 1 },
    ] },
  },
  scenes: [
    {
      ch: 0, say: 'Every square root graph and every cube root graph is just a parent graph that has been moved and stretched. Let’s learn to read the moves.',
      view: { kind: 'title', kicker: 'UNIT 5 · LESSON 7', title: 'Graphing', em: 'root functions', sub: 'Square roots start; cube roots wiggle.' },
    },
    {
      ch: 0, say: '[[1]]Here is y equals root x. You can’t take the square root of a negative, so it starts at the origin. [[2]]Easy points come from perfect squares: one comma one, four comma two, nine comma three. [[3]]So the domain is x greater than or equal to zero, and the range is y greater than or equal to zero.',
      view: { kind: 'plane', layout: 'sqrtParent', reveal: [['start', 1], ['curve', 1], ['pts', 2]], side: [{ tex: R`\text{starts at } (0, 0)`, at: 1 }, { tex: R`\text{D: } x \ge 0`, at: 3 }, { tex: R`\text{R: } y \ge 0`, at: 3, strong: true }] },
    },
    {
      ch: 0, say: '[[1]]The cube root of x works for negatives too, so it goes both ways through the origin. [[2]]Points from perfect cubes: negative eight comma negative two, negative one comma negative one, one comma one, and eight comma two. [[3]]Domain and range are all real numbers.',
      view: { kind: 'plane', layout: 'cbrtParent', reveal: [['curve', 1], ['center', 1], ['pts', 2]], side: [{ tex: R`\text{center } (0, 0)`, at: 1 }, { tex: R`\text{D: all reals}`, at: 3 }, { tex: R`\text{R: all reals}`, at: 3, strong: true }] },
    },
    {
      ch: 1, say: 'The general form is y equals a times the root of b times x minus h, plus k. [[1]]a stretches the graph vertically, and if a is negative it flips over the x-axis. [[2]]b squeezes it horizontally, and if b is negative it flips over the y-axis. [[3]]h moves it right and k moves it up. Careful: the sign inside flips. [[4]]So the point h comma k is the start of a square root, or the center of a cube root.',
      view: { kind: 'cards', title: 'y = a√(b(x − h)) + k', cards: [
        { head: 'a', text: 'vertical stretch · a < 0 flips over the x-axis', at: 1 },
        { head: 'b', text: 'horizontal squeeze · b < 0 flips over the y-axis', at: 2 },
        { head: 'h, k', text: 'right h, up k (the sign inside flips)', at: 3 },
        { head: '(h, k)', text: 'start of √ · center of ∛', at: 4, dark: true },
      ] },
    },
    {
      ch: 2, say: 'Graph y equals root of x plus two, minus four. [[1]]Plus two inside means h is negative two, and k is negative four. So it starts at negative two, negative four. [[2]]Move the parent’s points the same way: left two, down four. [[3]]Draw the curve. [[4]]For the x-intercept, set y to zero: root of x plus two is four, so x is fourteen. [[5]]The y-intercept is root two minus four, about negative two point six. Domain x is at least negative two, range y is at least negative four.',
      view: { kind: 'plane', layout: 'ex1', reveal: [['parent', 0], ['start', 1], ['pts', 2], ['curve', 3], ['xint', 4], ['yint', 5]], side: [{ tex: R`\text{start } (-2, -4)`, at: 1 }, { tex: R`x\text{-int } (14, 0)`, at: 4 }, { tex: R`y\text{-int } (0, \sqrt2 - 4)`, at: 5 }, { tex: R`x \ge -2,\ y \ge -4`, at: 5, strong: true }] },
    },
    {
      ch: 2, say: 'When there’s a number in front of x inside, factor it out first. [[1]]Root of two x minus two is root of two times x minus one. So b is two, h is one, k is three. The start is one comma three. [[2]]From the start, go right one half, up one. Then right two, up two. [[3]]Domain x at least one, range y at least three. No x-intercept, and no y-intercept, because zero isn’t in the domain.',
      view: { kind: 'plane', layout: 'ex3', reveal: [['parent', 0], ['start', 1], ['pts', 2], ['curve', 2]], side: [{ tex: R`\sqrt{2(x - 1)} + 3`, at: 1 }, { tex: R`\text{start } (1, 3)`, at: 1 }, { tex: R`x \ge 1,\ y \ge 3`, at: 3, strong: true }] },
    },
    {
      ch: 3, say: 'Now a cube root: y equals two times the cube root of x minus three, plus two. [[1]]The center is three comma two. [[2]]a is two, so stretch the parent’s points vertically by two: one right of center, up two; one left, down two. [[3]]Draw the S shape. [[4]]Set y to zero: the cube root of x minus three is negative one, so the x-intercept is two comma zero. The y-intercept is two times the cube root of negative three, plus two, about negative point nine. Domain and range: all real numbers.',
      view: { kind: 'plane', layout: 'ex2', reveal: [['parent', 0], ['center', 1], ['pts', 2], ['curve', 3], ['yint', 4]], side: [{ tex: R`\text{center } (3, 2)`, at: 1 }, { tex: R`a = 2:\ \text{stretch}`, at: 2 }, { tex: R`x\text{-int } (2, 0)`, at: 4 }, { tex: R`\text{D, R: all reals}`, at: 4, strong: true }] },
    },
    {
      ch: 4, say: 'Your turn! What are the domain and range of y equals negative root of x plus five, plus one?',
      countdown: 12,
      view: { kind: 'try', tex: R`y = -\sqrt{x + 5} + 1`, hint: ['Find (h, k)', 'a < 0: which way?', 'Domain, then range'] },
    },
    {
      ch: 4, say: '[[1]]h is negative five and k is one, so it starts at negative five comma one. [[2]]The minus sign in front flips it over the x-axis, so it goes down from there. [[3]]Domain: x at least negative five. Range: y at most one.',
      view: { kind: 'lines', lines: [
        { tex: R`\text{start } (-5, 1)`, at: 1 },
        { tex: R`a = -1:\ \text{flips down}`, at: 2 },
        { tex: R`\text{D: } x \ge -5 \qquad \text{R: } y \le 1`, at: 3, glow: true },
      ] },
    },
    {
      ch: 5, say: 'Recap. [[1]]Square root parent: starts at the origin. Cube root parent: all reals, through the origin. [[2]]Factor out b, then read h and k. Remember the sign flips. [[3]]a and b stretch and reflect. [[4]]Intercepts: set y to zero, or x to zero if zero is in the domain.',
      view: { kind: 'recap', items: [
        { text: '√x starts at (0, 0); ∛x covers all reals.', at: 1 },
        { text: 'Factor out b; start or center at (h, k).', at: 2 },
        { text: 'a, b: stretch; negative means reflect.', at: 3 },
        { text: 'Intercepts: y = 0, then x = 0 (if allowed).', at: 4 },
      ] },
    },
    {
      ch: 5, say: 'That’s the whole radicals unit! Practice with HW five and six, then the fall final review. You’ve got this!',
      view: { kind: 'title', kicker: 'UNIT 5 · PRACTICE', title: 'Try HW #5 and #6', em: 'then the final review', sub: 'Homework help shows every step' },
    },
  ],
}
