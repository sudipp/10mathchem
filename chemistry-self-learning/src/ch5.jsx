// Chapter 5: energy. Animations for the six lessons, reference tables from the class notes, and the worksheet help.
import { RefTable, ReviewLink, StepPart } from './ChemBits.jsx'
import { SPECIFIC_HEATS, WATER } from './energy.js'
import {
  CAL_ITEMS, CAL_NOTES, CAL_STEPS, CURVE_CONCEPT, CURVE_ITEMS, CURVE_MATH_STEPS, CURVE_NOTES, CURVE_STEPS, ENERGY_STEPS, REVIEW_CAL, REVIEW_CURVE, REVIEW_CURVE_CALC,
  REVIEW_SPECIFIC, SEGMENTS, SOLVE_STEPS, SPECIFIC_ITEMS, SPECIFIC_NOTES, SPECIFIC_STEPS, VOCAB, VOCAB_ITEMS,
} from './ch5-data.js'

const INK = '#2E4036', ACCENT = '#CC5833', SOFT = '#e5e6db', MUTED = '#879783', BLUE = '#3D6B9A', ICE = '#cfe3ef', WARM = '#f3d9c9'

// SVG text with subscripts: "T_f", "q_water", "ΔH_vap" → T with a lowered, smaller f.
function sub(text) {
  const parts = String(text).split(/_([a-z]+)/)
  return parts.map((p, i) => i % 2 ? <tspan key={i} dy="4" fontSize="0.72em">{p}</tspan> : i ? <tspan key={i} dy="-4">{p}</tspan> : p)
}

function Arrow({ x1, y1, x2, y2, color = ACCENT, width = 4, label, id }) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  return <g>
    <defs><marker id={id} markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={color} /></marker></defs>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={width} markerEnd={`url(#${id})`} />
    {label && <text x={mx} y={my - 10} textAnchor="middle" fontSize="15" fontWeight="700" fill={color}>{label}</text>}
  </g>
}
function Box({ x, y, w, h, fill = SOFT, title, sub, dark }) {
  return <g>
    <rect x={x} y={y} width={w} height={h} rx="16" fill={fill} />
    <text x={x + w / 2} y={y + h / 2 - (sub ? 4 : -6)} textAnchor="middle" fontSize="18" fontWeight="700" fill={dark ? '#fff' : INK}>{title}</text>
    {sub && <text x={x + w / 2} y={y + h / 2 + 20} textAnchor="middle" fontSize="13" fill={dark ? '#fff' : '#536448'}>{sub}</text>}
  </g>
}
// Particles in a box; `speed` sets the length of the motion trails.
function Particles({ x, y, w, h, speed, color }) {
  const pts = [[0.2, 0.3], [0.55, 0.2], [0.8, 0.4], [0.3, 0.7], [0.65, 0.65], [0.45, 0.45], [0.15, 0.55], [0.85, 0.8]]
  return <g>{pts.map(([a, b], i) => { const cx = x + a * w, cy = y + b * h, ang = i * 1.7; return <g key={i}>
    <line x1={cx} y1={cy} x2={cx - Math.cos(ang) * speed} y2={cy - Math.sin(ang) * speed} stroke={color} strokeWidth="2" opacity="0.45" />
    <circle cx={cx} cy={cy} r="7" fill={color} />
  </g> })}</g>
}

