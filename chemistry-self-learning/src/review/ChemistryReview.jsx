import { useEffect, useMemo, useRef, useState } from 'react'
import { CARDS, CHAPTERS, EXAMS, ITEM_BY_ID, SEARCH, stageOf } from './content.js'
import { grade } from './check.js'
import { KEY, chapterStats, examStats, initial, overall, retakeExam, sanitize, selfGrade, submitExam, toggleWatch, watchSeconds } from './progress.js'
import { FORMAT_SETS, formatTitle } from './formatKit.js'
import { ProgressPage, SheetPage, StartPage } from './Pages.jsx'
import ChapterPage from './ChapterPage.jsx'
import { VisualSummary } from './Visual.jsx'
import Cards from './Cards.jsx'
import ExamPage from './ExamPage.jsx'
import PrintView from './PrintView.jsx'
import { Meter } from './ui.jsx'
import { PRINT_OPTIONS, clock, pct } from './format.js'
import './review.css'

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { progress: initial(), error: '' }
    const progress = sanitize(JSON.parse(raw))
    if (!progress) throw new Error('The saved data is not in a recognizable format')
    return { progress, error: '' }
  } catch (error) {
    return { progress: initial(), error: `${error.message}. Saving is turned off so nothing already saved is overwritten. You can still study.` }
  }
}

const TITLES = {
  start: ['START HERE', 'Your plan to reach 95% on the final.'],
  sheet: ['CHEAT SHEET', 'The one page to bring, then the full reference.'],
  visual: ['VISUAL SUMMARY', 'Pictures first: the fastest way through all five chapters.'],
  cards: ['MEMORY CARDS', 'Know these cold.'],
  examA: ['PRACTICE EXAM A', 'Prove it without your notes.'],
  examB: ['PRACTICE EXAM B', 'Confirm it. Then fix the last gaps.'],
  ...Object.fromEntries(FORMAT_SETS.map(set => [`exam${set}`, [formatTitle(set).toUpperCase(), 'Built like the real final: 40 questions, 200 points.']])),
  progress: ['MY PROGRESS', 'Where you stand and what to fix.'],
}

const EXAM_STAGES = Object.keys(EXAMS).map(set => `exam${set}`)

