import { useState } from 'react'
import { CARDS, CHAPTERS } from './content.js'
import { Rich } from './Blocks.jsx'
import { shuffled } from './format.js'

export default function Cards({ p, onMark, initialDeck = 'all' }) {
  const [deck, setDeck] = useState(initialDeck)
  const [hideKnown, setHideKnown] = useState(true)
  const [flipped, setFlipped] = useState(false)
  const [pos, setPos] = useState(0)
  const [seed, setSeed] = useState(0)

  const pool = CARDS.filter(c => deck === 'all' ? true : deck === 'again' ? p.cards[c.id] === 'again' : c.chapter === deck)
  const queue = shuffled(pool.filter(c => !hideKnown || p.cards[c.id] !== 'got'), seed)
  const known = pool.filter(c => p.cards[c.id] === 'got').length
  const again = pool.filter(c => p.cards[c.id] === 'again').length
  const card = queue.length ? queue[pos % queue.length] : null
  const choose = next => { setDeck(next); setPos(0); setFlipped(false) }

  const mark = status => {
    onMark(card.id, status)
    setFlipped(false)
    if (status === 'again' || !hideKnown) setPos(pos + 1)
  }

  return <div className="cr-cards">
    <p className="cr-text">Say the answer out loud <em>before</em> you flip the card. Mark <strong>Got it</strong> only if you were right without hesitating. Cards you miss come back. Aim to get every card to Got it, then run the deck again tomorrow morning.</p>
    <div className="cr-chips" role="group" aria-label="Choose a deck">
      <button aria-pressed={deck === 'all'} onClick={() => choose('all')}>All ({CARDS.length})</button>
      {CHAPTERS.map(c => <button key={c.n} aria-pressed={deck === c.n} onClick={() => choose(c.n)}>Ch {c.n} ({CARDS.filter(x => x.chapter === c.n).length})</button>)}
      <button aria-pressed={deck === 'again'} onClick={() => choose('again')}>Needs another look ({CARDS.filter(x => p.cards[x.id] === 'again').length})</button>
    </div>
    <p className="cr-note" role="status">{known} known · {again} need another look · {pool.length - known - again} not seen · {queue.length} in this round</p>
    {card ? <>
      <button className={`cr-card${flipped ? ' cr-flipped' : ''}`} onClick={() => setFlipped(!flipped)} aria-label={flipped ? 'Answer shown. Activate to hide it.' : 'Question. Activate to show the answer.'}>
        <span className="cr-kicker">{flipped ? 'ANSWER' : `QUESTION · CHAPTER ${card.chapter}`}</span>
        <span className="cr-card-text"><Rich text={flipped ? card.a : card.q} /></span>
        <span className="cr-card-hint">{flipped ? '' : 'Tap to flip'}</span>
      </button>
      {flipped
        ? <div className="cr-actions"><button className="cr-primary" onClick={() => mark('got')}>Got it</button><button onClick={() => mark('again')}>Missed it · show again</button></div>
        : <div className="cr-actions"><button onClick={() => { setPos(pos + 1); setFlipped(false) }}>Skip</button>
          <button onClick={() => { setSeed(Math.floor(Math.random() * 1e9) + 1); setPos(0); setFlipped(false) }}>Shuffle</button></div>}
    </> : <div className="cr-notice">
      <p>{pool.length ? 'Every card in this deck is marked Got it. Nice work.' : 'No cards in this deck yet.'}</p>
      {pool.length > 0 && <button onClick={() => { setHideKnown(false); setPos(0) }}>Show known cards again</button>}
    </div>}
    {!hideKnown && <p className="cr-note"><button className="cr-link" onClick={() => { setHideKnown(true); setPos(0) }}>Hide cards I already know</button></p>}
  </div>
}