// ---------- Lesson 1: energy, heat and temperature ----------
export function EnergyFigure({ step }) {
  const s = ENERGY_STEPS[step]
  return <svg viewBox="0 0 600 320" role="img" aria-label={s.text}>
    {s.kind === 'convert' && <g>
      <Box x={20} y={110} w={200} h={90} fill={INK} dark title="Octane, C₈H₁₈" sub="chemical potential energy" />
      <Arrow id="a5c1" x1={225} y1={140} x2={380} y2={95} />
      <Arrow id="a5c2" x1={225} y1={170} x2={380} y2={225} />
      <Box x={390} y={50} w={180} h={90} title="Pistons move" sub="kinetic energy" />
      <Box x={390} y={180} w={180} h={90} fill={WARM} title="Heat" sub="thermal energy" />
      <text x="300" y="300" className="diagram-caption">LAW OF CONSERVATION OF ENERGY · ENERGY IN = ENERGY OUT</text>
    </g>}
    {(s.kind === 'endo' || s.kind === 'exo') && <g>
      <rect x="40" y="30" width="520" height="240" rx="24" fill={s.kind === 'endo' ? ICE : WARM} opacity="0.55" />
      <text x="60" y="58" fontSize="14" fontWeight="700" fill="#536448">SURROUNDINGS</text>
      <Box x={225} y={110} w={150} h={80} fill={s.kind === 'endo' ? BLUE : ACCENT} dark title="System" sub={s.kind === 'endo' ? 'gains energy' : 'loses energy'} />
      {s.kind === 'endo'
        ? <><Arrow id="a5e1" x1={80} y1={150} x2={215} y2={150} label="heat" /><Arrow id="a5e2" x1={520} y1={150} x2={385} y2={150} label="heat" /></>
        : <><Arrow id="a5e1" x1={220} y1={150} x2={85} y2={150} label="heat" /><Arrow id="a5e2" x1={380} y1={150} x2={515} y2={150} label="heat" /></>}
      <text x="300" y="235" textAnchor="middle" fontSize="22" fontWeight="700" fill={INK}>{s.kind === 'endo' ? 'ENDOTHERMIC · q is +' : 'EXOTHERMIC · q is −'}</text>
      <text x="300" y="300" className="diagram-caption">{s.kind === 'endo' ? 'EXAMPLES: MELTING ICE, BOILING WATER, COOKING AN EGG' : 'EXAMPLES: BURNING FUEL, FREEZING WATER, CONDENSING STEAM'}</text>
    </g>}
    {s.kind === 'temp' && <g>
      {[[60, 'COLD · 5 °C', 8, BLUE], [330, 'HOT · 90 °C', 34, ACCENT]].map(([x, label, speed, color]) => <g key={label}>
        <rect x={x} y="50" width="210" height="190" rx="20" fill="#fffdf7" stroke={MUTED} strokeWidth="2" />
        <Particles x={x + 10} y={60} w={190} h={170} speed={speed} color={color} />
        <text x={x + 105} y="270" textAnchor="middle" fontSize="16" fontWeight="700" fill={INK}>{label}</text>
      </g>)}
      <text x="300" y="305" className="diagram-caption">FASTER PARTICLES = MORE KINETIC ENERGY = HIGHER TEMPERATURE</text>
    </g>}
    {(s.kind === 'flow' || s.kind === 'equal') && <g>
      <Box x={50} y={100} w={170} h={110} fill={s.kind === 'flow' ? ACCENT : '#d98a68'} dark title="Hot cocoa" sub={s.kind === 'flow' ? '80 °C' : '45 °C'} />
      <Box x={380} y={100} w={170} h={110} fill={s.kind === 'flow' ? BLUE : '#7d93a8'} dark title="Cold hands" sub={s.kind === 'flow' ? '10 °C' : '45 °C'} />
      {s.kind === 'flow' ? <Arrow id="a5f" x1={228} y1={155} x2={370} y2={155} label="heat" width={6} />
        : <text x="300" y="162" textAnchor="middle" fontSize="20" fontWeight="700" fill={INK}>=</text>}
      <text x="300" y="260" textAnchor="middle" fontSize="20" fontWeight="700" fill={INK}>{s.kind === 'flow' ? 'Heat flows warmer → cooler' : 'Same temperature: thermal equilibrium'}</text>
      <text x="300" y="300" className="diagram-caption">{s.kind === 'flow' ? 'THE CUP COOLS DOWN · THE HANDS WARM UP' : 'NO MORE NET HEAT FLOW'}</text>
    </g>}
  </svg>
}

