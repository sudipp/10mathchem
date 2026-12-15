import Fig from './Figures.jsx'
import { Board, Card, Chip, Strip } from './VisualParts.jsx'
import { HALF_LIFE, KINDS, NUCLEAR, ORBITAL_EXAMPLES, SCIENTISTS, SIGFIGS, STAIRS, TABLE, TEMPS } from './visualData.js'
import { configOf, configText, shorthand } from '../electrons.js'
import { sup } from '../sci.js'

const INK = '#263d33'

// ---------------------------------------------------------------- Chapter 1
function Stairs() {
  return <Card wide title="Metric staircase: moving between prefixes" tip="Step down to a smaller unit: the number gets BIGGER. Step up to a bigger unit: the number gets smaller.">
    <svg viewBox="0 0 650 215" role="img" aria-label="Staircase from mega (10 to the 6) down to pico (10 to the minus 12)">
      {STAIRS.map(([name, symbol, power], i) => <g key={name} transform={`translate(${6 + i * 71},${4 + i * 12})`}>
        <rect width="65" height={200 - i * 12} rx="8" fill={power === 0 ? '#a33d20' : '#eaf0e3'} stroke={INK} />
        <text x="32" y="38" textAnchor="middle" fontSize={symbol ? 28 : 15} fontWeight="700" fill={power === 0 ? '#fff' : INK} fontFamily="system-ui, sans-serif">{symbol || 'g L m s'}</text>
        <text x="32" y="60" textAnchor="middle" fontSize="12" fill={power === 0 ? '#fff' : INK} fontFamily="system-ui, sans-serif">{name}</text>
        <text x="32" y="84" textAnchor="middle" fontSize="15" fontWeight="700" fill={power === 0 ? '#fff' : '#a33d20'} fontFamily="system-ui, sans-serif">{`10${sup(String(power))}`}</text>
      </g>)}
    </svg>
    <div className="cr-chips-row">
      <Chip tone="ink">2.5 km → 2500 m: 3 steps down, ×10³</Chip>
      <Chip tone="ink">450 mg → 0.45 g: 3 steps up, ÷10³</Chip>
      <Chip tone="ink">434 nm → 4.34 × 10⁻⁷ m</Chip>
    </div>
  </Card>
}

function Frac({ top, bottom, cancelTop, cancelBottom }) {
  return <span className="cr-frac"><span>{top[0]} {cancelTop ? <s>{top[1]}</s> : top[1]}</span><span>{bottom[0]} {cancelBottom ? <s>{bottom[1]}</s> : bottom[1]}</span></span>
}

function FactorLabel() {
  return <Card title="Factor-label: let the units cancel" tip="Unwanted unit goes on the BOTTOM so it cancels. Only the unit you want is left.">
    <div className="cr-calc">
      <span>12.0 <s>in</s></span><b>×</b><Frac top={['2.54', 'cm']} bottom={['1', 'in']} cancelBottom cancelTop />
      <b>×</b><Frac top={['1', 'm']} bottom={['100', 'cm']} cancelBottom />
      <b>=</b><strong>0.305 m</strong>
    </div>
    <Strip steps={['Write the given number with its unit.', 'Multiply by a fraction with the unwanted unit on the bottom.', 'Cross out the units that cancel.', 'Round to the sig figs of the measurement (12.0 → 3).']} />
  </Card>
}

function Temperatures() {
  return <Card title="Three temperature scales" tip="K = °C + 273 (no degree sign on K). A change of 1 °C is a change of 1 K.">
    <table className="cr-vtable">
      <thead><tr><th /><th>°C</th><th>°F</th><th>K</th></tr></thead>
      <tbody>{TEMPS.map((t, i) => <tr key={t.label} className={`cr-row-${i}`}><th scope="row">{t.label}</th><td>{t.c}</td><td>{t.f}</td><td>{t.k}</td></tr>)}</tbody>
    </table>
    <div className="cr-chips-row"><Chip>°C = (°F − 32) × 5/9</Chip><Chip>°F = (°C × 9/5) + 32</Chip><Chip>K = °C + 273</Chip></div>
  </Card>
}

