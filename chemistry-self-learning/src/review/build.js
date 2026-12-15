// Authoring helpers for the Chemistry Mastery Guide. Chapter files (chapters/chN.js) are plain data built with these.
//
// Text fields accept **bold** (rendered as a highlight) and plain Unicode for subscripts/superscripts
// (H₂O, Ca²⁺, 10⁻⁹). Use subs()/sup() from ../sci.js or pretty() from ../ionic.js to generate them.

// ---------- Note blocks ----------
export const p = text => ({ type: 'p', text })
export const list = (items, ordered = false) => ({ type: 'list', items, ordered })
export const table = (caption, head, rows, note) => ({ type: 'table', caption, head, rows, note })
// Key rule / formula the student must know cold.
export const rule = (title, text) => ({ type: 'rule', title, text })
// Common exam mistakes. `text` is a string or an array of strings.
export const trap = text => ({ type: 'trap', text })
// A memory hook or mnemonic.
export const tip = text => ({ type: 'tip', text })
// A numbered procedure.
export const steps = (title, items) => ({ type: 'steps', title, items })
// A worked example the student tries first, then reveals. `answer` is the final answer line.
export const example = (q, workSteps, answer) => ({ type: 'example', q, steps: workSteps, answer })
// Named diagram implemented in Figures.jsx: 'heating-curve' | 'cooling-curve' | 'em-spectrum' | 'filling-order' | 'trends' | 'penetration'
export const figure = id => ({ type: 'figure', id })
// Real chemistry that goes beyond the class rules: clearly marked so it never contradicts the teacher's rule.
export const beyond = (title, text) => ({ type: 'beyond', title, text })

// A study section. level 1 = appears on your teacher's review sheets (must know), 2 = very likely, 3 = enrichment.
export const section = (id, title, level, body) => ({ id, title, level, body })

// ---------- Practice items ----------
// Every item: { id, type, topic, prompt, answer, steps?, why?, set, source? }
//   set: 'drill' (chapter practice) | 'A' | 'B' (cumulative practice exams; never shown in chapter drills)
//   topic: must be one of the chapter's `topics` (used for the weak-spot report)
//   source: where the question comes from, e.g. 'Unit 5 Exam Review Q11' (shown to the student)
//   hint: optional short nudge shown before checking
const base = (type, id, topic, prompt, o) => ({ type, id, topic, prompt, set: 'drill', ...o })

// Multiple choice. `correct` is the index into `choices`.
export const mc = (id, topic, prompt, choices, correct, why, o = {}) =>
  base('mc', id, topic, prompt, { choices, correct, answer: choices[correct], why, ...o })

// Numeric answer. `value` is the unrounded correct value. `answer` is the display string with units and sig figs.
//   sf: sig figs of the expected answer (widens tolerance to half the last digit); rel: relative tolerance (default 1%)
//   exact: integer count that must match exactly; signFree: accept the opposite sign
export const num = (id, topic, prompt, value, answer, o = {}) =>
  base('num', id, topic, prompt, { value, answer, ...o })

// Text answer. `accepts` is one string or an array of acceptable answers (the first is shown as the model answer).
//   mode: 'name' (lenient on case/spaces/parentheses; "iron (3) oxide" = "iron(III) oxide"),
//         'formula' (case-sensitive, ignores spaces and sub/superscript styling),
//         'config' (electron configuration, longhand or shorthand; compared by content),
//         'order' (a ranked list such as "Li, K, Cs"; compared element by element in order)
export const txt = (id, topic, prompt, accepts, o = {}) =>
  base('txt', id, topic, prompt, { accepts: [].concat(accepts), mode: o.mode ?? 'name', answer: o.answer ?? [].concat(accepts)[0], ...o })

// Several labelled answers graded together. parts: [{ label, type: 'num'|'txt', value|accepts, mode?, exact?, sf?, rel? }]
export const multi = (id, topic, prompt, parts, o = {}) =>
  base('multi', id, topic, prompt, {
    parts,
    answer: o.answer ?? parts.map(x => `${x.label}: ${x.type === 'num' ? x.show ?? x.value : [].concat(x.accepts)[0]}`).join(' · '),
    ...o,
  })

// Mark items as belonging to a cumulative exam set.
export const inExam = (set, ...items) => items.flat().map(item => ({ ...item, set }))

// A written answer. The student compares it with `model` and ticks it off against `points` (self-graded).
export const short = (id, topic, prompt, model, points, o = {}) =>
  base('short', id, topic, prompt, { model, points, answer: model, ...o })