// ---------- Lesson 2: specific heat and q = mcΔT ----------
function Thermo({ x, level, label, color = ACCENT }) {
  const top = 60, bottom = 250
  return <g>
    <rect x={x - 10} y={top} width="20" height={bottom - top} rx="10" fill={SOFT} />
    <rect x={x - 10} y={bottom - (bottom - top) * level} width="20" height={(bottom - top) * level} rx="10" fill={color} />
    <circle cx={x} cy={bottom + 12} r="18" fill={color} />
    {label && <text x={x} y={top - 12} textAnchor="middle" fontSize="15" fontWeight="700" fill={INK}>{label}</text>}
  </g>
}
export function SpecificFigure({ step }) {
  const s = SPECIFIC_STEPS[step]
  if (s.kind === 'gram') return <svg viewBox="0 0 600 320" role="img" aria-label={s.text}>
    <rect x="70" y="110" width="120" height="120" rx="14" fill={ICE} stroke={BLUE} strokeWidth="3" />
    <text x="130" y="178" textAnchor="middle" fontSize="22" fontWeight="700" fill={INK}>1 g water</text>
    <Arrow id="a5g" x1={205} y1={170} x2={355} y2={170} label="+ 4.184 J" />
    <Thermo x={420} level={0.42} label="+1 °C" />
    <text x="510" y="170" fontSize="20" fontWeight="700" fill={INK}>c = 4.184</text>
    <text x="510" y="196" fontSize="14" fill="#536448">J/g·°C</text>
    <text x="300" y="305" className="diagram-caption">SPECIFIC HEAT = ENERGY FOR 1 GRAM, 1 DEGREE</text>
  </svg>
  if (s.kind === 'compare') return <svg viewBox="0 0 600 320" role="img" aria-label={s.text}>
    {[[90, 'Aluminum', '#b9c0c4', 0.903, 0.4], [330, 'Copper', '#c8794a', 0.385, 0.9]].map(([x, name, fill, c, level]) => <g key={name}>
      <rect x={x} y="120" width="110" height="100" rx="12" fill={fill} />
      <text x={x + 55} y="165" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK}>50 g</text>
      <text x={x + 55} y="190" textAnchor="middle" fontSize="15" fill={INK}>{name}</text>
      <text x={x + 55} y="248" textAnchor="middle" fontSize="14" fill="#536448">c = {c}</text>
      <Thermo x={x + 150} level={level} label={level > 0.5 ? 'hotter' : 'slower'} />
    </g>)}
    <text x="300" y="306" className="diagram-caption">SAME HEAT IN · BIGGER c → SMALLER TEMPERATURE RISE</text>
  </svg>
  const cells = [['q', 'heat (J)'], ['m', 'mass (g)'], ['c', 'specific heat (J/g·°C)'], ['dT', 'ΔT = T_final − T_initial (°C)']]
  const xs = [70, 230, 360, 490]
  return <svg viewBox="0 0 600 320" role="img" aria-label={s.text}>
    <text x="300" y="70" textAnchor="middle" fontSize="44" fontWeight="700" fill={INK}>q = m · c · ΔT</text>
    {cells.map(([k, label], i) => {
      const v = s.vals[k], hot = k === 'q' && s.done
      return <g key={k}>
        <rect x={xs[i] - 55} y="120" width="110" height="70" rx="14" fill={hot ? (s.cool ? BLUE : ACCENT) : v ? '#fffdf7' : SOFT} stroke={v ? INK : 'none'} strokeWidth="1.5" />
        <text x={xs[i]} y="163" textAnchor="middle" fontSize={v && v.length > 7 ? 18 : 22} fontWeight="700" fill={hot ? '#fff' : INK}>{v ?? (k === 'dT' ? 'ΔT' : k)}</text>
        <text x={xs[i]} y="214" textAnchor="middle" fontSize="12" fill="#536448">{label.split(' (')[0]}</text>
        <text x={xs[i]} y="230" textAnchor="middle" fontSize="11" fill="#536448">{label.includes('(') ? `(${label.split(' (')[1]}` : ''}</text>
      </g>
    })}
    <text x="150" y="165" textAnchor="middle" fontSize="26" fill={MUTED}>=</text>
    <text x="295" y="165" textAnchor="middle" fontSize="22" fill={MUTED}>×</text>
    <text x="425" y="165" textAnchor="middle" fontSize="22" fill={MUTED}>×</text>
    <text x="300" y="290" className="diagram-caption">{s.done ? (s.cool ? 'q < 0 → HEAT RELEASED · EXOTHERMIC' : 'q > 0 → HEAT ABSORBED · ENDOTHERMIC') : 'ΔT IS ALWAYS FINAL − INITIAL'}</text>
  </svg>
}