function SigFigs() {
  return <Card title="Significant figures" tip="Count from the first non-zero digit. Round once, at the very end.">
    <ul className="cr-sf">{SIGFIGS.map(({ text, flags, count, why }) => {
      let d = -1
      return <li key={text}><span className="cr-num">{[...text].map((ch, i) => ch === '.' ? <span key={i}>.</span> : <span key={i} className={flags[++d] ? 'on' : 'off'}>{ch}</span>)}</span><b>{count}</b><em>{why}</em></li>
    })}</ul>
    <div className="cr-chips-row"><Chip tone="two">× ÷ → fewest sig figs</Chip><Chip tone="cov">+ − → fewest decimal places</Chip></div>
  </Card>
}

export const Chapter1 = () => <Board><Stairs /><FactorLabel /><Temperatures /><SigFigs /></Board>

// ---------------------------------------------------------------- Chapter 2
function AtomNotation() {
  return <Card title="Reading an atom: ²⁶₁₂Mg²⁺" tip="Neutrons = A − Z. Electrons = Z − charge.">
    <div className="cr-atom">
      <svg viewBox="0 0 220 220" role="img" aria-label="An atom: a small nucleus of protons and neutrons with electrons in energy levels around it">
        <circle cx="110" cy="110" r="42" fill="none" stroke="#9fae9b" strokeDasharray="4 5" />
        <circle cx="110" cy="110" r="88" fill="none" stroke="#9fae9b" strokeDasharray="4 5" />
        {[[100, 100, 'p'], [120, 102, 'n'], [106, 120, 'p'], [124, 120, 'n'], [112, 108, 'p'], [98, 118, 'n']].map(([x, y, t], i) => <circle key={i} cx={x} cy={y} r="9" fill={t === 'p' ? '#c43b2b' : '#8a948c'} stroke="#fff" />)}
        {[[110, 68], [110, 152], [22, 110], [198, 110], [48, 48], [172, 172], [172, 48], [48, 172]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill="#3a73b8" />)}
      </svg>
      <div>
        <div className="cr-notation"><span className="cr-stack"><b>26</b><b>12</b></span><span>Mg</span><sup>2+</sup></div>
        <ul className="cr-legend">
          <li><i className="d1" />top = <strong>mass number A</strong> = protons + neutrons</li>
          <li><i className="d2" />bottom = <strong>atomic number Z</strong> = protons</li>
          <li><i className="d3" />upper right = <strong>charge</strong> (2+ lost 2 electrons)</li>
        </ul>
        <div className="cr-chips-row"><Chip tone="alk">p = 12</Chip><Chip tone="ink">n = 26 − 12 = 14</Chip><Chip tone="two">e = 12 − 2 = 10</Chip></div>
        <p className="cr-small">In the picture: red = protons, gray = neutrons, blue = electrons.</p>
      </div>
    </div>
  </Card>
}

function Timeline() {
  return <Card wide title="Who found what" tip="Remember the pairs: Thomson → electron, Rutherford → nucleus, Bohr → energy levels, Chadwick → neutron.">
    <ol className="cr-timeline">{SCIENTISTS.map(s => <li key={s.who}><time>{s.when}</time><strong>{s.who}</strong><span>{s.gist}</span>{s.model && <em>{s.model}</em>}</li>)}</ol>
  </Card>
}

function Light() {
  return <Card wide title="Light problems in one line" tip="Wavelength and frequency are INVERSE. Frequency and energy are DIRECT. Always convert nm to m first.">
    <div className="cr-flow">
      <span className="cr-node">λ in nm</span><span className="cr-link">× 10⁻⁹</span>
      <span className="cr-node">λ in m</span><span className="cr-link">ν = c ÷ λ</span>
      <span className="cr-node">ν in Hz</span><span className="cr-link">E = hν</span>
      <span className="cr-node cr-end">E in J</span>
    </div>
    <div className="cr-chips-row"><Chip>c = 3.00 × 10⁸ m/s</Chip><Chip>h = 6.63 × 10⁻³⁴ J·s</Chip><Chip tone="two">shortcut: E = hc ÷ λ</Chip></div>
    <Fig id="em-spectrum" />
  </Card>
}