export default function ChemistryReview() {
  const [loaded] = useState(load)
  const [progress, setProgress] = useState(loaded.progress)
  const [error, setError] = useState(loaded.error)
  const [saving, setSaving] = useState(!loaded.error)
  const [now, setNow] = useState(Date.now)
  const [view, setView] = useState({ nonce: 0 })
  const [query, setQuery] = useState('')
  const [reset, setReset] = useState(false)
  const [printing, setPrinting] = useState(null)
  const top = useRef(null)
  const p = progress
  const stage = p.stage
  const chapter = CHAPTERS.find(c => stageOf(c.n) === stage)
  const patch = fields => setProgress(prev => ({ ...prev, ...fields }))

  const api = useMemo(() => ({
    answer: (id, value) => setProgress(prev => ({ ...prev, answers: { ...prev.answers, [id]: value } })),
    check: (id, override) => setProgress(prev => {
      const input = override ?? prev.answers[id]
      return { ...prev, answers: { ...prev.answers, [id]: input }, results: { ...prev.results, [id]: grade(ITEM_BY_ID[id], input).correct } }
    }),
    reset: id => setProgress(prev => {
      const answers = { ...prev.answers }, results = { ...prev.results }
      delete answers[id]; delete results[id]
      return { ...prev, answers, results }
    }),
    selfGrade: (id, ok) => setProgress(prev => selfGrade(prev, id, ok)),
  }), [])

  useEffect(() => {
    if (!saving) return
    try { localStorage.setItem(KEY, JSON.stringify(progress)) }
    catch (cause) {
      // Storage can become unavailable after the first read worked (private mode, quota).
      // eslint-disable-next-line react/set-state-in-effect
      setError(`Progress could not be saved: ${cause.message}. Keep this tab open to retain your work.`)
      setSaving(false)
    }
  }, [progress, saving])

  useEffect(() => {
    if (progress.startedAt === null) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [progress.startedAt])

  useEffect(() => {
    if (!printing) return
    const done = () => setPrinting(null)
    window.addEventListener('afterprint', done)
    const timer = setTimeout(() => window.print(), 80)
    return () => { clearTimeout(timer); window.removeEventListener('afterprint', done) }
  }, [printing])

  const go = (next, opts = {}) => {
    patch({ stage: next })
    setView(v => ({ nonce: v.nonce + 1, ...opts }))
    top.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    top.current?.focus({ preventScroll: true })
  }

  const o = overall(p)
  const matches = query.trim().length >= 2 ? SEARCH.filter(s => s.text.includes(query.trim().toLowerCase())).slice(0, 10) : []
  const known = CARDS.filter(c => p.cards[c.id] === 'got').length
  const exam = set => examStats(p, set)
  const nav = [
    ['start', 'Start here', 'your plan'],
    ['sheet', 'Cheat sheet', 'formulas & rules'],
    ['visual', 'Visual summary', 'all 5 chapters in pictures'],
    ...CHAPTERS.map(c => [stageOf(c.n), `${c.n}. ${c.title}`, `${pct(chapterStats(p, c.n).pct)} mastered${p.done.includes(stageOf(c.n)) ? ' · read ✓' : ''}${p.flags.includes(c.n) ? ' · ⚑' : ''}`]),
    ['cards', 'Memory cards', `${known} of ${CARDS.length} known`],
    ['examA', 'Practice exam A', exam('A').submitted ? `${pct(exam('A').pct)} scored` : `${EXAMS.A.length} questions`],
    ['examB', 'Practice exam B', exam('B').submitted ? `${pct(exam('B').pct)} scored` : `${EXAMS.B.length} questions`],
    ...FORMAT_SETS.map(set => [`exam${set}`, formatTitle(set), exam(set).submitted ? `${pct(exam(set).pct)} scored` : `${EXAMS[set].length} questions · ${exam(set).maxPoints} points`]),
    ['progress', 'My progress', 'weak spots & next steps'],
  ]
  const heading = chapter ? [`CHAPTER ${chapter.n}`, chapter.title] : TITLES[stage]

  return <main className="chem-review" id="chem-review" tabIndex={-1}>
    <div className="cr-screen">
      <header className="cr-opening">
        <p className="cr-kicker">HONORS CHEMISTRY · SEMESTER 1 FINAL REVIEW · CHAPTERS 1–5</p>
        <h1>Semester 1 final.<br /><em>Learn it. Prove it.</em></h1>
        <p>Your cumulative final review: pictures first, then practice. Visual summaries, short key points, auto-checked questions, memory cards, two practice exams and five format exams that copy the real final, all built from your teacher’s own review sheets. No time limit: work until each chapter is mastered.</p>
      </header>
      <section className="cr-toolbar" aria-label="Study controls">
        <div><span className="cr-kicker">STUDY TIME</span><strong className="cr-time">{clock(watchSeconds(p, now))}</strong></div>
        <button className="cr-primary" onClick={() => { const t = Date.now(); setNow(t); setProgress(prev => toggleWatch(prev, t)) }}>{p.startedAt === null ? 'Start stopwatch' : 'Pause stopwatch'}</button>
        <div className="cr-progress"><span>Core practice mastery {pct(o.pct)} · {o.correct} of {o.total} core questions correct</span><Meter value={o.pct} label="Overall core practice mastery" /></div>
        <details className="cr-menu"><summary>Print…</summary>
          <div>{PRINT_OPTIONS.map(([id, label]) => <button key={id} onClick={() => setPrinting(id)}>{label}</button>)}</div></details>
      </section>
      {error && <div className="cr-notice" role="alert">{error} <button onClick={() => { setError(''); setSaving(true) }}>Turn saving on</button></div>}
      <div className="cr-layout">
        <aside className="cr-sidebar">
          <label htmlFor="cr-search">Find a topic</label>
          <input id="cr-search" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="half-life, Type II, shorthand…" />
          {matches.length > 0 && <ul className="cr-results" aria-label="Search results">{matches.map(m => <li key={m.id}>
            <button onClick={() => { setQuery(''); go(stageOf(m.n), { tab: 'learn', jump: m.id }) }}>{m.title}<small>Chapter {m.n}</small></button></li>)}</ul>}
          {query.trim().length >= 2 && matches.length === 0 && <p className="cr-note">No section matches. Try a shorter word.</p>}
          <nav aria-label="Guide sections">
            {nav.map(([id, label, sub]) => <button key={id} aria-current={stage === id ? 'page' : undefined} onClick={() => go(id)}>{label}<small>{sub}</small></button>)}
          </nav>
          <p className="cr-note">{saving ? 'Everything saves in this browser only (answers, marks, cards, notes and the stopwatch).' : 'Saving is off. Keep this tab open.'}</p>
          <button className="cr-link" onClick={() => setReset(!reset)}>Reset this guide</button>
          {reset && <section className="cr-notice"><p>Erase all answers, marks, cards, notes and the stopwatch?</p>
            <button className="cr-primary" onClick={() => { setProgress(initial()); setView(v => ({ nonce: v.nonce + 1 })); setReset(false) }}>Yes, erase everything</button>
            <button onClick={() => setReset(false)}>Cancel</button></section>}
        </aside>
        <article className="cr-reader" id="cr-reader">
          <div className="cr-reader-top" ref={top} tabIndex={-1}>
            <p className="cr-kicker">{heading[0]}</p>
            <h2>{heading[1]}</h2>
          </div>
          {stage === 'start' && <StartPage p={p} go={go} />}
          {stage === 'sheet' && <SheetPage onPrint={() => setPrinting('onepage')} />}
          {stage === 'visual' && <VisualSummary go={go} />}
          {chapter && <ChapterPage key={`${view.nonce}-${stage}`} ch={chapter} p={p} api={api} patch={patch} view={view}
            openCards={n => go('cards', { deck: n })} />}
          {stage === 'cards' && <Cards key={view.nonce} p={p} initialDeck={view.deck ?? 'all'}
            onMark={(id, status) => setProgress(prev => ({ ...prev, cards: { ...prev.cards, [id]: status } }))} />}
          {EXAM_STAGES.includes(stage) && <ExamPage key={stage} set={stage.slice(4)} p={p} api={api} go={go}
            onSubmit={set => setProgress(prev => submitExam(prev, set))} onRetake={set => setProgress(prev => retakeExam(prev, set))} />}
          {stage === 'progress' && <ProgressPage p={p} go={go} now={now} />}
        </article>
      </div>
    </div>
    {printing && <PrintView kind={printing} />}
  </main>
}