// ---------- Lesson 3: rearranging q = mcΔT ----------
export function SolveFigure({ step }) {
  const s = SOLVE_STEPS[step]
  const cell = { q: [180, 150], m: [112, 240], c: [180, 240], dT: [248, 240] }
  return <svg viewBox="0 0 600 320" role="img" aria-label={s.text}>
    <path d="M60 280 L300 280 L180 40 Z" fill="#fffdf7" stroke={INK} strokeWidth="3" />
    <line x1="105" y1="190" x2="255" y2="190" stroke={INK} strokeWidth="2.5" />
    <line x1="146" y1="190" x2="146" y2="280" stroke={INK} strokeWidth="2" />
    <line x1="214" y1="190" x2="214" y2="280" stroke={INK} strokeWidth="2" />
    {Object.entries(cell).map(([k, [x, y]]) => {
      const on = s.cover === k
      return <g key={k}>
        {on && <circle cx={x} cy={y - 8} r="27" fill={ACCENT} />}
        <text x={x} y={y} textAnchor="middle" fontSize={k === 'q' ? 34 : 26} fontWeight="700" fill={on ? '#fff' : INK}>{k === 'dT' ? 'ΔT' : k}</text>
      </g>
    })}
    {(s.lines ?? ['q = m × c × ΔT', 'c = q / (m × ΔT)', 'm = q / (c × ΔT)', 'ΔT = q / (m × c)']).map((l, i, all) =>
      <text key={i} x="340" y={95 + i * (s.lines ? 60 : 48)} fontSize={s.lines ? 24 : 21} fontWeight={i === all.length - 1 && s.lines ? 700 : 500} fill={i === all.length - 1 && s.lines ? ACCENT : INK}>{sub(l)}</text>)}
    <text x="300" y="310" className="diagram-caption">COVER THE UNKNOWN · SIDE BY SIDE = MULTIPLY · TOP OVER BOTTOM = DIVIDE</text>
  </svg>
}

