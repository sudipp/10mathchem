// Stable per-question shuffle so correct answers are not always the same letter.
export function shuffleQuestion(q) {
  let h = 2166136261
  for (const ch of q.q) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0
  const idx = q.options.map((_, i) => i)
  for (let i = idx.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 13), 1103515245) + 12345 >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]] }
  return { ...q, options: idx.map(i => q.options[i]), correct: idx.indexOf(q.correct) }
}
