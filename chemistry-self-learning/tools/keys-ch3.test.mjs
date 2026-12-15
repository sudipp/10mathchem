// Independent key check for Chapter 3 (src/review/chapters/ch3*.js). Run: node --test tools/keys-ch3.test.mjs
//
// Nothing here imports src/electrons.js or src/elements.js: configurations come from a manual Madelung (n + l) filling walk,
// positions come from a hand-typed table of the periodic table layout, and the trend answers are re-derived from the class
// direction rules and cross-checked against hand-typed real data (first ionization energy, Pauling electronegativity,
// electron affinity, calculated atomic radius).
//
// Item id grammar (so every key can be recomputed from the id): c3-<tag>-<kind>[-<args>]
//   long-<Sym> short-<Sym> ion-<Sym>-<q> ionlong-<Sym>-<q>   (q = m2 for 2−, p3 for 3+)
//   cname-<Sym> cval-<Sym> clevel-<Sym> ident-<Sym>          (configuration is parsed from the prompt after "Configuration: ")
//   val-<Sym> unp-<Sym> box-<Sym> elec-<Sym>-<q>
//   dpick-<Sym> rule-<Sym>-<pauli|hund|aufbau|none> dmulti-<Sym> smulti-<Sym> cfgmc-<Sym>
//   pair-<rad|ie|en|ea>-<A>-<B> pairmc-… rank-<trend>-<A>-<B>-… size-<Sym>-<q> fam-<Sym>
//   fact | vocab | fams  (hand-keyed below)
import test from 'node:test'
import assert from 'node:assert/strict'
import ch from '../src/review/chapters/ch3.js'

// ---------------------------------------------------------------- independent chemistry
const SYMBOLS = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ')
const Z = s => { const i = SYMBOLS.indexOf(s); assert.ok(i >= 0, `unknown symbol ${s}`); return i + 1 }

// Filling order by the Madelung rule: increasing n + l, ties broken by smaller n.
const L = 'spdf'
const FILL = []
for (let n = 1; n <= 7; n++) for (let l = 0; l < Math.min(n, 4); l++) FILL.push({ n, l, name: `${n}${L[l]}`, cap: 2 * (2 * l + 1), orbitals: 2 * l + 1 })
FILL.sort((a, b) => (a.n + a.l) - (b.n + b.l) || a.n - b.n)
const FILL_NAMES = FILL.map(f => f.name)
const CAPOF = Object.fromEntries(FILL.map(f => [f.name, f.cap]))
const NOBLES = { He: 2, Ne: 10, Ar: 18, Kr: 36, Xe: 54, Rn: 86 }
const NOBLE_BY_PERIOD = ['He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn'] // noble gas that ends period 1..6

// The class exceptions: the five atoms where straight filling would end in d⁴ or d⁹ (and the class rule moves one s electron in).
const EXCEPTION_Z = { Cr: ['4s', '3d'], Cu: ['4s', '3d'], Mo: ['5s', '4d'], Ag: ['5s', '4d'], Au: ['6s', '5d'] }

function straightWalk(electrons) {
  const out = []
  let left = electrons
  for (const f of FILL) {
    if (left <= 0) break
    const k = Math.min(f.cap, left)
    out.push([f.name, k]); left -= k
  }
  assert.equal(left, 0, `ran out of sublevels for ${electrons} electrons`)
  return out
}
// Neutral-atom configuration under the class rules.
function atomConfig(sym) {
  const conf = straightWalk(Z(sym)).map(x => [...x])
  const ex = EXCEPTION_Z[sym]
  if (ex) {
    const s = conf.find(x => x[0] === ex[0]), d = conf.find(x => x[0] === ex[1])
    assert.ok((d[1] === 4 || d[1] === 9) && s[1] === 2, `${sym} should straight-fill to s2 d4/d9`)
    s[1] -= 1; d[1] += 1
  }
  return conf
}
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const sup = n => String(n).split('').map(d => SUP[d]).join('')
const fmt = conf => conf.map(([s, k]) => `${s}${sup(k)}`).join(' ')
const total = conf => conf.reduce((s, [, k]) => s + k, 0)
const key = conf => conf.filter(([, k]) => k > 0).map(([s, k]) => `${s}${k}`).sort().join(' ')
// Parse "1s² 2s²", "1s2 2s2", "[Kr] 5s¹ 4d¹⁰" (any bracketed noble-gas core is expanded).
function parse(text) {
  let s = String(text).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => String(SUP.indexOf(c))).replace(/\s+/g, '')
  const out = []
  const m = s.match(/^\[([A-Z][a-z]?)\]/)
  if (m) { assert.ok(NOBLES[m[1]], `core ${m[1]} is not a noble gas`); out.push(...straightWalk(NOBLES[m[1]])); s = s.slice(m[0].length) }
  const re = /([1-7][spdf])(\d{1,2}?)(?=[1-7][spdf]|$)/y
  let r, used = 0
  while ((r = re.exec(s))) { out.push([r[1], Number(r[2])]); used = re.lastIndex }
  assert.equal(used, s.length, `cannot parse configuration "${text}"`)
  return out
}
const shellOf = sub => Number(sub[0])
const valence = conf => { const top = Math.max(...conf.filter(([, k]) => k > 0).map(([s]) => shellOf(s))); return conf.filter(([s]) => shellOf(s) === top).reduce((t, [, k]) => t + k, 0) }

// Periodic-table layout, typed by hand: "symbol group" pairs per period (f-block row La-Yb / Ac-No left out).
const LAYOUT = [
  'H1 He18',
  'Li1 Be2 B13 C14 N15 O16 F17 Ne18',
  'Na1 Mg2 Al13 Si14 P15 S16 Cl17 Ar18',
  'K1 Ca2 Sc3 Ti4 V5 Cr6 Mn7 Fe8 Co9 Ni10 Cu11 Zn12 Ga13 Ge14 As15 Se16 Br17 Kr18',
  'Rb1 Sr2 Y3 Zr4 Nb5 Mo6 Tc7 Ru8 Rh9 Pd10 Ag11 Cd12 In13 Sn14 Sb15 Te16 I17 Xe18',
  'Cs1 Ba2 Lu3 Hf4 Ta5 W6 Re7 Os8 Ir9 Pt10 Au11 Hg12 Tl13 Pb14 Bi15 Po16 At17 Rn18',
  'Fr1 Ra2 Lr3 Rf4 Db5 Sg6 Bh7 Hs8 Mt9 Ds10 Rg11 Cn12 Nh13 Fl14 Mc15 Lv16 Ts17 Og18',
]
const POS = {}
LAYOUT.forEach((row, i) => row.split(' ').forEach(t => { const m = t.match(/^([A-Za-z]+?)(\d+)$/); POS[m[1]] = [i + 1, Number(m[2])] }))
const periodOf = s => POS[s]?.[0]
const groupOf = s => POS[s]?.[1]
const FAMILY = s => { const g = groupOf(s); return s === 'H' ? 'hydrogen' : g === 1 ? 'alkali' : g === 2 ? 'alkaline' : g >= 3 && g <= 12 ? 'transition' : g === 17 ? 'halogen' : g === 18 ? 'noble' : 'main' }

// Class direction rules. radius: lower/left is bigger. ionization, electronegativity, affinity: higher/right is bigger.
function classBigger(a, b, trend) {
  const [pa, ga] = POS[a], [pb, gb] = POS[b]
  assert.ok(pa, a); assert.ok(pb, b)
  if (trend === 'rad') return pa !== pb ? (pa > pb ? a : b) : (ga < gb ? a : b)
  return pa !== pb ? (pa < pb ? a : b) : (ga > gb ? a : b)
}
const classRank = (list, trend) => [...list].sort((x, y) => (classBigger(x, y, trend) === x ? 1 : -1))

