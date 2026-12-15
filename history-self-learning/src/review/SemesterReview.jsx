import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, Clock, Flag, Pause, Play, Printer } from 'lucide-react'
import { shuffleQuestion } from '../questions.js'
import { ANCHORS, CHAPTERS, CONNECTIONS, FINAL_QUESTIONS, FINAL_SHORT, FOUNDATIONS, PLAN, TEACHER_DRILLS, TEACHER_THEMES } from './content.js'
import { LIKELY_GROUPS, LIKELY_SHORT } from './likelyBank.js'
import StoryVideo from './StoryVideo.jsx'
import './review.css'

const KEY = 'hist-semester-review-10-25-v1'
const TOTAL = PLAN.foundations + CHAPTERS.length * PLAN.chapter + PLAN.connections + PLAN.exam
const LAST = CHAPTERS.length + 2
const QUIZ = FINAL_QUESTIONS.map(shuffleQuestion)
const CHECKS = CHAPTERS.map(c => shuffleQuestion(c.question))
const BANK = LIKELY_GROUPS.flatMap(g => g.questions.map((q, i) => ({ ...shuffleQuestion(q), key: `${g.id}-${i}`, group: g.id })))
const GROUPS = LIKELY_GROUPS.map(g => ({ id: g.id, title: g.title, note: g.note, items: BANK.filter(q => q.group === g.id) }))
const initial = () => ({ stage: 0, done: [], flags: [], answers: {}, writing: {}, exam: {}, submitted: false, bank: {}, bankChecked: [], remaining: TOTAL * 60, deadline: null })
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value)

function readProgress() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { progress: initial(), error: '' }
    // Progress saved before the high-yield bank existed has no bank fields; start them empty.
    const p = { bank: {}, bankChecked: [], ...JSON.parse(raw) }
    if (!isRecord(p) || !Number.isInteger(p.stage) || p.stage < 0 || p.stage > LAST
      || !Array.isArray(p.done) || !p.done.every(n => Number.isInteger(n) && n >= 0 && n <= LAST)
      || !Array.isArray(p.flags) || !p.flags.every(n => Number.isInteger(n) && n >= 10 && n <= 25)
      || !isRecord(p.answers) || !Object.values(p.answers).every(n => Number.isInteger(n) && n >= 0 && n < 4)
      || !isRecord(p.exam) || !Object.values(p.exam).every(n => Number.isInteger(n) && n >= 0 && n < 4)
      || !isRecord(p.bank) || !Object.values(p.bank).every(n => Number.isInteger(n) && n >= 0 && n < 4)
      || !Array.isArray(p.bankChecked) || !p.bankChecked.every(id => typeof id === 'string')
      || !isRecord(p.writing) || !Object.values(p.writing).every(s => typeof s === 'string')
      || typeof p.submitted !== 'boolean' || !Number.isFinite(p.remaining) || p.remaining < 0 || p.remaining > TOTAL * 60
      || !(p.deadline === null || (Number.isFinite(p.deadline) && p.deadline > 0))) {
      return { progress: initial(), error: 'Saved review data has an unexpected format. A fresh review is shown; the old data has not been overwritten. Use “Enable saving” to replace it.' }
    }
    return { progress: p.deadline !== null && p.deadline <= Date.now() ? { ...p, remaining: 0, deadline: null } : p, error: '' }
  } catch (error) {
    return { progress: initial(), error: `Progress could not be loaded: ${error.message}. You can still study, but saving is disabled.` }
  }
}

function Rich({ text }) {
  return text.split(/(\*\*.*?\*\*)/g).map((part, i) => part.startsWith('**')
    ? <mark key={i}>{part.slice(2, -2)}</mark> : part)
}

function ShortAnswer({ item, id, value, onChange }) {
  return <section className="rv-short">
    <label htmlFor={id}><strong>Say it, then write it.</strong> {item.q}</label>
    <textarea id={id} rows={item.rows ?? 3} value={value ?? ''} onChange={e => onChange(e.target.value)}
      placeholder="Claim → specific example → why it matters. Two or three sentences are enough." />
    <details><summary>Compare with a model and self-check</summary>
      <p>{item.model}</p>
      <p className="rv-label">Self-check · not automatically graded</p>
      <ul>{item.points.map(p => <li key={p}>{p}</li>)}</ul>
    </details>
  </section>
}

