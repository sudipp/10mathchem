// Chapter 3 practice bank. Answers are COMPUTED from src/electrons.js (configs, rankings, comparisons) and then re-derived
// independently by tools/keys-ch3.test.mjs. Item ids encode their meaning, e.g. c3-rv31-short-Sb or c3-a-pair-ie-Mg-Ca,
// so the test can recompute the key from the id (see the grammar in that file).
import { mc, num, txt, multi, inExam } from '../build.js'
import { CAP, EXCEPTIONS, ORDER, aufbau, compare, configOf, configText, electronCount, ionSize, orbitals, position, rank, ruleCheck, shorthand, valenceElectrons } from '../../electrons.js'
import { Zof, nameOf, ionLabel, cfg, longText, drawn, diagramLine, unpaired, occupied, sumText } from './ch3-notes.js'
import { sup } from '../../sci.js'

export const TOPIC = {
  table: 'Periodic table & families',
  rules: 'Orbitals & rules',
  diagram: 'Orbital diagrams',
  config: 'Electron configuration',
  short: 'Shorthand & exceptions',
  ion: 'Ion configurations',
  radius: 'Atomic & ionic radius',
  ie: 'Ionization energy & electronegativity',
  valence: 'Valence electrons',
}

const NOBLE_Z = [2, 10, 18, 36, 54, 86]
const EXC_Z = Object.keys(EXCEPTIONS).map(Number)
const qcode = q => (q < 0 ? 'm' : 'p') + Math.abs(q)
const TREND_CODE = { radius: 'rad', ionization: 'ie', electronegativity: 'en', affinity: 'ea' }
const TREND_TOPIC = { radius: TOPIC.radius, ionization: TOPIC.ie, electronegativity: TOPIC.ie, affinity: TOPIC.ie }
const TREND_NAME = { radius: 'atomic radius', ionization: 'first ionization energy', electronegativity: 'electronegativity', affinity: 'electron affinity' }
const pos = s => position(Zof(s))
const posText = s => `${s} (period ${pos(s).period}, group ${pos(s).group})`

// Deterministic spread of the correct answer over positions 0-3 (the validator wants no lopsided positions).
const SLOTS = [2, 0, 3, 1, 0, 3, 1, 2, 3, 1, 2, 0, 1, 2, 0, 3]
let slotIdx = 0
const slot = () => SLOTS[slotIdx++ % SLOTS.length]
// Multiple choice with `right` placed at a rotating position among three wrong answers.
function MC(id, topic, prompt, right, wrongs, why, o = {}) {
  if (wrongs.length !== 3) throw new Error(`${id}: need exactly 3 distractors`)
  const { at: forced, ...rest } = o
  const at = forced ?? slot()
  const choices = [...wrongs]
  choices.splice(at, 0, right)
  return mc(id, topic, prompt, choices, at, why, rest)
}

// ---------- configuration items ----------
const exceptionStep = Z => {
  const ex = EXCEPTIONS[Z]
  if (!ex) return []
  const d = aufbau(Z).find(([sub]) => sub === ex[1])
  return [`Exception: straight filling gives ${ex[1]}${sup(d[1])}, one electron short of ${d[1] === 4 ? 'half-full' : 'full'}, so one ${ex[0]} electron moves into ${ex[1]}: ${configText(configOf(Z))}.`]
}
function countStep(sym, q) {
  const Z = Zof(sym), n = Z - q
  if (q === 0) return `${nameOf(sym)} has atomic number ${Z}, so a neutral atom has ${Z} electrons.`
  return q > 0 ? `${nameOf(sym)} has ${Z} electrons. A charge of +${q} means it lost ${q}: ${Z} − ${q} = ${n} electrons.` : `${nameOf(sym)} has ${Z} electrons. A charge of −${-q} means it gained ${-q}: ${Z} + ${-q} = ${n} electrons.`
}
const nobleName = n => NOBLE_Z.includes(n) ? nameOf(['He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn'][NOBLE_Z.indexOf(n)]).toLowerCase() : null

function longItem(tag, sym, o = {}) {
  const Z = Zof(sym), conf = cfg(sym)
  return txt(`c3-${tag}-long-${sym}`, EXC_Z.includes(Z) ? TOPIC.short : TOPIC.config, `Write the longhand electron configuration for ${nameOf(sym)} (${sym}).`, [longText(sym)], {
    mode: 'config', hint: 'Fill sublevels in energy order and check that the superscripts add up to the atomic number.',
    steps: [countStep(sym, 0), `Fill in energy order: ${configText(aufbau(Z))}.`, ...exceptionStep(Z), `Check: ${sumText(conf)}.`], ...o,
  })
}
function shortItem(tag, sym, o = {}) {
  const Z = Zof(sym), sh = shorthand(Z), core = sh.core
  return txt(`c3-${tag}-short-${sym}`, EXC_Z.includes(Z) ? TOPIC.short : TOPIC.config, `Write the shorthand (noble-gas) electron configuration for ${nameOf(sym)} (${sym}).`, [sh.text], {
    mode: 'config', hint: 'Go up one period and all the way right for the noble gas, bracket it, then write what is left.',
    steps: [`${nameOf(sym)} is in period ${pos(sym).period}. Up one period and all the way right is ${nameOf(core).toLowerCase()} [${core}] (${Zof(core)} electrons).`, ...exceptionStep(Z), `Write the leftover ${Z - Zof(core)} electrons: ${configText(sh.rest)}.`, `Check: ${Zof(core)} + ${sh.rest.map(([, k]) => k).join(' + ')} = ${Z}.`], ...o,
  })
}
function ionItem(tag, sym, q, o = {}) {
  const Z = Zof(sym), n = Z - q, conf = cfg(sym, q), sh = shorthand(Z, q)
  if (electronCount(conf) !== n) throw new Error(`ion ${sym}${q}`)
  const lab = ionLabel(sym, q), noble = nobleName(n)
  return txt(`c3-${tag}-ion-${sym}-${qcode(q)}`, TOPIC.ion, `Write the shorthand electron configuration for the ion ${lab}.`, [sh.text], {
    mode: 'config', answer: noble ? `${sh.text}  (the same ${n} electrons as ${noble}: [${['He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn'][NOBLE_Z.indexOf(n)]}])` : sh.text,
    hint: 'First find the new number of electrons: subtract for a + charge, add for a − charge.',
    steps: [countStep(sym, q), `Write the configuration for ${n} electrons: ${configText(conf)}.`, `Shorthand: ${sh.text}${noble ? `. Because ${n} is exactly ${noble}’s electron count, [${['He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn'][NOBLE_Z.indexOf(n)]}] alone is also correct.` : '.'}`], ...o,
  })
}
// "Identify the element" from a configuration given in the prompt (the test parses the text after "Configuration: ").
function nameItem(tag, sym, confText, o = {}) {
  const Z = Zof(sym)
  return txt(`c3-${tag}-cname-${sym}`, TOPIC.config, `Identify the element. Configuration: ${confText}`, [nameOf(sym), sym], {
    answer: `${nameOf(sym)} (${sym})`, hint: 'Add the superscripts; a bracketed noble gas counts as its atomic number.',
    steps: [`Add up the electrons: ${Z} (a bracket like [Kr] counts as 36).`, `Atomic number ${Z} is ${nameOf(sym)} (${sym}).`], ...o,
  })
}

// ---------- counting items ----------
const countItem = (kind, tag, sym, prompt, value, steps, topic, o = {}) => num(`c3-${tag}-${kind}-${sym}`, topic, prompt, value, String(value), { exact: true, steps, ...o })
const valenceItem = (tag, sym, o = {}) => {
  const conf = cfg(sym), v = valenceElectrons(conf), n = Math.max(...conf.map(([s]) => Number(s[0])))
  return countItem('val', tag, sym, `How many valence electrons does a neutral ${nameOf(sym)} (${sym}) atom have?`, v, [`${configText(conf)}.`, `Outermost energy level: n = ${n}. Add the superscripts of the n = ${n} sublevels: ${conf.filter(([s]) => Number(s[0]) === n).map(([s, k]) => `${s}${sup(k)}`).join(' + ')} → ${v}.`], TOPIC.valence, o)
}
const unpairedItem = (tag, sym, o = {}) => {
  const conf = cfg(sym), u = unpaired(conf)
  return countItem('unp', tag, sym, `How many UNPAIRED electrons are in the ground-state orbital diagram of ${nameOf(sym)} (${sym})?`, u, [`${configText(conf)}.`, `Draw it (↑ first in every box of a sublevel, Hund): ${orbitals(conf).filter(x => x.boxes.some(b => b.length === 1)).map(x => `${x.sub} ${x.boxes.map(b => `[${b || ' '}]`).join('')}`).join('  ') || 'every box is ↑↓'}.`, `Count the boxes with a single arrow: ${u}.`], TOPIC.diagram, o)
}
const boxItem = (tag, sym, o = {}) => {
  const conf = cfg(sym), b = occupied(conf)
  return countItem('box', tag, sym, `In the ground-state orbital diagram of ${nameOf(sym)} (${sym}), how many orbitals (boxes) contain at least one electron?`, b, [`${configText(conf)}.`, `Boxes used: ${orbitals(conf).map(x => `${x.sub}: ${x.boxes.filter(y => y.length).length}`).join(', ')}.`, `Total = ${b}.`], TOPIC.diagram, o)
}