// ---------- Heating and cooling curves ----------
const HEAT_PTS = [[0, -40], [60, 0], [140, 0], [300, 100], [480, 100], [540, 135]]
const COOL_PTS = [[0, 135], [60, 100], [240, 100], [400, 0], [480, 0], [540, -40]]
const cx = x => 80 + x * 0.86, cy = T => 262 - (T + 40) * (210 / 185)
export function Curve({ hi = null, cooling = false, labels = false, letters = false, numbers = true, upTo = null, title }) {
  const pts = cooling ? COOL_PTS : HEAT_PTS
  const isHi = i => hi === 'all' || (hi === 'flat' && SEGMENTS[cooling ? 4 - i : i].flat) || hi === i + 1 || (Array.isArray(hi) && hi.includes(i + 1))
  const LETTERS = 'ABCDE'
  const one = typeof hi === 'number' ? SEGMENTS[hi - 1] : null
  const legend = labels
    ? (cooling ? [['1, 3, 5: q = mcΔT (ΔT < 0)', BLUE], ['2: q = m(−2260)', BLUE], ['4: q = m(−334)', BLUE]]
      : SEGMENTS.map(s => [`${s.n}: ${s.eq}`, isHi(s.n - 1) && hi !== 'all' ? ACCENT : BLUE]))
    : one && !letters ? [[`${one.n}. ${one.name}`, ACCENT], [`${one.energy} · ${one.eq}`, ACCENT], [one.c, BLUE]] : []
  return <g>
    <line x1="80" y1="262" x2="560" y2="262" stroke={INK} strokeWidth="2" />
    <line x1="80" y1="262" x2="80" y2="30" stroke={INK} strokeWidth="2" />
    {[0, 100].map(T => <g key={T}>
      <line x1="80" x2="560" y1={cy(T)} y2={cy(T)} stroke={MUTED} strokeDasharray="5 6" />
      <text x="72" y={cy(T) + 5} textAnchor="end" fontSize="14" fontWeight="600" fill={INK}>{letters ? (T === 0 ? 'G' : 'F') : `${T}`}</text>
    </g>)}
    <text x="26" y="150" fontSize="13" fill="#536448" transform="rotate(-90 26 150)" textAnchor="middle">Temperature (°C)</text>
    <text x="320" y="285" textAnchor="middle" fontSize="13" fill="#536448">{cooling ? 'Energy released →' : letters ? 'Time (min) →' : 'Energy absorbed →'}</text>
    {pts.slice(0, -1).map((p, i) => {
      const q = pts[i + 1], on = isHi(i), faded = upTo != null && i + 1 > upTo
      return <line key={i} x1={cx(p[0])} y1={cy(p[1])} x2={cx(q[0])} y2={cy(q[1])} stroke={on ? ACCENT : INK} strokeWidth={on ? 7 : 4} strokeLinecap="round" opacity={faded ? 0.25 : 1} />
    })}
    {pts.slice(0, -1).map((p, i) => {
      const q = pts[i + 1], mx = (cx(p[0]) + cx(q[0])) / 2, my = (cy(p[1]) + cy(q[1])) / 2
      const flat = p[1] === q[1]
      return (numbers || letters) && <g key={`l${i}`}>
        <circle cx={mx + (flat ? 0 : -16)} cy={my + (flat ? -18 : 6)} r="12" fill={isHi(i) ? ACCENT : '#fffdf7'} stroke={INK} strokeWidth="1.5" />
        <text x={mx + (flat ? 0 : -16)} y={my + (flat ? -13 : 11)} textAnchor="middle" fontSize="13" fontWeight="700" fill={isHi(i) ? '#fff' : INK}>{letters ? LETTERS[i] : i + 1}</text>
      </g>
    })}
    {/* Legend in the curve's empty corner: lower right when heating, lower left when cooling. */}
    {legend.length > 0 && <g>{legend.map(([text, color], k) =>
      <text key={k} x={cooling ? 100 : 372} y={(cooling ? 150 : 165) + k * 21} fontSize="14" fontWeight="700" fill={color}>{sub(text)}</text>)}</g>}
    {title && <text x="320" y="22" textAnchor="middle" fontSize="15" fontWeight="700" fill={INK}>{title}</text>}
  </g>
}
export function CurveFigure({ step }) {
  const s = CURVE_STEPS[step]
  return <svg viewBox="0 0 600 320" role="img" aria-label={s.text}>
    <Curve hi={s.hi} cooling={s.cooling} title={s.cooling ? 'COOLING CURVE OF WATER' : 'HEATING CURVE OF WATER'} />
    {s.cooling && <text x="470" y="70" textAnchor="middle" fontSize="15" fontWeight="700" fill={BLUE}>KE ↓ · PE ↓</text>}
    {s.hi === 'flat' && <text x="470" y="215" textAnchor="middle" fontSize="15" fontWeight="700" fill={ACCENT}>flat = phase change</text>}
    <text x="300" y="310" className="diagram-caption">SLOPED: TEMPERATURE CHANGES (KE) · FLAT: PHASE CHANGES (PE)</text>
  </svg>
}
export function CurveMathFigure({ step }) {
  const s = CURVE_MATH_STEPS[step]
  return <svg viewBox="0 0 600 320" role="img" aria-label={s.text}>
    <Curve hi={s.hi} cooling={s.cooling} labels={s.labels || s.cooling} upTo={s.upTo} title={s.cooling ? 'COOLING: EVERY q IS NEGATIVE' : s.upTo ? '25.0 g OF ICE: −25.0 °C → 95.0 °C' : 'WHICH EQUATION?'} />
    {s.upTo && <circle cx={cx(140 + 160 * 0.95)} cy={cy(95)} r="7" fill={ACCENT} />}
    <text x="300" y="310" className="diagram-caption">ADD THE STEPS: q₁ + q₂ + q₃ + q₄ + q₅ · ROUND EACH STEP TO A WHOLE NUMBER</text>
  </svg>
}