function Nuclear() {
  return <Card wide title="Nuclear particles and what they do to A and Z" tip="Decay (emission): particle on the RIGHT. Capture: particle on the LEFT. Top numbers add up; bottom numbers add up.">
    <div className="cr-cards4">{NUCLEAR.map(n => <div key={n.name} className="cr-mini">
      <strong>{n.name}</strong><span className="cr-big">{n.sym}</span>
      <div><Chip tone="alk">charge {n.charge}</Chip></div>
      <p>{n.a} · {n.z}</p><p className="cr-small">stopped by {n.stop}</p><p className="cr-eq">{n.eq}</p>
    </div>)}</div>
    <Fig id="penetration" />
  </Card>
}

function HalfLife() {
  return <Card title="Half-life: halve it each time" tip="N = time ÷ half-life. Not a whole number? N = log(Mi ÷ Mf) ÷ log 2.">
    <svg viewBox="0 0 440 190" role="img" aria-label="Bars halving each half-life from 100 percent down to 6.25 percent">
      {HALF_LIFE.map((h, i) => <g key={h.n} transform={`translate(0,${i * 36})`}>
        <text x="0" y="23" fontSize="15" fill={INK} fontFamily="system-ui, sans-serif">N = {h.n}</text>
        <rect x="58" y="6" width={h.pct * 2.5} height="24" rx="5" fill="#a33d20" opacity={0.35 + 0.65 * h.pct / 100} />
        <text x={66 + h.pct * 2.5} y="23" fontSize="15" fill={INK} fontFamily="system-ui, sans-serif">{h.pct}% · {h.grams} g</text>
      </g>)}
    </svg>
    <div className="cr-chips-row"><Chip>Mf = Mi (½)ᴺ</Chip><Chip tone="two">80 g, 3 half-lives → 10 g</Chip></div>
  </Card>
}

export const Chapter2 = () => <Board><AtomNotation /><HalfLife /><Light /><Nuclear /><Timeline /></Board>

// ---------------------------------------------------------------- Chapter 3
function PeriodicTable() {
  return <Card wide title="Periodic table map: blocks and families" tip="s-block = groups 1–2 (and He). p-block = groups 13–18. d-block = groups 3–12. f-block sits below. Metals are left of the stair-step line (B → At); nonmetals right.">
    <div className="cr-ptable-scroll"><div className="cr-ptable" role="img" aria-label="Periodic table colored by family">
      {Array.from({ length: 18 }, (_, i) => <span key={i} className="cr-grp" style={{ gridRow: 1, gridColumn: i + 1 }}>{i + 1}</span>)}
      {TABLE.map(c => <span key={c.z} className={`cr-el k-${c.kind}`} title={`${c.name} (${c.z})`} style={{ gridRow: c.row + 1, gridColumn: c.col }}><small>{c.z}</small>{c.symbol}</span>)}
      <span className="cr-blk" style={{ gridRow: 9, gridColumn: '1 / 3' }}>s</span>
      <span className="cr-blk" style={{ gridRow: 9, gridColumn: '3 / 13' }}>d (energy level n − 1)</span>
      <span className="cr-blk" style={{ gridRow: 9, gridColumn: '13 / 19' }}>p</span>
    </div></div>
    <div className="cr-legend-row">{KINDS.map(([k, label]) => <span key={k}><i className={`k-${k}`} />{label}</span>)}</div>
  </Card>
}

function Boxes({ boxes }) {
  return <span className="cr-boxes">{boxes.map((b, i) => <span key={i} className="cr-box">{b}</span>)}</span>
}

