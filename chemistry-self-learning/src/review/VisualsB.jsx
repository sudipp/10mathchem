import Fig from './Figures.jsx'
import { Board, Card, Chip, Down, Strip } from './VisualParts.jsx'
import { CALORIMETER, CALORIMETER_TF, CRISS, HEAT_EXAMPLE, NAMING, OXYANIONS, VSEPR, glyph } from './visualData.js'
import { pretty } from '../ionic.js'
import { sup } from '../sci.js'
import { show, whole } from '../energy.js'

const INK = '#263d33'
const FONT = 'system-ui, sans-serif'
const ionCharge = c => `${sup(Math.abs(c) === 1 ? '' : Math.abs(c))}${c < 0 ? '⁻' : '⁺'}`

// ---------------------------------------------------------------- Chapter 4
function Shape({ bonding, lone, name, angle, example }) {
  const g = glyph(bonding, lone)
  const at = (deg, r) => [60 + r * Math.cos(deg * Math.PI / 180), 60 - r * Math.sin(deg * Math.PI / 180)]
  return <figure className="cr-shape">
    <svg viewBox="0 0 120 120" role="img" aria-label={`${name}: ${bonding} bonded atoms and ${lone} lone pairs`}>
      {g.atoms.map(({ deg, wedge }) => {
        const [x, y] = at(deg, 40)
        return wedge
          ? <polygon key={deg} points={`60,60 ${x - 6},${y} ${x + 6},${y}`} fill={INK} />
          : <line key={deg} x1="60" y1="60" x2={x} y2={y} stroke={INK} strokeWidth="3" />
      })}
      {g.atoms.map(({ deg }) => { const [x, y] = at(deg, 40); return <circle key={deg} cx={x} cy={y} r="9" fill="#eaf0e3" stroke={INK} /> })}
      {g.lone.map(deg => {
        const [x, y] = at(deg, 30), [dx, dy] = [Math.sin(deg * Math.PI / 180) * 5, Math.cos(deg * Math.PI / 180) * 5]
        return <g key={deg} fill="#c43b2b"><circle cx={x + dx} cy={y + dy} r="3.4" /><circle cx={x - dx} cy={y - dy} r="3.4" /></g>
      })}
      <circle cx="60" cy="60" r="12" fill="#a33d20" /><text x="60" y="65" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily={FONT}>A</text>
    </svg>
    <figcaption><strong>{name}</strong><span>{angle}</span><em>{example}</em></figcaption>
    <small>{bonding} bonds · {lone} lone</small>
  </figure>
}

function Shapes() {
  return <Card wide title="VSEPR shapes: count the pairs around the center" tip="Pairs spread as far apart as possible. Lone pairs (red dots) push the bonds closer together, so the angle shrinks.">
    <div className="cr-shapes">{VSEPR.map(([b, l, name, angle, example]) => <Shape key={`${b}${l}`} bonding={b} lone={l} name={name} angle={angle} example={example} />)}</div>
  </Card>
}

function Polarity() {
  return <Card title="Polar or nonpolar? Two questions" tip="Class rule: POLAR if the outside atoms differ OR the center has a lone pair. Otherwise nonpolar.">
    <div className="cr-decide">
      <p className="cr-ask"><span>Are the OUTSIDE atoms different?</span><Chip tone="two">yes → POLAR</Chip></p>
      <Down label="no" />
      <p className="cr-ask"><span>Any lone pair on the CENTER atom?</span><Chip tone="two">yes → POLAR</Chip></p>
      <Down label="no" />
      <p className="cr-ask"><Chip tone="cov">NONPOLAR</Chip></p>
    </div>
    <div className="cr-chips-row">
      <Chip tone="two">H₂O: 2 lone pairs</Chip><Chip tone="two">NH₃: 1 lone pair</Chip><Chip tone="two">HCN: H ≠ N</Chip>
      <Chip tone="cov">CO₂: same, none</Chip><Chip tone="cov">CH₄: same, none</Chip><Chip tone="cov">BF₃: same, none</Chip>
    </div>
  </Card>
}

