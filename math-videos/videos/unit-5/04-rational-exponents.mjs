// Lesson 4 video script: rational exponents and nth roots. Based on the Day 2 notes (Examples 2, 3 and 5).
const R = String.raw
const O = '#CC5833', G = '#3d6b50'

export default {
  id: '04-rational-exponents',
  tag: 'UNIT 5 · LESSON 4 · RATIONAL EXPONENTS',
  chapters: ['Roots are exponents', 'Exponent rules', 'Absolute value', 'Like radicals', 'Your turn', 'Recap'],
  scenes: [
    {
      ch: 0, say: 'Here’s a secret: a root is just an exponent that is a fraction. Once you see that, every exponent rule works for roots too.',
      view: { kind: 'title', kicker: 'UNIT 5 · LESSON 4', title: 'Rational', em: 'exponents', sub: 'A root is a fraction exponent.' },
    },
    {
      ch: 0, say: '[[1]]The square root of a is a to the one half. [[2]]The cube root is a to the one third, and the fourth root is a to the one fourth. [[3]]In general, a to the m over n is the nth root of a to the m. Power over root: the top is the power, the bottom is the root.',
      view: { kind: 'lines', lines: [
        { tex: R`\sqrt a = a^{1/2}`, at: 1 },
        { tex: R`\sqrt[3]a = a^{1/3} \qquad \sqrt[4]a = a^{1/4}`, at: 2 },
        { tex: R`a^{{\color{${O}}m}/{\color{${G}}n}} = \sqrt[{\color{${G}}n}]{a^{\color{${O}}m}}`, at: 3, box: true },
      ] },
    },
    {
      ch: 0, say: 'Try four to the three halves. [[1]]The bottom is two, so take the square root first: root four is two. [[2]]The top is three, so cube it: two cubed is eight. [[3]]Going the other way, the fifth root of x to the fourth is x to the four fifths.',
      view: { kind: 'lines', lines: [
        { tex: R`4^{3/2}` },
        { tex: R`= \left(\sqrt4\right)^3`, at: 1 },
        { tex: R`= 2^3 = 8`, at: 2, glow: true },
        { tex: R`\sqrt[5]{x^4} = x^{4/5}`, at: 3 },
      ] },
    },
    {
      ch: 1, say: 'All the exponent rules still work. [[1]]For one twenty-five k to the sixth, all to the one third: the cube root of one twenty-five is five, and six times one third is two. So five k squared. [[2]]A negative exponent means one over. Eighty-one n to the eighth, to the negative one half, [[3]]is one over nine n to the fourth.',
      view: { kind: 'lines', lines: [
        { tex: R`(125k^6)^{1/3} = 125^{1/3}\,k^{6/3} = 5k^2`, at: 1 },
        { tex: R`(81n^8)^{-1/2} = \dfrac{1}{(81n^8)^{1/2}}`, at: 2 },
        { tex: R`= \dfrac{1}{9n^4}`, at: 3, glow: true },
      ] },
    },
    {
      ch: 2, say: 'Careful with even roots. An even root can never be negative. [[1]]So the square root of nine x to the tenth is three times the absolute value of x to the fifth, because x to the fifth could be negative. [[2]]But odd roots keep the sign: the cube root of negative one thousand a cubed b cubed is negative ten a b. No absolute value needed.',
      view: { kind: 'cards', title: 'Even root → absolute value', cards: [
        { head: 'Even root', tex: R`\sqrt{9x^{10}} = 3\left|x^5\right|`, at: 1 },
        { head: 'Odd root', tex: R`\sqrt[3]{-1000a^3b^3} = -10ab`, at: 2, dark: true },
      ] },
    },
    {
      ch: 3, say: 'To add or subtract, you need like radicals: the same index and the same thing inside. [[1]]Eight root x minus three root x is five root x. [[2]]But cube root six minus square root six can’t be combined. Different index. [[3]]Sometimes you have to simplify first: two times the fourth root of six x to the fifth becomes two x fourth root of six x. [[4]]Now it matches, so the total is three x fourth root of six x.',
      view: { kind: 'lines', lines: [
        { tex: R`8\sqrt x - 3\sqrt x = 5\sqrt x`, at: 1 },
        { tex: R`\sqrt[3]6 - \sqrt6 \ \text{(can't combine)}`, at: 2 },
        { tex: R`2\sqrt[4]{6x^5} + x\sqrt[4]{6x} = 2x\sqrt[4]{6x} + x\sqrt[4]{6x}`, at: 3 },
        { tex: R`= 3x\sqrt[4]{6x}`, at: 4, glow: true },
      ] },
    },
    {
      ch: 4, say: 'Your turn! Evaluate eight to the two thirds.',
      countdown: 10,
      view: { kind: 'try', tex: R`8^{2/3}`, hint: ['Bottom = root', 'Top = power', 'Root first'] },
    },
    {
      ch: 4, say: '[[1]]The bottom is three, so take the cube root of eight: two. [[2]]The top is two, so square it. [[3]]Eight to the two thirds is four.',
      view: { kind: 'lines', lines: [
        { tex: R`8^{2/3} = \left(\sqrt[3]8\right)^2`, at: 1 },
        { tex: R`= 2^2`, at: 2 },
        { tex: R`= 4`, at: 3, glow: true },
      ] },
    },
    {
      ch: 5, say: 'Recap. [[1]]a to the m over n is the nth root of a to the m: power over root. [[2]]Use the exponent rules you already know. [[3]]Even roots need absolute values; odd roots keep the sign. [[4]]Only like radicals combine, so simplify first.',
      view: { kind: 'recap', items: [
        { text: 'a^(m/n): power over root.', at: 1 },
        { text: 'The usual exponent rules work.', at: 2 },
        { text: 'Even root → |…|; odd root keeps the sign.', at: 3 },
        { text: 'Only like radicals combine. Simplify first.', at: 4 },
      ] },
    },
    {
      ch: 5, say: 'Next: multiplying binomials with radicals, and conjugates. See you there!',
      view: { kind: 'title', kicker: 'UP NEXT · LESSON 5', title: 'FOIL and', em: 'conjugates', sub: 'Practice with HW #2' },
    },
  ],
}