// ---------- orbital diagram builders ----------
const rowsOf = conf => orbitals(conf).map(({ sub, boxes }) => ({ sub, boxes: [...boxes] }))
const hundLayout = (sub, k) => {
  const m = CAP[sub[1]] / 2, ups = Math.min(k, m), downs = k - ups
  return Array.from({ length: m }, (_, i) => (i < ups ? '↑' : '') + (i < downs ? '↓' : ''))
}
const countIn = r => r.boxes.reduce((s, b) => s + b.length, 0)
// Each mutation takes the correct rows (and conf) and returns a broken copy, or null if it does not apply.
const MUT = {
  pauli(rows) {
    for (let i = rows.length - 1; i >= 0; i--) {
      const j = rows[i].boxes.findIndex(b => b === '↑↓')
      if (j >= 0) { rows[i].boxes[j] = '↑↑'; return rows }
    }
    return null
  },
  hund(rows) {
    for (let i = rows.length - 1; i >= 0; i--) {
      const r = rows[i], m = r.boxes.length, k = countIn(r)
      if (m > 1 && k >= 2 && k <= 2 * m - 2) {
        const pairs = Math.floor(k / 2)
        r.boxes = Array.from({ length: m }, (_, x) => (x < pairs ? '↑↓' : x === pairs && k % 2 ? '↑' : ''))
        return rows
      }
    }
    return null
  },
  aufbau(rows, conf) {
    if (conf.length < 2) return null
    const [lastSub, lastK] = conf.at(-1), [prevSub, prevK] = conf.at(-2)
    if (prevK !== CAP[prevSub[1]]) return null
    const dest = lastK < CAP[lastSub[1]] ? lastSub : ORDER[ORDER.indexOf(lastSub) + 1]
    const kk = Object.fromEntries(conf)
    kk[prevSub] -= 1
    kk[dest] = (kk[dest] ?? 0) + 1
    return ORDER.filter(s => kk[s] !== undefined).map(s => ({ sub: s, boxes: hundLayout(s, kk[s]) }))
  },
  fewer(rows) {
    for (let i = rows.length - 1; i >= 0; i--) {
      const r = rows[i]
      for (let j = r.boxes.length - 1; j >= 0; j--) {
        if (r.boxes[j].length) { r.boxes[j] = r.boxes[j] === '↑↓' ? '↑' : ''; return rows }
      }
    }
    return null
  },
}
const RULE_OF = { pauli: 'Pauli', hund: 'Hund', aufbau: 'Aufbau' }
function mutated(sym, kind) {
  const Z = Zof(sym), conf = configOf(Z)
  let rows
  if (kind === 'next') rows = rowsOf(configOf(Z + 1))
  else if (kind === 'prev') rows = rowsOf(configOf(Z - 1))
  else if (kind === 'plain') rows = EXC_Z.includes(Z) ? rowsOf(aufbau(Z)) : null
  else rows = MUT[kind](rowsOf(conf), conf)
  if (!rows) return null
  const found = [...new Set(ruleCheck(rows).map(x => x.rule))]
  if (RULE_OF[kind] && (found.length !== 1 || found[0] !== RULE_OF[kind])) return null
  return rows
}
const REASON = { pauli: 'one has two arrows pointing the same way in a box (Pauli)', hund: 'one pairs electrons while another box in the same sublevel is empty (Hund)', aufbau: 'one leaves a lower sublevel unfilled while a higher one has electrons (Aufbau)', next: 'one is the diagram for the NEXT element (one electron too many)', prev: 'one is the diagram for the PREVIOUS element (one electron too few)', fewer: 'one is missing an electron', plain: 'one ignores the class exception (it keeps 4s² / 5s² with d⁹ or d⁴)' }

function dpickItem(tag, sym, kinds = ['hund', 'pauli', 'aufbau', 'next', 'prev'], o = {}) {
  const conf = cfg(sym), right = drawn(rowsOf(conf))
  const wrong = []
  for (const k of kinds) {
    const rows = mutated(sym, k)
    if (!rows) continue
    const text = drawn(rows)
    if (text !== right && !wrong.some(w => w.text === text)) wrong.push({ k, text })
    if (wrong.length === 3) break
  }
  if (wrong.length < 3) throw new Error(`dpick ${sym}: only ${wrong.length} distractors`)
  return MC(`c3-${tag}-dpick-${sym}`, TOPIC.diagram, `Which orbital diagram is correct for ${nameOf(sym)} (${sym})?`, right, wrong.map(w => w.text),
    `${nameOf(sym)} has ${Zof(sym)} electrons: ${configText(conf)}. The correct diagram fills every sublevel in energy order with one ↑ per box before any ↓. Among the wrong ones: ${wrong.map(w => REASON[w.k]).join('; ')}.`, o)
}

const RULE_TEXT = { Hund: 'Hund’s rule', Pauli: 'Pauli exclusion principle', Aufbau: 'Aufbau principle', none: 'No rule is violated: the diagram is correct' }
function ruleItem(tag, sym, kind, o = {}) {
  const rows = kind === 'none' ? rowsOf(cfg(sym)) : mutated(sym, kind)
  if (!rows) throw new Error(`rule item ${sym} ${kind} not applicable`)
  const expected = kind === 'none' ? 'none' : RULE_OF[kind]
  const others = ['Hund', 'Pauli', 'Aufbau', 'none'].filter(r => r !== expected).map(r => RULE_TEXT[r])
  const why = {
    Hund: 'A pair appears in a sublevel while another orbital of the same sublevel is still empty. Hund’s rule: one electron per orbital first, then pair.',
    Pauli: 'A single orbital holds two electrons with the same spin (↑↑). Pauli: the two electrons in an orbital must have opposite spins.',
    Aufbau: 'A higher-energy sublevel has electrons while a lower-energy sublevel is not full. Aufbau: fill the lowest energy first.',
    none: 'Check all three rules: no box has ↑↑, no sublevel pairs while a box is empty, and the sublevels are filled in energy order. The diagram obeys all three, so no rule is violated.',
  }[expected]
  return MC(`c3-${tag}-rule-${sym}-${kind}`, TOPIC.rules, `The orbital diagram below was drawn for ${nameOf(sym)} (${sym}). Which rule does it violate? Diagram: ${drawn(rows)}`, RULE_TEXT[expected], others, why, o)
}