function Bonds() {
  return <Card title="Ionic or covalent?" tip="Metal + nonmetal (or any polyatomic ion): ionic. Two nonmetals: covalent.">
    <div className="cr-flow">
      <span className="cr-node">Na•</span><span className="cr-link">gives e⁻ →</span><span className="cr-node">•Cl</span>
      <span className="cr-link">=</span><span className="cr-node cr-end">Na⁺ Cl⁻</span>
    </div>
    <p className="cr-small"><strong>Ionic:</strong> electrons are TRANSFERRED. Cation + anion. Formula = simplest ratio (reduce it).</p>
    <div className="cr-flow">
      <span className="cr-node">H•</span><span className="cr-link">share →</span><span className="cr-node">•H</span>
      <span className="cr-link">=</span><span className="cr-node cr-end">H : H</span>
    </div>
    <p className="cr-small"><strong>Covalent:</strong> electrons are SHARED. Molecule. Subscripts count real atoms (never reduce).</p>
  </Card>
}

function Lewis() {
  return <Card title="Lewis structure in 5 steps: CO₂" tip="Each line is a shared pair (2 e⁻). Double bond = 4 e⁻, triple bond = 6 e⁻.">
    <Strip steps={['Add up valence e⁻: C 4 + O 6 + O 6 = 16.', 'Put C (the least electronegative atom) in the center, with an O on each side.', 'Join with single bonds: O–C–O uses 4 e⁻.', 'Put the other 12 e⁻ on the outside atoms first.', 'Center has only 4? Move lone pairs in to make double bonds.']} />
    <svg viewBox="0 0 250 100" role="img" aria-label="O double bonded to C double bonded to O, each oxygen with two lone pairs">
      {[[45, 'O'], [205, 'O']].map(([x, t]) => <g key={x}>
        <text x={x} y="58" textAnchor="middle" fontSize="30" fontWeight="700" fill={INK} fontFamily={FONT}>{t}</text>
        {[[-8, 24], [8, 24], [-8, 74], [8, 74]].map(([dx, cy], i) => <circle key={i} cx={x + dx} cy={cy} r="3.4" fill="#c43b2b" />)}
      </g>)}
      <text x="125" y="58" textAnchor="middle" fontSize="30" fontWeight="700" fill={INK} fontFamily={FONT}>C</text>
      {[[64, 108], [142, 186]].map(([a, b]) => [43, 53].map(y => <line key={`${a}${y}`} x1={a} y1={y} x2={b} y2={y} stroke={INK} strokeWidth="3" />))}
    </svg>
    <div className="cr-chips-row"><Chip>16 e⁻ used</Chip><Chip tone="cov">linear · 180° · nonpolar</Chip></div>
  </Card>
}

function Naming() {
  return <Card wide title="Naming: which lane am I in?" tip="Ask in this order: Is there a metal? Is it a Type I metal? Is there a polyatomic ion? Are both elements nonmetals? Does it start with H?">
    <div className="cr-lanes">{NAMING.map(n => <div key={n.type} className={`cr-lane cr-tone-${n.tone}`}>
      <strong>{n.type}</strong><span>{n.see}</span><em>{n.how}</em><code>{pretty(n.formula)} → {n.name}</code>
    </div>)}</div>
  </Card>
}

function Oxyanions() {
  return <Card wide title="Oxyanion ladders: -ate has one MORE oxygen than -ite" tip="Same charge for -ate and -ite. Chlorine has four rungs: hypo- (fewest O), -ite, -ate, per- (most O).">
    <div className="cr-ladders">{OXYANIONS.map(({ family, ions }) => <div key={family} className="cr-ladder">
      <strong>{family}</strong>
      {ions.map(([formula, name, charge, oxygens]) => <div key={formula} className="cr-rung">
        <span className="cr-ox" aria-label={`${oxygens} oxygens`}>{Array.from({ length: oxygens }, (_, i) => <i key={i} />)}</span>
        <b>{pretty(formula)}{ionCharge(charge)}</b><em>{name}</em>
      </div>)}
    </div>)}</div>
  </Card>
}

