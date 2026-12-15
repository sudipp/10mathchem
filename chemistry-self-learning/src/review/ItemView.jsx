import { useId } from 'react'
import { grade, isAnswered } from './check.js'
import { Rich } from './Blocks.jsx'

const LETTERS = 'ABCDEFGH'

function Choices({ item, name, input, result, locked, onPick }) {
  return <fieldset className="cr-choices">
    <legend className="cr-sr">Choose one answer</legend>
    {item.choices.map((choice, i) => {
      const show = result !== undefined
      const cls = show && i === item.correct ? 'cr-right' : show && i === input && i !== item.correct ? 'cr-wrong' : ''
      return <label key={i} className={cls}>
        <input type="radio" name={name} checked={input === i} disabled={locked} onChange={() => onPick(i)} />
        <span><b>{LETTERS[i]}.</b> <Rich text={choice} />
          {show && i === item.correct && <strong className="cr-flag"> · Correct answer</strong>}
          {show && i === input && i !== item.correct && <strong className="cr-flag"> · Your choice</strong>}</span>
      </label>
    })}
  </fieldset>
}

function Field({ id, label, value, locked, state, onChange, onEnter, placeholder }) {
  return <div className={`cr-field${state === true ? ' cr-field-ok' : state === false ? ' cr-field-bad' : ''}`}>
    {label && <label htmlFor={id}>{label}</label>}
    <input id={id} type="text" value={value} disabled={locked} autoComplete="off" autoCapitalize="none" spellCheck={false}
      placeholder={placeholder} onChange={e => onChange(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') onEnter() }} />
  </div>
}

// mode: 'practice' (check each answer) | 'exam' (inputs only until the whole exam is submitted)
export default function ItemView({ item, label, input, result, locked, mode = 'practice', onInput, onCheck, onReset, onSelfGrade, printable = false }) {
  const uid = useId()
  const answered = isAnswered(item, input)
  const checked = result !== undefined
  const pending = item.type === 'short' && locked && !checked
  const graded = checked && item.type === 'multi' ? grade(item, input) : null
  const setPart = (i, v) => {
    const next = Array.isArray(input) ? [...input] : []
    while (next.length < item.parts.length) next.push('')
    next[i] = v
    onInput(next)
  }
  const check = () => { if (answered && !locked && mode === 'practice') onCheck() }

  return <article className={`cr-item${checked ? (result ? ' cr-ok' : ' cr-bad') : ''}`}>
    <header className="cr-item-head">
      <span className="cr-qnum">{label}</span>
      <span className="cr-pill">{item.topic}</span>
      {item.source && <span className="cr-source">{item.source}</span>}
    </header>
    <p className="cr-text cr-prompt"><Rich text={item.prompt} /></p>
    {printable ? <>
      {item.type === 'mc' && <ol type="A" className="cr-list">{item.choices.map((c, i) => <li key={i}><Rich text={c} /></li>)}</ol>}
      {item.type === 'multi' && <ul className="cr-list">{item.parts.map(x => <li key={x.label}>{x.label}: ______</li>)}</ul>}
      {item.type === 'short' && <p className="cr-blank">Answer: ____________________________________________<br />____________________________________________________</p>}
      {(item.type === 'num' || item.type === 'txt') && <p className="cr-blank">Answer: ______________________</p>}
    </> : <>
      {item.type === 'mc' && <Choices item={item} name={uid} input={input} result={checked ? result : undefined} locked={locked}
        onPick={i => { onInput(i); if (mode === 'practice') onCheck(i) }} />}
      {(item.type === 'num' || item.type === 'txt') && <Field id={`${uid}-a`} label="Your answer" value={input ?? ''} locked={locked}
        state={checked ? result : undefined} onChange={onInput} onEnter={check}
        placeholder={item.type === 'num' ? 'Type a number (3.2e-5 and 3.2 × 10^-5 both work)' : item.mode === 'config' ? 'e.g. 1s2 2s2 2p6 or [Ne] 3s2' : item.mode === 'order' ? 'e.g. Li, Na, K' : 'Type your answer'} />}
      {item.type === 'short' && <div className="cr-field"><label htmlFor={`${uid}-s`}>Your answer (2–4 sentences)</label>
        <textarea id={`${uid}-s`} rows={4} value={input ?? ''} disabled={locked} placeholder="Write it as you would on the exam."
          onChange={e => onInput(e.target.value)} /></div>}
      {item.type === 'multi' && <div className="cr-multi">{item.parts.map((x, i) => <Field key={x.label} id={`${uid}-${i}`} label={x.label}
        value={(Array.isArray(input) ? input[i] : '') ?? ''} locked={locked} state={graded ? graded.parts[i] : undefined}
        onChange={v => setPart(i, v)} onEnter={check} placeholder={x.type === 'num' ? 'number' : 'text'} />)}</div>}
      {!locked && mode === 'practice' && item.type !== 'mc' && <div className="cr-actions">
        <button className="cr-primary" disabled={!answered} onClick={check}>Check answer</button></div>}
      {checked && mode === 'practice' && <div className="cr-actions"><button className="cr-link" onClick={onReset}>Try this one again</button></div>}
    </>}
    {pending && !printable && <div className="cr-feedback" role="status">
      <p><strong>Compare your answer with the model answer, then mark yourself honestly.</strong></p>
      <p>Model answer: <Rich text={item.model} /></p>
      <p>A full-credit answer includes:</p>
      <ul className="cr-list">{item.points.map((t, i) => <li key={i}><Rich text={t} /></li>)}</ul>
      <div className="cr-actions"><button className="cr-primary" onClick={() => onSelfGrade(true)}>I covered the key points</button>
        <button onClick={() => onSelfGrade(false)}>I missed some</button></div>
    </div>}
    {checked && !printable && <div className="cr-feedback" role="status">
      <p><strong>{item.type === 'short' ? (result ? 'Marked correct. ' : 'Marked as missed. ') : result ? 'Correct. ' : answered ? 'Not quite. ' : 'Not answered. '}</strong>
        {item.type !== 'mc' && <>{item.type === 'short' ? 'Model answer' : 'Answer'}: <Rich text={item.answer} />. </>}
        {item.why && <Rich text={item.why} />}</p>
      {item.type === 'short' && <ul className="cr-list">{item.points.map((t, i) => <li key={i}><Rich text={t} /></li>)}</ul>}
      {item.steps?.length > 0 && <details open={!result}><summary>Worked solution</summary>
        <ol>{item.steps.map((s, i) => <li key={i}><Rich text={s} /></li>)}</ol></details>}
    </div>}
  </article>
}