// ---------- trend builders ----------
const PAIR_Q = {
  radius: (a, b) => `Which atom has the larger atomic radius: ${a} or ${b}?`,
  ionization: (a, b) => `Which atom has the larger first ionization energy: ${a} or ${b}?`,
  electronegativity: (a, b) => `Which atom has the higher electronegativity: ${a} or ${b}?`,
  affinity: (a, b) => `Which atom has the greater electron affinity: ${a} or ${b}?`,
}
const pairId = (tag, trend, a, b, mcFlag) => `c3-${tag}-pair${mcFlag ? 'mc' : ''}-${TREND_CODE[trend]}-${a}-${b}`
function pairTxt(tag, trend, a, b, o = {}) {
  const r = compare(a, b, trend), w = r.answer
  return txt(pairId(tag, trend, a, b), TREND_TOPIC[trend], PAIR_Q[trend](a, b), [w, nameOf(w)], {
    mode: 'name', hint: 'Locate each element’s period and group first.', steps: [`${posText(a)} vs ${posText(b)}.`, r.why], ...o,
  })
}
// Reason phrases keyed by what is true of an atom relative to the other one.
const ATTR = {
  lower: x => `${x} is lower on the table, so it has more energy levels`,
  higher: x => `${x} is higher on the table, so it has fewer energy levels`,
  left: x => `${x} is further left, so fewer protons pull on the same energy level`,
  right: x => `${x} is further right, so more protons pull on the same energy level`,
}
function pairMc(tag, trend, a, b, o = {}) {
  const r = compare(a, b, trend), W = r.answer, L = W === a ? b : a
  const diff = pos(a).period !== pos(b).period, up = trend !== 'radius'
  const trueW = diff ? (up ? 'higher' : 'lower') : (up ? 'right' : 'left')
  const trueL = { lower: 'higher', higher: 'lower', left: 'right', right: 'left' }[trueW]
  const right = `${W}: ${ATTR[trueW](W)}`
  const wrongs = [`${L}: ${ATTR[trueL](L)}`, `${W}: ${ATTR[trueL](W)}`, `${L}: ${ATTR[trueW](L)}`]
  return MC(pairId(tag, trend, a, b, true), TREND_TOPIC[trend], `${PAIR_Q[trend](a, b)} Choose the answer with the correct reason.`, right, wrongs, `${r.why} Check the positions: ${posText(a)} and ${posText(b)}.`, o)
}
function rankTxt(tag, trend, list, o = {}) {
  const order = rank(list, trend)
  return txt(`c3-${tag}-rank-${TREND_CODE[trend]}-${list.join('-')}`, TREND_TOPIC[trend], `Rank these atoms from smallest to largest ${TREND_NAME[trend]}: ${list.join(', ')}.`, [order.join(', ')], {
    mode: 'order', answer: order.join(' < '), hint: 'Type the symbols separated by commas, smallest first.',
    steps: [`Positions: ${list.map(posText).join('; ')}.`, trend === 'radius' ? 'Radius is bigger lower on the table (more levels) and, within a period, further left.' : `${TREND_NAME[trend][0].toUpperCase()}${TREND_NAME[trend].slice(1)} is bigger higher on the table (fewer levels) and, within a period, further right.`, `Smallest → largest: ${order.join(' < ')}.`], ...o,
  })
}
function sizeMc(tag, sym, q, o = {}) {
  const r = ionSize(sym, q), ion = ionLabel(sym, q)
  const atomWins = q > 0
  const right = atomWins ? `${sym} (the neutral atom)` : `${ion} (the ion)`
  return MC(`c3-${tag}-size-${sym}-${qcode(q)}`, TOPIC.radius, `Which particle has the larger radius: ${sym} or ${ion}?`, right,
    [atomWins ? `${ion} (the ion)` : `${sym} (the neutral atom)`, 'They are the same size, because the protons are the same', 'It cannot be decided without the actual radii'], r.why, o)
}

// ---------- families / vocabulary ----------
const FAMILIES = {
  alkali: ['alkali metals', 'alkali metal', 'alkali'],
  alkaline: ['alkaline earth metals', 'alkaline earth metal', 'alkaline earth', 'alkaline earths'],
  transition: ['transition metals', 'transition metal', 'transition', 'transition elements'],
  halogen: ['halogens', 'halogen'],
  noble: ['noble gases', 'noble gas', 'noble'],
}
const familyKey = sym => {
  const { group } = pos(sym)
  if (Zof(sym) === 1) return null
  if (group === 1) return 'alkali'
  if (group === 2) return 'alkaline'
  if (group >= 3 && group <= 12) return 'transition'
  if (group === 17) return 'halogen'
  if (group === 18) return 'noble'
  return null
}
const FAM_LABEL = { alkali: 'alkali metals', alkaline: 'alkaline earth metals', transition: 'transition metals', halogen: 'halogens', noble: 'noble gases' }
const famPart = sym => ({ label: `${nameOf(sym)} (${sym})`, type: 'txt', accepts: FAMILIES[familyKey(sym)], mode: 'name' })
const famSteps = syms => syms.map(s => `${nameOf(s)} is in group ${pos(s).group} → ${FAM_LABEL[familyKey(s)]}.`)
function dmulti(tag, sym, o = {}) {
  const conf = cfg(sym), Z = Zof(sym), u = unpaired(conf), b = occupied(conf)
  return multi(`c3-${tag}-dmulti-${sym}`, TOPIC.diagram, `Orbital diagram worksheet: ${nameOf(sym)} (${sym}). Draw the diagram on paper, then answer from it.`, [
    { label: '# of electrons', type: 'num', value: Z, exact: true },
    { label: 'Configuration (longhand or shorthand)', type: 'txt', accepts: [longText(sym)], mode: 'config' },
    { label: 'Unpaired electrons', type: 'num', value: u, exact: true },
    { label: 'Boxes (orbitals) holding electrons', type: 'num', value: b, exact: true },
  ], {
    answer: `${Z} electrons · ${longText(sym)} · ${u} unpaired · ${b} boxes in use  |  ${diagramLine(conf)}`,
    steps: [countStep(sym, 0), `Fill in energy order: ${configText(aufbau(Z))}.`, ...exceptionStep(Z), `Diagram: ${diagramLine(conf)}.`, `Unpaired = boxes with a single arrow: ${u}. Boxes holding electrons: ${b}.`], ...o,
  })
}

const S = n => ({ source: `Unit 3 Exam Review #${n}` })
// Append one worked-step line to a text/num item (mc items carry `why` instead).
const withStep = (item, line) => (item.steps ? { ...item, steps: [...item.steps, line] } : { ...item, why: `${item.why} ${line}` })
const drill = []
const add = (...xs) => drill.push(...xs.flat())

// ===== Unit 3 Exam Review, recreated (problem 11 does not exist on the teacher's sheet) =====
add(
  multi('c3-rv01-fact', TOPIC.valence, 'The number of valence electrons in helium is ___, but the number of valence electrons in all other noble gases is ___.', [
    { label: 'Helium', type: 'num', value: 2, exact: true },
    { label: 'All other noble gases', type: 'num', value: 8, exact: true },
  ], { steps: ['Helium is 1s²: its only energy level is full with 2 electrons.', 'Every other noble gas ends in ns² np⁶ = 8 valence electrons.'], ...S(1) }),
  num('c3-rv02-fact', TOPIC.rules, 'In any p sublevel (block), how many p orbitals are there?', 3, '3', { exact: true, steps: ['A p sublevel is made of three orbitals (px, py, pz).', 'Each holds 2 electrons, which is why the p-block is 6 columns wide.'], ...S(2) }),
  num('c3-rv03-fact', TOPIC.rules, 'What is the maximum number of electrons possible in any p sublevel (block)?', 6, '6', { exact: true, steps: ['3 orbitals in a p sublevel.', '3 × 2 electrons per orbital = 6.'], ...S(3) }),
  MC('c3-rv04-fact', TOPIC.rules, 'A 3d orbital has (more, less) energy than a 4s orbital. Which statement is correct?', 'MORE energy: 4s is lower in energy, so 4s fills before 3d',
    ['LESS energy: 3d is lower in energy, so 3d fills before 4s', 'The SAME energy: 3d and 4s fill together', 'It depends on whether the atom is a metal or a nonmetal'],
    'The filling order is … 3p, 4s, 3d, 4p …: 4s is filled first because it has lower energy, so 3d has more energy than 4s.', S(4)),
  txt('c3-rv05-fact', TOPIC.config, 'In sodium, the block (sublevel) with the highest energy is the ____.', ['3s'], { mode: 'name', steps: [`Sodium has 11 electrons: ${longText('Na')}.`, 'The last sublevel filled is the highest in energy: 3s.'], hint: 'Write the number and letter, like 2p.', ...S(5) }),
  multi('c3-rv06-fact', TOPIC.config, 'The element having atomic number 36 is ___. The number of electrons in its 3d sublevel is ___.', [
    { label: 'Element', type: 'txt', accepts: ['krypton', 'Kr'], mode: 'name' },
    { label: 'Electrons in 3d', type: 'num', value: 10, exact: true },
  ], { steps: ['Atomic number 36 is krypton, a noble gas.', `${longText('Kr')}: the 3d sublevel is full, 3d¹⁰.`], ...S(6) }),
  num('c3-rv07-fact', TOPIC.rules, 'No more than ___ electrons can fill an orbital.', 2, '2', { exact: true, steps: ['Pauli exclusion principle: an orbital holds a maximum of two electrons.', 'They must have opposite spins (↑↓).'], ...S(7) }),
  nameItem('rv08', 'K', '1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹', { prompt: 'The electron configuration below is that of which element? Configuration: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹', steps: ['Add the superscripts: 2 + 2 + 6 + 2 + 6 + 1 = 19.', 'Atomic number 19 is potassium (K). It ends in 4s¹: period 4, group 1.'], ...S(8) }),
  multi('c3-rv09-ident-Ga', TOPIC.valence, 'The configuration below is that of which element, and how many electrons does it contain in its outermost shell? Configuration: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p¹', [
    { label: 'Element', type: 'txt', accepts: ['gallium', 'Ga'], mode: 'name' },
    { label: 'Electrons in outermost shell', type: 'num', value: 3, exact: true },
  ], { steps: ['Add the superscripts: 2 + 2 + 6 + 2 + 6 + 2 + 10 + 1 = 31 → gallium (Ga).', 'Outermost shell is n = 4: 4s² 4p¹ = 3 electrons. The 3d¹⁰ is in the third level, so it does not count.'], ...S(9) }),
  MC('c3-rv10-fact', TOPIC.rules, 'Which of these sublevels has the lowest energy?', '2s', ['3d', '3p', '2p'], 'The filling order is 1s, 2s, 2p, 3s, 3p, 4s, 3d …; of the four choices 2s comes first, so it has the lowest energy.', S(10)),
  num('c3-rv12-cval-S', TOPIC.valence, 'Base your answer on this neutral atom. What is its number of valence electrons? Configuration: 1s² 2s² 2p⁶ 3s² 3p⁴', 6, '6', { exact: true, steps: ['The outermost energy level is n = 3.', '3s² + 3p⁴ = 2 + 4 = 6 valence electrons.'], ...S(12) }),
  num('c3-rv13-clevel-S', TOPIC.config, 'Base your answer on this neutral atom. What is the total number of electrons in its second energy level? Configuration: 1s² 2s² 2p⁶ 3s² 3p⁴', 8, '8', { exact: true, steps: ['The second energy level contains 2s and 2p.', '2s² + 2p⁶ = 2 + 6 = 8 electrons.'], ...S(13) }),
  nameItem('rv14', 'S', '1s² 2s² 2p⁶ 3s² 3p⁴', { prompt: 'Base your answer on this neutral atom. What element is it? Configuration: 1s² 2s² 2p⁶ 3s² 3p⁴', steps: ['Add the superscripts: 2 + 2 + 6 + 2 + 4 = 16.', 'Atomic number 16 is sulfur (S).'], ...S(14) }),
  nameItem('rv15', 'Rb', '1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁶ 5s¹', S(15)),
  nameItem('rv16', 'Si', '1s² 2s² 2p⁶ 3s² 3p²', S(16)),
  nameItem('rv17', 'Ag', '[Kr] 5s¹ 4d¹⁰', { steps: ['[Kr] stands for krypton’s 36 electrons: 36 + 1 + 10 = 47.', 'Atomic number 47 is silver (Ag).', 'Silver is a class exception like copper: 5s¹ 4d¹⁰ instead of 5s² 4d⁹.'], topic: TOPIC.short, ...S(17) }),
)

