import { CARDS, CHAPTERS, CORE, EXAMS, ITEMS } from './content.js'
import { SHEET } from './reference.js'
import { Block } from './Blocks.jsx'
import { OnePageSheet } from './OnePage.jsx'
import { Meter } from './ui.jsx'
import { clock, pct } from './format.js'
import { FORMAT_SETS, formatTitle } from './formatKit.js'
import { estimates, hours } from './plan.js'
import { MASTERY, TARGET, chapterStats, examStats, missedItems, overall, watchSeconds, weakSpots } from './progress.js'

export function StartPage({ p, go }) {
  const o = overall(p)
  const est = estimates()
  return <>
    <p className="cr-text">Built for your <strong>Honors Chemistry Semester 1 final</strong> from your teacher’s own reviews and worksheets. The final is cumulative, so every chapter counts. <strong>Pictures first, then practice.</strong> Goal: 90% on the core questions, then 95% on Practice Exam A.</p>
    <div className="cr-steps3">
      <div className="cr-stepcard"><b>1</b><strong>Look</strong><span>The Visual tab of each chapter: pictures and one-line rules.</span><small>≈ {est.totals.visual} min for all five</small></div>
      <div className="cr-stepcard"><b>2</b><strong>Test</strong><span>Core practice. Missed one? Read just that topic’s key points, then redo it.</span><small>{CORE.length} questions · ≈ {est.totals.coreMin} min</small></div>
      <div className="cr-stepcard"><b>3</b><strong>Prove</strong><span>Practice Exam A with no notes. Fix every miss, then retake.</span><small>{EXAMS.A.length} questions · ≈ {est.totals.exam} min</small></div>
    </div>
    <section className="cr-focus">
      <p className="cr-text"><strong>Core practice mastery so far: {pct(o.pct)}</strong> ({o.correct} of {o.total} core questions correct)</p>
      <Meter value={o.pct} label="Overall core practice mastery" />
      <div className="cr-actions"><button className="cr-primary" onClick={() => go('c1')}>Start with Chapter 1</button><button onClick={() => go('visual')}>All visuals on one page</button><button onClick={() => go('sheet')}>Cheat sheet</button><button onClick={() => go('progress')}>My progress</button></div>
    </section>
    <h3>Pick a route</h3>
    <div className="cr-routes">{est.routes.map(r => <section key={r.name} className="cr-route"><h4>{r.name}</h4><p className="cr-time">≈ {hours(r.minutes)}</p><p className="cr-note">{r.fit}</p><ul>{r.steps.map(s => <li key={s}>{s}</li>)}</ul></section>)}</div>
    <p className="cr-note">There is more here than one evening allows ({ITEMS.length} questions, {CARDS.length} cards). That is on purpose: follow the three steps and open <em>Full study</em> or <em>More reps</em> only for topics you miss. Stop new material an hour before bed, then reread only your mistake log and the cheat sheet.</p>
    <details><summary>Time for each chapter (minutes)</summary>
      <div className="cr-table-wrap" role="region" aria-label="Time estimates by chapter" tabIndex={0}>
        <table><caption>Estimates for an average student, computed from the actual content</caption>
          <thead><tr><th scope="col">Chapter</th><th scope="col">Visual</th><th scope="col">Key points</th><th scope="col">Full study</th><th scope="col">Core practice</th></tr></thead>
          <tbody>{est.rows.map(r => <tr key={r.n}>
            <th scope="row">{r.n}. {CHAPTERS.find(c => c.n === r.n).title}</th><td>{r.visual}</td><td>{r.key}</td><td>{r.study}</td><td>{r.core} questions · {r.coreMin}</td></tr>)}
            <tr><th scope="row">All five</th><td><strong>{est.totals.visual}</strong></td><td><strong>{est.totals.key}</strong></td><td><strong>{est.totals.study}</strong></td><td><strong>{est.totals.core} questions · {est.totals.coreMin}</strong></td></tr>
            <tr><th scope="row">Memory cards ({CARDS.length})</th><td colSpan={4}>about {est.totals.cards} min for all, in rounds of a few minutes</td></tr>
            <tr><th scope="row">Each practice exam ({EXAMS.A.length} questions)</th><td colSpan={4}>about {est.totals.exam} min, plus time to fix misses</td></tr>
          </tbody></table>
      </div>
    </details>
    <details><summary>What is inside</summary>
      <ul className="cr-list">
        <li><strong>Visual summaries</strong> for all {CHAPTERS.length} chapters, plus three reading views (key points, full study, everything) and worked examples.</li>
        <li><strong>{CORE.length} core questions</strong> that define mastery, plus about {ITEMS.length - CORE.length - EXAMS.A.length - EXAMS.B.length} extra reps. They check themselves.</li>
        <li><strong>{CARDS.length} memory cards</strong>: polyatomic ions, prefixes, scientists, constants, definitions.</li>
        <li><strong>Practice exams A and B</strong> ({EXAMS.A.length} questions each) and five <strong>{EXAMS.C.length}-question format exams</strong> ({FORMAT_SETS.length * EXAMS.C.length} questions in all) that copy your teacher’s final: 5 points each, the same number of questions on every topic, the same patterns as the review sheet.</li>
        <li>A one-page <button className="cr-link" onClick={() => go('sheet')}>cheat sheet</button> in the class’s own conventions.</li>
      </ul>
    </details>
    <p className="cr-note">Answers, marks, cards, notes and the stopwatch save in this browser only. Type numbers like 3.2e-5 or 3.2 × 10^-5. Where a teacher sheet has a typo, the notes say so and the guide uses the correct answer.</p>
  </>
}