function CrissCross() {
  const [[cat, cq], [an, aq]] = [CRISS.cation, CRISS.anion]
  return <Card title="Criss-cross: swap the charges" tip="Charges become subscripts. Drop the signs, and reduce to the simplest ratio.">
    <svg viewBox="0 0 270 190" role="img" aria-label={`${cat} ${cq} plus and ${an} ${aq} minus cross over to give ${CRISS.formula}`}>
      <defs><marker id="cr-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#a33d20" /></marker></defs>
      <text x="55" y="50" fontSize="34" fontWeight="700" fill={INK} fontFamily={FONT}>{cat}</text>
      <text x="100" y="32" fontSize="20" fontWeight="700" fill="#a33d20" fontFamily={FONT}>{cq}+</text>
      <text x="165" y="50" fontSize="34" fontWeight="700" fill={INK} fontFamily={FONT}>{an}</text>
      <text x="193" y="32" fontSize="20" fontWeight="700" fill="#a33d20" fontFamily={FONT}>{aq}−</text>
      <line x1="108" y1="40" x2="196" y2="140" stroke="#a33d20" strokeWidth="2.5" markerEnd="url(#cr-arrow)" />
      <line x1="200" y1="40" x2="106" y2="140" stroke="#a33d20" strokeWidth="2.5" markerEnd="url(#cr-arrow)" />
      <text x="55" y="165" fontSize="34" fontWeight="700" fill={INK} fontFamily={FONT}>{cat}</text>
      <text x="100" y="172" fontSize="20" fontWeight="700" fill="#a33d20" fontFamily={FONT}>{aq}</text>
      <text x="165" y="165" fontSize="34" fontWeight="700" fill={INK} fontFamily={FONT}>{an}</text>
      <text x="193" y="172" fontSize="20" fontWeight="700" fill="#a33d20" fontFamily={FONT}>{cq}</text>
    </svg>
    <div className="cr-chips-row"><Chip tone="two">{cat}{ionCharge(cq)} + {an}{ionCharge(-aq)} → {pretty(CRISS.formula)}</Chip><Chip>check: 2(+3) + 3(−2) = 0</Chip></div>
  </Card>
}

export const Chapter4 = () => <Board><Shapes /><Polarity /><Bonds /><Lewis /><CrissCross /><Naming /><Oxyanions /></Board>

// ---------------------------------------------------------------- Chapter 5
function WhichEquation() {
  return <Card wide title="Which equation? Look at the curve" tip="Slanted part: the temperature is changing → q = mcΔT. Flat part: a phase change at constant temperature → q = mΔH.">
    <div className="cr-lanes">
      <div className="cr-lane cr-tone-one"><strong>Slanted line</strong><span>Temperature changes inside ONE phase</span><em>q = m × c × ΔT, with ΔT = Tf − Ti</em><code>ice 2.08 · water 4.184 · steam 2.04 J/g·°C</code></div>
      <div className="cr-lane cr-tone-two"><strong>Flat line</strong><span>Phase change, temperature stays put</span><em>q = m × ΔH</em><code>melt/freeze 0 °C: 334 J/g · boil/condense 100 °C: 2260 J/g</code></div>
    </div>
    <div className="cr-chips-row"><Chip tone="two">q + : heat absorbed (endothermic)</Chip><Chip tone="one">q − : heat released (exothermic)</Chip><Chip>whole joules, one step at a time</Chip></div>
    <Fig id="heating-curve" />
  </Card>
}

function HeatBars() {
  const rows = HEAT_EXAMPLE.steps, scale = 310 / Math.max(...HEAT_EXAMPLE.steps.map(s => s.rounded))
  const names = ['Ice warms: −25 → 0 °C', 'Ice melts at 0 °C', 'Water warms: 0 → 83 °C']
  return <Card wide title="Worked: 35.0 g of ice at −25 °C → water at 83 °C" tip="Do one step at a time, round each to a whole joule, then add.">
    <svg viewBox="0 0 440 200" role="img" aria-label="Three heating steps add up to 25,665 joules" style={{ maxWidth: 560, margin: 'auto' }}>
      {rows.map((s, i) => <g key={s.label} transform={`translate(0,${i * 52})`}>
        <text x="0" y="16" fontSize="15" fontWeight="700" fill={INK} fontFamily={FONT}>{names[i]}</text>
        <rect x="0" y="24" width={Math.max(8, s.rounded * scale)} height="20" rx="5" fill={s.kind === 'melt' ? '#2f78b7' : '#a33d20'} opacity="0.85" />
        <text x={Math.max(8, s.rounded * scale) + 8} y="40" fontSize="15" fill={INK} fontFamily={FONT}>{whole(s.rounded)} J</text>
      </g>)}
      <text x="0" y="190" fontSize="18" fontWeight="700" fill={INK} fontFamily={FONT}>Total = {whole(HEAT_EXAMPLE.total)} J</text>
    </svg>
    <div className="cr-chips-row"><Chip>35.0 × 2.08 × 25</Chip><Chip tone="two">35.0 × 334</Chip><Chip>35.0 × 4.184 × 83</Chip></div>
  </Card>
}