const VOCAB = [
  [18, 'The principle that electrons fill the lowest energy orbitals first.', ['Aufbau principle', 'Aufbau', 'Aufbau rule', "Aufbau's principle", 'Aufbau’s principle', 'Lazy Tenant Rule', 'Lazy Tenant'], 'Aufbau principle (the “Lazy Tenant Rule”)', TOPIC.rules],
  [19, 'Each orbital can hold TWO electrons with opposite spins.', ['Pauli exclusion principle', 'Pauli exclusion', 'Pauli principle', 'Pauli', 'Pauli exclusion rule', "Pauli's exclusion principle", 'Pauli’s exclusion principle'], 'Pauli exclusion principle', TOPIC.rules],
  [20, 'When filling sublevels, fill each orbital with one electron before you start pairing them.', ["Hund's rule", 'Hund’s rule', 'Hund rule', 'Hunds rule', 'Hund', "Hund's principle", 'Empty Bus Seat Rule', 'Empty Bus Seat'], 'Hund’s rule (the “Empty Bus Seat Rule”)', TOPIC.rules],
  [21, 'A term describing the outermost electrons in an atom.', ['valence electrons', 'valence electron', 'valence'], 'Valence electrons', TOPIC.valence],
  [22, 'Classification of elements found to the left of the “stair-step” line.', ['metals', 'metal'], 'Metals', TOPIC.table],
  [23, 'Classification of elements found to the right of the “stair-step” line.', ['nonmetals', 'nonmetal', 'non-metals', 'non-metal'], 'Nonmetals', TOPIC.table],
  [24, 'The section of the periodic table that includes only the elements in the d-block.', ['transition metals', 'transition metal', 'transition elements', 'transition'], 'Transition metals', TOPIC.table],
]
add(VOCAB.map(([n, def, ok, shown, topic]) => txt(`c3-rv${n}-vocab`, topic, `Name the term described: ${def}`, ok, {
  mode: 'name', answer: shown, steps: [`Term: ${shown}.`, 'Learn it in both directions: say the definition from the term and the term from the definition.'], ...S(n),
})))