// Hand-typed real data (only for sanity checks): calculated radius (pm), first IE (kJ/mol), Pauling EN, electron affinity (kJ/mol).
const RAD = { H: 53, He: 31, Li: 167, Be: 112, B: 87, C: 67, N: 56, O: 48, F: 42, Ne: 38, Na: 190, Mg: 145, Al: 118, Si: 111, P: 98, S: 88, Cl: 79, Ar: 71, K: 243, Ca: 194, Sc: 184, Ti: 176, V: 171, Cr: 166, Mn: 161, Fe: 156, Co: 152, Ni: 149, Cu: 145, Zn: 142, Ga: 136, Ge: 125, As: 114, Se: 103, Br: 94, Kr: 88, Rb: 265, Sr: 219, Y: 212, Zr: 206, Nb: 198, Mo: 190, Tc: 183, Ru: 178, Rh: 173, Pd: 169, Ag: 165, Cd: 161, In: 156, Sn: 145, Sb: 133, Te: 123, I: 115, Xe: 108, Cs: 298, Ba: 253, Hf: 208, Ta: 200, W: 193, Re: 188, Os: 185, Ir: 180, Pt: 177, Au: 174, Hg: 171, Tl: 156, Pb: 154, Bi: 143, Po: 135, At: 127, Rn: 120, Fr: 348, Ra: 283 }
const IE = { H: 1312, He: 2372, Li: 520, Be: 900, B: 801, C: 1086, N: 1402, O: 1314, F: 1681, Ne: 2081, Na: 496, Mg: 738, Al: 578, Si: 787, P: 1012, S: 1000, Cl: 1251, Ar: 1521, K: 419, Ca: 590, Sc: 633, Ti: 659, V: 651, Cr: 653, Mn: 717, Fe: 763, Co: 760, Ni: 737, Cu: 745, Zn: 906, Ga: 579, Ge: 762, As: 947, Se: 941, Br: 1140, Kr: 1351, Rb: 403, Sr: 550, Y: 600, Zr: 640, Nb: 652, Mo: 684, Tc: 702, Ru: 710, Rh: 720, Pd: 804, Ag: 731, Cd: 868, In: 558, Sn: 709, Sb: 834, Te: 869, I: 1008, Xe: 1170, Cs: 376, Ba: 503, Hf: 659, Ta: 761, W: 770, Re: 760, Os: 840, Ir: 880, Pt: 870, Au: 890, Hg: 1007, Tl: 589, Pb: 716, Bi: 703, Po: 812, At: 920, Rn: 1037, Fr: 393, Ra: 509 }
const EN = { H: 2.2, Li: 0.98, Be: 1.57, B: 2.04, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Na: 0.93, Mg: 1.31, Al: 1.61, Si: 1.9, P: 2.19, S: 2.58, Cl: 3.16, K: 0.82, Ca: 1.0, Sc: 1.36, Ti: 1.54, V: 1.63, Cr: 1.66, Mn: 1.55, Fe: 1.83, Co: 1.88, Ni: 1.91, Cu: 1.9, Zn: 1.65, Ga: 1.81, Ge: 2.01, As: 2.18, Se: 2.55, Br: 2.96, Rb: 0.82, Sr: 0.95, Y: 1.22, Zr: 1.33, Nb: 1.6, Mo: 2.16, Tc: 1.9, Ru: 2.2, Rh: 2.28, Pd: 2.2, Ag: 1.93, Cd: 1.69, In: 1.78, Sn: 1.96, Sb: 2.05, Te: 2.1, I: 2.66, Cs: 0.79, Ba: 0.89, Hf: 1.3, Ta: 1.5, W: 2.36, Re: 1.9, Os: 2.2, Ir: 2.2, Pt: 2.28, Au: 2.54, Hg: 2.0, Tl: 1.62, Bi: 2.02, Po: 2.0, At: 2.2, Fr: 0.7, Ra: 0.9 }
const EA = { H: 73, Li: 60, B: 27, C: 122, O: 141, F: 328, Na: 53, Al: 42, Si: 134, P: 72, S: 200, Cl: 349, K: 48, Ge: 119, As: 78, Se: 195, Br: 325, Rb: 47, In: 29, Sn: 107, Sb: 103, Te: 190, I: 295, Cs: 46, Bi: 91, Po: 136, At: 233 }
const REAL = { rad: RAD, ie: IE, en: EN, ea: EA }

// Known places where the teacher's own pair disagrees with some real-data tables (the class rule still decides; see the report).
const KNOWN_REAL_DEVIATIONS = new Set([])

// ---------------------------------------------------------------- independent orbital diagrams
const BOX = b => `[${b || ' '}]`
// Hund fill: all ↑ first, then ↓.
function hundBoxes(sub, k) {
  const m = CAPOF[sub] / 2
  return Array.from({ length: m }, (_, i) => (i < Math.min(k, m) ? '↑' : '') + (i < k - m ? '↓' : ''))
}
const diagramText = rows => rows.map(r => `${r.sub} ${r.boxes.map(BOX).join('')}`).join('  ')
const expectedDiagram = sym => atomConfig(sym).map(([sub, k]) => ({ sub, boxes: hundBoxes(sub, k) }))
function parseDiagram(text) {
  const rows = []
  const re = /([1-7][spdf])\s((?:\[[↑↓ ]*\])+)/g
  let m
  while ((m = re.exec(text))) rows.push({ sub: m[1], boxes: [...m[2].matchAll(/\[([↑↓ ]*)\]/g)].map(x => x[1].replace(/ /g, '')) })
  assert.ok(rows.length, `no diagram in "${text}"`)
  return rows
}
const electronsIn = rows => rows.reduce((t, r) => t + r.boxes.reduce((s, b) => s + b.length, 0), 0)
function violations(rows) {
  const v = new Set()
  const count = {}
  for (const { sub, boxes } of rows) {
    assert.equal(boxes.length, CAPOF[sub] / 2, `${sub} should have ${CAPOF[sub] / 2} boxes`)
    count[sub] = boxes.reduce((s, b) => s + b.length, 0)
    if (boxes.some(b => b.length > 2 || b === '↑↑' || b === '↓↓')) v.add('Pauli')
    if (boxes.some(b => b.length === 2) && boxes.some(b => b.length === 0)) v.add('Hund')
  }
  const top = Math.max(...FILL_NAMES.map((n, i) => (count[n] > 0 ? i : -1)))
  for (const n of FILL_NAMES.slice(0, top)) if ((count[n] ?? 0) < CAPOF[n]) v.add('Aufbau')
  return v
}
const unpairedOf = conf => conf.reduce((t, [sub, k]) => t + hundBoxes(sub, k).filter(b => b.length === 1).length, 0)
const boxesUsed = conf => conf.reduce((t, [sub, k]) => t + hundBoxes(sub, k).filter(b => b.length > 0).length, 0)
// ---------------------------------------------------------------- the independent checks
const items = ch.items
const NAME = { K: 'potassium', S: 'sulfur', Rb: 'rubidium', Si: 'silicon', Ag: 'silver', V: 'vanadium', I: 'iodine', Co: 'cobalt', Zn: 'zinc' }
const qOf = code => (code[0] === 'm' ? -1 : 1) * Number(code.slice(1))
const ionLabel = (s, q) => `${s}${Math.abs(q) > 1 ? sup(Math.abs(q)) : ''}${q > 0 ? '⁺' : '⁻'}`
const afterConfig = it => it.prompt.split('Configuration: ')[1]
const parseId = id => {
  const m = id.match(/^c3-([a-z0-9]+)-([a-z]+)(?:-(.+))?$/)
  assert.ok(m, `bad id ${id}`)
  return { tag: m[1], kind: m[2], args: m[3] ? m[3].split('-') : [] }
}
const FAMILY_WORDS = { alkali: 'alkali metals', alkaline: 'alkaline earth metals', transition: 'transition metals', halogen: 'halogens', noble: 'noble gases' }
const NOBLE_COUNTS = new Set(Object.values(NOBLES))
const EXC_COUNTS = new Set(Object.keys(EXCEPTION_Z).map(Z))

function realAgrees(trend, a, b) {
  const t = REAL[trend]
  if (t[a] === undefined || t[b] === undefined || t[a] === t[b]) return null
  const realBigger = t[a] > t[b] ? a : b
  return realBigger === classBigger(a, b, trend)
}
function assertRealData(trend, list, where) {
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const ok = realAgrees(trend, list[i], list[j])
    if (ok === false && !KNOWN_REAL_DEVIATIONS.has(`${trend}-${list[i]}-${list[j]}`)) assert.fail(`${where}: class rule and real ${trend} data disagree for ${list[i]} vs ${list[j]}`)
  }
}
const sameContent = (a, b) => key(a) === key(b)
function assertConfigItem(it, conf) {
  assert.equal(it.mode, 'config', 'mode must be config')
  const got = parse(it.accepts[0])
  assert.ok(sameContent(got, conf), `accepted configuration ${it.accepts[0]} != expected ${fmt(conf)}`)
  assert.equal(total(got), total(conf))
  for (const [sub, k] of got) assert.ok(k >= 1 && k <= CAPOF[sub], `${sub} holds ${k}`)
}

