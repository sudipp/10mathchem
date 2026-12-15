import { useEffect, useState } from 'react'
import { CARDS, coreOf, moreOf } from './content.js'
import { Section } from './Blocks.jsx'
import ItemView from './ItemView.jsx'
import { Meter } from './ui.jsx'
import { pct } from './format.js'
import { MODES, readMinutes, visibleSections } from './plan.js'
import { MASTERY, chapterStats, topicStats } from './progress.js'
import { ChapterVisual } from './Visual.jsx'

function Learn({ ch, p, patch, done, toggleDone, jump }) {
  const shown = visibleSections(ch, p.mode)
  const jumpTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  // open the section the student searched for
  useEffect(() => { if (jump) setTimeout(() => document.getElementById(jump)?.scrollIntoView({ block: 'start' }), 0) }, [jump])
  return <>
    <section className="cr-focus"><h3>What your teacher’s materials ask for</h3>
      <ul className="cr-list">{ch.teacherFocus.map((t, i) => <li key={i}>{t}</li>)}</ul></section>
    <div className="cr-levels" role="group" aria-label="How much to show">
      {MODES.map(([id, label, what]) => <button key={id} aria-pressed={p.mode === id} onClick={() => patch({ mode: id })} title={what}>
        {label} · ~{readMinutes(ch, id)} min</button>)}
    </div>
    <p className="cr-note">{MODES.find(m => m[0] === p.mode)[2][0].toUpperCase() + MODES.find(m => m[0] === p.mode)[2].slice(1)}. Reading times are estimates; examples and practice are where you really learn it.</p>
    <nav className="cr-chips" aria-label={`Sections in chapter ${ch.n}`}>
      {shown.map(({ section }) => <button key={section.id} onClick={() => jumpTo(section.id)}>{section.title}</button>)}
    </nav>
    {shown.map(({ section, blocks }) => <Section key={section.id} section={section} blocks={blocks} />)}
    <div className="cr-actions">
      <button className={done ? '' : 'cr-primary'} aria-pressed={done} onClick={toggleDone}>{done ? '✓ Notes reviewed (tap to undo)' : 'Mark these notes as reviewed'}</button>
    </div>
  </>
}

const SCOPES = [['core', 'Core'], ['more', 'More reps'], ['all', 'All']]

function Practice({ ch, p, api, initialTopic, initialFilter, initialScope }) {
  const [topic, setTopic] = useState(initialTopic ?? 'all')
  const [filter, setFilter] = useState(initialFilter ?? 'all')
  const [scope, setScope] = useState(initialScope ?? 'core')
  const core = coreOf(ch.n), more = moreOf(ch.n)
  const items = scope === 'core' ? core : scope === 'more' ? more : [...core, ...more]
  const stats = chapterStats(p, ch.n)
  const topics = topicStats(p, ch.n)
  const shown = items.map((item, i) => ({ item, number: i + 1 })).filter(({ item }) =>
    (topic === 'all' || item.topic === topic)
    && (filter === 'all' || (filter === 'todo' && p.results[item.id] !== true) || (filter === 'missed' && p.results[item.id] === false)))
  return <>
    <section className="cr-focus">
      <p className="cr-text"><strong>Core: {stats.correct} of {stats.total} correct</strong> · {stats.answered} attempted. Mastery target: {pct(MASTERY)} ({Math.ceil(MASTERY * stats.total)} correct).</p>
      <Meter value={stats.pct} label={`Chapter ${ch.n} core practice`} />
      <p className="cr-note">The <strong>core</strong> set has a few questions from every topic and every problem type, so it is a fair test of the chapter. Miss a topic? Open <strong>More reps</strong> for extra questions in that topic. Try each question on paper first; if you miss one, read the worked solution and use <em>Try this one again</em> until you can do it cold.</p>
    </section>
    <div className="cr-chips" role="group" aria-label="Which questions">
      {SCOPES.map(([k, l]) => <button key={k} aria-pressed={scope === k} onClick={() => setScope(k)}>
        {l} ({k === 'core' ? core.length : k === 'more' ? more.length : core.length + more.length})</button>)}
    </div>
    <div className="cr-chips" role="group" aria-label="Filter by topic">
      <button aria-pressed={topic === 'all'} onClick={() => setTopic('all')}>All topics</button>
      {topics.map(t => <button key={t.topic} aria-pressed={topic === t.topic} onClick={() => setTopic(t.topic)}>
        {t.topic} · {t.coreCorrect}/{t.total}</button>)}
    </div>
    <div className="cr-chips" role="group" aria-label="Filter by status">
      {[['all', 'Any status'], ['todo', 'Not yet correct'], ['missed', 'Missed']].map(([k, l]) => <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>{l}</button>)}
    </div>
    {shown.length === 0 && <p className="cr-notice">Nothing matches this filter. {filter !== 'all' ? 'That is a good sign.' : ''}</p>}
    {shown.map(({ item, number }) => <ItemView key={item.id} item={item} label={`${number}`} input={p.answers[item.id]} result={p.results[item.id]}
      locked={p.results[item.id] !== undefined} mode="practice" onInput={v => api.answer(item.id, v)}
      onCheck={override => api.check(item.id, override)} onReset={() => api.reset(item.id)} />)}
  </>
}