// Review #25-27: orbital diagrams for Mg, Si, Ti, asked as graded questions.
const DIAG_KINDS = { Mg: ['pauli', 'aufbau', 'next', 'prev'], Si: ['hund', 'pauli', 'aufbau', 'next'], Ti: ['hund', 'aufbau', 'pauli', 'prev'] }
for (const [n, sym] of [[25, 'Mg'], [26, 'Si'], [27, 'Ti']]) {
  add(dpickItem(`rv${n}`, sym, DIAG_KINDS[sym], S(n)), unpairedItem(`rv${n}`, sym, S(n)), boxItem(`rv${n}`, sym, S(n)))
}
// Review #28-39: configurations
add(
  ['N', 'K', 'Cr'].map((s, i) => longItem(`rv${28 + i}`, s, S(28 + i))),
  ['Sb', 'Bi', 'Tc', 'Ge'].map((s, i) => shortItem(`rv${31 + i}`, s, S(31 + i))),
  [['Te', -2], ['B', 3], ['Ba', 2], ['Br', -1], ['K', 1]].map(([s, q], i) => ionItem(`rv${35 + i}`, s, q, S(35 + i))),
)
// Review #40-52: trends
add(
  pairTxt('rv40', 'radius', 'C', 'Sn', S(40)), pairTxt('rv41', 'radius', 'Sr', 'In', S(41)),
  rankTxt('rv42', 'radius', ['Li', 'K', 'Cs', 'O'], S(42)), withStep(rankTxt('rv43', 'radius', ['Fe', 'P', 'Ra', 'Ti'], S(43)), 'Fe vs Ti is decided by the class rule: same period, so the atom further LEFT (Ti) is larger.'),
  pairTxt('rv44', 'ionization', 'Fr', 'Ne', S(44)), pairTxt('rv45', 'ionization', 'Na', 'Si', S(45)),
  rankTxt('rv46', 'ionization', ['Ar', 'Xe', 'Ba', 'Sn'], S(46)), rankTxt('rv47', 'ionization', ['Mg', 'C', 'F', 'Sr'], S(47)),
  pairTxt('rv48', 'electronegativity', 'Cs', 'W', S(48)), pairTxt('rv49', 'electronegativity', 'Fe', 'As', S(49)), pairTxt('rv50', 'electronegativity', 'Na', 'Si', S(50)),
  sizeMc('rv51', 'Mg', 2, S(51)),
  withStep(sizeMc('rv52', 'I', -1, S(52)), 'The review prints “I vs. I”; read it as I vs I⁻ (the atom vs its anion).'),
  multi('c3-rv53-fams', TOPIC.table, 'Review #53 (label the table): name the family of each element: sodium, calcium, iron, chlorine, argon.', ['Na', 'Ca', 'Fe', 'Cl', 'Ar'].map(famPart), {
    steps: famSteps(['Na', 'Ca', 'Fe', 'Cl', 'Ar']), source: 'Unit 3 Exam Review (label the periodic table)',
  }),
)
// ===== Periodic Trends worksheet =====
const WT = n => ({ source: `Periodic Trends WS #${n}` })
const LETTERS = 'abcdefgh'
const RAD_PAIRS = [['Li', 'K'], ['Ca', 'Ni'], ['Ga', 'B'], ['O', 'C'], ['Cl', 'Br'], ['Be', 'Ba'], ['Si', 'S'], ['Fe', 'Au']]
const IE_PAIRS = [['Na', 'O'], ['Be', 'Ba'], ['Ar', 'F'], ['Cu', 'Ra'], ['I', 'Ne'], ['K', 'V'], ['Ca', 'Fr'], ['W', 'Se']]
add(
  RAD_PAIRS.map(([a, b], i) => (i % 2 ? pairMc : pairTxt)(`wst1${LETTERS[i]}`, 'radius', a, b, WT(`1${LETTERS[i]}`))),
  rankTxt('wst05', 'radius', ['Mg', 'Na', 'P', 'Si', 'Ar'], WT(5)),
  [['Na', 1], ['S', -2], ['I', -1], ['Al', 3]].map(([s, q], i) => sizeMc(`wst9${LETTERS[i]}`, s, q, WT(`9${LETTERS[i]}`))),
  IE_PAIRS.map(([a, b], i) => (i % 2 ? pairTxt : pairMc)(`wst12${LETTERS[i]}`, 'ionization', a, b, WT(`12${LETTERS[i]}`))),
  [['Be', 'Mg', 'Sr'], ['Bi', 'Cs', 'Ba'], ['Na', 'Al', 'S']].map((l, i) => rankTxt(`wst13${LETTERS[i]}`, 'ionization', l, WT(`13${LETTERS[i]}`))),
  pairMc('wst16a', 'electronegativity', 'Cl', 'F', WT('16a')), pairTxt('wst16b', 'electronegativity', 'C', 'N', WT('16b')),
  txt('c3-wst16c-fact', TOPIC.ie, 'Which element has the higher electronegativity: Mg or Ne?', ['Mg', 'Magnesium'], {
    mode: 'name', hint: 'Think about whether a noble gas forms bonds.', ...WT('16c'),
    steps: ['Ne is a noble gas: its outer level is full, it rarely bonds, and noble gases are usually left out of electronegativity.', 'Mg is the only one of the pair with an electronegativity value, so the answer is Mg.', 'If you only used the arrow (further right = higher), Ne would look bigger; the class rule excludes the noble gases, so write Mg and say why.'],
  }),
  pairTxt('wst16d', 'electronegativity', 'As', 'Ca', WT('16d')),
  rankTxt('wst19', 'affinity', ['Br', 'Sb', 'I', 'Te', 'Cl'], WT(19)),
)
// Worksheet "explain it" questions as multiple choice.
const CONCEPTS = [
  [2, TOPIC.radius, 'What is the periodic trend for atomic size from top to bottom in a group, and from left to right in a period?', 'It increases down a group and decreases from left to right across a period',
    ['It decreases down a group and increases from left to right across a period', 'It increases both down a group and from left to right across a period', 'It decreases both down a group and from left to right across a period'],
    'Each period adds an energy level (bigger down a group), while more protons pull the same level tighter across a period (smaller left to right).'],
  [3, TOPIC.radius, 'Why do atoms get smaller as you move from left to right in a period?', 'More protons pull the same energy level in tighter',
    ['Each atom has one more energy level than the one before', 'Atoms lose electrons as you move to the right', 'The extra neutrons compress the electron cloud'],
    'Across a period the number of energy levels stays the same but the nuclear charge grows, so the cloud is pulled closer.'],
  [4, TOPIC.radius, 'Why do atoms get larger as you move down a group?', 'Each period adds an energy level, so outer electrons are farther away and more shielded',
    ['Each period adds protons that push the electrons outward', 'Atoms lower in a group have gained electrons and are anions', 'The nucleus gets weaker because it has more neutrons'],
    'The outer electrons occupy a higher energy level (farther from the nucleus) and inner electrons shield them from the nucleus.'],
  [6, TOPIC.radius, 'Which of these defines an ion?', 'An atom (or group of atoms) with a charge because it has gained or lost electrons',
    ['An atom with a different number of neutrons than usual', 'An atom that has gained or lost protons', 'Any atom from the right-hand side of the periodic table'],
    'An ion has a charge because the electrons no longer match the protons. Protons never change in chemical reactions; atoms with different neutrons are isotopes.'],
  [7, TOPIC.radius, 'What is the difference between a cation and an anion?', 'A cation is positive (it lost electrons); an anion is negative (it gained electrons)',
    ['A cation is negative (it gained electrons); an anion is positive (it lost electrons)', 'A cation has more protons than an anion, and they have the same number of electrons', 'A cation is a neutral metal atom and an anion is a neutral nonmetal atom'],
    'Cation = positive ion (lost electrons, usually a metal). Anion = negative ion (gained electrons, usually a nonmetal).'],
  [8, TOPIC.radius, 'How does the size of an ion compare with its neutral atom, and how does that depend on the charge?', 'Cations are smaller than their atoms and anions are larger; the more electrons lost or gained, the bigger the change',
    ['Cations are larger than their atoms and anions are smaller', 'Ions are always the same size as their atoms, because the protons do not change', 'Both cations and anions are smaller than their atoms'],
    'A cation has lost electrons (often its whole outer level) so the same protons pull the rest tighter; an anion gained electrons, so repulsion expands the cloud.'],
  [10, TOPIC.ie, 'What is first ionization energy?', 'The energy needed to remove the first (outermost) electron from a neutral atom',
    ['The energy released when an atom gains its first electron', 'The energy needed to remove every valence electron from an atom', 'The ability of an atom to attract shared electrons in a chemical bond'],
    'Ionization energy = energy to REMOVE an electron; the first ionization energy removes the first, outermost one. Gaining is electron affinity; sharing is electronegativity.'],
  [11, TOPIC.ie, 'What is the periodic trend for first ionization energy?', 'It increases going up a group and going left to right across a period',
    ['It increases going down a group and going left to right across a period', 'It increases going up a group and going right to left across a period', 'It increases going down a group and going right to left across a period'],
    'Ionization energy increases up and to the right: small atoms with many protons hold their electrons tightly.'],
  [14, TOPIC.ie, 'What is electronegativity?', 'The ability of an atom to attract shared electrons in a chemical bond',
    ['The energy needed to remove an electron from an atom', 'The energy change when an atom gains an electron', 'The number of electrons in the outermost energy level'],
    'Electronegativity is about electrons SHARED in a bond. Removing is ionization energy; gaining is electron affinity; outermost electrons are valence electrons.'],
  [15, TOPIC.ie, 'What is the periodic trend for electronegativity?', 'It increases going up a group and left to right across a period (fluorine is highest)',
    ['It increases going down a group and left to right across a period', 'It increases going up a group and right to left across a period (cesium is highest)', 'It stays the same down a group and increases right to left'],
    'Electronegativity follows the same direction as ionization energy: up and to the right, with fluorine the most electronegative element.'],
  [17, TOPIC.ie, 'What is electron affinity?', 'The energy change that occurs when an atom gains an electron',
    ['The energy needed to remove an electron from an atom', 'The ability of an atom to attract shared electrons in a bond', 'The attraction between a positive ion and a negative ion'],
    'Electron affinity is about GAINING an electron. Do not confuse it with ionization energy (removing) or electronegativity (sharing).'],
  [18, TOPIC.ie, 'What is the general periodic trend for electron affinity?', 'It generally increases going up a group and left to right across a period, with the halogens greatest',
    ['It increases going down a group and right to left across a period, with the alkali metals greatest', 'It increases going up a group and right to left across a period, with the noble gases greatest', 'It does not change across the periodic table'],
    'Electron affinity generally follows up-and-to-the-right, so the halogens (which need just one electron) have the greatest values. Noble gases are left out.'],
]
add(CONCEPTS.map(([n, topic, q, right, wrongs, why]) => MC(`c3-wst${String(n).padStart(2, '0')}-fact`, topic, q, right, wrongs, why, WT(n))))

