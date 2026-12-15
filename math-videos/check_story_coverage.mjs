// Checks that a story-video act covers what the History semester review marks as important for each chapter.
//   node check_story_coverage.mjs act1            check videos/hist-story/act1.mjs against chapters 11, 12, 13
//   node check_story_coverage.mjs act1 --list     print the checklist the act must satisfy
//   node check_story_coverage.mjs --file videos/hist-11/01-rome.mjs --chapters 11   calibrate against another script
// Scene `ch` 0, 1, 2 mean the act's first, second and third chapter; `ch` 3 is the act closer (timeline / recap).
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import { CHAPTERS, ANCHORS } from '../history-self-learning/src/review/content.js'

const ACTS = { act1: [11, 12, 13], act2: [14, 15, 16], act3: [17, 18, 19], act4: [20, 21, 22], act5: [23, 24, 25] }
// Which chapter teaches each anchor date (the review's must-know dates).
const ANCHOR_CHAPTER = {
  '509 BCE': 11, '27 BCE': 11, '220 CE': 12, '313': 12, '476': 12, '622': 13, '750': 13, '800': 16, '1054': 16, '1095': 19,
  '1206': 17, '1258': 17, '1324–1325': 18, '1347': 21, '1368': 21, '1405–1433': 21, '1453': 17, '1492': 22, '1498': 22,
  '1517': 23, '1521': 24, '1532–1533': 24, '1648': 23, '1688–1689': 23, '1791–1804': 25, '1807': 25,
}
const EXTRA_ANCHORS = { 15: ['1206'], 21: ['1492', '1498'] } // taught in two chapters

const args = process.argv.slice(2)
const flag = k => args.includes(k)
const val = k => (args.includes(k) ? args[args.indexOf(k) + 1] : undefined)
const actId = args.find(a => /^act\d$/.test(a))
const file = val('--file') ?? `videos/hist-story/${actId}.mjs`
const chapterNums = val('--chapters') ? val('--chapters').split(',').map(Number) : ACTS[actId]
if (!chapterNums) { console.error('usage: node check_story_coverage.mjs act1 [--list]'); process.exit(2) }

const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim()
const stripMarks = s => String(s).replace(/\[\[\d+\]\]/g, '')
const SKIP_KEYS = new Set(['kind', 'layout', 'step', 'at', 'landsAt', 'routesAt', 'tagsAt', 'citiesAt', 'range', 'ticks', 'year', 'dark', 'strong', 'color'])
function screenText(v, out = []) {
  if (typeof v === 'string') out.push(v)
  else if (Array.isArray(v)) v.forEach(x => screenText(x, out))
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!SKIP_KEYS.has(k)) screenText(x, out)
  return out
}