// ---------- Lesson 6: calorimetry ----------
export function CalorimeterFigure({ step }) {
  const s = CAL_STEPS[step]
  if (s.kind === 'math') return <svg viewBox="0 0 600 320" role="img" aria-label={s.text}>
    {s.lines.map((l, i) => <text key={i} x="300" y={90 + i * 70} textAnchor="middle" fontSize={l.length > 40 ? 18 : 24} fontWeight={i === s.lines.length - 1 && s.done ? 700 : 500} fill={i === s.lines.length - 1 && s.done ? ACCENT : INK}>{sub(l)}</text>)}
    <text x="300" y="305" className="diagram-caption">{sub('q = mcΔT ON BOTH SIDES · ΔT = T_final − T_initial FOR EACH')}</text>
  </svg>
  const inside = s.kind !== 'setup'
  const tf = s.kind === 'equal'
  return <svg viewBox="0 0 600 320" role="img" aria-label={s.text}>
    <path d="M200 140 L220 290 L380 290 L400 140" fill="none" stroke={INK} strokeWidth="4" />
    <path d="M206 175 L220 288 L380 288 L394 175 Z" fill={tf ? '#e2b39b' : ICE} />
    <rect x={inside ? 270 : 260} y={inside ? 215 : 40} width="70" height="55" rx="8" fill="#8c9296" />
    <text x={inside ? 305 : 295} y={inside ? 249 : 74} textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff">Pb</text>
    {!inside && <Arrow id="a5d" x1={295} y1={100} x2={295} y2={160} color={MUTED} width={3} />}
    {s.kind === 'flow' && [[-1, 0], [1, 0], [0, -1]].map(([dx, dy], i) => <Arrow key={i} id={`a5h${i}`} x1={305 + dx * 40} y1={242 + dy * 32} x2={305 + dx * 80} y2={242 + dy * 60} />)}
    <g>
      <rect x="30" y="70" width="150" height="70" rx="14" fill={tf ? INK : '#8c9296'} />
      <text x="105" y="100" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">Lead · 75 g</text>
      <text x="105" y="124" textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff">{tf ? sub('T_f = 31 °C') : '435 °C'}</text>
      <rect x="420" y="70" width="150" height="70" rx="14" fill={tf ? INK : BLUE} />
      <text x="495" y="100" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">Water · 125 g</text>
      <text x="495" y="124" textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff">{tf ? sub('T_f = 31 °C') : '23 °C'}</text>
    </g>
    {s.kind === 'flow' && <text x="495" y="175" textAnchor="middle" fontSize="15" fontWeight="700" fill={ACCENT}>water gains q</text>}
    {s.kind === 'flow' && <text x="105" y="175" textAnchor="middle" fontSize="15" fontWeight="700" fill={BLUE}>lead loses q</text>}
    <text x="300" y="312" className="diagram-caption">{tf ? sub('HEAT GAINED BY WATER = HEAT LOST BY LEAD · q_water = −q_lead') : 'COFFEE-CUP CALORIMETER · ASSUME NO HEAT ESCAPES'}</text>
  </svg>
}

// ---------- Reference tables (from the class notes) ----------
export function EnergyTermsRef() {
  return <RefTable title="FROM YOUR NOTES · KEY TERMS" head={['Term', 'Meaning']} rows={VOCAB.filter(([t]) => ['Thermodynamics', 'Thermal energy', 'Temperature', 'Heat', 'Endothermic', 'Exothermic'].includes(t))} />
}
export function SpecificHeatRef() {
  return <RefTable title="FROM YOUR NOTES · SPECIFIC HEAT CAPACITIES (J/g·°C)" head={['Substance', 'c', 'Substance', 'c']}
    rows={SPECIFIC_HEATS.slice(0, 6).map((r, i) => [r[0], r[1], SPECIFIC_HEATS[i + 6][0], SPECIFIC_HEATS[i + 6][1]])}
    note={`Heating and cooling curve problems use the class values for water: ice ${WATER.solid}, liquid ${WATER.liquid}, steam ${WATER.gas} J/g·°C. The higher c is, the more energy it takes to warm the substance.`} />
}
export function WaterRef() {
  return <RefTable title="FROM YOUR NOTES · HEATING & COOLING CURVE VALUES FOR WATER" head={['Part of the curve', 'Equation', 'Value for water']} rows={[
    ['Ice warms or cools (sloped)', 'q = mc_sΔT', `c_s = ${WATER.solid} J/g·°C`],
    ['Melting / freezing at 0 °C (flat)', 'q = mΔH_fus', `ΔH_fus = ±${WATER.fus} J/g`],
    ['Water warms or cools (sloped)', 'q = mc_lΔT', `c_l = ${WATER.liquid} J/g·°C`],
    ['Boiling / condensing at 100 °C (flat)', 'q = mΔH_vap', `ΔH_vap = ±${WATER.vap} J/g`],
    ['Steam warms or cools (sloped)', 'q = mc_gΔT', `c_g = ${WATER.gas} J/g·°C`],
  ]} note="ΔH is + when heating and − when cooling. q_total = q₁ + q₂ + q₃ + q₄ + q₅. Curve problems: no sig figs, round every step to the nearest whole number." />
}
export function CalorimetryRef() {
  return <RefTable title="FROM YOUR NOTES · CALORIMETRY" head={['Idea', 'What to write']} rows={[
    ['Heat lost = heat gained', 'q_water = −q_metal'],
    ['Water side', 'q = (m_water)(4.184)(T_f − T_water)'],
    ['Metal side', 'q = (m_metal)(c_metal)(T_f − T_metal)'],
    ['Final temperature', 'the same T_f for both: they reach equilibrium'],
  ]} note="Plug every known into both sides, then solve for the one unknown (c, m, or T_f). Round to the smallest number of sig figs in the problem." />
}