export function SheetPage({ onPrint }) {
  const offline = window.location.protocol === 'file:'
  return <>
    <section className="cr-onepage-panel">
      <h3>The 1-page cheat sheet</h3>
      <p className="cr-text">One Letter page, dense and color-coded by chapter. It leaves out what the exam gives you (periodic table, nomenclature sheet, conversions &amp; constants, VSEPR chart, specific heats and ΔH values), so every line is something you still have to know. Study it, then try to recreate it from memory.</p>
      <div className="cr-actions">
        <button className="cr-primary" onClick={onPrint}>Print the 1-page sheet</button>
        {offline ? <span className="cr-note">The PDF is on the website: open the review online.</span> : <a className="cr-pdf" href={`${import.meta.env.BASE_URL}chemistry-final-cheat-sheet.pdf`} download>Download the PDF</a>}
      </div>
      <OnePageSheet />
    </section>
    <h3 className="cr-sheet-ref-title">Full reference (several pages)</h3>
    <p className="cr-text">Everything below is the longer version, in the class’s conventions (K = °C + 273, h from the reference sheet, curve problems rounded to whole joules), including the tables the exam sheets also give you. Use <strong>Print</strong> for a paper copy.</p>
    {SHEET.map(s => <section key={s.id} className="cr-topic" id={s.id}><h3>{s.title}</h3>{s.body.map((b, i) => <Block key={i} block={b} />)}</section>)}
  </>
}

export function ProgressPage({ p, go, now }) {
  const o = overall(p)
  const weak = weakSpots(p)
  const A = examStats(p, 'A'), B = examStats(p, 'B')
  const known = CARDS.filter(c => p.cards[c.id] === 'got').length
  const ranked = CHAPTERS.map(c => ({ c, s: chapterStats(p, c.n) })).sort((a, b) => a.s.pct - b.s.pct)
  const next = !o.answered ? 'Start with Chapter 1: read it in Key points mode, then do its core practice.'
    : ranked[0].s.pct < MASTERY ? `Work Chapter ${ranked[0].c.n} (${pct(ranked[0].s.pct)} on core so far): open its Practice tab.`
      : !A.submitted ? 'Every chapter is above 90% on its core questions. Take Practice Exam A.'
        : A.pct < TARGET ? 'Fix the misses from Exam A using the topic buttons, then take Exam B.'
          : !B.submitted ? 'Exam A looks great. Take Practice Exam B to confirm.'
            : B.pct < TARGET ? 'Fix the misses from Exam B, then retake it.'
              : 'You are at the goal on both exams. Review your mistake logs and the cheat sheet, then rest.'
  return <>
    <section className="cr-focus"><h3>What to do next</h3><p className="cr-text">{next}</p></section>
    <div className="cr-tiles">
      <div><strong>{pct(o.pct)}</strong><span>core mastery ({o.correct}/{o.total})</span></div>
      <div><strong>{A.submitted ? pct(A.pct) : '—'}</strong><span>Practice Exam A</span></div>
      <div><strong>{B.submitted ? pct(B.pct) : '—'}</strong><span>Practice Exam B</span></div>
      {FORMAT_SETS.map(set => { const s = examStats(p, set); return <div key={set}><strong>{s.submitted ? pct(s.pct) : '—'}</strong><span>{formatTitle(set)}{s.pending ? ` (${s.pending} to self-grade)` : ''}</span></div> })}
      <div><strong>{known}/{CARDS.length}</strong><span>memory cards known</span></div>
      <div><strong>{clock(watchSeconds(p, now))}</strong><span>study time</span></div>
    </div>
    <div className="cr-table-wrap" role="region" aria-label="Chapter mastery" tabIndex={0}>
      <table><caption>Chapter mastery (goal {pct(MASTERY)} on core questions)</caption>
        <thead><tr><th scope="col">Chapter</th><th scope="col">Core correct</th><th scope="col">Mastery</th><th scope="col">Actions</th></tr></thead>
        <tbody>{CHAPTERS.map(c => {
          const s = chapterStats(p, c.n), missed = missedItems(p, c.n).length
          return <tr key={c.n}>
            <th scope="row">{c.n}. {c.title}{p.flags.includes(c.n) ? ' ⚑' : ''}</th>
            <td>{s.correct} / {s.total}</td>
            <td><Meter value={s.pct} label={`Chapter ${c.n}`} /> {pct(s.pct)}{s.pct >= MASTERY ? ' ✓' : ''}</td>
            <td><button className="cr-link" onClick={() => go(`c${c.n}`, { tab: 'practice' })}>Practice</button>
              {missed > 0 && <> · <button className="cr-link" onClick={() => go(`c${c.n}`, { tab: 'practice', filter: 'missed' })}>Missed ({missed})</button></>}</td>
          </tr>
        })}</tbody></table>
    </div>
    <h3>Weak spots</h3>
    {weak.length === 0 ? <p className="cr-text">No weak topics right now: every topic you tried is at {pct(0.8)} or better.</p> : <>
      <p className="cr-note">Topics you have tried and are below {pct(0.8)} come first; topics you have not tried yet follow. “Practice” opens that topic with extra reps.</p>
      <ul className="cr-list">{weak.slice(0, 14).map(t => <li key={`${t.chapter}${t.topic}`}>Chapter {t.chapter} · <strong>{t.topic}</strong>{' '}
        {t.kind === 'weak' ? <>— {pct(t.accuracy)} ({t.correct}/{t.answered} correct)</> : <>— not started</>}{' '}
        <button className="cr-link" onClick={() => go(`c${t.chapter}`, { tab: 'practice', topic: t.topic })}>Practice</button></li>)}</ul></>}
    {p.flags.length > 0 && <><h3>Flagged chapters</h3><p className="cr-text">{p.flags.map(n => <button key={n} className="cr-link" onClick={() => go(`c${n}`)}>Chapter {n}</button>)}</p></>}
  </>
}