function Recall({ ch, p, patch, openCards }) {
  const mine = CARDS.filter(c => c.chapter === ch.n)
  const known = mine.filter(c => p.cards[c.id] === 'got').length
  return <>
    <section className="cr-focus"><h3>Am I ready? Tick each one only if you can do it from memory</h3>
      <ul className="cr-checks">{ch.checklist.map((t, i) => {
        const id = `c${ch.n}-ck-${i}`
        return <li key={id}><label><input type="checkbox" checked={p.checklist[id] === true}
          onChange={e => patch({ checklist: { ...p.checklist, [id]: e.target.checked || undefined } })} /> {t}</label></li>
      })}</ul>
      <p className="cr-note">{ch.checklist.filter((_, i) => p.checklist[`c${ch.n}-ck-${i}`]).length} of {ch.checklist.length} ticked.</p>
    </section>
    <section className="cr-focus"><h3>Rapid-recall cards</h3>
      <p className="cr-text">{known} of {mine.length} cards marked Got it.</p>
      <button className="cr-primary" onClick={() => openCards(ch.n)}>Drill Chapter {ch.n} cards</button></section>
    <section className="cr-focus"><h3>My mistake log</h3>
      <label htmlFor={`notes-${ch.n}`} className="cr-text">Write down every mistake you make, in one line each: “I did ___, but I should do ___ because ___.” Reread it before bed.</label>
      <textarea id={`notes-${ch.n}`} rows={6} maxLength={5000} value={p.notes[ch.n] ?? ''} placeholder="I forgot to convert nm to meters, so my frequency was off by 10⁹…"
        onChange={e => patch({ notes: { ...p.notes, [ch.n]: e.target.value } })} /></section>
  </>
}

const TABS = [['visual', 'Visual'], ['learn', 'Learn'], ['practice', 'Practice'], ['recall', 'Recall & log']]

export default function ChapterPage({ ch, p, api, patch, view, openCards }) {
  const [tab, setTab] = useState(view.tab ?? 'visual')
  const stats = chapterStats(p, ch.n)
  const done = p.done.includes(`c${ch.n}`)
  const flagged = p.flags.includes(ch.n)
  const toggleDone = () => patch({ done: done ? p.done.filter(s => s !== `c${ch.n}`) : [...p.done, `c${ch.n}`] })
  return <>
    <p className="cr-tagline">{ch.tagline}</p>
    <div className="cr-statline">
      <span><strong>{pct(stats.pct)}</strong> core mastery</span>
      <Meter value={stats.pct} label={`Chapter ${ch.n} core practice`} />
      <button aria-pressed={flagged} onClick={() => patch({ flags: flagged ? p.flags.filter(n => n !== ch.n) : [...p.flags, ch.n] })}>{flagged ? '⚑ Flagged for another look' : '⚐ Flag this chapter'}</button>
    </div>
    <div className="cr-tabs" role="tablist" aria-label={`Chapter ${ch.n}`}>
      {TABS.map(([id, label]) => <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>{label}{id === 'practice' ? ` (${coreOf(ch.n).length} core)` : ''}</button>)}
    </div>
    <div role="tabpanel">
      {tab === 'visual' && <ChapterVisual n={ch.n} onNext={setTab} />}
      {tab === 'learn' && <Learn ch={ch} p={p} patch={patch} done={done} toggleDone={toggleDone} jump={view.jump} />}
      {tab === 'practice' && <Practice ch={ch} p={p} api={api} initialTopic={view.topic} initialFilter={view.filter} initialScope={view.scope ?? (view.topic || view.filter ? 'all' : 'core')} />}
      {tab === 'recall' && <Recall ch={ch} p={p} patch={patch} openCards={openCards} />}
    </div>
  </>
}
