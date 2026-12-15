import Fig from './Figures.jsx'

// **bold** → highlight. Newlines are preserved by CSS (white-space: pre-line).
export function Rich({ text }) {
  return String(text ?? '').split(/(\*\*.+?\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') && part.length > 4 ? <mark key={i}>{part.slice(2, -2)}</mark> : part)
}

const lines = text => [].concat(text)

function Solution({ block }) {
  return <>
    <ol>{block.steps.map((s, i) => <li key={i}><Rich text={s} /></li>)}</ol>
    <p className="cr-answer"><strong>Answer:</strong> <Rich text={block.answer} /></p>
  </>
}

export function Block({ block, printable = false }) {
  switch (block.type) {
    case 'p': return <p className="cr-text"><Rich text={block.text} /></p>
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul'
      return <Tag className="cr-list">{block.items.map((t, i) => <li key={i}><Rich text={t} /></li>)}</Tag>
    }
    case 'table': return <div className="cr-table-wrap" role="region" aria-label={block.caption} tabIndex={0}>
      <table><caption>{block.caption}</caption>
        <thead><tr>{block.head.map((h, i) => <th key={i} scope="col"><Rich text={h} /></th>)}</tr></thead>
        <tbody>{block.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Rich text={c} /></td>)}</tr>)}</tbody>
      </table>
      {block.note && <p className="cr-note"><Rich text={block.note} /></p>}
    </div>
    case 'rule': return <aside className="cr-rule"><h4>{block.title}</h4>{lines(block.text).map((t, i) => <p key={i} className="cr-text"><Rich text={t} /></p>)}</aside>
    case 'trap': return <aside className="cr-trap"><h4>Exam traps</h4><ul>{lines(block.text).map((t, i) => <li key={i}><Rich text={t} /></li>)}</ul></aside>
    case 'tip': return <aside className="cr-tip"><strong>Memory hook · </strong><Rich text={block.text} /></aside>
    case 'steps': return <section className="cr-steps"><h4>{block.title}</h4><ol>{block.items.map((t, i) => <li key={i}><Rich text={t} /></li>)}</ol></section>
    case 'example': return <section className="cr-worked">
      <h4><span className="cr-tag">Try it</span> <Rich text={block.q} /></h4>
      {printable ? <Solution block={block} />
        : <details><summary>Reveal the worked solution</summary><Solution block={block} /></details>}
    </section>
    case 'figure': return <Fig id={block.id} />
    case 'beyond': return printable
      ? <aside className="cr-beyond"><h4>Beyond class: {block.title}</h4>{lines(block.text).map((t, i) => <p key={i} className="cr-text"><Rich text={t} /></p>)}</aside>
      : <details className="cr-beyond"><summary>Beyond class (optional): {block.title}</summary>{lines(block.text).map((t, i) => <p key={i} className="cr-text"><Rich text={t} /></p>)}</details>
    default: return null
  }
}

const LEVELS = { 1: 'Must know', 2: 'Likely', 3: 'Extra' }

export function Section({ section, blocks, printable }) {
  return <section className="cr-topic" id={section.id}>
    <h3><span className={`cr-level cr-level-${section.level}`}>{LEVELS[section.level]}</span> {section.title}</h3>
    {(blocks ?? section.body).map((b, i) => <Block key={i} block={b} printable={printable} />)}
  </section>
}
