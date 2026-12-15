import { useId } from 'react'
import { ORDER } from '../electrons.js'

const INK = '#263d33'
const ACCENT = '#a33d20'
const LINE = '#9fae9b'

function Figure({ title, desc, children, caption }) {
  return <figure className="cr-figure">{children}{caption && <figcaption>{caption}</figcaption>}
    <span className="cr-sr">{title}. {desc}</span></figure>
}

const SEGMENTS = [
  ['1', 'Ice warms', 'q = mc_sΔT', 'c = 2.08 J/g·°C', 'KE ↑'],
  ['2', 'Melting at 0 °C', 'q = mΔH_fus', 'ΔH_fus = 334 J/g', 'PE ↑'],
  ['3', 'Liquid water warms', 'q = mc_lΔT', 'c = 4.184 J/g·°C', 'KE ↑'],
  ['4', 'Boiling at 100 °C', 'q = mΔH_vap', 'ΔH_vap = 2260 J/g', 'PE ↑'],
  ['5', 'Steam warms', 'q = mc_gΔT', 'c = 2.04 J/g·°C', 'KE ↑'],
]
const COOLING = [
  ['1', 'Steam cools', 'q = mc_gΔT', 'c = 2.04 J/g·°C', 'KE ↓'],
  ['2', 'Condensing at 100 °C', 'q = mΔH_vap', 'ΔH_vap = −2260 J/g', 'PE ↓'],
  ['3', 'Liquid water cools', 'q = mc_lΔT', 'c = 4.184 J/g·°C', 'KE ↓'],
  ['4', 'Freezing at 0 °C', 'q = mΔH_fus', 'ΔH_fus = −334 J/g', 'PE ↓'],
  ['5', 'Ice cools', 'q = mc_sΔT', 'c = 2.08 J/g·°C', 'KE ↓'],
]

function Curve({ cooling }) {
  const pts = cooling
    ? [[90, 40], [165, 95], [330, 95], [455, 205], [545, 205], [635, 245]]
    : [[90, 245], [180, 205], [265, 205], [385, 95], [545, 95], [635, 40]]
  const rows = cooling ? COOLING : SEGMENTS
  const label = cooling ? 'Energy released →' : 'Energy absorbed →'
  return <Figure
    title={`Water ${cooling ? 'cooling' : 'heating'} curve`}
    desc={`Five segments. Sloped segments 1, 3 and 5 use q = mcΔT. Flat segments 2 and 4 are phase changes that use q = mΔH. Schematic, not to scale.`}
    caption={<ol className="cr-curve-key">{rows.map(([n, name, eq, constant, energy]) =>
      <li key={n}><strong>{name}</strong> — {eq} ({constant}) · {energy}</li>)}</ol>}>
    <svg viewBox="0 0 700 300" role="img" aria-hidden="true">
      <path d="M70 20V265H670" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M70 205H670M70 95H670" stroke={LINE} strokeDasharray="5 6" />
      <polyline points={pts.map(x => x.join(',')).join(' ')} fill="none" stroke={ACCENT} strokeWidth="4" strokeLinejoin="round" />
      <g fill={INK} fontFamily="system-ui, sans-serif" fontSize="14">
        <text x="12" y="210">0 °C</text><text x="4" y="100">100 °C</text>
        <text x="75" y="14">Temperature</text><text x="520" y="290">{label}</text>
      </g>
      {pts.slice(0, 5).map((a, i) => {
        const b = pts[i + 1]
        return <g key={i}><circle cx={(a[0] + b[0]) / 2} cy={(a[1] + b[1]) / 2 + (a[1] === b[1] ? (a[1] === 95 ? -20 : 20) : 0)} r="13" fill={INK} />
          <text x={(a[0] + b[0]) / 2} y={(a[1] + b[1]) / 2 + (a[1] === b[1] ? (a[1] === 95 ? -15 : 25) : 5)} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">{i + 1}</text></g>
      })}
    </svg>
  </Figure>
}

