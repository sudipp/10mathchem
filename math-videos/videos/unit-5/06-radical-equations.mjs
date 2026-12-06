// Lesson 6 video script: solving radical equations. Based on the Day 4 notes (Examples 2, 3, 5, 6, 7 and 8).
const R = String.raw
const O = '#CC5833', G = '#3d6b50'

export default {
  id: '06-radical-equations',
  tag: 'UNIT 5 · LESSON 6 · RADICAL EQUATIONS',
  chapters: ['The steps', 'Exponents', 'Extraneous', 'Two radicals', 'Your turn', 'Recap'],
  scenes: [
    {
      ch: 0, say: 'To solve an equation with a root, you undo the root with a power. But powering can create fake answers, so you always check.',
      view: { kind: 'title', kicker: 'UNIT 5 · LESSON 6', title: 'Radical', em: 'equations', sub: 'Isolate, power up, check.' },
    },
    {
      ch: 0, say: 'Five steps. [[1]]Isolate the radical. [[2]]Raise both sides to the right power. [[3]]Solve for x. [[4]]Simplify. [[5]]And check every answer in the original equation.',
      view: { kind: 'cards', title: 'Solving with one radical', cards: [
        { head: '1. Isolate', text: 'get the root alone', at: 1 },
        { head: '2. Power up', text: 'square a √, cube a ∛', at: 2 },
        { head: '3–4. Solve', text: 'and simplify', at: 3 },
        { head: '5. Check', text: 'in the original!', at: 5, dark: true },
      ] },
    },
    {
      ch: 0, say: 'Solve root of two x plus eight, minus four, equals six. [[1]]Add four to isolate the root. [[2]]Square both sides: two x plus eight equals one hundred. [[3]]So x is forty-six. [[4]]Check: root of one hundred is ten, and ten minus four is six. It works.',
      view: { kind: 'lines', lines: [
        { tex: R`\sqrt{2x + 8} - 4 = 6` },
        { tex: R`\sqrt{2x + 8} = 10`, at: 1 },
        { tex: R`2x + 8 = 100`, at: 2 },
        { tex: R`x = 46`, at: 3, glow: true },
        { tex: R`\sqrt{100} - 4 = 6\ \checkmark`, at: 4 },
      ] },
    },
    {
      ch: 1, say: 'Rational exponents work the same way. Three x to the four thirds equals two forty-three. [[1]]Divide by three: x to the four thirds is eighty-one. [[2]]That means the cube root of x, to the fourth, is eighty-one. So the cube root of x is plus or minus three, because the power four is even. [[3]]Cube: x is plus or minus twenty-seven. Both check.',
      view: { kind: 'lines', lines: [
        { tex: R`3x^{4/3} = 243` },
        { tex: R`x^{4/3} = 81`, at: 1 },
        { tex: R`\left(\sqrt[3]x\right)^4 = 81 \Rightarrow \sqrt[3]x = {\color{${O}}\pm}3`, at: 2 },
        { tex: R`x = \pm27`, at: 3, glow: true },
      ] },
    },
    {
      ch: 1, say: 'A cube root can equal a negative number. [[1]]Cube root of three x minus four equals negative four. Cube both sides: three x minus four is negative sixty-four. [[2]]So x is negative twenty.',
      view: { kind: 'lines', lines: [
        { tex: R`\sqrt[3]{3x - 4} = -4` },
        { tex: R`3x - 4 = (-4)^3 = -64`, at: 1 },
        { tex: R`x = -20`, at: 2, glow: true },
      ] },
    },
    {
      ch: 2, say: 'Now the trap. [[1]]Root x equals negative one. Square it, and you get x equals one. [[2]]But check: root one is one, not negative one. [[3]]That answer is extraneous. There is no solution, because a square root is never negative.',
      view: { kind: 'lines', lines: [
        { tex: R`\sqrt x = -1 \Rightarrow x = 1`, at: 1 },
        { tex: R`\sqrt1 = 1 \ne -1\ {\color{${O}}\times}`, at: 2 },
        { tex: R`\text{no solution (extraneous)}`, at: 3, glow: true },
      ] },
    },
    {
      ch: 2, say: 'x plus two equals root of two x plus twenty-eight. [[1]]Square both sides and simplify: x squared plus two x minus twenty-four equals zero. [[2]]Factor: x is negative six or four. [[3]]Check four: six equals root thirty-six, six. Yes! [[4]]Check negative six: negative four does not equal root sixteen, which is four. Extraneous. The only answer is x equals four.',
      view: { kind: 'lines', lines: [
        { tex: R`x + 2 = \sqrt{2x + 28}` },
        { tex: R`x^2 + 4x + 4 = 2x + 28 \Rightarrow x^2 + 2x - 24 = 0`, at: 1 },
        { tex: R`(x + 6)(x - 4) = 0 \Rightarrow x = -6,\ 4`, at: 2 },
        { tex: R`x = 4:\ 6 = 6\ {\color{${G}}\checkmark}`, at: 3 },
        { tex: R`x = -6:\ -4 \ne 4\ {\color{${O}}\times} \quad \Rightarrow\ x = 4`, at: 4, glow: true },
      ] },
    },
    {
      ch: 3, say: 'With two radicals, put one on each side first. [[1]]Root of four x plus twenty-eight equals three root two x. [[2]]Square both sides. Careful: three squared is nine, so the right side is eighteen x. [[3]]Twenty-eight equals fourteen x, so x is two. And it checks: six equals six.',
      view: { kind: 'lines', lines: [
        { tex: R`\sqrt{4x + 28} - 3\sqrt{2x} = 0` },
        { tex: R`\sqrt{4x + 28} = 3\sqrt{2x}`, at: 1 },
        { tex: R`4x + 28 = 9 \cdot 2x = 18x`, at: 2 },
        { tex: R`x = 2`, at: 3, glow: true },
      ] },
    },
    {
      ch: 4, say: 'Your turn! Solve root of x plus three equals x minus three. Don’t forget to check.',
      countdown: 12,
      view: { kind: 'try', tex: R`\sqrt{x + 3} = x - 3`, hint: ['Square both sides', 'Solve the quadratic', 'Check both answers'] },
    },
    {
      ch: 4, say: '[[1]]Squaring gives x plus three equals x squared minus six x plus nine, so x squared minus seven x plus six is zero. [[2]]x is one or six. [[3]]Six checks: three equals three. One fails: two is not negative two. So x equals six.',
      view: { kind: 'lines', lines: [
        { tex: R`x + 3 = x^2 - 6x + 9 \Rightarrow x^2 - 7x + 6 = 0`, at: 1 },
        { tex: R`x = 1 \text{ or } x = 6`, at: 2 },
        { tex: R`x = 6\ \checkmark \quad x = 1\ \times \ \Rightarrow\ x = 6`, at: 3, glow: true },
      ] },
    },
    {
      ch: 5, say: 'Recap. [[1]]Isolate the radical, then raise both sides to the matching power. [[2]]With an even power on top of a rational exponent, keep plus or minus. [[3]]Always check: answers that fail are extraneous. [[4]]With two radicals, put one on each side.',
      view: { kind: 'recap', items: [
        { text: 'Isolate, then power both sides.', at: 1 },
        { text: 'x^(even/n) = c → keep ±.', at: 2 },
        { text: 'Check every answer; drop extraneous ones.', at: 3 },
        { text: 'Two radicals: one on each side.', at: 4 },
      ] },
    },
    {
      ch: 5, say: 'Last lesson: graphing square root and cube root functions. Practice with HW number four first!',
      view: { kind: 'title', kicker: 'UP NEXT · LESSON 7', title: 'Graphing', em: 'root functions', sub: 'Practice with HW #4' },
    },
  ],
}
