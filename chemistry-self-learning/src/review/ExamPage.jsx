import { useState } from 'react'
import { CHAPTERS, EXAMS, examMinutes } from './content.js'
import { FORMAT_SECTIONS, formatNumber, formatTitle, isFormat, POINTS_EACH } from './formatKit.js'
import { bandFor, examStats, TARGET } from './progress.js'
import ItemView from './ItemView.jsx'
import { Meter } from './ui.jsx'
import { pct } from './format.js'

function Breakdown({ caption, label, groups, go }) {
  return <div className="cr-table-wrap" role="region" aria-label={caption} tabIndex={0}>
    <table><caption>{caption}</caption>
      <thead><tr><th scope="col">{label}</th><th scope="col">Correct</th><th scope="col">Score</th><th scope="col" /></tr></thead>
      <tbody>{groups.map(g => <tr key={g.key}>
        <th scope="row">{g.label}</th>
        <td>{g.correct} / {g.total}</td>
        <td><Meter value={g.total ? g.correct / g.total : 0} label={g.label} /> {pct(g.total ? g.correct / g.total : 0)}</td>
        <td>{g.chapter && g.correct < g.total && <button className="cr-link" onClick={() => go(`c${g.chapter}`, { tab: 'practice' })}>Re-study</button>}</td>
      </tr>)}</tbody></table>
  </div>
}

function Score({ st, set, go }) {
  const band = bandFor(st.pct)
  const format = isFormat(set)
  // group misses by chapter + topic so the student knows exactly what to re-study
  const groups = {}
  for (const item of st.missed) {
    const key = `${item.chapter}|${item.topic}`
    groups[key] = groups[key] ?? { chapter: item.chapter, topic: item.topic, count: 0 }
    groups[key].count++
  }
  return <section className={`cr-score cr-band-${band.tone}`} aria-live="polite">
    <h3>Score: {st.correct} / {st.total} ({pct(st.pct)}){format && <> · {st.points} / {st.maxPoints} points</>}</h3>
    {st.pending > 0 && <p className="cr-text"><strong>{st.pending} written answer{st.pending === 1 ? ' is' : 's are'} waiting for you.</strong> Scroll down, compare each with the model answer and mark yourself honestly. The score updates as you do.</p>}
    <p className="cr-text">{band.text}</p>
    <p className="cr-note">Goal: {pct(TARGET)} or higher. Unanswered questions count as incorrect.</p>
    <Breakdown caption={format ? 'Score by unit' : 'Score by chapter'} label={format ? 'Unit' : 'Chapter'} groups={st.groups} go={go} />
    {Object.keys(groups).length > 0 && <>
      <h4>Where the points went</h4>
      <ul className="cr-list">{Object.values(groups).sort((a, b) => b.count - a.count).map(g => <li key={`${g.chapter}${g.topic}`}>
        Chapter {g.chapter} · <strong>{g.topic}</strong> · {g.count} missed{' '}
        {format
          ? <button className="cr-link" onClick={() => go(`c${g.chapter}`, { tab: 'learn' })}>Review chapter {g.chapter}</button>
          : <button className="cr-link" onClick={() => go(`c${g.chapter}`, { tab: 'practice', topic: g.topic })}>Practice this topic</button>}</li>)}</ul>
    </>}
  </section>
}

const unitCounts = FORMAT_SECTIONS.map(s => s[2]).join(' / ')
const formatIntro = set => `${formatTitle(set)} is built like your teacher’s final: ${FORMAT_SECTIONS.reduce((n, s) => n + s[2], 0)} questions worth ${POINTS_EACH} points each (${FORMAT_SECTIONS.reduce((n, s) => n + s[2], 0) * POINTS_EACH} points), with the same number of questions on each topic as the real exam (${unitCounts} for Units 1 to 5) and the same patterns as the review sheet, with fresh numbers. Acids are not on the final, so they are not here.${set === 'C' ? '' : ` Take it after you have fixed what you missed on Format exam ${formatNumber(set) - 1}.`}`
const INTRO = {
  A: 'Take this one first.',
  B: 'Take this one after you have fixed everything you missed on Exam A.',
}

export default function ExamPage({ set, p, api, onSubmit, onRetake, go }) {
  const items = EXAMS[set]
  const st = examStats(p, set)
  const format = isFormat(set)
  const [confirm, setConfirm] = useState(false)
  const [confirmRetake, setConfirmRetake] = useState(false)
  const unanswered = st.total - st.answered
  const heading = item => {
    if (!format) return `Chapter ${item.chapter} · ${CHAPTERS.find(c => c.n === item.chapter).title}`
    const [, label, count] = FORMAT_SECTIONS.find(s => s[0] === item.section)
    return `${label} · ${count} questions`
  }
  const groupOf = item => format ? item.section : item.chapter

  return <div className="cr-exam">
    <p className="cr-text">{st.total} questions{format ? `, ${POINTS_EACH} points each` : ' across all five chapters, in chapter order'}. Suggested pace: about {examMinutes(set)} minutes with a calculator, your class reference sheets and scratch paper, and <strong>no notes</strong>. There is no hard limit. Nothing is graded until you submit, so you can change answers freely. {format ? formatIntro(set) : INTRO[set]}</p>
    {!st.submitted && <p className="cr-note" role="status">{st.answered} of {st.total} answered.</p>}
    {st.submitted && <Score st={st} set={set} go={go} />}
    {items.map((item, i) => <div key={item.id}>
      {(i === 0 || groupOf(items[i - 1]) !== groupOf(item)) && <h3 className="cr-exam-head">{heading(item)}</h3>}
      <ItemView item={item} label={`${i + 1}`} mode="exam" input={p.answers[item.id]} result={st.submitted ? p.results[item.id] : undefined}
        locked={st.submitted} onInput={v => api.answer(item.id, v)} onSelfGrade={ok => api.selfGrade(item.id, ok)} />
    </div>)}
    <div className="cr-actions cr-sticky-actions">
      {!st.submitted && !confirm && <button className="cr-primary" onClick={() => unanswered ? setConfirm(true) : onSubmit(set)}>Submit exam</button>}
      {!st.submitted && confirm && <>
        <span className="cr-note">{unanswered} unanswered question{unanswered === 1 ? '' : 's'} will count as incorrect.</span>
        <button className="cr-primary" onClick={() => { setConfirm(false); onSubmit(set) }}>Submit anyway</button>
        <button onClick={() => setConfirm(false)}>Keep working</button></>}
      {st.submitted && !confirmRetake && <button onClick={() => setConfirmRetake(true)}>Retake this exam</button>}
      {st.submitted && confirmRetake && <>
        <span className="cr-note">This clears your answers and score for this exam.</span>
        <button className="cr-primary" onClick={() => { setConfirmRetake(false); onRetake(set) }}>Yes, retake</button>
        <button onClick={() => setConfirmRetake(false)}>Cancel</button></>}
    </div>
  </div>
}