// ---------- Worksheet help ----------
export function SpecificHeatSheet({ openLessonId }) {
  return <section className="ws-section">
    <div className="ws-intro">
      <p>Every problem uses <strong>q = mcΔT</strong>. Write down q, m, c and ΔT first (just like the blanks on your sheet), put a ? on the unknown, then cover it in the triangle to see how to rearrange.</p>
      <ReviewLink onClick={() => openLessonId('c5-solve')}>Review the rearranging lesson first</ReviewLink>
      <SpecificHeatRef />
    </div>
    <StepPart title="Specific Heat WS" hint="ΔT = T_final − T_initial · Type the number, e.g. 4520 or 0.0309" items={SPECIFIC_ITEMS} />
    <StepPart title="Class notes examples" items={SPECIFIC_NOTES} />
  </section>
}

export function CurveSheet({ openLessonId }) {
  return <section className="ws-section">
    <div className="ws-intro">
      <p>Read the curve first: <strong>sloped</strong> parts (A, C, E) change temperature and use q = mcΔT; <strong>flat</strong> parts (B, D) are phase changes and use q = mΔH. Then add the energy for each step you pass through.</p>
      <ReviewLink onClick={() => openLessonId('c5-curve-math')}>Review the heating-curve calculations lesson first</ReviewLink>
      <div className="ws-figure"><svg viewBox="0 0 600 300" role="img" aria-label="Heating curve with parts A to E. F marks 100 °C and G marks 0 °C."><Curve letters numbers={false} /></svg><small>Your worksheet’s curve: A–E are the five parts; F is the boiling point (100 °C) and G the melting point (0 °C).</small></div>
      <WaterRef />
    </div>
    <StepPart title="Questions 1–4: read the heating curve" items={CURVE_CONCEPT} />
    <StepPart title="Questions 5–7: calculate the energy" hint="Round every step to the nearest whole number, then add. Type the total in J." items={CURVE_ITEMS} />
    <StepPart title="Class notes examples" items={CURVE_NOTES} />
  </section>
}

export function CalorimetrySheet({ openLessonId }) {
  return <section className="ws-section">
    <div className="ws-intro">
      <p>Every problem starts with <strong>q_water = −q_metal</strong>. Fill in mcΔT on both sides with what you know, then solve for the one unknown. The minus sign is there because the metal loses exactly the heat the water gains.</p>
      <ReviewLink onClick={() => openLessonId('c5-calorimetry')}>Review the calorimetry lesson first</ReviewLink>
      <CalorimetryRef />
    </div>
    <StepPart title="Calorimetry Worksheet" hint="Type the number, e.g. 24.7. The steps follow your answer key line by line." items={CAL_ITEMS} />
    <StepPart title="Class notes examples" items={CAL_NOTES} />
  </section>
}

export function Unit5Sheet({ openLessonId }) {
  return <section className="ws-section">
    <div className="ws-intro">
      <p>The review covers vocabulary, the heating curve, heating and cooling curve calculations (round to whole numbers, no sig figs), specific heat, and calorimetry (round to the smallest number of sig figs in the problem).</p>
      <ReviewLink onClick={() => openLessonId('c5-energy')}>Start from the first Chapter 5 lesson</ReviewLink>
    </div>
    <StepPart title="Vocabulary: know each definition" items={VOCAB_ITEMS} />
    <div className="ws-intro"><div className="ws-figure"><svg viewBox="0 0 600 300" role="img" aria-label="Heating curve of water with parts numbered 1 to 5."><Curve /></svg><small>Use this heating curve for questions 1–10.</small></div></div>
    <StepPart title="Heating curve: questions 1–10" items={REVIEW_CURVE} />
    <StepPart title="Heating & cooling curve problems: 11–13" hint="Round every step to the nearest whole number, then add." items={REVIEW_CURVE_CALC} />
    <StepPart title="Specific heat problems: 14–18" hint="Round to the smallest number of sig figs in the problem." items={REVIEW_SPECIFIC} />
    <StepPart title="Calorimetry problems: 19–21" items={REVIEW_CAL} />
  </section>
}
