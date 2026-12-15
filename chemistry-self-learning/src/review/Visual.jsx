import { CHAPTERS } from './content.js'
import { Chapter1, Chapter2, Chapter3 } from './VisualsA.jsx'
import { Chapter4, Chapter5 } from './VisualsB.jsx'
import VideoShelf from './VideoShelf.jsx'

const BY_CHAPTER = { 1: Chapter1, 2: Chapter2, 3: Chapter3, 4: Chapter4, 5: Chapter5 }

// One chapter's pictures, then its videos. `onNext` (optional) adds buttons that jump to the key points or the practice questions.
export function ChapterVisual({ n, onNext, videos = true }) {
  const Board = BY_CHAPTER[n]
  return <>
    <p className="cr-note">Spend 1–2 minutes on each card, cover the answer, and say it back. Then test yourself.</p>
    <Board />
    {videos && <VideoShelf key={n} n={n} />}
    {onNext && <div className="cr-actions">
      <button className="cr-primary" onClick={() => onNext('practice')}>Test myself: core practice</button>
      <button onClick={() => onNext('learn')}>Read the key points</button>
    </div>}
  </>
}

// Every chapter on one scrolling page (also what gets printed).
export function VisualSummary({ go }) {
  return <>
    <nav className="cr-chips" aria-label="Jump to a chapter">
      {CHAPTERS.map(c => <button key={c.n} onClick={() => document.getElementById(`cr-visual-${c.n}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{c.n}. {c.title}</button>)}
    </nav>
    {CHAPTERS.map(c => <section key={c.n} className="cr-topic" id={`cr-visual-${c.n}`}>
      <h3>Chapter {c.n}: {c.title}</h3>
      <ChapterVisual n={c.n} />
      {go && <div className="cr-actions"><button onClick={() => go(`c${c.n}`, { tab: 'practice' })}>Practice Chapter {c.n}</button></div>}
    </section>)}
  </>
}

export function VisualPrint() {
  return CHAPTERS.map(c => <article key={c.n}><h2>Chapter {c.n}: {c.title} · visual summary</h2><ChapterVisual n={c.n} videos={false} /></article>)
}