const HANDLERS = {
  long(it, [s]) {
    const conf = atomConfig(s)
    assertConfigItem(it, conf)
    assert.equal(it.accepts[0], fmt(conf), 'longhand text format')
    assert.equal(total(conf), Z(s))
  },
  short(it, [s]) {
    const conf = atomConfig(s), z = Z(s)
    assertConfigItem(it, conf)
    const text = it.accepts[0]
    if (z <= 2) { assert.ok(!text.includes('[')); return }
    const core = NOBLE_BY_PERIOD[periodOf(s) - 2]
    assert.ok(text.startsWith(`[${core}] `), `shorthand for ${s} must start with [${core}]`)
    const rest = parse(text.slice(text.indexOf(']') + 1))
    assert.equal(NOBLES[core] + total(rest), z, 'core + leftover must equal Z')
    const coreKeys = new Set(straightWalk(NOBLES[core]).map(([sub, k]) => `${sub}${k}`))
    assert.equal(text, `[${core}] ${fmt(conf.filter(([sub, k]) => !coreKeys.has(`${sub}${k}`)))}`)
  },
  ion(it, [s, qc]) {
    const q = qOf(qc), n = Z(s) - q
    assert.ok(NOBLE_COUNTS.has(n), `${ionLabel(s, q)} has ${n} electrons: not a noble-gas count, so the class method could disagree with real chemistry`)
    assert.ok(!EXC_COUNTS.has(n))
    assertConfigItem(it, straightWalk(n))
    const nobleSym = Object.keys(NOBLES).find(k => NOBLES[k] === n)
    assert.ok(it.answer.includes(`[${nobleSym}]`), 'answer should state the noble-gas equivalence')
    assert.ok(it.prompt.includes(ionLabel(s, q)), `prompt should show ${ionLabel(s, q)}`)
  },
  ionlong(it, [s, qc]) {
    const q = qOf(qc), n = Z(s) - q
    assert.ok(NOBLE_COUNTS.has(n))
    assertConfigItem(it, straightWalk(n))
    assert.equal(it.accepts[0], fmt(straightWalk(n)))
    assert.ok(it.prompt.includes(ionLabel(s, q)))
  },
  cname(it, [s]) {
    const conf = parse(afterConfig(it))
    assert.ok(sameContent(conf, atomConfig(s)), 'configuration in the prompt is not the neutral atom')
    assert.equal(SYMBOLS[total(conf) - 1], s)
    assert.ok(it.accepts.includes(s) && it.accepts[0].toLowerCase() === NAME[s], 'accepts name and symbol')
  },
  ident(it, [s]) {
    assert.ok(sameContent(parse(afterConfig(it)), atomConfig(s)))
    assert.ok(it.parts[0].accepts.includes(s))
    assert.equal(it.parts[1].value, valence(atomConfig(s)))
  },
  cval(it, [s]) { const conf = parse(afterConfig(it)); assert.ok(sameContent(conf, atomConfig(s))); assert.equal(it.value, valence(conf)) },
  clevel(it, [s]) { const conf = parse(afterConfig(it)); assert.ok(sameContent(conf, atomConfig(s))); assert.equal(it.value, conf.filter(([sub]) => shellOf(sub) === 2).reduce((t, [, k]) => t + k, 0)) },
  val(it, [s]) {
    const v = valence(atomConfig(s)), g = groupOf(s)
    assert.equal(it.value, v)
    if (s === 'He') assert.equal(v, 2)
    else if (g === 1 || g === 2) assert.equal(v, g)
    else if (g >= 13) assert.equal(v, g - 10)
  },
  unp(it, [s]) { assert.equal(it.value, unpairedOf(atomConfig(s))) },
  box(it, [s]) { assert.equal(it.value, boxesUsed(atomConfig(s))) },
  elec(it, [s, qc]) { assert.equal(it.value, Z(s) - qOf(qc)) },
  dmulti(it, [s]) {
    const conf = atomConfig(s)
    const [e, c, u, b] = it.parts
    assert.equal(e.value, Z(s)); assert.ok(sameContent(parse(c.accepts[0]), conf)); assert.equal(c.mode, 'config')
    assert.equal(u.value, unpairedOf(conf)); assert.equal(b.value, boxesUsed(conf))
    assert.ok(it.answer.includes(diagramText(expectedDiagram(s))), 'answer shows the correct diagram')
  },
  smulti(it, [s]) {
    const conf = atomConfig(s)
    const [c, v, u] = it.parts
    assertConfigItem({ mode: c.mode, accepts: c.accepts }, conf)
    const core = NOBLE_BY_PERIOD[periodOf(s) - 2]
    assert.ok(c.accepts[0].startsWith(`[${core}] `))
    assert.equal(v.value, valence(conf)); assert.equal(u.value, unpairedOf(conf))
  },
  cfgmc(it, [s]) {
    const conf = atomConfig(s)
    assert.ok(sameContent(parse(it.choices[it.correct]), conf))
    it.choices.forEach((c, i) => {
      if (i === it.correct) return
      const w = parse(c)
      const defect = total(w) !== total(conf) || w.some(([sub, k]) => k > CAPOF[sub])
      assert.ok(!sameContent(w, conf) && defect, `distractor "${c}" is not clearly wrong`)
    })
  },
  dpick(it, [s]) {
    const want = diagramText(expectedDiagram(s))
    const correct = it.choices[it.correct]
    assert.equal(diagramText(parseDiagram(correct)), want, 'correct diagram')
    assert.equal(electronsIn(parseDiagram(correct)), Z(s))
    const plain = EXCEPTION_Z[s] ? diagramText(straightWalk(Z(s)).map(([sub, k]) => ({ sub, boxes: hundBoxes(sub, k) }))) : null
    it.choices.forEach((c, i) => {
      if (i === it.correct) return
      const rows = parseDiagram(c)
      const text = diagramText(rows)
      assert.notEqual(text, want, 'distractor equals the answer')
      const wrong = violations(rows).size > 0 || electronsIn(rows) !== Z(s) || text === plain
      assert.ok(wrong, `distractor ${text} is not clearly wrong`)
      if (!EXCEPTION_Z[s] && electronsIn(rows) === Z(s) && violations(rows).size === 0) assert.fail(`distractor ${text} is a valid diagram of ${s}`)
    })
    if (!EXCEPTION_Z[s]) assert.equal(violations(parseDiagram(correct)).size, 0, 'correct diagram must obey all rules')
  },
  rule(it, [s, kind]) {
    const rows = parseDiagram(it.prompt.split('Diagram: ')[1])
    const v = [...violations(rows)]
    const expected = { pauli: 'Pauli exclusion principle', hund: 'Hund’s rule', aufbau: 'Aufbau principle', none: 'No rule is violated: the diagram is correct' }[kind]
    if (kind === 'none') { assert.equal(v.length, 0); assert.equal(diagramText(rows), diagramText(expectedDiagram(s))) } else {
      assert.equal(v.length, 1, `diagram should break exactly one rule, found ${v.join('+')}`)
      assert.equal({ Pauli: 'pauli', Hund: 'hund', Aufbau: 'aufbau' }[v[0]], kind)
      assert.equal(electronsIn(rows), Z(s), 'the broken diagram keeps the right number of electrons')
    }
    assert.equal(it.choices[it.correct], expected)
    assert.equal(new Set(it.choices).size, 4)
  },
  pair(it, [t, a, b]) {
    const w = classBigger(a, b, t)
    assert.equal(it.accepts[0], w); assert.ok(it.accepts.length >= 2)
    assert.ok(it.prompt.includes(a) && it.prompt.includes(b))
    assert.ok(!['He', 'Ne', 'Ar'].includes(a) || t === 'ie', 'noble gases are left out of EN / EA')
    assertRealData(t, [a, b], it.id)
  },
  pairmc(it, [t, a, b]) {
    const w = classBigger(a, b, t), l = w === a ? b : a
    const right = it.choices[it.correct]
    assert.ok(right.startsWith(`${w}: `), `right choice should name ${w}`)
    const diff = periodOf(a) !== periodOf(b), up = t !== 'rad'
    const phrase = diff ? (up ? 'higher on the table' : 'lower on the table') : (up ? 'further right' : 'further left')
    assert.ok(right.includes(phrase), `reason should say "${phrase}"`)
    assert.ok(it.choices.filter(c => c.startsWith(`${l}: `)).length === 2 && it.choices.filter(c => c.startsWith(`${w}: `)).length === 2)
    assertRealData(t, [a, b], it.id)
  },
  rank(it, [t, ...list]) {
    const exp = classRank(list, t)
    assert.equal(it.mode, 'order')
    assert.deepEqual(it.accepts[0].split(', '), exp)
    assert.ok(it.prompt.includes('smallest to largest'))
    assert.deepEqual([...it.prompt.split(': ')[1].replace('.', '').split(', ')].sort(), [...list].sort(), 'prompt lists the same atoms')
    assertRealData(t, exp.slice().reverse(), it.id)
  },
  size(it, [s, qc]) {
    const q = qOf(qc), ion = ionLabel(s, q)
    const right = it.choices[it.correct]
    assert.ok(q > 0 ? right.startsWith(`${s} (the neutral atom)`) : right.startsWith(`${ion} (the ion)`), `${right}`)
    assert.ok(it.prompt.includes(ion))
  },
  fam(it, [s]) { assert.ok(it.accepts.includes(FAMILY_WORDS[FAMILY(s)])); assert.equal(it.answer, FAMILY_WORDS[FAMILY(s)]) },
}
// ---------------------------------------------------------------- hand-keyed items (facts, vocabulary, families)
const mcIs = text => it => { assert.equal(it.type, 'mc'); assert.equal(it.choices[it.correct], text) }
const mcStarts = text => it => { assert.equal(it.type, 'mc'); assert.ok(it.choices[it.correct].startsWith(text), `right choice "${it.choices[it.correct]}" should start with "${text}"`) }
const numIs = v => it => { assert.equal(it.type, 'num'); assert.equal(it.value, v); assert.equal(it.exact, true); assert.equal(it.answer, String(v)) }
const txtHas = (...xs) => it => { assert.equal(it.type, 'txt'); for (const x of xs) assert.ok(it.accepts.includes(x), `accepts should include ${x}`) }
const idx = n => FILL_NAMES.indexOf(n)
const lastSub = s => atomConfig(s).at(-1)[0]
const ORB = Object.fromEntries(FILL.map(f => [L[f.l], f.orbitals]))
const CAPL = Object.fromEntries(FILL.map(f => [L[f.l], f.cap]))
const levelCap = n => FILL.filter(f => f.n === n).reduce((t, f) => t + f.cap, 0)
const unp = s => unpairedOf(atomConfig(s))
const sameGroup = (a, b) => groupOf(a) === groupOf(b)

