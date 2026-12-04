// Lesson 5 video script: FOIL, conjugates and binomial denominators. Based on the Day 3 notes (Examples 1 and 3).
const R = String.raw
const O = '#CC5833', G = '#3d6b50'

export default {
  id: '05-conjugates',
  tag: 'UNIT 5 · LESSON 5 · CONJUGATES',
  chapters: ['FOIL', 'Conjugates', 'Rationalize', 'Your turn', 'Recap'],
  scenes: [
    {
      ch: 0, say: 'Radicals multiply just like binomials. And one special partner, the conjugate, makes the radical disappear.',
      view: { kind: 'title', kicker: 'UNIT 5 · LESSON 5', title: 'FOIL and', em: 'conjugates', sub: 'Get roots out of the denominator.' },
    },
    {
      ch: 0, say: 'Multiply two plus four root three, times one minus five root three. [[1]]First, outer, inner, last. Two, minus ten root three, plus four root three, minus twenty times root three times root three. [[2]]Root three times root three is three, so the last term is minus sixty. [[3]]Combine: negative fifty-eight minus six root three.',
      view: { kind: 'lines', lines: [
        { tex: R`(2 + 4\sqrt3)(1 - 5\sqrt3)` },
        { tex: R`= 2 - 10\sqrt3 + 4\sqrt3 - 20\,{\color{${O}}\sqrt3 \cdot \sqrt3}`, at: 1 },
        { tex: R`= 2 - 6\sqrt3 - 60`, at: 2 },
        { tex: R`= -58 - 6\sqrt3`, at: 3, glow: true },
      ] },
    },
    {
      ch: 0, say: 'Squaring is FOIL too. [[1]]Root two minus root three, squared, means times itself. [[2]]That’s two, minus two root six, plus three. [[3]]Five minus two root six. The middle terms do not disappear!',
      view: { kind: 'lines', lines: [
        { tex: R`(\sqrt2 - \sqrt3)^2` },
        { tex: R`= (\sqrt2 - \sqrt3)(\sqrt2 - \sqrt3)`, at: 1 },
        { tex: R`= 2 - 2\sqrt6 + 3`, at: 2 },
        { tex: R`= 5 - 2\sqrt6`, at: 3, glow: true },
      ] },
    },
    {
      ch: 1, say: 'The conjugate is the same binomial with the middle sign flipped. [[1]]Three plus root seven becomes three minus root seven. [[2]]Multiply them: the middle terms cancel, leaving nine minus seven. [[3]]That’s two. No radical left!',
      view: { kind: 'lines', lines: [
        { tex: R`3 + \sqrt7 \ \rightarrow\ 3 {\color{${O}}-} \sqrt7`, at: 1, box: true },
        { tex: R`(3 + \sqrt7)(3 - \sqrt7) = 9 - 3\sqrt7 + 3\sqrt7 - 7`, at: 2 },
        { tex: R`= 2`, at: 3, glow: true },
      ] },
    },
    {
      ch: 2, say: 'So use the conjugate to rationalize. Two minus root three, over four plus root three. [[1]]Multiply top and bottom by the conjugate of the bottom, four minus root three. [[2]]The bottom is sixteen minus three, thirteen. [[3]]FOIL the top: eight minus two root three minus four root three plus three. [[4]]The answer: eleven minus six root three, over thirteen.',
      view: { kind: 'lines', lines: [
        { tex: R`\dfrac{2 - \sqrt3}{4 + \sqrt3} \cdot {\color{${O}}\dfrac{4 - \sqrt3}{4 - \sqrt3}}`, at: 1 },
        { tex: R`\text{bottom: } 16 - 3 = {\color{${G}}13}`, at: 2 },
        { tex: R`\text{top: } 8 - 2\sqrt3 - 4\sqrt3 + 3`, at: 3 },
        { tex: R`= \dfrac{11 - 6\sqrt3}{13}`, at: 4, glow: true },
      ] },
    },
    {
      ch: 3, say: 'Your turn! Rationalize one over root five minus two.',
      countdown: 10,
      view: { kind: 'try', tex: R`\dfrac{1}{\sqrt5 - 2}`, hint: ['Conjugate of the bottom', 'Multiply top and bottom', 'Simplify'] },
    },
    {
      ch: 3, say: '[[1]]The conjugate is root five plus two. Multiply top and bottom. [[2]]The bottom is five minus four, which is one. [[3]]So the answer is just root five plus two.',
      view: { kind: 'lines', lines: [
        { tex: R`\dfrac{1}{\sqrt5 - 2}\cdot\dfrac{\sqrt5 + 2}{\sqrt5 + 2}`, at: 1 },
        { tex: R`= \dfrac{\sqrt5 + 2}{5 - 4}`, at: 2 },
        { tex: R`= \sqrt5 + 2`, at: 3, glow: true },
      ] },
    },
    {
      ch: 4, say: 'Recap. [[1]]Multiply radical binomials with FOIL, and remember root n times root n is n. [[2]]A conjugate flips the middle sign. [[3]]To rationalize a binomial denominator, multiply top and bottom by its conjugate, then simplify.',
      view: { kind: 'recap', items: [
        { text: 'FOIL; √n · √n = n.', at: 1 },
        { text: 'Conjugate: flip the middle sign.', at: 2 },
        { text: 'Binomial denominator? Multiply by its conjugate.', at: 3 },
      ] },
    },
    {
      ch: 4, say: 'Next: solving radical equations. Practice with HW number three first!',
      view: { kind: 'title', kicker: 'UP NEXT · LESSON 6', title: 'Radical', em: 'equations', sub: 'Practice with HW #3' },
    },
  ],
}