// ===== Orbital Diagram worksheet and Orbital & Electron Configuration worksheet =====
const OD = { source: 'Orbital Diagram WS' }, OEC = { source: 'Orbital & Electron Configuration WS' }
add(
  ['N', 'Al', 'Cu', 'Xe', 'Mg', 'Mn', 'F', 'Ba', 'Zn', 'Sn', 'S', 'K'].map(s => dmulti('wsd', s, s === 'Cu' ? { ...OD, hint: 'Copper is a class exception: 4s¹ 3d¹⁰.' } : OD)),
  dpickItem('wsc', 'Cu', ['plain', 'pauli', 'next', 'prev'], OEC), dpickItem('wsc', 'S', ['hund', 'pauli', 'aufbau', 'next'], OEC), dpickItem('wsc', 'Al', ['pauli', 'aufbau', 'next', 'prev'], OEC),
  ionLongItem('wsc', 'Be', 0, OEC), ionLongItem('wsc', 'O', -2, OEC), ionLongItem('wsc', 'Al', 3, OEC), ionLongItem('wsc', 'Fe', 0, OEC),
  ['Cr', 'Br', 'Mg', 'Cu'].map(s => shortItem('wsc', s, OEC)),
)
function ionLongItem(tag, sym, q, o = {}) {
  const Z = Zof(sym), n = Z - q, conf = cfg(sym, q), lab = ionLabel(sym, q)
  if (q === 0) return longItem(tag, sym, o)
  return txt(`c3-${tag}-ionlong-${sym}-${qcode(q)}`, TOPIC.ion, `Write the longhand electron configuration for the ion ${lab}.`, [longText(sym, q)], {
    mode: 'config', hint: 'Find the number of electrons first: subtract for +, add for −.',
    steps: [countStep(sym, q), `Fill ${n} electrons in energy order: ${configText(conf)}.`, `Check: ${sumText(conf)}.`], ...o,
  })
}
// ===== Extra drill: facts, counting, families, diagrams, rules, ions, trends =====
const X = { source: 'Chapter 3 practice' }
add(
  MC('c3-x01-fact', TOPIC.rules, 'Which of these sublevels has the HIGHEST energy: 4s, 3p, 2p or 3s?', '4s', ['3p', '2p', '3s'], 'The filling order is 2p, 3s, 3p, 4s: 4s is filled last of these, so it has the highest energy.', X),
  num('c3-x02-fact', TOPIC.rules, 'How many orbitals are in a d sublevel?', 5, '5', { exact: true, steps: ['The d-block is 10 columns wide.', '10 electrons ÷ 2 electrons per orbital = 5 orbitals.'], ...X }),
  num('c3-x03-fact', TOPIC.rules, 'What is the maximum number of electrons an f sublevel can hold?', 14, '14', { exact: true, steps: ['An f sublevel has 7 orbitals.', '7 orbitals × 2 electrons = 14.'], ...X }),
  num('c3-x04-fact', TOPIC.rules, 'What is the maximum number of electrons the third energy level (n = 3) can hold?', 18, '18', { exact: true, steps: ['Level 3 has 3s (2), 3p (6) and 3d (10).', '2 + 6 + 10 = 18 (also 2n² = 2 × 9).'], ...X }),
  MC('c3-x05-fact', TOPIC.rules, 'In the notation 2p⁴, what do the 2, the p and the 4 mean?', '2 = energy level (period); p = sublevel (block); 4 = number of electrons (4th column of the p-block)',
    ['2 = number of electrons; p = period; 4 = energy level', '2 = number of orbitals; p = proton; 4 = group number', '2 = sublevel; p = energy level; 4 = number of orbitals'],
    '2p⁴ reads “period 2, p block, 4th column”: the superscript counts electrons, which is also the column in the block.', X),
  txt('c3-x06-fact', TOPIC.config, 'In an iron atom, which sublevel has the highest energy?', ['3d'], { mode: 'name', steps: [`Iron: ${longText('Fe')}.`, 'The last sublevel filled in energy order is 3d (even though the outermost energy LEVEL is n = 4).'], ...X }),
  MC('c3-x07-fact', TOPIC.rules, 'Which sublevel is filled immediately after 3p?', '4s', ['3d', '4p', '3s'], 'The filling order is 3s, 3p, 4s, 3d, 4p. Argon completes 3p; potassium and calcium then fill 4s.', X),
  MC('c3-x08-fact', TOPIC.rules, 'Which list shows the sublevels in the correct filling order?', '1s 2s 2p 3s 3p 4s 3d 4p', ['1s 2s 2p 3s 3p 3d 4s 4p', '1s 2s 3s 2p 3p 4s 3d 4p', '1s 2s 2p 3s 3p 4s 4p 3d'],
    'Filling order: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p. 4s comes before 3d.', X),
  MC('c3-x09-fact', TOPIC.rules, 'In period 5, which d sublevel is being filled?', '4d', ['5d', '3d', '6d'], 'The d-block is one level behind: period 4 → 3d, period 5 → 4d, period 6 → 5d.', X),
  MC('c3-x10-fact', TOPIC.rules, 'The class nickname “Empty Bus Seat Rule” belongs to which rule?', 'Hund’s rule', ['Pauli exclusion principle', 'Aufbau principle', 'The octet rule'], 'Passengers take empty seats alone before sitting next to someone: one electron in each orbital of a sublevel before pairing (Hund).', X),
  num('c3-x11-fact', TOPIC.rules, 'How many sublevels are in the third energy level (n = 3)?', 3, '3', { exact: true, steps: ['Energy level n has n sublevels.', 'Level 3: 3s, 3p, 3d → 3 sublevels.'], ...X }),
  MC('c3-x12-fact', TOPIC.table, 'How many columns wide is the d-block (the transition metals)?', '10', ['6', '14', '2'], 'The d sublevel has 5 orbitals × 2 electrons = 10 electrons, so the d-block is 10 columns wide (groups 3–12).', X),
  MC('c3-x13-fact', TOPIC.table, 'Which of these is NOT an alkali metal?', 'Hydrogen', ['Lithium', 'Sodium', 'Rubidium'], 'Hydrogen is in group 1 but is a nonmetal gas; the alkali metals are group 1 without hydrogen.', X),
  MC('c3-x14-fact', TOPIC.table, 'Which element is a transition metal?', 'Iron (Fe)', ['Calcium (Ca)', 'Aluminum (Al)', 'Germanium (Ge)'], 'Fe is in group 8, inside the d-block (groups 3–12). Ca is group 2, Al group 13, Ge group 14.', X),
  MC('c3-x15-fact', TOPIC.table, 'On the periodic table, where are the metals and the nonmetals?', 'Metals are left of the stair-step line; nonmetals are right of it', ['Metals are right of the stair-step line; nonmetals are left of it', 'Metals are in the top rows; nonmetals are in the bottom rows', 'Metals are in the s-block only; nonmetals are everything else'],
    'The stair-step line starts at boron; metals are to its left and nonmetals to its right.', X),
  MC('c3-x16-fact', TOPIC.table, 'Which family of elements has 7 valence electrons?', 'The halogens', ['The alkali metals', 'The alkaline earth metals', 'The noble gases'], 'Halogens are group 17: ns² np⁵ = 7 valence electrons. Alkali = 1, alkaline earth = 2, noble gases = 8 (He 2).', X),
  MC('c3-x17-fact', TOPIC.ie, 'Which element has the highest electronegativity?', 'Fluorine', ['Oxygen', 'Chlorine', 'Francium'], 'Electronegativity increases up and to the right (noble gases excluded); fluorine is at the top right and is the highest.', X),
  ['Cl', 'Al', 'Kr', 'Sn'].map(s => valenceItem('x', s, X)),
  ['N', 'Fe', 'Cr', 'Zn'].map(s => unpairedItem('x', s, X)),
  ['N', 'Cl', 'Fe'].map(s => boxItem('x', s, X)),
  ['Br', 'Mg', 'Au', 'Rn', 'Rb'].map(s => txt(`c3-x-fam-${s}`, TOPIC.table, `Name the family of ${nameOf(s)} (${s}): alkali metal, alkaline earth metal, transition metal, halogen or noble gas.`, FAMILIES[familyKey(s)], { mode: 'name', answer: FAM_LABEL[familyKey(s)], steps: famSteps([s]), ...X })),
  dpickItem('x', 'N', ['hund', 'pauli', 'aufbau', 'next'], X), dpickItem('x', 'O', ['hund', 'pauli', 'aufbau', 'next'], X), dpickItem('x', 'Cl', ['hund', 'pauli', 'aufbau', 'prev'], X), dpickItem('x', 'Cr', ['plain', 'next', 'prev', 'fewer'], X),
  ruleItem('x', 'O', 'hund', X), ruleItem('x', 'Cl', 'pauli', X), ruleItem('x', 'Na', 'aufbau', X), ruleItem('x', 'N', 'none', X), ruleItem('x', 'C', 'hund', X), ruleItem('x', 'S', 'pauli', X),
  ionItem('x', 'P', -3, { source: 'Class notes: Ion Configuration (P³⁻)' }), ionItem('x', 'Na', 1, X), ionItem('x', 'F', -1, X), ionItem('x', 'S', -2, X),
  [['S', -2, 18], ['Mg', 2, 10], ['N', -3, 10]].map(([s, q, n]) => num(`c3-x-elec-${s}-${qcode(q)}`, TOPIC.ion, `How many electrons does the ion ${ionLabel(s, q)} have?`, n, String(n), { exact: true, steps: [countStep(s, q), `${Zof(s)} ${q > 0 ? '−' : '+'} ${Math.abs(q)} = ${n}.`], ...X })),
  MC('c3-x18-fact', TOPIC.ion, 'Which ion has exactly the same electron configuration as a neon atom (1s² 2s² 2p⁶)?', 'F⁻', ['Cl⁻', 'K⁺', 'Li⁺'], 'F⁻ has 9 + 1 = 10 electrons, like neon. Cl⁻ and K⁺ have 18 (argon) and Li⁺ has 2 (helium).', X),
  MC('c3-x19-fact', TOPIC.ion, 'The sulfide ion S²⁻ has the same number of electrons as which atom?', 'Argon', ['Neon', 'Krypton', 'Chlorine'], 'S²⁻ has 16 + 2 = 18 electrons, the same as argon (18). A neutral chlorine atom has 17.', X),
  pairTxt('x', 'radius', 'Rb', 'Br', X), pairMc('x', 'radius', 'N', 'P', X), pairTxt('x', 'radius', 'Al', 'Cl', X),
  pairTxt('x', 'ionization', 'He', 'Ne', X), pairMc('x', 'ionization', 'Li', 'Cs', X), pairTxt('x', 'ionization', 'Mg', 'S', X), pairMc('x', 'ionization', 'Kr', 'Br', X),
  pairTxt('x', 'electronegativity', 'O', 'S', X), pairMc('x', 'electronegativity', 'N', 'As', X), pairTxt('x', 'electronegativity', 'Ca', 'Ga', X), pairTxt('x', 'electronegativity', 'Br', 'Se', X),
  pairTxt('x', 'affinity', 'Cl', 'Br', X), pairMc('x', 'affinity', 'Se', 'Te', X), pairTxt('x', 'affinity', 'Cl', 'I', X),
  rankTxt('x', 'radius', ['Na', 'Mg', 'Al', 'Cl'], X), rankTxt('x', 'ionization', ['Rb', 'K', 'Na', 'Li'], X), rankTxt('x', 'electronegativity', ['Na', 'Al', 'P', 'Cl'], X), rankTxt('x', 'affinity', ['Cl', 'Br', 'I'], X),
  sizeMc('x', 'Cl', -1, X), sizeMc('x', 'Ca', 2, X),
)
export const DRILL = drill