function EndoExo() {
  const panel = (x, up, title, sub) => <g transform={`translate(${x},0)`}>
    <line x1="10" y1={up ? 120 : 40} x2="90" y2={up ? 120 : 40} stroke={INK} strokeWidth="3" />
    <line x1="150" y1={up ? 40 : 120} x2="230" y2={up ? 40 : 120} stroke={INK} strokeWidth="3" />
    <line x1="120" y1={up ? 112 : 48} x2="120" y2={up ? 48 : 112} stroke="#a33d20" strokeWidth="3" markerEnd="url(#cr-arrow2)" />
    <text x="50" y={up ? 140 : 32} textAnchor="middle" fontSize="12" fill={INK} fontFamily={FONT}>start</text>
    <text x="190" y={up ? 32 : 140} textAnchor="middle" fontSize="12" fill={INK} fontFamily={FONT}>end</text>
    <text x="120" y="162" textAnchor="middle" fontSize="14" fontWeight="700" fill="#a33d20" fontFamily={FONT}>{title}</text>
    <text x="120" y="180" textAnchor="middle" fontSize="12" fill={INK} fontFamily={FONT}>{sub}</text>
  </g>
  return <Card wide title="Endothermic vs exothermic" tip="ENdothermic = energy ENters the system. EXothermic = energy EXits.">
    <svg viewBox="0 0 480 190" role="img" aria-label="Endothermic: potential energy goes up, q positive. Exothermic: potential energy goes down, q negative." style={{ maxWidth: 640, margin: 'auto' }}>
      <defs><marker id="cr-arrow2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#a33d20" /></marker></defs>
      {panel(0, true, 'Endothermic: q > 0', 'melting, boiling')}
      {panel(240, false, 'Exothermic: q < 0', 'freezing, condensing')}
    </svg>
  </Card>
}

function Calorimeter() {
  const { mw, Tw, mm, cm, Tm } = CALORIMETER
  return <Card wide title="Calorimetry: heat lost by the metal = heat gained by the water" tip="Set q_water = −q_metal, then solve for the one unknown. The final temperature lands BETWEEN the two starting temperatures.">
    <div className="cr-calorimeter">
      <svg viewBox="0 0 220 190" role="img" aria-label="A hot metal block dropped into a cup of cool water with a thermometer">
        <rect x="70" y="14" width="46" height="34" rx="4" fill="#8a948c" stroke={INK} /><text x="93" y="36" textAnchor="middle" fontSize="12" fill="#fff" fontFamily={FONT}>Pb</text>
        <path d="M45,60 L55,170 L165,170 L175,60 Z" fill="#cfe3f5" stroke={INK} strokeWidth="2" />
        <path d="M50,100 L55,170 L165,170 L170,100 Z" fill="#7fb4e3" opacity="0.7" />
        <rect x="140" y="30" width="8" height="110" rx="4" fill="#fff" stroke={INK} /><rect x="142" y="90" width="4" height="48" fill="#c43b2b" />
        <text x="110" y="132" textAnchor="middle" fontSize="12" fill={INK} fontFamily={FONT}>water</text>
        <text x="93" y="8" textAnchor="middle" fontSize="11" fill="#a33d20" fontFamily={FONT}>{show(Tm, 4)} °C</text>
        <text x="110" y="186" textAnchor="middle" fontSize="11" fill={INK} fontFamily={FONT}>{show(Tw, 3)} °C</text>
      </svg>
      <div>
        <Strip steps={['Water gains heat: q = m c (Tf − Tw), positive.', 'Metal loses heat: q = m c (Tf − Tm), negative.', 'Write q_water = −q_metal.', 'Solve for the unknown (Tf, c, or a mass).']} />
        <p className="cr-small">Example: {show(mw, 3)} g water at {show(Tw, 3)} °C + {show(mm, 4)} g lead (c = {cm}) at {show(Tm, 4)} °C</p>
        <div className="cr-chips-row"><Chip tone="two">Tf = {show(CALORIMETER_TF, 3)} °C</Chip><Chip>between {show(Tw, 3)} and {show(Tm, 4)} ✔</Chip></div>
      </div>
    </div>
  </Card>
}

export const Chapter5 = () => <Board><WhichEquation /><HeatBars /><EndoExo /><Calorimeter /></Board>
