import { ONE_PAGE } from './onePage.js'
import './onepage.css'

// **accent bold** · ==highlight== · !!red bold!!
function Mark({ text }) {
  return text.split(/(\*\*.+?\*\*|==.+?==|!!.+?!!)/g).filter(Boolean).map((part, i) => {
    if (part.startsWith('**')) return <b key={i} className="cr-sh-b">{part.slice(2, -2)}</b>
    if (part.startsWith('==')) return <mark key={i} className="cr-sh-hl">{part.slice(2, -2)}</mark>
    if (part.startsWith('!!')) return <b key={i} className="cr-sh-trap">{part.slice(2, -2)}</b>
    return part
  })
}

function Card({ card }) {
  return <section className="cr-sh-card" style={{ '--c': card.color, '--bg': card.tint }}>
    <div className="cr-sh-title">{card.title}</div>
    <div className="cr-sh-body">{card.items.map((text, i) => <div key={i} className="cr-sh-item"><Mark text={text} /></div>)}</div>
  </section>
}

// The Letter-size one-page cheat sheet. The font size scales with the page width, so it looks the same on screen and on paper.
export function OnePageSheet() {
  return <div className="cr-sheet-scroll"><div className="cr-sheet-wrap"><div className="cr-sheet" aria-label="One-page cheat sheet">
    <div className="cr-sh-grid">{ONE_PAGE.columns.map((col, i) => <div key={i} className="cr-sh-col">{col.map(card => <Card key={card.id} card={card} />)}</div>)}</div>
  </div></div></div>
}