function Question({ item, picked, onPick, checked, name }) {
  return <fieldset className="rv-question">
    <legend>{item.q}</legend>
    {item.stimulus && <p className="rv-stimulus"><strong>Practice scenario · written for this review, not a primary-source quotation.</strong> {item.stimulus}</p>}
    {item.options.map((option, i) => <label key={option} className={`rv-option${checked && i === item.correct ? ' rv-right' : ''}${checked && i === picked && i !== item.correct ? ' rv-wrong' : ''}`}>
      <input type="radio" name={name} value={i} checked={picked === i} disabled={checked}
        onChange={() => onPick(i)} />
      <span><b>{'ABCD'[i]}.</b> {option}</span>
      {checked && i === item.correct && <span className="rv-result-label">Correct answer</span>}
      {checked && i === picked && i !== item.correct && <span className="rv-result-label">Your choice</span>}
    </label>)}
    {checked && <p className="rv-explanation" role="status"><strong>{picked === item.correct ? 'Correct. ' : picked === undefined ? 'Not answered. ' : 'Not quite. '}
      </strong>{item.why}</p>}
  </fieldset>
}

function BankGroup({ group, picks, checked, open, onPick, onCheck, onRetry }) {
  const total = group.items.length
  const answered = group.items.filter(q => picks[q.key] !== undefined).length
  const right = group.items.filter(q => picks[q.key] === q.correct).length
  return <details className="rv-bank-group" open={open}>
    <summary><span>{group.title}</span><small>{checked ? `${right} / ${total} correct` : `${answered} / ${total} answered`}</small></summary>
    <p className="rv-bank-note">{group.note}</p>
    <div className="rv-exam-list">{group.items.map((q, i) => <section key={q.key}>
      <p className="rv-label">QUESTION {i + 1} OF {total} · CHAPTER{q.ch.length > 1 ? 'S' : ''} {q.ch.join(', ')}</p>
      <Question item={q} picked={picks[q.key]} checked={checked} name={`bank-${q.key}`} onPick={pick => onPick(q.key, pick)} />
    </section>)}</div>
    <div className="rv-submit">
      {checked
        ? <><p className="rv-score" role="status">{right} / {total} correct in this group ({Math.round(right / total * 100)}%). This practice score is not a predicted exam grade.</p><button className="rv-btn" onClick={onRetry}>Retry this group</button></>
        : <><p>{answered} / {total} selected. Unanswered questions count as missed.</p><button className="rv-btn rv-primary" disabled={!answered} onClick={onCheck}>Check this group</button></>}
    </div>
  </details>
}

function ChapterText({ ch }) {
  return <>
    <p className="rv-bridge">{ch.bridge}</p>
    <div className="rv-story">{ch.story.map(p => <p key={p}><Rich text={p} /></p>)}</div>
    <section className="rv-essentials">
      <h3>Exam spotlight <span>Know the example and why it matters.</span></h3>
      <dl>{ch.essentials.map(([term, meaning]) => <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>)}</dl>
    </section>
    <section className="rv-chain"><h3>Retell the cause-and-effect chain</h3>
      <ol>{ch.chain.map(link => <li key={link}>{link}</li>)}</ol>
    </section>
    <aside className="rv-trap"><strong>Do not mix these up.</strong> {ch.trap}</aside>
  </>
}