// ---------- builders used only by the cumulative sets ----------
// Multiple choice: which longhand configuration is right? Distractors are the typical slips (one electron too many / too few, or an over-filled sublevel).
function cfgMc(tag, sym, o = {}) {
  const Z = Zof(sym), conf = configOf(Z)
  const edit = (i, d) => conf.map(([s, k], j) => [s, j === i ? k + d : k]).filter(([, k]) => k > 0)
  const last = conf.length - 1
  const wrongs = [edit(last, 1), edit(last, -1), edit(last - 1, 1).map(([s, k], j, a) => (j === a.length - 1 ? [s, k - 1] : [s, k])).filter(([, k]) => k > 0)].map(configText)
  const right = configText(conf)
  if (new Set([right, ...wrongs]).size !== 4) throw new Error(`cfgMc ${sym}: distractors not distinct`)
  return MC(`c3-${tag}-cfgmc-${sym}`, EXC_Z.includes(Z) ? TOPIC.short : TOPIC.config, `Which is the correct longhand electron configuration for ${nameOf(sym)} (${sym})?`, right, wrongs,
    `${nameOf(sym)} has ${Z} electrons: ${right} (${sumText(conf)}). The wrong choices have too many or too few electrons or over-fill a sublevel.`, o)
}
function smulti(tag, sym, o = {}) {
  const conf = cfg(sym), sh = shorthand(Zof(sym))
  return multi(`c3-${tag}-smulti-${sym}`, TOPIC.short, `${nameOf(sym)} (${sym}): give its shorthand electron configuration, its number of valence electrons and its number of unpaired electrons.`, [
    { label: 'Shorthand configuration', type: 'txt', accepts: [sh.text], mode: 'config' },
    { label: 'Valence electrons', type: 'num', value: valenceElectrons(conf), exact: true },
    { label: 'Unpaired electrons', type: 'num', value: unpaired(conf), exact: true },
  ], { steps: [`Core: ${nameOf(sh.core)} [${sh.core}]; leftover ${configText(sh.rest)} → ${sh.text}.`, `Valence electrons (outermost level): ${valenceElectrons(conf)}.`, `Unpaired electrons: ${unpaired(conf)}.`], ...o })
}

// ===== Cumulative exam pool A =====
const A = { source: 'Cumulative practice, set A' }
export const SET_A = inExam('A',
  MC('c3-a01-fact', TOPIC.rules, 'Which of these sublevels has the HIGHEST energy: 3p, 4s, 3d or 4p?', '4p', ['3p', '4s', '3d'], 'The filling order is 3p, 4s, 3d, 4p, so 4p is filled last of the four and has the highest energy.', A),
  num('c3-a02-fact', TOPIC.rules, 'How many orbitals are in an f sublevel?', 7, '7', { exact: true, steps: ['The f-block is 14 columns wide.', '14 electrons ÷ 2 per orbital = 7 orbitals.'], ...A }),
  MC('c3-a03-fact', TOPIC.rules, 'The “Lazy Tenant Rule” is the class nickname for which rule?', 'Aufbau principle', ['Hund’s rule', 'Pauli exclusion principle', 'The octet rule'], 'Lazy tenants take the lowest floor first: electrons fill the lowest-energy orbitals first (Aufbau).', A),
  MC('c3-a04-fact', TOPIC.rules, 'Nitrogen’s three 2p electrons are drawn in three separate boxes, all pointing up. Which rule requires this?', 'Hund’s rule', ['Pauli exclusion principle', 'Aufbau principle', 'The stability rule for full sublevels'], 'Hund’s rule: one electron per orbital in a sublevel before any pairing (Empty Bus Seat).', A),
  MC('c3-a05-fact', TOPIC.valence, 'How many valence electrons does every alkaline earth metal have?', '2', ['1', '7', '8'], 'Alkaline earth metals are group 2: ns² = 2 valence electrons.', A),
  MC('c3-a06-fact', TOPIC.radius, 'Which statement about the calcium ion Ca²⁺ is true?', 'It has 18 electrons and is smaller than a calcium atom', ['It has 22 electrons and is larger than a calcium atom', 'It has 18 electrons and is larger than a calcium atom', 'It has 20 electrons and is smaller than a calcium atom'],
    'Ca has 20 electrons. Ca²⁺ lost 2 → 18 electrons. A cation is smaller than its atom (its outer level is gone).', A),
  MC('c3-a07-fact', TOPIC.ie, 'Which property generally DECREASES from left to right across a period?', 'Atomic radius', ['First ionization energy', 'Electronegativity', 'Number of protons'], 'More protons pull the same energy level in tighter, so atoms get smaller; ionization energy and electronegativity increase.', A),
  MC('c3-a08-fact', TOPIC.short, 'Chromium is [Ar] 4s¹ 3d⁵ instead of [Ar] 4s² 3d⁴. Why?', 'A half-full 3d sublevel is extra stable', ['A completely full 3d sublevel is extra stable', 'Hund’s rule forbids the 3d sublevel from holding 4 electrons', '4s has more energy than 3d in chromium'], 'Chromium moves one 4s electron into 3d to make 3d⁵: every d orbital has one electron (half-full), which is more stable.', A),
  MC('c3-a09-fact', TOPIC.table, 'Which element belongs to the same family as chlorine?', 'Bromine', ['Sulfur', 'Argon', 'Manganese'], 'Chlorine is a halogen (group 17), as is bromine. Sulfur is group 16, argon group 18, manganese a transition metal.', A),
  valenceItem('a', 'Sr', A), valenceItem('a', 'Pb', A), unpairedItem('a', 'P', A), unpairedItem('a', 'V', A), boxItem('a', 'Ne', A), boxItem('a', 'Ca', A),
  ['Cl', 'Ni', 'Se'].map(s => longItem('a', s, A)),
  ['Pb', 'As', 'Zr', 'Mo'].map(s => shortItem('a', s, A)),
  [['Cl', -1], ['Ca', 2], ['N', -3], ['Sr', 2]].map(([s, q]) => ionItem('a', s, q, A)),
  nameItem('a', 'V', '1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d³', A), nameItem('a', 'I', '[Kr] 5s² 4d¹⁰ 5p⁵', A),
  cfgMc('a', 'P', A), cfgMc('a', 'Co', A), smulti('a', 'Te', A),
  dpickItem('a', 'P', ['hund', 'pauli', 'aufbau', 'next'], A), dpickItem('a', 'Ca', ['pauli', 'aufbau', 'next', 'prev'], A),
  ruleItem('a', 'P', 'hund', A), ruleItem('a', 'Ca', 'aufbau', A), ruleItem('a', 'Br', 'pauli', A), ruleItem('a', 'Si', 'none', A),
  pairTxt('a', 'radius', 'Na', 'Cl', A), pairMc('a', 'radius', 'K', 'Ge', A), pairTxt('a', 'radius', 'Mg', 'Ba', A),
  pairMc('a', 'ionization', 'Mg', 'Ca', A), pairTxt('a', 'ionization', 'Cl', 'Ar', A), pairTxt('a', 'ionization', 'Na', 'Cs', A),
  pairTxt('a', 'electronegativity', 'Cl', 'S', A), pairMc('a', 'electronegativity', 'Li', 'Cs', A), pairTxt('a', 'electronegativity', 'P', 'Sb', A),
  pairMc('a', 'affinity', 'Br', 'I', A),
  rankTxt('a', 'radius', ['Rb', 'Se', 'Cl', 'Ca'], A), rankTxt('a', 'ionization', ['Li', 'Be', 'N', 'Ne'], A), rankTxt('a', 'electronegativity', ['Si', 'Cl', 'Na', 'Al'], A), rankTxt('a', 'affinity', ['S', 'Se', 'Te'], A),
  sizeMc('a', 'Li', 1, A), sizeMc('a', 'Br', -1, A), sizeMc('a', 'K', 1, A),
)

