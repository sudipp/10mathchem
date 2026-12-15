// Small building blocks shared by the visual summaries.
export function Card({ title, tip, wide, children }) {
  return <section className={`cr-vcard${wide ? ' cr-vwide' : ''}`}>
    <h4>{title}</h4>
    <div className="cr-vbody">{children}</div>
    {tip && <p className="cr-vtip">{tip}</p>}
  </section>
}

export const Board = ({ children }) => <div className="cr-vgrid">{children}</div>

export const Chip = ({ tone = 'ink', children }) => <span className={`cr-chip cr-tone-${tone}`}>{children}</span>

export const Down = ({ label }) => <div className="cr-down" aria-hidden="true">{label && <span>{label}</span>}<b>↓</b></div>

// A row of numbered steps.
export function Strip({ steps }) {
  return <ol className="cr-strip">{steps.map((s, i) => <li key={i}><b>{i + 1}</b><span>{s}</span></li>)}</ol>
}