export default function SemesterReview() {
  const [loaded] = useState(readProgress)
  const [progress, setProgress] = useState(loaded.progress)
  const [storageError, setStorageError] = useState(loaded.error)
  const [saving, setSaving] = useState(!loaded.error)
  const [now, setNow] = useState(Date.now)
  const [search, setSearch] = useState('')
  const [resetPending, setResetPending] = useState(false)
  const heading = useRef(null)
  const stage = progress.stage
  const chapter = stage > 0 && stage <= CHAPTERS.length ? CHAPTERS[stage - 1] : null
  const remaining = progress.deadline === null ? progress.remaining : Math.max(0, Math.ceil((progress.deadline - now) / 1000))
  const patch = fields => setProgress(p => ({ ...p, ...fields }))
  const write = (id, value) => setProgress(p => ({ ...p, writing: { ...p.writing, [id]: value } }))

  useEffect(() => {
    if (!saving) return
    try { localStorage.setItem(KEY, JSON.stringify(progress)) }
    catch (error) {
      // Storage synchronization can fail even after the initial read succeeds.
      // eslint-disable-next-line react/set-state-in-effect
      setStorageError(`Progress could not be saved: ${error.message}. Keep this tab open; your current answers still work.`)
      setSaving(false)
    }
  }, [progress, saving])

  useEffect(() => {
    if (progress.deadline === null) return
    const sync = () => {
      const time = Date.now()
      setNow(time)
      if (time >= progress.deadline) setProgress(p => ({ ...p, remaining: 0, deadline: null }))
    }
    const id = setInterval(sync, 1000)
    document.addEventListener('visibilitychange', sync)
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', sync) }
  }, [progress.deadline])

  const go = next => {
    patch({ stage: next })
    heading.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
  }
  const finish = () => {
    setProgress(p => ({ ...p, done: [...new Set([...p.done, stage])], stage: Math.min(LAST, stage + 1) }))
    heading.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
  }
  const toggleFlag = n => setProgress(p => ({ ...p, flags: p.flags.includes(n) ? p.flags.filter(x => x !== n) : [...p.flags, n] }))
  const toggleTimer = () => {
    const time = Date.now()
    setNow(time)
    patch(progress.deadline === null
      ? { deadline: time + progress.remaining * 1000 }
      : { remaining: Math.max(0, Math.ceil((progress.deadline - time) / 1000)), deadline: null })
  }
  const score = QUIZ.filter((q, i) => progress.exam[i] === q.correct).length
  const missed = progress.submitted ? QUIZ.filter((q, i) => progress.exam[i] !== q.correct).map(q => q.n) : []
  const bankChecked = BANK.filter(q => progress.bankChecked.includes(q.group))
  const bankScore = bankChecked.filter(q => progress.bank[q.key] === q.correct).length
  const bankAnswered = BANK.filter(q => progress.bank[q.key] !== undefined).length
  const bankMissed = bankChecked.filter(q => progress.bank[q.key] !== q.correct).flatMap(q => q.ch)
  const weakGroups = GROUPS.filter(g => progress.bankChecked.includes(g.id) && g.items.filter(q => progress.bank[q.key] === q.correct).length < g.items.length * 0.8)
  const weak = [...new Set([...progress.flags, ...missed, ...bankMissed, ...CHAPTERS.filter((c, i) => progress.answers[c.n] !== undefined && progress.answers[c.n] !== CHECKS[i].correct).map(c => c.n)])].sort((a, b) => a - b)
  const filtered = CHAPTERS.filter(c => [c.n, c.title, c.place, c.era, ...c.story, ...c.essentials.flat(), ...c.terms.flat()].join(' ').toLowerCase().includes(search.toLowerCase()))
  const completedChapters = progress.done.filter(n => n >= 1 && n <= CHAPTERS.length).length

  return <div className="semester-review">
    <div className="rv-screen">
      <section className="rv-opening">
        <p className="rv-kicker">THE NIGHT-BEFORE FIELD GUIDE · CHAPTERS 10–25</p>
        <h1>One world.<br /><em>One connected story.</em></h1>
        <p className="rv-intro">From Greek city-states to the Atlantic world. Simple English, no background assumed. Read a little, explain it, then test yourself.</p>
        <div className="rv-badges"><span><Clock size={16} /> 120-minute plan</span><span><BookOpen size={16} /> 16 chapter stories</span>        <span><Play size={16} /> A story video for chapters 11–25</span><span>MCQ + short-answer practice</span><span>{BANK.length}-question high-yield bank</span></div>
        <p className="rv-honesty"><strong>Aligned to your teacher’s theme sheet.</strong> Practice emphasizes explanations, evidence, comparisons, causes and effects, and continuity/change. The photo gives study themes—not actual exam questions. Highlights are priorities, not predictions.</p>
      </section>

      <div className="rv-toolbar" aria-label="Study controls">
        <div><span className="rv-label">Time remaining</span><strong className="rv-time" aria-label={`${Math.floor(remaining / 60)} minutes ${remaining % 60} seconds remaining`}>{String(Math.floor(remaining / 60)).padStart(2, '0')}:{String(remaining % 60).padStart(2, '0')}</strong></div>
        <button className="rv-btn rv-primary" onClick={toggleTimer} disabled={remaining === 0}>{progress.deadline === null ? <Play size={15} /> : <Pause size={15} />}{progress.deadline === null ? 'Start / resume timer' : 'Pause timer'}</button>
        <div className="rv-progress"><span>{completedChapters} / 16 chapters reviewed</span><progress aria-label="Chapters reviewed" max={16} value={completedChapters} /></div>
        <button className="rv-btn" onClick={() => window.print()}><Printer size={15} /> Print full guide</button>
      </div>
      {remaining === 0 && <p className="rv-notice" role="status">Two hours are up. Nothing is locked. Review missed answers and give yourself time to sleep.</p>}
      {storageError && <div className="rv-notice" role="alert">{storageError} <button className="rv-btn" onClick={() => { setStorageError(''); setSaving(true) }}>Enable saving</button></div>}

      <div className="rv-layout">
        <aside className="rv-sidebar">
          <label className="rv-search-label" htmlFor="rv-search">Find a chapter or concept</label>
          <input id="rv-search" type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Try: Islam, silver, Inca…" />
          <nav aria-label="Review stages">
            <button aria-current={stage === 0 ? 'step' : undefined} onClick={() => go(0)}><span>00</span><span>Start with the basics<small>Minutes 0–5</small></span>{progress.done.includes(0) && <Check size={14} />}</button>
            {filtered.map(c => <button key={c.n} aria-current={chapter?.n === c.n ? 'step' : undefined} onClick={() => go(c.n - 9)}>
              <span>{c.n}</span><span>{c.title}<small>{5 + (c.n - 10) * 6}–{5 + (c.n - 9) * 6} min{progress.flags.includes(c.n) ? ' · revisit' : ''}</small></span>
              {progress.done.includes(c.n - 9) && <Check size={14} />}</button>)}
            {search && !filtered.length && <p className="rv-empty">No chapter matches. Try a broader term.</p>}
            <button aria-current={stage === 17 ? 'step' : undefined} onClick={() => go(17)}><span>↔</span><span>Connect the chapters<small>Minutes 101–105</small></span>{progress.done.includes(17) && <Check size={14} />}</button>
            <button aria-current={stage === LAST ? 'step' : undefined} onClick={() => go(LAST)}><span>✓</span><span>Final practice test<small>Minutes 105–120 + bonus bank</small></span>{progress.done.includes(LAST) && <Check size={14} />}</button>
          </nav>
          <p className="rv-storage">{saving ? 'Progress and writing save on this browser only. The running timer continues if you close the page; pause before a break.' : 'Saving is off. Keep this tab open to retain your current work.'}</p>
          <button className="rv-text-btn" onClick={() => setResetPending(!resetPending)}>Reset this review</button>
          {resetPending && <div className="rv-notice"><p>Clear this review’s timer, writing and answers? Other chapter progress is untouched.</p><button className="rv-btn" onClick={() => { setProgress(initial()); setNow(Date.now()); setResetPending(false); setSearch('') }}>Yes, start fresh</button><button className="rv-btn" onClick={() => setResetPending(false)}>Cancel</button></div>}
        </aside>

        <article className="rv-reader">
          <div className="rv-reader-top" tabIndex={-1} ref={heading}>
            <p className="rv-kicker">{chapter ? `CHAPTER ${chapter.n} · ${PLAN.chapter} MINUTES` : stage === 0 ? 'BEFORE THE STORY · 5 MINUTES' : stage === 17 ? 'MAKE THE CONNECTIONS · 4 MINUTES' : 'RETRIEVE, DON’T JUST REREAD · 15 MINUTES'}</p>
            <h2>{chapter ? chapter.title : stage === 0 ? 'First, learn the rules of the map.' : stage === 17 ? 'The threads that tie it together.' : 'Can you tell the story without the page?'}</h2>
            {chapter && <p className="rv-location">{chapter.place}<br />{chapter.era} · PDF pp. {chapter.pages.join('–')}</p>}
          </div>

          {stage === 0 && <StoryVideo id="start" />}
          {stage === 0 && <div className="rv-foundations">
            <p>You do not need to know everything first. Learn these five ideas, then follow the story in chapter order. Chapters overlap in time because the book moves between regions.</p>
            <div className="rv-schedule"><strong>Your two-hour route</strong><p>5 min basics + 16 × 6 min chapters + 4 min connections + 15 min test = <strong>120 minutes</strong>.</p><p>Each chapter: about 3 min story (read it, or watch its 2-minute story video), 1 min spotlight, 1 min multiple choice, 1 min short answer. Definitions, dates and source cautions are available when needed. These are targets, not a reading-speed guarantee.</p></div>
            <details className="rv-teacher-intro"><summary>How the teacher’s sheet shapes this review</summary>
              <p>The sheet asks how and why societies changed across five themes. For every example, ask: What caused it? What changed? What continued? How does it compare with another place?</p>
              <p>The sheet also lists the entire AP World course. Your assigned PDF, not that whole-course list, sets this review’s limits: early foundations, c. 1200–1450 networks, c. 1450–1750 oceanic connections, and selected later developments explicitly present in Chapters 10–25. Chapters 26 onward and full industrial/world-war units are not added.</p>
              <p>This compressed review cannot replace all 565 PDF pages. Highlighted terms are useful evidence; explanations and comparisons matter more than memorizing isolated names.</p>
            </details>
            {FOUNDATIONS.map(([title, text], i) => <section key={title}><span className="rv-step">{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></section>)}
            <div className="rv-route-line" aria-label="Geographic story route"><span>Mediterranean</span><ArrowRight /><span>Connected Eurasia & Africa</span><ArrowRight /><span>Americas & Oceania</span><ArrowRight /><span>Atlantic world</span></div>
            <p className="rv-trap"><strong>How to study:</strong> read the story, close your eyes and retell its chain. Answer before opening the model. Flag chapters that feel weak. At the end, spend remaining time on mistakes—not on rereading everything.</p>
          </div>}

          {chapter && <>
            <div className="rv-theme-tags" aria-label="Teacher themes for this chapter">{TEACHER_THEMES.filter(t => t.chapters.includes(chapter.n)).map(t => <span key={t.id}>{t.title}</span>)}</div>
            <StoryVideo id={`ch${chapter.n}`} />
            <ChapterText ch={chapter} />
            <section className="rv-definitions"><h3>Words made simple <span>Tap a word to open its meaning.</span></h3>
              <div>{chapter.terms.map(([term, definition]) => <details key={term}><summary>{term}</summary><p>{definition}</p></details>)}</div>
            </section>
            <section className="rv-checkpoint"><p className="rv-kicker">PAUSE THE STORY · RETRIEVE IT</p><h3>One-minute checkpoint</h3>
              <Question key={chapter.n} item={CHECKS[stage - 1]} picked={progress.answers[chapter.n]} checked={progress.answers[chapter.n] !== undefined}
                name={`chapter-${chapter.n}`} onPick={pick => setProgress(p => ({ ...p, answers: { ...p.answers, [chapter.n]: pick } }))} />
              {progress.answers[chapter.n] !== undefined && <button className="rv-text-btn" onClick={() => setProgress(p => { const answers = { ...p.answers }; delete answers[chapter.n]; return { ...p, answers } })}>Try the checkpoint again</button>}
              <ShortAnswer key={`short-${chapter.n}`} id={`rv-short-${chapter.n}`} item={chapter.short} value={progress.writing[chapter.n]} onChange={value => write(chapter.n, value)} />
            </section>
            <p className="rv-memory"><strong>If you remember one line:</strong> {chapter.memory}</p>
            <button className={`rv-btn${progress.flags.includes(chapter.n) ? ' rv-flagged' : ''}`} aria-pressed={progress.flags.includes(chapter.n)} onClick={() => toggleFlag(chapter.n)}><Flag size={15} />{progress.flags.includes(chapter.n) ? 'Flagged for another look' : 'Flag this chapter for another look'}</button>
            <details className="rv-source"><summary>Source and slide cautions</summary>
              <p>Based on your supplied <cite>History Ch 10-25 Combined.pdf</cite>, Chapter {chapter.n}, PDF pages {chapter.pages.join('–')}. Story, explanations and practice are original summaries, not copied slides. The page numbers refer to the combined PDF, not the slide numbers.</p>
              {chapter.correction && <p><strong>Check before memorizing:</strong> {chapter.correction}</p>}
              <p>For more detail, open this chapter’s slides. If a slide and the corrected date differ, check what your teacher expects rather than memorizing a known typo.</p>
            </details>
          </>}

          {stage === 17 && <>
            <StoryVideo id="connect" />
            <p>Read the pairings below. For each, say one similarity, one difference and one named example. Do not spend these four minutes memorizing every date.</p>
            <details className="rv-teacher-intro"><summary>The teacher’s five lenses, with usable evidence</summary>
              {TEACHER_THEMES.map(t => <section key={t.id}><h3>{t.title}</h3><p>{t.question}</p><p><strong>Evidence you now know:</strong> {t.example}</p></section>)}
            </details>
            <div className="rv-connections">{CONNECTIONS.map(([title, text]) => <section key={title}><h3>{title}</h3><p>{text}</p></section>)}</div>
            <details className="rv-teacher-drills"><summary>Optional: five teacher-theme short-answer drills with models</summary>
              <p>These are extra practice, not five more required tasks inside the two-hour plan. Choose one weak theme if you have time.</p>
              {TEACHER_DRILLS.map((item, i) => <section key={item.q}><p className="rv-label">{item.theme}</p><ShortAnswer id={`rv-theme-${i}`} item={item} value={progress.writing[`theme-${i}`]} onChange={value => write(`theme-${i}`, value)} /></section>)}
            </details>
            <details className="rv-dates"><summary>Optional date ladder: anchors, not every date</summary><dl>{ANCHORS.map(([date, event]) => <div key={date}><dt>{date}</dt><dd>{event}</dd></div>)}</dl></details>
            <p className="rv-trap"><strong>MCQ strategy:</strong> identify the place and period first, then the process: cause, consequence, comparison or continuity. Eliminate answers from the wrong region or century. Be cautious with “all,” “only” and “always.”</p>
          </>}

          {stage === LAST && <>
            <StoryVideo id="final" />
            <p><strong>8 minutes:</strong> sixteen multiple-choice questions, one per chapter. <strong>7 minutes:</strong> two short answers. Try without looking back. Submit to see explanations; short answers use self-check rubrics, not automatic scoring. <strong>Then keep going:</strong> the untimed high-yield bank below has {BANK.length} more questions on the topics a final on these chapters is most likely to test.</p>
            <div className="rv-saq-formula"><strong>A useful short-answer pattern</strong><p>Claim: answer the question. Evidence: name a person, institution, place or event. Explanation: show how the example proves your claim. A list of names alone is not an explanation.</p></div>
            <div className="rv-exam-list">{QUIZ.map((q, i) => <section key={q.n}><p className="rv-label">QUESTION {i + 1} · CHAPTER {q.n}{q.theme ? ` · ${q.theme}` : ''}</p>
              <Question item={q} picked={progress.exam[i]} checked={progress.submitted} name={`final-${i}`}
                onPick={pick => setProgress(p => ({ ...p, exam: { ...p.exam, [i]: pick } }))} />
            </section>)}</div>
            <div className="rv-submit">
              <p>{Object.keys(progress.exam).length} / {QUIZ.length} selected</p>
              {!progress.submitted ? <button className="rv-btn rv-primary" disabled={Object.keys(progress.exam).length !== QUIZ.length} onClick={() => patch({ submitted: true })}>Grade multiple choice</button>
                : <><p className="rv-score" role="status">{score} / {QUIZ.length} correct ({Math.round(score / QUIZ.length * 100)}%). This practice score is not a predicted exam grade.</p><button className="rv-btn" onClick={() => patch({ exam: {}, submitted: false })}>Retry final multiple choice</button></>}
            </div>
            <h3 className="rv-final-short-title">Now explain it in your own words.</h3>
            {FINAL_SHORT.map((item, i) => <ShortAnswer key={item.q} id={`rv-final-short-${i}`} item={item} value={progress.writing[`final-${i}`]} onChange={value => write(`final-${i}`, value)} />)}
            <section className="rv-bank" aria-labelledby="rv-bank-title">
              <h3 id="rv-bank-title">Bonus: the high-yield bank <span>{BANK.length} questions · untimed · about 40 minutes</span></h3>
              <p className="rv-honesty"><strong>These are not your teacher’s real questions; nobody else knows those.</strong> They cover what a semester final on Chapters 10–25 most reliably tests: your teacher’s five themes, the comparisons, causes and dates that come up again and again, and the look-alike mistakes. Each was written for this review from the chapter material. Do one group at a time, check it, and read every explanation.</p>
              <p className="rv-bank-summary" role="status">{bankAnswered} / {BANK.length} answered · {progress.bankChecked.length} / {GROUPS.length} groups checked{bankChecked.length ? ` · ${bankScore} / ${bankChecked.length} correct so far` : ''}</p>
              {GROUPS.map((g, i) => <BankGroup key={g.id} group={g} picks={progress.bank} checked={progress.bankChecked.includes(g.id)} open={i === 0}
                onPick={(key, pick) => setProgress(p => ({ ...p, bank: { ...p.bank, [key]: pick } }))}
                onCheck={() => setProgress(p => ({ ...p, bankChecked: [...new Set([...p.bankChecked, g.id])] }))}
                onRetry={() => setProgress(p => ({ ...p, bankChecked: p.bankChecked.filter(id => id !== g.id), bank: Object.fromEntries(Object.entries(p.bank).filter(([k]) => !k.startsWith(`${g.id}-`))) }))} />)}
              <h3 className="rv-final-short-title">More short answers and an essay planner <span>untimed</span></h3>
              {LIKELY_SHORT.map((item, i) => <div key={item.q}><p className="rv-label">{item.theme}</p><ShortAnswer id={`rv-bank-short-${i}`} item={item} value={progress.writing[`bank-short-${i}`]} onChange={value => write(`bank-short-${i}`, value)} /></div>)}
            </section>
            <section className="rv-revisit"><h3>Your next best use of time</h3>
              {!progress.submitted && <p>Submit the final multiple choice to include missed questions here.</p>}
              {weak.length ? <><p>These chapters are flagged or have a missed checkpoint, final or high-yield question. Revisit their memory line and explain the correct answer:</p><div>{weak.map(n => <button className="rv-btn" key={n} onClick={() => go(n - 9)}>Ch. {n}: {CHAPTERS[n - 10].title}</button>)}</div></>
                : <p>{progress.submitted ? 'No missed multiple-choice answers or flags. Check your written explanations, then stop and rest.' : 'No weak chapters identified yet. Unanswered questions are not evidence of mastery.'}</p>}
              {weakGroups.length > 0 && <p><strong>Weak spots in the high-yield bank:</strong> {weakGroups.map(g => g.title).join('; ')}. Reread the note at the top of each group, then retry it.</p>}
              <p><strong>Before sleeping:</strong> say the big story once: regional states → trade networks → religious and technological diffusion → ocean connections → colonial systems and resistance.</p>
            </section>
          </>}

          <nav className="rv-reader-nav" aria-label="Move through the story">
            <button className="rv-btn" disabled={stage === 0} onClick={() => go(stage - 1)}><ArrowLeft size={16} /> Previous</button>
            <button className="rv-btn rv-primary" onClick={finish} disabled={stage === LAST && !progress.submitted}>{stage === LAST ? (progress.done.includes(LAST) ? 'Review completed' : 'Mark review complete') : 'Mark reviewed & continue'}{stage < LAST && <ArrowRight size={16} />}</button>
          </nav>
          <p className="rv-completion" role="status">{progress.done.includes(stage) ? 'This section is marked reviewed. You can revisit or retry any time.' : '“Reviewed” tracks your progress, not mastery or a quiz score.'}</p>
        </article>
      </div>
      <div className="rv-endnote">Built around your combined Chapters 10–25 PDF. The review works without the story videos or any online service; the videos for chapters 11–25 are an optional extra. Read actively, explain causes, and protect your sleep.</div>
    </div>

    <div className="rv-print">
      <h1>World history in 120 minutes · Chapters 10–25</h1>
      <p>5 min basics + 96 min chapters + 4 min connections + 15 min practice. Priority concepts, not a prediction of the teacher’s exam.</p>
      <h2>Start here</h2>{FOUNDATIONS.map(([t, p]) => <p key={t}><strong>{t}.</strong> {p}</p>)}
      <h2>The teacher’s five themes</h2>{TEACHER_THEMES.map(t => <p key={t.id}><strong>{t.title}.</strong> {t.question} Evidence: {t.example}</p>)}
      {CHAPTERS.map((ch, i) => <article key={ch.n}><h2>Chapter {ch.n}: {ch.title}</h2><p>{ch.place} · {ch.era} · PDF pp. {ch.pages.join('–')}</p>
        <ChapterText ch={ch} /><dl>{ch.terms.map(([t, p]) => <div key={t}><dt>{t}</dt><dd>{p}</dd></div>)}</dl>
        <p><strong>Recall:</strong> {ch.question.q}</p><ol type="A">{ch.question.options.map(o => <li key={o}>{o}</li>)}</ol>
        <p><strong>Short answer:</strong> {ch.short.q}</p><p><strong>Remember:</strong> {ch.memory}</p>
        {ch.correction && <p><strong>Slide caution:</strong> {ch.correction}</p>}
        <p className="rv-print-answer">Checkpoint key: {'ABCD'[CHAPTERS[i].question.correct]}. {ch.question.why} Short-answer model: {ch.short.model}</p>
      </article>)}
      <h2>Connections</h2>{CONNECTIONS.map(([t, p]) => <p key={t}><strong>{t}.</strong> {p}</p>)}
      <h2>Final practice</h2>{FINAL_QUESTIONS.map((q, i) => <section key={q.n}>{q.stimulus && <p>Practice scenario: {q.stimulus}</p>}<p><strong>{i + 1}.</strong> {q.q}</p><ol type="A">{q.options.map(o => <li key={o}>{o}</li>)}</ol></section>)}
      {FINAL_SHORT.map(item => <p key={item.q}><strong>Short answer:</strong> {item.q}</p>)}
      <h2>High-yield bank</h2>
      <p>Not the teacher’s real questions: the topics a final on these chapters most reliably tests.</p>
      {GROUPS.map(g => <section key={g.id}><h3>{g.title}</h3>{g.items.map((q, i) => <div key={q.key}>{q.stimulus && <p>Practice scenario: {q.stimulus}</p>}<p><strong>{i + 1}.</strong> {q.q}</p><ol type="A">{q.options.map(o => <li key={o}>{o}</li>)}</ol></div>)}</section>)}
      {LIKELY_SHORT.map(item => <p key={item.q}><strong>Short answer:</strong> {item.q}</p>)}
      <h2>Final answer key</h2>{FINAL_QUESTIONS.map((q, i) => <p key={q.n}>{i + 1}. <strong>{'ABCD'[q.correct]}</strong> — {q.why}</p>)}
      {FINAL_SHORT.map(item => <p key={item.q}>{item.model}</p>)}
      <h2>High-yield bank answer key</h2>
      {GROUPS.map(g => <section key={g.id}><h3>{g.title}</h3>{g.items.map((q, i) => <p key={q.key}>{i + 1}. <strong>{'ABCD'[q.correct]}</strong> — {q.why}</p>)}</section>)}
      {LIKELY_SHORT.map(item => <p key={item.q}>{item.model}</p>)}
    </div>
  </div>
}
