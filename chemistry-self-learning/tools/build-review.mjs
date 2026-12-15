import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const fileName = 'chemistry-mastery-guide.html'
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
      name: 'ChemistryReview',
      formats: ['iife'],
      fileName: () => 'review.js',
    },
  },
})
const files = (Array.isArray(result) ? result : [result]).flatMap(r => r.output)
const scripts = files.filter(f => f.type === 'chunk')
const styles = files.filter(f => f.type === 'asset' && f.fileName.endsWith('.css'))
if (scripts.length !== 1 || styles.length !== 1) throw new Error('Expected exactly one self-contained script and stylesheet.')
if (scripts[0].imports.length || scripts[0].dynamicImports.length) throw new Error('Offline review must not import external scripts.')
const js = scripts[0].code.replace(/<\/script/gi, '<\\/script')
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Honors Chemistry Semester 1 final review for Chapters 1-5: measurement, atoms and nuclear chemistry, electron configurations, bonding and naming, and energy, with visual summaries, worked examples, auto-checked practice, memory cards and four practice exams.">
<title>Honors Chemistry Semester 1 Final Review - Chapters 1-5</title>
<style>body{margin:0;background:#f2f0e9}.chem-review{padding-top:0!important}.cr-toolbar{top:0!important}.cr-sidebar{top:100px!important;max-height:calc(100dvh - 115px)!important}.cr-reader-top,.cr-topic{scroll-margin-top:110px!important}${String(styles[0].source)}</style>
</head><body><div id="root"></div><noscript>Enable JavaScript to use this interactive study guide.</noscript><script>${js}</script></body></html>`
for (const outputFile of [path.join(root, 'public', fileName), path.resolve(root, '..', 'Chemistry', fileName)]) {
  await mkdir(path.dirname(outputFile), { recursive: true })
  await writeFile(outputFile, html, 'utf8')
  console.log(`Offline chemistry guide: ${outputFile} (${Buffer.byteLength(html).toLocaleString()} bytes)`)
}
