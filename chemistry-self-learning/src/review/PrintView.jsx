import { CHAPTERS, EXAMS, coreOf } from './content.js'
import { SHEET } from './reference.js'
import { Block, Rich, Section } from './Blocks.jsx'
import ItemView from './ItemView.jsx'
import { visibleSections } from './plan.js'
import { VisualPrint } from './Visual.jsx'
import { OnePageSheet } from './OnePage.jsx'
import { formatTitle, isFormat } from './formatKit.js'

const LETTERS = 'ABCDEFGH'
const examTitle = set => isFormat(set) ? formatTitle(set) : `Practice exam ${set}`

function Key({ item, number }) {
  return <p className="cr-key"><strong>{number}.</strong>{' '}
    {item.type === 'mc' ? <><strong>{LETTERS[item.correct]}.</strong> <Rich text={item.choices[item.correct]} /> — <Rich text={item.why} /></>
      : <><strong><Rich text={item.answer} /></strong>{item.steps?.length ? <> — <Rich text={item.steps.join(' → ')} /></> : null}{item.type === 'short' ? <> Key points: <Rich text={item.points.join('; ')} /></> : null}</>}</p>
}

const Questions = ({ items }) => items.map((item, i) => <ItemView key={item.id} item={item} label={`${i + 1}`} printable />)
const Answers = ({ items }) => items.map((item, i) => <Key key={item.id} item={item} number={i + 1} />)

// kind: 'onepage' | 'sheet' | 'visual' | 'key' | 'core' | 'examA' | 'examB' | 'examC' to 'examG'. Printing everything would be hundreds of pages, so each is separate.
export default function PrintView({ kind }) {
  const exam = kind.startsWith('exam') ? kind.slice(4) : null
  if (kind === 'onepage') return <div className="cr-print cr-print-onepage"><OnePageSheet /></div>
  return <div className="cr-print">
    <h1>Honors Chemistry · Semester 1 Final Review · Chapters 1–5</h1>
    {kind === 'sheet' && <article><h2>Cheat sheet</h2>{SHEET.map(s => <section key={s.id}><h3>{s.title}</h3>{s.body.map((b, i) => <Block key={i} block={b} printable />)}</section>)}</article>}
    {kind === 'visual' && <VisualPrint />}
    {kind === 'key' && CHAPTERS.map(ch => <article key={ch.n}><h2>Chapter {ch.n}: {ch.title} · key points</h2>
      {visibleSections(ch, 'key').map(({ section, blocks }) => <Section key={section.id} section={section} blocks={blocks} printable />)}</article>)}
    {kind === 'core' && <>
      {CHAPTERS.map(ch => <article key={ch.n}><h2>Chapter {ch.n} core practice</h2><Questions items={coreOf(ch.n)} /></article>)}
      <article><h2>Answer key</h2>{CHAPTERS.map(ch => <section key={ch.n}><h3>Chapter {ch.n}</h3><Answers items={coreOf(ch.n)} /></section>)}</article></>}
    {exam && <>
      <article><h2>{examTitle(exam)}</h2><p>Calculator, class reference sheets and scratch paper only. Suggested pace: about {isFormat(exam) ? 'a minute and a half' : 'a minute'} per question.</p><Questions items={EXAMS[exam]} /></article>
      <article><h2>Answer key · {examTitle(exam).toLowerCase()}</h2><Answers items={EXAMS[exam]} /></article></>}
  </div>
}