function Orbitals() {
  const examples = [['✔', 'right', ['↑↓', '↑', '↑']], ['✘ Hund', 'wrong', ['↑↓', '↑↓', '']], ['✘ Pauli', 'wrong', ['↑↑', '↑', '↑']]]
  return <Card title="Orbital diagrams: three rules" tip="Boxes are orbitals, arrows are electrons. Fill 1s 2s 2p 3s 3p 4s 3d…">
    <div className="cr-chips-row"><Chip tone="one">Aufbau: lowest energy first</Chip><Chip tone="two">Pauli: 2 per box, opposite spins</Chip><Chip tone="three">Hund: one in each box before pairing</Chip></div>
    {ORBITAL_EXAMPLES.map(el => <div key={el.Z} className="cr-orbrow"><strong>{el.symbol}</strong>{el.rows.map(r => <span key={r.sub} className="cr-sub"><em>{r.sub}</em><Boxes boxes={r.boxes} /></span>)}</div>)}
    <p className="cr-small">Three ways to draw 2p⁴:</p>
    <div className="cr-orbrow">{examples.map(([label, kind, boxes]) => <span key={label} className={`cr-sub cr-${kind}`}><em>{label}</em><Boxes boxes={boxes} /></span>)}</div>
  </Card>
}

function Configs() {
  const sulfur = configText(configOf(16))
  return <Card title="Reading and shortening a configuration" tip="Shorthand: go UP one row to the noble gas on the right, bracket it, write what is left.">
    <p className="cr-parts"><span><b className="c1">3</b><small>energy level</small></span><span><b className="c2">p</b><small>block (orbital)</small></span><span><b className="c3">4</b><small>electrons in it</small></span></p>
    <p className="cr-config">S: {sulfur} <b>→</b> <mark>[Ne]</mark> {shorthand(16).rest.length ? configText(shorthand(16).rest) : ''}</p>
    <p className="cr-config">Cr (exception): {shorthand(24).text} <small>half-full d</small></p>
    <p className="cr-config">Cu (exception): {shorthand(29).text} <small>full d</small></p>
    <p className="cr-config">Ions: P³⁻ has 15 + 3 = 18 e⁻ → {shorthand(15, -3).text} · Al³⁺ has 13 − 3 = 10 e⁻ → {configText(configOf(13, 3))}</p>
  </Card>
}

function IonSize() {
  return <Card wide title="Atoms vs their ions" tip="Cation: lost electrons, SMALLER. Anion: gained electrons, LARGER.">
    <svg viewBox="0 0 360 130" style={{ maxWidth: 520, margin: 'auto' }} role="img" aria-label="Sodium shrinks when it loses an electron; chlorine grows when it gains one">
      {[[45, 28, 'Na', '#e9a23b'], [135, 16, 'Na⁺', '#e9a23b'], [235, 24, 'Cl', '#5aa469'], [315, 38, 'Cl⁻', '#5aa469']].map(([x, r, t, c]) => <g key={t}>
        <circle cx={x} cy="55" r={r} fill={c} opacity={t.includes('⁺') || t.includes('⁻') ? 0.95 : 0.55} stroke={INK} />
        <text x={x} y="60" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK} fontFamily="system-ui, sans-serif">{t}</text></g>)}
      <text x="90" y="118" textAnchor="middle" fontSize="14" fill={INK} fontFamily="system-ui, sans-serif">loses e⁻ → smaller</text>
      <text x="275" y="118" textAnchor="middle" fontSize="14" fill={INK} fontFamily="system-ui, sans-serif">gains e⁻ → larger</text>
    </svg>
  </Card>
}

export const Chapter3 = () => <Board><PeriodicTable /><Orbitals /><Configs /><IonSize /><Card wide title="Order of filling"><Fig id="filling-order" /></Card><Card wide title="Trends: which way is bigger?"><Fig id="trends" /></Card></Board>