const BANDS = [
  ['Radio', '#d8dfd2'], ['Micro-wave', '#d9d6c2'], ['Infrared', '#e6c9b9'], ['Visible', 'url(#rainbow)'], ['Ultra-violet', '#cdbfe0'], ['X-ray', '#b8c4dc'], ['Gamma', '#9fb0cf'],
]
function Spectrum() {
  const id = useId()
  return <Figure title="Electromagnetic spectrum" desc="From radio waves to gamma rays: wavelength decreases while frequency and photon energy increase. Visible light runs from red (about 700 nanometers) to violet (about 400 nanometers)."
    caption="Same speed for all light (c = 3.00 × 10⁸ m/s), so wavelength and frequency are inversely proportional. Photon energy rises with frequency (E = hν).">
    <svg viewBox="0 0 700 190" role="img" aria-hidden="true">
      <defs><linearGradient id={`${id}-r`} x1="0" x2="1"><stop offset="0" stopColor="#c43b2b" /><stop offset=".25" stopColor="#e9a23b" /><stop offset=".5" stopColor="#5aa469" /><stop offset=".75" stopColor="#3a73b8" /><stop offset="1" stopColor="#7a4bb0" /></linearGradient></defs>
      {BANDS.map(([name, fill], i) => <g key={name}>
        <rect x={10 + i * 97} y="50" width="93" height="62" rx="8" fill={fill === 'url(#rainbow)' ? `url(#${id}-r)` : fill} stroke={INK} />
        <text x={56 + i * 97} y="87" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif" fill={name === 'Visible' ? '#fff' : INK}>{name}</text></g>)}
      <g fontFamily="system-ui, sans-serif" fontSize="13" fill={INK}>
        <text x="10" y="30">longest wavelength · lowest frequency · lowest energy</text>
        <text x="690" y="30" textAnchor="end">shortest wavelength · highest frequency · highest energy</text>
        <text x="10" y="140">λ: m → nm → pm</text><text x="690" y="140" textAnchor="end">ν and E ↑</text>
        <text x="350" y="170" textAnchor="middle">Visible: red ≈ 700 nm … violet ≈ 400 nm</text>
      </g>
      <path d="M10 150H690" stroke={ACCENT} strokeWidth="3" /><path d="M680 144L692 150L680 156" fill="none" stroke={ACCENT} strokeWidth="3" />
    </svg>
  </Figure>
}

const COLS = { s: 0, p: 1, d: 2, f: 3 }
function FillingOrder() {
  return <Figure title="Order of filling sublevels" desc={`Follow the numbered sublevels: ${ORDER.join(', ')}.`}
    caption="Follow the numbers 1 → 19. Notice 4s (7) fills before 3d (8), and 6s fills before 4f and 5d. Capacities: s 2, p 6, d 10, f 14 electrons.">
    <svg viewBox="0 0 520 330" role="img" aria-hidden="true">
      {['s', 'p', 'd', 'f'].map((t, i) => <text key={t} x={95 + i * 105} y="22" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="system-ui, sans-serif" fill={ACCENT}>{t} ({[2, 6, 10, 14][i]} e⁻)</text>)}
      {[1, 2, 3, 4, 5, 6, 7].map(n => <text key={n} x="20" y={58 + (n - 1) * 40} fontSize="15" fontFamily="system-ui, sans-serif" fill={INK}>n = {n}</text>)}
      {ORDER.map((sub, i) => {
        const x = 55 + COLS[sub[1]] * 105, y = 34 + (Number(sub[0]) - 1) * 40
        return <g key={sub}><rect x={x} y={y} width="80" height="32" rx="8" fill={i < 7 ? '#eaf0e3' : '#f6f0df'} stroke={INK} />
          <text x={x + 28} y={y + 21} textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="system-ui, sans-serif" fill={INK}>{sub}</text>
          <text x={x + 60} y={y + 21} textAnchor="middle" fontSize="13" fontFamily="system-ui, sans-serif" fill={ACCENT}>{i + 1}</text></g>
      })}
    </svg>
  </Figure>
}

function Panel({ x, title, up, id, lines }) {
  const x1 = up ? 25 : 275, y1 = up ? 165 : 40, x2 = up ? 275 : 25, y2 = up ? 40 : 165
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const head = [[x2, y2], [x2 - 16 * Math.cos(ang - 0.45), y2 - 16 * Math.sin(ang - 0.45)], [x2 - 16 * Math.cos(ang + 0.45), y2 - 16 * Math.sin(ang + 0.45)]]
  return <g transform={`translate(${x},0)`}>
    <text x="150" y="20" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="system-ui, sans-serif" fill={INK}>{title}</text>
    {Array.from({ length: 7 }, (_, r) => Array.from({ length: 18 }, (_, c) => <rect key={`${id}-${r}-${c}`} x={22 + c * 15} y={34 + r * 18} width="14" height="17" fill="none" stroke={LINE} strokeWidth=".8" />))}
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={ACCENT} strokeWidth="6" strokeLinecap="round" opacity=".85" />
    <polygon points={head.map(h => h.join(',')).join(' ')} fill={ACCENT} />
    {lines.map((t, i) => <text key={t} x="150" y={176 + i * 16} textAnchor="middle" fontSize="13" fontFamily="system-ui, sans-serif" fill={INK}>{t}</text>)}
  </g>
}
function Trends() {
  return <Figure title="Periodic trends" desc="Atomic radius and ionic size increase toward the bottom-left. First ionization energy, electronegativity and electron affinity increase toward the top-right."
    caption="Compare two atoms by period first (energy levels), then by group. Exceptions exist for electron affinity, so use the general direction.">
    <svg viewBox="0 0 660 235" role="img" aria-hidden="true">
      <Panel x={0} id="r" title="Atomic radius ↑" up={false} lines={['Bigger toward the bottom-left', 'down a group (more energy levels)', 'left in a period (fewer protons pulling)']} />
      <Panel x={335} id="e" title="Ionization energy · electronegativity ↑" up lines={['Bigger toward the top-right', 'F has the highest electronegativity', 'noble gases: highest ionization energy']} />
    </svg>
  </Figure>
}

function Penetration() {
  const rows = [
    ['Alpha ⁴₂He (+2)', 140, 'paper / skin', 140, '#c46b2b'],
    ['Beta ⁰₋₁e (−1)', 270, 'aluminum foil', 270, '#3a73b8'],
    ['Gamma ⁰₀γ (0)', 520, 'thick lead / concrete', 520, '#7a4bb0'],
  ]
  return <Figure title="Penetrating power of nuclear radiation" desc="Alpha is stopped by paper or skin. Beta is stopped by aluminum foil. Gamma needs thick lead or concrete."
    caption="Alpha is big and +2, so it is easy to stop. Gamma is pure energy, so it is the hardest to stop. (Positrons behave like beta: stopped by thin metal.)">
    <svg viewBox="0 0 800 200" role="img" aria-hidden="true">
      {rows.map(([name, end, barrier, bx, color], i) => <g key={name}>
        <text x="8" y={42 + i * 60} fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif" fill={INK}>{name}</text>
        <line x1="170" y1={36 + i * 60} x2={170 + end - 90} y2={36 + i * 60} stroke={color} strokeWidth="5" />
        <rect x={170 + bx - 90} y={14 + i * 60} width={i === 2 ? 36 : 10} height="44" fill={INK} />
        <text x={170 + bx - 78 + (i === 2 ? 44 : 0)} y={42 + i * 60} fontSize="13" fontFamily="system-ui, sans-serif" fill={INK}>{barrier}</text></g>)}
    </svg>
  </Figure>
}

export default function Fig({ id }) {
  if (id === 'heating-curve') return <Curve />
  if (id === 'cooling-curve') return <Curve cooling />
  if (id === 'em-spectrum') return <Spectrum />
  if (id === 'filling-order') return <FillingOrder />
  if (id === 'trends') return <Trends />
  if (id === 'penetration') return <Penetration />
  return null
}