// ===== Cumulative exam pool B =====
const B = { source: 'Cumulative practice, set B' }
export const SET_B = inExam('B',
  MC('c3-b01-fact', TOPIC.rules, 'Which of these sublevels has the LOWEST energy: 3d, 4p, 4s or 3p?', '3p', ['3d', '4p', '4s'], 'The filling order is 3p, 4s, 3d, 4p: 3p is filled first, so it has the lowest energy.', B),
  num('c3-b02-fact', TOPIC.rules, 'What is the maximum number of electrons the second energy level (n = 2) can hold?', 8, '8', { exact: true, steps: ['Level 2 has 2s (2 electrons) and 2p (6 electrons).', '2 + 6 = 8.'], ...B }),
  MC('c3-b03-fact', TOPIC.rules, 'What is the maximum number of electrons in ONE orbital, and what must be true of them?', '2 electrons with opposite spins', ['2 electrons with the same spin', '6 electrons with opposite spins', '1 electron: an orbital holds only one'], 'Pauli exclusion principle: an orbital holds at most two electrons and they must spin in opposite directions (↑↓).', B),
  MC('c3-b04-fact', TOPIC.rules, 'Which rule explains why the 4s sublevel is filled before the 3d sublevel?', 'Aufbau principle', ['Hund’s rule', 'Pauli exclusion principle', 'The stability rule for half-full sublevels'], 'Aufbau: fill the lowest energy first. 4s has lower energy than 3d, so it fills first.', B),
  MC('c3-b05-fact', TOPIC.valence, 'How many valence electrons does every halogen have?', '7', ['1', '6', '8'], 'Halogens are group 17: ns² np⁵ = 7 valence electrons.', B),
  MC('c3-b06-fact', TOPIC.radius, 'Which statement about the oxide ion O²⁻ is true?', 'It has 10 electrons and is larger than an oxygen atom', ['It has 6 electrons and is smaller than an oxygen atom', 'It has 10 electrons and is smaller than an oxygen atom', 'It has 6 electrons and is larger than an oxygen atom'],
    'O has 8 electrons. O²⁻ gained 2 → 10 electrons. An anion is larger than its atom because of extra electron–electron repulsion.', B),
  MC('c3-b07-fact', TOPIC.radius, 'Which property generally INCREASES going down a group?', 'Atomic radius', ['First ionization energy', 'Electronegativity', 'Electron affinity'], 'Each period adds an energy level, so atoms get bigger; ionization energy, electronegativity and electron affinity decrease down a group.', B),
  MC('c3-b08-fact', TOPIC.short, 'Copper is [Ar] 4s¹ 3d¹⁰ instead of [Ar] 4s² 3d⁹. Why?', 'A completely full 3d sublevel is extra stable', ['A half-full 3d sublevel is extra stable', 'Pauli forbids a 3d sublevel from holding 9 electrons', '4s has more energy than 3d in copper'], 'Copper moves one 4s electron into 3d to make 3d¹⁰, a full sublevel, which is more stable than 3d⁹.', B),
  MC('c3-b09-fact', TOPIC.table, 'Which element belongs to the same family as magnesium?', 'Calcium', ['Sodium', 'Aluminum', 'Iron'], 'Magnesium is an alkaline earth metal (group 2), like calcium. Sodium is group 1, aluminum group 13, iron a transition metal.', B),
  MC('c3-b10-fact', TOPIC.valence, 'Which of these noble gases has only 2 valence electrons?', 'Helium', ['Neon', 'Argon', 'Krypton'], 'Helium is 1s², so its only energy level holds 2 electrons. The other noble gases have 8 valence electrons.', B),
  MC('c3-b11-fact', TOPIC.diagram, 'Which atom has the most unpaired electrons in its ground-state orbital diagram (class rules)?', 'Chromium', ['Manganese', 'Iron', 'Nitrogen'], 'Cr is 4s¹ 3d⁵ = 6 unpaired electrons. Mn (3d⁵ with 4s²) has 5, Fe 4 and N 3.', B),
  valenceItem('b', 'Ba', B), valenceItem('b', 'Sb', B), unpairedItem('b', 'Co', B), unpairedItem('b', 'Ni', B), unpairedItem('b', 'As', B), boxItem('b', 'F', B), boxItem('b', 'Ar', B),
  ['P', 'Ca', 'Co'].map(s => longItem('b', s, B)),
  ['Au', 'I', 'Y', 'Ga'].map(s => shortItem('b', s, B)),
  [['Se', -2], ['Rb', 1], ['I', -1], ['Mg', 2]].map(([s, q]) => ionItem('b', s, q, B)),
  nameItem('b', 'Co', '[Ar] 4s² 3d⁷', B), nameItem('b', 'Zn', '1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰', B),
  cfgMc('b', 'Ca', B), cfgMc('b', 'Ge', B), smulti('b', 'Cd', B),
  dpickItem('b', 'Fe', ['hund', 'pauli', 'aufbau', 'next'], B), dpickItem('b', 'F', ['pauli', 'aufbau', 'next', 'prev'], B),
  ruleItem('b', 'Mg', 'pauli', B), ruleItem('b', 'Se', 'hund', B), ruleItem('b', 'K', 'aufbau', B), ruleItem('b', 'Ar', 'none', B),
  pairTxt('b', 'radius', 'Mg', 'Si', B), pairMc('b', 'radius', 'Sr', 'Sn', B), pairTxt('b', 'radius', 'Ge', 'Br', B),
  pairMc('b', 'ionization', 'Al', 'Cl', B), pairTxt('b', 'ionization', 'K', 'Br', B), pairTxt('b', 'ionization', 'Xe', 'Rn', B),
  pairTxt('b', 'electronegativity', 'Mg', 'Cl', B), pairMc('b', 'electronegativity', 'Be', 'Ba', B), pairTxt('b', 'electronegativity', 'I', 'Br', B),
  pairMc('b', 'affinity', 'Cl', 'S', B),
  rankTxt('b', 'radius', ['K', 'Ca', 'Li', 'Be'], B), rankTxt('b', 'ionization', ['Na', 'Al', 'Si', 'Cl'], B), rankTxt('b', 'electronegativity', ['Li', 'Be', 'C', 'F'], B), rankTxt('b', 'affinity', ['As', 'Se', 'Br'], B),
  sizeMc('b', 'Be', 2, B), sizeMc('b', 'Se', -2, B), sizeMc('b', 'N', -3, B),
)

export const ITEMS = [...DRILL, ...SET_A, ...SET_B]
// The same question must not appear twice anywhere in the bank (same kind + same arguments), except the one the teacher repeats herself
// (I vs I⁻ is both Unit 3 Review #52 and Periodic Trends WS #9c).
{
  const seen = new Map(), repeated = new Set(['size-I-m1'])
  for (const it of ITEMS) {
    const key = /-(fact|vocab|fams)$/.test(it.id) ? it.id : it.id.split('-').slice(2).join('-')
    if (seen.has(key) && !repeated.has(key)) throw new Error(`duplicate question ${key}: ${seen.get(key)} / ${it.id}`)
    seen.set(key, it.id)
  }
}
