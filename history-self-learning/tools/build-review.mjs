import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const fileName = 'history-120-minute-review.html'
// The tracked copy in public/ is served at /history/; the History/ copy is for opening locally.
const outputFiles = [path.join(root, 'public', fileName), path.resolve(root, '..', 'History', fileName)]
const result = await build({
  configFile: false,
  root,
  plugins: [react()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    write: false,
    cssCodeSplit: false,
    lib: {
      entry: path.join(root, 'src', 'review', 'standalone.jsx'),
      name: 'HistorySemesterReview',
      formats: ['iife'],
      fileName: () => 'review.js',
    },
  },
})
const files = (Array.isArray(result) ? result : [result]).flatMap(r => r.output)
const scripts = files.filter(f => f.type === 'chunk')
const styles = files.filter(f => f.type === 'asset' && f.fileName.endsWith('.css'))
if (scripts.length !== 1 || styles.length !== 1) throw new Error('Expected exactly one self-contained script and stylesheet.')
if (scripts[0].imports.length || scripts[0].dynamicImports.length) {
  throw new Error(`Offline review must not import external scripts: ${JSON.stringify({ imports: scripts[0].imports, dynamicImports: scripts[0].dynamicImports })}`)
}
const css = String(styles[0].source)
const js = scripts[0].code.replace(/<\/script/gi, '<\\/script')
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="A beginner-friendly, interactive two-hour review of world history chapters 10–25, with stories, teacher themes and practice.">
<title>World History in 120 Minutes · Chapters 10–25</title>
<style>body{margin:0;background:#f4efe4}.rv-toolbar{top:0!important}.rv-sidebar{top:105px!important;max-height:calc(100dvh - 120px)!important}${css}</style>
</head><body><div id="root"></div><noscript>Enable JavaScript to use the interactive study guide.</noscript><script>${js}</script></body></html>`
for (const outputFile of outputFiles) {
  await mkdir(path.dirname(outputFile), { recursive: true })
  await writeFile(outputFile, html, 'utf8')
  console.log(`Offline study guide: ${outputFile} (${Buffer.byteLength(html).toLocaleString()} bytes)`)
}