const FACTS = {
  'c3-rv01-fact': it => { assert.equal(it.parts[0].value, valence(atomConfig('He'))); assert.equal(it.parts[1].value, 8); for (const s of ['Ne', 'Ar', 'Kr', 'Xe', 'Rn']) assert.equal(valence(atomConfig(s)), 8) },
  'c3-rv02-fact': numIs(ORB.p),
  'c3-rv03-fact': numIs(CAPL.p),
  'c3-rv04-fact': it => { assert.ok(idx('3d') > idx('4s')); mcStarts('MORE energy')(it) },
  'c3-rv05-fact': it => { txtHas('3s')(it); assert.equal(lastSub('Na'), '3s') },
  'c3-rv06-fact': it => { assert.equal(SYMBOLS[35], 'Kr'); assert.ok(it.parts[0].accepts.includes('Kr')); assert.equal(it.parts[1].value, atomConfig('Kr').find(([s]) => s === '3d')[1]); assert.equal(it.parts[1].value, 10) },
  'c3-rv07-fact': numIs(2),
  'c3-rv10-fact': it => { const lowest = ['3d', '3p', '2s', '2p'].sort((a, b) => idx(a) - idx(b))[0]; assert.equal(lowest, '2s'); mcIs('2s')(it) },
  'c3-wst02-fact': mcStarts('It increases down a group and decreases'),
  'c3-wst03-fact': mcStarts('More protons pull the same energy level'),
  'c3-wst04-fact': mcStarts('Each period adds an energy level'),
  'c3-wst06-fact': mcStarts('An atom (or group of atoms) with a charge'),
  'c3-wst07-fact': mcStarts('A cation is positive'),
  'c3-wst08-fact': mcStarts('Cations are smaller than their atoms and anions are larger'),
  'c3-wst10-fact': mcStarts('The energy needed to remove the first'),
  'c3-wst11-fact': mcStarts('It increases going up a group and going left to right'),
  'c3-wst14-fact': mcStarts('The ability of an atom to attract shared electrons'),
  'c3-wst15-fact': mcStarts('It increases going up a group and left to right across a period (fluorine'),
  'c3-wst17-fact': mcStarts('The energy change that occurs when an atom gains an electron'),
  'c3-wst18-fact': mcStarts('It generally increases going up a group and left to right across a period, with the halogens'),
  'c3-wst16c-fact': it => { txtHas('Mg')(it); assert.equal(groupOf('Ne'), 18); assert.equal(EN.Ne, undefined) },
  'c3-x01-fact': it => { assert.equal(['4s', '3p', '2p', '3s'].sort((a, b) => idx(b) - idx(a))[0], '4s'); mcIs('4s')(it) },
  'c3-x02-fact': numIs(ORB.d),
  'c3-x03-fact': numIs(CAPL.f),
  'c3-x04-fact': it => { assert.equal(levelCap(3), 18); numIs(18)(it) },
  'c3-x05-fact': mcStarts('2 = energy level (period); p = sublevel (block); 4 = number of electrons'),
  'c3-x06-fact': it => { txtHas('3d')(it); assert.equal(lastSub('Fe'), '3d') },
  'c3-x07-fact': it => { assert.equal(FILL_NAMES[idx('3p') + 1], '4s'); mcIs('4s')(it) },
  'c3-x08-fact': it => mcIs(FILL_NAMES.slice(0, 8).join(' '))(it),
  'c3-x09-fact': it => { assert.equal(lastSub('Zr'), '4d'); assert.equal(periodOf('Zr'), 5); mcIs('4d')(it) },
  'c3-x10-fact': mcIs('Hund’s rule'),
  'c3-x11-fact': it => { assert.equal(FILL.filter(f => f.n === 3).length, 3); numIs(3)(it) },
  'c3-x12-fact': it => { assert.equal(CAPL.d, 10); assert.equal(Object.values(POS).filter(([p, g]) => p === 4 && g >= 3 && g <= 12).length, 10); mcIs('10')(it) },
  'c3-x13-fact': it => { assert.equal(groupOf('H'), 1); assert.equal(FAMILY('H'), 'hydrogen'); for (const s of ['Li', 'Na', 'Rb']) assert.equal(FAMILY(s), 'alkali'); mcIs('Hydrogen')(it) },
  'c3-x14-fact': it => { assert.equal(FAMILY('Fe'), 'transition'); for (const s of ['Ca', 'Al', 'Ge']) assert.notEqual(FAMILY(s), 'transition'); mcIs('Iron (Fe)')(it) },
  'c3-x15-fact': mcStarts('Metals are left of the stair-step line; nonmetals are right'),
  'c3-x16-fact': it => { assert.equal(valence(atomConfig('Cl')), 7); mcIs('The halogens')(it) },
  'c3-x17-fact': it => { assert.equal(['F', 'O', 'Cl'].sort((a, b) => EN[b] - EN[a])[0], 'F'); assert.ok(EN.F > EN.Fr); mcIs('Fluorine')(it) },
  'c3-x18-fact': it => { assert.equal(Z('F') + 1, NOBLES.Ne); assert.notEqual(Z('Cl') + 1, 10); assert.notEqual(Z('K') - 1, 10); assert.notEqual(Z('Li') - 1, 10); mcIs('F⁻')(it) },
  'c3-x19-fact': it => { assert.equal(Z('S') + 2, NOBLES.Ar); assert.notEqual(Z('Cl'), 18); mcIs('Argon')(it) },
  'c3-a01-fact': it => { assert.equal(['3p', '4s', '3d', '4p'].sort((a, b) => idx(b) - idx(a))[0], '4p'); mcIs('4p')(it) },
  'c3-a02-fact': numIs(ORB.f),
  'c3-a03-fact': mcIs('Aufbau principle'),
  'c3-a04-fact': it => { assert.deepEqual(hundBoxes('2p', 3), ['↑', '↑', '↑']); mcIs('Hund’s rule')(it) },
  'c3-a05-fact': it => { assert.equal(groupOf('Mg'), 2); assert.equal(valence(atomConfig('Ca')), 2); mcIs('2')(it) },
  'c3-a06-fact': it => { assert.equal(Z('Ca') - 2, 18); mcIs('It has 18 electrons and is smaller than a calcium atom')(it) },
  'c3-a07-fact': it => { const p3 = ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar']; for (let i = 1; i < p3.length; i++) { assert.ok(RAD[p3[i]] < RAD[p3[i - 1]]); assert.ok(IE[p3[i]] > IE[p3[i - 2 < 0 ? 0 : i - 2]]) } mcIs('Atomic radius')(it) },
  'c3-a08-fact': it => { assert.equal(atomConfig('Cr').find(([s]) => s === '3d')[1], ORB.d); mcStarts('A half-full 3d')(it) },
  'c3-a09-fact': it => { assert.ok(sameGroup('Cl', 'Br')); for (const s of ['S', 'Ar', 'Mn']) assert.ok(!sameGroup('Cl', s)); mcIs('Bromine')(it) },
  'c3-b01-fact': it => { assert.equal(['3d', '4p', '4s', '3p'].sort((a, b) => idx(a) - idx(b))[0], '3p'); mcIs('3p')(it) },
  'c3-b02-fact': it => { assert.equal(levelCap(2), 8); numIs(8)(it) },
  'c3-b03-fact': mcStarts('2 electrons with opposite spins'),
  'c3-b04-fact': it => { assert.ok(idx('4s') < idx('3d')); mcIs('Aufbau principle')(it) },
  'c3-b05-fact': it => { assert.equal(groupOf('F') - 10, 7); mcIs('7')(it) },
  'c3-b06-fact': it => { assert.equal(Z('O') + 2, 10); mcIs('It has 10 electrons and is larger than an oxygen atom')(it) },
  'c3-b07-fact': it => { for (const g of [['Li', 'Na', 'K', 'Rb', 'Cs'], ['F', 'Cl', 'Br', 'I']]) for (let i = 1; i < g.length; i++) { assert.ok(RAD[g[i]] > RAD[g[i - 1]]); assert.ok(IE[g[i]] < IE[g[i - 1]]) } mcIs('Atomic radius')(it) },
  'c3-b08-fact': it => { assert.equal(atomConfig('Cu').find(([s]) => s === '3d')[1], CAPL.d); mcStarts('A completely full 3d')(it) },
  'c3-b09-fact': it => { assert.ok(sameGroup('Mg', 'Ca')); for (const s of ['Na', 'Al', 'Fe']) assert.ok(!sameGroup('Mg', s)); mcIs('Calcium')(it) },
  'c3-b10-fact': it => { assert.equal(valence(atomConfig('He')), 2); for (const s of ['Ne', 'Ar', 'Kr']) assert.equal(valence(atomConfig(s)), 8); mcIs('Helium')(it) },
  'c3-b11-fact': it => { assert.equal(unp('Cr'), 6); for (const s of ['Mn', 'Fe', 'N']) assert.ok(unp(s) < 6); mcIs('Chromium')(it) },
  'c3-rv18-vocab': txtHas('Aufbau principle'),
  'c3-rv19-vocab': txtHas('Pauli exclusion principle'),
  'c3-rv20-vocab': txtHas("Hund's rule", 'Hund’s rule'),
  'c3-rv21-vocab': txtHas('valence electrons'),
  'c3-rv22-vocab': txtHas('metals'),
  'c3-rv23-vocab': txtHas('nonmetals'),
  'c3-rv24-vocab': txtHas('transition metals'),
  'c3-rv53-fams': it => {
    const want = { Na: 'alkali metals', Ca: 'alkaline earth metals', Fe: 'transition metals', Cl: 'halogens', Ar: 'noble gases' }
    assert.equal(it.parts.length, 5)
    Object.entries(want).forEach(([s, w], i) => { assert.equal(FAMILY_WORDS[FAMILY(s)], w); assert.equal(it.parts[i].accepts[0], w); assert.ok(it.parts[i].label.includes(`(${s})`)) })
  },
}

// ---------------------------------------------------------------- tests: every item
test('every item id parses and has an independent key', () => {
  const failures = []
  const seenKinds = {}
  for (const it of items) {
    try {
      const { kind, args } = parseId(it.id)
      seenKinds[kind] = (seenKinds[kind] ?? 0) + 1
      if (['fact', 'vocab', 'fams'].includes(kind)) { assert.ok(FACTS[it.id], 'no hand key for this id'); FACTS[it.id](it) } else {
        assert.ok(HANDLERS[kind], `no handler for kind ${kind}`)
        HANDLERS[kind](it, args)
      }
    } catch (e) { failures.push(`${it.id}: ${String(e.message).split('\n')[0]}`) }
  }
  assert.deepEqual(failures, [])
  for (const id of Object.keys(FACTS)) assert.ok(items.some(i => i.id === id), `hand key for missing item ${id}`)
  console.log('verified items by kind:', JSON.stringify(seenKinds))
})
// ---------------------------------------------------------------- tests: coverage of the teacher's materials
test('Unit 3 Exam Review is recreated problem by problem', () => {
  const want = {
    1: 'rv01-fact', 2: 'rv02-fact', 3: 'rv03-fact', 4: 'rv04-fact', 5: 'rv05-fact', 6: 'rv06-fact', 7: 'rv07-fact', 8: 'rv08-cname-K', 9: 'rv09-ident-Ga', 10: 'rv10-fact',
    12: 'rv12-cval-S', 13: 'rv13-clevel-S', 14: 'rv14-cname-S', 15: 'rv15-cname-Rb', 16: 'rv16-cname-Si', 17: 'rv17-cname-Ag',
    18: 'rv18-vocab', 19: 'rv19-vocab', 20: 'rv20-vocab', 21: 'rv21-vocab', 22: 'rv22-vocab', 23: 'rv23-vocab', 24: 'rv24-vocab',
    28: 'rv28-long-N', 29: 'rv29-long-K', 30: 'rv30-long-Cr', 31: 'rv31-short-Sb', 32: 'rv32-short-Bi', 33: 'rv33-short-Tc', 34: 'rv34-short-Ge',
    35: 'rv35-ion-Te-m2', 36: 'rv36-ion-B-p3', 37: 'rv37-ion-Ba-p2', 38: 'rv38-ion-Br-m1', 39: 'rv39-ion-K-p1',
    40: 'rv40-pair-rad-C-Sn', 41: 'rv41-pair-rad-Sr-In', 42: 'rv42-rank-rad-Li-K-Cs-O', 43: 'rv43-rank-rad-Fe-P-Ra-Ti', 44: 'rv44-pair-ie-Fr-Ne', 45: 'rv45-pair-ie-Na-Si',
    46: 'rv46-rank-ie-Ar-Xe-Ba-Sn', 47: 'rv47-rank-ie-Mg-C-F-Sr', 48: 'rv48-pair-en-Cs-W', 49: 'rv49-pair-en-Fe-As', 50: 'rv50-pair-en-Na-Si', 51: 'rv51-size-Mg-p2', 52: 'rv52-size-I-m1',
  }
  for (const [n, id] of Object.entries(want)) {
    const it = items.find(i => i.id === `c3-${id}`)
    assert.ok(it, `Review #${n}: missing item c3-${id}`)
    assert.equal(it.set, 'drill'); assert.ok(it.source.includes(`#${n}`), `source of #${n}`)
  }
  for (const [n, s] of [[25, 'Mg'], [26, 'Si'], [27, 'Ti']]) for (const k of ['dpick', 'unp', 'box']) assert.ok(items.some(i => i.id === `c3-rv${n}-${k}-${s}`), `Review #${n} ${k}`)
  assert.ok(items.some(i => i.id === 'c3-rv53-fams'))
  assert.ok(!items.some(i => i.id.startsWith('c3-rv11-')), 'the teacher sheet has no problem 11')
  // the element named in each prompt matches the key
  for (const [n, id] of Object.entries(want)) {
    const m = id.match(/-(long|short|cname)-([A-Z][a-z]?)$/)
    if (!m || m[1] === 'cname') continue
    const it = items.find(i => i.id === `c3-${id}`)
    assert.ok(it.prompt.includes(`(${m[2]})`), `prompt #${n} should mention ${m[2]}`)
  }
})

test('worksheet items cover every listed element and pair', () => {
  const has = re => items.some(i => re.test(i.id))
  const trendsWS = [
    ...['Li-K', 'Ca-Ni', 'Ga-B', 'O-C', 'Cl-Br', 'Be-Ba', 'Si-S', 'Fe-Au'].map((p, i) => [`wst1${'abcdefgh'[i]}`, 'rad', p]),
    ...['Na-O', 'Be-Ba', 'Ar-F', 'Cu-Ra', 'I-Ne', 'K-V', 'Ca-Fr', 'W-Se'].map((p, i) => [`wst12${'abcdefgh'[i]}`, 'ie', p]),
    ['wst16a', 'en', 'Cl-F'], ['wst16b', 'en', 'C-N'], ['wst16d', 'en', 'As-Ca'],
  ]
  for (const [tag, t, p] of trendsWS) assert.ok(has(new RegExp(`^c3-${tag}-pair(mc)?-${t}-${p}$`)), `${tag} ${p}`)
  assert.ok(has(/^c3-wst05-rank-rad-Mg-Na-P-Si-Ar$/))
  for (const [tag, id] of [['wst9a', 'Na-p1'], ['wst9b', 'S-m2'], ['wst9c', 'I-m1'], ['wst9d', 'Al-p3']]) assert.ok(has(new RegExp(`^c3-${tag}-size-${id}$`)), tag)
  for (const [tag, l] of [['wst13a', 'Be-Mg-Sr'], ['wst13b', 'Bi-Cs-Ba'], ['wst13c', 'Na-Al-S']]) assert.ok(has(new RegExp(`^c3-${tag}-rank-ie-${l}$`)), tag)
  assert.ok(has(/^c3-wst16c-fact$/)); assert.ok(has(/^c3-wst19-rank-ea-Br-Sb-I-Te-Cl$/))
  for (const s of ['N', 'Al', 'Cu', 'Xe', 'Mg', 'Mn', 'F', 'Ba', 'Zn', 'Sn', 'S', 'K']) assert.ok(has(new RegExp(`^c3-wsd-dmulti-${s}$`)), `Orbital Diagram WS ${s}`)
  for (const s of ['Cu', 'S', 'Al']) assert.ok(has(new RegExp(`^c3-wsc-dpick-${s}$`)), `Orbital & EC WS diagram ${s}`)
  for (const id of ['long-Be', 'ionlong-O-m2', 'ionlong-Al-p3', 'long-Fe', 'short-Cr', 'short-Br', 'short-Mg', 'short-Cu']) assert.ok(has(new RegExp(`^c3-wsc-${id}$`)), `Orbital & EC WS ${id}`)
  // the Orbital Diagram worksheet's Cu uses the class exception, not straight filling
  assert.equal(fmt(atomConfig('Cu')), '1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d¹⁰')
})

test('item bank shape: sets, uniqueness, safe elements, answer positions', () => {
  const count = s => items.filter(i => i.set === s).length
  assert.ok(count('drill') >= 34 && count('A') >= 10 && count('B') >= 10)
  const prompts = new Map()
  for (const it of items) {
    const k = it.prompt
    if (prompts.has(k)) assert.ok(it.id.includes('size-I-m1') && prompts.get(k).includes('size-I-m1'), `duplicate prompt ${it.id} / ${prompts.get(k)}`)
    prompts.set(k, it.id)
  }
  // A and B must not reuse anything from the drill or from each other (same kind + same arguments)
  const sig = it => it.id.replace(/^c3-[a-z0-9]+-/, '')
  const drillSigs = new Set(items.filter(i => i.set === 'drill' && !/-(fact|vocab|fams)$/.test(i.id)).map(sig))
  const aSigs = new Set(items.filter(i => i.set === 'A').map(sig))
  for (const it of items.filter(i => i.set !== 'drill' && !/-(fact|vocab|fams)$/.test(i.id))) {
    assert.ok(!drillSigs.has(sig(it)), `${it.id} repeats a drill question`)
    if (it.set === 'B') assert.ok(!aSigs.has(sig(it)), `${it.id} repeats a set A question`)
  }
  // configuration-type items only use atoms/ions where the class rule equals measured configurations
  const IRREGULAR = new Set(['Nb', 'Ru', 'Rh', 'Pd', 'Pt', 'La', 'Ce', 'Gd', 'Ac', 'Th', 'Pa', 'U', 'Np', 'Cm'])
  for (const it of items) {
    const { kind, args } = parseId(it.id)
    if (!['long', 'short', 'ion', 'ionlong', 'cname', 'dmulti', 'smulti', 'cfgmc', 'dpick', 'rule', 'unp', 'box', 'val'].includes(kind)) continue
    const s = args[0]
    assert.ok(Z(s) <= 86 && !IRREGULAR.has(s) && !(Z(s) >= 57 && Z(s) <= 70), `${it.id}: ${s} is not a safe class-rule element`)
  }
  // multiple-choice answer positions are spread
  const tally = [0, 1, 2, 3].map(i => items.filter(x => x.type === 'mc' && x.correct === i).length)
  assert.ok(Math.max(...tally) / items.filter(x => x.type === 'mc').length < 0.4, `answer positions ${tally}`)
  for (const it of items) {
    if (it.type === 'mc') { assert.equal(new Set(it.choices).size, 4); assert.ok(it.why.length >= 25) } else assert.ok(Array.isArray(it.steps) && it.steps.length >= 1, `${it.id} steps`)
    if (it.type === 'txt' && it.mode === 'order') assert.ok(/smallest to largest/.test(it.prompt))
  }
})
// ---------------------------------------------------------------- tests: the notes
const sections = ch.sections
const sec = id => { const s = sections.find(x => x.id === id); assert.ok(s, `missing section ${id}`); return s }
const blocksOf = (id, type) => sec(id).body.filter(b => b.type === type)
const allBlocks = sections.flatMap(s => s.body.map(b => ({ ...b, section: s.id })))
const examples = allBlocks.filter(b => b.type === 'example')
const shortFmt = (conf, sym) => {
  if (Z(sym) <= 2) return fmt(conf)
  const core = NOBLE_BY_PERIOD[periodOf(sym) - 2]
  const coreKeys = new Set(straightWalk(NOBLES[core]).map(([s, k]) => `${s}${k}`))
  return `[${core}] ${fmt(conf.filter(([s, k]) => !coreKeys.has(`${s}${k}`)))}`
}
const exampleBySym = (re, sym) => examples.find(e => re.test(e.q) && e.q.includes(`(${sym})`))

test('notes: block capacities, orbital counts, energy levels and the filling order', () => {
  const t = blocksOf('c3-sublevels', 'table')[0]
  for (const l of 'spdf') {
    const row = t.rows.find(r => r[0] === l)
    assert.ok(row, `row for ${l}`)
    assert.equal(Number(row[1]), ORB[l]); assert.equal(Number(row[2]), CAPL[l]); assert.ok(row[3].startsWith(`${CAPL[l]} columns`), `${l} block width`)
  }
  assert.deepEqual(ORB, { s: 1, p: 3, d: 5, f: 7 }); assert.deepEqual(CAPL, { s: 2, p: 6, d: 10, f: 14 })
  const levels = blocksOf('c3-sublevels', 'table')[1]
  for (const row of levels.rows) assert.equal(Number(row[2].split('=').pop()), levelCap(Number(row[0])), `level ${row[0]} capacity`)
  assert.deepEqual(levels.rows.map(r => Number(r[2].split('=').pop())), [2, 8, 18, 32])
  const order = blocksOf('c3-energy-order', 'rule').find(r => r.title === 'Filling order')
  assert.ok(order.text.startsWith(FILL_NAMES.slice(0, 16).join(' → ')), `filling order rule: ${order.text}`)
  assert.ok(idx('4s') < idx('3d') && idx('5s') < idx('4d') && idx('6s') < idx('4f') && idx('4f') < idx('5d'))
  const fill = blocksOf('c3-energy-order', 'table')[0]
  let run = 0
  fill.rows.forEach(([sub, cap, tot, mark], i) => {
    assert.equal(sub, FILL_NAMES[i]); assert.equal(Number(cap), CAPOF[sub]); run += CAPOF[sub]; assert.equal(Number(tot), run)
    const noble = Object.entries(NOBLES).find(([, n]) => n === run)
    assert.equal(mark, noble ? `ends at ${{ He: 'helium', Ne: 'neon', Ar: 'argon', Kr: 'krypton', Xe: 'xenon', Rn: 'radon' }[noble[0]]}` : '')
  })
  for (const f of allBlocks.filter(b => b.type === 'figure')) assert.ok(['filling-order', 'trends'].includes(f.id), `figure ${f.id}`)
  assert.ok(allBlocks.some(b => b.type === 'figure' && b.id === 'filling-order') && allBlocks.some(b => b.type === 'figure' && b.id === 'trends'))
})

test('notes: the class exceptions table (Cr, Cu, Mo, Ag, Au)', () => {
  const t = blocksOf('c3-exceptions', 'table')[0]
  assert.deepEqual(t.rows.map(r => r[0].split(' ')[0]), ['Cr', 'Cu', 'Mo', 'Ag', 'Au'])
  for (const row of t.rows) {
    const s = row[0].split(' ')[0]
    assert.equal(row[1], shortFmt(straightWalk(Z(s)), s), `${s} expected`)
    assert.equal(row[2], shortFmt(atomConfig(s), s), `${s} actual`)
    const d = atomConfig(s).find(([sub]) => sub === EXCEPTION_Z[s][1])[1]
    assert.equal(d === 5 ? 'half-full d (d⁵)' : 'full d (d¹⁰)', row[3], `${s} reason`)
  }
  const rule = blocksOf('c3-exceptions', 'rule')[0].text
  assert.ok(rule.includes('[Ar] **4s¹ 3d⁵**') && rule.includes('[Ar] **4s¹ 3d¹⁰**'))
  assert.equal(shortFmt(atomConfig('Cr'), 'Cr'), '[Ar] 4s¹ 3d⁵'); assert.equal(shortFmt(atomConfig('Cu'), 'Cu'), '[Ar] 4s¹ 3d¹⁰')
  // Zn, Mn and Tc are NOT exceptions
  for (const s of ['Zn', 'Mn', 'Tc']) assert.ok(!EXCEPTION_Z[s] && atomConfig(s).some(([sub, k]) => /^[45]s$/.test(sub) && k === 2))
})

test('notes: every worked example agrees with the independent derivation', () => {
  const failures = []
  const run = (e, fn) => { try { fn() } catch (err) { failures.push(`${e.section}: ${e.q.slice(0, 70)} → ${String(err.message).split('\n')[0]}`) } }
  let counts = { diagram: 0, long: 0, short: 0, ion: 0, rank: 0, ident: 0 }
  for (const e of examples) {
    let m
    if ((m = e.q.match(/^Draw the orbital diagram for .+ \(([A-Z][a-z]?)\)\.$/))) run(e, () => {
      const s = m[1], conf = atomConfig(s)
      assert.ok(e.answer.startsWith(fmt(conf)), 'configuration')
      assert.equal(diagramText(parseDiagram(e.answer.split('·')[1])), diagramText(expectedDiagram(s)), 'diagram')
      const check = e.steps.at(-1)
      assert.ok(check.includes(`${total(conf)} electrons; ${unpairedOf(conf)} unpaired; ${valence(conf)} valence electron`), `check line: ${check}`)
      assert.equal(total(conf), Z(s)); counts.diagram++
    })
    else if ((m = e.q.match(/^Write the longhand electron configuration for .+ \(([A-Z][a-z]?)\)\.$/))) run(e, () => { assert.equal(e.answer, fmt(atomConfig(m[1]))); counts.long++ })
    else if ((m = e.q.match(/^Write the shorthand configuration for .+ \(([A-Z][a-z]?)\)\.$/))) run(e, () => { assert.equal(e.answer, shortFmt(atomConfig(m[1]), m[1])); counts.short++ })
    else if ((m = e.q.match(/^Write the shorthand electron configuration for ([A-Z][a-z]?)([²³]?)([⁺⁻])\.$/))) run(e, () => {
      const q = (m[2] ? SUP.indexOf(m[2]) : 1) * (m[3] === '⁺' ? 1 : -1), n = Z(m[1]) - q
      assert.ok(NOBLE_COUNTS.has(n))
      const [label, rest] = e.answer.split(': ')
      assert.equal(label, ionLabel(m[1], q))
      assert.ok(sameContent(parse(rest.split('  (')[0]), straightWalk(n)), 'ion configuration')
      assert.ok(rest.includes(`(${n} electrons)`)); counts.ion++
    })
    else if ((m = e.q.match(/^(?:Rank from smallest to largest|Arrange in order of increasing) (atomic radius|first ionization energy|electronegativity|electron affinity): ([A-Za-z, ]+?)\./)) && !e.q.includes('Then add')) run(e, () => {
      const t = { 'atomic radius': 'rad', 'first ionization energy': 'ie', electronegativity: 'en', 'electron affinity': 'ea' }[m[1]]
      const list = m[2].split(/,\s*|\s+and\s+/)
      assert.equal(e.answer, classRank(list, t).join(' < ')); assertRealData(t, list, e.q); counts.rank++
    })
    else if ((m = e.q.match(/^Identify the element: (.+?)\. \(Unit 3 Review/))) run(e, () => {
      const conf = parse(m[1]); assert.ok(e.answer.includes(`(${SYMBOLS[total(conf) - 1]})`)); counts.ident++
    })
  }
  assert.deepEqual(failures, [])
  for (const s of ['O', 'Cl', 'Fe', 'Mg', 'Si', 'Ti', 'N', 'Al', 'Cu', 'Xe', 'Mn', 'F', 'Ba', 'Zn', 'Sn', 'S', 'K', 'Cr']) assert.ok(exampleBySym(/^Draw the orbital diagram/, s), `orbital diagram example for ${s}`)
  for (const s of ['N', 'K', 'Cr']) assert.ok(exampleBySym(/^Write the longhand/, s), `longhand example for ${s}`)
  for (const s of ['Sb', 'Bi', 'Tc', 'Ge']) assert.ok(exampleBySym(/^Write the shorthand configuration/, s), `shorthand example for ${s}`)
  for (const lab of ['Te²⁻', 'B³⁺', 'Ba²⁺', 'Br⁻', 'K⁺', 'P³⁻']) assert.ok(examples.some(e => e.q === `Write the shorthand electron configuration for ${lab}.`), `ion example ${lab}`)
  assert.ok(counts.diagram >= 18 && counts.long >= 6 && counts.short >= 5 && counts.ion >= 8 && counts.rank >= 6 && counts.ident >= 3, JSON.stringify(counts))
  assert.ok(examples.length >= 10)
  // the EA example that extends a 3-atom ranking
  const ea = examples.find(e => e.q.includes('Then add Br and Cl'))
  assert.equal(ea.answer, classRank(['Sb', 'Te', 'I', 'Br', 'Cl'], 'ea').join(' < '))
  // pair examples (named by element)
  assert.equal(classBigger('C', 'Sn', 'rad'), 'Sn'); assert.equal(classBigger('Sr', 'In', 'rad'), 'Sr')
  assert.ok(examples.find(e => e.q.startsWith('Which atom has the larger atomic radius: carbon or tin')).answer.startsWith('Sn'))
  assert.ok(examples.find(e => e.q.startsWith('Which atom has the larger atomic radius: strontium or indium')).answer.startsWith('Sr'))
  assert.equal(classBigger('Fr', 'Ne', 'ie'), 'Ne'); assert.ok(examples.find(e => e.q.startsWith('Which atom has the larger first ionization energy: Fr or Ne')).answer === 'Ne')
  assert.equal(classBigger('Na', 'Si', 'ie'), 'Si'); assert.ok(examples.find(e => e.q.startsWith('Which atom has the larger first ionization energy: Na or Si')).answer === 'Si')
  assert.equal(classBigger('Cs', 'W', 'en'), 'W'); assert.ok(examples.find(e => e.q.startsWith('Which atom has the higher electronegativity: Cs or W')).answer === 'W')
  assert.equal(classBigger('Fe', 'As', 'en'), 'As'); assert.ok(examples.find(e => e.q.startsWith('Which atom has the higher electronegativity: Fe or As')).answer === 'As')
  assert.equal(classBigger('Na', 'Si', 'en'), 'Si'); assert.ok(examples.find(e => e.q.startsWith('Which atom has the higher electronegativity: Na or Si')).answer === 'Si')
})
test('notes: valence, reference table, label grid, isoelectronic table, trend tables', () => {
  // valence electrons by group
  const vt = blocksOf('c3-valence', 'table')[0]
  const groups = vt.head.slice(1).map(Number)
  vt.rows[0].slice(1).forEach((cell, i) => assert.equal(Number(cell.split(' ')[0]), valence(atomConfig(vt.rows[2][i + 1])), `valence of ${vt.rows[2][i + 1]}`))
  groups.forEach((g, i) => assert.equal(groupOf(vt.rows[2][i + 1]), g))
  assert.equal(valence(atomConfig('Ga')), 3); assert.equal(valence(atomConfig('Fe')), 2); assert.equal(valence(atomConfig('Cu')), 1); assert.equal(valence(atomConfig('S')), 6)
  // reference table 1-36
  const ref = blocksOf('c3-ref36', 'table')[0]
  assert.equal(ref.rows.length, 36)
  ref.rows.forEach((row, i) => {
    const s = SYMBOLS[i], conf = atomConfig(s)
    assert.equal(Number(row[0]), i + 1); assert.ok(row[1].startsWith(`${s} (`))
    assert.equal(row[2], shortFmt(conf, s)); assert.equal(Number(row[3]), valence(conf)); assert.equal(Number(row[4]), unpairedOf(conf))
  })
  // unpaired / boxes quick table
  const quick = blocksOf('c3-diagrams-ws', 'table')[0]
  for (const row of quick.rows) { const conf = atomConfig(row[0]); assert.equal(row[1], fmt(conf)); assert.equal(Number(row[2]), unpairedOf(conf)); assert.equal(Number(row[3]), boxesUsed(conf)); assert.equal(Number(row[4]), valence(conf)) }
  // label-the-table grid
  const grid = blocksOf('c3-label', 'table')[0]
  assert.equal(grid.rows.length, 7)
  LAYOUT.forEach((rowText, p) => {
    const want = Array(18).fill('')
    rowText.split(' ').forEach(t => { const m = t.match(/^([A-Za-z]+?)(\d+)$/); want[Number(m[2]) - 1] = m[1] })
    assert.deepEqual(grid.rows[p].slice(1), want, `period ${p + 1} of the table`)
  })
  // isoelectronic table
  const iso = blocksOf('c3-isoelectronic', 'table')[0]
  for (const row of iso.rows) for (const ion of row[2].split(', ')) {
    const m = ion.match(/^([A-Z][a-z]?)([²³]?)([⁺⁻])$/); assert.ok(m, ion)
    const q = (m[2] ? SUP.indexOf(m[2]) : 1) * (m[3] === '⁺' ? 1 : -1)
    assert.equal(Z(m[1]) - q, Number(row[1]), `${ion} electrons`)
    assert.equal(NOBLES[Object.keys(NOBLES).find(k => NOBLES[k] === Number(row[1]))], Number(row[1]))
  }
  // ionic-radius table directions
  const ionic = blocksOf('c3-ionic-radius', 'table')[0]
  for (const row of ionic.rows) assert.equal(Number(row[3]) < Number(row[1]), row[2].endsWith('⁺'), `${row[2]} vs ${row[0]}`)
  // worksheet pair tables
  for (const t of allBlocks.filter(b => b.type === 'table' && /^Periodic Trends worksheet #(1|12|16):/.test(b.caption))) {
    const trend = t.caption.includes('#12') ? 'ie' : t.caption.includes('#16') ? 'en' : 'rad'
    for (const [pair, ans] of t.rows) {
      const [a, b] = pair.split(' or ')
      if (a === 'Mg' && b === 'Ne') { assert.equal(ans, 'Mg'); continue }
      assert.equal(ans, classBigger(a, b, trend), `${t.caption}: ${pair}`); assertRealData(trend, [a, b], `${t.caption} ${pair}`)
    }
  }
  const t13 = allBlocks.find(b => b.type === 'table' && b.caption?.startsWith('Periodic Trends worksheet #13'))
  for (const [list, ans] of t13.rows) assert.equal(ans, classRank(list.split(', '), 'ie').join(' < '))
  const t9 = allBlocks.find(b => b.type === 'table' && b.caption?.startsWith('Periodic Trends worksheet #9'))
  for (const [pair, ans] of t9.rows) { const [atom, ion] = pair.split(', '); assert.equal(ans, ion.endsWith('⁺') ? atom : ion) }
  // real-data tables in the notes
  const ie = blocksOf('c3-ie', 'table')[0]
  for (const [g1, v1, g18, v18] of ie.rows) { assert.equal(Number(v1), IE[g1]); assert.equal(Number(v18), IE[g18]) }
  const en = blocksOf('c3-en', 'table')[0]
  en.head.slice(1).forEach((s, i) => assert.equal(Number(en.rows[0][i + 1]), EN[s]))
  const ea = blocksOf('c3-ea', 'table')[0]
  ea.head.forEach((s, i) => assert.equal(Number(ea.rows[0][i]), EA[s]))
})

test('cards and checklist state the same facts', () => {
  const card = q => ch.cards.find(c => c.q.startsWith(q))?.a ?? assert.fail(`missing card ${q}`)
  assert.ok(card('Class exception: chromium').includes('[Ar] 4s¹ 3d⁵')); assert.ok(card('Class exception: copper').includes('[Ar] 4s¹ 3d¹⁰'))
  const other = card('Other atoms that use the d⁴')
  for (const s of ['Mo', 'Ag', 'Au']) assert.ok(other.includes(`${s} ${shortFmt(atomConfig(s), s)}`))
  assert.equal(card('Atomic numbers of the noble gases'), `${Object.values(NOBLES).join(', ')}.`)
  assert.equal(card('Filling order through 7s'), FILL_NAMES.slice(0, 16).join(' '))
  assert.equal(card('Configuration of Te'), shortFmt(straightWalk(Z('Te') + 2), 'Te'))
  assert.ok(sameContent(parse(card('Configuration of Ba').split(',')[0]), straightWalk(Z('Ba') - 2)) && card('Configuration of Ba').includes('[Xe]') && Z('Ba') - 2 === NOBLES.Xe)
  assert.ok(card('Configuration of B³⁺').startsWith(fmt(straightWalk(2))))
  assert.ok(card('How many orbitals').includes('s = 1, p = 3, d = 5, f = 7')); assert.ok(card('How many electrons can s').includes('s = 2, p = 6, d = 10, f = 14'))
  assert.ok(card('How wide is each block').includes('s = 2 columns') && card('How wide is each block').includes('f = 14'))
  assert.ok(card('Which period-4 atom has the most unpaired').includes('Chromium') && unp('Cr') === 6)
  assert.ok(card('Valence electrons in helium').includes('Helium has 2') && valence(atomConfig('He')) === 2)
  assert.ok(card('Ar vs F').startsWith('F') && classBigger('Ar', 'F', 'ie') === 'F')
  assert.deepEqual(ch.topics.length, new Set(ch.topics).size)
  assert.equal(ch.n, 3); assert.ok(ch.checklist.length >= 8 && ch.cards.length >= 25 && ch.teacherFocus.length >= 4)
})