const COMMON = new Set(['The', 'This', 'These', 'Those', 'Both', 'Some', 'Many', 'Most', 'Each', 'When', 'While', 'After', 'Before', 'Know', 'Remember', 'Compare', 'Not', 'Neither', 'Their', 'There', 'They', 'Then', 'Today', 'Did', 'Does', 'Was', 'Were', 'Also', 'Only', 'Under', 'Over', 'Later', 'Early', 'Local'])
// Capitalized names from a text, minus possessives and any word that is also used in lower case in the chapter's own
// text (those are ordinary words such as "Roads" or "Bread" that merely start a sentence).
const properNouns = (text, lowerWords) => [...new Set((String(text).match(/\b[A-Z][\p{L}'’-]{3,}(?:\s[A-Z][\p{L}'’-]{2,})*\b/gu) ?? [])
  .map(t => t.replace(/['’]s$/, '')).filter(t => !COMMON.has(t) && !lowerWords.has(t.toLowerCase())))]

const spec = (await import(pathToFileURL(path.resolve(file)).href)).default
const single = flag('--single') // calibration: every scene belongs to the one chapter
const byChapter = Object.fromEntries(chapterNums.map(n => [n, { say: [], screen: [], views: [] }]))
const act = { say: [], screen: [], views: [] }
let words = 0
spec.scenes.forEach(s => {
  const target = single ? byChapter[chapterNums[0]] : s.ch >= 0 && s.ch < chapterNums.length ? byChapter[chapterNums[s.ch]] : act
  const say = stripMarks(s.say)
  words += say.split(/\s+/).filter(Boolean).length
  target.say.push(say); target.screen.push(...screenText(s.view)); target.views.push(s.view)
})

let failures = 0
const out = []
const mark = ok => (ok ? '  ok ' : '  MISSING')
for (const n of chapterNums) {
  const ch = CHAPTERS.find(c => c.n === n), got = byChapter[n]
  const all = norm([...got.say, ...got.screen, ...act.screen].join(' | ')), onScreen = norm([...got.screen, ...act.screen].join(' | '))
  const chapterAll = norm([...got.say, ...got.screen].join(' | '))
  const anchors = ANCHORS.filter(([d]) => ANCHOR_CHAPTER[d] === n || (EXTRA_ANCHORS[n] ?? []).includes(d))
  const traps = got.views.flatMap(v => (v.cards ?? []).map(c => c.head ?? '')).filter(h => /careful|watch out|common mistake/i.test(h))
  const checks = [
    ['key terms', ch.terms.map(([t]) => t).filter(t => !chapterAll.includes(norm(t.replace(/\(.*?\)/g, '')).replace(/s$/, ''))), `${ch.terms.length} terms`],
    ['remember hook (on screen, word for word)', onScreen.includes(norm(ch.memory)) ? [] : [ch.memory], ch.memory],
    ['careful! card (the common mistake)', traps.length ? [] : ['add a cards scene with a card headed "Careful!"'], ch.trap],
    ['cause → effect chain scene', got.views.some(v => v.kind === 'chain') ? [] : ['no chain view'], ch.chain.join(' → ')],
    ['exam focus scene (view title starts "Exam focus")', got.views.some(v => /^exam focus/i.test(v.title ?? '')) ? [] : [`title it "Exam focus: …" and use: ${ch.short.q}`], ch.short.q],
    ['must-know dates on screen', anchors.filter(([d]) => !new RegExp(`\\b${d.match(/\d+/)[0]}\\b`).test(onScreen)).map(([d, w]) => `${d} ${w}`), anchors.map(a => a.join(' ')).join('; ')],
  ]
  const lowerWords = new Set((JSON.stringify([ch.story, ch.essentials, ch.terms]).match(/\b[a-z][\p{L}'’-]{3,}\b/gu) ?? []).map(w => w.toLowerCase()))
  const ess = ch.essentials.map(([h, t]) => {
    const toks = properNouns(t, lowerWords), hits = toks.filter(x => chapterAll.includes(norm(x)))
    return { h, ok: toks.length === 0 || hits.length >= Math.max(1, Math.ceil(toks.length * 0.35)), toks, hits }
  })
  const essOk = ess.filter(e => e.ok).length
  checks.push(['essentials (at least 5 of 6 reflected)', essOk >= 5 ? [] : ess.filter(e => !e.ok).map(e => `${e.h}: mention ${e.toks.filter(x => !e.hits.includes(x)).slice(0, 5).join(', ')}`), `${essOk} of ${ess.length}: ${ess.map(e => e.h + ' → ' + (e.toks.join(', ') || 'no names')).join(' | ')}`])
  out.push(`\nChapter ${n} · ${ch.title}  (${got.say.length} scenes, ${got.say.join(' ').split(/\s+/).filter(Boolean).length} spoken words)`)
  for (const [label, missing, info] of checks) {
    if (flag('--list')) out.push(`  [ ] ${label}\n        ${info}`)
    else { out.push(`${mark(!missing.length)}  ${label}${missing.length ? ' → ' + missing.join(' | ') : ''}`); if (missing.length) failures++ }
  }
  if (!flag('--list') && essOk < 6) out.push(`       (essentials not matched: ${ess.filter(e => !e.ok).map(e => e.h).join('; ')})`)
}
console.log(out.join('\n'))
if (flag('--list')) {
  for (const n of chapterNums) {
    const ch = CHAPTERS.find(c => c.n === n)
    console.log(`\n--- Chapter ${n} exam material ---\nterms: ${JSON.stringify(ch.terms)}\nessentials: ${JSON.stringify(ch.essentials)}\nshort question: ${ch.short.q}\nmodel: ${ch.short.model}\npoints: ${JSON.stringify(ch.short.points)}\nmcq idea: ${ch.question.q} -> ${ch.question.options[ch.question.correct]} (${ch.question.why})`)
  }
  process.exit(0)
}
const secs = Math.round(words / 2.75)
console.log(`\n${spec.scenes.length} scenes, ${words} spoken words, about ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')} of narration`)
console.log(failures ? `\n${failures} coverage item(s) missing.` : '\nAll required items are covered.')
process.exit(failures ? 1 : 0)
